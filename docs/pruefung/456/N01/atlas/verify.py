"""N01: verify raw observations against the original fixture and extract a phase table.
Run from the root of the evidence branch using Python 3, without -O.
"""
import csv
import hashlib
import json
from pathlib import Path

here = Path(__file__).resolve().parent
import sys
root = Path(sys.argv[1]) if len(sys.argv)>1 else here.parents[4]
prior = root / 'docs/pruefung/2026-12-18-d-u01/nova'
html = '9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5'
assert hashlib.sha256((root / 'index.html').read_bytes()).hexdigest() == html
fixtures = {
    'S02': prior/'lesen-s02/lauf.jsonl',
    'Nova': here.parent/'nova/lesen-n01/lauf.jsonl',
    'Sentinel': here.parent/'sentinel/lauf01/lauf.jsonl',
    'Atlas1': here/'lauf02/lauf.jsonl',
}
def read(p):
    return [json.loads(x) for x in p.read_text().splitlines()]

def equal_case(x):
    return (x.get('text'), {k:v for k,v in x['data'].items() if k != 'seq'},
            {k:v for k,v in x.get('view',{}).items() if k not in ('at','id')
             and k in ('route','height','y','max','menu')},
            {k:{n:v for n,v in s.items() if n!='id'} for k,s in x.get('view',{}).items() if isinstance(s,dict)})

reference, ids, table = {}, set(), []
for author,path in fixtures.items():
    header,*body,end = read(path)
    assert end['errors'] == []
    assert header['htmlhash'] == ('19358a4717ea38a6b76e00b5a8c0f323fb474e369a4f3782edbc34d534214d25' if author=='S02' else html)
    assert header['browser']=='141.0.7390.37' and header['synthetic']
    assert header['digest']=='dea621780ef014e922cef6cd97cf6236a40aabcfc1ea5f985f2d1ff6dffc7ac7'
    ids.add(header['idHash'])
    phases = {}
    for line,x in enumerate(body,2):
        case,stage = x['id'],x['stage']
        if not case.startswith(('de-light-390-16-', 'en-dark-1280-16-')):
            continue
        key = case,stage
        if author=='S02':
            reference[key] = equal_case(x)
        else:
            assert reference[key]==equal_case(x), (author,key)
        assert stage not in phases.setdefault(case,{})
        d=x['data']
        phases[case][stage]=d
        assert d['stored']==35 and d['child']=='A' and d['rejected']==0 and d['now']=='2026-12-18T22:00:00.000Z'
        if 'view' not in x:
            continue
        v=x['view']
        if stage=='vor' and author=='Atlas1':
            assert x['waiting']>0
        table.append([author,line,case,stage,d['seq'],d['title'].splitlines()[0],d['forecast'],v['y'],v['max'],
                      v['card']['top'],v['first']['top'],v['first']['whole'],v['a']['tag'],v['a']['focus'],v['a']['whole']])
    for case,steps in phases.items():
        assert list(steps)==['start','A-B-A','tab-4']+(['vor-wechsel'] if case.endswith('wechsel') else [])+['vor','nach']
        a,b,c=(steps[s] for s in ('A-B-A','vor','nach'))
        assert a['seq']==b['seq']<c['seq'] and not b['forecast'] and c['forecast'] and c['done']==2
    assert len(phases)==(6 if author=='Sentinel' else 10)
    print(author, len(phases), 'Fälle', sum(map(len,phases.values())), 'Stufen')
print(len(ids), 'technische Ereignissätze mit einheitlichem Inhaltsdigest')
with (here/'Phasen.csv').open('w',newline='') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['Messreihe','Rohzeile','Fall','Phase','Folge','Status','Prognose','ScrollY','Maximum','KarteY','LinkY','Link ganz','Ziel','Fokus sichtbar','Ziel ganz'])
    w.writerows(table)
