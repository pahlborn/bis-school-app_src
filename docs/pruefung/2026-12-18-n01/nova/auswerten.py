"""Prüft die archivierten Messungen oder eine neu erzeugte Messreihe."""
from pathlib import Path
from itertools import product
from hashlib import sha256
import json,gzip,sys,re
if not __debug__:
    raise RuntimeError('Python ohne Optimierung starten')
base=Path(__file__).resolve().parent
raw=Path(sys.argv[1]) if len(sys.argv)>1 else base/'roh'
def digest(path):
    return sha256(path.read_bytes()).hexdigest()
def keys():
    return {f'{w}-{l}-{t}-{z}' for w,l,t,z in product([320,330,340,390,820,1280],['de','en'],['light','dark'],[100,150])}
def load(name,edge=False):
    d=raw/name
    info=json.loads((d/('rand.json' if edge else 'run.json')).read_text())
    assert info['script']==digest(base/('rand.mjs' if edge else 'vergleich.mjs'))
    assert info['complete'] and info['synthetic'] and not info['errors']
    for f,h in info['images'].items():
        if (d/f).exists():
            assert digest(d/f)==h
    rows=list(map(json.loads,gzip.open(d/('rand.jsonl.gz' if edge else 'messungen.jsonl.gz'))))
    assert len(rows)==info['count']
    print(name,'Rand' if edge else 'Matrix',info['started'],info['ended'],len(rows))
    return info,rows
def by(rows,mode):
    result={r['key']:r for r in rows if r['mode']==mode}
    assert set(result)==keys()
    return result
def plot(p,lang,number):
    assert p['labels']==(['1.000'] if lang=='de' else ['1,000'])+['100','10','1']
    assert p['digits']==list(number) and p['lines']==[1]*4 and p['vertical'] and p['columnInside']
    assert max(p['offset'])<=.1 and max(p['headerTextOffset'])<=.1
    assert p['over']==p['wrapperOver']==0 and p['container']>=p['width']
def same(a,b,fields):
    assert all(a[k]==b[k] for k in fields.split()),[k for k in fields.split() if a[k]!=b[k]]
def normal(old,new,mode):
    before,after=by(old,mode),by(new,mode)
    for k,b in after.items():
        a=before[k]
        same(a,b,'open lang theme status statusH examples example other otherOver detailsOver pageOver')
        assert b['open'] and b['examples']==2 and b['status']==('In Entwicklung' if b['lang']=='de' else 'In development')
        assert b['helpOver']==0 and '600' in b['example'] and '60' in b['example']
        plot(b['place'],b['lang'],'4605')
        same(a['place'],b['place'],'hfont dfont labels digits')
        if mode=='main':
            assert b['otherOver']==b['detailsOver']==b['pageOver']==0
            e,f=a['log'],b['log']
            same(e,f,'word font values days dayFont')
            assert f['wordLines']==1 and f['values']==['14','11'] and f['valueLines']==[1,1]
            assert f['safe'] and f['align']==f['nextGap']==f['rightDelta']==f['over']==0
            assert [(r[0],r[5]) for r in e['table']]==[(r[0],r[5]) for r in f['table']]
            if int(k.split('-')[0])>=390:
                assert a['log']==b['log']
    broken=sum(max(r['place']['lines'])>1 for r in before.values())
    assert broken==(12 if mode=='main' else 16)
    print(mode,'T01 vor',broken,'mit Umbruch, danach 0 von 48 · andere erste Tabellen 48/48 gleich')
    if mode=='main':
        assert sum(r['log']['wordLines']>1 for r in before.values())==6
        print('T02 vor 6 mit Worttrennung, danach 0 von 48')
    else:
        print('Vorlage, bestehende Überbreite der anderen Tabelle',[(k,v['otherOver']) for k,v in after.items() if v['otherOver']])
va,a=load('vor');vb,b=load('ende')
assert va['html']=='4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2'
assert vb['sha']=='202c2f69c7a6bb92ba9a35cec6a79ea0178b5375' and vb['html']=='b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206'
same(va,vb,'input controls css')
normal(a,b,'main')
ga,g=load('R07.25');gb,h=load('R07.25-Neu')
patch=json.loads((base/'vorlage.json').read_text())
assert digest(base/'R07.25-T01.patch')==patch['patch']
assert ga['html']==patch['source']['25']['html'] and gb['html']==patch['source']['25']['result']
normal(g,h,'guide')
controlA,controlB=by(a,'controls'),by(b,'controls')
tables=['L1','PV3','23.1q','23.1q2','39.2q','39.2q2','50.3q','50.3q2']
clocks={'N0':(9,0),'N30':(12,30),'01.1q':(10,5),'01.1q2':(2,30),'01.2q':(10,45),'01.2q2':(2,45),'33.1q':(10,5),'33.1q2':(6,0),'33.2q':(3,55),'33.2q2':(7,10),'E0':(2,0),'E1':(3,0),'E2':(4,0)}
for k,v in controlB.items():
    u=controlA[k];lang='de' if '-de-' in k else 'en-US'
    for id,n in [('P1','9397'),('P2','6068')]:
        plot(v[id],lang,n)
        same(u[id],v[id],'hfont dfont')
    for id in tables:
        assert v[id]==u[id] and not v[id]['marked'] and not v[id]['over']
    for id in ['missing','altered']:
        assert v[id]['fallback'] and v[id]['noImage']
    for id,(hour,minute) in clocks.items():
        c=v[id]
        same(u[id],c,'role width height ticks hands over')
        assert c['role']=='img' and c['width']==c['height']==184 and c['ticks']==60 and c['over']==0
        assert c['lang']==lang and c['label']!='Analogue clock' and ':' not in c['label']
        short,long=c['hands']
        assert abs(short['angle']-((hour%12)*30+minute/2))<.15 and abs(long['angle']-minute*6)<.15
        assert abs(short['radius']-40)<.1 and abs(long['radius']-62)<.1
        nums=list(map(int,re.findall(r'\d+',c['label'])))
        assert nums[0]==(minute//5 or 12) and nums[1]==(hour%12+1 if minute==55 else hour)
        if minute not in [0,5,55]:
            assert nums[2]==hour%12+1
print('T01 zusätzliche Werte',2*len(controlA),'andere Hilfetabellen',len(tables)*len(controlA))
print('T03 Geometrie',len(clocks)*len(controlA),'fehlendes oder verändertes Bild',2*len(controlA))
ra,x=load('vor',True);rb,y=load('ende',True)
same(ra,rb,'inputs')
assert rb['sha']==vb['sha'] and ra['html']==va['html']
before={r['key']:r for r in x};after={r['key']:r for r in y}
assert set(before)==set(after)=={f'{c}-{k}' for c,k in product(['missing','zero','one','limit'],keys())}
for k,r in after.items():
    q=before[k]
    same(q,r,'lang theme right width firstWidth')
    assert all(not r[v] for v in ['over','cut','split','align','alignEnd'])
    assert r['right']<=0 and all((a[0],a[3])==(b[0],b[3]) for a,b in zip(q['cells'],r['cells']))
    expected={'missing':['Keine Angabe']*2 if r['lang']=='de' else ['Unknown']*2,'zero':['0','0'],'one':['1','0'],'limit':['200','199']}[k.split('-')[0]]
    first=r['cells'][2][0]
    assert [first if k.startswith('missing') else first.split()[0],r['cells'][4][0]]==expected
    if k.startswith('limit'):
        assert first in ['200 an 200 Tagen','200 on 200 days']
assert sum(bool(r['split']) for r in x)==26
print('T02 Randfälle 192 · vor 26 Worttrennungen, danach 0')
