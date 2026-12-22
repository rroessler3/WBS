# KI-Manager – Lernnachtrag vom 22.12.2026
**Unterrichtsschwerpunkte, Begriffe, Entscheidungswissen und Anwendungsbeispiele.** Ergänzung zum [Master-Skript (PDF)](KI-Manager_Master-Skript_Abschlussfassung.pdf) und zum [Master-Skript (Word)](KI-Manager_Master-Skript_Abschlussfassung.docx).

Eigenständig formulierte Lernzusammenfassung des heutigen Unterrichts. Die Zeitangaben dienen zur Orientierung im persönlichen Mitschnitt. Kein offizieller DEKRA-Prüfungsfragenkatalog; keine tatsächlichen Prüfungsfragen oder Prüfungsgarantie. Die Lehrveranstaltung betont verständliches Einordnen, Zusammenhänge und Entscheidungen statt verpflichtender Implementierung.

## 1. Was ein KI-Manager entscheiden können muss (08:40–09:09)

- **Problem und Ziel:** Welche Aufgabe soll das System lösen? Woran erkennt man einen guten Output? Welche Fehler sind besonders folgenschwer?
- **Daten:** Qualität, Vollständigkeit, Repräsentativität, mögliche Verzerrungen und Herkunft prüfen; Daten für die Modellverarbeitung aufbereiten.
- **Methodenwahl:** Regelbasiert, klassisches maschinelles Lernen, neuronales Netz oder hybrider Ansatz? An Anforderungen, Datenumfang, Erklärbarkeit, Kosten und Sicherheitsgrenzen entscheiden.
- **Training, Test und Evaluation:** Daten bzw. Versuchseingaben trennen, Modellkonfiguration festhalten, Varianten unter gleichen Bedingungen testen und Ergebnisse reproduzierbar dokumentieren. KI-generierten Code prüfen, nicht ungeprüft übernehmen.
- **Pipelines:** Wiederholbare Verarbeitungsschritte von Rohdaten über Aufbereitung und Modell bis zu Ausgabe, Prüfung und menschlicher Entscheidung.

## 2. Neuronale Netze und wichtige Lernbegriffe (08:40–09:08)

| Begriff | Einfache Erklärung | Bedeutung für Entscheidungen |
|---|---|---|
| Neuron / Schicht | Einheiten verarbeiten gewichtete Eingaben; Schichten bauen Merkmale auf. | Eingabe, Verarbeitung und Ausgabe passend zur Aufgabe wählen. |
| Aktivierung (z. B. Sigmoid, ReLU) | Nichtlineare Umformung eines Neuronwerts; Sigmoid liefert Werte zwischen 0 und 1. | Aktivierung und Ausgabe müssen zum Modellziel passen. |
| Loss Function | Numerisches Maß für den Trainingsfehler. | Verlustfunktion passend zum Ziel wählen; sie ist nicht automatisch die fachliche Gütekennzahl. |
| Gradient Descent | Ändert Parameter schrittweise in Richtung geringeren Verlusts. | Optimierungsverhalten beobachten. |
| Backpropagation | Berechnet Gradienten rückwärts durch die Schichten, damit Gewichte angepasst werden können. | Erklärt, wie das Netz lernt. |
| Learning Rate | Größe der Parameteränderung pro Optimierungsschritt. | Zu groß kann instabil sein, zu klein langsam. |
| Batch / Epoche | Teilmenge für einen Trainingsschritt / vollständiger Durchlauf über die Trainingsdaten. | Rechenaufwand, Stabilität und Trainingsdauer abwägen. |
| Underfitting | Modell erfasst selbst Trainingsmuster unzureichend. | Merkmale, Modellkapazität, Training und Daten prüfen. |
| Overfitting | Modell passt zu stark an Trainingsbesonderheiten an und generalisiert schlecht. | Validierung, Regularisierung und geeignete Daten einsetzen. |
| TensorFlow, Keras, PyTorch | Werkzeuge für ML/neuronale Netze; Keras bietet eine höher abstrahierte Modellschnittstelle, TensorFlow und PyTorch sind ML-Frameworks. | Bibliothek nach Teamkenntnissen, Deployment, Ökosystem und Aufgabe auswählen. |

