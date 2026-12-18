export APP=$(realpath ../ui010d) HEAD_QA=f12f53c5f8c950f94196edbdff2444e2b3e5b872 HTML_QA=$(git -C ../ui010d show f12f53c5:index.html|sha256sum|cut -d' ' -f1) CHROMIUM_PATH=/usr/bin/chromium
node diagnose.mjs "$@"
