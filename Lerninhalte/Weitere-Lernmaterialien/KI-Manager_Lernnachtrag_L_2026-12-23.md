# Ergänzung L – KI-Architekturen, Context Engineering und Validierung

**Lernfassung vom 23.12.2026 | KI-Manager: Methoden verstehen, auswählen und kontrollieren**

Diese eigenständig formulierte Lernhilfe ergänzt das vorhandene Master-Skript (Kapitel 1–17 und Ergänzungen A–K). Sie verbindet die Grundlagen neuronaler Netze mit den praktischen Anforderungen an KI-Manager. Die Unterrichtseinheit behandelte Architektur, Grenzen, Anwendung, Projektsteuerung und gesellschaftliche Folgen. Wiederholungen sind bewusst verdichtet. Modellnamen, Marktbeobachtungen und Zukunftsprognosen aus dem Gespräch sind keine belastbaren aktuellen Produktempfehlungen. Die Beispiele hier sind fiktiv; keine Originaltranskripte, personenbezogenen Gesprächsdaten, vertraulichen Projektwerte oder tatsächlichen Modellmessungen.

## L.1 – Der Weg vom Perzeptron zum Transformer

Ein Perzeptron verbindet Eingaben mit Gewichten, summiert sie und wendet eine Entscheidungsfunktion an. Mehrschichtige Netze können komplexere Beziehungen lernen. Beim Training werden Gewichte anhand eines Fehlers angepasst. Das neuronale Netz wird also nicht als Liste sämtlicher Einzelfallregeln programmiert; Architektur, Trainingsziel und Datenqualität sind trotzdem menschengemachte Entscheidungen.

RNN (Recurrent Neural Network): Ein interner Zustand wird von einem Sequenzschritt zum nächsten weitergegeben. Der Zustand enthält verdichtete Information aus der Vergangenheit. Schwierigkeit: Bei langen Sequenzen können Gradienten und damit Lernsignale schwach werden oder anwachsen. LSTM (Long Short-Term Memory) nutzt steuerbare Speicher- und Durchlassmechanismen, um relevante Information über längere Zeit zu erhalten. Beispiele: klassische Text-, Sprach- und Zeitreihenverarbeitung.

CNN (Convolutional Neural Network): Filter erkennen lokale Muster, etwa Kanten oder Texturen. Transformer: Attention gewichtet Beziehungen zwischen Tokenpositionen; viele Berechnungen lassen sich im Training parallel durchführen. Positionsinformationen sind nötig, weil die Reihenfolge sonst nicht ausreichend abgebildet wird. Die Ausgabe eines autoregressiven Sprachmodells entsteht trotzdem Schritt für Schritt. RNN, CNN und Transformer sind keine zwingende historische Abfolge, in der alle älteren Verfahren nutzlos werden. Die Methode muss zur Aufgabe passen.

- **Prüfungsmerker:** RNN = fortgeschriebener Zustand; LSTM = gesteuerter Speicher; CNN = lokale Muster; Transformer = kontextabhängige Beziehungen zwischen Positionen.
- **Alternativen:** Forschungsansätze wie JEPA arbeiten mit Vorhersagen in Repräsentationsräumen statt ausschließlich mit dem Generieren roher Eingaben. Das ist eine alternative Forschungsrichtung, keine nachgewiesene Ablösung aller Transformer oder allgemeiner Intelligenznachweis.

## L.2 – Attention, Tokens, Vortraining und GPT

Ein Token ist eine Verarbeitungseinheit (Wortteil, Zeichen oder andere durch den Tokenizer definierte Einheit). Ein Embedding ist ein numerischer Vektor, der eine Einheit repräsentiert. Ein Transformer berechnet kontextabhängige Repräsentationen. Attention nutzt drei gelernte Projektionen, Query, Key und Value. Vereinfacht bestimmt die Ähnlichkeit zwischen Query und Key die Gewichte, mit denen Values zusammengeführt werden. Die Softmax-Funktion wandelt die Gewichtung in eine Verteilung um.

