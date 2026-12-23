# SupplierRisk – multimodales Prüflabor

Eigenständiges Offline-Arbeitsmodul zur Datenqualität und zur Vorbereitung einer späteren Anbindung an eine SupplierRisk-Anwendung. Es ersetzt keine Risiko-Ampel, keine fachliche Entscheidung, kein produktives Portal und keine Datenbank.

## In wenigen Schritten starten

1. [SupplierRisk_Multimodales_Prueflabor.html](SupplierRisk_Multimodales_Prueflabor.html) herunterladen und im Browser öffnen (Doppelklick).
2. Synthetische Demo laden und Q1-Regelprüfung starten. Alternativ eine zulässige lokale JSON-Stichprobe auswählen.
3. Bei Medien PDF, Bild oder Video auswählen; Belegstelle, bestätigten Originaltext und vorhandenen OCR-/Transkripttext eingeben. Textabgleich starten.
4. Bei Bedarf bereinigte Testeingaben exportieren oder nach dem Prüflauf ein getrenntes Referenzset einlesen. Das Ergebnisprotokoll lokal speichern.

## Datenformat

Zertifikatsprüfungen: JSON-Array oder Objekt mit `records`. Beispiel mit frei erfundenen Daten:

```json
{"records":[{"id":"DEMO-CERT-01","issued":"2024-12-20","expires":"2026-12-19","status":"valid"}]}
```

Lebenslaufpaar: Objekt mit `faelle`, `cases` oder `records`. Jeder Eintrag enthält eindeutige `id`, `original` und `weitergabe` (je Textzeilen-Array). Optionales `register` mit `firmen` und `zertifikate` zur lokalen Registerprüfung. Andere Fallfelder, insbesondere Referenzlabels, werden beim Laden ignoriert. Prüfstichtage und die erlaubte Lückendauer sind produktspezifische Regeln und vor einem realen Einsatz fachlich zu bestätigen.

Referenzen für die nachgelagerte binäre Evaluation: `[{"id":"DEMO-CERT-01","expected_error":false}]`. Referenzdatei getrennt vorbereiten. Die Evaluation misst nur Befund/kein Befund auf Fallebene.

## Prüfgrenzen

- Q1: deterministische Datums-, Intervall-, Register-, Status- und Textdifferenzregeln. Die Anwendung markiert Begrenzungen und potenzielle Widersprüche, nicht die tatsächliche Identität oder Echtheit.
- Q2: semantische Prüfung in separatem autorisiertem Modelllauf, im HTML nicht implementiert.
- Q3: lokaler Textabgleich und Dateireferenz; Originalbedeutung und Echtheit benötigen manuelle Prüfung.
- Q4: 13 lokale Software-Selbsttests; unabhängige fachliche Prüfung separat organisieren.
- HOLD bleibt bestehen, solange Pflichtprüfungen offen sind. Kein automatischer Lieferantenscore und keine Freigabe.
- Medienvorschau und Hashberechnung hängen von Dateiformat und Browser ab. Keine automatische OCR, Transkription oder Videoanalyse.
- Das HTML hat keine externen Skripte oder API-Anfragen; externe Quellenlinks dienen lediglich der manuellen Recherche. Nutzerexporte können eigene Eingabetexte enthalten. Vor Weitergabe kontrollieren.

## Spätere Anbindung

Das lokale Modul liefert vorbereitete, exportierbare Prüfbefunde mit Fall-ID, Regelcode, Befunddetails, Zeitstempel und Regelversion. Ein produktiver Adapter kann diese Felder validiert in ein vorhandenes Fall-/Dokument-/Run-System übernehmen. Bestehende Risiko- und Scorelogik bleibt unangetastet. Vor einer tatsächlichen Integration müssen Repository-Pfad, Schnittstelle, Datenbankstruktur, Berechtigungen und Regressionstests geklärt werden. Dieses Modul hat derzeit keine Verbindung zu einem produktiven SupplierRisk-Backend.

## Abnahmestand

- 13/13 Softwareprüfungen im mitgelieferten JavaScript-Prüfkern unter einer lokalen JavaScript-Testumgebung bestanden.
- Import/Regelprüfung, Referenzauswertung, Textabgleich und Exportlogik mit dem JavaScript-Prüfkern geprüft.
- Vollständige Browser-/Medien-UI-Prüfung beim Nutzer vor operativer Verwendung erforderlich. Keine externe Bibliothek oder Cloud-Inferenz nötig.
- Keine realen persönlichen Daten, keine vertraulichen Referenzlösungen und keine Zugangsdaten im Repository.

Quellverweise im Modul verweisen auf eigenständige öffentlich zugängliche Angebote. Vor Downloads und Weiterverwendung stets die jeweiligen Daten- und Einzellizenzen, Datenschutz und mögliche Kosten prüfen.


## Fortsetzung: Unterrichtsauftrag vom 23.12.2026

[Ergänzung K – Sprache, generative KI und Multimodalität](Weihnachtslabor_2026-12-23/Lernnachtrag_K.md) · [Interaktives QUATTRO-Weihnachtslabor](Weihnachtslabor_2026-12-23/QUATTRO_Weihnachtslabor_2026.html). Die drei neuen Lern-Praxisfälle sind keine unabhängigen Messungen und ändern weder das eingefrorene Regelwerk noch einen Freigabestatus.
