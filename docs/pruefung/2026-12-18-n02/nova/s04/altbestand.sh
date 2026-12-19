#!/bin/bash
set -euo pipefail
app="$1"
out="$2"
mkdir -p "$out"
temp=$(mktemp -d "$PWD/basis.XXXXXXXX")
trap 'python3 -c "import shutil,sys;shutil.rmtree(sys.argv[1])" "$temp"' EXIT
base=7f35de65d8d64ca7f614283eef71fc69f88b3221
test=ae4821068a2dbf5d3fbf6886173398e76c2f954c
paths=(index.html src/module styleguide/bausteine.css werkzeug docs/lizenzen docs/inhalte tests/app-sandbox.mjs tests/app-hilfen.mjs tests/testbau-leser.mjs tests/fixtures/ueh-r02.json)
git --no-optional-locks -C "$app" archive "$base" -- "${paths[@]}" | tar -xf - -C "$temp"
other="$temp/nach"
mkdir -p "$other/src/module"
for path in styleguide docs tests werkzeug; do cp -al "$temp/$path" "$other/$path"; done
for file in "$temp"/src/module/*; do
 case "$file" in */lesen.mjs|*/ableitung.mjs) continue;; esac
 cp -al "$file" "$other/src/module/"
done
git --no-optional-locks -C "$app" archive "$test" -- index.html src/module/ableitung.mjs src/module/lesen.mjs | tar -xf - -C "$other"
export GIT_DIR="$(git --no-optional-locks -C "$app" rev-parse --absolute-git-dir)"
if [[ -v REAPER ]]; then
 python3 "$REAPER" node altbestand.mjs "$temp" "$other" "$out"
else
 node altbestand.mjs "$temp" "$other" "$out"
fi
