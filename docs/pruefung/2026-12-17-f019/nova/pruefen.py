"""Vergleich der von vergleich.mjs aufgenommenen Ansichten. Python 3."""
import csv, json, hashlib, collections
from pathlib import Path
src=Path(__file__).resolve().parent
def read(name,expected):
    out=src/name
    run=json.loads((out/'run.json').read_text())
    assert run['complete'] and run['script']==hashlib.sha256((src/'vergleich.mjs').read_bytes()).hexdigest()
    rows={r['key']:r for r in csv.DictReader((out/'rows.tsv').open(),delimiter='\t')}
    assert run['count']==len(rows)==expected
    print(name,run['commit'],run['start'],run['end'],len(rows))
    return run,rows
A,a=read('vor',320)
B,b=read('nach',320)
G,g=read('R07.21',224)
assert A['commit']=='da1e834205db4a29328c2df27512e5c9053d151f'
assert A['sha256']=='5d913f83240d31babc95ab702b05d13bca06257f357578d3e20543960052f18a'
assert B['commit']=='f999dc247747cf19a751ff27fac7a0e8d792b085'
assert B['sha256']=='482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7'
assert A['data']==B['data'] and A['chromium']==B['chromium']==G['chromium']
def matrix(cases):
    return {f'{c}-{w}-{l}-{t}-{s}' for c in cases for w in [320,390,820,1280]
            for l in ['de','en'] for t in ['dark','light'] for s in [100,150]}
assert set(a)==set(b)==matrix(A['data'])
assert set(g)==matrix(['MC','MM','Pause','M0','C0','Anfang','Leer'])<set(b)
def diff(lhs,rhs):
    return {f:sum(v[f]!=rhs[k][f] for k,v in lhs.items()) for f in next(iter(lhs.values())) if any(v[f]!=rhs[k][f] for k,v in lhs.items())}
changed=diff(a,b)
print('U01 → F-019',changed)
print('R07.21 → F-019',diff(g,b))
for name,rows in [('vor',a),('nach',b),('R07.21',g)]:
    for field in ('w','gap','lines','split','excess','horiz'):
        print(name,field,dict(collections.Counter(r[field] or '–' for r in rows.values())))
for k,row in b.items():
    case=k.split('-')[0]
    assert row['mark']=={'MC':'C','MM':'M','Pause':'M','M0':'M','C0':'C','EC':'C','E0':'C','EE':'E','Anfang':'–','Leer':'–'}[case],k
    assert row['head']==row['subtitle'] and row['badge']=='-' and row['chips']=='0',k
    assert row['gap']==row['offset']=='22' and row['extra']==row['horiz']==row['excess']=='0' and not row['split'],k
    prev=a[k]
    if case in ('Anfang','Leer'):
        assert prev['badge']=='-' and prev['gap']=='22'
    else:
        assert prev['badge'].startswith('🍎 Extending' if case.startswith('E') else '🍃 ')
        assert ('since' in prev['badge'] or 'seit' in prev['badge'])!=case.endswith('0')
        assert float(prev['gap'])>22
assert set(changed)=={'head','chips','badge','gap','extra'}
for k,ref in g.items():
    for field in ('head','subtitle','gap','style','line','offset','extra','kicker','journey'):
        assert ref[field]==b[k][field],(k,field,ref[field],b[k][field])
print('OK')
