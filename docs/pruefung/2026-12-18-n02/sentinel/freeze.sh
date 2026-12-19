#!/bin/bash
set -euo pipefail
app=$1
sha=$2
dest=$3
test ! -e "$dest/index.html"
mkdir -p "$dest"
git -C "$app" --no-optional-locks archive "$sha" index.html werkzeug tests src/module docs/inhalte docs/lizenzen styleguide/bausteine.css package.json | tar -xf - -C "$dest"
if [ "$#" = 4 ]; then cmp "$dest/index.html" "$4"; cp "$4" "$dest/index.html"; fi
echo "$sha" > "$dest/commit"
(cd "$dest" && find . -type f ! -name paths.sha256 -print0 | sort -z | xargs -0 sha256sum > paths.sha256)
