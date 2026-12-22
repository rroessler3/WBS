# TensorFlow und Keras – Lernskript und Praxislabor
KI-Manager · 22.12.2026

## Interaktives Lernlabor

**[Keras_TensorFlow_Lernlabor.html](Keras_TensorFlow_Lernlabor.html)** – sieben klickbare Lernschritte, integrierter Ratgeber, echte Trainingskurven, Hyperparameter, Confusion Matrix und Selbsttest. Über *Download raw file* speichern und lokal in Chrome/Edge öffnen, nicht in der GitHub-Quellcode-Ansicht. Kein Live-Training im Browser, keine Installation nötig. [Prüfprotokoll (12/12 automatisierte Checks; Browserprüfung noch offen)](Lernlabor_Testprotokoll.md).

## Unterrichtsmaterial
- [Lernskript als PDF (8 Seiten)](KI-Manager_Keras_TensorFlow_Skript.pdf)
- [Lernskript als Word-Dokument](KI-Manager_Keras_TensorFlow_Skript.docx)
- [Lernskript direkt auf GitHub lesen](KI-Manager_Keras_TensorFlow_Skript.md)
- [Praxislabor als ZIP herunterladen](Keras_TensorFlow_Labor.zip) – Code, Abhängigkeiten, Ergebnisse, Diagramme und Modell-Checkpoints (ohne Office-Dokumente).

## Praxisversuch
Vier echte CPU-Trainings mit TensorFlow 2.20/Keras 3.16, synthetische Daten (2.400 Fälle, acht Merkmale), 60/20/20-Split, 833 Modellparameter. Jede Variante ändert genau einen Hyperparameter gegenüber A.

| Variante | Batch | Learning Rate | Epochen | Test-Accuracy | Test-F1 |
|---|---:|---:|---:|---:|---:|
| A Basis | 32 | 0,001 | 25 | 90,83 % | 81,20 % |
| B Learning Rate | 32 | 0,01 | 25 | 93,13 % | 86,96 % |
| C Batch | 128 | 0,001 | 25 | 89,38 % | 77,73 % |
| D Epochen | 32 | 0,001 | 60 | 93,13 % | 86,19 % |

B wurde anhand des kleinsten Validierungsverlusts ausgewählt (Epoche 14), vor der Testauswertung. Vier Wiederholungen mit identischem Seed auf demselben Rechner lieferten exakt dieselben Kennzahlen. Das beweist keine Robustheit gegenüber neuen Daten oder Seeds. Das Labor enthält ausschließlich synthetische Lerndaten; es ist keine Prüfung des SupplierRisk-AI-Hybridmodells.

## Selbst ausführen (Windows PowerShell, Python 3.12)
ZIP entpacken und PowerShell im entpackten Ordner öffnen:

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe keras_training.py --output ergebnisse_neu
```

[Python-Code](keras_training.py) · [Paketversionen](requirements.txt) · [Testkennzahlen CSV](ergebnisse/results.csv) · [Vollständige Messdaten JSON](ergebnisse/results.json) · [Auswahl vor Test](ergebnisse/selection_before_test.json) · [Reproduzierbarkeit](reproduzierbarkeit.json) · [Laufprotokoll der Wiederholung](reproduktion.log)

[Loss-Kurven](ergebnisse/loss_verlauf.png) · [Accuracy-Kurven](ergebnisse/accuracy_verlauf.png) · [Testvergleich](ergebnisse/testvergleich.png)

Die gespeicherten Testdaten nicht für weiteres Hyperparameter-Tuning verwenden. Für neue Versuche nur die Validierung zur Auswahl nutzen und eine neue unberührte Testmenge einplanen.
