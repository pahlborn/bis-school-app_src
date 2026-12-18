"""Reconcile raw JSONL or JSONL.gz, expected negative controls and frozen sources."""
import sys,json,gzip,itertools
from collections import Counter
from pathlib import Path
assert __debug__
path=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent
pins={
'v':('3b911a6b56adae6a566331e56f6b4e3c76630be4','4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2'),
'n':('851b72a8c67bce8dcdc8adf9c70f14a2732132b9','00772e0c8c38ee016d08073073e14a3c0a08d19c4d87578aee2068a1ca670c75'),
'e':('202c2f69c7a6bb92ba9a35cec6a79ea0178b5375','b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206')}
grid=list(itertools.product([320,330,340,390,820,1280],['light','dark'],[100,150]))
starts,ends=[],[]
def load(tag,v,count=None,expected=0):
 p=path/(tag+'.jsonl')
 with (p.open('rt') if p.exists() else gzip.open(str(p)+'.gz','rt')) as f:
  h,*r,t=map(json.loads,f)
 starts.append(h['at']);ends.append(t['at'])
 pin=h.get('start',h)
 assert (pin['pin'],pin['hash'])==pins[v] and t['exit']==expected,tag
 if not expected:
  assert h.get('start',h.get('frozen'))==t['end'] and not t.get('pageErrors')
 if expected:
  assert (tag=='child-n1' and t['current']=='en' and '24 !== 0' in t['error']) or (t['current'][2]=='missing-R02-33.1-q' and '.phpart.home' in t['error'])
 if count is not None:assert len(r)==count,(tag,len(r))
 return r
def text(x):
 # Derive the number and offsets independently from the measured hand directions.
 whole,part=divmod(round(x['short']/2.5),12)
 a,b=whole or 12,whole%12+1
 c=round(x['long']/30) or 12
 assert part==c%12 and (a,part*5)==(x['h'],x['m'])
 close=(a,b)[part>6]
 if x['lang']=='de':
  short={0:f'zeigt auf die {a}',1:f'steht knapp nach der {a}',6:f'steht genau in der Mitte zwischen der {a} und der {b}',11:f'steht knapp vor der {b}'}.get(part,f'steht zwischen der {a} und der {b}, näher an der {close}')
  return f'Analoge Uhr. Der lange Zeiger zeigt auf die {c}. Der kurze Zeiger {short}.'
 short={0:f'points to {a}',1:f'is just past {a}',6:f'is halfway between {a} and {b}',11:f'is just before {b}'}.get(part,f'is between {a} and {b}, closer to {close}')
 return f'Analog clock. The long hand points to {c}. The short hand {short}.'
clocks=[]
for v in 'vne':
 d=load('t03-'+v+('1' if v=='e' else '2'),v,528)
 for lang in ['de','en']:
  sel=[x for x in d if x['lang']==lang]
  valid=[x for x in sel if x.get('absent') is False]
  assert len(valid)==237 and len({(x['h'],x['m']) for x in valid if x['id'].startswith('digits-')})==144
  assert sum(x.get('absent',False) for x in sel)==13
  assert sum(x['grid'] for x in valid)==13
  for x in valid:
   assert x['ax']==('Analogue clock' if v=='v' else text(x)),x
   assert x['language']==('en-US' if v=='v' or lang=='en' else 'de')
   if v=='e':assert x['namedBelow']==0
  for x in (x for x in sel if 'group' in x):
   assert [tuple(y[:3]) for y in x['geometry']]==grid
   assert all(dim[0:2]==[184,184] and dim[-1]==0 for y in x['geometry'] for dim in y[3])
 assert sum(len(x.get('images',[])) for x in d)==16
 clocks.append([{k:w for k,w in x.items() if k not in ['ax','language','namedBelow']} for x in d])
