# D-06 · G01 · Projektregression · FAIL

18.12.2026 · BQ:456:D-06:G01 · PI 07 · BQ-PI07-E01 · Atlas-4-Test-BQ → Atlas0-BQ

[Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850697143) · [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850543232) · [Profile](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850612016) · [A01](https://github.com/pahlborn/bis-school-app_src/pull/493#issuecomment-7850044866) · [R02](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850049067)

Ziel unverändert. Eltern sollen ohne Verlust ihrer Eingaben verstehen, warum eine Ansicht fehlt, und selbst den nächsten erlaubten Schritt wählen. Der Stand verletzt dieses Ziel. Keine Integration empfohlen. G02 und A02 sind noch nicht ausgeführt.

## Prüfstand und Quellen

[Produktentwurf #493](https://github.com/pahlborn/bis-school-app_src/pull/493) und [reiner Prüfentwurf #494](https://github.com/pahlborn/bis-school-app_src/pull/494) tragen f472468c36d8c74da803605ded60cfc5d11d6b3c auf #492. Alle neun Jobprotokolle bestätigen diesen Kopf. Bestehende Läufe ausgewertet, kein Wiederholungslauf. Für Gruppe 1 nach zweimaligem Übertragungsabbruch das GitHub-Rohprotokoll des Jobs gelesen. Die Zwischenstände in den Rollenberichten bleiben erhalten, die Nachträge schließen die Zahlenlücke.

[ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) inhaltsgleich mit main. [AGENTS.md](https://github.com/pahlborn/bis-school-app_src/blob/ac53798775a3da81b6dde56215d41faeab4404a0/AGENTS.md) und [R05](https://github.com/pahlborn/bis-school-app_src/blob/ac53798775a3da81b6dde56215d41faeab4404a0/docs/kompetenzen/REGISTER.md) gemäß Auftrag, da auf dem Prüfzweig nicht vorhanden. [Auftragsvorlage](https://github.com/pahlborn/bis-school-app_src/blob/a53a87970b83823be88b6f9bf255c033a8c36d72/docs/konzept/atlas-rollen-auftragsvorlage-R01.md), [Prüfregeln](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840277761), [Gesamtstyleguide R07.30](https://github.com/pahlborn/bis-school-app_src/blob/bab4dd58e0b95371cc9b6c62252e0dc566e3abb7/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.30.html) mit [D06-Patch](https://github.com/pahlborn/bis-school-app_src/blob/f472468c36d8c74da803605ded60cfc5d11d6b3c/docs/pruefung/456/D06/R07.30-D06.diff), [Textleitlinie](https://github.com/pahlborn/bis-school-app_src/blob/f472468c36d8c74da803605ded60cfc5d11d6b3c/docs/konzept/textleitlinie.md). Ein Patch belegt keine Integration. Für R02 Version und Inhalt neu abgleichen.

## G01 · Erstlauf

| Gruppe | Tests | Bestanden | Fehlgeschlagen | Erster Fehlschlag |
|---|---:|---:|---:|---|
| [1](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053303) | 294 | 287 | 7 | 41 · tests/eltern-styleguide-teil1.test.mjs:177:1 |
| [2](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053201) | 268 | 260 | 8 | 78 · tests/elternbereich-f1.test.mjs:67:1 |
| [3](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053408) | 410 | 404 | 6 | 21 · tests/eltern-styleguide-teil3.test.mjs:76:1 |
| [4](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053214) | 286 | 284 | 2 | 71 · tests/module/d-u01.test.mjs:14:1 |
| [5](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053334) | 285 | 278 | 7 | 41 · tests/evaluation-eltern-browser.test.mjs:941:1 |
| [6](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) | 320 | 311 | 9 | 1 · tests/advent.test.mjs:62:1 |
| Gesamt | 1863 | 1824 | 39 | Je 0 skipped, cancelled, todo |

[Maschinenlesbarer Auszug](g01.json) mit allen Fundstellen, Gründen als gekürzten Logauszügen und Rohlogzeilen. [Testbefehl](https://github.com/pahlborn/bis-school-app_src/blob/f472468c36d8c74da803605ded60cfc5d11d6b3c/package.json) unter Node 22.23.5, Ubuntu 24.04, Chromium Headless Shell 141.0.7390.37. TEST_SHARD 1/6 bis 6/6, Parallelität 3 statt 7. Ungefilterter Aufteilungscode in den Logs, für 2–6 zusätzlich kompletter Befehlsrest mit package.json verglichen. Kein Nachweis einer ausgeschlossenen Gruppe. Die TAP-Summe enthält Untertests, Gruppe 3 zählt 410 Tests bei 390 Hauptpositionen. Übersprungene nachgelagerte Cache-Schritte sind keine Testfälle. Die Summe gilt für die Projektsuite, separate D06-Browserläufe sind darin nicht mitgezählt. Node-20-Abkündigungswarnungen der Actions getrennt von den fehlgeschlagenen Assertions.

- [Build](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371052522) erfolgreich, interne Version V 0.166.12 Beta f472468, 7.468.384 Bytes Klartext. [Archiv](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/artifacts/17256191720) trägt abweichend big-quest-test-0.152.2, fünf Dateien, ZIP SHA-256 3f7b068861e0e3219a7722597a3b9316ebb357b2870fa2892b810600d2225ccd laut Upload. Für die Zuordnung Checkout und interne Version verwenden. Keine Auslieferung.
- [Bildläufe](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388563) erfolgreich. T3 504 Paare und 132 zusätzliche App-Bilder, vier sensible Zustände ausgenommen. C20 48 Paare, 72 Aufnahmen. Umfang, Skripte und Auslassungen in [Nova](Nova.md). Keine eigene Bildabnahme, kein 320-px-Nachweis.
- D06-Modultests 82 und 83 in Gruppe 5 grün. Die [Entwicklerproben](https://github.com/pahlborn/bis-school-app_src/blob/f472468c36d8c74da803605ded60cfc5d11d6b3c/docs/pruefung/456/D06/README.md) mit 132 isolierten Browserprüfungen und 24 Styleguide-Wegen haben einen anderen Umfang. Keine Hochrechnung auf A02.

## Fehlerbewertung und Prüffolge

39 fehlgeschlagene Prüfungen sind keine 39 erwiesenen Produktursachen. Atlas1-BQ muss in R02 jeden Befund zuordnen und den Erstfehler erhalten. Historische Quellvergleiche und Hash-Grenzen einschließlich D-U01, Export/Löschen und STEP2 nur mit belegtem erlaubtem Delta und wirksamen Negativproben fortschreiben. Keine pauschale Aktualisierung von Sollwerten.

- Gruppe 2 Nr. 78 verbietet BQ-2001, Gruppe 6 Nr. 206 erwartet sieben statt 13 Katalogeinträge. Gegen die neue sichtbare ID-Regel prüfen und die sieben bisherigen Bedeutungen sowie die sechs neuen Direktziele einzeln sichern.
- Gruppe 5 Nr. 41 und 50, EV4/EV6. Verbliebene Eingaben beim Wechsel. Abbruch, bestätigter Wechsel und Rechteentzug separat belegen, auch bei verspäteter nativer Antwort. Keine pauschale Gleichsetzung mit A01-01.
- Gruppe 6 Nr. 24 weicht bei deutschen Mathematikhilfen ab. Ursprungsstand und Freigabe mit dem Fachpaket vergleichen, keine Zuordnung allein aufgrund zeitlicher Nähe.

## Unabhängige Beiträge und A02-Matrix

Koordination Atlas-4-Test-BQ, vorher #488/P02 und #483-Planung, keine D06-Erstellung. Vier frische, voneinander getrennte Instanzen, alle ohne Vorbefassung an Entwicklung oder A01. Basisrollen, Revisionen, Anwendung, Fall-IDs und Eingabewege in den Einzelberichten. Keine neue App-Ausführung. Bei späterer Durchführung pro Fall getrennt Z für Wirkung und S für Gestaltung an gleichem Stand, Rechte- und Zeitbezug, DE/US, Gerät, Eingabe, Ansicht, Gegenprobe, Rückweg und Erstfehler erfassen. Alle fünf A01-Kriterien bleiben gesperrt.

| Befund | Beleg und Gegenprobe | Empfehlung |
|---|---|---|
| A01-01 P1 | [Sentinel QP01](Sentinel.md) · Hilfe nach Wiederfreigabe, Abbruch, Eingabe, Fokus und Erfolgsmeldung | Ablehnen |
| A01-02 P1 | [Argus QP04](Argus.md) · beide Zielvarianten, kein stiller Profilwechsel | Ablehnen |
| A01-03 P2 | [Argus QP04](Argus.md) · Verwaltungsfelder gegen echte Lerndaten bei gleichem Recht | Ablehnen |
| A01-04 P2 | [Nova QP02](Nova.md) · vollständiger Fokus bei 320 × 650 gegen 960 × 650 | Ablehnen |
| A01-05 P3 | [LEXA QP03](Lexa.md) · Hilfe → Zurück → Erneut prüfen in beiden Sprachen | Ablehnen |

G02 erst auf dem neuen unveränderlichen R02-Stand mit Rückgabe, Quellen, Vorher/Nachher-Nachweisen und Prüfmatrix. Alle Gruppen, Build, T3/C20 ohne Einschränkung sowie unabhängige A02. Reale Geräte, Safari, VoiceOver, echte Kontozuordnung und geräteübergreifender Abgleich sind bislang offen. Keine Selbstfreigabe. #483, N01 und V01 bleiben getrennt.

## Alle Fehlpositionen

### verify (1)

- [Log 842](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053303) · `tests/eltern-styleguide-teil1.test.mjs:177:1` · 41 - Teil1 exact inverse restores every baseline byte and rejects parent, child and neighboring mutations
- [Log 21942](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053303) · `tests/eltern-styleguide-teil1.test.mjs:220:1` · 47 - 11 December addendum: exact scoped inverse restores a072 and rejects text, deletion-neighbor and protected mutations
- [Log 43359](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053303) · `tests/module/bq-sync-001-guard.test.mjs:8:1` · 93 - SYNC-001 · exact technical changes, preserving every historical source guard
- [Log 43379](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053303) · `tests/module/eltern-styleguide-teil1-guard.test.mjs:6:1` · 94 - Teil1 exact parent presentation inverse restores7d4; question, F012, storage/security and neighbor mutations still fail
- [Log 64849](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053303) · `tests/module/i01-guard.test.mjs:16:1` · 161 - I01 · beide Quellprüfungen erkennen nur die gemeinsame Fassung nach F-019
- [Log 64887](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053303) · `tests/module/i01-guard.test.mjs:86:1` · 164 - K01 · \#478 plus exactly the two approved \#479 regions, in both directions
- [Log 64976](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053303) · `tests/module/nacharbeit-433-guard.test.mjs:8:1` · 175 - \#433 · exact correction changes, preserving every historical source guard

### verify (2)

- [Log 1040](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053201) · `tests/elternbereich-f1.test.mjs:67:1` · 78 - T5/T7/T12 help per role: short, links into ⚙ that exist and open, no struck-out sentences
- [Log 1823](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053201) · `tests/lieferung6-hinweisfarben.test.mjs:10:1` · 113 - L6 Hinweisfarben exact approved source/CSS inverses reject paint and behavior counterexamples
- [Log 1970](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053201) · `tests/module/eltern-styleguide-teil2-guard.test.mjs:11:1` · 134 - Teil2 exact additive presentation inverse retains every original pin and rejects every changed hunk and security neighbor
- [Log 23220](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053201) · `tests/module/f017-guard.test.mjs:7:1` · 155 - \#467 F-017 · protect the entire source, including neighbours and individual functions
- [Log 23250](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053201) · `tests/module/glance-guard.test.mjs:8:1` · 157 - \#446 · exact overview changes, preserving every historical source guard
- [Log 23330](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053201) · `tests/module/lieferung6-e1.test.mjs:33:1` · 168 - E1 exact inverse rejects role/count/completion counterfaults; admission and validation sources stay byte-identical
- [Log 23560](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053201) · `tests/module/stand7-guard.test.mjs:8:1` · 203 - \#440 · exact Stand 7 changes, preserving every historical source guard
- [Log 23665](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053201) · `tests/paket-s-teil3-schritt1.test.mjs:77:1` · 218 - HISTORICAL 0.164 to merged 0.165: retained words/numbers/fields outside fully checked STEP2 components; original paint counterproof remains

### verify (3)

- [Log 695](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053408) · `tests/eltern-styleguide-teil3.test.mjs:76:1` · 21 - Teil3 exact additive inverse restores baseline and rejects old combined structure, changed permission sinks and protected neighbors
- [Log 22038](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053408) · `tests/lieferung6-nachtrag.test.mjs:9:1` · 50 - L6 addendum exact approved inverses and no-container transforms retain fault sensitivity
- [Log 22312](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053408) · `tests/module/bq-sync-002-guard.test.mjs:8:1` · 72 - SYNC-002 · exact presentation changes, preserving every historical source guard
- [Log 23869](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053408) · `tests/paket-s-teil3-schritt2.test.mjs:97:1` · 329 - STEP2 restored full selected-child name and original version explanation retain canonical roles, content and fault sensitivity
- [Log 23904](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053408) · `tests/paket-s-teil3-schritt2.test.mjs:146:1` · 333 - STEP2 Settings root keeps the exact child scope with a child and no invented child after completed last-child deletion
- [Log 24268](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053408) · `tests/ui-korrektur-erhalt.test.mjs:16:1` · 390 - HISTORICAL through Stand 6 · UI 0.165 to 0.165.1: retained rendered facts, actions and logical fields with only ID-scoped approved projections

### verify (4)

- [Log 1021](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053214) · `tests/module/d-u01.test.mjs:14:1` · 71 - \#456 · D-U01 exact N01 inverse, including negative controls
- [Log 1170](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053214) · `tests/module/f018-guard.test.mjs:7:1` · 81 - \#440 F-018 · protect the entire source, including neighbours and individual functions

### verify (5)

- [Log 821](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053334) · `tests/evaluation-eltern-browser.test.mjs:941:1` · 41 - EV4 child guard: changing the actual child selection invalidates capture and a pending native reply
- [Log 973](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053334) · `tests/evaluation-eltern-browser.test.mjs:1309:1` · 50 - EV6 child switch: notice and remap preview of the first child do not carry over to the second child
- [Log 1261](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053334) · `tests/module/anzeigenamen-guard.test.mjs:8:1` · 81 - Display-name source delta is exact; every changed hunk and every security neighbor remains guarded
- [Log 1436](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053334) · `tests/module/f011.test.mjs:43:1` · 103 - F011 exact inverse restores every original source byte and rejects deadline, write-authority and body-timeout counterfaults
- [Log 1900](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053334) · `tests/module/settings-guard.test.mjs:10:1` · 177 - \#451 · exact settings and help changes, preserving every historical source guard
- [Log 1920](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053334) · `tests/module/settings-guard.test.mjs:36:1` · 178 - \#451 + \#453 · removing the menu preserves the confirmed forecast until the overview is reversed
- [Log 2104](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053334) · `tests/module/ui-010.test.mjs:11:1` · 206 - \#456 · only the seven disclosure selectors and the teacher icon differ from \#454 on main

### verify (6)

- [Log 571](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) · `tests/advent.test.mjs:62:1` · 1 - original question objects and approved artwork retain their exact provenance
- [Log 599](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) · `tests/advent.test.mjs:78:1` · 2 - STEP1/STEP2 complete style baseline rejects neighbor/title/link/canonical changes and keeps Advent provenance
- [Log 715](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) · `tests/eltern-styleguide-c20.test.mjs:13:1` · 16 - C20 exact source and guide bounds preserve prior guards and reject legacy fallback and unauthorized guide neighbors
- [Log 21957](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) · `tests/elternbereich-e2.test.mjs:64:1` · 24 - E2a maths: shortened "How to help" in the parts of 5.11, German and English
- [Log 22837](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) · `tests/module/n01.test.mjs:13:1` · 166 - \#477 N01 · only the pinned presentation bytes and functions project to K01
- [Log 22875](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) · `tests/module/profilkonflikt-436-guard.test.mjs:8:1` · 169 - \#436 · exact profile conflict changes, preserving every historical source guard
- [Log 23088](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) · `tests/module/u01-guard.test.mjs:10:1` · 200 - \#477 · only exact U01 sources and methods project to the reviewed I01 input
- [Log 23114](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) · `tests/module/ui-011-guard.test.mjs:7:1` · 201 - \#457 · protect the entire source, including neighbours and individual functions
- [Log 23162](https://github.com/pahlborn/bis-school-app_src/actions/runs/50363388585/job/155371053480) · `tests/paket3-schritt1.test.mjs:35:1` · 206 - parent overview, fixed quest order, unlock/undo, focus transition and available concept destinations
