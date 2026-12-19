"""Read-only comparison of K01 with both parents. Python 3, Git with merge-file --object-id."""
import sys, subprocess, hashlib
from datetime import datetime, timezone
def git(*args):
    return subprocess.check_output(['git','-C',sys.argv[1],*args])
def oid(s):
    return git('rev-parse',s).decode().strip()
a,b,c='282e0082fd0ab9bcaf782610d32a7aa04af31bcb','4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f','594d8b75a77bbb8c13b5beb51f081e9bdad9e375'
o=git('merge-base',a,b).decode().strip()
assert o=='3967a661cf022ccc6b5e02f78a620fac4f1bfd63' and git('rev-list','--parents','-1',c).decode().split()==[c,a,b]
print(datetime.now(timezone.utc).isoformat(),o)
def files(x,y):
    return set(git('diff','--name-only',x,y).decode().splitlines())
delta=files(a,c)
assert not files(b,c).intersection(files(o,b)) - {
    'index.html','tests/f017-inversen.mjs','tests/f018-inversen.mjs','tests/module/i01-guard.test.mjs',
    'tests/paket-s-teil3-schritt1-hilfen.mjs','tests/sohelfen.test.mjs'}
assert files(o,b)-delta=={'.github/workflows/child-first-start-release.yml','.github/workflows/eltern-styleguide-artifact.yml'}
assert not files(a,b).intersection(files(o,b)-delta)
assert delta-files(o,b)=={'tests/k01-inversen.mjs','tests/module/u01-guard.test.mjs'}
assert {f for f in delta if not f.startswith(('docs/pruefung/474/','tests/'))}=={'index.html'}
print('delta vs #478',len(delta),'unchanged from #479',len(delta-files(b,c)))
for f in ['index.html','tests/paket-s-teil3-schritt1-hilfen.mjs','tests/sohelfen.test.mjs']:
    merged=git('merge-file','-p','--object-id',*[oid(x+':'+f) for x in [a,o,b]])
    assert merged==git('show',c+':'+f)
    print(f,hashlib.sha256(merged).hexdigest())
print('manual review',sorted((delta & files(b,c))-{'index.html','tests/paket-s-teil3-schritt1-hilfen.mjs','tests/sohelfen.test.mjs'}))
