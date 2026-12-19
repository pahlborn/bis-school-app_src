"""Liest nur Belege. Keine Neuberechnung der Prognose, kein Zugriff auf Kontodaten."""
from pathlib import Path
import collections,json,gzip,csv,hashlib
root=Path(__file__).parent
manifest={hashlib.sha256(p.read_bytes()).hexdigest():p.name for p in root.glob('*.mjs')}
header=('Lauf','Fall','Aktionen','Eingabe','Prüfstatus','Rohbefund','Prüfwert','Abruf','Antworten','Ziel','oben','unten','Kontur','Folge','Bestätigt','Zurückweisungen','Menü','Pfad','Klicks')
def rows():
 for p in sorted(root.glob('*/runs.json.gz')):
  d=json.load(gzip.open(p));name=p.parent.name
  first=d['before'];assert first['head']=='fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc' and not first['status'] and first['html']=='9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5'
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
for p in sorted(root.glob('*/runs.json.gz')):
 d=json.load(gzip.open(p));name=p.parent.name
 valid=[r for r in d['rows'] if r['status']!='invalid']
 if not valid:continue
 if name in ['menu','menu-pairs','content']:
  for r in valid:
   v=[tuple(row[4:7]) for row in r['frames']]
   hide=sum(row[1] for row in r['frames'])
   if len(set(v))>1 or hide:print('Positionswechsel',name,r['id'],v,hide)
  print(name,len(valid),'Auswahlen',sum(bool(r['clicks']) for r in valid),'Klicks',sum(r['clicks'] for r in valid))
 if name in ['focus-extra','qa','rejection','context']:
  for r in valid:
   print(name,r['id'],r['status'],[(s['tag'],s['active']['id'],s['active']['ring'],s['scroll'],s['stand'],s['data']['seq']) for s in r['states'] if s['tag'] not in ['choose0','choose1'] and not s['tag'].startswith('tab')])
# Zeitlicher Bezug jedes Vergleichergebnisses und intakte Menükontur.
for p in sorted(root.glob('*/runs.json.gz')):
 d=json.load(gzip.open(p));name=p.parent.name
 valid=[r for r in d['rows'] if r['status']!='invalid']
 for r in valid:
  v={s['tag']:s for s in r['states']}
  if name=='focus' and not v['next']['active']['ring']:
   a=v['next']['active'];print('Weiteres Tab nach erfolgter Bestätigung',r['id'],a['id'],a['y'],a['bottom'])
  if name=='focus' and r['path']=='retry':
   assert v['confirmed']['active']['id']=='kSync'
   assert v['reverse4']['active']['ring']
  if name in ['menu','menu-pairs','content']:
   pressed=v['started'];last=v['precommit']
   key=lambda s:[s['menu'][k] for k in ('node','x','y','right','bottom')]
   assert key(pressed)==key(last)
   assert all(not x[1] for x in r['frames'])
   timeline=[row[4:7] for row in r['frames'] if row[0]>pressed['ms']]
   assert all(pos==timeline[0] for pos in timeline)
   first=v['opened']
   if '-mouse-' in r['id']:assert pressed['menu']['y']-first['menu']['y']==2
  if name in ['timer','chapter']:
   assert v['held']['data']['n']==34 and v['confirmed']['data']['n']==35 and v['confirmed']['data']['delta']==1
   print(name,r['id'],r['status'],v['held']['now']-v['confirmed0']['now'],'ms bis Sperre',v['confirmed'].get('glanceHeading'),v['confirmed']['active']['id'],v['next']['active']['id'])
receipts={p.parent.name:json.load(gzip.open(p)) for p in root.glob('*/runs.json.gz')}
groups={'focus':72,'menu':36,'focus-extra':9,'menu-pairs':24,'context':3,'content':4,'qa':8,'rejection':4}
if all(name in receipts and 'after' in receipts[name] for name in groups):
 for name,count in groups.items():
  values=receipts[name]['rows']
  assert len(values)==count and len({r['id'] for r in values})==count
  if name in ['focus','menu']:
   expected={(lang,w,font,theme) for lang in ['de','en'] for w in [390,820,1280] for font in [16,24,32] for theme in ['light','dark']}
   for path in (['retry','success'] if name=='focus' else ['during-keyboard-delta']):
    assert {(r['id'].split('-')[0],r['opts']['width'],r['opts']['font'],r['opts']['theme']) for r in values if r['path']==path}==expected
  if name=='menu-pairs':
   assert {r['path'] for r in values}=={a+'-'+b+'-'+c for a in ('during','before','after') for b in ('keyboard','mouse','touch','none') for c in ('steady','delta')}
  for r in values:
   s={v['tag']:v for v in r['states']}
   if name=='context' and r['path'].endswith('-rights'):
    assert s['grants']['kidInURL'] and s['grants']['accessA'] and s['grants']['linkA']
    assert not r['clicks'] and not s['arrived']['open'] and s['done']['active']['id']=='pRouteUnavailable'
    assert s['done']['active']['visible'] and s['new-permission']['open'] and not s['new-permission']['accessA']
    assert not s['new-profile']['kidInURL'] and not s['new-profile']['linkA'] and not s['new-profile']['accessA']
    assert s['new-profile']['route']=='#eltern/einstellungen/profil'
    print('Widerruf',s['done']['unavailable'],s['new-profile']['route'])
   if r['status']!='passed':print('Abweichung',name,r['id'],r['status'],r.get('issue'),r['fail'])
   if name=='qa' and r['path']!='offline':assert s['error']['reported']==['entschluesseln']
 print('Gesamt',sum(groups.values()),dict(collections.Counter(r['status'] for name in groups for r in receipts[name]['rows'])))
