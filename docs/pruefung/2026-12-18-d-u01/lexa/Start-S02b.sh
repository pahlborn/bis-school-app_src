set -eu
export PATH=/workspace/work/tools/node_modules/.bin:$PATH PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers NODE_USE_ENV_PROXY=0 npm_config_cache=/workspace/work/npm-cache GIT_OPTIONAL_LOCKS=0 TZ=UTC
for test in Tastatur Ablauf Hilfe Varianten Ausgabe
do
 printf '%s ' "$test"
 date -u
 if python3 /workspace/work/r433/reap.py node --import ./Docs-S02.mjs "$test-S02.mjs" /workspace/work/du01/probe 06bacfa5d22eb7e77a00e426e02053af611d12d8 "S02b-$test"; then echo ok; else echo "Fehler in $test"; fi
done
