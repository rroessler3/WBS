# Ergänzung K – Sprache, generative KI und Multimodalität
Unterrichtsauftrag vom 23.12.2026 · WBS KI-Manager · Weihnachts-Lernlabor

**Lernziel:** Du kannst erklären, wie ein Modell Sprache als Zahlen verarbeitet, wann RNN, LSTM oder Transformer sinnvoll sind und wie generative und multimodale KI kontrolliert in ein Prüfprojekt integriert werden.

## K.1 – Von Sprache zu Zahlen
- Tokenisierung zerlegt Text in Wörter, Teilwörter, Zeichen oder Bytes, abhängig vom Tokenizer. Aus den Tokens entstehen IDs im Vokabular. Ein Token ist nicht zwingend ein Wort. Die IDs sind keine Bedeutungswerte.
- Vektorisierung bildet Daten auf Zahlenvektoren ab. One-Hot kodiert die Token-ID als Vektor; Bag-of-Words zählt Wörter ohne Reihenfolge; TF-IDF gewichtet häufige Wörter im Dokument und relativ seltene Wörter im Korpus stärker.
- Ein Embedding ist ein dichter, gelernter Vektor. Ähnliche Kontexte können nahe Repräsentationen ergeben. Wort-Embeddings sind nicht dasselbe wie kontextabhängige Token- oder Satz-Embeddings. Die einzelnen Dimensionen haben meist keine einfach benennbare Bedeutung.
- Semantische Ähnlichkeit: Kosinusähnlichkeit vergleicht die Richtung zweier Vektoren: Skalarprodukt geteilt durch beide Vektorlängen. Werte liegen zwischen −1 und +1; ein Nullvektor liefert keinen definierten Wert. Ähnlichkeit ist weder Wahrheit noch Übereinstimmung in allen Details. Negation, Zahlen und Identitäten müssen gesondert geprüft werden.

Beispiel: „Audit fehlt“ und „Audit vorhanden“ teilen den Begriff Audit, haben aber entgegengesetzte Aussagen. Das Lernlabor berechnet echte Wortzählvektoren und Kosinuswerte im Browser; die illustrative Konzeptdarstellung ist ausdrücklich kein trainiertes Embedding. Ein echtes Embedding-Modell müsste mit ausgewählten deutschen Fachtexten und Negations-/Zahlenkontrasten evaluiert werden.

## K.2 – RNN, LSTM und Transformer
| Architektur | Mechanismus | Geeignet und Grenzen |
|---|---|---|
| RNN | Verarbeitet Sequenz schrittweise; der versteckte Zustand wird an den nächsten Schritt weitergegeben. | Zeitreihen, kurze Text-/Signalfolgen. Lange Abhängigkeiten sind wegen schrumpfender oder explodierender Gradienten schwierig; sequentielle Berechnung begrenzt Parallelisierung. |
| LSTM | Erweiterung des RNN mit Zellzustand und lernbaren Gates (Eingabe, Vergessen, Ausgabe in der üblichen modernen Form). | Längere Sequenzen, Messwerte, Sprache, Nachfrageprognose. Gates erleichtern das Bewahren wichtiger Information; kein unendliches Gedächtnis, weiterhin schrittweise. |
| Transformer | Self-Attention gewichtet Beziehungen zwischen Tokens, ergänzt durch Positionsinformationen, Feedforward-Netze und weitere Schichten. | Sprachverständnis, Übersetzung, Bild- und Textmodelle. Training lässt sich stärker parallelisieren; Kontextfenster und Rechenaufwand bleiben begrenzt; klassische dichte Attention wächst quadratisch in der Sequenzlänge. |
| GPT-ähnliches Modell | Autoregressiver Transformer-Decoder mit kausaler Attention; schätzt Wahrscheinlichkeiten für nachfolgende Tokens. | Texte, Code, strukturierte Entwürfe. Erzeugt Tokens nacheinander; plausibler Text kann falsch sein, Kontext kann fehlen, Quellen können erfunden werden. |

Attention verwendet üblicherweise Query, Key und Value (Q, K, V): Aus Ähnlichkeit von Q und K entstehen Gewichte über verfügbare Vektoren V. Das ist keine Garantie für Erklärbarkeit oder bewusste Aufmerksamkeit. Beim Encoder werden Kontextrepräsentationen aufgebaut; ein Decoder kann daraus Ausgaben erzeugen; reine Decoder-Modelle erzeugen Fortsetzungen. Ein Transformer ist nicht automatisch GPT und nicht automatisch generativ.

