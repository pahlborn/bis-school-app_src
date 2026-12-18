set -eu
export PATH=/workspace/work/tools/node_modules/.bin:$PATH PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers NODE_USE_ENV_PROXY=0 npm_config_cache=/workspace/work/npm-cache GIT_OPTIONAL_LOCKS=0 TZ=UTC
python3 /workspace/work/r433/reap.py node Zugang-S03.mjs /workspace/work/du01/end fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc S03
