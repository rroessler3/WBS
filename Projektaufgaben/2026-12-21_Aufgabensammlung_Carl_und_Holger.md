# SupplierRisk AI 2.0 – Aufgabensammlung für Carl und Holger

**Montag, 21.12.2026 · Arbeitstag 2 · Schwerpunkt: Datenqualität und Testvorbereitung**

## Gemeinsames Tagesziel

Nachvollziehbar belegen, wie Rohdaten für die KI-Risikoanalyse aufbereitet werden, und die unabhängige fachliche Evaluation vorbereiten. Bestehende Software-Funktionstests ersetzen keine fachliche Validierung.

## Carl – Qualitätssicherung und Testmatrix (ca. 35 Minuten)

- [ ] Datenqualitätsbericht prüfen: Vollständigkeit, Plausibilität, Widersprüche, Quellenbezug und Kennzeichnung fehlender Angaben.
- [ ] Testmatrix für die zehn geplanten Vergleichsfälle finalisieren. Je Fall: Fall-ID, Datenvariante, erwartete Risikokategorie, Prüfkriterium und Status.
- [ ] Mindestens zehn geeignete Fälle für den späteren Blindtest identifizieren; eindeutige Soll-Ergebnisse vorbereiten und unabhängig gegenprüfen. Die verbindliche Freigabe und das Einfrieren der Soll-Liste erfolgen vor dem eigentlichen Test.
- [ ] Offene Fehler, Fragen und Abweichungen dokumentieren; Priorität und nächste Maßnahme angeben.

**Abgabe:** geprüfter Qualitätsbericht, aktualisierte Testmatrix und Liste der offenen Punkte. Soll-Ergebnisse getrennt und nicht im öffentlichen Repository ablegen.

## Holger – Datenaufbereitung und Quellenmapping (ca. 45 Minuten)

- [ ] Rohtext- und Arbeitsdatenadapter im vorhandenen Datenlabor prüfen.
- [ ] Quellenmapping kontrollieren: Jeder relevante aufbereitete Wert muss auf seine Quelle zurückführbar sein; unklare oder fehlende Angaben ausdrücklich markieren.
- [ ] Ein konkretes Vorher-/Nachher-Beispiel dokumentieren: Rohdaten, aufbereitete Daten, Änderungen, Quellen und verbleibende Unsicherheiten.
- [ ] Prüfen, ob die geeigneten Fälle für den Vergleich in beiden Datenvarianten reproduzierbar bereitgestellt werden können. Keine künstliche Verbesserung der Referenzlösung.
- [ ] Fehler des Adapters und fehlende Datenfelder mit einem reproduzierbaren Beispiel festhalten.

**Abgabe:** freigegebenes oder kommentiertes Quellenmapping, dokumentiertes Vorher-/Nachher-Beispiel und offene technische Punkte.

## Robert – separater Aufgabenbereich (ca. 35 Minuten)

Robert bearbeitet die Datenqualitätsregeln und prüft ein fachliches Beispiel. Carl und Holger liefern die Erkenntnisse aus ihren Prüfungen als Rückmeldung; Robert entscheidet über die fachliche Freigabe der Regeln.

## Gemeinsame Testregeln (QUATTRO)

1. Quellen und Referenzergebnisse dokumentieren.
2. Rohdaten und aufbereitete Daten anhand derselben Fall-IDs vergleichen.
3. Im späteren A/B-Test Modell, Prompt, Parameter und Regelversion konstant halten. Nur die Datenaufbereitung ändern.
4. Entwicklungsdaten und unabhängige Testdaten trennen. Soll-Ergebnisse nicht dem getesteten System zeigen.
5. Keine Ergebnisse als bestanden ausgeben, bevor die Prüfung tatsächlich durchgeführt wurde.
6. Private Lieferantenunterlagen, Zugangsdaten und interne Soll-Lösungen nicht öffentlich ablegen.

Heute werden die Voraussetzungen geschaffen. Die 20 tatsächlichen A/B-Ausgaben (10 Fallpaare) werden erst nach Freigabe der Datenbasis und Soll-Ergebnisse erzeugt.

## Gemeinsamer Abschluss (ca. 10 Minuten)

- [ ] Carl: Testmatrix und offene Qualitätsfragen vorlegen.
- [ ] Holger: Vorher-/Nachher-Beispiel und Quellenmapping vorlegen.
- [ ] Robert: Datenqualitätsregeln und fachliches Beispiel abstimmen.
- [ ] Gemeinsam entscheiden: bereit für die nächste Phase oder Nacharbeit nötig?
- [ ] Kurzen Status mit erledigten Punkten, Belegen und Blockern an das Team zurückmelden.

## Arbeitsmaterial

- [KI-Projekt-Datenlabor](https://quattro-wbs.4lima.de/lernportal/Weitere-Lernmaterialien/KI_Projekt_Datenlabor.html)
- [SupplierRisk – multimodales Prüflabor](https://quattro-wbs.4lima.de/lernportal/Weitere-Lernmaterialien/SupplierRisk_Multimodales_Prueflabor.html)
- [Weitere Lernmaterialien auf GitHub](https://github.com/rroessler3/WBS/tree/main/Lerninhalte/Weitere-Lernmaterialien/)

Grundlage: QUATTRO Deep Leitfaden – SupplierRisk Prüfung, 7-Tage-Arbeitsplan, Arbeitstag 2. Die Zeiten sind Richtwerte. Aufgaben erst abhaken, wenn die jeweiligen Nachweise vorliegen.
