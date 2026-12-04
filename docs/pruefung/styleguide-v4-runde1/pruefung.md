# Styleguide V4 · Runde 1 · Autorennachweis

Stand: 0.165.2-beta. Basis: `badc40b0ebcfdd9508b2f4cc965af66d6732ee9e`. Der abschließende Commit und die Ergebnisse der auf diesem Stand ausgeführten Gesamttests stehen im externen `final-handback.json` unter `/workspace/work/bq-ui-two-cycles-control-20261204/codex/`. Dieses Dokument und die Zuordnung sind keine Team- oder unabhängige Abnahme.

## Maßgebliche Quellen und Grenzen

Die [Zuordnung](mapping.md) und [maschinenlesbaren Einzelbelege](mapping.json) rechnen sämtliche 64 Strukturpunkte, 40 Controltypen und 12 engen Ausnahmen anhand der aktuellen V4-Zielfelder ab. Die 223 Referenz- und 211 Inventarzeilen dienen als Quellen; sie werden nicht als 434 ausgeführte Browserfälle ausgegeben. Ein begrenzter positiver Teil eines gemischten Punktes gibt dessen gesperrten Rest nicht frei. Der Status `no-op-verified` bezieht sich ausschließlich auf den benannten Verbraucher, nicht auf alle denkbaren Zustände einer Familie.

Kanonische Quelle: `4e4996d73fa3da544a77ce160732b78ffe80bc8d`, Auswahl Peter (02.12.). `styleguide/` und `docs/styleguide/` wurden nicht geändert. SHA-256 von `styleguide/bausteine.css`: `2962530e9bdde3d899611b760f00e45ade7acfae73d09696a85df0898de60b4d`.

Die Frage nach äußerem Quest-Disclosure und zunächst geöffneten inneren Details bleibt unbeantwortet. Aktuelle äußere Struktur, Aufklappzustände, manuelle Hierarchie, einzigartige Schul-/Fach-/Blattergebnisdaten, Sortierung, Geräte-/Kalender-/Zugriffsaktionen und unbebilderte Bearbeitungsabläufe bleiben erhalten. Es gibt keinen neuen Editor, Lern-, Belohnungs- oder Sicherheitsablauf. Die aktuelle Kind-Kachel behält Text, Unterzeile und Stern sowie den bisherigen Einstieg ohne Namensvariante.

## Vollständiger Verlauf vor der kompakten Darstellung

Die schwachen C/RS-Ziele wurden erst nach dem tatsächlichen Render- und Zugriffsvergleich verdichtet. Der Nachweis umfasst Eltern sowie Lehrkraft und Admin mit Schul-/Lernfreigabe bzw. nur Lernfreigabe, Auto/Manuell, leere und alte/unvollständige Verläufe, erreichte Ziele, frühere Gruppen, unbekannte Selbstständigkeit, spätere Unsicherheit, gehaltene Ziele und Eltern-/App-Abschluss. Er vergleicht vollständigen sichtbaren Text und sämtliche Aria-Markierungen am bestehenden, wirklich geöffneten Ziel **Fach → Aus der Schule**.

`focus-history-pinned-proof.mjs/.json/.log` stellt ausschließlich den ursprünglichen Fokus-Renderer wortgleich aus `badc40b` wieder her und prüft 150 Fälle gegen den jetzigen Fach-Verbraucher. Die Eingangs- und Renderer-Hashes stehen in der JSON-Datei. `focus-history-after-proof.mjs/.json/.log` prüft dieselben 150 Fälle nach der Verdichtung: alle ursprünglichen Fakten bleiben dort erreichbar und die bewiesene schwache Fokus-Dublette entfällt. Das sind synthetische lokale Testdaten und echte Browserausführungen, keine beobachteten Schulaktivitäten. Frühere Rohbelege bleiben unverändert erhalten.

M/E mit früherem Eltern-Abschluss bleibt gesperrt: Der Fokus verwendet bei `gapJourneyHTML(s,r,undefined)` den Evaluation-Abschluss; die Fachansicht übergibt den früheren Eltern-Abschluss aus `d.closed[s]`. Dadurch unterscheiden sich Erklärungen zu Ursprung/Epoche. Es wurde kein weiterer einzigartiger Datenwert gefunden: aktueller M/E-Quellwert und Datum sowie äußerer Evaluation-Abschlussgrund bleiben im Fokus; früherer Eltern-Abschluss mit Datum bleibt im Fach. Die nicht identische Erklärung wurde weder normalisiert noch entfernt. `focus-history-me-countercheck.*` hält diesen Gegenfall fest. AR2-4-08 und die gesamte abgeschlossene Darstellung sind daher ausdrücklich nur teilweise umgesetzt; die Reviews müssen die Beweise und Berechtigungspfade prüfen.

## Kritischer Vorher-/Nachherbeleg

`before-probe-final.log` zeigt den bisherigen Variantenverlust: eine erneut präsentierte sekundäre kleine Aktion erhielt 800/16 statt 700/14; ein Checkbox-Control bekam versehentlich Button-Radius und -Schatten. `after-adapter-probe.log` und `tests/styleguide-v4.test.mjs` vergleichen die echten Verbraucher mit einer getrennten Seite ausschließlich aus kanonischem CSS. Wiederholte Darstellung erhält jetzt 700/14; der aktivierte Check bleibt ohne Button-Schatten und mit dem eigenen Radius. Injizierter alter Variantenverlust und Button-Schatten müssen weiterhin fehlschlagen. Werte, Tastatur, Abbruch und Fokus werden mitgeprüft.

## Testanpassungen und gefundene Regressionen