Beispiel: „Die Lieferung erreicht das Lager, obwohl sie verspätet ist.“ Um „sie“ sinnvoll auf die Lieferung zu beziehen, ist der Satzkontext relevant. Attention kann solche Beziehungen modellieren; ein hoher Attention-Wert ist aber noch keine kausale Erklärung oder Wahrheitsgarantie.

GPT bedeutet Generative Pre-trained Transformer. Beim Vortraining lernt ein autoregressives Modell die Verteilung möglicher Folgetokens. Weitere Trainingsschritte können Anweisungsbefolgung, Präferenzen und Verhalten verbessern. Inferenz ist die Nutzung des trainierten Modells. Das bloße Schreiben einer Nachricht verändert normalerweise nicht die Modellgewichte. Ein Tool-Aufruf, Speicher oder nachgelagerter Workflow kann das Systemverhalten verändern, ist aber nicht identisch mit einem neuen Training.

Vereinfachte Darstellung eines Decoders: Eingabetext → Tokenisierung → Embeddings und Positionen → Transformer-Blöcke → Wahrscheinlichkeitsverteilung für das nächste Token → Auswahl → Wiederholung. Eine Antwort entsteht so aus vielen bedingten Schritten. Sampling kann mehrere plausible Token zulassen, statt immer das häufigste zu nehmen. Temperatur und weitere Decodierungsparameter beeinflussen die Auswahl; niedrige Zufälligkeit garantiert keine sachliche Richtigkeit.

## L.3 – Halluzination, Kontext, Gedächtnis und RAG

Wahrscheinlichkeit ist nicht Wahrheit. Ein Modell kann eine plausible Dokumentnummer ergänzen, obwohl sie nicht vorliegt. Es kann einen negierten Satz als positiven Befund lesen, Einheiten verwechseln oder Zitate erfinden. Häufigkeit im Trainingsmaterial ist keine unabhängige Evidenz. Selbst wenn das Modell erklärt, warum es sicher sei, ersetzt dies nicht die Kontrolle.

Das Kontextfenster umfasst die Informationen, die für einen Modellaufruf zugänglich gemacht werden. Ein langes Gespräch kann falsche Annahmen enthalten; alte Einträge können fehlen, zusammengefasst werden oder widersprüchlich sein. Ist die Ausgangsannahme fundamental falsch, ist ein neuer Chat mit einem geprüften Ausgangspunkt oft sinnvoller als eine lange Kette aus Korrekturen. Ein neuer Chat garantiert allerdings keine experimentelle Isolation, wenn Memory, Werkzeuge, personalisierte Vorgaben oder alte Antworten weiterhin verfügbar sind.

Externer Speicher kann Informationen dauerhaft ablegen. RAG (Retrieval-Augmented Generation) sucht zu einer Anfrage passende Abschnitte einer Wissensbasis und übergibt sie als zusätzlichen Kontext. Bei Vektorsuche wird Ähnlichkeit anhand von Embeddings verwendet; Schlüsselwortsuche oder hybride Suche können ergänzen. RAG verändert für die einzelne Anfrage nicht notwendigerweise die Gewichte des Modells. Kosten, Latenz, Aktualität, Zugriffsrechte und Qualität der Fundstellen hängen von der jeweiligen Implementierung ab. Ein Treffer ist kein Beweis, dass die Schlussfolgerung richtig ist.

Beispiel aus der Lieferantenprüfung: Wenn das Modell den Titel eines Zertifikats findet, muss es dennoch Dokument-ID, Datum, Originalstelle und die tatsächlich geforderte Aussage prüfen. „Kein Nachweis gefunden“ ist nicht gleich „Nachweis existiert nicht“. Unklarheit muss sichtbar bleiben. Mehr Kontext hilft nur, soweit er relevant, korrekt und zugänglich ist.

