#!/bin/sh
# I01 · Dreiwegvergleich im Speicher und in einem temporären Belegordner.
# App-Wurzel, TMPDIR außerhalb des Produktzweigs.
set -eu
python3 - <<'PY'
from hashlib import sha256
from pathlib import Path
import tempfile,subprocess
git=lambda *args:subprocess.check_output(['git',*args])
rev=lambda r:git('rev-parse',r).decode().strip()
main='793b95c5291056023b617595c33992253082731e'
a='07d78aa20f405febb91826bbf759e8f0414bdedb'
b='ec79f318096b6606a1bce6aa76fc8ce038987fbe'
base=git('merge-base',a,b).decode().strip()
head=rev('HEAD')
print('HEAD',head,'gemeinsame Basis',base)
files=lambda s,t:set(git('diff','--name-only',s,t,'--','index.html','tests').decode().splitlines())
left,right,actual=files(base,a),files(base,b),files(main,head)
print('Dateien',len(left),len(right),'gemeinsam',len(left&right),'in I01',len(actual))
print('Zusätzlich',sorted(actual-left-right))
print('Fehlend',sorted((left|right)-actual))
blob=lambda ref,f:git('show',ref+':'+f)
assert not ((left|right)-actual)
assert blob(main,'index.html')==blob(base,'index.html')
for single,ref in [(left-right,a),(right-left,b)]:
 changed=sorted(f for f in single if blob(ref,f)!=blob(head,f))
 print(ref[:8],'einseitig',len(single),'von Quelle abweichend',changed)
count=0
with tempfile.TemporaryDirectory() as tmp:
 for f in sorted(left&right):
  paths=[]
  for ref in [a,base,b]:
   p=Path(tmp)/ref
   p.write_bytes(blob(ref,f));paths.append(p)
  merged=subprocess.run(['git','merge-file','-p',*paths],stdout=subprocess.PIPE)
  n=merged.returncode
  assert n>=0 and n<=3
  count+=n
  final=blob(head,f)
  assert final==Path(f).read_bytes() and b'<<<<<<< ' not in final
  if not n: assert merged.stdout==final
  print(f,'Konflikte',n,'SHA-256',sha256(final).hexdigest())
print('Konfliktblöcke',count)
assert count==7
PY