Die vorhandenen Wert-, Vollständigkeits-, Berechtigungs- und Nichtschreibprüfungen bleiben wirksam. Änderungen an Prüfpfaden folgen ausschließlich belegten Rezepten: vollständiger Katalog in der Import-FAQ statt inline auf P5, vollständiger schwacher Zielverlauf am bereits vorhandenen Fachziel, echte Schulmarker in erhaltenen Übersichtsdetails, native Evaluation-Details und das statische Mehr-Themen-Card-Rezept. Native Back-Kinds werden verbraucherspezifisch anhand CT-05 und der R02–R11/R14/R16-002-Zeilen geprüft; About und Fachnavigation bleiben Buttons. Reale Kind-Hrefs werden am erhaltenen echten Anker geprüft.

Der alte geschlossene Card-Test erwartete zeitweise null Padding; der erste Zwischenlauf erwartete 18 px auch im schmalen Container. CT-24 mit `bausteine.css:104,523` und der unveränderten Containerregel `185–190` verlangt 18 px Card-Padding, schmal unter Peter tatsächlich 14 px (`min(var(--bq-pad),14px)`), 0 px Summary-Padding, Radius 16 px und Peter-Schatten. Die Prüfung bindet diese Werte und erkennt weiterhin absichtlich injizierten Leerraum. Zusätzlich wurde ein tatsächlicher 12-px-Rest-Gap im geschlossenen Coming-up-Card gemäß S1.8 behoben.

Zwei materielle Autorfehler wurden vor der Abnahme korrigiert: Der verlegte Abbrechen-Button war während eines laufenden Imports zunächst deaktiviert; er ist wieder bedienbar, und der vorhandene Test prüft echten Abbruch, spätes Reply und fehlenden Event-Schreibzugriff. Außerdem hatte der kompakte Ohne-Evaluation-Hinweis zunächst ein falsches End-Tag; jetzt bleiben alle 19 echten Fallback-Zeilen innerhalb des Panels. Der vorhandene Vollständigkeitstest und der zusätzliche Container-Nachweis sichern das ab.

Die Schutzprüfungen für ursprüngliche Inhalte, gesamtes Style-Head, Schriften, kanonisches CSS und Advent-Dateien behalten ihre Hash- und gezielten Gegenprüfungen. Neu erlaubte Änderungen sind als exakte Literale bzw. neun explizit gehashte Präsentationsfunktionen in `tests/fixtures/ui-v4-*.json` begrenzt; 537 unveränderte Nicht-Präsentationsfunktionen bleiben bytegenau geschützt. Der Sandbox-Selektor unterstützt nun das native `:scope > …`; Produktcode erhält dafür keinen Sonderpfad. Asynchrone Backup-Fehlertests warten auf den jeweiligen tatsächlichen BQ-5001/2/3-Code und behalten ihre Daten-/Nichtschreibbedingungen.

Der erste Gesamt-Diagnoselauf hatte 1426 Prüfungen, 1374 bestanden und 52 Fehler. Er lief über einen veränderten Arbeitsstand und ist ausdrücklich **nicht abgenommen**. `diagnostic-52-triage.json` führt jeden Fehler einzeln mit damaligem Befund, Ursache bzw. begrenzter Nichtreproduktion, konkreter Korrektur und anschließendem Prüfnamen. Erst der vollständige stabile Abschlusslauf zählt für den abschließenden Stand; eine Zwischenprüfung ersetzt ihn nicht.

## Abschlussverfahren und Artefakte

Der Abschluss läuft mit Node 22.23.4 und Playwright 1.56.1/Chromium 141 über das unveränderte `npm test` mit Parallelität 7. Während des gesamten Abschlusslaufs werden keine Quell-/Test-/Dokumentdateien verändert. Vorher und nachher werden Commit, Tree, Dateihashes und sauberer Status festgehalten. Fehler erzwingen einen neuen korrigierten Stand und einen neuen vollständigen Lauf; Tests werden nicht abgeschwächt.

Der Original-Bauweg `testinstanzBauen` und `distBauen` wird lokal mit synthetischem Zugang und ohne reale Konten-/Schuldaten ausgeführt; Testinstanz-Suchprüfung und Entschlüsselungs-Rückvergleich bleiben aktiv. Es erfolgt keine Veröffentlichung. Die Ergebnisdatei enthält keine Schlüssel oder Salze.

`tests/styleguide-v4.test.mjs` erzeugt mit `BQ_V4_EVIDENCE` tatsächliche Screenshots der erreichten aktuellen Oberflächen bei 390, 768, 864 und 1280 px in Hell/Dunkel. Das Manifest enthält Anzahl, Zustand, URL, Überlaufmessung, SHA-256 je Bild und die tatsächlichen Quell-/Browser-Versionen. Es handelt sich um lokale synthetische Browserfälle, nicht um physische Geräte oder unabhängige visuelle Abnahme. Ungeöffnete/native Popupzustände und gehaltene Fälle erhalten kein erfundenes PASS. Die ausgewählten Bilder werden zusätzlich vom Autor visuell kontrolliert.

Version und EN/DE-Release-/Handbuchhinweise sind auf 0.165.2-beta aktualisiert. Der Fahrplan erhält ausschließlich die faktische bereits veröffentlichte Sicherungszeile `sicherung/vor-ui-v4-2026-12-04` bei `fa488abe3ffe6b150f37c2550b5442649364dee3`; Regeln und Status werden nicht geändert. Die finale Übergabe erfolgt mit eigenem Codex-Commit und sauberem Arbeitsbaum. Danach wartet der Autor auf den tatsächlichen Round-2-Backlog.
