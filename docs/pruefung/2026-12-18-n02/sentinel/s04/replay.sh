#!/bin/bash
# bash replay.sh REPOSITORY UNUSED-DIR
set -euo pipefail
s=$(dirname "$(realpath "$0")")
original="$s/../abgabe"
repo=$(realpath "$1")
mkdir "$2"
cd "$2"
if [ -d "$repo/node_modules" ]; then ln -s "$repo/node_modules" node_modules; fi
export TMPDIR="$PWD" NODE_USE_ENV_PROXY=0
unset DUPES
mkdir samples
declare -A pin=(
 [s03]=8ceb8e0747b58b23d9ce3e508ae632ff5c196e34
 [probe]=7f35de65d8d64ca7f614283eef71fc69f88b3221
 [end]=ae4821068a2dbf5d3fbf6886173398e76c2f954c
)
run() {
  local expected=$1 status=0
  shift
  python3 "$original/reap.py" node "$@" || status=$?
  test "$expected" = "$status"
}
for code in s03 probe end; do
  bash "$original/freeze.sh" "$repo" "${pin[$code]}" "$code"
  hash=$(sha256sum "$code/index.html" |cut -d' ' -f1)
  expected=0
  if [ "$code" = s03 ]; then expected=1; fi
  run "$expected" "$s/reuse-ready.mjs" "$code" "samples/ready-$code" "${pin[$code]}" "$hash" test
  if [ "$code" = s03 ]; then continue; fi
  expected=0
  tag=-end
  suffix=-end
  if [ "$code" = probe ]; then expected=1;tag=-s04;suffix='';fi
  run "$expected" "$s/equal.mjs" "$code" "samples/equal-$code" "${pin[$code]}" "$hash" test
  run "$expected" "$s/snapshots.mjs" "$code" > "samples/snapshots-$code.jsonl"
  run 0 "$s/order$tag.mjs" "$code" > "samples/order$suffix.jsonl"
  run 0 "$s/sync$tag.mjs" "$code" "samples/sync$suffix"
  for mode in live test; do
    run 0 "$original/merge.mjs" "$code" "samples/merge2$suffix-$mode" "${pin[$code]}" "$hash" "$mode"
    run 0 "$original/turnover.mjs" "$code" "samples/turn$suffix-$mode" "${pin[$code]}" "$hash" "$mode"
  done
done
python3 "$s/check.py" samples
