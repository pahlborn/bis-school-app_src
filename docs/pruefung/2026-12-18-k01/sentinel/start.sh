#!/bin/bash
# Run in a fresh writable output directory. Set ROOT to the directory containing vor, worker and nach.
set -eu
HERE=$(cd "$(dirname "$0")" && pwd)
export TMPDIR="$PWD" NODE_USE_ENV_PROXY=0
for stand in vor worker nach; do
  for probe in k01 weg rechte; do
    if [[ $probe = rechte && $stand != nach ]]; then continue; fi
    name="$stand"
    if [[ $probe = weg ]]; then name="weg-$stand"; fi
    if [[ $probe = rechte ]]; then name="rechte"; fi
    python3 "$HERE/reap.py" node "$HERE/$probe.mjs" "$ROOT/$stand" "$ROOT/worker" "$stand" "$name"1.jsonl 594d8b75a77bbb8c13b5beb51f081e9bdad9e375 4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2
  done
done
python3 "$HERE/vergleich.py" "$PWD"