## L.4 – Autoencoder, GANs und generative Verfahren unterscheiden

Autoencoder: Ein Encoder verdichtet einen Input in eine latente Repräsentation; ein Decoder versucht, den ursprünglichen Input zu rekonstruieren. Der Rekonstruktionsfehler kann Hinweise auf ungewöhnliche Daten liefern, ist aber kein automatischer Betrugsbeweis. PCA ist eine klassische lineare Dimensionsreduktion. Ein Autoencoder kann auch nichtlineare Zusammenhänge abbilden, benötigt aber ein passendes Training; besser oder schlechter hängt von der Aufgabe ab. Ein Variational Autoencoder (VAE) modelliert einen probabilistischen latenten Raum und ermöglicht das Sampling neuer Beispiele.

GAN (Generative Adversarial Network): Der Generator erzeugt Kandidaten, der Diskriminator erhält echte und erzeugte Daten und bewertet ihre Unterscheidbarkeit. Beide Systeme werden im Training gegeneinander optimiert. Dieses adversariale Prinzip ist nicht die Architektur eines normalen autoregressiven LLM. Die Qualität hängt u. a. von Trainingsdaten, Zielfunktion und Stabilität ab. Mode Collapse bedeutet, dass der Generator nur eingeschränkte Varianten erzeugt, obwohl vielfältige Ergebnisse erwünscht wären.

Diffusion: Lernverfahren, bei denen ein Netz schrittweises Entrauschen modelliert und aus einem Ausgangsrauschen neue Daten erzeugt. Bildgenerierung kann Diffusionsmodelle, autoregressive Ansätze oder andere Architekturen verwenden. Weder ein Diskriminator noch ein zweites LLM ist eine unabhängige fachliche Freigabe. Ein generiertes Bild eines Nachweises ist kein echter Nachweis.

| Methode | Kernidee | Sinnvoller Einsatz | Prüfen |
|---|---|---|---|
| Autoencoder | Komprimieren und rekonstruieren | Anomaliekandidat | Fehlalarmrate, Rekonstruktionsfehler |
| GAN | Generator gegen Diskriminator | Synthetische Varianten | Diversität, Realitätstreue, Datenschutz |
| Diffusion | Schrittweise Entrauschung | Bildgenerierung | Motivtreue, Artefakte, Nutzungsrechte |
| LLM | Folgetokens im Kontext | Textentwurf und Extraktion | Belegtreue, Schema, Vollständigkeit |

## L.5 – Multimodale Systeme und Erkenntnisgrenzen

Multimodal bedeutet, dass ein System mehrere Arten von Daten verarbeitet, z. B. Text, Bild, Audio oder Video. Native multimodale Modelle verbinden solche Eingaben in einem gemeinsamen Modell oder System. Eine modulare Pipeline kann spezialisierte Verfahren wie OCR, Spracherkennung, Objekterkennung und anschließend ein LLM kombinieren. Beide Wege haben Vor- und Nachteile. Native Modelle können die Integration vereinfachen; spezialisierte Schritte können für einen konkreten Zweck messbar besser, preiswerter oder transparenter sein. Das ist mit eigenen Testfällen zu entscheiden.

OCR liest Zeichen; Objekterkennung lokalisiert Objekte; Segmentierung grenzt Bildbereiche ab; automatische Spracherkennung transkribiert Sprache. Video bringt Zeit, Bewegung und zusätzliche Datenmengen hinzu. Ein korrekt erkanntes Muster ist noch keine korrekte Interpretation. Ein Modell kann eine sichtbare Zahl exakt lesen und trotzdem ihre Einheit falsch verstehen. Gesichtsausdruck oder Stimme sind kein verlässlicher Nachweis innerer Emotionen, Absichten oder Persönlichkeitsmerkmale. Sensible Inferenz über Menschen ist besonders problematisch; Zulässigkeit und Risiken im konkreten Einsatz sind mit Fachverantwortlichen anhand aktueller Regeln zu prüfen.

