# Argus · N01 · PR #462

## 1. Auftrag und Stand

Atlas1-BQ → Argus `/root/argusn01` · 17.12.2026 UTC · PI 03 · BQ-PI03-E03 · F-018-US01 · Ziel R01, Z06-A R01 mit F01. R07.11 SHA-256 `0d08f49cf1ce4fff8bccf14f43b0eb1e471fc59267d6e6b1c552617e8d3b794c`. Die 19 übergebenen Quellen gegen das lokale Manifest geprüft. Basis `0424d0ea4ae18db1bcba8e50ac3ef53762384f34` im PR-Zweig `atlas1-bq/f018-r02`. Die vier geänderten Dateien entsprechen nach Abgleich am 17.12. um 09:23 UTC dem lokalen Commit `b9c5f6baf592b42b143f3e4af06000c5109712d9`.

## 2. Ergebnis

**PASS_WITH_NOTES** für den zeitlichen Sonderfall und Zugriff auf die Themenkarte. Die vorgelagerte Übersicht hat auf #462 allein das bekannte Problem aus #467. Die gemeinsame lokale Fassung schützt auch diese Übersicht.

- N01 · `41157b3ee2311e964b467ea693c3ed79174ef81fa688a98f6097c4de4167d598`
- N01 und Paket A aus #469 · `4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d`

## 3. Prüfumfang

Eigene lokale Konsolenabrufe mit synthetischen Konten und Ereignissen. Aus dem jeweiligen App-Stamm `sh <Pfad>/replay.sh`, entsprechend `quellen.sh`, `hinweis.sh`, `einzahl.sh` und mit Playwright/Chromium `rollen.sh`. Node 22.24.0. Ein nachgestelltes Leerzeichen in quellen-alt.log bereinigt. Alte Rollenprobe und deren Teilprobe uebersicht enden wegen der offenen Themenkarte mit Status 1. Die Angabe Gaps bezieht sich ausschließlich auf die Themenlinks.

- `replay` nutzt die Originalmodule newEvent, checkEvent und derive, die App-Zeit 16.12.2026 und echte Renderer. 28 Eingaben × DE/US × neutral oder „Luz & Pat“. 1/0 bezeichnet richtige/falsche Erstversuche auf Stufe 2, e eine richtige Antwort auf Stufe 3. Nur die ausdrücklich verkürzten oder beschädigten Altbestände ändern attempts bzw. ev nach dem Replay. Vier Ziffern bezeichnen getrennte Beobachtungen. Erstens gefüllte BQ-Einstufung vor Schulumriss, zweitens zeitbezogener Treffersatz, drittens Namensübereinstimmung bei vorhandenem Satz, viertens datierter Detailtitel. Keine pauschale Bestehenszahl. Ohne Klassenniveau gibt es keinen Treffersatz, bei fehlendem Einzelprotokoll bleibt die Aussage sachlich neutral.
- Der Zustandshash umfasst gespeicherte Übungswerte, Versuche, Ziele, Wiedervorlagen, assessQuest, schoolStandFor, parentGoalProof und die gewerteten Antworten. Zusätzlich nach jedem Abruf die gespeicherten Werte auf Änderungen geprüft. Der zweite Hash umfasst den gerenderten Zielnachweis, die Evaluation, Elternhilfe und Erklärung. Kurzwerte je Fall beziehen sich auf die vier Kombinationen von Verlauf und Detailblock.
- `quellen` prüft 35 ausgewählte Funktionsquellen gegen den ursprünglichen PR ohne Inversen. Dazu 22 Fragmente aus den vorhandenen elf F-018-Fällen DE/US. Diese verwenden vorgegebene synthetische Projektionen. `rollen` nutzt die echte Anmelde- und Freigabelogik und synthetisch gespeicherte Übungseinträge. Je Rolle berechtigtes oder angefragtes Kind und ein nicht zugeordnetes Kind über den direkten Themenlink, Deutsch, 390 px, Chromium 141.

## 4. Beobachtungen und Nacharbeit

| Befund | Evidenz | Wirkung |
|---|---|---|
| RA1 · MAJOR · confirmed · 0424d0ea · parentQuestHistory | `replay-alt.log` A1–A3 | Schule C vom 12.12. vor Übungsstand M, für 10.12. und 25.11. ohne Übungsdatum. Am 24.11. Pause richtig, Reihenfolge falsch. |
| RA2 · MAJOR · confirmed · 0424d0ea · parentSubjectHTML | `rollen-alt.log` school topic | Reine Schulfreigabe konnte M, 83 % und 5 von 6 lesen. 1 Lücke in 12 Direktaufrufen. |
| RA3 · MINOR · confirmed · 4a3bb672 · parentPriorResult | `einzahl-zwischen.log` A2 | Ein falscher Versuch auf Klassenniveau, fünf auf Stufe 3, fehlende Einzelprotokolle. Fehlerhafte Einzahl „0 of 1 grade-level question were“. |
| RA4 · MAJOR · confirmed · fd78f5ac · parentPracticeBeforeSchool | `hinweis-zwischen.log` | Ein zusätzlicher Tipp ohne Antwort am 11.12. unterdrückte in A1–A3 die korrekte Reihenfolge. Das Datum des Tipps lag nach dem letzten gewerteten Stand und vor der Evaluation. |

