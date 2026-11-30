# Paket 2 · Rechtliche Bereinigung · Entwicklungsnachweis

Task BQ-PAKET2-CODEX-20261130 v1 / project big-quest / run BQ-PAKET2-20261130. Tatsächlicher Entwickler und Testausführer: Codex-Entwicklungsvertretung `/root/codex_paket2_20261130`, Journal actor/reporter `springer`. Atlas integriert; unabhängige Reviewentscheidung bleibt außerhalb dieses Berichts. Kein GitHub-Schreiben, Merge oder Deployment durch den Entwickler.

Ausgangsstand `09c99cfb1271e03195e509f2a1e61d076ea3e2e9`. Teilstand `9d784564ea169944adb05583cbce36b6124d49d8` war ausdrücklich nicht vollständig: drei EN-Geschichtensätze warteten auf die Wortlautentscheidung. Die Groß-/Kleinschreibung ignorierende Abnahmesuche scheiterte daran erwartungsgemäß, statt diese Lücke auszunehmen.

## Abdeckung des Originalauftrags

| Nr. | Umsetzung / Nachweis |
|---|---|
| 1 | Programmzeile aus der Startansicht entfernt; responsive Neutralität und verschlüsselte App geprüft. |
| 2 | Startmotto exakt; automatische Suche und Browserdarstellung. |
| 3 | Geburtstagsnachricht exakt `🎂 Happy birthday, Alex! Keep growing.` im Browsertest mit synthetischem Kind. |
| 4 | HTML- und heruntergeladenes PDF-Übungsblatt mit dem exakten neuen Motto; bestehende PDF-Struktur-, Aufgaben-, Bild- und Netzprüfungen erhalten. |
| 5 | EN/DE-Wissensbaumregel exakt; zusätzliche englische Begrüßung verwendet den freigegebenen Wachstumssatz. Baumlogik nach Normalisierung nur der zwei Regeltexte bytegleich zur Basis. |
| 6 | Je vier exakte eigene Leitgedanken ohne Zitatformatierung; Überschriften EN/DE exakt. |
| 7 | Beide Einleitungsabsätze exakt; separate Zeilen Tasks for / Aufgaben für: Grade 3. |
| 8 | Beide Hinweise exakt sechs Sätze; 1, 4 und 5 unverändert, 2, 3 und 6 beauftragt ersetzt. Gemeinsame Quelle versorgt Info- und Erwachsenenansicht. |
| 9–10 | Exakte Glow-/Unplugged-Rückmeldungen, gleiche Badge-Aufrufe. |
| 11 | Genau die genannte Lernkompetenzfrage samt Antwort, Ablenkern und Erklärung. |
| 12 | Drei deutsche Varianten exakt und die drei am 30.11. von Peter nachgereichten EN-Sätze wörtlich. Eigene Literalerwartungen für alle sechs Fassungen. |
| 13 | Quellengruppe umbenannt; beide kompletten Quellenliterale bytegleich zur Basis. |
| 14 | Betroffene ausgelieferte Kommentare auf Leitbild bezogen; keine Schule-/IB-Zitate darin. |
| 15 | Acht neue Anzeigenamen, gleiche interne Schlüssel/Reihenfolge; Konzeptbeschreibungen in Klammern erhalten. Alle Auslöse-, Zähl- und Stufenzeilen nach Normalisierung nur der neuen Rückmeldungen bytegleich. Gespeicherten Altbestand samt Zählern und Stufen neu laden und anzeigen geprüft. |
| Zusatz | Tatsächlich überlieferte Evaluationsüberschrift je Aufgabe, sichere Textausgabe und EN/DE-Fallback ohne Migration oder Titelraten. |

## Übernahmeweg der Evaluationsüberschrift

`werkzeug/schuldaten.json` → `schulbewertungenUebernehmen` / `school_import.payload.data.tasks` → signierter, verschlüsselter Schulbereich → Geräteabgleich → `deriveSchool` → `schoolData` → Fachblock und Evaluationsdetails.