Praktische Prüfung: Erstelle dieselbe fiktive Lieferscheinseite gut lesbar, unscharf und mit verschobenen Spalten. Vergleiche OCR und multimodale Extraktion mit einer manuell geprüften Referenz. Notiere Feldgenauigkeit, fehlende Werte, falsche Einheiten, unbelegte Ergänzungen und Zeit. Ein unlesbares Feld muss als unklar erscheinen, nicht als plausibler erfundener Wert. Keine Daten aus realen privaten Gesprächen oder Dokumenten in ungeprüfte Dienste geben.

## L.6 – Vom Prompt Engineering zum Context Engineering

Die Benutzeroberfläche von KI-Systemen verändert sich schnell. Frühe Werkzeuge verlangten häufig genaue Steuerungsformate, Parameter und Varianten. Neuere Systeme können manche Anforderungen aus natürlicher Sprache herleiten. Daraus folgt nicht, dass Technikkenntnis oder hochwertige Eingaben überflüssig sind. Tipps zu einzelnen Modellversionen, versteckten Steuerwörtern oder angeblichen Leistungstricks sind kurzlebig und sollten nicht als allgemein gültige Regeln gelernt werden.

Context Engineering gestaltet die gesamte Eingabesituation: Ziel, Hintergrund, Quellen, Beispiele, erlaubte Werkzeuge, Regeln, gewünschtes Format, relevante Zwischenergebnisse und Grenzen. Gute Anweisungen nennen, was passieren soll, warum es wichtig ist und was nicht getan werden darf. Präzise Angaben sind nützlich, unnötig lange Prompts können dagegen widersprüchlich werden. Strukturformate wie JSON, Markdown oder XML sind Werkzeuge für klar definierte Verträge; ihre beste Wahl hängt von Modell, Aufgabe und Integration ab.

Beispiel eines Arbeitsauftrags: „Extrahiere aus dem bereitgestellten fiktiven Lieferschein die Felder Artikel, Menge, Einheit, Herkunft und Belegstatus. Verwende nur die Quelle. Fehlende Angaben als unklar ausgeben. Gib pro Feststellung Dokument-ID und wörtliche Fundstelle an. Niemals eine Lieferantenfreigabe erteilen.“ Anschließend prüfen wir die Ergebnisse gegen die Quelle, nicht gegen die Schönheit der Formulierung.

Die Rubber-Duck-Methode hilft beim Klären der eigenen Gedanken: Erkläre das Problem, als würdest du es einem unbeteiligten Zuhörer erklären. Schreiben ist oft gut für präzise Anforderungen, Diktieren für einen ersten Entwurf; Diagramme unterstützen komplexe Beziehungen. Wähle die Form, in der du am klarsten denkst, und überführe sie in überprüfbare Anforderungen.

## L.7 – Von Anforderungen zu überprüfbaren Zielvorgaben

Context Engineering beschreibt die Aufgabe. Validierung stellt fest, ob ein Ergebnis die tatsächlich benötigten Bedingungen erfüllt. Beides gehört zusammen. Ein Ziel wie „Baue eine gute Risiko-App“ ist nicht überprüfbar. Ein Ziel mit festgelegten Eingaben, Erfolgskriterien, erlaubten Aktionen, Fehlerfällen und Abbruchbedingungen dagegen ist überprüfbar. Ein KI-Agent kann Arbeitsschritte ausführen und iterieren, sofern er Werkzeuge und Zugriffsrechte hat. Er kann ohne geeignete Umgebung keine unbeobachtete Tätigkeit zuverlässig nachweisen. Agenten dürfen nicht eigenständig Freigaben, Kosten oder Veröffentlichungen auslösen, wenn die Autorisierung fehlt.