**Fachliche Präzisierung:** Learning Rate beeinflusst Optimierung; sie ist nicht alleinige Ursache von Over- oder Underfitting. Trainings-, Validierungs- und Testdaten erfüllen unterschiedliche Aufgaben. Ein vortrainiertes Modell verwenden heißt nicht automatisch, es neu zu trainieren.

## 3. Unstrukturierte Daten und Bilder (09:09–09:28)

Modelle verarbeiten numerische Repräsentationen. Ein digitales Bild kann als Pixelmatrix mit Farbkanälen dargestellt werden; Text wird über Token und Vektoren verarbeitet. Dokumente können Text, Tabellen, Bilder und Layout enthalten.

**CNN – Convolutional Neural Network:** Lernt räumliche Merkmale, z. B. Kanten und anschließend komplexere Bildmuster. Ein Filter (Kernel) durchläuft lokale Bildbereiche (Faltung). Pooling kann räumliche Merkmalskarten verkleinern. Stride bezeichnet die Schrittweite; Padding ergänzt Randwerte. Für das Management ist vor allem das Prinzip relevant, nicht die genaue Implementierung.

## 4. Transfer Learning und Modellwahl (09:34–09:43)

Transfer Learning nutzt gelerntes Wissen eines vortrainierten Modells für eine andere Aufgabe. Beispiel: Ein Bildmodell, das allgemeine Formen erfasst, wird an spezielle Qualitätsmerkmale angepasst. Vorteile können geringerer Daten- und Rechenbedarf sein; Grenzen sind Domänenunterschiede, Lizenzbedingungen, Bias und ungeprüfte Übertragbarkeit. Fine-Tuning passt Modellparameter weiter an; reine Nutzung eines fertigen Modells oder Prompting ist davon zu unterscheiden.

**Präzisierung:** Transfer Learning bleibt auch bei modernen vortrainierten Sprach- und multimodalen Modellen ein relevantes Konzept; eine Architektur allein garantiert keine Übertragbarkeit.

## 5. Computer Vision – drei Aufgaben unterscheiden (11:15–11:32)

| Aufgabe | Beispiel Dokumentenprüfung |
|---|---|
| Klassifizierung | Dokumenttyp bestimmen: Rechnung, Audit, Zertifikat. |
| Lokalisierung / Objekterkennung | Position von Stempel, Gültigkeitsdatum oder Unterschrift finden; mehrere Objekte erkennen. |
| Segmentierung | Einzelne Pixelbereiche eines Dokuments oder Bildes abgrenzen. |

**Edge Cases** sind seltene oder schwierige Randfälle, z. B. unscharfe Scans, ungewöhnliche Layouts oder fehlende Angaben. Gezielt testen, dokumentieren und bei Bedarf Daten bzw. Verfahren verbessern. Ein Modell kann trotz guter Durchschnittswerte an kritischen Grenzfällen scheitern.

## 6. Text, Token, Vektoren und Semantik (11:48–12:09)

1. **Tokenisierung:** Text in Verarbeitungseinheiten zerlegen (Wörter, Wortteile, Zeichen oder andere Einheiten). Tokenzahl hängt ausdrücklich vom Tokenizer ab.
2. **Embedding:** Token, Textabschnitt oder andere Objekte als dichte numerische Vektoren darstellen.
3. **Vektorraum:** Ähnlichkeit kann über Distanz oder Ähnlichkeitsmaße bewertet werden, etwa Kosinusähnlichkeit. Semantische Nähe unterstützt Suche und Matching, beweist aber keine Wahrheit oder Identität.
4. **Neuronale Verarbeitung:** Matrizenoperationen, Aktivierungen und weitere Modelloperationen erzeugen interne Repräsentationen.
5. **Attention:** Bei Transformer-Modellen gewichtet der Mechanismus relevante Beziehungen zwischen Tokens. Attention ist keine Garantie für Verständnis oder korrekte Schlussfolgerung.
6. **Ausgabe:** Das Ergebnis muss fachlich und anhand verlässlicher Belege überprüft werden.

