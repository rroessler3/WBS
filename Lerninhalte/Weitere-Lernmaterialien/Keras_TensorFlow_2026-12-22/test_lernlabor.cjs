"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict"),{test}=require("node:test");
const root=path.dirname(__dirname); // use HTML next to this directory or next to this test in GitHub
const dir=fs.existsSync(path.join(__dirname,"Keras_TensorFlow_Lernlabor.html"))?__dirname:root;
const html=fs.readFileSync(path.join(dir,"Keras_TensorFlow_Lernlabor.html"),"utf8");
const scripts=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
const raw=scripts.find(x=>x[1].includes('id="measuredData"'))[2],data=JSON.parse(raw);
const code=scripts.find(x=>!x[1].includes("application/json"))[2];
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
const map=new Map(),all=[];
let draws=0,downloads=[],clipboard=[],tick=null,createdUrl=0,capturedBlob=null;
class Element{
 constructor(tag,attrs={}){
  this.tagName=tag.toLowerCase();this.attrs={...attrs};this.dataset={};
  for(const [k,v] of Object.entries(attrs))if(k.startsWith("data-"))this.dataset[k.slice(5)]=v;
  this.id=attrs.id??"";this.type=attrs.type??"";this.name=attrs.name??"";this.value=attrs.value??"";this.checked=false;this.disabled="disabled" in attrs;this.hidden="hidden" in attrs;this.classes=new Set((attrs.class??"").split(/\s+/).filter(Boolean));this.style={};this.handlers={};this.children=[];this._text="";
  this.classList={toggle:(k,on)=>{if(on)this.classes.add(k);else this.classes.delete(k)},add:k=>this.classes.add(k),contains:k=>this.classes.has(k)};
  all.push(this);
 }
 set className(v){this.classes=new Set(String(v).split(/\s+/).filter(Boolean))}
 get className(){return [...this.classes].join(" ")}
 set textContent(v){this._text=String(v);this.children=[]}
 get textContent(){return this._text+this.children.map(c=>c.textContent).join("")}
 append(...nodes){for(const x of nodes){x.parent=this;this.children.push(x)}}
 replaceChildren(...nodes){for(const x of this.children)x.parent=null;this.children=[];this._text="";this.append(...nodes)}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]??null}
 removeAttribute(k){delete this.attrs[k]}
 addEventListener(name,fn){this.handlers[name]=fn}
 fire(name){return this.handlers[name]?.({target:this,preventDefault(){}})}
 click(){if(this.tagName==="a"){downloads.push({href:this.href,download:this.download});return}if(!this.disabled)return this.fire("click")}
 focus(){}
 scrollIntoView(){}
 select(){}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}
 reset(){for(const x of all)if(x.tagName==="input"&&x.type==="radio")x.checked=false}
 getBoundingClientRect(){return {width:700,height:290}}
 getContext(){return new Proxy({}, {get:(target,k)=>{if(k==="stroke")return ()=>draws++;if(k==="measureText")return ()=>({width:10});return ()=>{}},set:()=>true})}
}
const attrs=t=>Object.fromEntries([...t.matchAll(/([\w-]+)(?:="([^"]*)")?/g)].map(m=>[m[1],m[2]??""]));
for(const m of html.matchAll(/<(button|input|select|div|span|canvas|section|h1|h2|h3|p|pre|form|b|strong|small|script|tbody)\b([^>]*)>/g)){
 const a=attrs(m[2]);if(!a.id&&!Object.keys(a).some(k=>k.startsWith("data-")))continue;
 const el=new Element(m[1],a);
 if(a.id){map.set(a.id,el);const match=html.match(new RegExp('<'+m[1]+'[^>]*\\bid="'+a.id+'"[^>]*>([^]*?)<\\/'+m[1]+'>'));if(m[1]==="pre")el._text=match?.[1]??""}
}
for(const [id,value] of Object.entries({batch:"32",lr:"0.001",epochs:"25",epoch:"25",activationX:"-2"}))map.get(id).value=value;
map.get("measuredData").textContent=raw;
const body=new Element("body");
function matches(selector,el){const d=selector.match(/^\[data-([\w-]+)\]$/);if(d)return d[1] in el.dataset;const r=selector.match(/^input\[name="([^"]+)"\]:checked$/);if(r)return el.tagName==="input"&&el.name===r[1]&&el.checked;return false}
const document={
 getElementById(id){return map.get(id)??all.find(x=>x.id===id)??null},
 querySelectorAll(s){return all.filter(x=>matches(s,x))},
 querySelector(s){return all.find(x=>matches(s,x))??null},createElement:t=>new Element(t),body,execCommand:()=>true
};
const context=vm.createContext({document,window:{devicePixelRatio:1,innerWidth:1024,addEventListener(){},scrollTo(){}},navigator:{clipboard:{writeText:async t=>clipboard.push(t)}},Blob,URL:{createObjectURL:blob=>{capturedBlob=blob;createdUrl++;return "blob:test"},revokeObjectURL(){}},setInterval:fn=>{tick=fn;return 1},clearInterval:()=>{tick=null},setTimeout:()=>1,console});
vm.runInContext(code,context,{filename:"lernlab.js"});
const $=id=>document.getElementById(id),find=(d,v)=>all.find(x=>x.dataset[d]===String(v)),click=(d,v)=>find(d,v).click(),input=(id,v,event="input")=>{$(id).value=String(v);$(id).fire(event)};
test("Embedded data equals original actual results and all histories",()=>{assert.deepEqual(data.results,JSON.parse(fs.readFileSync(path.join(dir,"ergebnisse/results.json"),"utf8")));for(const run of data.results.runs){const history=JSON.parse(fs.readFileSync(path.join(dir,"ergebnisse",run.name+"_history.json"),"utf8"));assert.deepEqual(data.histories[run.name],history);assert.equal(history.loss.length,run.epochs);assert.equal(history.val_loss[run.best_epoch-1],run.best_val_loss);assert.equal(run.test.tn+run.test.fp+run.test.fn+run.test.tp,480)}assert.equal(new Set(ids).size,ids.length)});
test("Initial state and data split clicks",()=>{assert.match($("splitDetail").textContent,/1.440/);click("split","validation");assert.match($("splitDetail").textContent,/480 Fälle.*Validierungsdaten/);click("split","test");assert.match($("splitDetail").textContent,/Test bleibt/);assert.equal($("prev").disabled,true)});
test("Sidebar and next/back navigation",()=>{click("step",1);assert.match($("pageTitle").textContent,/aufgebaut/);assert.equal(find("stage",1).classList.contains("active"),true);$("next").click();assert.match($("pageTitle").textContent,/Training/);$("prev").click();assert.match($("pageTitle").textContent,/aufgebaut/);assert.match($("progressText").textContent,/3 von 7/)});
test("Network layers and activation controls",()=>{click("layer",1);assert.match($("layerDetail").textContent,/288/);click("layer",2);assert.match($("layerDetail").textContent,/528/);click("layer",3);assert.match($("layerDetail").textContent,/833/);click("act","relu");input("activationX",-2);assert.equal($("actY").textContent,"0,0000");click("act","sigmoid");input("activationX",0);assert.equal($("actY").textContent,"0,5000");click("act","tanh");input("activationX",0);assert.equal($("actY").textContent,"0,0000");assert.ok(draws>0)});
test("All run presets and checkpoint values",()=>{click("step",2);for(let i=0;i<4;i++){click("run",i);const r=data.results.runs[i];assert.equal($("epoch").max,String(r.epochs));assert.equal($("bestEpoch").textContent,"Epoche "+r.best_epoch);assert.equal($("bestMetric").textContent,r.best_val_loss.toLocaleString("de-DE",{minimumFractionDigits:4,maximumFractionDigits:4}))}});
test("Epoch slider and metric switch use real history values",()=>{click("run",1);input("epoch",14);assert.equal($("valMetric").textContent,"0,1502");input("epoch",25);assert.equal($("valMetric").textContent,"0,1890");click("metric","accuracy");assert.match($("valMetric").textContent,/%$/);click("metric","loss")});
test("Playback start pause and end",()=>{click("run",1);$("play").click();assert.equal($("epoch").value,"1");assert.ok(tick);tick();assert.equal($("epoch").value,"2");$("play").click();assert.equal(tick,null);input("epoch",24);$("play").click();tick();assert.equal($("epoch").value,"25");assert.equal(tick,null)});
test("Evaluation metrics and confusion matrix",()=>{click("step",3);click("run",1);assert.equal($("fn").textContent,"14");click("cell","fn");assert.match($("matrixDetail").textContent,/14 Fälle/);click("run",3);assert.equal($("fn").textContent,"21");assert.match($("matrixDetail").textContent,/21 Fälle/);assert.equal($("comparisonTable").children.length,4);assert.match($("evalKpis").textContent,/93,13 %/)});
test("JSON export handler constructs correct Blob",async()=>{const before=downloads.length;$("export").click();assert.equal(downloads.length,before+1);assert.equal(downloads.at(-1).download,"Keras_Lernlabor_Messdaten.json");assert.ok(createdUrl>0);const result=JSON.parse(await capturedBlob.text());assert.equal(result.selected_in_lab,"D_Epochen");assert.deepEqual(result.runs,data.results.runs)});
test("Hyperparameter matching, no fake metrics, exact steps and reset",()=>{click("step",4);input("batch",128,"change");assert.equal($("stepCount").textContent,"12");assert.equal($("updateCount").textContent,"300");assert.match($("paramResult").textContent,/Gemessene Variante: C/);input("lr",0.003,"change");assert.match($("paramResult").textContent,/Nicht gemessene Kombination/);assert.equal($("openMeasured").disabled,true);assert.equal($("changeCount").textContent,"2");$("resetParams").click();assert.equal($("stepCount").textContent,"45");input("lr",0.01,"change");assert.match($("paramResult").textContent,/Gemessene Variante: B/);$("openMeasured").click();assert.match($("pageTitle").textContent,/Training/);assert.equal($("bestEpoch").textContent,"Epoche 14")});
test("Copy buttons",async()=>{click("step",5);await find("copy","installCode").click();assert.match(clipboard.at(-1),/keras_training.py/);assert.match($("copyStatus").textContent,/kopiert/);click("step",1);await find("copy","archCode").click();assert.match(clipboard.at(-1),/Sequential/)});
test("Quiz grades correct, missing and wrong answers and resets",()=>{click("step",6);$("quiz").fire("submit");assert.match($("quizResult").textContent,/0 von 6 richtig · 0 beantwortet/);const keys=[1,2,0,1,1,2];for(let i=0;i<keys.length;i++)all.find(x=>x.tagName==="input"&&x.name==="q"+i&&x.value===String(keys[i])).checked=true;$("quiz").fire("submit");assert.match($("quizResult").textContent,/6 von 6 richtig/);all.find(x=>x.name==="q0"&&x.value==="1").checked=false;all.find(x=>x.name==="q0"&&x.value==="0").checked=true;$("quiz").fire("submit");assert.match($("quizResult").textContent,/5 von 6 richtig/);$("resetQuiz").click();assert.equal($("quizResult").hidden,true);$("quiz").fire("submit");assert.match($("quizResult").textContent,/0 von 6 richtig/);assert.equal($("next").disabled,true)});
