# BQ-F017-A R01 · Fächerübersicht und Themennavigation

**17.12.2026 · Atlas1-BQ → Atlas0-BQ · [Auftrag #467](https://github.com/pahlborn/bis-school-app_src/issues/467) · zur unabhängigen Abnahme**

Eltern sehen je Fach den Zugang zum Üben. Die Markierung benennt die Einstufung und ihre Herkunft. Ein Thema öffnet seinen Lernverlauf direkt in der Liste. Die Zahl der freigegebenen Quests sagt nichts über den Lernerfolg aus.

[Vergleichsbilder und elf Zustände](nova/Nova.md) · [LEXA](lexa/README.md) · [Argus](argus/README.md) · [Sentinel](sentinel/README.md) · [Kombination mit #462](Integration.md) · [Phase 0](https://github.com/pahlborn/bis-school-app_src/issues/467#issuecomment-7799669737)

| Vorlage R07.10 | Vorher | Prüfkandidat |
|---|---|---|
| ![R07.10 Themen](nova/guide/Z01-390-de-light-100-maths.png) | ![Themen bisher](nova/before/Z01-390-de-light-100-maths.png) | ![Themen jetzt](nova/after/Z01-390-de-light-100-maths.png) |

## Auftrag und Stand

PI 03 · Elternübersicht Seite 1, Karte 2 · BQ-PI03-E02 · [Zielrevision 1 unverändert](https://github.com/pahlborn/bis-school-app_src/blob/b069ca9286cc5ff9671b45d80a51c1681441fc46/docs/konzept/entscheidungen/440/F-017-Ziel-R01.md). Auf [#440](https://github.com/pahlborn/bis-school-app_src/issues/440) folgt [F01](https://github.com/pahlborn/bis-school-app_src/blob/d2fcc53b9882d38901c2f7d617cc72a653bf4f87/docs/konzept/entscheidungen/440/F-017-Paket-A-F01.md) für [US01 R02](https://github.com/pahlborn/bis-school-app_src/blob/b069ca9286cc5ff9671b45d80a51c1681441fc46/docs/konzept/entscheidungen/440/F-017-US01-R02.md) und [US02 R01](https://github.com/pahlborn/bis-school-app_src/blob/b069ca9286cc5ff9671b45d80a51c1681441fc46/docs/konzept/entscheidungen/440/F-017-US02-R01.md). Übergang zu E03 nur am Themenkopf. [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) gegen main geprüft. Volltexte und Rollenempfang im verlinkten Eingangsprotokoll.

- Basis [793b95c5](https://github.com/pahlborn/bis-school-app_src/commit/793b95c5291056023b617595c33992253082731e) mit [Entscheidungen 181/182](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/backlog.md#L122-L124). Stand seit #461 und TEST 0.166.12-beta im App-Code unverändert. TEST 1adb86cd lesend abgeglichen. Eigener [Produktcommit f89a64c4](https://github.com/pahlborn/bis-school-app_src/commit/f89a64c42df6d78e5737adc58d6e224df02268d5) mit SHA-256 `800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29` für `index.html`. Belegcommit und abschließende Workflow-Links stehen auf dem PR und in #467.
- Verbindlicher [Gesamtstyleguide R07.10](https://github.com/pahlborn/bis-school-app_src/blob/9d7c28d8e40eb424845af89dca4e8e158395da13/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.10.html), SHA-256 `fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b`. Im Browser direkt geöffnet. In #460 bis 696a394a blieb diese Datei unverändert. R07.11, R07.12, Z06-A, Inhalt der Verlaufskarte und Aufgabenhilfe #466 liegen außerhalb F01. Kein Musterumschalter, keine Musternamen, keine Entwicklungskennzeichen in der Produktänderung.
- Subagenten haben mit versionierten lokalen Originalen gearbeitet. Alle Bild-, Konto- und Zustandsbelege stammen aus synthetischen Testläufen. Chromium 141.0.7390.37 unter Linux, Playwright 1.56.1, Node 22.24.0. Keine Anmeldung an einer Instanz, kein Geräte- oder Safari-Nachweis. Kein Merge, keine Auslieferung, kein Eingriff in andere Zweige.

## Zielerfüllung und Gestaltung

Jede Zeile enthält einen fachlichen Prüffall und den gesonderten Vorlagenvergleich. Die Referenz ist nur für Maths durchgängig bedienbar. Die anderen Fachwege wurden in der App geprüft.

| Story | Fachliche Prüfung | Abgleich mit F01 | Beleg |
|---|---|---|---|
| US01 Z01 / S01 | Freigaben aus `parentCounts`. Archivierte Fahrt und Studios ausgeschlossen. Auch eine noch unbewertete Quest zählt zum Zugang. | Zwei Spalten, Pfeil am Titel, 5/10, 3/3, 4/4, 1/1 und 0/2 in Katalogreihenfolge. Einzahl bei einem Gesamtangebot. Kein leerer Balken bei 0/2. | [Bilder](nova/Nova.md#direkter-bildvergleich) · [Katalog](atlas/catalog.log) |
| US01 Z02 / S02 | 2 von 3 ohne Schule bleiben ohne Einstufung. Beim fünften gewerteten Eintrag gilt noch M der Schule. Der sechste führt bei 4/6 zu C aus der App. Ohne Änderung an `assessQuest` oder `standOf`. | Kontur, Füllung oder grauer Strich. Sichtbare Kürzel, Thema und Quelle als zugänglicher Name. Legende erklärt alle drei Fälle. | [11 Fälle](argus/referenz-A3.log) · [weitere Schwellenwerte](argus/herkunft-A3.log) |
| US01 Z03 / S03 | Von der Übersicht über Maths zu Time & Numbers und zurück. Reihenfolge und Quelle bleiben identisch. Bei Word Problems führen 6/8 und 7/9 zu C, 8/10 zu M. | Tastaturweg und Folge M/E/RS/C/– im Grundfall. Alle elf Varianten zurück zur Übersicht geprüft. | [Atlas](atlas/faelle.txt) · [R02](catalog.mjs) · [Nova](nova/Messungen.tsv) |
| US01 Z04 / S04 | Farben-FAQ, verlinktes Konzept und Handbuch `practice-focus` erklären auch erste Übungen, gewertete Einträge und das Schließen. „Noch nicht geübt“ bleibt in fachlich passenden Leerzuständen. | DE und US, kleine und große Ansicht, hell und dunkel, Tastatur und vergrößerte Schrift. | [32 Textaussagen](lexa/README.md) · [Bildpaare](nova/Nova.md) |
| US02 Z01 / S01 | Ein natives `summary` für Markierung, Name und Pfeil. Keine zweite Aktion. | Normaler Text, mindestens 44 px, ein Pfeil nach rechts bzw. unten. Die gegenläufige Altregel ist nur hier unterdrückt. | [Pfeilmessung](nova/anschluss/after-Pfeile.tsv) · [Bedienung](sentinel/README.md) |
| US02 Z02 / S02 | Enter und Leertaste öffnen und schließen vor Ort. Restliche Themen folgen darunter. Direkte Zielzeile erhält Fokus. Beim Rücksprung zum Fachzugang bleiben Fokus und Ausschnitt erhalten. | Abstand von 8 px bis zur eingebetteten Karte, Titel einmal. Bestehende Unterzeile, Status, Karteninhalt und Aktionen bleiben erhalten. | [Anschluss](nova/anschluss/after-390.png) · [Messwerte](sentinel/abschluss.json) |
| US02 Z03 / S03 | Sieben Fachwege, 24 verschiedene Themen über zwei berechtigte Kinder, schnelle Wechsel, gesperrte bzw. fremde Ziele und Rückwege. | 44 Profile pro Stand, getrennte Einzelkartenkontrolle in R07.2, R07.5 und R07.10. US01/02 in Kombination mit #462 separat geprüft. | [Zugriffe](argus/README.md) · [Regressionsfälle](sentinel/README.md) · [Integration](Integration.md) |

## Erstbefunde, Korrekturen und Grenzen

1. Vor dem ersten Produktdiff scheiterten [42 von 69 Atlas-Beobachtungen](atlas/old.log) an den vier Ausgangsfällen. Der Altstand hatte die richtige Zählung, native Klappzustände und Farbfolge. Es fehlten unter anderem der Übungszweck, die Kürzel und der Rückfokus. [Erste Übersicht](atlas/old-overview.png) und [erstes Fach](atlas/old-maths.png).
2. A1 zeigte den zusätzlichen CSS-Pfeil unter dem SVG, einen minimal angeschnittenen Direktzug und den falschen Plural bei einer gesperrten Quest. A2 korrigiert diese Punkte. Bei alleiniger Schulfreigabe fehlte ursprünglich die Anzeigeschranke im Fach. Der [Zusatzfall mit Themenwunsch](argus/themenmeldung-A2.log) deckte noch einen Einstieg auf. A3 nutzt den vorhandenen learning-Umfang auch für den Hinweis. Alle übrigen Meldungen bleiben erhalten. A3 und I3 bestehen jeweils 42 Rechtewege, sieben ergänzende Meldungsfälle und den Bytevergleich von 30 geschützten Funktionen. Die 21-Tage-Regel, Speicher, Sync, Berechtigungsvergabe und Freischaltungen bleiben gleich.
3. [Frühe Testläufe](atlas/erstlaeufe.txt) enthalten auch überholte Struktur- und Textannahmen sowie einen Längenschnitt für die historische Hilfe. Dieser Vergleich verwendet nun die exakt rückgeführte Quelle. Die neue Prüfsummenkette kontrolliert vollständige Datei und Einzelfunktionen samt manipulierten Gegenproben. Alte Freigabe-Hashes blieben erhalten. Der letzte V4-Fehler betraf den Pfad zur eingebetteten Bewertung. Die Prüfung erwartet dort weiterhin exakt zwei Elemente. Die frühen Läufe dienten der Fehlersuche während der Entwicklung. [Gezielte Wiederholung](atlas/gezielt.txt).
4. **Prüfgrenzen.** Der gemeinsame Schulstandard E-W1 erzeugt bei Opinion Writing, Capital Letters & Full Stops und Specific Examples drei schulische M. Die Vorlage zeigt nur eines. Die App folgt ihrem Katalog. Im sehr schmalen Raster können Kürzel umbrechen. Bei zehn offenen Quests und vergrößerter Schrift bleiben sie lesbar.
5. [Getrennte Altbefunde](sentinel/README.md) betreffen den Sprung an den Seitenanfang nach „Aufgaben ansehen“ und den fehlenden Linkfokus bei Rückkehr zu „Auf einen Blick“. Die Vorschau-Messungen liefern deshalb weiterhin einen Fehlerstatus. Alle F01-Fachrückwege bestehen. Für Atlas0-BQ bleiben die Sichtbarkeit lokal gespeicherter Themenwünsche bei gültigem Lernzugriff und die älteren Info-Popups außerhalb des geprüften Wegs getrennt zu bewerten. Keine Änderung fremder Kapitel.

## Nachvollziehen

Aus dem Wurzelverzeichnis mit installierten Projektabhängigkeiten und Chromium. Die Belege aus den Agentenläufen enthalten ihre eigenen Befehle und die Grenzen der jeweiligen Messungen. Für den Vorher-Test `check.mjs Z01 Z08 Z10 Z11` aus der unveränderten Basiskopie mit absolutem Skriptpfad starten.

```sh
D=docs/pruefung/2026-12-17-f017-a-r01
node "$D/check.mjs"
node "$D/catalog.mjs"
node --test --test-concurrency=2 tests/module/*guard.test.mjs tests/module/{f017-fach,glance,ui-010}.test.mjs tests/{stand7-a,stand7-b,stand7-c,about,elternansicht,elternbereich-c1,elternbereich-e1,styleguide-ui-korrektur,paket-s-teil3-schritt1,ui-h0104,styleguide-v4}.test.mjs
node werkzeug/testinstanz.mjs
```

Die CI führt die gesamte `package.json`-Testsuite in sechs Teilen und den Build aus. Die Bildartefakte für Teil 3 und C20 werden in einem separaten Workflow geprüft. Der Rückgabekommentar nennt die konkreten Läufe, Erstfehler und Wiederholungen am letzten PR-Stand.
