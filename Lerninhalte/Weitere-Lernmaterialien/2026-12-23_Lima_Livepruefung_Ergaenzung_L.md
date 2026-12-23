# Lima-Lernportal: Veröffentlichung und Liveprüfung – 23.12.2026

Quelle: freigegebener WBS-Lernstand `d0c8976066ff93cb78e0b8db94a169f6cf8f6705`. Öffentliches Ziel: https://quattro-wbs.4lima.de/lernportal/

## Upload
- Elf geänderte Dateien (beide Indexseiten, beide README-Dateien, Ergänzung L als HTML und Markdown, Integrationsprotokoll, je zwei identische PDF-/DOCX-Gesamtfassungen) als ZIP mit Git-Blob-Prüfsummen vor Upload abgeglichen.
- Im vorhandenen Lima-Dateimanager ausschließlich im Ordner `/quattro-wbs/lernportal` hochgeladen und entpackt. Bestätigung vorhanden; Hauptindex, PDF, DOCX im Dateimanager aktualisiert. Kein Eingriff in andere Webverzeichnisse oder SupplierRisk-Produktivsystem. ZIP enthält ausschließlich freigegebene Lernmaterialien.
- Im privaten Team-Arbeitsbranch ist der vollständige freigegebene WBS-Lernordner (55 Dateipfade des oben genannten Stands) ebenfalls identisch abgelegt. Dieser Livebericht wird zusätzlich in beiden Repositories dokumentiert.

## Tatsächliche Browserprüfung
| Kriterium | Ergebnis |
|---|---|
| Hauptseite live | PASS: 59 Seiten, 17 Schaubilder, A–L, neue Handout-Karte sichtbar |
| Neue Karte anklicken | PASS: Ergänzung L sichtbar, 12 H2-Abschnitte, 3 Tabellen; bei geprüftem Desktop-Viewport kein horizontaler Seitenüberlauf |
| Materialübersicht vom Handout öffnen | PASS: 59 Seiten, A–L und L-Link vorhanden |
| Beide PDF-Links öffnen und Inhalte exportieren | PASS: je 1.662.811 Bytes, 59 Seiten, Ergänzung L ab Seite 52; beide byteidentisch mit WBS-PDF |
| Beide Word-Links tatsächlich herunterladen | PASS: je 801.392 Bytes, ZIP-Integritätsprüfung bestanden; beide byteidentisch mit WBS-DOCX |
| Rücknavigation zur Lernportal-Startseite | PASS |

PDF SHA-256: `4b63739644305a3406d0c1417713485723873a21e56cd8dba08f7400ee133176`

DOCX SHA-256: `291bebfbc6ac1f19ed2e88ec94173ccd1c4b4a410f1561f27a41135b5b350f81`

Grenzen: gezielte echte Browser-Liveprüfung der aktualisierten Lernmaterialien; keine erneute Vollregression aller bisherigen interaktiven Labore, kein separater mobiler Test, kein erneuter Modellvergleich, keine fachliche SupplierRisk-Abnahme, keine produktive SupplierRisk-Freigabe. Keine Originaltranskripte, personenbezogenen Unterrichtsdaten oder privaten Prüfakten auf Lima hochgeladen.

[Öffentliches Lernportal](https://quattro-wbs.4lima.de/lernportal/) · [Handout L](https://quattro-wbs.4lima.de/lernportal/Weitere-Lernmaterialien/KI-Manager_Lernnachtrag_L_2026-12-23.html)