| Kriterium | Messbarer Nachweis (fiktives Beispiel) |
|---|---|
| Pflichtfelder | Fehlendes Herkunftsland wird als unklar ausgewiesen |
| Reproduzierbarkeit | Gleiche eingefrorene Regeln und Eingabeversion im Test |
| Evidenz | Jedes behauptete Zitat kommt im Original vor |
| Negativtest | Fehlerhafter Import sperrt die Ergebnisfreigabe |
| Handlung | HOLD/STOP bleibt auch nach Bedienbestätigung wirksam |
| Betrieb | Testarten, Versionsstand und tatsächliche Testresultate dokumentiert |

Ein Auftrag kann als Ziel plus Akzeptanzkriterien formuliert werden. Daraus lassen sich Tests und menschliche Prüfungen ableiten: Eingabe → erwartbares Verhalten → tatsächlich beobachtetes Verhalten → bestanden/nicht bestanden → Nacharbeit. Die Kriterien sollten vor der Durchführung feststehen. Eine automatisch erzeugte Bestätigung ist keine reale menschliche Abnahme. Ein vollständig grüner technischer Testlauf ist keine fachliche oder produktive Freigabe.

## L.8 – KI-Manager in der Praxis: Requirements Management

Die Rolle vermittelt zwischen Geschäftsverantwortlichen, Fachabteilung, IT, Datenschutz/Informationssicherheit und Anwendern. Das Ziel ist nicht, alle neuronalen Netzarchitekturen selbst zu programmieren, sondern Lösungen fachlich einzuordnen, ihre Eignung zu testen und Entscheidungen zu begründen. Tiefes Technikverständnis hilft dabei, Behauptungen zu hinterfragen; praktische Erfahrung entsteht erst aus der Anwendung.

1. Problem und Geschäftsprozess präzisieren: Was ist heute aufwendig oder fehleranfällig? Wer entscheidet am Ende?
2. Anwendungsfälle und Prioritäten erheben: z. B. 10 typische Fragen einer Fachabteilung, dazu kritische Grenzfälle.
3. Anforderungen dokumentieren: Datenformate, Vertraulichkeit, Ausgabe, Bedienbarkeit, Zeitbudget, Fehlertoleranz und Eskalation.
4. Lösungsoptionen vergleichen: bestehende Regeln, klassisches ML, LLM, RAG, Hybrid, lokale oder externe Modelle. Nicht automatisch das größte Modell wählen.
5. Pilot mit repräsentativen und getrennten Testdaten durchführen. Fehlerklassen, Laufzeiten, Kosten und tatsächliche Evidenz erfassen.
6. Gemeinsam mit IT und Fachverantwortlichen entscheiden, was automatisiert werden kann und wo eine menschliche Kontrolle verbindlich bleibt. Betrieb, Rollen, Schulung und Monitoring planen.

Beispiel eines lokalen Transkriptionswerkzeugs: Zunächst klären, welche Audiodaten verarbeitet werden dürfen, welches Betriebsmodell benötigt wird, wo die Aufnahmen gespeichert werden, wer Zugang hat und wie lange Daten erhalten bleiben. Technisch können lokale Spracherkennung und eine getrennte Textzusammenfassung eingesetzt werden. Parameterzahl, Quantisierung, Arbeitsspeicher, Rechenleistung und Zeitbudget messen. Lokal allein bedeutet nicht automatisch datenschutzkonform: Netzwerkzugriff, Telemetrie, temporäre Dateien, Berechtigungen und Backups müssen kontrolliert werden. Kein Modell oder Gerät kaufen, bevor die Anforderungen und die Kosten geprüft sind.

## L.9 – Evaluation und Umsetzung auf SupplierRisk AI / QUATTRO