## K.3 – Generative Architekturen
Ein klassifizierendes Modell ordnet eine Eingabe einer Kategorie zu (z. B. „Dokumenttyp Lieferschein“). Ein generatives Modell bildet Wahrscheinlichkeiten für Daten bzw. bedingte Ausgaben und kann daraus neue Inhalte erzeugen. Ein Modell kann beide Aufgaben übernehmen; ein Textklassifikator mit Transformer ist nicht zwingend generativ.
- Autoencoder: Encoder komprimiert Eingaben in eine latente Repräsentation; Decoder rekonstruiert sie. Einsatz: Kompression, Merkmalsextraktion, Anomaliehinweise. Ein Standard-Autoencoder ist nicht automatisch ein gutes generatives Modell. Ein Variational Autoencoder (VAE) strukturiert einen probabilistischen latenten Raum, aus dem neue Beispiele gezogen werden können; Rekonstruktion ist nicht Identitätsnachweis.
- GAN: Generator erzeugt Kandidaten, Diskriminator unterscheidet Trainingsbeispiele und generierte Beispiele. Beide werden gegeneinander trainiert. Einsatz: Bildsynthese, synthetische Daten. Grenzen: instabiles Training, Modenkollaps, Fälschungen, keine Garantie für repräsentative Stichproben.
- Diffusionsmodell: lernt schrittweise Entrauschung; verbreiteter Ansatz für Bildgenerierung. Ein Prompt kann die Erzeugung konditionieren. Nicht jede Bild-KI ist ein GAN. Generierte Bilder sind kein Beleg für einen realen Vorgang.

## K.4 – Multimodale KI
| Modalität | Numerische Repräsentation | Geeignete Architektur und Ergebnis |
|---|---|---|
| Text | Tokens und kontextabhängige Vektoren | Transformer-Encoder zur Klassifikation/Suche, Decoder zur Textgenerierung |
| Bild | Pixel, Bildpatches und visuelle Features | CNN, Vision Transformer oder Vision-Sprachmodell für Beschreibung/Extraktion; Diffusion, GAN oder VAE für Synthese |
| Audio/Sprache | Abtastwerte, Spektrogramm oder gelernte Audiofeatures | RNN/LSTM, Conformer oder Transformer für Spracherkennung und Transkript; generative Audiomodelle für Sprachausgabe |
| Video | Bildfolgen, Zeitpositionen und ggf. Audiofeatures | Raumzeitliche Transformer, CNN plus zeitliches Modell zur Ereigniserkennung oder Beschreibung |
| Emotion | Text, Prosodie oder visuelle Merkmale | Klassifikation möglicher Ausdruckssignale, nicht sichere Messung innerer Gefühle; Kontext, Einwilligung, Verzerrung und Zweckbindung berücksichtigen |

Multimodale Modelle verbinden Repräsentationen mehrerer Modalitäten (z. B. visuelle Tokens mit Texttokens durch Projektion oder Cross-Attention). Ein reines OCR-System wandelt Bilder zunächst in Text um; es ist nicht dasselbe wie ein echtes Vision-Sprachmodell. In SupplierRisk werden Bilder und Scans als zusätzliche Quelle genutzt, niemals als alleiniger Nachweis für Echtheit, Absicht oder wirtschaftliches Risiko.

## K.5 – Drei praktische Anwendungsfälle (tatsächliche ChatGPT-Lerndemos)
Die drei folgenden Aufgaben wurden in dieser Unterrichtsaufbereitung mit ChatGPT bearbeitet. Alle Daten sind ausdrücklich frei erfunden. Es handelt sich nicht um unabhängige Modellmessungen, einen Benchmark oder die 40 SupplierRisk-Tests. Die konkrete interne Modellarchitektur und tatsächlichen Embeddingwerte sind hier nicht beobachtbar; Architekturangaben sind geeignete Ansätze, keine Aussage über proprietäre Implementierungen.

