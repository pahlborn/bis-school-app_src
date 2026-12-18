#!/bin/bash
set -uo pipefail
export APP=/workspace/work/du01/end HEAD_QA=fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc HTML_QA=9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5
export PATH=/workspace/work/tools/node_modules/.bin:$PATH PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers NODE_USE_ENV_PROXY=0 npm_config_cache=/workspace/work/npm-cache BQ_SEED=45601 TZ=UTC
root=${1:?Neues Zielverzeichnis angeben}
shift
mkdir -p "$root" || exit 2
if (( $# == 0 )); then set -- focus menu focus-extra menu-pairs context content qa rejection; fi
status=0
for name;do
  case $name in
  focus) kind=focus; mode=matrix ;;
  menu) kind=menu; mode=matrix ;;
  focus-extra) kind=focus; mode=focus-extra ;;
  menu-pairs) kind=menu; mode=extra ;;
  context) kind=menu; mode=contexts ;;
  content) kind=menu; mode=body ;;
  qa) kind=menu; mode=qa ;;
  rejection) kind=menu; mode=pairQA ;;
  *) exit 2 ;;
  esac
  if [[ -e "$root/$name" || -e "$root/$name.log" ]];then echo "Beleg $name existiert bereits.";exit 2;fi
  python3 /workspace/work/r433/reap.py node end3.mjs "$root/$name" "$kind" "$mode" >"$root/$name.log" 2>&1
  result=$?
  if ((result > status));then status=$result;fi
  echo "$name $result"
  grep -v ' passed ' "$root/$name.log"
done
exit "$status"
