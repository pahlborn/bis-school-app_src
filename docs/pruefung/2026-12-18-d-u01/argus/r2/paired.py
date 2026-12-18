import json
from collections import defaultdict
def read(file):
 data=[json.loads(line) for line in open(file)]
 assert data[-1].get('errors')==0, data[-1]
 print(file,data[0]['candidate'], data[0]['html'])
 m=defaultdict(dict)
 for x in data:
  if not x.get('scenario'): continue
  key=x.get('phase') or ('result' if 'historyDelta' in x else 'event' if 'connected' in x else 'presence' if 'profile' in x else 'authorization' if 'oldRemoved' in x else str(x.get('cycle')))
  m[x['scenario']][key]=x
 return m
before=read('rights03pre.jsonl')
after=read('rights03.jsonl')
assert before.keys()==after.keys()
for name in after:
 a,b=before[name],after[name]
 if 'presence' in b:
  assert b['presence']['profile'] and b['presence']['active']=='H1' and not b['presence']['sensitiveUI']
  print(name,'profile',b['presence']['profile'])
 elif 'authorization' in b:
  assert all(b['authorization'][k] for k in ('oldRemoved','closed','noChildControls','stays'))
  print(name,'unavailable OK')
 elif 'event' in b:
  for case in [a,b]:
   e=case['event']
   assert not e['beforeData'] and e['received'] and e['sameChild'] and e['sameCtx']
   assert case['confirmed']['ctx']['stand']=='bestaetigt'
   assert case['held-mouse']['ctx']['busy'] and case['accepted-mouse']['ctx']['stand']=='bestaetigt'
  assert a['result']['shownName']==b['result']['shownName']
  assert a['event']['name0']==b['event']['name0']
  for key in ['clock','revision','lang','theme','vw','vh','cardText','selected','answers']:
   assert a['confirmed'][key]==b['confirmed'][key],(name,key)
  assert b['event']['connected'] and b['event']['menuOpen']
  r=b['result']
  assert r['expected']==r['actual'] and r['historyDelta']==int('escape' not in b)
  assert b['held-mouse']['focus']==b['accepted-mouse']['focus']
  assert r['markup']==0 and r['shownName'] in r['finalName']
  print(name,'old-menu',a['event']['menuOpen'],'new-menu',b['event']['menuOpen'],'top',b['held-mouse']['focus'][1],b['accepted-mouse']['focus'][1],a['result']['actual'],'->',r['actual'],'history',r['historyDelta'])
 else:
  assert name=='top-edge-rounding'
  for i in range(1,6):
   assert a[str(i)]['same'] and b[str(i)]['same'] and a[str(i)]['sh']==b[str(i)]['sh']
   for key in ['clock','revision','lang','theme','vw','vh','cardText','selected','answers','y']:
    assert a['confirmed'][key]==b['confirmed'][key],(name,key)
   print(name,i,a[str(i)]['cardShift'],'->',b[str(i)]['cardShift'])
   assert b[str(i)]['cardShift']==0
