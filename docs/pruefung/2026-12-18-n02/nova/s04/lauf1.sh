#!/bin/bash
set -euo pipefail
app="$1"
out="$2"
mkdir -p "$out"
temp=$(mktemp -d "$PWD/basis.XXXXXXXX")
trap 'python3 -c "import shutil,sys;shutil.rmtree(sys.argv[1])" "$temp"' EXIT
git --no-optional-locks -C "$app" archive 8ceb8e0747b58b23d9ce3e508ae632ff5c196e34 -- index.html src/module styleguide/bausteine.css werkzeug docs/lizenzen docs/inhalte tests/app-sandbox.mjs tests/app-hilfen.mjs tests/testbau-leser.mjs tests/fixtures/ueh-r02.json | tar -xf - -C "$temp"
if [[ -v REAPER ]]; then
 python3 "$REAPER" node t04.mjs "$temp" "$app" "$out"
else
 node t04.mjs "$temp" "$app" "$out"
fi
