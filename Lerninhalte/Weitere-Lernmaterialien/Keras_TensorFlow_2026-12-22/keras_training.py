"""Reproducible, CPU-only WBS Keras training lab.
Synthetic binary classification of abstract measurement vectors, no real suppliers.
Run: python keras_training.py --output ergebnisse
"""
from __future__ import annotations
import os
os.environ["CUDA_VISIBLE_DEVICES"] = "-1"
os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")
os.environ.setdefault("TF_ENABLE_ONEDNN_OPTS", "0")
import argparse, csv, hashlib, json, math, platform, time
from pathlib import Path
import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import (accuracy_score, precision_score, recall_score, f1_score,
                             confusion_matrix, roc_auc_score, average_precision_score)
import sklearn
import tensorflow as tf
from tensorflow import keras
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

DATA_SEED=20261222
TRAIN_SEED=42
CONFIGS=[
    {"name":"A_Basis","batch_size":32,"learning_rate":0.001,"epochs":25},
    {"name":"B_LearningRate","batch_size":32,"learning_rate":0.01,"epochs":25},
    {"name":"C_Batch","batch_size":128,"learning_rate":0.001,"epochs":25},
    {"name":"D_Epochen","batch_size":32,"learning_rate":0.001,"epochs":60},
]
FEATURES=8
def sha_array(*arrays):
    h=hashlib.sha256()
    for a in arrays:
        x=np.ascontiguousarray(a);h.update(str(x.shape).encode());h.update(str(x.dtype).encode());h.update(x.tobytes())
    return h.hexdigest()
def load_data():
    x,y=make_classification(n_samples=2400,n_features=FEATURES,n_informative=5,n_redundant=1,
                           n_clusters_per_class=2,weights=[.75,.25],class_sep=1.0,
                           flip_y=0.04,random_state=DATA_SEED)
    ids=np.arange(len(y))
    tr,tmp=train_test_split(ids,test_size=.4,stratify=y,random_state=DATA_SEED)
    va,te=train_test_split(tmp,test_size=.5,stratify=y[tmp],random_state=DATA_SEED)
    assert len(set(tr)&set(va))==len(set(tr)&set(te))==len(set(va)&set(te))==0
    assert len(set(np.concatenate([tr,va,te])))==len(y)
    scaler=StandardScaler().fit(x[tr]) # No validation/test information!
    splits={name:(scaler.transform(x[ix]).astype(np.float32),y[ix].astype(np.float32).reshape(-1,1))
            for name,ix in [("train",tr),("validation",va),("test",te)]}
    meta={"data_seed":DATA_SEED,"training_seed":TRAIN_SEED,"source":"sklearn.make_classification; synthetic, no original data",
          "num_features":FEATURES,"raw_data_sha256":sha_array(x,y),"split_indices_sha256":sha_array(tr,va,te),
          "split_counts":{name:{"n":len(yy),"positive":int(yy.sum()),"negative":len(yy)-int(yy.sum()),"sha256":sha_array(xx,yy)}
                          for name,(xx,yy) in splits.items()},
          "scale_mean":scaler.mean_.tolist(),"scale_std":scaler.scale_.tolist()}
    return splits,meta
def dataset(x,y,batch_size,train=False):
    ds=tf.data.Dataset.from_tensor_slices((x,y))
    if train: ds=ds.shuffle(len(y),seed=TRAIN_SEED,reshuffle_each_iteration=True)
    opt=tf.data.Options()
    opt.experimental_deterministic=True
    opt.threading.private_threadpool_size=1
    opt.threading.max_intra_op_parallelism=1
    return ds.with_options(opt).batch(batch_size).prefetch(1)
def model_for(lr):
    model=keras.Sequential([
        keras.Input(shape=(FEATURES,),name="measurement_vector"),
        keras.layers.Dense(32,activation="relu",name="hidden_32"),
        keras.layers.Dense(16,activation="relu",name="hidden_16"),
        keras.layers.Dense(1,activation="sigmoid",name="defect_probability")
    ],name="measurement_classifier")
    model.compile(optimizer=keras.optimizers.Adam(learning_rate=lr),
                  loss=keras.losses.BinaryCrossentropy(),
                  metrics=[keras.metrics.BinaryAccuracy(name="accuracy"),
                           keras.metrics.Precision(name="precision"),keras.metrics.Recall(name="recall"),
                           keras.metrics.AUC(name="roc_auc"),keras.metrics.AUC(name="pr_auc",curve="PR")])
    return model
