# Interaktives TensorFlow/Keras-Lernlabor – Prüfprotokoll, 22.12.2026

## Start
Die Datei `Keras_TensorFlow_Lernlabor.html` über GitHub **Download raw file** herunterladen und dann lokal mit Chrome oder Edge öffnen (nicht in der GitHub-Quellcode-Ansicht). Sie ist eigenständig, braucht keine Internetverbindung, keine Installation und keine Model-API. Externe GitHub-Links sind optional. Alle Trainingskurven sind gespeicherte Messdaten, keine neuen Browser-Trainings.

## Tatsächliche Prüfungen
- HTML-Struktur: eindeutige IDs, sieben Lernschritte, sieben Inhaltsbereiche, keine externen Skripte oder Stylesheets.
- `node --test test_lernlabor.cjs`: 12/12 Tests bestanden (Node.js v24.24.0, DOM-/Canvas-Testdoubles). Die Testdatei im Verzeichnis der HTML-Datei starten; Originalmessungen im Unterordner `ergebnisse/`.
- Datenidentität: eingebettetes results.json sowie alle vier History-Dateien stimmen vollständig mit den ursprünglichen Messungen überein.
- Geprüft: Navigation, Datenaufteilung, Schichtauswahl, Aktivierungen, alle vier Laufvarianten, Epochenregler, Kennzahlenwechsel, Abspielen/Pause/Ende, Auswertung und Fehlermatrix, Exporthandler, Hyperparameter-Reset, nicht gemessene Kombinationen ohne fiktive Kennzahlen, Kopierhandler und Selbsttest.
- [Ausgabe des Testlaufs](Lernlabor_Tests.log), [Testskript](test_lernlabor.cjs).

## Einschränkung
Ein echter Browserstart war in der Entwicklungsumgebung nicht möglich (Chromium-Binärdatei fehlt). DOM-Testdoubles ersetzen keine vollständige Browserprüfung; Layout, echtes Herunterladen und System-Zwischenablage sind daher nicht unabhängig im Browser verifiziert. Empfohlener Kurztest in Edge/Chrome: alle sieben Schritte öffnen, Versuch B wählen, Training abspielen, Epoche 14 und 25 vergleichen, JSON exportieren und Selbsttest abschicken.

## Datenschutz und Methodik
Nur synthetische Lerndaten; keine SupplierRisk-Projektakten, Sollwerte oder KI-Messungen. Neue Hyperparameter zeigen ausschließlich deterministisch berechnete Update-Anzahlen; keine vorhergesagten Accuracy-, Loss- oder Laufzeitwerte. Kein Live-Training im Browser.
