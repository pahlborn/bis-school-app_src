# F-018-US01 R02 · Sentinel · Browserprüfung

[BQ:440-F018:QA:QA_REPORT:V2]

16.12.2026 · PI 03 · Fach und Lernverlauf R01 unverändert · ATLAS-EL R03 auf 6b321cdf · F01 für R07.2. Linux x64, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37. Nur lokale synthetische Konten.

**PASS** für den geprüften Browserumfang. Grundlage war `227c78e954d4f44bb9a4774f4573ce4f2c462e39`. Die isolierte Kandidatenkopie identifiziert der SHA-256 von `index.html` mit `11cc4b867aa33c871e3a844aaa51920bf563ae4de16b35f148e64ec30593f4b3`. Der Commit im Messprotokoll bezeichnet die Basis. Nach dem Speichern wurde die Kopie mit `dff3ef0391a870b5c675db0774ee1cbcfb3688c7` verglichen. App, Styles, Werkzeuge, verwendete Tests und Hilfsdateien waren bytegleich. Sechs unabhängige Testdateien hatten sich weiterentwickelt.

## Rot und Grün

Z01 mit Schule C am 27.10.2026, erreicht M am 28.11., bestätigt M am 04.12., aktuell M am 13.12., 11/12 und 92 %. Das erste [Altbild](vorher.png) und [Protokoll](rot.tap) belegen den Fehler trotz korrekter gefilterter Reihenfolge. Im Altstand stehen Standard, Rückmeldung und ein Aufklapper im Verlauf. Die letzte Station liegt außerhalb. Der Erstlauf scheitert vor jeder Prüfung neuer Selektoren mit Exit 1. [Kandidatenbild](nachher.png) und [acht bestandene Prüfungen](gruen.tap) zeigen das Ergebnis mit demselben Test, SHA-256 `23f287353dec865a276b1c079aca13e807e7da0134ba5ac16737a2151706d674`.

Das [Sollbild](soll.png) stammt direkt aus R07.2 auf `770b59d4f024bfc03fd458d9a4b440beb1c834d0`. Bei 820 px Fensterbreite misst die Vorlage 752 px und die App 524 px. Nova dokumentiert zusätzlich den Vergleich bei gleichen Kartenbreiten. Der historische Schulwert C ist in der Vorlage gefüllt, in der App gemäß Auftrag Nr. 3 umrandet.

[Textknoten](text.png), zusätzlicher Absatz, unsichtbare letzte Linie und [Teillücke](gap.png) wurden einzeln nur im Browser erzeugt. Alle vier Gegenproben lösten die vorgesehene Fehlermeldung aus. Nach Wiederherstellung war das Bild bytegleich. Siehe [Kontrollen](controls.json) und [Messung an R07.2](reference.log).

## Abdeckung

Die [Zusammenfassung](summary.json) trennt Z und S je Fall. Bei 390, 820 und 1280 px Fensterbreite maßen die App-Karten 354, 524 und 824 px. Geprüft wurden DE und EN-US, hell/dunkel sowie 100/150 % der zuvor gemessenen CSS-Schriftgrößen. Der erste Messpunkt liegt vor dem Öffnen einzelner Details. S prüft sämtliche Geschwisterknoten, Stationsmarkierungen, durchgehende Linien im tatsächlichen Bild abseits der Markerränder, Ergebnisposition, gleich große Einstufungsanzeigen, Umbruch und Bedienbarkeit der Details. Die Messung verwendet die reale Bildspur in Chromium. Nova ergänzt den direkten Vergleich mit den elf Vorlagen. Eine vollständige Pixelgleichheit ist nicht nachgewiesen.

| Fall | Z · Erwartung und Beobachtung | S · geprüfte Darstellung |
|---|---|---|
| 01–03 | M 11/12 · 92 %, später C 11/14 · 79 %, erneut M 12/15 · 80 % | Je vier verbundene Stationen mit einer Bestätigung |
| 04–05 | Nach Pause M 11/12 und C 9/13 | Mond mit Stern bzw. Mondsichel am letzten Stand |
| 07–09 | Keine Ergebnisse, dann 2/3, danach 5/6 · M · 83 % | Erst ohne Einstufung, dann 3 Segmente, zuletzt eine eigene Station |
| 10–11 | Schule M und 4/5, danach 4/6 · C · 67 % | 5 Segmente, dann zwei verbundene Stationen und Ergebnisbalken |
| 12 | 5/6 · M · 83 % ohne Datum oder Einzelprotokoll | Datenlücke und kein Mond |

