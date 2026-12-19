# F-022 U02 · technischer Quellschutz

18.12.2026 · PI 03 › BQ-PI03-E03 › 03.03 › 03-B und PI 07 › BQ-PI07-E02 · US01–03 · [Auftrag R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839489211) und [Neuzuordnung R02](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839566709). Ziel unverändert. Technische Codex-Vertretung für die Prüfinfrastruktur, keine Beteiligung an der Produktentwicklung oder redaktionellen Bearbeitung. Keine unabhängige Abnahme des eigenen Beitrags.

ATLAS-EL R03 und Agentarium 1.4 §3 bei 6b321cd, Rollen R01 bei 34546a6, AGENTS, Register R02 und Textleitlinie bei 236c22d5 gelesen. Keine sichtbaren Texte oder Produktentscheidungen in diesem Beitrag. S01 R01, S02 R01 und S11 R02 zur Abgrenzung gelesen. Sie regeln den fachlichen Einstieg, die Stellenwertprüfung und Verständlichkeit, die technischen Schutzprüfungen geben dazu kein eigenes Urteil ab.

## Prüfumfang

Die geprüfte Ausgangsfassung 3b911a6b56adae6a566331e56f6b4e3c76630be4 hat für index.html die SHA-256 4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2. An der historischen Kette werden ausschließlich exakt registrierte Dokumente und Funktionen zurückgeführt. Unbekannte Dateinamen oder geänderte Bytes passieren diese Stufe unverändert. Der U01-Abgleich prüft die zuvor registrierten gemeinsamen Methoden an ihren ursprünglichen Bytes. Die festen älteren Prüfsummen bleiben bestehen.

Die neuen Gegenproben in tests/module/f022-guard.test.mjs vergleichen die tatsächlichen Funktionsdeklarationen aus der gebauten App mit den Originalen aus Git. Jede abweichende Funktion muss auf die explizite Liste passen. Ein zusätzliches Leerzeichen in einer Funktion bleibt als Mutation erkennbar. Unabhängig vom Hash wird der vorherige Quelltext aus den Originaldeklarationen und den ausdrücklich benannten sonstigen Änderungen rekonstruiert. Dadurch bleibt eine fremde Änderung außerhalb dieser Bereiche auch bei Neuberechnung der Prüfsumme erkennbar. Eine inhaltliche Beurteilung einer bewusst neu registrierten Funktion erfordert weiterhin Codeprüfung und Verhaltenstests.

## Verläufe

Die ersten vier historischen Prüfsammlungen F-017, F-018, I01 und U01 lehnten den noch nicht registrierten Produktstand ab (0/8). Beim ersten Erfassen stimmte die eingelesene Deklaration goalSymbol nicht mit dem Quelltext überein. Die Arbeitsroutine brach vor dem Schreiben ab. Der Grund ist nicht abschließend belegt. Nach erneutem Einlesen und Anschluss an die Kette bestanden F-017, F-018, I01, U01 und F-022 am Zwischenstand 8a02bdfc zunächst 10/10. Die zusätzliche unabhängige Rekonstruktion bestand dort 2/2 F-022-Prüfungen. Arbeitsprotokolle guard-base.log, guard-first.log und guard-second.log. Keine synthetischen Familien- oder Gerätedaten als Beleg für eine fachliche Abnahme.

**Erweiterte Prüfung am Zwischenstand 8a02bdfcaa9356ffef5c1d69726d6dc5376a116a2db21df54ac6ac43884cd3a1** · 44/44 bestanden, ohne Auslassungen. Node 22.24.0 mit vollständiger Git-Historie. 22 registrierte Deklarationen, zwei CSS-Zeilen und zwei Kommentare rekonstruiert. Endstand und Integration sind getrennt neu zu prüfen. Ausführung im Repository mit Bash.

```sh
node --test --test-concurrency=2 tests/module/*-guard.test.mjs tests/module/{f011,ui-010,lieferung6-e1}.test.mjs
```
