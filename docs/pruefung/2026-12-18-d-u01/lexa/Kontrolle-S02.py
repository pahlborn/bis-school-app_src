from pathlib import Path
import json
from hashlib import sha256
def sha(file):return sha256(Path(file).read_bytes()).hexdigest()
def load(key):return list(map(json.loads,open(key+'.jsonl')))
def one(rows,key):
 matches=[x['data'] for x in rows if x['key']==key]
 assert len(matches)==1,key
 return matches[0]
for new,old in [('Tastatur','K01'),('Ablauf','A01'),('Hilfe','H02'),('Varianten','V01'),('Ausgabe','I02')]:
 a,b=load(old),load('S02b-'+new)
 print(new,old,'vs',b[0]['UTC'],b[-1]['UTC'])
 src=one(b,'Quellstand')
 assert src['actual']==src['sha']=='06bacfa5d22eb7e77a00e426e02053af611d12d8' and src['valid']
 assert src['script']==sha(new+'-S02.mjs') and src['basis']==sha('Basis-S02.mjs')
 assert src['before']['index.html']=='19358a4717ea38a6b76e00b5a8c0f323fb474e369a4f3782edbc34d534214d25'
 assert [x['key'] for x in a]==[x['key'] for x in b]
 if new=='Ausgabe':
  assert [x['data'] for x in a[1:]]==[x['data'] for x in b[1:]]
  print('Identische isolierte Ausgaben',len(b)-2);continue
 for lang in ['en','de']:
  r=[x for x in b if isinstance(x['data'],dict) and x['data'].get('lang')==lang]
  start=one(r,'confirmed')
  assert start['child']=='synthetic-child' and start['actor']=='parent' and start['confirmedChild'] and start['stand']=='bestaetigt' and start['answers']==0 and start['last']==start['now']==1797617040000 and start['report']==[[True,True,0]]*6
  assert one(r,'Laufende')=={'lang':lang,'errors':0,'valid':True}
  if new=='Tastatur':
   assert one(r,'link')['unread']==1 and one(r,'link')['report'][-1][-1]==1
   for stage in ['after ack','after sync']:
    d=one(r,stage)
    assert d['focus'][0]=='SUMMARY' and d['focus'][2]=='BQ-3002' and d['focusVisible'] and d['visible'] and d['open'] and d['rect'][0]>=5 and d['rect'][1]<=763 and d['outline']==['rgb(59, 91, 219) solid 3px','2px']
    print(lang,stage,d['focus'],d['rect'],d['stand'])
  if new=='Hilfe':assert len([x for x in r if x['key']=='dialog'])==36
 for x,y in zip(a[1:],b[1:]):
  k=x['key'];left=x['data'];right=y['data']
  if k=='dialog':
   assert left['dialog']==right['dialog'] and right['returns'] and not right['dialog']['overflowX']
   for key in ['lang','theme','width','height','font','topic','ax','infoCount']:assert left[key]==right[key],key
   if right['screenshot']:
    assert right['screenshot']['y']==right['screenshot']['after']
    print('Bild',right['screenshot']['path'],'bytegleich',sha(left['screenshot']['path'])==sha(right['screenshot']['path']))
  elif k in ['menu','section','extras','FirstStepsAndFAQ','manual','back-direct','contents','back','Tab','Browser','confirmed','rejectionReport','Laufende']:
   assert left==right,k
  elif new in ['Ablauf','Varianten']:
   for field in ['lang','stand','last','error','notice','actor','confirmedChild','child','answers','unread','now','report','route','sync','message','action','article','ack','rows','technical']:
    assert left.get(field)==right.get(field),(k,field,left.get(field),right.get(field))
   for field in ['link1','link2']:
    assert left.get(field,'').split('?')[0]==right.get(field,'').split('?')[0],(k,field)
   if left.get('focus')!=right.get('focus'):print(left.get('lang'),k,'Fokus',left.get('focus'),'→',right.get('focus'))
 print('Zustands- und Textvergleich abgeschlossen',new)