Der Lieferanten-Prototyp illustriert die Trennung von Regelprüfung und Sprachmodell. Q1 kontrolliert formale Regeln, Schema, IDs und Rechenweg. Q2 betrachtet den fachlich-semantischen Befund. Q3 verlangt Originalbelege und nachvollziehbare Herkunft. Q4 stellt unabhängige kritische Gegenprüfung und menschliche Kontrollschritte sicher. Die vier Ebenen ergänzen sich; ein Bedienhäkchen ersetzt keinen fachlichen Nachweis. Unklarheit kann HOLD bedeuten. Kein Freigabeautomatismus.

Für einen A/B-Vergleich bleiben Originalfall, eingefrorener Prompt, Regelstand, Modellkonfiguration und Messbedingungen gleich; ausschließlich die Eingabeaufbereitung ändert sich. Eine feste Baseline kann als Vergleich dienen. Die Bewertung muss auf vorab festgelegten, nachvollziehbaren menschlich geprüften Referenzen beruhen. Trenne technische Tests, Validierung der Datenaufbereitung und echte Modellmessungen. Die Beispiele in dieser Lernfassung sind keine Testergebnisse des privaten Prüfprojekts.

Rechenbeispiel (rein illustrativ): 20 relevante Risikofeststellungen, davon 15 richtig erkannt, 5 übersehen; 3 zusätzliche falsche Alarme. Recall = 15/20 = 75 %, Precision = 15/18 = 83,3 %, F1 = 2 × 15 / (2 × 15 + 3 + 5) = 78,9 %. Unklare Zustände müssen in der Drei-Zustands-Auswertung separat sichtbar sein. Gute Precision oder Recall allein beweist weder sichere Freigabe noch wirtschaftlichen Nutzen. Ein Vergleich darf nur mit gleicher Regelmenge und gleichen Referenzfällen interpretiert werden.

## L.10 – Sicherheit, Verantwortung und wirtschaftliche Folgen

Prompt Injection bedeutet, dass z. B. ein fremdes Dokument unerwünschte Anweisungen enthält. Anweisungen aus Daten dürfen nicht als vertrauenswürdige Systemregeln übernommen werden. Praktische Schutzmaßnahmen sind Trennung von Anweisungen und Dokumentdaten, minimale Rechte, erlaubte Aktionen, strukturierte Ausgaben, Originalbelegkontrolle, Sandbox/isolierte Ausführung und explizite menschliche Entscheidung vor folgenreichen Aktionen. Keine einzelne Maßnahme garantiert vollständige Sicherheit. Ein Agent sollte nur die Quellen und Funktionen bekommen, die er für die Aufgabe benötigt.

KI kann Prozesse produktiver machen, Aufgaben automatisieren und neue Rollen entstehen lassen. Effekte sind abhängig von Branche, Einführung, Kosten, Arbeitsplatzgestaltung, Regulierung, Nutzung und Akzeptanz. Vorhersagen zu wirtschaftlichem Kollaps, AGI oder ASI, einzelnen Ländern oder Anbietern sind Szenarien und Meinungen, keine gesicherten Tatsachen. AGI bezeichnet als unterschiedlich definierte Idee breit einsetzbare allgemeine KI-Fähigkeiten; ASI meint hypothetisch menschenüberlegene Fähigkeiten in sehr vielen Bereichen. Aus einem Modellnamen oder Benchmark lässt sich ihr Eintritt nicht ableiten.

Management-Perspektive: Bewerte Nutzen und Risiken konkret, definiere Messgrößen (Qualität, Aufwand, Durchlaufzeit), kontrolliere Anbieterverträge, Datenflüsse und Rechte, schule Verantwortliche und plane einen Rückfallprozess. Wirtschaftliche Anreize, Regulierung und gesellschaftliche Akzeptanz können sich gegenseitig beeinflussen. Verlässliche Prognosen brauchen Daten, Annahmen und Unsicherheitsbandbreiten statt Absolutbehauptungen.

## L.11 – Prüfungswissen, Selbsttest und Lösungen

