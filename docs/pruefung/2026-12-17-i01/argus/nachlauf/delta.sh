#!/bin/sh
# I01 · exakte Gegenprobe zum Integrationsstand und zu PR #469.
set -eu
python3 - <<'PY'
from subprocess import check_output
from hashlib import sha256
from pathlib import Path
import json
git=lambda *args:check_output(['git',*args])
head='9f56311de0e483deb58e1a099d4ea473fff83745'
joint='6866027d6dc9a67aae8f28e65b76a01ef5720c14'
a='07d78aa20f405febb91826bbf759e8f0414bdedb'
read=lambda ref,name:git('show',ref+':'+name)
before=read(joint,'index.html')
now=read(head,'index.html')
print('J',sha256(before).hexdigest())
print('Korrektur',sha256(now).hexdigest())
one=b'#aboutBody .pquest[open] .phead .pqchips{display:none}'
two=b'#aboutBody .pquest[open] .phead .pqchips:not(:has(> .pqmilestone:is(.secure,.extending))),\n#aboutBody .pquest[open] .phead .pqchips > .focus{display:none}'
assert before.count(one)==1 and now.count(two)==1 and before.replace(one,two)==now
assert now==Path('index.html').read_bytes()
print('index.html abgesehen von den beiden CSS-Selektoren bytegleich')
path='tests/paket3-schritt1.test.mjs'
old=read(a,path)
new=read(head,path)
assert read(joint,path)==old and new.startswith(old) and new==Path(path).read_bytes()
print('Paket 3 unverändert',len(old),'Bytes',sha256(old).hexdigest(),'zusätzliche Zeilen',len(new[len(old):].splitlines()))
for path in ['tests/fixtures/f017-allowance.json','tests/fixtures/f018-allowance.json']:
 obj=json.loads(read(joint,path))
 assert obj['afterSHA256']==sha256(before).hexdigest()
 obj['afterSHA256']=sha256(now).hexdigest()
 assert obj==json.loads(read(head,path))
 print(path,'nur afterSHA256 geändert')
print('geänderte Dateien')
print(git('diff','--numstat',joint,head).decode(),end='')
PY
