#!/usr/bin/env bash
# Node 22, Git-Verlauf, Playwright mit Chromium. Im eigenen temporären Verzeichnis starten.
# Optional REAPER=/pfad/zur/reap.py für Prozessbereinigung auf Linux.
set -euo pipefail
repo=$(realpath "$1")
base=a124646f0365ec9583cce97c939cec94d606fab6
head=1d6e8d1cd86393c96db6659285ec4aa88d8963bf
git -C "$repo" diff --quiet "$head" -- index.html tests src werkzeug docs/inhalte docs/lizenzen styleguide
export BQ_BAUART=live
nodecmd=(node)
if test -n "${REAPER:-}"; then nodecmd=(python3 "$REAPER" node); fi
date --utc --iso-8601=seconds
node --version
echo "Teststand $head · lokale Bauart live · synthetische Daten"
node --test --test-reporter=spec "$repo"/tests/module/{eltern-styleguide-teil1,stand7,u01}-guard.test.mjs
browser() {
  "${nodecmd[@]}" --test --test-reporter=spec --test-name-pattern=F-020 "$1"/tests/{sohelfen,stand7-c}.test.mjs
}
browser "$repo"
echo "Vorher $base · dieselben Testdateien"
# Copy only local inputs to an isolated directory. The old product retains its original source.
tmp=$(mktemp -d ./f020-before-XXXXXX)
git -C "$repo" archive "$head" tests styleguide werkzeug | tar -xf - -C "$tmp"
git -C "$repo" archive "$base" index.html src/module docs/lizenzen docs/inhalte package.json | tar -xf - -C "$tmp"
if browser "$tmp" > "$tmp/before.log" 2>&1; then echo 'Expected pre-fix failure missing'; exit 1; fi
grep -Fq 'sohelfen.test.mjs:102:' "$tmp/before.log"
grep -Fq '1 !== 0' "$tmp/before.log"
grep -Fq 'stand7-c.test.mjs:157:' "$tmp/before.log"
grep -Fq 'class="pstuck"' "$tmp/before.log"
grep -E '^(ℹ |  1 !== 0|  AssertionError|      at TestContext)' "$tmp/before.log" | sed -E 's#file:.*/tests/#tests/#'
echo 'Vorher bestätigt · 1 statt 0 und zusätzlicher Block class="pstuck"'
git -C "$repo" diff --quiet "$head" -- index.html tests src werkzeug docs/inhalte docs/lizenzen styleguide
date --utc --iso-8601=seconds
