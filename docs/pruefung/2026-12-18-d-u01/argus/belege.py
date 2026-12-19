import json
from collections import defaultdict

def logs(f):
    r=[json.loads(line) for line in open(f+'.jsonl')]
    assert r[0]['sha']=='0950d3b49ab1875939fa012a6770863e1f69c7dc'
    assert r[0]['html']=='b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206'
    assert r[-1].get('errors')==0, r[-1]
    obs=[x for x in r if 'trace' in x]
    assert len({x['clock'] for x in obs})==1
    assert len({x['revision'] for x in obs if x['selected']=='synthetic-child'})==1
    return obs

def paired():
    d=defaultdict(dict)
    for r in logs('pairs04'):
        if r['phase'] not in ('pending-ok','settled-ok'): continue
        if r['phase']=='pending-ok':
            p=r
            assert p['ctx']['busy'] and not p['forecast']
            continue
        assert r['forecast'] and r['ctx']['stand']=='bestaetigt' and not r['rejects']
        assert r['seq']>p['seq'] and r['active']==p['active']
        key=(p['revision'],p['clock'],p['active'],p['cardText'],r['cardText'],p['card'][4],r['card'][4],p['topic'][1],p['topic'][3],r['topic'][3])
        assert r['anchorCSS']==p['anchorCSS'] and p['y']==512
        d[key][r['anchorCSS']]=(r['y']-p['y'],r['topic'][1],r['where'][1]-p['where'][1])
    assert len(d)==4
    print('pairs04 | Fokus | vorher SHA | nachher SHA | Wachstum | Y Link vorher | Dokument vorher/nachher | auto (dY,Y Link nachher,dY Folgekarte) | none')
    for key,v in d.items():
        assert set(v)=={'auto','none'}
        rev,clock,active,c0,c1,h0,h1,t,d0,d1=key
        print(active,c0[:10],c1[:10],h1-h0,t,d0,d1,v['auto'],v['none'])

def matrix(f,first='position',last='settled-ok'):
    m=defaultdict(dict)
    for r in logs(f):
        m[r['scenario']][r['phase']]=r
    print(f,'| Fall | Y vorher/lokal/ausstehend/nach Rad/nachher | Max vorher/nachher | H Status vorher/lokal/ausstehend/nachher | Y Karte vorher/lokal/ausstehend/nach Rad/nachher | Y Link ausstehend/nachher | dY Folgekarte seit letzter Bewegung')
    for name,e in m.items():
        a=e[first]; b=e['pending-ok']; d=e[last]; c=e.get('moved-ok',b); l=e.get('line-add',a)
        assert d['seq']>b['seq'] and d['ctx']['stand']=='bestaetigt' and b['ctx']['busy'] and d['forecast']
        assert all(x['active']=='BODY' and x['answers']==4 for x in (a,b,c,d,l))
        if f=='line06': assert a['cardText']==l['cardText']==b['cardText']==d['cardText']
        def series(lst,key):return '/'.join(str(round(key(r),3)) for r in lst)
        print(name,series([a,l,b,c,d],lambda r:r['y']),series([a,d],lambda r:r['max']),series([a,l,b,d],lambda r:r['status'][4]),series([a,l,b,c,d],lambda r:r['card'][1]),series([b,d],lambda r:r['topic'][1]),round(d['where'][1]-c['where'][1],3))
paired()
matrix('les02')
matrix('line06','confirmed','line-check')