Alle 264 Kombinationen bestanden die Z- und die S-Prüfung. Bei 336 Verbindungen wurden 30.124 horizontale Pixelzeilen ohne Lücke geprüft und 792 Aufklapper einzeln geöffnet und geschlossen. Keine horizontale Überschreitung der gemessenen Karten- und Detailbreiten.

Z06 umfasst beide Sprachen mit anderer Quest, reinem Schulhinweis, ausstehender Quelle, fehlendem Namen, gemischten Aufgabenstufen, Lösung vor Erstversuch, gekürztem Protokoll und den Tagen 21/22. Bei fünf richtigen Aufgaben auf Klassenniveau plus sechstem Eintrag auf anderer Stufe oder angezeigter Lösung bleiben 5/5 und 100 % auf Klassenniveau von der eigenen Einstufung C getrennt. Bei der mobilen Rollenprüfung wechselte ein Elternteil von einem bestätigten Ziel auf erste Ergebnisse eines zweiten Kindes. Geprüft wurden auch Tastatur, direkter Themenlink, Quellenaufruf, Browser-Zurück mit Linkfokus und direkte Verweigerung der Evaluation nach Wechsel zur Lehrkraft mit reiner Lernfreigabe. Alle 18 Kombinationen bestanden. Die gespeicherten Werte für gewertete Eingaben, Einzelprotokolle und fällige Aufgaben blieben beim Lesen gleich.

## Verlauf und Grenzen

Der erste Matrixlauf wechselte während der laufenden Entwicklung von 4b802a31 auf 824c907f und ist als Gesamtnachweis ungültig. Er zeigte 60 Abweichungen der Kapselhöhen bei 150 %. Auf der isolierten Kopie 90227c6f waren alle 264 Varianten grün. Die vier alten Testdateien meldeten zunächst 6/13 auf 824c907f, nach Umstellung auf die neue Anordnung 10/13 und nach aktualisierter Inverse und Belegzuordnung 12/13 auf 90227c6f. Die letzte Abweichung betraf die geerbte Schrift der zusätzlichen Hilfe. Das kanonische Vergleichsrezept blieb bestehen. Auf 11cc4b86 lief die Hilfeprüfung grün. Die übrigen historischen Tests gehören zum getrennten Gesamtlauf von Atlas1-BQ.

Die Ausgangskopie war vor und nach den Tests sauber. Die isolierten Prüfläufe schrieben keine Änderungen in die App oder in Instanzen. Messwerte und Screenshots wurden in eigenen Verzeichnissen gesichert. Physische Geräte, Safari, VoiceOver und ein veröffentlichter Stand sind ungeprüft. Atlas1-BQ übergibt die Ergebnisse an Atlas0-BQ zur unabhängigen Abnahme.

## Nachvollziehen

Im Projektstamm mit installiertem Playwright und Chromium ausführen. QA bezeichnet das Verzeichnis dieses Berichts, FIXTURE die gemeinsam verwendete Datei `f018-fixture.mjs`, GUIDE die unveränderte HTML-Datei R07.2. Die Eingabedatei hat SHA-256 `88148e093576526402542b19f9f7f01228176d6a547d1f9d94aade6cabfa5e30`. Die beiden Kontrollskripte prüfen vor Ausführung den Hash des Regressionstests. Ungekürzte Laufprotokolle der Matrix und Ausnahmefälle werden im gewählten Ausgabeverzeichnis erzeugt.

```sh
OUT=$(mktemp -d)
BQ_F018_IMAGES="$OUT" node --test --test-concurrency=1 tests/sohelfen.test.mjs tests/module/f018-verlauf.test.mjs tests/module/f018-rechte.test.mjs tests/module/f018-guard.test.mjs
node "$QA/reference.mjs" . "$GUIDE" "$OUT"
node "$QA/matrix.mjs" . "$FIXTURE" "$OUT"
node "$QA/exceptions.mjs" . "$FIXTURE" "$OUT"
node "$QA/mutation.mjs" . "$OUT"
node "$QA/summary.mjs" "$OUT"
```

Für den Rotnachweis nur `tests/module/f018-verlauf.test.mjs` unverändert in eine isolierte Kopie des Ausgangsstands übernehmen und dort mit `node --test tests/module/f018-verlauf.test.mjs` ausführen. Es wird genau die unterbrochene Stationsfolge beanstandet.