### Praxis 1 – Text zum strukturierten Entscheidungsentwurf
Eingabe: „Musterbetrieb Winterstern meldet 24 Kartons Papiertüten. Das Herkunftsland ist nicht angegeben. Ein Prüfbericht wurde angefordert, liegt aber noch nicht vor.“
Auftrag: Extrahiere Artikel, Menge/Einheit, Herkunft und Prüfbericht; formuliere eine kurze Nachforderung ohne neue Tatsachen.
Erzeugtes Ergebnis: Artikel Papiertüten; Menge 24 Kartons; Herkunft unbekannt; Prüfbericht angefordert, nicht vorgelegt. Nachforderung: „Bitte übermitteln Sie den Prüfbericht und einen nachvollziehbaren Herkunftsnachweis. Bis zur Klärung bleiben die Angaben offen.“
Repräsentation: Texttokens, Kontextvektoren; geeignet sind Transformer-Decoder für Extraktion und Entwurf sowie Encoder-Klassifikatoren für Dokumenttypen. Reine Klassifikation könnte „unvollständig“ liefern, aber keine fallbezogene Nachforderung formulieren. Stärke: schnell strukturierter Entwurf. Grenze: könnte aus „angefordert“ fälschlich „vorhanden“ machen, Mengeneinheit verändern oder Herkunft erfinden. Mensch prüft Originalwortlaut, Vollständigkeit und Angemessenheit der Nachforderung. Selbstabgleich: vier Felder und die Nachforderung entsprechen dem gegebenen Text; keine unabhängige Qualitätsmessung.

### Praxis 2 – Bild zu Daten: fiktiver Lieferschein
Eingabe: selbst erstelltes PNG mit fünf Feldern (Papiertüten, 24 Kartons, Papier, Herkunft nicht angegeben, 08.01.2027). Die Datei wurde im Chat visuell geöffnet und gelesen.
Erzeugtes Ergebnis der Sichtlesung: Artikel Papiertüten; Menge 24 Kartons; Material Papier; Herkunft nicht angegeben; Lieferdatum 08.01.2027. Keine Echtheitsaussage möglich.
Repräsentation: Pixel bzw. Bildpatches und visuelle Merkmale; geeignete OCR + Textmodell oder Vision-Sprachmodell. Generative Extraktion liefert Feldtexte; Klassifikator kann nur die Kategorie Lieferschein erkennen. Stärke: verbindet Bild und Text; Grenze: unscharfe Fotos, Zahlendreher, Layout, Stempel und Fälschungen. Fünf sichtbare Felder stimmen beim Selbstvergleich mit der Vorlage überein; kein Blindtest und kein Nachweis zur OCR-Genauigkeit bei realen Dokumenten. Mensch kontrolliert Datum, Einheit, Lesbarkeit, Herkunft und Echtheit am Original.

### Praxis 3 – Generierung eines synthetischen Testfalls
Eingabe: „Erzeuge einen rein fiktiven Datenqualitäts-Grenzfall mit unterschiedlichen Mengeneinheiten; keine echten Firmen und keine fachliche Soll-Lösung.“
Erzeugtes Ergebnis: „Beispielbetrieb Sternpapier – Bestellung: 12 Kartons. Wareneingang: 120 Stück. Umrechnungsfaktor Stück je Karton: nicht dokumentiert.“ Der Fall ist als synthetisch markiert und bleibt außerhalb der echten Testreihe.
Repräsentation: Texttokens, generative Wahrscheinlichkeiten für Folgetokens; geeignet ist autoregressiver Transformer. Für synthetische Bilder könnten Diffusionsmodelle, GAN oder VAE eingesetzt werden. Ein Klassifikator würde Daten kategorisieren, nicht einen neuen Fall entwerfen. Stärke: schnell neue Grenzfälle erstellen. Grenze: unbeabsichtigte Zusatzfehler, Duplikate oder unrealistische Werte. Mensch prüft Fiktion, eindeutige Aufgabenstellung, Fachplausibilität, Datenleckage und unabhängige Soll-Festlegung, bevor ein Fall als Testmaterial zugelassen wird.

