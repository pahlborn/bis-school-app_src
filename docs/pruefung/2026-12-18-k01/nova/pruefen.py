"""Liest die kompakten Belege oder eine neue Messreihe. Python 3, ohne -O."""
import csv, gzip, hashlib, itertools, json, pathlib, sys
from collections import Counter
if not __debug__:
    raise RuntimeError('Python ohne Optimierung starten')
base = pathlib.Path(__file__).resolve().parent
raw, exp = map(pathlib.Path,sys.argv[1:] or [base/'roh',base/'css-probe'])
def digest(value):
    return hashlib.sha256(value).hexdigest()
def tsv(folder,name):
    f = folder/(name+'.tsv')
    return (f.read_bytes() if f.exists() else gzip.decompress((folder/(name+'.tsv.gz')).read_bytes())).decode('utf-8').splitlines()
def table(folder):
    return list(csv.DictReader(tsv(folder,'matrix'),delimiter='\t',quoting=csv.QUOTE_NONE))
def variants(widths):
    return itertools.product(widths,['de','en'],['dark','light'],[100,150])
due={'D0':0,'D1':1,'D2':2,'D3':3,'N0':0,'N1':1,'N2':2,'X1':1,'X2':1,'C1':1,'M1':1}
rows, meta, labels = {},{},{}
for phase in ('vor','worker','nach','R07.25','R07.13'):
    folder=raw/phase
    m=meta[phase]=json.loads((folder/'run.json').read_text())
    assert m['phase']==phase and m['synthetic'] and m['complete'] and not m['errors']
    assert m['script']==digest((base/'k01.mjs').read_bytes())
    vals=labels[phase]=dict(line.split('\t',1) for line in tsv(folder,'text'))
    assert all(k==digest(t.encode())[:16] for k,t in vals.items())
    data=table(folder)
    byKey=rows[phase]={r['key']:r for r in data}
    tags=['D0','D1','D3','X1','C1'] if phase.startswith('R') else due.keys()
    expected={f'{name}-{w}-{l}-{t}-{z}' for name in tags for w,l,t,z in variants([320,390,820,1280])}
    assert byKey.keys()==expected and len(data)==m['count']==len(expected)
    for k,r in byKey.items():
        assert r['open']=='1' and r['lang']==('de' if '-de-' in k else 'en-US') and r['theme']==k.split('-')[3]
        if (folder/(k+'.png')).exists():
            assert digest((folder/(k+'.png')).read_bytes())==r['png']
    print(phase,m['started'],m['ended'],len(data))
assert meta['vor']['input']==meta['nach']['input']==meta['worker']['input']
assert meta['vor']['generators']==meta['nach']['generators']==meta['worker']['generators']
assert meta['R07.13']['guideSection']==meta['R07.25']['guideSection']
for k,g in rows['R07.25'].items():
    assert all(g[c]==rows['R07.13'][k][c] for c in g if c!='png')
    h=rows['nach'][k]
    assert all(g[c]==h[c] for c in 'title tables general support status statusLines statusFontSize'.split())
v=labels['nach']
for k,r in rows['nach'].items():
    name,w,l,t,z=k.split('-')
    old,worker=rows['vor'][k],rows['worker'][k]
    assert all(r[c]==old[c] for c in 'rest lesson tables count lines settings details'.split())
    assert all(r[c]==worker[c] for c in 'helpDOM advice help support closed general clockHands'.split())
    assert r['status']==('In Entwicklung' if l=='de' else 'In development')
    assert all(r[c]=='1' for c in ['closed','statusLines'])
    assert all(float(r[c])>=4.5 for c in ['statusRatio','helpContrast'])
    assert float(r['minSummary'])>=44 and r['gap']=='18' and r['space']=='18'
    assert all(r[c]=='0' for c in 'cut overD overG overH pageOverflow outside examples extra'.split())
    assert r['after']==r['splitDue']=='-'
    n=due[name]
    counts=['-','Wiederholungen · 1 Wiederholung offen',f'Wiederholungen · {n} Wiederholungen offen'] if l=='de' else ['-','Reviews · 1 review open',f'Reviews · {n} reviews open']
    assert r['count']==counts[min(n,2)]
    items=([] if name.startswith('X') or n==0 else ['more'] if name=='M1' else ['clock'] if name=='C1' else ['odd','place'][:n])
    assert int(r['support'])==len(items) and int(r['general'])==int(not items)
    assert int(r['hint'])==bool(items) and int(r['transfer'])==(0 if name=='M1' else len(items))
    if name.startswith('X'):
        assert r['advice']==rows['nach']['D0'+k[2:]]['advice']
    if name=='D3':
        assert r['advice']==rows['nach']['D2'+k[2:]]['advice']
    if name.startswith('N'):
        assert 'Mia' not in v[r['advice']]
    def local(value):
        return value.replace(',','.') if l=='de' else value
    generators=[meta['nach']['generators'][item] for item in items]
    for field in ('first','answer'):
        assert [x.split(': ',1)[1] for x in v[r[field]].split(' | ') if x!='-']==[local(g[field]) for g in generators]
    for g in generators:
        assert ' · '.join(map(local,g['options'])) in v[r['advice']]
    if items:
        assert '?' in v[r['query']]
    assert int(r['clock'])==(184 if name=='C1' else 0)
    assert int(r['ticks'])==(62 if name=='C1' else 0)
    assert (r['splitNumbers']!='-')==(w=='320' and z=='150' and 'place' in items)
    assert (r['splitTable']!='-')==(w=='320' and z=='150' and l=='de')
print('Beispiele',Counter(r['support'] for r in rows['nach'].values()))
print('Umbruch der Tafel', {p:sum(r['splitNumbers']!='-' for r in series.values()) for p,series in rows.items()})
print('Bilddateien der Vorlagen mit gleichem Hash',sum(g['png']!='-' and g['png']==rows['R07.13'][k]['png'] for k,g in rows['R07.25'].items()))
e=json.loads((exp/'run.json').read_text())
assert e['experiment'] and e['synthetic'] and e['complete'] and e['input']==meta['nach']['input']['D2']
assert e['script']==digest((base/'css-probe'/'probe.mjs').read_bytes())
assert e['appBefore']==e['appAfter']==meta['nach']['pin'][1] and e['sha']==meta['nach']['pin'][0]
css=table(exp)
assert e['rows']==len(css)==504
assert {(r['key'],int(r['pad'])) for r in css}=={(f'{l}-{t}-{w}-{z}',p) for w,l,t,z in variants([320,330,340,350,360,375,390,820,1280]) for p in [-1,6,4,3,2,1,0]}
for r in css:
    l,t,w,z=r['key'].split('-')
    before=r['pad']=='-1'
    assert int(r['multi'])==(3 if before and int(w)<=340 and z=='150' else 0)
    assert r['overflow']==r['pageOverflow']=='0' and float(r['minGap'])>0
print('CSS-Probe, kleinster Abstand in px', {p:min(float(r['minGap']) for r in css if int(r['pad'])==p) for p in [-1,6,4,3,2,1,0]})
