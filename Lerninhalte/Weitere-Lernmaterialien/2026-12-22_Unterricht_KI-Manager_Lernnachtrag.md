# KI-Manager – Transkript-Handout: 21. und 22. Dezember 2026

**Konsolidierte Lernfassung · Stand 23.12.2026 · Ergänzung J zum Master-Skript**

Dieses Handout verbindet die Unterrichtsschwerpunkte beider Tage mit den Kapiteln 1–17 und Ergänzungen A–I des Master-Skripts; die vorliegende Ergänzung J ist dort inzwischen vollständig integriert. Es ist eine eigenständig formulierte Lernhilfe, kein Originalmitschnitt und kein offizieller Prüfungsfragenkatalog.

**Lernziel:** Begriffe erklären, Zusammenhänge verstehen, eine Methode für einen konkreten Use Case auswählen und ihre Eignung nachvollziehbar prüfen. Es geht nicht primär darum, ein Modell selbst programmieren zu können.

- [Master-Skript (PDF, Ergänzungen A–J)](KI-Manager_Master-Skript_Abschlussfassung.pdf)
- [Master-Skript (Word)](KI-Manager_Master-Skript_Abschlussfassung.docx)
- [Keras-/TensorFlow-Skript](https://github.com/rroessler3/WBS/blob/main/Lerninhalte/Weitere-Lernmaterialien/Keras_TensorFlow_2026-12-22/KI-Manager_Keras_TensorFlow_Skript.md)
- [Keras-/TensorFlow-Lernlabor](Keras_TensorFlow_2026-12-22/Keras_TensorFlow_Lernlabor.html)
- [Weitere Lernmaterialien und Labore](README.md)

## 1. Lernlandkarte

| Bereich | Kernbegriffe | Was du entscheiden können solltest |
|---|---|---|
| Aufbau neuronaler Netze | Neuron, Layer, Gewichte, Bias, Aktivierung | Wie wird eine Eingabe in eine Ausgabe umgesetzt? |
| Lernen | Forward Pass, Loss, Backpropagation, Gradient Descent | Wie verändert sich das Modell, und woran erkennt man gutes Training? |
| Modellqualität | Batch, Epoche, Lernrate, Overfitting, Underfitting, Regularisierung | Welche Trainingsparameter und Gegenmaßnahmen sind sinnvoll? |
| Werkzeuge | TensorFlow, Keras, PyTorch, scikit-learn, JAX | Welches Werkzeug ist für Aufgabe, Team und Betrieb geeignet? |
| Bilder und Dokumente | CNN, Kernel, Pooling, OCR, Klassifikation, Detektion, Segmentierung | Welcher Verarbeitungsschritt wird wirklich benötigt? |
| Sprache und Sequenzen | NLP, Token, Embedding, RNN, LSTM, Transformer, Attention | Welche Repräsentationen helfen, welche Grenzen bleiben? |
| Einsatzentscheidung | Regelsoftware, ML, vortrainierte KI, Transfer Learning, hybride Systeme | Wie viel Automatisierung ist nötig und wirtschaftlich? |
| Betrieb und Evaluation | Datenqualität, Benchmarks, Latenz, Edge, Cloud, Reproduzierbarkeit | Wie prüfe ich Qualität, Sicherheit, Ressourcen und Nutzen? |

## 2. Aufbau eines neuronalen Netzes

Ein künstliches Neuron berechnet aus Eingaben x, Gewichten w und einem Bias b einen Wert z; anschließend wird eine Aktivierungsfunktion angewendet. Vereinfacht: z = Summe(w × x) + b, Ausgabe = f(z).

Beispiel: x = (2, 1), w = (0,5; −0,2), b = 0,1. Daraus folgt z = 0,9. ReLU ergibt 0,9, Sigmoid ungefähr 0,711. Solche Werte werden an nachfolgende Schichten weitergegeben.

| Begriff | Erklärung |
|---|---|
| Input Layer | Eingabeschicht; erhält beispielsweise numerische Merkmale, Pixel oder Token-Repräsentationen. |
| Hidden Layer | Verborgene Verarbeitungsschicht; lernt Zwischenrepräsentationen. |
| Output Layer | Ausgabeschicht; liefert etwa einen Zahlenwert, Klassenscores oder Wahrscheinlichkeitswerte. |
| Gewicht (weight) | Lernbarer Parameter für den Einfluss einer Verbindung. |
| Bias (Modellparameter) | Lernbarer additiver Verschiebungsparameter; nicht dasselbe wie gesellschaftliche oder statistische Verzerrung. |
| Aktivierung | Nichtlineare Funktion, mit der tiefere Netze komplexe Zusammenhänge abbilden können. |
| ReLU | max(0,z); häufige Aktivierung in versteckten Schichten. |
| Sigmoid | Abbildung auf Werte zwischen 0 und 1; häufig für binäre Ausgaben geeignet. |
| Softmax | Wandelt mehrere Scores einer exklusiven Klassifikation in eine Verteilung mit Summe 1 um. |

Eine Modellwahrscheinlichkeit ist nicht automatisch korrekt kalibriert oder ein Beweis. Bei mehr als zwei Klassen ist zu unterscheiden, ob genau eine Klasse zutrifft oder mehrere gleichzeitig (Multi-Label).

### Trainingszyklus

1. **Forward Propagation:** Die Eingabe wird in Vorhersagen weiterverarbeitet.
2. **Loss:** Eine Verlustfunktion misst, wie weit die Vorhersage vom Ziel abweicht.
3. **Backpropagation:** Die Kettenregel berechnet Gradienten des Loss nach den lernbaren Parametern.
4. **Optimizer:** Ein Optimierungsverfahren verändert die Parameter auf Grundlage der Gradienten.
5. Wiederholen und die Leistung auf unabhängigen Validierungsdaten beobachten.

Gradient Descent ist das Grundprinzip des Gradientenabstiegs: neues Gewicht = altes Gewicht − Lernrate × Gradient. Bei w = 0,5, Lernrate 0,1 und Gradient 0,4 ergibt sich w_neu = 0,46. Ein Optimierungsschritt garantiert nicht, dass der Testfehler sinkt oder das globale Minimum erreicht wird. Backpropagation berechnet Gradienten; der Optimizer führt die Aktualisierung aus.

Typische Verlustfunktionen: mittlerer quadratischer Fehler (Regression) und Kreuzentropie (Klassifikation). Loss ist nicht gleich Accuracy: Zwei Modelle können dieselbe Trefferrate, aber verschieden sichere beziehungsweise verschieden kalibrierte Vorhersagen haben.

## 3. Lernparameter und Modellqualität

| Stellgröße | Bedeutung | Worauf achten? |
|---|---|---|
| Learning Rate | Schrittweite der Optimierung | Zu groß kann instabil sein; zu klein kann das Training verlangsamen. |
| Batch Size | Beispiele pro Optimierungsschritt | Speicherbedarf, Gradientenrauschen und Laufzeit abwägen. |
| Epoch | Vollständiger Durchlauf über Trainingsdaten | Mehr Epochen können helfen, müssen aber durch Validierung kontrolliert werden. |
| Step / Iteration | Ein Trainingsschritt | Nicht mit Epoche verwechseln. |
| Hyperparameter | Vor oder während des Trainings festgelegte Steuergrößen | Gezielt variieren, nicht anhand des endgültigen Tests auswählen. |
| Modellkapazität | Fähigkeit, komplexe Muster abzubilden | Größere Netze sind nicht grundsätzlich besser. |
| NaN | Nicht definierter numerischer Wert | Mögliche Daten- oder Rechenprobleme untersuchen; keine Gütekennzahl. |

Rechenbeispiel: 1.000 Trainingsbeispiele, Batch-Größe 100 und 5 Epochen ergeben bei vollständigen Batches 50 Optimierungsschritte. Bei Batch-Größe 200 wären es 25. Die Zahl der gelesenen Trainingsbeispiele bleibt bei gleicher Epochenzahl gleich.

### Lernkurven richtig lesen

| Beobachtung | Mögliche Diagnose | Sinnvolle Maßnahme |
|---|---|---|
| Trainings- und Validierungsfehler beide hoch | Underfitting, fehlerhafte Merkmale, zu wenig Training oder Datenprobleme | Daten, Architektur und Optimierung prüfen. |
| Train-Loss sinkt, Val-Loss steigt nachhaltig | Overfitting | Regularisierung, ausreichend vielfältige Daten, Early Stopping. |
| Beide Verluste verbessern sich und bleiben stabil | Gutes Indiz für Generalisierung | Modellwahl auf Validierung; separaten Test durchführen. |
| Verlust springt stark oder wird NaN | Numerische Instabilität, Lernrate oder Datendefekt | Eingaben, Skalierung, Loss und Optimizer prüfen. |

Die Diagnose ist nicht aus einem einzelnen Wert abzulesen. Eine hohe Trainingsgenauigkeit allein genügt nicht. Undertraining bedeutet, dass der Trainingsprozess noch nicht ausreichend fortgeschritten ist; Underfitting kann auch durch fehlende Modellkapazität entstehen.

### Regularisierung und Generalisierung

- **Dropout:** Deaktiviert beim Training zufällig bestimmte Aktivierungen. Bei normaler Inferenz wird Dropout nicht wie beim Training angewendet.
- **Early Stopping:** Beendet das Training, wenn eine vorgegebene Validierungskennzahl nicht mehr ausreichend besser wird; optional den besten Parameterstand wiederherstellen.
- **L1 / L2:** Ergänzen den Trainingsverlust um eine Strafkomponente für große Gewichte (L1 begünstigt Sparsität; L2 bestraft quadratisch).
- **Data Augmentation:** Erzeugt sinnvolle Varianten von Trainingsbeispielen; die fachliche Bedeutung muss dabei erhalten bleiben.
- **Datenvielfalt:** Teste andere Layouts, Aufnahmebedingungen, Geräte, Lieferanten oder Zeiträume; verhindere Datenleckage zwischen Datensätzen.

## 4. Trainings-, Validierungs- und Testdaten

| Teilmenge | Zweck |
|---|---|
| Training | Modellparameter lernen. |
| Validierung | Architektur, Hyperparameter, Schwellenwerte oder Trainingsabbruch auswählen. |
| Test | Das fertig ausgewählte Modell einmal abschließend unter vorher festgelegten Bedingungen bewerten. |

Beispiel: Aus 1.000 unabhängigen Beispielen kann man 700/150/150 aufteilen. Das ist eine mögliche Aufteilung, keine Pflichtquote. Bei zusammengehörigen Dokumenten oder zeitabhängigen Daten muss nach Gruppen beziehungsweise Zeit getrennt werden. Nahezu identische Dubletten dürfen nicht über Trainings- und Testgrenzen verteilt werden. Vorverarbeitung wie Skalierung wird mit Trainingsdaten angepasst und anschließend auf die übrigen Daten angewendet.

Bei einem bereits vortrainierten Sprachmodell ist eine projektspezifische Eingabe noch kein Training. Auch ohne eigenes Training braucht das Gesamtverfahren eine unabhängige Evaluation. Falls Validierungsergebnisse zur Verbesserung eines Prompts verwendet werden, ist danach ein neuer, unangetasteter Test nötig.

### Messgrößen (für eindeutig definierte positive und negative Fälle)

- Accuracy = (TP + TN) / (TP + TN + FP + FN).
- Precision = TP / (TP + FP); wie viele erkannte Auffälligkeiten sind wirklich positiv?
- Recall = TP / (TP + FN); wie viele tatsächliche Auffälligkeiten werden gefunden?
- F1 = 2 × Precision × Recall / (Precision + Recall).

Didaktisches Beispiel, keine Projektergebnisse: 100 Fälle, TP=18, TN=72, FP=8, FN=2. Accuracy 90 %, Precision 69,2 %, Recall 90 %, F1 78,3 %. Ein kritischer falsch-negativer Fall kann dennoch schwerwiegend sein. Bei nicht definierten Nennern muss die Auswertungsregel vorab dokumentiert werden.

Weitere Methoden: Cross-Validation für Modellwahl bei geeigneter Datenlage, A/B-Vergleich unter gleichen Bedingungen, Stresstests, Grenzfälle und Robustheitstests. Ein Modellvergleich muss auch Fehlerarten, Laufzeit, Kosten und Qualität der Nachweise berücksichtigen.

## 5. Werkzeuge und der Weg vom Code zum Ergebnis

| Werkzeug | Einordnung |
|---|---|
| TensorFlow | ML-Framework für Berechnung, Training und Bereitstellung. |
| Keras | Höher abstrahierte Schnittstelle zum Aufbau und Training neuronaler Modelle; Backend und Version bei Reproduktion festhalten. |
| PyTorch | ML-Framework mit Tensoroperationen und automatischer Differenzierung. |
| scikit-learn | Bibliothek u. a. für klassische ML-Methoden, Vorverarbeitung und Evaluation. |
| JAX | Bibliothek für numerische Berechnung, automatische Differenzierung und Transformationen. |
| pip | Paketinstallationswerkzeug für Python; nicht identisch mit der import-Anweisung. |

Typischer Ablauf im Keras-Umfeld (schematisch): Daten vorbereiten → Modell und Layer definieren → compile (Loss, Optimizer, Metrics konfigurieren) → fit (Training) → evaluate (Auswertung) → predict (Inferenz) → Modell und Metadaten speichern. Versionen, Seeds, Datenaufteilung und Rechenumgebung dokumentieren. Zufallsseeds allein garantieren keine bitgenaue Reproduzierbarkeit auf jeder Hardware.

Vertiefung: Im [Keras-Lernlabor](Keras_TensorFlow_2026-12-22/Keras_TensorFlow_Lernlabor.html) können Basisversuch, Lernrate, Batch-Größe und Epochen verglichen werden. Gespeicherte Resultate und Versuchsdokumentation sind im [Laborordner](https://github.com/rroessler3/WBS/tree/main/Lerninhalte/Weitere-Lernmaterialien/Keras_TensorFlow_2026-12-22/) zu finden. Resultate eines Lernversuchs dürfen nicht als Beleg für die Qualität eines anderen Produktionssystems ausgegeben werden.

## 6. Methodenwahl: Muss es überhaupt KI sein?

| Methode | Eignet sich besonders für | Grenzen |
|---|---|---|
| Klassische Software / Regeln | Eindeutige, stabile Entscheidungen und Berechnungen | Schwierig bei unstrukturierten, mehrdeutigen Eingaben. |
| Klassisches ML | Lernbare Muster in geeigneten Daten, etwa Klassifikation, Regression oder Clustering | Datenbedarf; Generalisierung und Modellpflege. |
| Vortrainiertes generatives Modell | Text, Dokumente, semantische Aufgaben und flexible Eingaben | Halluzinationen, Datenschutz, Kosten, Variabilität und Nachweisbedarf. |
| Eigenes neuronales Modell | Eng definierte Aufgaben mit ausreichend geeigneten Trainingsdaten und klarer Nutzenhypothese | Training, Expertise, Rechenleistung, Wartung und Tests. |
| Hybrid | Kombination aus flexibler Erkennung, festen Regeln und Nachweisprüfung | Schnittstellen und Gesamtverfahren müssen ebenfalls getestet werden. |

Ein KI-Manager beginnt bei Geschäftsziel, Fehlerfolgen und vorhandenen Daten. Kläre: Muss das Ergebnis erklärbar, deterministisch oder sehr schnell sein? Welche Daten dürfen wo verarbeitet werden? Gibt es ausreichend menschliches Fachwissen und Ressourcen? Gibt es einfachere Alternativen? Erst danach folgen Modellwahl und technische Umsetzung.

Daten, die während betrieblicher Prozesse beiläufig entstehen (Data Exhaust), können nützlich sein, sind aber nicht automatisch repräsentativ, korrekt oder für einen neuen Zweck verwendbar. Datenqualität und Nutzungsrechte sind separat zu prüfen.

## 7. Unstrukturierte Daten, Computer Vision und CNN

Text, Bilder, Audio und Dokumente sind nicht unmittelbar für jede Rechenmethode geeignet. Ein System erzeugt deshalb numerische Darstellungen. Ein Bild besteht beispielsweise aus Pixelwerten und Farbkanälen; ein Dokument kann Text, Tabellen, Layout und gescannte Bildbestandteile enthalten.

**Convolutional Neural Network (CNN):** Ein Netz mit Faltungsschichten verarbeitet lokale Bereiche und lernt Filter für visuelle Muster. Mehrere Schichten bauen aus einfachen Merkmalen, etwa Kanten, komplexere Merkmale auf.

| Begriff | Erklärung |
|---|---|
| Kernel / Filter | Kleine Matrix lernbarer Gewichte, die auf lokale Eingabefelder angewendet wird. |
| Faltung | Berechnet Merkmalskarten, indem der Filter über Eingabebereiche verschoben wird. |
| Stride | Schrittweite des Filters; beeinflusst die räumliche Ausgabegröße. |
| Padding | Ergänzt Randwerte, um die Verarbeitung am Rand und Ausgabegröße zu steuern. |
| Pooling | Verdichtet lokale Merkmalsfelder, z. B. durch Maximum oder Mittelwert. |

Beispiel Max-Pooling: Aus [[1, 4], [2, 3]] wird der Wert 4; beim Average-Pooling wäre es 2,5. Pooling kann Rechenaufwand reduzieren, dabei können räumliche Details verloren gehen.

| Aufgabe | Beispiel |
|---|---|
| Klassifikation | Ist das Bild eine Rechnung, ein Zertifikat oder ein Audit? |
| Lokalisierung | Wo auf dem Dokument befindet sich ein Stempel? |
| Objekterkennung / Detection | Welche Objekte sind vorhanden, und wo liegen sie? |
| Segmentierung | Welche Pixel oder Bereiche gehören zu einem Objekt oder einer Klasse? |
| OCR (Optical Character Recognition) | Schrift aus einem Bild in maschinenlesbaren Text umwandeln. |

Eine KI, die Text aus einem Scan liest, ist nicht automatisch zur Echtheitsprüfung befähigt. Bildmodelle, OCR und multimodale Modelle können sich ergänzen; auch moderne Architekturen machen eine dokumentierte Validierung nicht überflüssig.

**Edge Cases:** seltene, schwer erkennbare oder ungewöhnliche Eingaben. Beispiele: schiefe, sehr helle oder unscharfe Fotos, andere Sprachen, unbekannte Dokumentlayouts, beschädigte Tabellen. Teste solche Fälle separat und definiere sichere Rückfragen oder manuelle Weiterleitung.

## 8. Transfer Learning, Fine-Tuning und Modellgröße

Transfer Learning überträgt bereits gelernte Repräsentationen auf eine neue Aufgabe. Häufig wird ein vortrainiertes Modell als Ausgangspunkt genutzt, ein Teil der Parameter eingefroren und eine neue Ausgabeschicht trainiert oder das gesamte Modell kontrolliert weiter angepasst.

- **Feature Extraction:** gelernte Merkmale nutzen, ohne alle Basisparameter zu verändern.
- **Fine-Tuning:** bestehende Parameter gezielt weitertrainieren.
- **Prompting:** ein Modell durch Eingaben steuern, ohne seine Parameter zu ändern.
- **Retrieval / RAG:** passende externe Dokumente zur Eingabe hinzufügen; das ist keine automatische Parameteränderung.
- **Catastrophic Forgetting:** Beim Weiterlernen können früher gelernte Fähigkeiten verloren gehen; alte und neue Aufgaben müssen deshalb kontrolliert bewertet werden.

Transfer Learning bleibt auch bei modernen vortrainierten Netzen und Transformern relevant. Attention löst nicht automatisch alle Probleme des Weiterlernens. Viele Parameter oder beeindruckende Benchmarks garantieren keine Güte im eigenen Prozess. Englisches B (billion) bedeutet im Deutschen Milliarde, nicht Billion. Speicherbedarf hängt u. a. von Parameterzahl, numerischer Genauigkeit, Kontext und Laufzeitumgebung ab.

## 9. Textverarbeitung: Von Sprache zu Vektoren

1. **NLP (Natural Language Processing):** Verarbeitung natürlicher Sprache, beispielsweise Klassifikation, Extraktion oder Textgenerierung.
2. **Tokenisierung:** Zerlegung von Text in Verarbeitungseinheiten. Ein Token kann ein Wort, Wortteil, Zeichen oder anderes codiertes Element sein; Tokenzahl ist tokenizerabhängig.
3. **Embedding:** Numerischer Vektor für Token, Textabschnitte oder andere Objekte. Vektoren können semantische Beziehungen erfassen, nicht jedoch deren Wahrheit garantieren.
4. **Vektorraum und Ähnlichkeit:** Beispielsweise Kosinusähnlichkeit zur Auswahl relevanter Dokumente. Ähnliche Ausdrücke führen nicht zwingend zu identischer Bedeutung.
5. **Kontextbezogene Verarbeitung:** Modelloperationen erzeugen abhängig vom Kontext neue Repräsentationen.
6. **Ergebnis:** Klassifikation, Extraktion, Ähnlichkeitsliste oder generierter Text; fachlich überprüfen.

Beispiel: Die Suche nach „Prüfbericht“ kann auch passende Abschnitte mit dem Wort „Audit“ finden. Das beweist weder, dass ein Dokument gültig ist, noch dass es zur gesuchten Organisation gehört. Originalbeleg, Identität, Datum und Kontext müssen separat kontrolliert werden.

## 10. Sequenzmodelle, Attention und generative KI

| Architektur | Grundidee und Einsatz |
|---|---|
| RNN | Verarbeitet Sequenzen schrittweise und trägt einen internen Zustand weiter. |
| LSTM | Spezielle RNN-Variante mit Steuermechanismen für Informationserhalt, Aktualisierung und Vergessen. |
| CNN | Lernt lokale Muster; nicht auf Bilder beschränkt. |
| Transformer | Verarbeitet Beziehungen zwischen Sequenzelementen mit Attention und weiteren Modellbausteinen. |
| Multimodales Modell | Verarbeitet mehrere Modalitäten, etwa Text und Bilder; konkrete Eingaben und Ausgaben sind modellabhängig. |

**Attention** gewichtet Beziehungen zwischen Repräsentationen. Multi-Head Attention nutzt mehrere berechnete Beziehungsmuster. Positionen und Reihenfolge müssen ebenfalls repräsentiert werden. Generative Sprachmodelle können neue Token schrittweise vorhersagen; bei GPT steht G für Generative, P für Pre-trained, T für Transformer. Ein solcher Mechanismus ermöglicht leistungsfähige Sprachverarbeitung, aber garantiert weder Faktenrichtigkeit noch zuverlässige Begründungen.

Ein Modell kann im Kontext Informationen nutzen, ohne aus der einzelnen Unterhaltung dauerhaft neue Parameter zu lernen. Nicht jedes LLM ist ein GPT, und nicht jede Transformer-Anwendung ist generativ.

## 11. Betrieb: lokale KI, Edge AI, Cloud und Leistung

| Kriterium | Lokal / Edge | Cloud / externer Dienst |
|---|---|---|
| Datenverarbeitung | Kann näher am Gerät oder Datenursprung stattfinden | Übertragung und vertragliche Rahmenbedingungen prüfen |
| Ressourcen | Speicher, Energie und Hardware vor Ort begrenzen | Skalierbarkeit und laufende Kosten beachten |
| Reaktionszeit | Offlinebetrieb und geringe Netzwerkabhängigkeit möglich | Netzwerklatenz, Dienstverfügbarkeit und Antwortzeit berücksichtigen |
| Wartung | Verantwortung für Updates, Monitoring und Sicherheit selbst organisieren | Abhängigkeit von Schnittstellen, Dienstversionen und Anbieter |

Edge AI bezeichnet Verarbeitung möglichst nahe am Entstehungs- bzw. Einsatzort der Daten. Lokal und Edge sind nicht identisch: Ein lokales Rechenzentrum ist nicht zwingend ein Edge-Gerät. CPU, GPU und spezialisierte Beschleuniger unterscheiden sich in geeigneten Rechenaufgaben und Kosten. Quantisierung kann Speicher- und Rechenbedarf senken, aber die Ergebnisqualität verändern.

**Benchmark** bedeutet standardisierte Leistungsprüfung. Ergänze allgemeine Benchmarks durch eigene repräsentative Testfälle. TTFT (Time to First Token) ist die Zeit bis zur ersten generierten Token-Ausgabe; dazu gehören weitere Kriterien wie Gesamtlaufzeit, Durchsatz, Speicherbedarf und Fehlerrate. Wähle Modellgröße und Infrastruktur nach gemessenem Nutzen, nicht nach Marketing oder bloßer Parameterzahl.

## 12. Transfer in ein eigenes Prüfungsprojekt

Beispiel: Ein Unternehmen möchte eingehende Lieferantendokumente maschinenunterstützt vorsortieren. Die folgenden Schritte sind ein allgemeines, fiktives Lernbeispiel; sie enthalten keine vertraulichen Projektakten oder Soll-Referenzen.

1. Ziel und Fehlerrisiken festlegen: Hinweise erkennen, nicht automatisch Lieferanten freigeben.
2. Rohdateien und Herkunft erhalten; Dokumenttyp, extrahierte Felder und Originalfundstellen strukturiert erfassen.
3. Einfachen regelbasierten Vergleich als Baseline festlegen; semantisches Modell nur einsetzen, wenn ein nachvollziehbarer Zusatznutzen erwartet wird.
4. Vorverarbeitung, Modellversion, Eingabe- und Ausgabeschema, Testdesign und Grenzfälle dokumentieren.
5. Beispiele mit unabhängigen Referenzen unter gleichen Bedingungen vergleichen; nur die untersuchte Variable ändern.
6. False Positives, False Negatives, Unklarheiten, Belegtreue, Kosten, Laufzeit und Stabilität bewerten.
7. Unklare oder kritische Fälle zur menschlichen Prüfung zurückstellen; keine unbegründete automatische Freigabe.

QUATTRO als Lernbeispiel: (1) Regelprüfung, (2) semantische Prüfung, (3) Evidenzprüfung, (4) kritische Gegenprüfung. Die vier Sichtweisen ergänzen einander; sie ersetzen keine unabhängige menschliche Entscheidung.

### Datenpipeline

Rohdaten → Eingangskontrolle → strukturierte Daten und Provenienz → Erkennung/Extraktion → Regelbewertung und Evidenz → Ergebnisprüfung → menschliche Entscheidung → protokollierte Verbesserung.

### Praktischer Methodenvergleich

| Frage | Nachweis |
|---|---|
| Ist eine KI notwendig? | Vergleich mit einfacher Regelsoftware. |
| Entsteht Nutzen durch Datenaufbereitung? | A/B-Vergleich derselben Ausgangsfälle mit einer vorab festgelegten Änderung. |
| Werden kritische Fehler übersehen? | Separater Recall und dokumentierte Einzelfallanalyse. |
| Ist das Ergebnis belegbar? | Jede wesentliche Aussage mit nachvollziehbarer Originalfundstelle. |
| Ist der Betrieb verantwortbar? | Test-, Kontroll-, Eskalations- und Kostenkonzept. |

## 13. Lernübungen und kurze Musterantworten

| Frage | Antwort / Erwartung |
|---|---|
| Warum braucht ein tiefes Netz Aktivierungen? | Nichtlinearität macht komplexere Zusammenhänge darstellbar. |
| Unterschied Backpropagation und Gradient Descent? | Gradienten berechnen versus Parameter anhand der Gradienten ändern. |
| Was ist eine Epoche? | Ein vollständiger Durchlauf über die Trainingsdaten. |
| Warum können mehr Epochen schaden? | Modell kann sich zunehmend an Besonderheiten der Trainingsdaten anpassen. |
| Was ist die Aufgabe der Validierung? | Modellauswahl und Hyperparametersteuerung ohne Nutzung des finalen Tests. |
| Wieso sind Loss und Accuracy verschieden? | Loss misst eine Zielabweichung; Accuracy zählt korrekte Kategorien. |
| Was macht Pooling? | Lokale Merkmalskarten verdichten. |
| CNN versus Klassifikation? | CNN ist eine Architektur; Klassifikation ist eine Aufgabe. |
| Detection versus Segmentierung? | Objekte und Positionen bestimmen versus Pixelbereiche zuordnen. |
| Sind Token immer Wörter? | Nein; Einheiten hängen vom Tokenizer ab. |
| Was ist ein Embedding? | Numerische Repräsentation, die Ähnlichkeitssuche ermöglichen kann. |
| Warum ist semantische Ähnlichkeit kein Beweis? | Nähe im Vektorraum belegt weder Wahrheit noch Identität. |
| Was bedeutet Transfer Learning? | Gelernte Repräsentationen auf eine andere Aufgabe übertragen. |
| Ist Prompting Fine-Tuning? | Nein; Prompting ändert die Eingabe, Fine-Tuning die Parameter. |
| Wozu LSTM? | Sequenzen verarbeiten und längerfristige Abhängigkeiten über Steuermechanismen lernen. |
| Was macht Attention? | Beziehungen zwischen Repräsentationen kontextabhängig gewichten. |
| Warum nicht einfach das größte Modell? | Nutzen, Qualität, Kosten, Betrieb und Ressourcen müssen zum Use Case passen. |
| Wann sind Regeln vorzuziehen? | Bei klar definierten, überprüfbaren Vorgaben, die keine lernbasierte Erkennung erfordern. |

**Prüfungsübung:** Erkläre in 60 Sekunden einen eigenen Use Case mit Ziel, Daten, Methodenentscheidung, Testverfahren und menschlicher Kontrolle. Nenne einen Grenzfall und eine Abbruchbedingung. Unterscheide beobachtete Testergebnisse von geplanten Messungen.

## 14. Quellen- und Qualitätsvermerk

- Grundlage: Unterrichtseinheiten vom 21.12.2026 und 22.12.2026 sowie das bereits veröffentlichte Master-Skript und Lernnachtrag vom 22.12.2026.
- Die beiden bereitgestellten Mitschriften vom 22.12. wurden als inhaltliche Dublette behandelt; Lernbegriffe wurden zusammengeführt.
- Fachbegriffe wurden normalisiert und missverständliche Vereinfachungen präzisiert (u. a. Batch statt Badge, Generative statt General beim GPT-Akronym, Milliarde statt Billion, Transfer Learning, Training versus Inferenz).
- Die Rechenbeispiele und Selbstcheckfragen sind neu formulierte Lernhilfen, keine offiziellen Prüfungsfragen und keine Ergebnisse eines realen Projekts.
- Persönliche Mitschnitte, Teilnehmeräußerungen, Namen, personenbezogene Angaben, persönliche Links und vertrauliche Referenzdaten sind nicht Bestandteil der öffentlichen Fassung.

[Zur Übersicht der Lernmaterialien](README.md)


## Fortsetzung: Unterrichtsauftrag vom 23.12.2026

[Ergänzung K – Sprache, generative KI und Multimodalität](Weihnachtslabor_2026-12-23/Lernnachtrag_K.md) · [Interaktives QUATTRO-Weihnachtslabor](Weihnachtslabor_2026-12-23/QUATTRO_Weihnachtslabor_2026.html). Die drei neuen Lern-Praxisfälle sind keine unabhängigen Messungen und ändern weder das eingefrorene Regelwerk noch einen Freigabestatus.
