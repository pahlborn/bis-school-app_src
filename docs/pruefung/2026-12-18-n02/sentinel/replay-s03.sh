#!/bin/bash
# bash replay-s03.sh REPO UNUSED-DIR
set -euo pipefail
here=$(dirname "$(realpath "$0")")
app=$(realpath "$1")
mkdir "$2"
target=$(realpath "$2")
cd "$target"
if [ -d "$app/node_modules" ]; then ln -s "$app/node_modules" node_modules; fi
export TMPDIR="$PWD" NODE_USE_ENV_PROXY=0
unset DUPES
sha=8ceb8e0747b58b23d9ce3e508ae632ff5c196e34
bash "$here/freeze.sh" "$app" "$sha" s03
mkdir evidence
for mode in live test; do
  for pair in turnover:turn merge:merge2 restore2:restore2 late-s02:late sheets-s02:first; do
    if [ "$mode" = live ] && [ "$pair" = restore2:restore2 ]; then continue; fi
    python3 "$here/reap.py" node "$here/${pair%:*}.mjs" s03 "evidence/${pair#*:}-$mode" "$sha" f39ef55ef1fd461fe569b427b780e99ebd1a6fb3ee8cf58462f8d1627cd9b774 "$mode"
  done
done
python3 "$here/reap.py" node "$here/sync-s03.mjs" s03 evidence/sync
node "$here/order-s03.mjs" s03 > evidence/order.jsonl
node --test --test-name-pattern "US11\.1" s03/tests/module/rahmen.test.mjs
python3 "$here/check-s03.py" evidence
