#!/bin/bash
# bash replay-s02.sh REPO UNUSED-DIR
set -euo pipefail
here=$(dirname "$(realpath "$0")")
app=$(realpath "$1")
mkdir "$2"
target=$(realpath "$2")
cd "$target"
if [ -d "$app/node_modules" ]; then ln -s "$app/node_modules" node_modules; fi
export TMPDIR="$PWD" NODE_USE_ENV_PROXY=0
sha=b189a8e51f0d7e352d37032bd6920dbaf105e973
bash "$here/freeze.sh" "$app" "$sha" ax
mkdir s02
for mode in live test; do
  for pair in tabraw-s02:tabraw tab-s02:tab late-s02:late grades-s02:grade2 sheets-s02:first ax:ax; do
    python3 "$here/reap.py" node "$here/${pair%:*}.mjs" ax "s02/${pair#*:}-$mode" "$sha" 9b48a0e215a3d645e0dc1dcfa2f12b1b300fa41b51dda3d47a896a155d4555ce "$mode"
  done
done
python3 "$here/reap.py" node "$here/sync.mjs" ax s02/sync
