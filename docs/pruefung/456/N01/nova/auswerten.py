"""BQ:456:D-U01:N01. Original comparisons from Leseposition.py plus card/link visibility and focused target."""
from pathlib import Path
import os,json,csv,hashlib
from PIL import Image,ImageChops
src=Path(os.environ['APP'],'docs/pruefung/2026-12-18-d-u01/nova')
dst=Path('lesen-n01')
def raw(p):return list(map(json.loads,p.read_text().splitlines()))
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def at(case,stage):return main[case,stage][1]
def write(name,rows):
    with open(name,'w',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=rows[0]);writer.writeheader();writer.writerows(rows)
s02=raw(src/'lesen-s02/lauf.jsonl');n01=raw(dst/'lauf.jsonl');vis=raw(dst/'sicht.jsonl')
assert s02[0]['htmlhash']=='19358a4717ea38a6b76e00b5a8c0f323fb474e369a4f3782edbc34d534214d25'
assert n01[0]['htmlhash']==sha(Path(os.environ['APP'],'index.html'))=='9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5'
assert s02[0]['digest']==n01[0]['digest']=='dea621780ef014e922cef6cd97cf6236a40aabcfc1ea5f985f2d1ff6dffc7ac7'
assert s02[0]['browser']==n01[0]['browser']=='141.0.7390.37' and n01[-1]['errors']==[]
for filename in ['lesen.mjs','s02-nav.mjs','basis.mjs']:
    assert sha(Path(filename))==sha(src/filename)
main={(r['id'],r['stage']):(line,r) for line,r in enumerate(n01[1:-1],2)}
earlier={(r['id'],r['stage']):(line,r) for line,r in enumerate(s02[1:-1],2)}
seen={(r['id'],r['stage']):(line,r) for line,r in enumerate(vis,1)}
assert len(main)==len(n01)-2==52 and len(seen)==len(vis)==42
compare=[];measure=[]
for key,(line,row) in main.items():
    i,stage=key;data=row['data'];oldline,old=earlier[key]
    assert data['stored']==35 and data['done']==2 and data['child']=='A' and data['rejected']==0 and data['now']=='2026-12-18T22:00:00.000Z'
    assert data['forecast']==(stage in ['start','nach'])
    def norm(x):
        x=json.loads(json.dumps(x));x.pop('utc');x['data'].pop('seq')
        if 'view' in x:x['view'].pop('at')
        return x
    compare.append(dict(Fall=i,Stufe=stage,Zeile_S02=oldline,Zeile_N01=line,S02_Folge=old['data']['seq'],N01_Folge=data['seq'],Gleich_ohne_utc_seq_at=norm(row)==norm(old)))
    if 'view' not in row:continue
    view=row['view'];li=view['first'];card=view['card'];active=view['a']
    lv,v=seen[key]
    assert v['scrollY']==view['y'] and v['stable'] and v['cardStart'][1]==card['top'] and v['active']==active['tag']
    assert v['font']=='16px' and v['theme']==i.split('-')[1] and v['width']==int(i.split('-')[2])
    if stage=='nach':
        assert data['seq']>at(i,'A-B-A')['data']['seq']
    measure.append(dict(Fall=i,Stufe=stage,Laufzeile=line,Sichtzeile=lv,Abgleichfolge=data['seq'],Status=data['title'].split('\n')[0],ScrollY=view['y'],Maximum=view['max'],KarteY=card['top'],LinkY=li['top'],LinkDokumentY=li['docY'],LinkGanz=li['whole'],Aktiv=active['tag'],Fokus=active['focus'],LinkKennung=li['id'],ErstesSichtbaresElement=v['anchor'][0]['text'] if v['anchor'] else ''))
write('Stufen.csv',measure);write('Vergleich-S02.csv',compare)
print('S02 gegenüber N01 ohne UTC, Browserlaufzeit und Folgenummer',sum(x['Gleich_ohne_utc_seq_at'] for x in compare),'/',len(compare))
cases=list(dict.fromkeys(i for i,stage in main))
assert len(cases)==10
table=[]
for i in cases:
    a,b=at(i,'vor'),at(i,'nach')
    v,n=a['view'],b['view']
    assert a['text']==b['text'] and a['data']['stored']==b['data']['stored']==35
    assert not a['data']['forecast'] and b['data']['forecast'] and b['data']['done']==2 and b['data']['rejected']==0
    assert a['data']['now']==b['data']['now'] and a['data']['child']==b['data']['child']=='A'
    if i.endswith('anfang'):assert v['y']==n['y']==0
    if i.endswith('ende'):assert v['y']==v['max'] and n['y']==n['max']
    if i.endswith('tab'):
        assert all(m['a']['tag']==m['first']['tag']=='pGlance-round-0' and m['a']['focus'] and m['a']['whole'] for m in (v,n))
    else:assert v['a']['tag']==n['a']['tag']=='BODY'
    row={'Stand':'N01','Fall':i,'Vor':'lesen-n01/lauf.jsonl#L'+str(main[i,'vor'][0]),'Nach':'lesen-n01/lauf.jsonl#L'+str(main[i,'nach'][0]),'Text':a['text'],'Ziel':v['a']['tag'],'Folgeziel':n['a']['tag'],'vor_eigener_Bewegung':at(i,'vor-wechsel')['view']['y'] if (i,'vor-wechsel') in main else ''}
    for typ,vals in [('ScrollY',[v['y'],n['y']]),('Grenze',[v['max'],n['max']]),('DokumentY',[v['first']['docY'],n['first']['docY']]),('FensterY',[v['first']['top'],n['first']['top']]),('KarteY',[v['card']['top'],n['card']['top']])]:
        row.update({typ+'_'+key:z for key,z in zip(['vor','nach','Delta'],vals+[vals[1]-vals[0]])})
    table.append(row)
write('Leseposition.csv',table)
print('Vollständige Messreihen',len(table),'Beobachtungen',len(measure))
for stage in ['vor','nach']:
    name='de-light-390-16-lesen-'+stage+'.png'
    old=src/'lesen-s02'/name;new=dst/name
    d=ImageChops.difference(Image.open(old).convert('RGB'),Image.open(new).convert('RGB'))
    diff=[(x,y,*d.getpixel((x,y))) for y in range(d.height) for x in range(d.width) if d.getpixel((x,y))!=(0,0,0)]
    print(name,sha(old),sha(new),'Pixel',len(diff),'Box',d.getbbox(),'Kanalmaximum',max((mx for _,mx in d.getextrema())))
    if diff:print(diff)
