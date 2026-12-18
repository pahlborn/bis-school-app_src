"""Vergleicht ausschließlich vorhandene Git-Objekte, ohne Checkouts anzulegen."""
import subprocess,sys,re,hashlib
from pathlib import Path
root=Path(sys.argv[1]).resolve()
def git(*args):
    return subprocess.check_output(['git','-C',root,*args])
def sha(data):
    return hashlib.sha256(data).hexdigest()
basis='d837b838803395cc0a1678465649fa75a6deac1d'
ziel=sys.argv[2] if len(sys.argv)>2 else '3bf91a5b9a60051e4ad24611a45b1fd99c2f9345'
for key in [basis,ziel]:
    print('Stand',key,'index.html',sha(git('show',key+':index.html')))
print('Geänderte Dateien, hinzugefügte und entfernte Zeilen')
print(git('diff','--numstat',basis,ziel).decode())
a,b=[git('show',key+':index.html').splitlines(keepends=True) for key in [basis,ziel]]
diff=git('diff','--no-color','--unified=0',basis,ziel,'--','index.html')
print('Änderungsblöcke index.html')
for line in diff.decode().splitlines():
    if not line.startswith('@@'):continue
    print(line[:88])
    h=re.match(r'@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@',line)
    p,n,q,m=[int(k if k is not None else '1') for k in h.groups()]
    if n:a[p-1:p-1+n]=[b'']*n
    if m:b[q-1:q-1+m]=[b'']*m
assert b''.join(a)==b''.join(b)
print('Index ohne aufgeführte Änderungen bytegleich',sha(b''.join(a)))
print('Unveränderte Projektdateien und Ordner, Git-Objekt-ID')
for path in ('src/module','docs/inhalte','styleguide/bausteine.css','tests/konten-hilfen.mjs','tests/app-hilfen.mjs',
             'tests/f016.test.mjs','tests/module/f014.test.mjs','tests/module/glance.test.mjs','tests/module/glance-sync.test.mjs',
             'tests/paket3-schritt1.test.mjs','tests/bq-sync-status.test.mjs','tests/module/f017-fach.test.mjs',
             'tests/module/f018-verlauf.test.mjs','tests/module/f018-rechte.test.mjs','tests/module/f018-argus.test.mjs',
             'tests/module/ratings.test.mjs','tests/module/tagesinhalte.test.mjs',
             'docs/pruefung/2026-12-17-f018-n01/sentinel/rollen.mjs','docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'):
    before,after=[git('rev-parse',key+':'+path) for key in [basis,ziel]]
    assert before==after,path
    print(path,before.decode().strip())
