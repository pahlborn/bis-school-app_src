#!/bin/bash
# Aufruf mit sauberen Arbeitsständen von K01, N01, Vorlagenordner und neuem Zielverzeichnis.
set -euo pipefail
script=$(cd "$(dirname "$0")" && pwd)
vor=$(realpath "$1")
nach=$(realpath "$2")
ref=$(realpath "$3")
dest=$(realpath -m "$4")
mkdir "$dest"
v=3b911a6b56adae6a566331e56f6b4e3c76630be4
a=4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2
n=202c2f69c7a6bb92ba9a35cec6a79ea0178b5375
b=b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206
for f in vergleich rand; do
  node "$script/$f.mjs" vor "$vor" "$dest" "$v" "$a"
  node "$script/$f.mjs" ende "$nach" "$dest" "$n" "$b"
done
python3 "$script/vorlage.py" "$ref" "$dest/Probe.html" > "$dest/vorlage.json"
cmp "$dest/vorlage.json" "$script/vorlage.json"
node "$script/vergleich.mjs" R07.25 "$ref/R07.25.html" "$dest" bdf38c2ae75421db8a304778752db7edca39eeb9 cee0efeb46493cffb9c1d109c37dc63bf59f9b0f6cf54a30acb8c29ba7d61e03
node "$script/vergleich.mjs" R07.25-Neu "$dest/Probe.html" "$dest" bdf38c2ae75421db8a304778752db7edca39eeb9+bdd26ad9 45aec75e0883f4816240aaa3c47e4613cdbdab60a946c992925fcef8a337809f
python3 "$script/auswerten.py" "$dest"
node "$script/tafeln.mjs" "$dest" "$dest"
