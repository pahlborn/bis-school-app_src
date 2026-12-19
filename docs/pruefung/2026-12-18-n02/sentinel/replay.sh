#!/bin/bash
# Linux. First argument is a local repository, second is an unused directory.
# Default reproduces only the paired start/end assertions. ALL=1 also runs the intermediate stages.
set -euo pipefail
here=$(dirname "$(realpath "$0")")
app=$(realpath "$1")
mkdir "$2"
target=$(realpath "$2")
cd "$target"
if [ -d "$app/node_modules" ]; then ln -s "$app/node_modules" node_modules; fi
export TMPDIR="$PWD" NODE_USE_ENV_PROXY=0
unset DUPES
mkdir archive
declare -A pin=(
 [z01]=0950d3b49ab1875939fa012a6770863e1f69c7dc
 [z02]=4443df5bba30edada457e6c7917edb157ef836ac
 [z03]=6a1a20462814e1e2db6bd4ca51d77344257bd3f2
 [z04]=3a5e15401c66ed22aaa2e739878d5840c6224bcd
 [z05]=492a1801f14191a1ca708602b54a31200a5239c8
 [z06]=153e918ff99ae3b8e1a2752ac1da6b0c8be80a8e
)
stages=(z01 z06)
if [ "${ALL:-0}" = 1 ]; then stages=(z01 z02 z03 z04 z05 z06); fi
probe() {
  local script=$1 out=$2 result=0
  python3 "$here/reap.py" node "$here/$script.mjs" "$src" "archive/$src/$out-$mode" "${pin[$src]}" "$(sha256sum "$src/index.html" | cut -d' ' -f1)" "$mode" || result=$?
  printf '%s %s %s exit %s\n' "$src" "$script" "$mode" "$result"
  test "$result" -lt 2
}
for src in "${stages[@]}"; do
  bash "$here/freeze.sh" "$app" "${pin[$src]}" "$src"
  mkdir "archive/$src"
  suffix=''
  if [ "$src" = z05 ]; then suffix='-wait'; fi
  if [ "$src" = z06 ]; then suffix='-dialog'; fi
  for mode in live test; do
    probe "sheets$suffix" first
    probe "grades$suffix" grade2
    probe merge merge2
    probe turnover turn
    if [ "$src" != z01 ]; then
      probe code code
      probe "late$suffix" late
    fi
    if [[ "$src" > z02 ]]; then
      probe "tab$suffix" tab
      if [ "$mode" = test ]; then probe restore2 restore2; fi
    fi
    if [ "$src" = z04 ] || [ "$src" = z05 ]; then probe tabraw tabraw; fi
    if [ "$src" = z06 ]; then probe tabraw-dialog tabraw; probe focus focus; fi
  done
done
if [ "${WITH_AX:-1}" = 1 ]; then
  src=ax
  pin[ax]=b189a8e51f0d7e352d37032bd6920dbaf105e973
  bash "$here/freeze.sh" "$app" "${pin[$src]}" "$src"
  mkdir archive/ax
  for mode in live test; do probe ax ax; probe tabraw-dialog tabraw; done
  mkdir archive/s02
  for mode in live test; do
    probe tabraw-s02 ../s02/tabraw
    probe tab-s02 ../s02/tab
    probe late-s02 ../s02/late
    probe grades-s02 ../s02/grade2
    probe sheets-s02 ../s02/first
  done
  python3 "$here/reap.py" node "$here/sync.mjs" ax archive/s02/sync
fi
python3 "$here/check.py" archive "${stages[@]}"
