"""Liest nur Belege. Keine Neuberechnung der Prognose, kein Zugriff auf Kontodaten."""
from pathlib import Path
import collections,json,gzip,csv,hashlib
root=Path(__file__).parent
manifest={hashlib.sha256(p.read_bytes()).hexdigest():p.name for p in root.glob('*.mjs')}
header=('Lauf','Fall','Aktionen','Eingabe','Prüfstatus','Rohbefund','Prüfwert','Abruf','Antworten','Ziel','oben','unten','Kontur','Folge','Bestätigt','Zurückweisungen','Menü','Pfad','Klicks')
def rows():
 for p in sorted(root.glob('*/runs.json.gz')):
  d=json.load(gzip.open(p));name=p.parent.name
  first=d['before'];assert first['head']=='0950d3b49ab1875939fa012a6770863e1f69c7dc' and not first['status'] and first['html']=='b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206'
  if d.get('after'):assert first==d['after']
  print(name,manifest[d['driver']],manifest[d['fixture']],d.get('exit','offen'),d['begin'],d.get('end','offen'),len(d['rows']),dict(collections.Counter(r.get('status') for r in d['rows'])))
  for r in d['rows']:
   path=r['path'];c=r['opts'];status=r['status'];raw=r.get('issue') or ','.join(r['fail'])
   assert not r['stats']['external'] and not r['stats']['errors']
   states={s['tag']:s for s in r['states']}
   if status!='invalid':
    assert r['eventMatch'] and r['env']['theme']==c['theme'] and r['env']['font']==c['font']
    for state in states.values():
     if state.get('photo'):assert (p.parent/state['photo']).exists()
   value='-'
   if name=='menu-pairs' and status!='invalid' and '-mouse-' in path:
    pressed,pre=states['started'],states['precommit']
    v=lambda s:[s['menu'][k] for k in ('node','x','y','right','bottom')]
    stable=pressed['open'] and pre['open'] and pre['menu']['visible'] and v(pressed)==v(pre) and all(not change[1] for change in r['frames'])
    value='Down bis vor Up konstant' if stable else 'Menüwechsel während Down'
    if stable and raw=='menu':
     assert pre['menu']['y']-states['opened']['menu']['y']==2 and r['clicks']==1 and states['done']['route']=='#eltern/einstellungen'
     status='invalid'
   if name=='qa' and path=='reject':
    assert raw=='recovery' and states['error']['reported']==['entschluesseln']
    status='invalid';value='Entfernen verringert bekannten Gerätestand'
   if not states:states={'Setup':{}}
   for step,s in states.items():
    a=s.get('active',{});data=s.get('data',{})
    yield [name,r['id'],path,step,status,raw,value,s.get('stand'),data.get('n'),a.get('id'),a.get('y'),a.get('bottom'),a.get('ring'),data.get('seq'),s.get('last'),data.get('reject'),s.get('open'),s.get('route'),r.get('clicks')]
out=list(rows())
with (root/'Ablauf.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(header);w.writerows(out)
for tag in ['held','error','reverse4','retry','confirmed','next']:
 for path in (['retry','success'] if tag in ['held','confirmed','next'] else ['retry']):
  cases=[r for r in out if r[0]=='focus' and r[2]==path and r[3]==tag]
  print(path,tag,len(cases),'Kontur',sum(r[12] for r in cases),'ganz außerhalb',sum(r[10]>={'390':844,'820':1180,'1280':900}[r[1].split('-')[1]] or r[11]<=0 for r in cases),'Auswahl',dict(collections.Counter(r[9] for r in cases)))
