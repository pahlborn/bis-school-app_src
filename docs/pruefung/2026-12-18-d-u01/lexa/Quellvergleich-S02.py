from pathlib import Path
import subprocess as sp
from hashlib import sha256
repo=Path('../../probe')
git=lambda *args:sp.check_output(['git',*args],cwd=repo)
sha= lambda b:sha256(b).hexdigest()
original='0950d3b49ab1875939fa012a6770863e1f69c7dc'
current='06bacfa5d22eb7e77a00e426e02053af611d12d8'
a,b=[git('show',rev+':index.html') for rev in (original,current)]
assert b==Path('../../probe/index.html').read_bytes() and a==Path('../../../u01/app/index.html').read_bytes()
assert git('diff','--name-only',original,current).strip()==b'index.html'
print(original,sha(a),current,sha(b))
for filename in ('docs/konzept/textleitlinie.md','docs/konzept/leitbild.md','docs/konzept/handbuch-notizen.md'):
 assert git('show',original+':'+filename)==git('show',current+':'+filename)
 print(filename,sha(git('show',current+':'+filename)))
for name,i,j in [('Extras',6855,6859),('BQ-3002 plus Handbuch und Hilfe',7313,7654),('Menü und Abgleichinfo',8109,8125),('Hilfe und Sprachen',8208,8244),('Statuszeile',9196,9236),('Statusgründe',9505,9516),('BQ-3001',9542,9564)]:
 piece=b''.join(a.splitlines(keepends=True)[i-1:j])
 assert b.count(piece)==1,name
 k=b.count(b'\n',0,b.index(piece))+1
 print(name, f'N01 {i}-{j} / S02 {k}-{k+j-i}',sha(piece))