Der vorhandene Datensatz hatte nur `task.atl` (Einschätzungen), keine Überschrift dieses Blocks. Das optionale Feld `task.atlHeading` übernimmt nun ausschließlich einen tatsächlich gelieferten Text. `task.title` bleibt der andere Titel der Aufgabe/Evaluation und dient ausdrücklich nicht als Ersatz. Die vorhandenen Objektkopien erhalten das Zusatzfeld bereits; keine Schema-/Speichermigration und kein Backfill. Ohne brauchbare Überschrift: `Further assessments` bzw. `Weitere Einschätzungen`. Jede Evaluation erhält ihren eigenen Block, sodass verschiedene Quellenüberschriften nicht zusammengezogen werden.

Die neuen Integrationstests verwenden sichtbar synthetische Daten und die tatsächliche von der CLI verwendete Importfunktion (keine interaktive Anmeldung mit echten Zugangsdaten), beide Speicherbackends (Simulation/GitHub-Nachbau), ein frisches Gerät, Ableitung, Darstellungen, erneutes Öffnen, beide Sprachen, alte Daten ohne Überschrift und HTML-Zeichen. Keine echte Toddle-Verbindung oder Veröffentlichung wird behauptet.

## Prüfumgebung und Verlauf

Node 22.23.4 unter `/workspace/work/bq-content/ep03/dev/node22/node-v22.23.4-linux-x64/bin`, `CHROMIUM_PATH=/usr/bin/chromium`, Playwright 1.56.1 aus dem vorgegebenen gemeinsamen Abhängigkeitsordner. Alle Befehle im angegebenen Arbeitszweig, npm-Testkommando und Schwellen unverändert.

Belegordner `/workspace/work/bq-paket2-control-20261130/dev/`:

- `focused-new-1.log`: 5 Tests, 3 bestanden / 2 fehlgeschlagen; Test-URL wurde als Pfad übergeben, und der Bestandsfixture fehlten die Übungstage für das unveränderte Practice-Pro-Zählverhalten. Korrigiert. Die äußere Shell lieferte wegen anschließender Logausgabe 0; dieser Lauf ist ausdrücklich kein Erfolg.
- `focused-2.log`: 96 Tests, 92 bestanden / 4 fehlgeschlagen, Exit 1. Neuer Gerätetest verwendete unzulässige Unterstriche in der Kennung; genaue Detailgliederung erwartete noch keinen eigenen Einschätzungsblock. Fixtures und konkrete Sollgliederung korrigiert.
- `focused-3.log`: 43 Tests, 41 bestanden / 2 fehlgeschlagen, Exit 1. Neue Überschriftentests setzten Sprachdaten direkt, obwohl die Testbau-Ereignisse die Einstellung bestimmen. Korrigiert über tatsächliche `setLang`-Aktion.
- `focused-4.log`: 28 Tests, 27 bestanden / 1 fehlgeschlagen, Exit 1. Import/Abgleich/Überschrift auf beiden Backends erfolgreich; Familienfassung erwartete an weiterer sichtbarer Stelle noch 0.152.9. Konkrete Versionsprüfung aktualisiert.
- `focused-build-version.log`: 2 betroffene Build-/Browserprüfungen bestanden, Exit 0; Familien- und Testfassung behalten alle bisherigen Prüfkriterien.
- `acceptance-en-pending-2.log`: 7 Tests, 6 bestanden / 1 fehlgeschlagen, Exit 1; einzig die drei noch nicht freigegebenen englischen Geschichtenfassungen verhinderten die Abnahme. Kein abgeschwächter Suchlauf.
- `preservation.json`: Baseline-/Kandidaten-Hashes der acht Schlüssel, Auslöse-/Zähl-/Stufenzeilen, practiceDays, der kompletten zwei Quellenlisten, Baumlogik sowie unveränderten Originalauftrags-/Leitbild-/Textleitliniendokumente.

Der Gegencheck fügt die verbotenen Formulierungen einschließlich Kleinschreibung gezielt in UI und ausgelieferte Code-Kommentare ein; alle werden erkannt. Alle acht alten Abzeichennamen werden im Anzeigenkontext geprüft. Originalbegriffe als synthetische Lehrkraft-Einschätzungen sowie die tatsächlichen Quellenliterale bleiben zulässig; eine andere Liste ist keine Ausnahme.

