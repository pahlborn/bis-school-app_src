# Lokale Integrationsprüfung mit PR #462

**Ergebnis am 17.12.2026.** Atlas1-BQ hat die Themenzeile aus BQ-F017-A R01 mit dem vorhandenen Verlauf aus [#462 bei 0424d0ea](https://github.com/pahlborn/bis-school-app_src/blob/0424d0ea4ae18db1bcba8e50ac3ef53762384f34/index.html#L5285-L5300) geprüft. Diese Kombination existiert nur im abgetrennten lokalen Arbeitsverzeichnis. Der PR für #467 basiert auf [main 793b95c5](https://github.com/pahlborn/bis-school-app_src/commit/793b95c5291056023b617595c33992253082731e). Beide fremden PRs bleiben unangetastet.

| Thema geöffnet | R07.10 | Kandidat A3 | Mit #462 (I3) |
|---|---|---|---|
| 390 px DE | ![Gesamtguide](nova/anschluss/guide-390.png) | ![Auf main](nova/anschluss/after-390.png) | ![Mit Lernverlauf](nova/anschluss/combined-390.png) |

**Zusammenführung.** Ein direkter Patch auf den Ausgangsstand #462 hat im Trockenlauf ohne Aufweichung des Kontexts zwei von 15 Blöcken abgewiesen. Das betrifft die Layoutregeln des alten Lernverlaufs und den anderen Aufbau in `parentSubjectHTML`. [Das reproduzierbare Prüfrezept](integration.py) liest die beiden unveränderten Quellen über Git, übernimmt die gemeinsamen Änderungen aus F01 und hält den Inhalt von #462 getrennt. Es lässt die dort bereits entfallene alte Detailregel weg. Der Themenkopf ersetzt die doppelte Überschrift. Sprache und Unterzeile stammen aus der jeweiligen Karte. Rahmen, Innenabstand und Kopfabstand von #462 sitzen am eingebetteten Verlauf. Die Ausgabe des Rezepts und der tatsächlich geprüfte lokale Aufbau wurden per `cmp` bytegleich bestätigt.

| Stand | SHA-256 der geprüften index.html |
|---|---|
| A3 · [f89a64c4](https://github.com/pahlborn/bis-school-app_src/commit/f89a64c42df6d78e5737adc58d6e224df02268d5) | `800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29` |
| I3 · lokale Kombination | `16d56549bd15d9752be5426b74ca1a1199ef913a4cdc4804f12399d3a84880d6` |

- [34/34 Verlaufstests](atlas/i3target.log) zu F-018 einschließlich Rechte und unabhängiger Gegenbeispiele. [264/264 Zustände](atlas/integration.tsv) im unveränderten Browserprüfer aus #462 mit elf Datenständen × DE/US × 390/820/1280 px × hell/dunkel × 100/150 %. [Quell- und Laufbeleg](atlas/lauf.json). I2 bestand diese Prüfungen bereits. I3 wiederholt sie nach der Eingrenzung des Themenhinweises.
- Nova bestätigte auf A3 und I3 je 40 Pfeilprüfungen. [Kartenübergang](nova/anschluss/combined.json) mit 8 px Abstand ohne doppelten Titel. Sentinel prüfte je 264 Bedienfälle einschließlich Rückwege, 52 Tastatur- und Zugänglichkeitsfälle, 30 Geometrie- und sechs Pfeilprüfungen. Der separat protokollierte Vorschau-Altfall liegt auch in I3 vor. LEXA prüfte je 32 Aussagen. Argus bestätigte [Quellgrenzen](argus/quellen-I3.log), [Rechte](argus/rechte-I3.log), [Kindmeldung](argus/themenmeldung-I3.log) und [elf Rückwege](argus/referenz-I3.log).
- Der [Kataloglauf](atlas/catalog.log) enthält zuerst A3 und anschließend I3. Bei Word Problems führen 6/8 und 7/9 zu C, 8/10 zu M. Die archivierte Fahrt, die Studios und die beiden gesperrten Lesethemen fehlen in der Liste der offenen Themen. Die zusätzlichen Fachzugänge bleiben erreichbar.

## Wiederholung

Vorausgesetzt sind die beiden festgelegten Git-Objekte, Node 22, Playwright und Chromium im gemeinsamen Arbeitsbereich. `I` ist ein neues, ausschließlich für die Prüfung angelegtes Verzeichnis. Die Eingangsstände und die Ausgabe werden im Skript über die Commit- bzw. Dateiidentität abgesichert.

```sh
D="$PWD/docs/pruefung/2026-12-17-f017-a-r01"
I="$(mktemp -d)"
git worktree add --detach "$I" 0424d0ea4ae18db1bcba8e50ac3ef53762384f34
python3 "$D/integration.py" > "$I/index.html"
ln -s "$PWD/node_modules" "$I/node_modules"
cd "$I"
node "$D/catalog.mjs"
node --test --test-concurrency=1 tests/module/f018-{verlauf,rechte,argus}.test.mjs
S=docs/pruefung/2026-12-16-f018-r02
node "$S/sentinel/matrix.mjs" . "$S/f018-fixture.mjs" "$(mktemp -d)"
```

Die Prüfung deckt den lokalen fachlichen und visuellen Anschluss ab. Ein kombinierter Merge, eine Auslieferung, Z06-A und eine Freigabe der fremden PRs sind nicht Gegenstand dieses Nachweises. Die historischen Dateisperren werden am jeweiligen echten PR-Stand geprüft. Eine spätere gemeinsame Integration braucht einen eigenen Nachweis am dann gültigen Basisstand.
