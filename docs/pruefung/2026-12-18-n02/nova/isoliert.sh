#!/bin/bash
# Nur aus dem Belegordner starten. Der Git-Zugriff beschränkt sich auf lesende Unterbefehle.
set -euo pipefail
repo="$1"
ziel="$2"
stand="$3"
ordner=$(mktemp -d "$PWD/lauf.XXXXXXXX")
trap 'python3 -c "import shutil,sys;shutil.rmtree(sys.argv[1])" "$ordner"' EXIT
git --no-optional-locks -C "$repo" archive "$stand" -- index.html src/module styleguide/bausteine.css werkzeug docs/lizenzen docs/inhalte tests/app-sandbox.mjs tests/app-hilfen.mjs tests/testbau-leser.mjs | tar -xf - -C "$ordner"
export GIT_DIR="$(git --no-optional-locks -C "$repo" rev-parse --absolute-git-dir)"
export XDG_CACHE_HOME="$ordner/cache"
if [[ -v REAPER ]]; then
  python3 "$REAPER" node sicht.mjs "$ordner" "$ziel" "$stand"
else
  node sicht.mjs "$ordner" "$ziel" "$stand"
fi
