# BQ:477:F-022:U02 · Nachprüfung R03 · 18.12.2026

Atlas-4-WorkerBQ an Atlas0-BQ zur unabhängigen Gesamtabnahme. [Vorgänger R02](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7840758640) · [F01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7840753262) · [Teilabnahme und R03](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7847452817) · [Profilergänzung](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7850611593) · [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7850709893).

Ausgangsstand und Rücksetzpunkt von [#482](https://github.com/pahlborn/bis-school-app_src/pull/482) sind 671165a07a1c39c8d8b4f53a6c4981f429536c68. SHA-256 index.html 4b15be1f2cb733eecec9fad40375e1f72ff261547c576be2fd505df0249de9c0. Test vor R03 93df9ea9cf3b1eabd6b5902aa137b3093c89eebbb38a3bfbb86d85e79d7e1e84. Zur Rücknahme nur den R03-Test auf diese Fassung zurückführen. Die App bleibt bytegleich. Keine Arbeit an D-U01, #486, Lernregeln oder Produkttexten. Keine Integration, Bereitstellung oder eigene Abnahme.

## Register und Zielbindung

PI 03 › BQ-PI03-E03 › 03.03 › 03-B Fach und Lernverlauf. Ziel unverändert nach [R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839489211) und D03. Die Eltern sollen erkennen, welche Einträge den Übungsstand und die Bestätigung im jeweiligen Thema belegen. [Gesamtstyleguide 8 R07.30](https://github.com/pahlborn/bis-school-app_src/blob/bab4dd58e0b95371cc9b6c62252e0dc566e3abb7/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.30.html) · Themenkarte, Lernverlauf und bestehender Rückweg über F-018-US03 aus #474. D03 bleibt in den von Atlas0-BQ angenommenen Fällen bestehen. Keine neue Gestaltung oder Änderung des Styleguides.

| Fall | Zuordnung | Soll und Gegenprobe | Nachweis |
|---|---|---|---|
| R03-1 · Z01/S01 | F-022-US02 T05/T08 | Schließen, Rückfokus und Zurück ohne zweites Blatt. Schnellfolge, Wiederholung und vorgezogenen Fokus trennen | Sentinel und Argus unten |
| R03-2 · Z02/S02 | US02 T05, U01 Z01–09 | Vor Enter Fokus auf Zurück. Danach Übersicht und gleiche Blätter. Fehler bei fehlendem Dialogschluss, falschem Fokus oder veränderter Blattidentität erkennen | Codex, vier Negativproben |
| R03-3 · Z03/S03 | US01 T01/T02, US02 T05 | Elternanzeige am tatsächlichen Zähler prüfen. Kein Übungsnachweis aus einem leeren Verlauf. Echte Ereignisfolge gegen künstliche Leerhistorie und gültige Einträge abgrenzen | LEXA und Argus unten |

[ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) mit aktueller Fassung abgeglichen. [Auftragsvorlage R01](https://github.com/pahlborn/bis-school-app_src/blob/a53a87970b83823be88b6f9bf255c033a8c36d72/docs/konzept/atlas-rollen-auftragsvorlage-R01.md), [fünf Prüfregeln](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840277761), [Register R05](https://github.com/pahlborn/bis-school-app_src/blob/ac53798775a3da81b6dde56215d41faeab4404a0/docs/kompetenzen/REGISTER.md) einschließlich AGENTS.md, Textleitlinie und BQ-Testprofile R01 am selben Stand. R05 ersetzt den Verweis auf R03. Alle aufgeführten Skills waren über skills.read verfügbar. Vier neue Instanzen im Codex-Agentarium, keine frühere Beteiligung dieser Instanzen an R02. Keine externen Forge- oder Claude-Läufe. Archiv gemäß Peters Wahl.

| Instanz | Tatsächlich geladen und eingesetzt | Auftrag und Grenze |
|---|---|---|
| Atlas-4-WorkerBQ | operate-as-atlas, Governance 1.4, Fortführungsregel 14.11.2026, orchestrate-agent-work mit Evidenzregel 16.10. und Lieferpraxis 21.10., bq-codex R01 mit Rollenreferenz | R02 vorbefasst. Quellen, Beauftragung, CI-Erstlauf, Originalfolge, Testdiff, Archiv und Rückgabe. Keine unabhängige Abnahme |
| codex_r03 | Codex mit bq-codex R01 und Rollenreferenz | Testautor und Eigenprüfungen |
| sentinel_r03 | qa-agent-sentinel mit QA-Vertrag, bq-sentinel R01, QP01 R01 | Unabhängige Browserwege, Dialogschluss, Fokus und Enter |
| argus_r03 | review-agent-argus mit Prüfvertrag, bq-argus R01, QP04 R01 | Blattidentität, ursprüngliche Daten und Neuberechnung |
| lexa_r03 | edit-with-lexa, bq-lexa R02, QP03 R01, bq-lexa-parents R01, S01/S02 R01, S11 R02 | Unabhängige Elternleseprobe, sichtbarer und zugänglicher Text DE/US, keine Familienrückmeldung |

## Erstfehler und Aussagegrenze

[Erstlauf 155137540035](https://github.com/pahlborn/bis-school-app_src/actions/runs/50295929310/job/155137540035) · [Auszug](atlas/first-ci.log) · [damaliger Nachlauf](https://github.com/pahlborn/bis-school-app_src/actions/runs/50295929310/job/155142309065). Der 1280-px-Fall dauerte 32.328 ms, davon 30.000 ms für die ausbleibende Sichtbarkeit des Mathefachs nach der Zurück-Aktion. Die alte Zeile 141 lief in beiden Sprachen bei n=0, 1, 2 und 3. Nur n=3 öffnete ein Blatt. Die Protokolle enthalten keine Sprache, keinen Schleifenindex, keine Route, Blattzahl oder Tastenzielspur. Die Laufzeit belegt keinen bestimmten Durchlauf.

Die alte Testfolge wartete nach dem Schließen weder das native close-Ereignis noch die Fokusrückgabe ab. Der Handler in index.html 7877–7880 fokussiert den Blattknopf nach dessen Neurendern. Eine bereits vorher gesetzte Fokussierung kann dadurch verloren gehen. Auch Playwright 1.56.1 trennt in ElementHandle._press das Fokussieren vom Senden der Taste. Das erklärt eine mögliche zeitliche Überschneidung. Ob gerade diese im CI-Erstlauf eintrat, bleibt offen. Der frühere rote Lauf wird durch keinen Folgelauf ersetzt.

## Ergebnis der drei Fälle

**R03-1** · [Sentinel](sentinel/QA.md), [Ereignisprotokoll](sentinel/first.json), [Wiederholung](sentinel/held.json), [Argus](argus/RA.md). 14 von 14 Situationen bei 1280 × 900 in DE/US geprüft. Die sechs Rückwege mit normaler, schneller und Escape-Bedienung gelangen. Der Fokus erreichte Zurück mit sechs Umschalt+Tab-Schritten. Der unveränderte Datensatz und dieselbe Blatt-ID blieben erhalten. Sechs Gegenproben mit vorgezogenem Fokus oder einer zweiten eigenen Betätigung von Enter trafen den Blattknopf. Das sind keine Belege für eine doppelte Speicherung durch einen einzelnen Klick.

**[R03-P01](sentinel/R03-P01.md) · [separat an Atlas0-BQ](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7850830163)** · Zwei Produktfehlerfälle, DE und US. Nach nativem close wird die gehaltene Schließtaste vor dem Loslassen auf dem wieder fokussierten Blattknopf wiederholt. Dadurch entsteht ein weiteres Blatt mit anderer ID. In den Rohdaten steht passed für die gelungene Reproduktion, das Produkturteil in [verdicts.json](sentinel/verdicts.json) lautet in beiden Fällen failed. Chromium-Eingaben mit künstlich ausgelöster Tastenwiederholung. Keine Messung einer physischen Tastatur.

Zusätzlich hat Atlas die ursprüngliche Folge focus und locator.press für n=3 mit passiver Ereignisspur wiederholt. Der erste Belastungsversuch [atlas1](atlas/atlas1.log) endete nach acht intakten Rückwegen bei der neunten Anlage an der unzutreffenden Prüferwartung 9 statt 8 gespeicherte Blätter. index.html 4477 begrenzt den Bestand mit slice(-8). Diese Messgrenze betrifft den zusätzlich verlängerten Lauf. Drei frische, kürzere Läufe mit jeweils drei Wiederholungen pro Sprache ([2](atlas/atlas2.log), [3](atlas/atlas3.log), [4](atlas/atlas4.log)) ergaben 18/18 Rückwege mit Enter auf pBack, gleichen IDs und unveränderten zwölf Feldern. Kein erneuter Timeout in diesen Versuchen. Das ist keine Entkräftung des historischen Fehlers.

**R03-2** · [Codex](codex/codex.md) · [lokales Protokoll](codex/codex.full.log). Einziger Testeingriff in tests/module/ueh-browser.test.mjs. Bei n=3 wird vor dem Schließen ein einmaliger Beobachter gesetzt. Erst nach echtem close, geschlossenem Dialog und Fokus auf dem neuen Auslöser wird Zurück angesteuert. Alle vier Schleifendurchläufe je Sprache und Breite protokollieren Route ohne Konto-ID, Dialog, Fokus, Enter-Ziel, Blattzähler, Anzahl und ID-Folge. Der Test sendet Enter über die Tastatur ohne erneute Fokussierung. Begrenzte Zustandsprüfung mit Fehlerdiagnose und Weitergabe des ursprünglichen Fehlers. 4/4 lokale Tests und 16/16 Rückwege bestanden. Alle vier absichtlich erzeugten Fehler erkannt. Sentinel prüfte den Diff unabhängig. Die reale Tabfolge wurde separat geprüft.

**R03-3** · [Elternleseprobe](lexa/lexa-bericht.md) · [Datennachweis](argus/RA.md) · [DE](lexa/lexa-quick-priorde.png) · [US](lexa/lexa-quick-prioren.png). Soll ist ein nachvollziehbarer Schritt auf Basis tatsächlicher Einträge. Im Ereignismodell des Testbaus ist die Anzeige über regulär erzeugte Blattresultate erreichbar. Bei zwei widersprüchlichen Ergebnissen derselben Aufgabe entfernt die Neuberechnung den ersten Eintrag. Der Ortskalendertag des später eingegangenen Ergebnisses kann vor dem Evaluationstag liegen. Das Ergebnis zählt dann nicht für diesen Verlauf. Der vorhandene leere Verlauf genügt in der Detailkarte für ein Häkchen, während die Kurzleiste einen Eintrag verlangt. Der [Nullfall](lexa/lexa-quick-zerode.png) ohne Verlauf bleibt unauffällig. Die 18 Sprachfälle von LEXA enthalten zwei regulär abgeleitete Abweichungen sowie zwei gezielt eingesetzte leere Kontrollspuren. Sechs lokale Kontrollen der LIVE-Bauart bei Argus zeigten kein 0/0. Keine Aussage über die Häufigkeit im Betrieb.

Empfehlung zur Entscheidung durch Atlas0-BQ ist, bei leerer Spur ohne weiteren Nachweis den bestehenden Nullfall zu verwenden und das Verhalten bei einer Tastenwiederholung getrennt abzusichern. Keine neue Lernregel, kein neuer Text. Die Frage nach der Ursache des ursprünglichen CI-Fehlers bleibt bei Atlas-4-WorkerBQ zur Nachverfolgung. Im Wiederholungsfall sind die neuen Diagnosefelder maßgeblich.

## Nachvollziehen

Von der Wurzel des R03-Zweigs mit Node 22.24.0, Playwright 1.56.1, Chromium 141 und Python 3. Synthetische Kennungen sind nur innerhalb des jeweiligen Falls vergleichbar. Die Testdaten des aktuellen Kindes, die Reihenfolge der Blatt-IDs und die Bewertungstage sind in den einzelnen Nachweisen festgehalten. Für getrennte Erstläufe die Hilfsskripte außerhalb des Worktrees neben einem Checkout namens base bei 671165a ausführen. Die Ordner argus und sentinel bleiben dabei erhalten. Die LEXA-Dateien direkt neben base kopieren. Node-Abhängigkeiten müssen im jeweiligen Suchpfad liegen.

```sh
node --test tests/module/ueh-browser.test.mjs
cd docs/pruefung/477/F022/R03
sha256sum -c SHA256SUMS
(cd sentinel && python3 verify.py)
python3 argus/identity.py sentinel/first.json sentinel/held.json
(cd codex && python3 codex.verify.py)
```

Der [Sentinel-Bericht](sentinel/QA.md) beschreibt die interaktive Folge. Für die Atlas-Probe aus base die Ausgabe von trace.py an Node mit --input-type=module im Verzeichnis tests/module weiterreichen. trace-first.py enthält die zu lange Erstserie. Das Mutationsskript erzeugt ausschließlich lokale Testkopien und erwartet den R03-Checkout relativ zum temporären Arbeitsverzeichnis unter ../f22/app. Frühere Protokolle enthalten synthetische Daten und teilweise die lokalen Testpfade. Die fünf Regeln aus #456 gelten auch für diese Nachweise. Blattnavigation ohne laufenden Geräteabgleich, lokale Ereignisverarbeitung mit Vorzustand, getrennten Resultaten und vollständigem Replay bzw. Snapshotfortsetzung. Die Transportphasen vor, während und nach Bestätigung sowie Zurückweisung prüft die CI separat. Keine echte Gerätesynchronisation, Safari-, VoiceOver- oder Familienprüfung. Die CI- und Rückgaberevision wird nach dem Commit in #477 festgehalten.
