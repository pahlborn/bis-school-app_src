import gzip,hashlib,json,pathlib,sys
assert __debug__
root=pathlib.Path(__file__).parent
src=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else root/'s03'
pin='8ceb8e0747b58b23d9ce3e508ae632ff5c196e34'
digest='f39ef55ef1fd461fe569b427b780e99ebd1a6fb3ee8cf58462f8d1627cd9b774'
freeze='5156d6be55848655cb113a4f86e78f4a4ffbc67a83b293f573e08a56c470d8c5'
sha=lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
def load(folder,key):
 f=folder/(key+'.jsonl')
 with (f.open() if f.exists() else gzip.open(str(f)+'.gz','rt')) as handle:
  return list(map(json.loads,handle))
order=load(src,'order')
assert len(order)==19 and order[-1]['exit']==0 and all(x['pin']==pin for x in order[:2])
bundles={x['bauart']:x['bundle'] for x in order[:2]}
assert [x['present'] for x in order[:2]]==[False,True]
assert [x['definition'] for x in order[:2]]==[False,True]
for x in order[2:-1]:
 assert x['conflict']==(x['mode'] in ['changed','base'])
 assert x['reads']==int(x['mode']!='none')
print('ordering, restoration, lazy reads',len(order)-3)
scripts={'first':'sheets-s02','turn':'turnover','merge2':'merge','late':'late-s02','restore2':'restore2'}
figs=set();starts=[];ends=[]
for mode in ('live','test'):
 count=0
 for name,script in scripts.items():
  if mode=='live' and name=='restore2':continue
  key=name+'-'+mode
  h,*rows,t=load(src,key)
  assert h['pin']==pin and h['frozen']==t['end']==freeze and h['digest']==digest and h['bundle']==bundles[mode]
  assert h['runner']==sha(root/'qa.mjs') and h['script']==sha(root/(script+'.mjs'))
  assert t['rows']==len(rows) and t['failures']==t['exit']==0
  starts.append(h['at']);ends.append(t['at'])
  for ref in (['z06','s02'] if name in ['first','late'] else ['z06']):
   b,*past,u=load(root/ref,key)
   assert b['clock']==h['clock'] and b['bauart']==h['bauart']==mode
   assert b['browser']==h['browser'] and b['playwright']==h['playwright']
   for x,y in zip(rows,past,strict=True):
    for k in ('test','step','status','task','tasks','times','bad','correct','seed','answers','examples','general','want','first','right','statusText','earlier','n','increments','retained','retainedAttempt','count','order','received','unique','target','original','incoming','actual','expected','reviews','siblingUnchanged'):
     assert x.get(k)==y.get(k),(name,ref,k,x['test'],x['step'])
  for x in rows:
   assert x['status']=='passed'
   if x['step']=='resend':assert x['received']==x['unique']==18
   if x['step']=='match':
    assert len(x['sheets'])==len(x['due'])==2
    assert len(x['attempts'])==(2 if x['test'].endswith('-legacy') else 4)
   for v in x.get('images',{}).values():figs.add(v)
   for k in ['list','image','pixels']:
    if isinstance(x.get(k),str):figs.add(x[k])
  count+=len(rows)
  print(mode,name,len(rows))
 print(mode,'paired rows',count)
assert figs=={sha(p) for p in src.glob('*.png')}
print('UI evidence',len(list(src.glob('*.png'))),'time',min(starts),max(ends))
h,b,*states,t=load(src,'sync')
assert h['pin']==pin and h['start']==freeze and h['script']==sha(root/'sync-s03.mjs') and t['exit']==0
init,base,w1,err,w2,confirmed,w3,rejected,details,clean=states
assert all(x['errors']==0 for x in states)
assert init['ids']==base['ids']==err['ids']!=confirmed['ids']==rejected['ids']==details['ids']==clean['ids']
assert base['status']['last']==err['status']['last']<confirmed['status']['last']==rejected['status']['last']<clean['status']['last']
for s in (base,confirmed,clean):
 assert s['done']==s['stored']==s['imported']==16 and s['profiles']==4 and not s['rejected'] and s['status']['state']=='bestaetigt'
for w,x in [(w1,base),(w2,err),(w3,confirmed)]:
 assert w['held'] and w['status']['busy'] and not w['displayed'] and w['ids']==x['ids'] and w['seq']==x['seq']
assert err['responses']['401'] and err['reconnect'] and err['error']=='zugang'
assert rejected['done']==15 and rejected['rejected']==details['details']==1 and rejected['link'] and clean['details']==0 and clean['archive']==['format']
print('Confirmed, withheld, 401, accepted, rejected, opened, history',t['at'])
