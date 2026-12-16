set -eu
name=${1:-2f1a5e9}
mkdir -p nova/"$name"
sha256sum bq/index.html > nova/"$name"/sha-before.txt
node nova/build.mjs
sha256sum nova/probe.html > nova/"$name"/build-before.txt
for i in 0 1 2; do python nova/check.py "$name-$i" --reuse --shard "$i" > nova/"$name-$i.log" 2>&1 & done
wait
sha256sum nova/probe.html > nova/"$name"/build-after.txt
cmp nova/"$name"/build-{before,after}.txt
sha256sum bq/index.html > nova/"$name"/sha-after.txt
cmp nova/"$name"/sha-{before,after}.txt
source nova/join.sh
