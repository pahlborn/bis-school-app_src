from pathlib import Path
import subprocess as sp
from hashlib import sha256
repo=Path('../../end')
git=lambda *args:sp.check_output(['git',*args],cwd=repo)
sha=lambda b:sha256(b).hexdigest()
original='06bacfa5d22eb7e77a00e426e02053af611d12d8'
current='fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc'
a,b=[git('show',rev+':index.html') for rev in (original,current)]
assert b==(repo/'index.html').read_bytes() and sha(b)=='9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5'
assert git('diff','--name-only',original,current,'--','src','styleguide','index.html','docs').strip()==b'index.html'
print(original,sha(a),current,sha(b))
for filename in ('docs/konzept/textleitlinie.md','docs/konzept/leitbild.md','docs/konzept/handbuch-notizen.md'):
 assert git('show',original+':'+filename)==git('show',current+':'+filename)
 print(filename,sha(git('show',current+':'+filename)))
for name,i,j in [('Pisolala CSS',632,643),('Extras',6867,6871),('BQ-3002 plus Handbuch und Hilfe',7325,7666),('Menü und Abgleichinfo',8257,8273),('Hilfe und Sprachen',8356,8392),('Statuszeile',9345,9385),('Statusgründe',9656,9667),('BQ-3001',9689,9711),('Route und lokale Verfügbarkeit',7808,7820)]:
 piece=b''.join(a.splitlines(keepends=True)[i-1:j])
 assert b.count(piece)==1,name
 k=b.count(b'\n',0,b.index(piece))+1
 print(name, f'S02 {i}-{j} / S03 {k}-{k+j-i}',sha(piece))
