# I01 · unabhängige Prüfung durch Argus

## 1. Auftrag und Stand

Atlas1-BQ → `/root/argusn01` · 17.12.2026 UTC · [#467 I01](https://github.com/pahlborn/bis-school-app_src/issues/467#issuecomment-7804242745) und [#440](https://github.com/pahlborn/bis-school-app_src/issues/440#issuecomment-7804248354). PI 03 · F-017 Paket A US01 R02 / US02 R01 und F-018 US01 R02 mit N01 Z06-A. Unveränderte Ziele R01 und F01. ATLAS-EL R03 auf 6b321cdf, vier Einstiegsregeln und Belegregel §3 erhalten, A02 auf 37597d01 und beide Auftragsfassungen gelesen. Lokaler Abgleich der übergebenen Quellen 27/27.

Erster Lauf im Zweig `atlas1-bq/i01-f017-f018` an `fa5f8f27f87241895167e1f6fc5e2426779c1b32` mit Eltern #469 `07d78aa2` und #462 `ec79f318`. main `793b95c5`. Die SHA-256-Prüfsumme von index.html entspricht Referenz J `4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d`.

Die erste Serie der sechs von Argus ausgeführten Testdateien auf fa5f8f27 ist in `erstpruefung.log` dokumentiert. 12/13 bestanden. Die Datei `teststand.sha256` fixiert diese Ausgangsstände.

Die Nachprüfung gilt für `6866027d6dc9a67aae8f28e65b76a01ef5720c14`. Die einzige geänderte Datei ist `tests/styleguide-v4.test.mjs`, siehe `neustand.sha256`. Referenz J ist unverändert. Zweite Prüfungen von RA5, Konflikten und Quellschutz sind mit `-neu` bezeichnet.

## 2. Ergebnis

**PASS** für RA5, Konfliktauflösung und Quellschutz am Nachprüfstand 6866027d. Alle zugeordneten Beobachtungen sind dort geklärt. Das Urteil ist auf die geprüften Wege und Dateien begrenzt.

## 3. Prüfablauf

Node 22.24.0, Chromium 141.0.7390.37, ausschließlich synthetische Konten und Einträge. `sh <Pfad>/ra5.sh` aus beiden App-Wurzeln mit identischem Skript, echten Anmeldungen und Freigabeauswertung. Bei Alpha sind sechs richtige Antworten und M hinterlegt. Die Lehrkraft hat nur Schulfreigabe. Bei Beta sind es vier von sechs und C, die Lehrkraft hat nur Lernfreigabe. Beide enthalten eine Schulevaluation. Die Lehrkraft öffnet Übersicht und direkten Themenlink, wechselt über die Kinderliste zu Beta und zurück zu Alpha. Der Browser prüft DOM, zugängliche Namen per Playwright und den tatsächlich angezeigten Wert. Anschließend wird für Beta eine widerrufene Freigabe im lokalen synthetischen Bestand eingesetzt. Für Alpha wechselt die Browseruhr vom 16. auf den 19.12., nach dem Gültigkeitsende 18.12. Jeweils erneuter Aufruf beider Wege. DE 390 und US 1280 px.

Mit vollständiger Git-Historie aus der I01-Wurzel `sh <Pfad>/vergleich.sh` sowie `sh <Pfad>/schutz.sh` ausführen. Die erste Probe vergleicht die drei Ausgangsstände und die vereinigten Dateien. Die zweite vergleicht Funktionsquellen direkt gegen main und beide Einzelstände. Sie verändert jeweils ein Zeichen im Arbeitsspeicher und kontrolliert, ob die historischen Prüfungen den Unterschied weiterhin erkennen.

Der Testlauf auf beiden Ständen verwendet `node --test --test-concurrency=1 tests/module/f017-guard.test.mjs tests/module/f018-guard.test.mjs tests/module/ui-011-guard.test.mjs tests/module/i01-guard.test.mjs tests/lieferung6-nachtrag.test.mjs tests/styleguide-v4.test.mjs`. Die Prozessaufsicht im Cloud-Arbeitsbereich verwendet zusätzlich reap.py. Die Browserläufe verwenden lokale Testserver.

## 4. Befunde

- **RA5 · BLOCKER · confirmed · ausschließlich #462 allein.** `parentHomeHTML` liefert bei reiner Schulfreigabe sieben Fachschaltflächen. Der zugängliche Maths-Name enthält „Time & Numbers: Meeting expectations (M)“. Je Sprache sowohl beim Einstieg als auch beim Rückwechsel sichtbar, vier Abweichungen in 20 Prüfungen. Der direkte Themenweg war bereits geschützt. Im gemeinsamen Stand fehlt jeder dieser unberechtigten Einstiege und Lernwerte. Atlas1-BQ hat die Schutzbedingung in Übersicht und Fach gemeinsam übernommen. Die Sperre der isolierten Auslieferung von #462 bleibt fachlich begründet.
- **Messung · NOTE · confirmed.** Die erste Auswertung zählte acht Abweichungen. Vier davon entstanden beim berechtigten Lernkind durch die allgemeine M-Erklärung in der Legende. `erstlauf.log` enthält den Auszug und den ermittelten Legendeneintrag. Der berechtigte Zweig prüft jetzt die konkrete Themenzuordnung sowie C und 67 %. Die Sperrprüfungen blieben unverändert. Wiederholung auf #462 mit Status 1, vier tatsächlichen Abweichungen und ohne Seitenfehler. Exakt dieselbe Probe auf I01 mit Status 0.

- **V4 · MAJOR · confirmed · fa5f8f27 · tests/styleguide-v4.test.mjs, Zeilen 236–241.** Der Fußvergleich maß für 390 px hell 292/324 px. Die Annahme gleicher äußerer Abfrage- und verfügbarer Innenbreite war unzutreffend. Die gesonderte App-Messung mit `fuss.sh` ergab 324 px außen, 30 px Innenabstand und 2 px Rahmen, somit 292 px Fußbreite. `fuss.log` enthält auch 768, 864 und 1280 px in beiden Farbschemata. Atlas1-BQ erhielt den Befund zur getrennten Abbildung beider Breiten bei unveränderter Toleranz.

Bei 6866027d stellt der Test den äußeren Container der App getrennt von der Inhaltsbreite der inneren Karte nach. Beide Größen stammen aus den jeweiligen Containern der App. Der Referenzfuß erhält keine vorgegebenen Maßwerte. Zusätzlich werden die tatsächliche Containerbreite und das Ausfüllen des Inhaltsbereichs geprüft. Die Toleranz von 0,15 px und die absichtlich fehlerhaft verschachtelte Fußzeile als Gegenprobe bleiben bestehen.

## 5. Abnahmematrix

| Kriterium | Status | Beobachtung |
|---|---|---|
| RA5 Negativkontrolle #462 | failed wie erwartet | `ra5-negativ.log` zeigt den geschützten Wert in Schaltflächennamen. |
| RA5 gemeinsamer Commit | passed | `ra5-i01.log` und `ra5-neu.log` jeweils 20/20. Keine Fachschaltfläche, kein Themenwert bei Schulfreigabe. C und 67 % ohne Schulquelle bei Lernzugriff. Nach Widerruf bzw. Ablauf erscheint die Ablehnung. |
| Konflikte | passed | `vergleich.log` bestätigt sieben Stellen und sechs gemeinsame Dateien. Beide automatisch zusammengeführten Tests entsprechen bytegenau dem Dreiwegvergleich. Alle 40 betroffenen Produkt- und Testdateien der Zweige enthalten, zusätzlich i01-guard. |
| Schutz | passed | `schutz.log` zeigt 28 unveränderte Lern-, Rechte- und Navigationsfunktionen. Je acht Gegenproben an drei Dateiprüfungen, 37 einzeln gestörte Funktionen im gemeinsamen Satz erkannt. |
| Betroffene Testserien | passed | In `nachpruefung.log` 13/13. Alle vier L6-Fälle, fünf Quellschutzfälle und vier V4-Fälle einschließlich des ursprünglich roten Fußvergleichs grün. |

## 6. Grenzen

Keine eigene Gesamtsuite, Build-, CI-, Hardware-, Safari- oder VoiceOver-Prüfung. Widerruf und Ablauf prüfen die erneute Berechtigungsentscheidung bei Navigation. Kein Nachweis zu geräteübergreifender Synchronisierung oder dem Verhalten eines unbewegten Bildschirms. A02 führt den separaten Altbefund zum Rücksprung aus der Aufgabenvorschau. Seine Neuerhebung gehört nicht zu diesem Rollenurteil.

## 7. Konfliktentscheidungen und Auswirkungen

- Zwei Stellen in index.html. Die F-017-Zeile bleibt außen mit Markierung, Pfeil und Tastaturfokus. Der geöffnete Inhalt verwendet F-018 mit datiertem Verlauf und den getrennten Nachweisen. Die CSS-Regeln beziehen den Kartenrahmen auf den inneren Inhalt. Die Freigabeprüfung steht vor der Ermittlung der Themen.
- Je eine Stelle in lieferung6-nachtrag und styleguide-v4. L6 prüft vier sichtbare Zielschritte, die Schulquelle und die wirksame Grenze von 19 rem am äußeren Container, bei 320 px eine Spalte und bei 390/820 zwei. V4 prüft den Zeilenmarker und den sichtbaren Karteninhalt mit Schulblock und umrandeter Station, außerdem Titelpfeil und Fußzeile.
- Drei Stellen in ui-011-inversen. Beide Importe, Übereinstimmung der vollständigen Dateirückführung und verkettete Funktionsrückführung. Die beiden bestehenden Prüflisten ändern jeweils nur Gesamt-Hash und den gemeinsamen `parentSubjectHTML`-Hash. Die historischen Ausgangsstände bleiben fest. `src`, `werkzeug` und `styleguide` stimmen mit main überein.

## 8. Entscheidungen

Keine offene Nutzerentscheidung in dieser Teilprüfung. Atlas0-BQ prüft den gemeinsamen Stand vor jeder späteren Freigabe.

## 9. Rückgabe

`[BQ:I01:RA:RA_AGREED:V3]` für 6866027d mit Referenz J. Atlas1-BQ gibt die Nachweise an Atlas0-BQ zurück. Änderungen an Produkt oder geprüften Dateien erfordern eine erneute Prüfung der betroffenen Teile. Keine Freigabe zur Änderung von main oder zur Veröffentlichung.
