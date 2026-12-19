# Wiederholung der Integrationsprobe

Vorausgesetzt sind Node 22, Playwright 1.56.1, Chromium, Python 3, die Projektpakete und eine vollständige Git-Historie einschließlich beider PR-Köpfe. In den Befehlen bezeichnet `N` den absoluten Pfad zum vorliegenden Nachweisstand von #462 und `P` die unveränderte Arbeitskopie von #469 bei `07d78aa20f405febb91826bbf759e8f0414bdedb`. Aus dem Wurzelverzeichnis von #462 starten. Die Befehle legen ausschließlich lokale Prüfdaten an.

```bash
N="$PWD"
D="$N/docs/pruefung/2026-12-17-f018-n01"
B="$N/docs/pruefung/2026-12-16-f018-r02"
F="$P/docs/pruefung/2026-12-17-f017-a-r01"
W=$(mktemp -d)
git worktree add --detach "$W/alt" 0424d0ea4ae18db1bcba8e50ac3ef53762384f34
git worktree add --detach "$W/j" HEAD
```

Die Arbeitskopien müssen die Testabhängigkeiten auflösen können, z. B. über ein gemeinsames übergeordnetes `node_modules`. Für den ursprünglichen Rotbeleg aus dem alten App-Stamm die neuen Prüfungen aufrufen. Das Testmodul lädt Renderer und Quelldaten relativ zum aktuellen Arbeitsverzeichnis. Erwartet sind die drei falschen Stationsfolgen. Die [aufgezeichnete Wiederholung](atlas/basered.log) zeigt die Differenzen.

```bash
(cd "$W/alt" && node --test --test-name-pattern 'Z06-A[123]' "$N/tests/module/f018-argus.test.mjs")
```

Die erste lokale Probe entstand vor der Produktänderung aus dem damals vorhandenen `inspect` und dem kurzen [Reihenfolgetest](atlas/red.inc). Nach der Korrektur lief exakt dieselbe Datei gegen N.

```bash
sed '/^test(/,$d' "$W/alt/tests/module/f018-argus.test.mjs" > "$W/probe.mjs"
cat "$D/atlas/red.inc" >> "$W/probe.mjs"
(cd "$W/alt" && node --test "$W/probe.mjs")
node --test "$W/probe.mjs"
```

## Lokale Kombination

Die bereits in [#469 dokumentierte Probe](https://github.com/pahlborn/bis-school-app_src/blob/07d78aa20f405febb91826bbf759e8f0414bdedb/docs/pruefung/2026-12-17-f017-a-r01/Integration.md) stellt zuerst die gemeinsame Fassung vor N01 her. Das [Skript](integration.py) überträgt darauf ausschließlich die Änderungen von N01 gegenüber `0424d0ea`. Es prüft die Hashes beider Eingangstexte und verlangt eindeutige Fundstellen. Einzige Überschneidung ist die Abfrage auf Lernzugriff im Fach. Der bereits in #469 vorhandene Schutz mitsamt Rücklink bleibt genau einmal erhalten. Keine Git-Zusammenführung. Für den Prüflauf wurde die getrennte Kopie von `0424d0ea` um die zwei geänderten Testdateien ergänzt. Ein lokaler Baum des hier vorliegenden PR mit den folgenden Befehlen ergibt denselben Anwendungstext und dieselben Verhaltenstests.

```bash
(cd "$P" && python3 "$F/integration.py") > "$W/bisher.html"
python3 "$D/integration.py" "$W/bisher.html" > "$W/j/index.html"
echo "4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d  $W/j/index.html" | sha256sum --check
(cd "$W/j" && node --test --test-concurrency=2 tests/module/f018-{argus,verlauf,rechte}.test.mjs)
(cd "$W/j" && node "$F/check.mjs" && node "$F/catalog.mjs" && node "$D/weg.mjs")
```

Die Datei- und Funktionsschutztests prüfen die zugelassenen Bytes des jeweiligen Lieferzweigs. Auf J liefen die Verhaltenstests für die berührten Ansichten und der unabhängige Quellenvergleich. Es gibt keine Ausnahmeregel für eine vereinte App.

## Regression

```bash
node --test --test-concurrency=2 tests/module/f018-{argus,verlauf,rechte}.test.mjs tests/module/*guard.test.mjs tests/module/glance{,-sync}.test.mjs tests/stand7-{a,b,c}.test.mjs tests/{elternansicht,elternbereich-c1,schule,schulische-einstufungen}.test.mjs
for stand in N J
do
  root="$N"
  if [ "$stand" = J ]; then root="$W/j"; fi
  for probe in matrix exceptions
  do
    (cd "$root" && node "$B/sentinel/$probe.mjs" . "$B/f018-fixture.mjs" "$W/$stand-$probe")
  done
  (cd "$root" && node werkzeug/testinstanz.mjs --ziel "$W/bau-$stand")
done
```

Die lokalen Läufe erfolgten mit einem Prozesswächter für Browser-Unterprozesse. Zeitstempel und die eingebettete Versionsangabe eines Testbaus sind laufabhängig. Die [264 Fälle](atlas/matrix.json) und [18 Ausnahmen](atlas/exceptions.json) nennen deshalb zusätzlich den Quellhash vor und nach jedem Lauf. Der in diesen Protokollen erfasste Git-Kopf verweist auf die Ausgangskopie. Für die tatsächlich geprüfte Datei gelten `files` und `endFiles`.

Die vollständige Testsuite von #462 läuft über den bestehenden GitHub-Workflow in sechs Teilen sowie mit eigenem Build und zwei Bildschirmserien. Der jeweilige Prüfstand und die Joblinks stehen im [PR-Protokoll](https://github.com/pahlborn/bis-school-app_src/pull/462). Lokal ist die Gesamtsuite mit `npm test` erreichbar.