assert clocks[0]==clocks[1]==clocks[2]
print('T03 final 474 AX labels by hand angles, zero named descendants, 26 negatives, 624 layout checks, 16 PNG hashes stable')
for v in 'vn':load('t03-'+v+'1',v,245,1)
load('child-n1','n',1,1)
pre=load('child-v1','v',3)
trial=[x for x in load('diag-n1','n',5) if 'pixels' in x]
probe=[x for x in load('probe-ax','n',5) if 'pixels' in x]
post=load('child-e1','e',3)
for i in [1,2]:
 assert len(trial[i]['children'])==len(pre[i]['children'])==24
 assert not probe[i]['children'] and not post[i]['children']
 assert len({k[i]['pixels'] for k in [pre,trial,probe,post]})==1
 assert trial[i]['name']==probe[i]['name']==post[i]['name']
assert len({x[0]['drawing'] for x in [pre,trial,probe,post]})==1
print('Child drawing unchanged, parent image PNG and parent AX DOM control confirmed')
pixel=[y for v in 'vne' for y in load('pixel-'+v+'1',v,3)]
assert all(y['drawing']==pre[0]['drawing'] for y in pixel)
print('Child screenshot control, number of distinct hashes among 9 shots:',len({y['pixels'] for y in pixel}))
faq=[]
for v in 'vne':
 r=load('t04-'+v+'1',v,12)
 assert len([x for x in r if x['manual']])==6
 assert [x['child'] for x in r]==['qa-fir','qa-oak','qa-fir']*4
 for x in r:
  assert x['match']==(v!='v') and x['reference']==0
  for key in ['faqChecks','titleChecks']:
   assert [tuple(y[:3]) for y in x[key]]==grid
   assert all(y[3:]==[int(v!='v' or key=='titleChecks'),0] for y in x[key])
  if x['manual']:assert x['manual']['destination']==(v!='v') and not x['manual']['oldTitle']
 faq.append([(x['role'],x['lang'],x['child'],x['title'],(x['manual'] or {}).get('bodyHash')) for x in r])
assert faq[0]==faq[1]==faq[2]
aux=load('zusatz-v1','v',8)+load('zusatz-e1','e',8)
assert len({x['faqSource'] for x in aux})==1 and [x['match'] for x in aux]==[False]*8+[True]*8
print('T04 exact support title 0 → 12/12, 0 → 6/6 handbook links, 288 title and 288 FAQ layouts, auxiliary component 0 → 8/8')
reg=[]
for v in 'vne':
 r=load('k01-'+v+'1',v)
 k=[x for x in r if 'key' in x]
 assert len(k)==136 and len(set(x['key'] for x in k))==136
 assert Counter(x['n'] for x in k)=={0:16,1:72,2:32,4:16}
 assert Counter(len(x['examples']) for x in k)=={0:72,1:32,2:32}
 assert sum(x['details'] for x in k)==128 and sum(bool(x.get('line')) for x in k)==120
 assert all(x['stored']=='unchanged' and len(x['statusText'])==1 for x in k)
 assert Counter(x['guard'] for x in r if 'guard' in x)=={'revoked':4,'expired':4}
 assert all(x.get('status') in [None,'passed'] and not x.get('pageErrors') for x in r)
 focus=[m for x in k for m in x.get('focusDelta',{}).values()]
 assert len(focus)==24 and max(focus)<=2
 rights=load('rechte-'+v+'1',v,4)
 moves=[x for x in load('weg-'+v+'1',v) if 'key' in x]
 assert len(moves)==20 and all(x['status']=='passed' for x in moves+rights)
 reg.append((k,rights,moves))
 print(v,'K01 136/136, 8 grants, 4 roles, 20 response histories, 24 returns, max offset',max(focus))
for i in [1,2]:
 for before,after in zip(reg[0],reg[i]):
  dif=Counter(a for x,y in zip(before,after) for a in x if x[a]!=y[a])
  print('K01 change vs v',i,dif)
  assert set(dif)<= {'focusDelta','protectedHash'}
print('UTC',min(starts),max(ends))
