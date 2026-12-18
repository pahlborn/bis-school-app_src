#!/bin/bash
# Linux. First argument is the local repository, second is a new work directory.
# Optional third argument is ref/vorher.html. Keep the existing archive read-only.
set -euo pipefail
here=$(dirname "$(realpath "$0")")
app=$(realpath "$1")
mkdir "$2"
target=$(realpath "$2")
base=()
if [ "$#" = 3 ]; then base+=("$(realpath "$3")"); fi
cd "$target"
if [ -d "$app/node_modules" ]; then ln -s "$app/node_modules" node_modules; fi
export TMPDIR="$PWD" NODE_USE_ENV_PROXY=0
bash "$here/freeze.sh" "$app" 3b911a6b56adae6a566331e56f6b4e3c76630be4 vor "${base[@]}"
bash "$here/freeze.sh" "$app" 851b72a8c67bce8dcdc8adf9c70f14a2732132b9 nach
bash "$here/freeze.sh" "$app" 202c2f69c7a6bb92ba9a35cec6a79ea0178b5375 ende
python3 "$here/prepare.py" "$app"
cp "$here/"*.mjs .
patch -R -o v1.mjs t03.mjs < "$here/erstlauf.diff"
probe() {
  local script=$1 src=$2 out=$3 result=0
  python3 "$here/reap.py" node "$script.mjs" "$src" "$out.jsonl" "$(cat "$src/commit")" "$(sha256sum "$src/index.html" | cut -d' ' -f1)" || result=$?
  test "$result" = "${4:-0}"
}
# The first three red paths must be reproduced. check.py checks the recorded stage.
probe v1 vor t03-v1 1
probe v1 nach t03-n1 1
probe child nach child-n1 1
probe diag nach diag-n1
probe isoliert nach probe-ax
probe t03 vor t03-v2
probe t03 nach t03-n2
probe t03-final ende t03-e1
probe child vor child-v1
probe child ende child-e1
probe child-pixel vor pixel-v1
probe child-pixel nach pixel-n1
probe child-pixel ende pixel-e1
probe zusatz vor zusatz-v1
probe zusatz ende zusatz-e1
for script in t04 k01 rechte weg; do
  probe "$script" vor "$script-v1"
  probe "$script" nach "$script-n1"
  probe "$script" ende "$script-e1"
done
python3 "$here/check.py" .