def score(m,split):
    x,y=split;ds=dataset(x,y,128)
    evalm=m.evaluate(ds,verbose=0,return_dict=True)
    p=m.predict(ds,verbose=0).reshape(-1); truth=y.reshape(-1).astype(int); pred=(p>=0.5).astype(int)
    tn,fp,fn,tp=confusion_matrix(truth,pred,labels=[0,1]).ravel()
    return dict(loss=float(evalm["loss"]),accuracy=float(accuracy_score(truth,pred)),
                precision=float(precision_score(truth,pred,zero_division=0)),recall=float(recall_score(truth,pred,zero_division=0)),
                f1=float(f1_score(truth,pred,zero_division=0)),roc_auc=float(roc_auc_score(truth,p)),
                pr_auc_keras=float(evalm["pr_auc"]),average_precision=float(average_precision_score(truth,p)),
                tn=int(tn),fp=int(fp),fn=int(fn),tp=int(tp))
def save_json(path,val):path.write_text(json.dumps(val,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
def charts(out,histories,results):
    plt.rcParams.update({"font.family":"DejaVu Sans","font.size":10,"axes.spines.top":False,"axes.spines.right":False})
    colors=["#245775","#c2762d","#21786c","#8354a3"]
    fig,ax=plt.subplots(2,2,figsize=(11,7),layout="constrained")
    for a,h,c,cfg in zip(ax.ravel(),histories,colors,CONFIGS):
        ep=np.arange(1,len(h["loss"])+1);a.plot(ep,h["loss"],color=c,label="Training");a.plot(ep,h["val_loss"],color="#bb4244",linestyle="--",label="Validierung")
        a.axvline(np.argmin(h["val_loss"])+1,color="#758396",alpha=.7,linestyle=":",label="Checkpoint")
        a.set(title=cfg["name"].replace("_"," "),xlabel="Epoche",ylabel="Binary Crossentropy");a.grid(alpha=.15);a.legend(fontsize=8)
    fig.suptitle("Verlustverlauf – tatsächlich gemessene TensorFlow/Keras-Läufe",fontweight="bold")
    fig.savefig(out/"loss_verlauf.png",dpi=160);plt.close(fig)
    fig,ax=plt.subplots(2,2,figsize=(11,7),layout="constrained")
    for a,h,c,cfg in zip(ax.ravel(),histories,colors,CONFIGS):
        ep=np.arange(1,len(h["accuracy"])+1);a.plot(ep,h["accuracy"],color=c,label="Training");a.plot(ep,h["val_accuracy"],color="#bb4244",linestyle="--",label="Validierung")
        a.axvline(np.argmin(h["val_loss"])+1,color="#758396",alpha=.7,linestyle=":",label="Checkpoint")
        a.set(title=cfg["name"].replace("_"," "),xlabel="Epoche",ylabel="Accuracy",ylim=(0.5,1.01));a.grid(alpha=.15);a.legend(fontsize=8)
    fig.suptitle("Accuracy-Verlauf – Training vs. Validierung",fontweight="bold");fig.savefig(out/"accuracy_verlauf.png",dpi=160);plt.close(fig)
    fig,ax=plt.subplots(figsize=(10,4.0),layout="constrained")
    names=[r["name"].replace("_"," ") for r in results];x=np.arange(len(names));width=.24
    for i,metric in enumerate(["accuracy","recall","f1"]):
        vals=[r["test"][metric] for r in results];bars=ax.bar(x+(i-1)*width,vals,width,label=metric,color=colors[i]);ax.bar_label(bars,labels=[f"{v:.2f}" for v in vals],padding=2,fontsize=9)
    ax.set_xticks(x,names);ax.set_ylim(0,1.08);ax.set_ylabel("Testwert (0–1)");ax.legend(loc="lower center",ncols=3);ax.grid(axis="y",alpha=.15)
    ax.set_title("Testvergleich nach Abschluss der Modellauswahl",fontweight="bold");fig.savefig(out/"testvergleich.png",dpi=160);plt.close(fig)
def main():
    global TRAIN_SEED
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--output",default="ergebnisse")
    cli.add_argument("--learning-rate-variant",type=float,default=0.01)
    cli.add_argument("--batch-variant",type=int,default=128)
    cli.add_argument("--epochs-variant",type=int,default=60)
    cli.add_argument("--training-seed",type=int,default=42)
    args=cli.parse_args()
    if not 0 < args.learning_rate_variant <= 1 or args.batch_variant < 1 or args.epochs_variant < 1 or args.training_seed < 0:
        cli.error("Positive, finite hyperparameters and nonnegative seed required.")
    if args.learning_rate_variant == 0.001 or args.batch_variant == 32 or args.epochs_variant == 25:
        cli.error("Each variant must differ from baseline.")
    CONFIGS[1]["learning_rate"]=args.learning_rate_variant
    CONFIGS[2]["batch_size"]=args.batch_variant
    CONFIGS[3]["epochs"]=args.epochs_variant
    TRAIN_SEED=args.training_seed
    out=Path(args.output);out.mkdir(parents=True,exist_ok=True)
    if any(out.iterdir()): cli.error("Choose an empty output folder to protect earlier results.")
    tf.config.threading.set_intra_op_parallelism_threads(2);tf.config.threading.set_inter_op_parallelism_threads(2)
    keras.utils.set_random_seed(TRAIN_SEED);tf.config.experimental.enable_op_determinism()
    splits,meta=load_data()
    meta.update({"tensorflow":tf.__version__,"keras":keras.__version__,"numpy":np.__version__,"sklearn":sklearn.__version__,
                 "python":platform.python_version(),"platform":platform.platform(),"devices":[d.name for d in tf.config.list_physical_devices()],
                 "cpu_only":True,"deterministic_ops":True,"selection":"minimum val_loss; ties fixed in CONFIGS order",
                 "test_access":"all four evaluated once after validation-based selection, descriptive only"})
    hist=[];results=[]
    for config in CONFIGS:
        keras.backend.clear_session();keras.utils.set_random_seed(TRAIN_SEED)
        m=model_for(config["learning_rate"]);assert m.count_params()==833
        initial=sha_array(*m.get_weights())
        if results:assert results[0]["initial_weights_sha256"]==initial
        path=out/f"{config['name']}.keras"
        callbacks=[keras.callbacks.ModelCheckpoint(str(path),monitor="val_loss",mode="min",save_best_only=True),
                   keras.callbacks.TerminateOnNaN()]
        train=dataset(*splits["train"],config["batch_size"],train=True)
        valid=dataset(*splits["validation"],128)
        start=time.perf_counter();history=m.fit(train,validation_data=valid,epochs=config["epochs"],callbacks=callbacks,shuffle=False,verbose=0);seconds=time.perf_counter()-start
        h={k:[float(z) for z in v] for k,v in history.history.items()};assert len(h["loss"])==config["epochs"]
        assert all(math.isfinite(z) for v in h.values() for z in v)
        i=int(np.argmin(h["val_loss"]))
        row=dict(**config,seconds=seconds,steps_per_epoch=math.ceil(len(splits["train"][1])/config["batch_size"]),
                 best_epoch=i+1,best_val_loss=h["val_loss"][i],last_val_loss=h["val_loss"][-1],
                 best_epoch_train_loss=h["loss"][i],last_train_loss=h["loss"][-1],last_train_accuracy=h["accuracy"][-1],
                 last_val_accuracy=h["val_accuracy"][-1],initial_weights_sha256=initial,parameters=m.count_params(),
                 checkpoint=path.name,checkpoint_sha256=hashlib.sha256(path.read_bytes()).hexdigest())
        results.append(row);hist.append(h);save_json(out/f"{config['name']}_history.json",h)
        print(f"{config['name']}: {seconds:.2f}s, best epoch {i+1}, val_loss {row['best_val_loss']:.6f}",flush=True)
    winner=min(results,key=lambda r:r["best_val_loss"])["name"]
    # No test evaluation before the choice is fixed.
    save_json(out/"selection_before_test.json",{"selected":winner,"criterion":"minimum val_loss (predefined)","candidates":[{k:r[k] for k in ("name","best_epoch","best_val_loss","checkpoint_sha256")} for r in results]})
    for r in results:
        m=keras.models.load_model(out/r["checkpoint"])
        r["validation"]=score(m,splits["validation"])
        r["test"]=score(m,splits["test"])
        r["train_eval"]=score(m,splits["train"])
        r["generalization_gap_accuracy"]=r["train_eval"]["accuracy"]-r["validation"]["accuracy"]
        print(f"{r['name']} test: accuracy {r['test']['accuracy']:.4f}, recall {r['test']['recall']:.4f}, F1 {r['test']['f1']:.4f}",flush=True)
    y=splits["test"][1];majority=max(float(y.mean()),1-float(y.mean()))
    save_json(out/"results.json",{"environment":meta,"selected_by_validation":winner,"majority_test_accuracy":majority,"runs":results})
    with open(out/"results.csv","w",newline="",encoding="utf-8") as f:
        keys=["name","batch_size","learning_rate","epochs","steps_per_epoch","seconds","best_epoch","best_val_loss","last_train_loss","last_val_loss","generalization_gap_accuracy"]
        wr=csv.DictWriter(f,fieldnames=keys+["test_"+x for x in results[0]["test"]]);wr.writeheader()
        for r in results:wr.writerow({**{k:r[k] for k in keys},**{"test_"+k:v for k,v in r["test"].items()}})
    charts(out,hist,results)
    print("Selected solely by validation:",winner,flush=True)
if __name__=="__main__":main()
