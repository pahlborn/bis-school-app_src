#!/usr/bin/env bash
set -eu
export APP=/workspace/work/ui010d
export HEAD_QA=f12f53c5f8c950f94196edbdff2444e2b3e5b872
export HTML_QA=$(git -C "$APP" show "$HEAD_QA:index.html" | sha256sum | cut -d' ' -f1)
export CHROMIUM_PATH=/usr/bin/chromium
cd "$(dirname "$0")"
node probe.mjs