Produkt-Freeze: `93ed221d815c49a33f396966ffeb4e7ee3d5db6d`, 30.11.2026 12:59:32 UTC. Gezielter Abschlusslauf `focused-final-en.log`: 27/27 bestanden, Exit 0. Zum Zeitpunkt dieses Freezes wurden seine 23 geänderten Pfade bytegenau dokumentiert (`code-freeze-manifest.json`); spätere reine Testdeltas sind unten gesondert gebunden.

## Vollständige Läufe und notwendige Korrekturen

Auf jedem eingefrorenen Teststand lief genau ein vollständiger lokaler Lauf. Der erste endete mit tatsächlichen Fehlern; deshalb war nach deren Korrektur ein zweiter vollständiger Lauf erforderlich. Originalprotokolle wurden nicht überschrieben.

| Stand | tatsächlicher UTC-Zeitraum | Ergebnis | Beleg |
|---|---|---|---|
| Produkt-/Teststand `93ed221d815c49a33f396966ffeb4e7ee3d5db6d` | 12:59:49–13:12:08 am 30.11.2026 | **FAIL**, Exit 1; 1.288 Tests, 1.286 bestanden / 2 fehlgeschlagen; 0 übersprungen/abgebrochen; Runner 738.120,01 ms | `dev/full-npm-test.log`, `full-{start-utc,end-utc,exit}.txt` |
| Neuer Test-Freeze `0277228e378b68f74ec68f9cea49d0f5ecab9a6e` | 13:14:49–13:26:54 am 30.11.2026 | **PASS**, Exit 0; **1.288/1.288 bestanden**, 0 fehlgeschlagen/übersprungen/abgebrochen; Runner 725.121,98 ms | `dev/full-npm-test-rerun.log`, `rerun-{start-utc,end-utc,exit}.txt` |

Die zwei Fehler waren bestehende historische Gleichheitsprüfungen: `tests/module/ep05-ci-scope.test.mjs` erwartete noch die alten Baum-Regeltexte; `tests/module/neuland.test.mjs` erwartete noch die alte ATL-Frage. Der Korrekturcommit `0277228` ändert ausschließlich diese beiden Erwartungsgrundlagen (12 hinzugefügte, 2 entfernte Zeilen): genau zwei freigegebene Regel-Literale und genau ein freigegebenes Quiz-Tupel werden im historischen Soll ersetzt, mit Prüfung auf genau ein ursprüngliches Vorkommen. Vollständige Modulgleichheit sowie sämtliche generierten Fragen, IDs, Hilfe, Funktionen und numerischen Schwellen bleiben weiterhin geprüft.

Betroffene Tests einschließlich Paket-2-Abnahme: **24/24 bestanden**, Exit 0 (`focused-historical-fixes.log`). Zwei getrennte, ausdrücklich manipulierte Kontrollkopien lassen eine unzulässige Baumlogik bzw. eine unzulässige generierte Frage am jeweiligen exakten Vergleich scheitern: je Exit 1 (`negative-ep05-ci-scope.log`, `negative-neuland.log`). Die Produktdateien wurden dabei nicht verändert.

## Abschließende Testkorrektur und verbleibender CI-Schritt

Nach dem vollständigen PASS wurde eine zusätzliche echte Datumsabhängigkeit der neu angepassten Motto-Prüfung behoben. Das vorhandene dekorative `themeIcon` fügt an Halloween 🎃 und im Advent ein Symbol hinzu. Die alte neue Erwartung las den gesamten Motto-Text und hätte diese korrekte Dekoration als falsches Motto gewertet. Ein tatsächlicher App-Probelauf und ein Browser-Gegenlauf belegen diesen Fehler (`motto-seasonal-probe.log`, `motto-negative.log`).

**Finaler Teststand `95d8081bb3e7515faaec31ff707589d7777afa0c`:** Ausschließlich eine Zeile in `tests/neutral.test.mjs` unterscheidet sich von `0277228`. Der Textvergleich nimmt nur das bekannte Kind-Element `themeIcon` aus; alle anderen Texte zählen weiter. Geometrie und Neutralität des vollständigen Elements bleiben unverändert geprüft.

