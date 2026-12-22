import json
s,t=[json.load(open('p02/proof/'+k+'.json')) for k in ['data','body']]
assert not s['errors'] and not t['errors']
for key,x in s['cases'].items():
 j,w,l,h=key.split('-')
 if j!='0':continue
 y=s['cases']['1'+key[1:]]
 for font in ['100%','150%']:
  a=x['0'][font];b=y['0'][font]
  assert len(b)==5 and len(set(r['topic'][0] for r in b))==1 and len(set(r['slot'][0] for r in b))==1
  assert [r.get('paths') for r in b]==[4,None,0,0,None]
  assert len(set(r['target'][0] for r in b if r['target']))==1
  for u,v in zip(a,b):
   assert v['grade'][0]+v['grade'][1]<v['slot'][0]<v['topic'][0] and not v['overflow']
   assert all(u.get(k)==v.get(k) for k in ['name','txt','mark','state','label','paths'])
 if h!='light':continue
 for i in range(16):
  a,b,c=x[str(i)],y[str(i)],t['cases'][key][str(i)]
  assert a['data']==b['data']==c['data'] and a['theme']==b['theme']==h
  assert b['closed']==b['again'] and b['closed'][0]=='550' and b['closed'][1].startswith('matrix(0.707107, 0.707107') and b['open'][1].startswith('matrix(-0.707107, -0.707107')
  assert c['closed']==c['again']==[False,False] and c['open']==[True,True]
  assert a['closed'][-1]==b['closed'][-1]
  old=a['text']
  if i in [1,4,9,14]:
   token='\nbraucht Übung' if l=='de' else '\nneeds practice'
   assert token in old and 'Consolidating (C)' in b['history']
   old=old.replace(token,'')
  if i==14:
   token=' Für M sind mindestens 80 % nötig.' if l=='de' else ' M requires at least 80%.'
   assert token in old and 'M 80%' in b['history'] and '75%' in b['history'].replace(' ','')
   old=old.replace(token,'')
  assert old==b['text'],(key,i)
 for n in range(1,5):
  k='lx'+str(n)
  assert (x[k].replace('2 sichere Quests','zwei sichere Quests').replace('2 more secure quests','two more secure quests') if n==2 else x[k])==y[k]
  assert (['eine sichere Quest','zwei sichere Quests','drei sichere Quests','4 sichere Quests'] if l=='de' else ['one more secure quest','two more secure quests','three more secure quests','4 more secure quests'])[n-1] in y[k]
print('OK')
