#!/bin/bash
set -uo pipefail
export APP=/workspace/work/du01/probe HEAD_QA=06bacfa5d22eb7e77a00e426e02053af611d12d8 HTML_QA=19358a4717ea38a6b76e00b5a8c0f323fb474e369a4f3782edbc34d534214d25
export PATH=/workspace/work/tools/node_modules/.bin:$PATH PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers NODE_USE_ENV_PROXY=0 npm_config_cache=/workspace/work/npm-cache BQ_SEED=45601 TZ=UTC
root=${1:?Neues Zielverzeichnis angeben}
mkdir -p "$root" || exit 2
status=0
for name in chapter timer;do
  if [[ -e "$root/$name" || -e "$root/$name.log" ]];then echo "Beleg $name existiert bereits.";exit 2;fi
  python3 /workspace/work/r433/reap.py node --import ./sparse.mjs end2.mjs "$root/$name" focus "$name" >"$root/$name.log" 2>&1
  result=$?
  if ((result > status));then status=$result;fi
  echo "$name $result"
  cat "$root/$name.log"
done
exit "$status"
