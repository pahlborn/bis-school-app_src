# Elternbereich · Styleguide Teil 2 · 0.166.2-beta

Autorisierter Entwurf auf `1fb063dbda71cf84c81454c583131f8a3a1883f2` (Squash #417). Tatsächlicher technischer Autor: Codex; Task `CODEX-BQ-PARENT-TEIL2-20261211-01`. Kein Push, PR, Merge oder Deployment durch den Autor. Seiten 4/14, 5 und 9; Seite 19 als gemeinsame Meldungsreferenz. `styleguide/` und `docs/styleguide/` bleiben bytegleich zur Basis. `src/module/` bleibt ebenfalls bytegleich.

Die Aufgabensteuerung verwendet die gemeinsamen Fokuszeilen in Automatisch und Manuell. Abgeschlossen bleibt auch leer sichtbar; Manuell ohne Evaluation zeigt kein Kapitel 2. Die manuelle Hierarchie, Freigaben, Studios und Übungsblattergebnisse behalten ihre Funktionen. Evaluations haben die vorhandenen Filter und die Datumsliste; Sortieren entfällt ausdrücklich nach Inhaltsabgleich 5.1. Selbst eintragen, Quellenprüfung, Vorschau, Bearbeiten, Korrigieren, Fassungsverlauf und Neu-Zuordnung bleiben vollständig bedienbar.

- [Abweichungen und verbindliche Ausnahmen](vorher-nachher.md)
- [Vollständige neue/geänderte Texte DE/US-EN](texte-de-en.md)
- [Beibehaltene Funktionen und App-Zusätze](beibehalten.md)
- [Native Bildpaare und vollständige Actions-Matrix](bilder.md)
- [Tatsächliche Prüfungen und Grenzen](pruefung.md)
- [Disposition sämtlicher konsolidierter RA-Befunde](ra-disposition.md)
- [Offener gemeinsamer Fieldset-/Legend-Baustein](shared-css-bedarf.md)

Die Darstellung verwendet direkt `styleguide/bausteine.css`. 820 px sind Bildschirmbreite; `#app` bleibt bei seiner bestehenden Maximalbreite von 560 px. Die unabhängigen natürlichen App-/Guide-Hosts werden nicht auf künstlich gleiche Inhaltsbreiten gesetzt. Der Guide bleibt Deutsch, Voreinstellung „Auswahl Peter (02.12.)“, Honig hell/dunkel.

Alle Produktdaten in Tests und Bildern sind sichtbar synthetisch. Zugangswerte erzeugt die bestehende isolierte Fixture zur Laufzeit; keine neuen echten Zugangsdaten, Provider-Aufrufe oder Kind-IDs werden eingebaut. Vorschau und Bearbeiten schreiben keine Evaluation. Erst die bestehende Bestätigung erzeugt die unveränderten Ereignisse; die Versandfreigabe bleibt je Evaluation und geprüftem, ersetztem Namenstext gebunden.

Der Page9-Rahmen ist nach dem konkreten Atlas-Befund über sämtliche Voll-/Teilrender angepasst: „Evaluation übernehmen“, „‹ Evaluations“ und Daten-Breadcrumb. Zurück delegiert an den bestehenden Abbrechenweg; die vollständige ursprüngliche Handlerfunktion ist nach Rücknahme von genau drei eng gepinnten Präsentationsergänzungen bytegleich: Rahmensynchronisation, Zurückweiterleitung und reine Remap-Kontextmarkierung. Neu-Zuordnung bleibt wie Guide5.5 im ursprünglichen Evaluationsrahmen; auch die Verlaufsrücknahme behält entsprechend Guide5.4 diesen Page5-Rahmen.

Die erste vollständige PR-CI auf `1fc14c4` ergab tatsächlich1515 Fälle:1501 bestanden,14 fehlgeschlagen,0 übersprungen. Der erste vollständige Bildlauf scheiterte an der zustandsabhängigen Bestätigungsaufnahme. Diese roten Primärläufe bleiben erhalten; die konkreten Korrekturen und aktuellen Gegenläufe stehen in der Prüfliste. Die nachfolgenden vollständigen Actions-Artefaktlinks und die unabhängige Schlussprüfung werden nach dem Korrekturcheckpoint ergänzt. Frühere Erfolge werden nicht als neue Läufe ausgegeben. Kein universeller Pixelvergleich, keine physische Safari-/iPad- oder Kundenabnahme.

Die Benutzerklärung zum fehlenden gemeinsamen Fieldset-/Legend-Baustein steht aus. Die aus reinen Workbench-Werten abgeleiteten zwei Zusatzregeln wurden zurückgenommen; der tatsächliche kanonische Fallback bleibt sichtbar und geprüft. Dies ist ein konkreter offener Bausteinbedarf und verhindert die vollständige UI-Freigabe. Neue eigene CSS oder geschützte Guide-Änderungen sind dafür nicht autorisiert.

Die bestehende Verlaufsrücknahme steht einmalig direkt im zur Evaluation-ID und aktiven Revision passenden Footer. Ihr vorhandener gebundener Knoten überlebt die originale Filter-/Reset-Liste und kehrt nach Cancel/Confirm an den ursprünglichen Importplatz zurück. Ein einziger exakt umkehrbarer Darstellungsblock im Listen-redraw schützt diese Verlegung; sämtliche sonstigen ursprünglichen Handlerbytes bleiben exakt erhalten.

Der aktuelle reine Copy-/RA07-Reviewcheckpoint ist **kein Final-/CI-/UI-PASS**: [exakter Guard-/Rotlaufstatus](checks-copy-review.json), [offene konkrete Vorlagenpunkte C20/C21-Editor/C23](offene-vorlagenpunkte.md). Die konsolidierte tatsächliche23-Zeilen-Referenzprüfung wird zeilenweise umgesetzt; neue aktuelle45-Zustands-Nachweise und gezielte Erhaltungsgegenläufe stehen an diesem Zwischenstand noch aus.
