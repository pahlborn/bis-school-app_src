import gzip,hashlib,json,pathlib,sys
assert __debug__
root=pathlib.Path(__file__).parent
orig=root.parent/'abgabe'
src=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else root/'samples'
fields={'s03':('8ceb8e0747b58b23d9ce3e508ae632ff5c196e34','5156d6be55848655cb113a4f86e78f4a4ffbc67a83b293f573e08a56c470d8c5'),
'probe':('7f35de65d8d64ca7f614283eef71fc69f88b3221','9e8f9741df10718c3ab8258986ca9be3877d438d9e821eb33f6c2c52a9729909'),
'end':('ae4821068a2dbf5d3fbf6886173398e76c2f954c','c8f723f4e5f4833f5828377bdeef53261bae1cf3a13ca0e7a8957bd4d5e5ee48')}
sha=lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
def load(key):
 return list(map(json.loads,(src/(key+'.jsonl')).read_text().splitlines()))
figs=set()
def browser(key,revision,script,total,failures=0):
 h,*r,t=load(key)
 assert (h['pin'],h['frozen'])==fields[revision] and h['frozen']==t['end']
 assert h['runner']==sha(orig/'qa.mjs') and h['script']==sha(script)
 assert t['rows']==len(r)==total and t['failures']==sum(x['status']=='failed' for x in r)==failures
 assert t['exit']==int(failures>0)
 for x in r:
  for f in ('image','childImage','pixels'):
   if x.get(f):figs.add(x[f])
 print(key,'pass',total-failures,'fail',failures,'UTC',h['at'],t['at'])
 return r
def pair(left,right):
 for x,y in zip(left,right,strict=True):
  for k in ('test','step','input','expected','task','times','bad','correct','seed','answers','examples','general','want','first','right','statusText','earlier','n','increments','retained','retainedAttempt','count','order','received','unique'):
   assert x.get(k)==y.get(k),(k,x.get('test'))
for key in ('reuse-s03','reuse-probe'):
 if (src/(key+'.jsonl')).exists():
  h,*r,t=load(key)
  assert t['exit']==2 and 'Timeout' in t['error'] and h['script']==sha(root/'reuse.mjs')
r=browser('ready-s03','s03',root/'reuse-ready.mjs',49,30)
v=browser('ready-probe','probe',root/'reuse-ready.mjs',49)
f=browser('ready-end','end',root/'reuse-ready.mjs',49)
pair(r,v);pair(v,f)
g=browser('equal-probe','probe',root/'equal.mjs',28,12)
j=browser('equal-end','end',root/'equal.mjs',28)
pair(g,j)
for x in r+g:assert (x['test'] in ['unique','retransmit'] or x['step']=='greeting')==(x['status']=='passed')
for x in f+j:
 if x['step'] in ('sheet_discarded','sheet_result'):assert x['equal']
for mode in ('live','test'):
 for key,script,total in [('turn','turnover',54),('merge2','merge',11 if mode=='live' else 35)]:
  with gzip.open(orig/'s03'/(key+'-'+mode+'.jsonl.gz'),'rt') as file:h,*before,t=map(json.loads,file)
  for tag,code in [('','probe'),('-end','end')]:
   now=browser(key+tag+'-'+mode,code,orig/(script+'.mjs'),total)
   pair(before,now)
   for x in now:
    if x['step']=='resend':assert x['unique']==x['received']==18
    if x['step']=='match':
     assert len(x['sheets'])==len(x['due'])==2
     assert len(x['attempts'])==(2 if x['test'].endswith('-legacy') else 4)
for tag,code,script in [('','probe','sync-s04'),('-end','end','sync-end')]:
 h,_,*r,t=load('sync'+tag)
 assert (h['pin'],h['start'])==fields[code] and h['script']==sha(root/(script+'.mjs')) and t['exit']==0
 i,b,w1,u,w2,c,w3,a,d,f=r
 assert i['ids']==b['ids']==u['ids']!=c['ids']==a['ids']==d['ids']==f['ids']
 for w,x in [(w1,b),(w2,u),(w3,c)]:
  assert w['held'] and w['status']['busy'] and not w['displayed'] and w['seq']==x['seq'] and w['ids']==x['ids']
 assert u['responses']['401'] and u['reconnect'] and u['error']=='zugang'
 assert b['status']['last']==u['status']['last']<c['status']['last']==a['status']['last']<f['status']['last']
 for x in (b,c,f):
  assert x['status']['state']=='bestaetigt' and x['done']==x['stored']==x['imported']==16 and x['profiles']==4 and not x['rejected']
 assert a['done']==15 and a['rejected']==d['details']==1 and a['link'] and f['details']==0 and f['archive']==['format']
 order=load('order'+tag)
 assert order[0]['pin']==h['pin'] and order[-1]['exit']==0 and len(order)==19 and all(x['reads']==1 for x in order[2:-1])
 print('sync and order',code,'ok')
s=load('snapshots-probe');e=load('snapshots-end')
assert s[0]['snap']==e[0]['snap'] and s[-1]['failures']==2 and e[-1]['failures']==0
assert len(s)==len(e)==10 and all(a['input']==b['input'] and a['want']==b['want'] and b['ok'] for a,b in zip(s[1:-1],e[1:-1]))
assert figs=={sha(p) for p in src.glob('*.png') if not p.name.startswith('reuse-')}
print('paired snapshots and screenshot hashes OK')