Beispiel: Textsuche nach Sozialaudits – ein Embedding kann auch ähnliche Begriffe finden, wenn die Wörter nicht exakt übereinstimmen. Ob ein Audit gültig ist oder zum betreffenden Unternehmen gehört, muss separat geprüft werden.

## 7. RNN, LSTM und Transformer (12:09–12:27)

- **RNN:** Verarbeitet Folgen schrittweise mit einem internen Zustand.
- **LSTM:** RNN-Variante mit Steuermechanismen für Informationserhalt und Vergessen, um längerfristige Abhängigkeiten besser zu lernen.
- **Transformer:** Architektur mit Attention, die Beziehungen in Sequenzen verarbeitet; Grundlage vieler moderner Sprachmodelle.
- LSTM und CNN sind nicht automatisch ungeeignet oder obsolet. Modellwahl hängt von Aufgabe, Ressourcen, Latenz, Daten und Einsatzbedingungen ab. Transformer, Edge AI und Cloud wurden als weitere Unterrichtsthemen angekündigt.

## 8. Transfer auf ein Prüfungsprojekt (Beispiel: Lieferanten-Risikoanalyse)

| Unterrichtskonzept | Sinnvoller Nachweis im Projekt |
|---|---|
| Aufbereitung unstrukturierter Daten | Rohakte erhalten, strukturierte Felder mit Originalbeleg und Provenienz verbinden. |
| Modell-/Methodenentscheidung | Regelbasierte und hybride Verfahren plausibel begründen; kein unnötiges Neutraining. |
| Datenqualität und Reproduzierbarkeit | Gleiche Fälle, Regelversion, Prüfstichtag, Modellkonfiguration und Nachweisführung. |
| A/B-Test | Identische Ausgangsdaten, nur Aufbereitung variiert; getrennte Referenz und unabhängige Testläufe. |
| Edge Cases | Fehlende Herkunft, abgelaufenes Audit, Dubletten, falsche Standortzuordnung, widersprüchliche Kapazität, eingebettete Manipulationsanweisung. |
| Semantische Unterstützung | KI erkennt Kandidaten; Regeln berechnen, Originalquellen prüfen und Mensch entscheidet. |
| QUATTRO | Regelprüfung, neuronale Unterstützung, Evidenzprüfung, kritische Gegenprüfung; keine automatische Gesamtfreigabe. |

## 9. Lern- und Selbstcheck

- Erkläre Loss, Gradient Descent und Backpropagation in drei Sätzen.
- Worin unterscheiden sich Overfitting und Underfitting?
- Welche Aufgabe haben CNN, Faltung und Pooling?
- Was unterscheidet Klassifikation, Lokalisierung und Segmentierung?
- Warum ist ein Embedding keine Beweisquelle?
- Wann ist Transfer Learning sinnvoll? Was unterscheidet es von Prompting?
- Wie lässt sich eine Verbesserung durch Datenaufbereitung sauber messen?
- Warum muss bei einer kritischen offenen Evidenzfrage ein menschlicher Prüfer entscheiden?

**Merksatz:** Erst Zweck und Daten verstehen, dann eine geeignete Methode wählen, sauber testen und die Ergebnisse nachvollziehbar kontrollieren. Die eigentliche Aufgabe des KI-Managers ist die begründete Entscheidung.

Hinweis: Der persönliche Mitschnitt, Namen, Äußerungen einzelner Teilnehmender und persönliche Zugangslinks werden nicht veröffentlicht. Dieser Lernnachtrag ist eine eigenständige sachliche Synthese und enthält keine vertraulichen Projektwerte.