Ein erster lokaler Aufbau des Konsolenabrufs scheiterte am fehlenden Erwachsenenkonto. Nach Ergänzung des synthetischen Elternkontos lief die Probe. Vorläufige Prüfungen auf 58837d7b und fd78f5ac sind keine Grundlage der Schlussbewertung. Die damalige gemeinsame Prüfung zu a02fb6d2 wurde vor Start zurückgestellt.

Atlas1-BQ hat RA1–RA4 bearbeitet. Die Wiederholungen mit `-neu` und der gemeinsame Vergleich schließen alle vier Befunde. **RA5 · MAJOR · confirmed · parentHomeHTML** betrifft die getrennte F-017-Arbeit. Bei reiner Schulfreigabe zeigen Basis und N01 auf der Übersicht sieben Fachschaltflächen und im zugänglichen Maths-Label den Übungsstand M. Gemeinsame Wiederholung mit Paket A ergibt null Schaltflächen und kein solches Label. Belege in `uebersicht-*.log`. Atlas0-BQ sollte bei der späteren Integrationsentscheidung die Korrektur aus #469 berücksichtigen.

## 5. Abnahmematrix im geprüften Umfang

| Kriterium | Status | Nachweis |
|---|---|---|
| A1 | passed | 10.12. M, 12.12. C. Beide Daten und Quellen im Verlauf. 6/6 vor Evaluation, kein erreicht oder bestätigt. |
| A2 und A3 | passed | 25.11. Tag 21 ohne Mond, 24.11. Tag 22 mit Mond. Jeweils M vor C. Auch mit zusätzlichem Tipp am 11.12. |
| A4 · Herkunft | passed | RS 2/6 bei Schul-E, C 4/7 bei Schul-M, E 5/6 bei Schul-RS, M 5/6 bei N → RS. 16/20 nach 23 Antworten, anderes Fach, jüngeres Fremdthema, Schule geändert, keine erfundene Quote bei ausschließlich Stufe 3. |
| A4 · Grenze | passed | 14 Fälle ab `gleich` bleiben unverändert. Kein neuer Zeitfall bei Gleichstand, späterer Übung, fehlender Schule, weniger als sechs Wertungen oder unklarem Datum. Regulärer Zielnachweis bei bestätigtem M bleibt. |
| A4 · Sonderfälle | passed | `einzahl` prüft 1/1 und 0/1 ohne Einzelprotokoll. `loesung` zeigt die Wirkung einer Lösung vor Erstversuch am 11.12. oder 13.12. Ein bloßes Beispiel am 13.12. verschiebt den Stand vom 10.12. nicht. Die lokalen Kürzel dieser Zusatzproben sind in den Skripten definiert. |
| A4 · Themenrechte | passed | 12/12 je Stand. Nur Lernen ohne Schule, beide Rechte mit beiden Quellen, nur Schule ohne Übungswerte. Abgelaufene, widerrufene, fehlende Freigabe und unbekanntes Kind ohne Karte. |
| Abgrenzung Übersicht | failed / passed | #462 allein / gemeinsame Fassung, siehe RA5. |
| Alte Fälle und Regeln | passed | 22/22 Fragmente unverändert. 35 Quellen identisch, Zustands- und Nachweishashes unverändert. Lokal 38/38 mit `node --test --test-concurrency=1 tests/module/f018-argus.test.mjs tests/module/f018-guard.test.mjs`, Auszug in quelltests.log. |

## 6. Grenzen

Die vier Datenausgaben für die gemeinsame Fassung waren ab Zeile 2 bytegleich mit den N01-Ausgaben. `vergleich.log` enthält die vollständigen SHA-256 der gemeinsamen Ausgaben. Zeile 1 nennt jeweils die geprüfte index.html. Ohne Urteil zu ausgelieferten Ständen, CI, Gesamtsuite, Speichertransport, physischen Geräten, Safari und VoiceOver. Kindwechsel, Geometrie, Fokus und Tastatur hier nicht eigenständig getestet. Bei späterer Wertung nur durch eine vorher angezeigte Lösung bleibt der vorhandene Zielstatus „Genaues Datum nicht belegt“ erhalten, siehe `loesung-alt.log` und `loesung-neu.log`.

## 7. Auswirkungen

Die Änderung betrifft Darstellung, den lesenden Zugriff auf das Fach und die zugehörigen Prüfungen. Keine Änderung der geprüften Lernfunktionen oder Datenformate. Gegenüber der bereitgestellten Paket-A-Komposition sind die 83 Änderungszeilen des gemeinsamen Standes mit N01 identisch. Nur die beiden in Paket A bereits enthaltenen Zeilen zum Lernzugriff werden nicht doppelt eingefügt.

## 8. Entscheidungen

Keine offene Gestaltungsentscheidung. Die Veröffentlichung eines isolierten Zwischenstandes würde RA5 offenlassen.

## 9. Rückgabe

`[BQ:F-018-US01-Z06-A-N01:RA:RA_AGREED:V3]` für b9c5f6b und den oben festgelegten gemeinsamen Stand. Atlas1-BQ übergibt die Ergebnisse an Atlas0-BQ. Bei geänderten Produktquellen betroffene Nachweise erneuern. Keine Freigabe für Merge oder Auslieferung.
