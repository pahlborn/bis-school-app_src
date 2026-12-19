from pathlib import Path
import json
from hashlib import sha256
log=lambda name:list(map(json.loads,Path(name+'.jsonl').read_text().splitlines()))
a,b=log('S02b-Tastatur'),log('S03')
def row(seq,key,lang,trigger=None):
 found=[x['data'] for x in seq if x['key']==key and x['data'].get('lang')==lang and x['data'].get('trigger')==trigger]
 assert len(found)==1
 return found[0]
q=b[0]['data']
assert q['valid'] and q['actual']==q['sha']=='fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc'
assert q['before']['index.html']=='9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5'
assert q['script']==sha256(Path('Zugang-S03.mjs').read_bytes()).hexdigest() and q['basis']==sha256(Path('Basis-S03.mjs').read_bytes()).hexdigest()
assert b[-1]['key']=='Laufende' and b[-1]['data']['valid'] and not b[-1]['data']['errors']
print(q['sha'],b[0]['UTC'],b[-1]['UTC'])
for lang in ['en','de']:
 initial=row(b,'start',lang)
 assert initial==row(a,'confirmed',lang)
 assert initial['stand']=='bestaetigt' and initial['child']=='synthetic-child' and initial['report']==[[True,True,0]]*6
 assert row(b,'rejected',lang)['count']==1
 for step in ['after ack','after sync']:
  current=row(b,step,lang)
  assert current==row(a,step,lang) and current['visible'] and current['focusVisible'] and current['focus'][2]=='BQ-3002'
  print(lang, step, current['focus'], current['rect'],current['stand'])
 for trigger in ['click','refresh']:
  allowed,denied,profile=[row(b,key,lang,trigger) for key in ['authorized','denied','profile']]
  assert allowed['confirmedChild'] and allowed['openMenu'] and allowed['helpBody']
  assert not denied['confirmedChild'] and not denied['openMenu'] and not denied['helpBody'] and not denied['otherNotice']
  assert denied['role']=='status' and denied['focus']=='pRouteUnavailable' and denied['langAttr']==('de' if lang=='de' else 'en-US')
  assert denied['hash']==allowed['hash']=='#eltern/hilfe' and profile['hash']=='#eltern/einstellungen/profil' and not profile.get('text')
  print(lang,trigger,denied['text'],denied['childField'],'Kindwahl',denied['availableKids'],'Neuwahl',profile['hash'])
