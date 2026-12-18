"""BQ:456:D-U01:N01. Reiner Messvergleich, keine App- oder Teständerung."""
from pathlib import Path
import json,csv,os,hashlib
source=Path(os.environ.get("APP","/workspace/work/du01/app"))
original=source/'docs/pruefung/2026-12-18-d-u01/nova'
def read(p):
    rows=[json.loads(line) for line in p.read_text().splitlines()]
    assert rows[-1]['errors']==[]
    return rows[0],{(row['id'],row['stage']):(line,row) for line,row in enumerate(rows[1:-1],2)}
h,a=read(Path('lauf01/lauf.jsonl'))
assert h['htmlhash']==hashlib.sha256((source/'index.html').read_bytes()).hexdigest()=='9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5'
r,b=read(original/'lesen-s02/lauf.jsonl')
assert h['browser']==r['browser'] and h['digest']==r['digest'] and h['synthetic'] and r['synthetic']
assert len(a)==32 and len({case for case,_ in a})==6
print('Payload',h['digest'],'ID-Hash aktuell',h['idHash'],'S02',r['idHash'])
out=[]
for k,(nr,s) in a.items():
    case,stage=k
    oldnr,old=b[k]
    d=s['data']
    assert d['stored']==35 and d['done']==2 and d['rejected']==0 and d['child']=='A' and d['now']=='2026-12-18T22:00:00.000Z'
    assert d['forecast']==(stage in ['start','nach'])
    assert {k:v for k,v in d.items() if k!='seq'}=={k:v for k,v in old['data'].items() if k!='seq'}
    if stage=='start':continue
    view=s['view']
    assert s['text']==old['text']=='Rounding Road ›'
    assert view['route']=='#eltern'
    for field in ('height','y','max','menu','retry','work','first','a','card','status'):
        assert view[field]==old['view'][field],(case,stage,field,view[field],old['view'][field])
    link,card,focus=view['first'],view['card'],view['a']
    if stage=='nach':
        prev=a[(case,'vor')][1]
        assert d['seq']>prev['data']['seq']
        assert view['y']==prev['view']['y']
        assert card['top']==prev['view']['card']['top']
        if case.endswith('tab'):
            assert focus['tag']=='pGlance-round-0' and focus['focus'] and focus['whole']
        if case.endswith('wechsel'):
            assert view['y']==150+a[(case,'vor-wechsel')][1]['view']['y']
    out.append(dict(Fall=case,Stufe=stage,Zeile=nr,ZeileS02=oldnr,Folge=d['seq'],ScrollY=view['y'],Grenze=view['max'],KarteY=card['top'],KarteUnten=card['bottom'],LinkY=link['top'],LinkDokument=link['docY'],LinkGanz=link['whole'],LinkKnoten=link['id'],Aktiv=focus['tag'],Fokus=focus['focus'],FokusGanz=focus['whole'] if focus['focus'] else '',Prognose=d['forecast']))
with open('Vergleich.csv','w',encoding='utf-8',newline='') as target:
    writer=csv.DictWriter(target,fieldnames=out[0])
    writer.writeheader()
    writer.writerows(out)
print(len(out),'Positionsmessungen, 6 Startstände. Alle verglichenen Felder wie S02.')