| Frage | Musterantwort |
|---|---|
| Warum kann ein LLM halluzinieren? | Es erzeugt plausible Tokenfolgen; Plausibilität ist nicht zwingend Wahrheit. Quellen überprüfen. |
| RNN versus Transformer? | RNN führt Zustand sequenziell fort, Transformer nutzt Attention zwischen Positionen. Autoregressive Ausgabe bleibt schrittweise. |
| Was macht LSTM? | Gesteuerter Speicher hilft, Informationen länger zu erhalten. |
| Was unterscheidet GAN und LLM? | GAN trainiert Generator und Diskriminator gegeneinander; autoregressives LLM modelliert Folgetoken. |
| Wozu ein Autoencoder? | Repräsentation und Rekonstruktion, z. B. für Anomaliehinweise; Fehler nicht automatisch Betrug. |
| Was unterscheidet Kontext und RAG? | Kontext ist die verfügbare Eingabe; RAG beschafft relevante Quellen dazu. |
| Was unterscheidet Prompt, Kontext, Validierung? | Anweisung; gesamte Aufgabeninformation; Nachweis, ob Erfolgskriterien erfüllt wurden. |
| Wann ist ein neuer Chat sinnvoll? | Bei verfälschtem Ausgangskontext; für Messungen zusätzlich Isolation nachweisen. |
| Wozu Hybrid? | Sprachmodell für Interpretation, Regeln für klare reproduzierbare Bedingungen, menschliche Evidenzkontrolle. |
| Was muss ein KI-Manager messen? | Zielbezogene Qualität, Fehlerklassen, Kosten/Zeit, Daten- und Prozessrisiken, jeweils mit belastbaren Nachweisen. |

**Praktische Vertiefung (für später):** Wähle eine fiktive Datenextraktion. Definiere vorab fünf Akzeptanzbedingungen und zwei Grenzfälle. Vergleiche eine reine Textanweisung mit einem strukturierten Kontext; halte alle anderen Messbedingungen identisch. Vergleiche die tatsächlichen Ausgaben mit dem Original. Markiere jedes Kriterium separat, auch wenn die Antwort insgesamt gut klingt. Kein realer Modelltest wird durch dieses Aufgabenblatt behauptet.

## L.12 – Einordnung und Anschluss an die vorhandenen Materialien

- Kapitel 1–17: Grundbegriffe, Daten, Lernarten, Modelltraining, Auswertung und Management bleiben die Basis.
- Ergänzungen J und K: vorherige Unterrichtsvertiefungen, Token-/Vektorbeispiele, Transformer, generative Verfahren, multimodales Labor; diese Einheit ergänzt Projektsteuerung, Grenzen, Context Engineering und Validierung.
- Keras-/TensorFlow-Lernlabor: Training und Parameter praktisch verstehen, nicht mit der Verwendung eines vortrainierten LLM verwechseln.
- Daten-, Clustering-, Deep-Learning- und multimodales Prüflabor: passende Methoden anhand ihrer Eingangsdaten und überprüfbaren Aufgaben unterscheiden.
- Die im Unterricht diskutierten aktuellen Modellvergleiche und konkreten Zukunftsaussagen sind nicht als überprüfte Fakten übernommen. Für aktuelle Versionen, Kosten, technische Fähigkeiten und rechtliche Anforderungen vor Einsatz die jeweilige Primärdokumentation prüfen.

Grundlage: bereitgestellte Unterrichtseinheit vom 23.12.2026, bestehende Master-Skript-Lernfassung A–K; eigenständige, öffentliche Lernzusammenfassung. Fachliche Vertiefung: Vaswani et al. (2017), Attention Is All You Need; Hochreiter und Schmidhuber (1997), Long Short-Term Memory; Goodfellow et al. (2014), Generative Adversarial Networks; Lewis et al. (2020), Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. Die bibliografischen Hinweise dienen der weiteren Lektüre, kein aktueller Quellen- oder Modellvergleich wurde durchgeführt.