- Tatsächliche Datei `tests/neutral.test.mjs`: **7/7 bestanden**, Exit 0 (`focused-final-neutral.log`).
- Derselbe korrigierte Browsertest mit sichtbar synthetischem gewöhnlichem Tag (10.11.), Halloween (31.10.) und Advent (01.12.): **3/3 bestanden**, Exit 0 (`motto-final-positive.log`).
- Derselbe korrigierte Vergleich mit absichtlich falschem Motto in einer ausschließlich im Speicher veränderten Testantwort: beabsichtigter Fehler der exakten Textprüfung, Exit 1 (`motto-final-wrong-negative.log`).

Auf ausdrückliche Integrationsanweisung von Atlas wurde für diese einzelne, geprüfte Oracle-Zeile **kein dritter lokaler Voll-Lauf** gestartet. Der vollständige lokale PASS gehört ausschließlich zu `0277228`, nicht zum späteren Test- oder Dokumentationskopf. Die vollständige CI-Suite am endgültigen PR-Kopf ist noch ein offener Integrationsschritt von Atlas; ein CI-Erfolg wird hier nicht behauptet.

## Wiederholen und Korrelation

Befehle im Arbeitsverzeichnis `/workspace/work/bq-paket2-20261130` (vorgegebener Node-22-Pfad):

```sh
export PATH=/workspace/work/bq-content/ep03/dev/node22/node-v22.23.4-linux-x64/bin:$PATH
export CHROMIUM_PATH=/usr/bin/chromium
node --version
npm test
node --test tests/module/ep05-ci-scope.test.mjs tests/module/neuland.test.mjs tests/module/paket2.test.mjs
node --test tests/neutral.test.mjs
```

Die zusätzlichen Datum-/Negativkontrollkopien liegen mit ihren exakten Befehlsgrundlagen im genannten Belegordner; sie sind als synthetische Kontrollen gekennzeichnet. Sie werden nicht zu den 1.288 Tests der vollständigen Suite hinzugezählt.

`git diff --exit-code 93ed221d815c49a33f396966ffeb4e7ee3d5db6d 95d8081bb3e7515faaec31ff707589d7777afa0c -- index.html package.json src werkzeug docs/konzept/handbuch-notizen.md` liefert Exit 0. Somit sind alle Produkt-, Release- und Handbuchbytes seit dem unabhängig geprüften Produkt-Freeze identisch. Die Testkorrekturen sind separat gebunden. Der folgende Dokumentationscommit fügt ausschließlich diesen Bericht hinzu; die Bytekorrelation gegen `95d8081` wird im Handback mit tatsächlichem Kopf und Prüf-Exit belegt.

Der unabhängige Argus-Quellreview (`argus/REVIEW.md`, separate tatsächliche Instanz `/root/argus_paket2_20261130`) wurde gelesen: `RA_AGREED / PASS_WITH_NOTES` auf exakt `93ed221`; dort war allein der damals noch offene Voll-Lauf angemerkt. Seine 42 fokussierten Tests, 21 Account-Gegenproben und 32 statischen Prüfungen sind eigenständige Reviewbelege und keine lokalen Voll-Suite-Zählungen. Die zusätzliche enge Prüfung der Testdeltas sowie die vollständige finale PR-CI liegen bei Atlas.

Kein physischer iPad-/Safari-Test; Browserprüfungen verwenden Chromium, kleine Viewports und Touch-Konfiguration. Keine Änderung an Schulstufeneinstellung, älteren Instanzen, britischen Schreibweisen, Abzeichenlogik, Schlüsseln, gespeicherten Daten, Infrastruktur oder CI-Kommandos. Kein GitHub-Schreiben, Merge, Deployment oder öffentlicher Journalbeleg durch diese Entwicklungsvertretung. Alle eigenen Testprozesse sind beendet; keine Watcher wurden gestartet.

Nutzungs-/Kostendaten der Runtime sind in dieser Werkzeugsicht unbekannt.