## K.6 – Transfer auf SupplierRisk AI / QUATTRO
Empfohlener hybrider Ansatz: vorhandene V08/DQ-Regelverarbeitung erhalten. Text/PDF → originaler Text und Fundstellen → DQ-Adapter → optional OCR für Scans → semantische Extraktion und Kandidatenbildung → deterministische Regelrechnung → unabhängige menschliche Entscheidung. Tabellen und strukturierte Felder (Daten, Mengen, Einheiten) bleiben numerisch/tabellarisch prüfbar.
| QUATTRO | Aufgabe in der geplanten Erweiterung | Nachweis bzw. Grenze |
|---|---|---|
| Q1 Regelprüfung | Schema, IDs, Datums-/Mengeneinheiten, Rechenweg, Duplikate, Pflichtfelder | Deterministisch testen; keine Annahme aus fehlenden Feldern |
| Q2 semantische Prüfung | Text-/Vision-Sprachmodell schlägt Dokumentfelder, Risikohinweise und Zitate vor; Embedding-Suche optional | Modellkennung und Eingabeversion dokumentieren; Ähnlichkeit ist keine Risikowahrheit |
| Q3 Evidenzprüfung | Originaltext und Bildfundstelle prüfen, Quellenbezug und Kontext erhalten | Exaktes Zitat beweist nur Vorhandensein, nicht die richtige fachliche Interpretation |
| Q4 kritische Gegenprüfung | Mensch prüft unlesbare/strittige Stellen, fachliche Zuordnung, K.-o., Testdaten und Freigabe | HOLD bei unvollständiger Referenz; keine automatische Lieferantenfreigabe |

Priorität: Text/PDF und strukturierte Daten zuerst; Bild/OCR als separater Kandidat nach Datenfreigabe. Embeddings können ähnliche Dokumente suchen, nicht Herkunft oder Compliance entscheiden. Audios/Video und Emotionserkennung sind für den Kerneinsatz nicht erforderlich; allenfalls freiwillige Trainingsmaterialien, keine Personenbewertung. Generative Funktionen: strukturierte Entwürfe, Nachforderungen und beschriftete synthetische Trainingsfälle; kein Generieren oder „Verbessern“ ursprünglicher Belege. RNN/LSTM wären für chronologische Zeitreihen denkbar, nicht die erste Wahl für die aktuelle kurze Dokumentprüfung. Kein Modelltraining, Fine-Tuning oder kostenpflichtige API erforderlich.
Evaluation: getrennte Text-/Bild-Testsets, OCR-Feldgenauigkeit, korrekte Einheiten und Zitate, Negation, Grenzwerte, unlesbare Eingaben, halluzinierte Werte, Fehlnegative, HOLD-Konsistenz und Aufwand messen. Keine vertraulichen Referenzen im Testinput. Echte unabhängige Gegenprüfung vor einem neuen Freeze; bestehende 40er-Messung und HOLD unverändert, keine neuen Projektmesswerte aus diesen Lernbeispielen.

## K.7 – Prüfungsmerker und Übung
- Token-ID, Zählvektor und Embedding unterscheiden; Semantik nicht mit Trefferzahl verwechseln.
- RNN verarbeitet Schritt für Schritt; LSTM schützt den Zellzustand; Transformer verbindet Positionen mit Attention.
- GPT prognostiziert Folgetokens, nicht Wahrheit. Ein Decoder erzeugt Inhalte, ein Klassifikator Labels.
- Autoencoder rekonstruiert; VAE kann aus latentem Raum sampeln; GAN lernt über Generator/Diskriminator; Diffusion über Entrauschung.
- Multimodal bedeutet mehrere Datentypen; ein Scan kann unlesbar sein, obwohl ein Modell eine flüssige Antwort erzeugt.
- QUATTRO hält menschliche Letztentscheidung und Originalbelege getrennt von automatischen Vorschlägen.

Im Weihnachts-Lernlabor: Texte ändern, Token- und Zählvektoren beobachten; das Negationsbeispiel ausprobieren; anschließend drei Praxisfälle und das QUATTRO-Gate durchgehen. Die Lösung des Kurzquiz zeigt Begründungen. Kein Modellkontakt durch das Offline-Labor.

## Quellen zur fachlichen Vertiefung
- Mikolov et al. (2013), Efficient Estimation of Word Representations in Vector Space: https://arxiv.org/abs/1301.3781
- Hochreiter und Schmidhuber (1997), Long Short-Term Memory: https://pubmed.ncbi.nlm.nih.gov/9377276/
- Vaswani et al. (2017), Attention Is All You Need: https://arxiv.org/abs/1706.03762
- Kingma und Welling (2013), Auto-Encoding Variational Bayes: https://arxiv.org/abs/1312.6114
- Goodfellow et al. (2014), Generative Adversarial Networks: https://arxiv.org/abs/1406.2661

Grundlage: bereitgestellter Unterrichtsauftrag vom 23.12.2026, eigenständig formulierte Lernhilfe und die drei oben dokumentierten ChatGPT-Aufgaben. Keine Originaltranskripte, Personenangaben, vertraulichen Sollwerte oder tatsächlichen SupplierRisk-Prüfergebnisse.
