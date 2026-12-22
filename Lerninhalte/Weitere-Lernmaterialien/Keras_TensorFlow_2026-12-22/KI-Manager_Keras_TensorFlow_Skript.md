# Neuronale Netze mit Keras und TensorFlow
**Lernskript und Praxisversuch, KI-Manager, 22.12.2026**

## 1. Was lernen wir?
Wir bauen einen binären Klassifikator, trainieren ihn mit synthetischen Messdaten und untersuchen vier kontrollierte Hyperparameter-Einstellungen. Das Modell ordnet einem abstrakten Messvektor die Klassen 0 (unauffällig) und 1 (auffällig) zu. Es ist kein Lieferanten- oder Rechtsentscheidungsmodell. Die Ergebnisse sind echte CPU-Messungen, keine fiktiven KI-Antworten.

### Vom Datensatz zur Entscheidung
```mermaid
flowchart LR
  A[Messdaten] --> B[Getrennte Datenaufteilung]
  B --> C[Train: Skalierung und Training]
  B --> D[Validierung: Checkpoint und Auswahl]
  B --> E[Test: Schlussbewertung]
  C --> F[Neuronales Netz]
  F --> D
  D --> E
  E --> G[Menschliche Auswertung]
```
**TensorFlow** ist das Rechenframework; **Keras** bietet eine höher abstrahierte Schnittstelle zum Aufbau, Training und Speichern von Modellen. Die Sequential API ist für eine lineare Abfolge von Schichten geeignet. Bei mehreren Eingaben, Verzweigungen oder gemeinsam genutzten Schichten ist die Functional API meist passender. [Keras: Sequential](https://keras.io/guides/sequential_model/).

## 2. Aufbau eines Sequential-Modells
| Schicht | Aufgabe | Dimension | Trainierbare Parameter |
|---|---|---:|---:|
| Input | Acht standardisierte Messmerkmale | 8 | 0 |
| Dense + ReLU | Nichtlineare Muster lernen | 32 | 288 |
| Dense + ReLU | Erlernte Muster verdichten | 16 | 528 |
| Dense + Sigmoid | Score für Klasse 1 | 1 | 17 |
| Gesamt | | | 833 |

Eine Dense-Schicht verbindet jedes Eingangsmerkmal mit jedem Neuron. Für n Eingänge und m Neuronen entstehen n × m Gewichte plus m Biaswerte. ReLU aktiviert positive Werte; Sigmoid wandelt einen Zahlenwert in einen Score zwischen 0 und 1 um. Ein Score ist nicht automatisch eine kalibrierte Wahrscheinlichkeit.

```python
from tensorflow import keras
model = keras.Sequential([
    keras.Input(shape=(8,)),
    keras.layers.Dense(32, activation="relu"),
    keras.layers.Dense(16, activation="relu"),
    keras.layers.Dense(1, activation="sigmoid"),
])
```

| Aktivierung | Typischer Einsatz | Achtung |
|---|---|---|
| ReLU | Versteckte Schichten | Bei negativen Eingängen Ausgabe 0; inaktive Neuronen möglich |
| Sigmoid | Ein Ausgang für binäre Klassifikation | Sättigung; bei tiefen versteckten Schichten kleine Gradienten |
| Softmax | Mehrere sich ausschließende Klassen | Summe der Ausgänge 1; passende Multiklassen-Loss wählen |
| Linear | Regression auf reelle Zielwerte | Keine Klassifikationswahrscheinlichkeit |
| Tanh | Werte von −1 bis +1, spezielle versteckte Schichten | Sättigung bei großen Beträgen |

## 3. Daten einlesen, aufteilen und vorbereiten
Wir erzeugen 2.400 synthetische Datensätze mit acht numerischen Merkmalen, fünf informativen und einem redundanten Merkmal, zwei Clustern pro Klasse sowie zufälligem Labelrauschen. Es existieren keine realen Lieferantendaten. Die Merkmale sind abstrakte Messwerte.

| Teilmenge | Anzahl | Auffällig (1) | Unauffällig (0) | Zweck |
|---|---:|---:|---:|---|
| Training (60 %) | 1.440 | 373 | 1.067 | Gewichte lernen, Skalierung bestimmen |
| Validierung (20 %) | 480 | 124 | 356 | Einstellungen und Checkpoint bestimmen |
| Test (20 %) | 480 | 124 | 356 | Abschließende unabhängige Bewertung |

Die zufällige Aufteilung ist stratifiziert: Die Klassenverhältnisse bleiben ungefähr gleich. Jeder Datensatz gehört genau einer Teilmenge an. Der StandardScaler wird ausschließlich mit Trainingsdaten angepasst; dieselben Mittelwerte und Standardabweichungen werden anschließend auf Validierung und Test angewandt. Sonst entsteht Data Leakage: Informationen aus späteren Prüfdaten fließen in die Entwicklung.

### TensorFlow-Pipeline
```python
ds = tf.data.Dataset.from_tensor_slices((x_train, y_train))
ds = ds.shuffle(len(x_train), seed=42)
ds = ds.batch(32).prefetch(1)
```
Datasets bündeln Datenverarbeitung und Training. Shuffle mischt Beispiele im Training, Batch fasst Beispiele für einen Optimierungsschritt zusammen, Prefetch bereitet nächste Daten parallel vor. Bei Validierung und Test wird nicht gemischt. Bei großen Dateien können map, cache und prefetch sinnvoll sein; speicherintensive Caches sind zu prüfen. [TensorFlow: tf.data](https://www.tensorflow.org/guide/data).

## 4. Kompilieren und trainieren
**Kompilierung:** Wir legen die Zielfunktion, den Optimierer und die beobachteten Kennzahlen fest. Beim Training berechnet das Netz Vorhersagen (Forward Pass), bestimmt die Abweichung vom Ziel (Loss), berechnet Gradienten (Backpropagation) und aktualisiert seine Gewichte.

```python
model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=0.001),
    loss=keras.losses.BinaryCrossentropy(),
    metrics=[keras.metrics.BinaryAccuracy(name="accuracy")]
)
history = model.fit(train_ds, validation_data=val_ds, epochs=25)
```

Die Binary Crossentropy (BCE) bestraft insbesondere sichere, aber falsche Vorhersagen. Für einen Datensatz mit Ziel y und Score p gilt: −[y ln(p) + (1−y) ln(1−p)]. Der mittlere Loss soll sinken; er ist keine Prozentzahl und muss nicht zwischen 0 und 1 liegen.

| Problem | Ausgang | Typische Loss |
|---|---|---|
| Binär | Sigmoid mit 1 Neuron | BinaryCrossentropy |
| Mehrklassen, ganze Klassen-ID | Softmax mit K Neuronen | SparseCategoricalCrossentropy |
| Mehrklassen, One-Hot-Labels | Softmax mit K Neuronen | CategoricalCrossentropy |
| Regression | Linear | MSE oder MAE, passend zur Aufgabe |

**Optimierer:** SGD folgt dem (Mini-)Batch-Gradienten; Momentum glättet die Richtung. Adam verwendet adaptive Schätzungen von Gradienten und deren quadratischen Größen. Die Learning Rate bestimmt die Schrittgröße. Zu groß kann instabil sein, zu klein kann die Konvergenz verlangsamen. Adam ersetzt deshalb nicht die Hyperparameterwahl. [Keras: Training und Evaluierung](https://keras.io/guides/training_with_built_in_methods/).

## 5. Evaluierung: Was bedeuten die Kennzahlen?
| Kennzahl | Bedeutung |
|---|---|
| Loss (BCE) | Güte der Scores relativ zu den Labels; kleiner ist besser |
| Accuracy | Anteil korrekter Entscheidungen (TP+TN)/alle |
| Precision | Von den als auffällig vorhergesagten Fällen tatsächlich auffällig: TP/(TP+FP) |
| Recall | Anteil der tatsächlich auffälligen Fälle, die erkannt wurden: TP/(TP+FN) |
| F1 | Harmonisches Mittel aus Precision und Recall |
| ROC-AUC | Trennfähigkeit über Entscheidungsschwellen |
| PR-AUC | Precision-Recall-Kurve; bei seltenen Positivfällen besonders hilfreich |
| Confusion Matrix | TP, FP, TN, FN – zeigt Art und Menge der Fehler |

Die Entscheidungsschwelle ist vorab auf 0,5 festgelegt. Eine reine Mehrheitsklassifikation (immer 0) erzielt im Test bereits 74,17 % Accuracy, findet aber keinen auffälligen Fall. Daher ist Accuracy allein unzureichend. Für Risikoerkennung sollte man insbesondere False Negatives, Recall, Precision und Kosten der Fehlentscheidungen abwägen. ROC-AUC und die PR-Kurvenfläche sind schwellenübergreifend; Average Precision ist eine verwandte, nicht identische Kennzahl. [Keras: Klassifikationsmetriken](https://keras.io/api/metrics/classification_metrics/).

Trainingsdaten dienen der Gewichtsoptimierung; Validierung dient der Auswahl und deckt Generalisierungsprobleme auf; Testdaten bleiben bis zur festgelegten Modellauswahl unberührt. Keine Parameterwahl nach Test-Accuracy!

## 6. Vier kontrollierte Trainingsläufe
Alle Läufe mit gleicher Datenaufteilung, Standardisierung, Architektur, Initialgewichten, Seed, Adam, Verlustfunktion und Schwelle. Je Variante wird gegenüber A genau ein Hyperparameter verändert.

| Versuch | Batch | Learning Rate | Epochen | Updates/Epoche | Beste Epoche (val_loss) | Bester val_loss |
|---|---:|---:|---:|---:|---:|---:|
| A Basis | 32 | 0,001 | 25 | 45 | 25 | 0,19465 |
| B Learning Rate | 32 | 0,01 | 25 | 45 | 14 | 0,15017 |
| C Batch | 128 | 0,001 | 25 | 12 | 25 | 0,22027 |
| D Epochen | 32 | 0,001 | 60 | 45 | 60 | 0,17549 |

Batch-Größe ist die Anzahl der Beispiele pro Optimierungsschritt. Epochen zählen vollständige Durchläufe der Trainingsdaten. Mit 1.440 Beispielen hat Batch 32 genau 45 Updates pro Epoche, Batch 128 dagegen 12 (letzter Batch kleiner). Größere Batches können effizienter rechnen, ändern aber zugleich die Zahl und Statistik der Gradientenupdates. In diesem Versuch vergleichen wir bei gleicher Epochenzahl, nicht gleicher Updatezahl. Mehr Epochen erhöhen Rechenzeit und können Overfitting begünstigen.

### Testvergleich der besten Validierungs-Checkpoints
| Versuch | Test-Loss | Accuracy | Precision | Recall | F1 | ROC-AUC | Zeit Fit (s) |
|---|---:|---:|---:|---:|---:|---:|---:|
| A | 0,27489 | 90,83 % | 86,36 % | 76,61 % | 81,20 % | 0,9260 | 3,11 |
| B | 0,26549 | 93,13 % | 85,27 % | 88,71 % | 86,96 % | 0,9407 | 3,30 |
| C | 0,29059 | 89,38 % | 84,76 % | 71,77 % | 77,73 % | 0,9215 | 2,67 |
| D | 0,27730 | 93,13 % | 89,57 % | 83,06 % | 86,19 % | 0,9282 | 6,52 |

B wird **vor** der abschließenden Testauswertung aufgrund des minimalen Validierungsverlustes ausgewählt. B und D erreichen die gleiche Test-Accuracy (447/480), aber B erkennt 110 der 124 tatsächlich auffälligen Fälle (14 FN), D nur 103 (21 FN). B hat dagegen 19 FP, D 12 FP. Die Wahl der Einstellung hängt von den Fehlerkosten ab. Für diesen Versuchsaufbau ist B überzeugend, nicht für jedes beliebige Datenset. Zeiten der ersten Ausführung sind geräteabhängige Einzelmessungen des Fit-Aufrufs einschließlich Checkpoint-Speicherung, nicht der gesamten Pipeline.

## 7. Trainingskurven lesen und verbessern
Die erzeugten Kurven der tatsächlichen Läufe werden im Bericht dargestellt. Der vollständige Verlauf je Epoche befindet sich in den History-JSON-Dateien. Die gestrichelte Kurve zeigt Validierung, die durchgezogene Training; die senkrechte Markierung bezeichnet den besten Validierungs-Checkpoint.

![Verlustverlauf](ergebnisse/loss_verlauf.png)

- **A:** Loss am Ende noch nahe seinem besten Stand (0,19465 validiert), Potenzial für weitere Epochen.
- **B:** Validierungsverlust erreicht in Epoche 14 das Minimum 0,15017, steigt bis Epoche 25 auf 0,18903; Training-Loss ist zuletzt 0,09432. Das ist ein Overfitting-Warnsignal, auch wenn die Accuracy hoch ist. Best-Checkpoint statt letzter Epoche verwenden.
- **C:** Validierungsverlust 0,22027 am Ende; weniger Updates als A. Langsamere Konvergenz ist plausibel. Das allein beweist kein strukturelles Underfitting.
- **D:** 60 Epochen verbessern Validierungsverlust gegenüber A auf 0,17549. Es gibt keinen eindeutigen Nachweis eines starken Overfittings am Ende, obwohl längeres Training die Generalisierung weiter überwacht werden muss.

![Accuracy-Verlauf](ergebnisse/accuracy_verlauf.png)

Underfitting: Training und Validierung bleiben beide schlecht; mögliche Ursachen sind zu wenig Modellkapazität, unzureichende Trainingszeit oder ungeeignete Merkmale. Overfitting: Trainingsleistung verbessert sich, Validierungsleistung stagniert oder verschlechtert sich. Loss kann dies früher zeigen als Accuracy. Trainingsmetriken aus fit werden während der Gewichtsänderungen aggregiert; die Validierung findet nach einer Epoche statt. Daher muss Validierungs-Accuracy nicht stets niedriger sein.

![Metriken im Test](ergebnisse/testvergleich.png)

## 8. Callbacks, Checkpoints, Reproduzierbarkeit
Callbacks reagieren an definierten Stellen des Trainings. ModelCheckpoint speichert hier das Modell mit kleinstem val_loss, nicht die letzte Epoche. EarlyStopping beendet bei stagnierender Validierung vorzeitig; ReduceLROnPlateau senkt bei Bedarf die Learning Rate. Für den kontrollierten Vergleich wurden EarlyStopping und dynamische LR bewusst nicht aktiviert, damit die vorher festgesetzten Epochen bzw. Learning Rates vergleichbar bleiben. [Keras: ModelCheckpoint](https://keras.io/api/callbacks/model_checkpoint/).

```python
checkpoint = keras.callbacks.ModelCheckpoint(
    "best.keras", monitor="val_loss",
    mode="min", save_best_only=True
)
# Nach Auswahl:
best = keras.models.load_model("best.keras")
scores = best.evaluate(test_ds, return_dict=True)
```

Reproduzierbarkeit: fester Datengenerator-Seed 20261222, Trainingsseed 42, stratified split, identische Initialgewichte, deterministisches tf.data und deterministische TensorFlow-Operationen, festgehaltene Paketversionen, Modelldatei-Hashes und Datensplit-Hash. Die Nutzung gleicher Seeds garantiert nicht automatisch identische Laufzeiten oder bitgenaue Ergebnisse auf anderer Hardware/Software. [TensorFlow: Determinismus](https://www.tensorflow.org/api_docs/python/tf/config/experimental/enable_op_determinism).

**Tatsächlich überprüft:** Alle vier Varianten wurden auf demselben Rechner mit identischen Seeds erneut trainiert. Die epochengenauen Kennzahlen, Testkennzahlen und Confusion-Matrizen stimmten exakt überein (maximale numerische Abweichung 0). Die Fit-Zeiten unterschieden sich erwartungsgemäß. Dieser Wiederholungstest beweist keine Robustheit gegenüber neuen Daten oder anderen Seeds.

## 9. Praxis: So startet ihr das Labor
Voraussetzung: Python 3.12. In Windows PowerShell, im Ordner der Dateien:
```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe keras_training.py --output ergebnisse_neu
```
Keine Administratorrechte nötig, wenn Python bereits installiert ist. Die Bibliotheken sind gratis; Download/CPU-Speicher erforderlich. Die vier Varianten lassen sich anpassen:
```powershell
.\.venv\Scripts\python.exe keras_training.py --output zweiter_versuch --learning-rate-variant 0.003 --batch-variant 64 --epochs-variant 40 --training-seed 43
```
Für einen fairen Vergleich bei Wiederholungen Seed konstant lassen, für Robustheitsprüfungen mehrere Seeds bewusst variieren. Der Code schützt bereits vorhandene Ergebnisordner vor Überschreiben.

Der Code erzeugt vier History-Dateien, Modelle im .keras-Format, results.json und CSV, den Auswahlentscheid vor Testauswertung und drei Diagramme. Ergebnisse können ohne Training über die veröffentlichten JSON/CSV-Dateien nachvollzogen werden.

## 10. Was können wir optimieren?
1. **Versuchsdesign:** Vergleich für mindestens drei bis fünf Trainingsseeds wiederholen; zusätzlich Gruppen-/Zeittrennung, wenn echte Datenabhängigkeiten vorliegen. Variationen erst auf Validierungsdaten auswählen.
2. **Modell-Fit:** B ist der Ausgangspunkt für weitere Validierungsversuche (z. B. LR 0,003, Dropout/L2, EarlyStopping mit geeigneter Patience). Nach mehreren Versuchen braucht man einen unberührten neuen Testdatensatz; der jetzige Test dient nicht zum Nachoptimieren.
3. **Datenqualität:** Daten mit korrekten Labels, repräsentativen Grenzfällen, klar dokumentierten Quellen. Standardisierung nur nach Split. Keine Duplikate über Splitgrenzen.
4. **Fehleranalyse:** Falsche Vorhersagen als TP/FP/FN/TN zählen, Ursachen untersuchen. Nicht einfach Accuracy maximieren. Schwellenwert nur anhand Validierung und dokumentierter Fehlerkosten wählen.
5. **KI-gestützte Codeentwicklung:** KI kann Code und Tests vorschlagen, Fehlermeldungen erklären, Hyperparameter-Versuche strukturieren. Mensch prüft Daten, Ausführung, Kennzahlen und Aussagen; keine erfundenen Logdateien. QUATTRO: Regelprüfung, Semantik, Evidenz, kritische Gegenprüfung.

### Nutzen für SupplierRisk AI
Das Lernlabor ist ein unabhängiger Lehrversuch, keine Messung des SupplierRisk-Hybridprototyps. Übertragbar sind die saubere Datenaufteilung, kontrollierte Vergleichsarme, Kennzahlen für seltene Risiken, Checkpoint-/Versionskonzept und nachvollziehbare Protokolle. Das gerade entwickelte DQ-Modul wird nicht durch dieses Netz ersetzt. Die 20 ausgewählten Projektakten sind eine begrenzte Evaluationsbasis, keine ausreichende repräsentative Trainingsbasis für ein neues belastbares neuronales Netz. Die 40 unabhängigen Hybrid-KI-Läufe bleiben separat.

**Prüfungsantwort in einem Satz:** Wir haben mit Keras ein binäres Netz mit 833 trainierbaren Parametern aufgebaut, an 2.400 synthetischen Datensätzen unter kontrollierten Bedingungen vier Varianten trainiert, das beste Modell ausschließlich anhand der Validierung gewählt und die Testleistung anschließend anhand mehrerer Kennzahlen bewertet.
