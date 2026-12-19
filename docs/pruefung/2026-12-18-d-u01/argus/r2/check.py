import json
from collections import defaultdict

def logs(f):
    r=[json.loads(line) for line in open(f+'.jsonl')]
    assert r[0]['candidate']=='c6ba679a74db216abf49995e364c0a8866ac8b61'
    assert r[0]['html']=='a7130c04d286409a338aadb0b4a3998aad4701403ba1442926c09567db592204'
    assert r[-1].get('errors')==0, r[-1]
    obs=[x for x in r if 'trace' in x]
    assert len({x['clock'] for x in obs})==1
    assert len({x['revision'] for x in obs if x['selected']=='synthetic-child'})==1
    return obs

def matrix(f,first='position',last='settled-ok'):
    m=defaultdict(dict)
    for r in logs(f):
        m[r['scenario']][r['phase']]=r
    print(f,'| Fall | Y vorher/lokal/ausstehend/nach Rad/nachher | Max vorher/nachher | H Status vorher/lokal/ausstehend/nachher | Y Karte vorher/lokal/ausstehend/nach Rad/nachher | Y Link ausstehend/nachher | dY Folgekarte seit letzter Bewegung')
    for name,e in m.items():
        if name.startswith(('keys','offset')): continue
        a=e[first]; b=e['pending-ok']; d=e[last]; c=e.get('moved-ok',b); l=e.get('line-add',a)
        assert d['seq']>b['seq'] and d['ctx']['stand']=='bestaetigt' and b['ctx']['busy'] and d['forecast']
        assert all(x['active']=='BODY' and x['answers']==4 for x in (a,b,c,d,l))
        if f=='line01': assert a['cardText']==l['cardText']==b['cardText']==d['cardText']
        def series(lst,key):return '/'.join(str(round(key(r),3)) for r in lst)
        print(name,series([a,l,b,c,d],lambda r:r['y']),series([a,d],lambda r:r['max']),series([a,l,b,d],lambda r:r['status'][4]),series([a,l,b,c,d],lambda r:r['card'][1]),series([b,d],lambda r:r['topic'][1]),round(d['where'][1]-c['where'][1],3))
matrix('candidate01')
matrix('line01','confirmed','line-check')
