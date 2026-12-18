"""Vergleiche erste Rohdaten. Ausführung im Argus-Ordner mit python3 -B pruefe.py APP."""
from pathlib import Path
import hashlib, json, sys, subprocess
from PIL import Image, ImageChops

app=Path(sys.argv[1]).resolve()
base=app/'docs/pruefung/2026-12-18-d-u01/nova'
root=Path(__file__).resolve().parent.parent
a,b=root/'nova',root/'sentinel'
h=lambda data: hashlib.sha256(data).hexdigest()
raw=lambda f: list(map(json.loads,f.read_text().splitlines()))
V,S,F='0950d3b49ab1875939fa012a6770863e1f69c7dc','06bacfa5d22eb7e77a00e426e02053af611d12d8','f12f53c5f8c950f94196edbdff2444e2b3e5b872'
def revision(sha):
    x=h(subprocess.check_output(['git','-C',str(app),'show',sha+':index.html']))
    print(sha,x)
    return x
vh,sh,th,fh=map(revision,[V,S,'fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc',F])
assert th==fh==h((app/'index.html').read_bytes())=='9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5'
for name in 'lesen.mjs','s02-nav.mjs','basis.mjs':
    original=(base/name).read_bytes()
    assert original==(a/name).read_bytes()==(b/name).read_bytes()
    print(name,h(original))
day='2026-12-15'
data=[dict(asOf=day,data=dict(asOf=day,tasks=[dict(day=day,area='math',title='Synthetic numbers',std={'M-N1':'C'},quests=['numbers'])]))]
data.extend(sorted([dict(day='2026-12-'+str(16+i//12),skill='round' if i<30 else 'numbers',level=2,qid='synthetic-'+str(i),attempt=1,ok=True,help=False,example=False) for i in range(34)],key=lambda x:x['qid']))
digest=h(json.dumps(data,separators=(',',':')).encode())
print('Nutzdaten rekonstruiert',digest)
D,U='de-light-390-16-','en-dark-1280-16-'
keys=lambda modes:[(pref+m,s) for pref in (D,U) for m in modes for s in ['start','A-B-A','tab-4']+(['vor-wechsel'] if m=='wechsel' else [])+['vor','nach']]
modes=['lesen','anfang','ende','wechsel','tab']
small=['lesen','wechsel','tab']
def read(p,html,scope):
    f=p/'lauf.jsonl'
    meta,*rows,end=raw(f)
    print(p.parent.name,p.name,h(f.read_bytes()),meta['idHash'])
    assert meta['synthetic'] and meta['browser']=='141.0.7390.37' and meta['htmlhash']==html and meta['digest']==digest and end['errors']==[]
    if html==fh:
        assert len(rows)==len(keys(scope))
    rows=[r for r in rows if '-16-' in r['id']]
    assert [(r['id'],r['stage']) for r in rows]==keys(scope)
    result={}
    for r in rows:
        stage,i=r['stage'],r['id']
        r.pop('utc')
        d=r['data']
        seq=d.pop('seq')
        if stage=='start': initial=seq
        assert seq==initial+int(stage=='nach')
        assert (d['stored'],d['done'],d['rejected'],d['child'],d['now'],d['forecast'])==(35,2,0,'A','2026-12-18T22:00:00.000Z',stage in ('start','nach'))
        if stage!='start':
            v=r['view']
            v.pop('at')
            assert v['route']=='#eltern' and v['menu']=='false' and v['first']['tag']=='pGlance-round-0' and r['text']=='Rounding Road ›'
        result[i,stage]=r
    return result
old=read(base/'lesen-vor',vh,modes)
s02=read(base/'lesen-s02',sh,modes)
nova=read(a/'lesen-n01',fh,modes)
sentinel=read(b/'lauf01',fh,small)
assert nova==s02 and all(s02[k]==v for k,v in sentinel.items())
print('S02 identisch außer utc, seq, view.at. Nova',len(nova),'Sentinel',len(sentinel))
visible=raw(a/'lesen-n01/sicht.jsonl')
assert [(x['id'],x['stage']) for x in visible]==[k for k in keys(modes) if k[1]!='start']
for x in visible:
    i,s=x['id'],x['stage']
    v=nova[i,s]['view']
    assert x['stable'] and x['scrollY']==v['y'] and x['cardStart'][1]==v['card']['top'] and x['active']==v['a']['tag']
    assert (x['width'],x['height'],x['theme'],x['lang'],x['font'])==((390,844,'light','de','16px') if i.startswith(D) else (1280,900,'dark','en-US','16px'))
    if s in ('vor','nach'):
        print(i,s,'y/max',v['y'],v['max'],'Karte',v['card']['top'],'Link',v['first']['top'],'vollständig',v['first']['whole'],'aktiv',x['active'],'Inhalt',x['anchor'][0]['rect'][1],x['anchor'][0]['text'][:16])
        assert v['first']['focus']==i.endswith('-tab')
        if i.endswith('-tab'):
            assert v['a']==v['first'] and v['a']['whole'] and v['a']['outline'].endswith('solid 3px') and v['a']['offset']=='2px'
for pref in D,U:
    for m in small:
        i=pref+m
        p,q=[nova[i,t]['view'] for t in ('vor','nach')]
        assert p['y']==q['y'] and p['card']['top']==q['card']['top']
        if m=='wechsel': assert p['y']==nova[i,'vor-wechsel']['view']['y']+150
        print(i,'Vorstand',[(old[i,t]['view']['y'],old[i,t]['view']['first']['top']) for t in ('vor','nach')])
for stage in 'vor','nach':
    name=D+'lesen-'+stage+'.png'
    ref=Image.open(base/'lesen-s02'/name).convert('RGB')
    for p in (a/'lesen-n01',b/'lauf01'):
        diff=ImageChops.difference(ref,Image.open(p/name).convert('RGB'))
        print(p.name,stage,'PNG vs. S02',sum(any(px) for px in diff.getdata()),diff.getbbox(),diff.getextrema())
print('Abgleich beendet')
