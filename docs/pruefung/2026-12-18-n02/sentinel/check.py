"""Check an archive or a fresh run. The duplicate fixture correction replaces three invalid cases."""
import collections,gzip,hashlib,json,pathlib,sys
assert __debug__
root=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path(__file__).parent
pins={
'z04':('3a5e15401c66ed22aaa2e739878d5840c6224bcd','2db7555f21919b49ea045271b69d63282063c96a7604067412ef1d9a9ab7c86c'),
'z05':('492a1801f14191a1ca708602b54a31200a5239c8','4eb4c51f2d784a30b25f08fae96edfc626c0c23910b48a4701fd195a7256cdda'),
'z06':('153e918ff99ae3b8e1a2752ac1da6b0c8be80a8e','acb5ab9cb12e8907bc99bda196785f09fa0fcab62ac2d5a1854114b96ca6bb97'),
'z01':('0950d3b49ab1875939fa012a6770863e1f69c7dc','b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206'),
      'z03':('6a1a20462814e1e2db6bd4ca51d77344257bd3f2','81c366f22a2463d66bdcd473ab6e0d2d59415f8dd55c6b4368e6a27a1ebef662'),
      'z02':('4443df5bba30edada457e6c7917edb157ef836ac','cf501ea6ccd63ef16e130b5a1c2d98cde5c20c3da15f90c1ec782ed95a279780')}
starts=[];ends=[];allsets={};figs=set()
def load(key):
 folder=root/side
 src=folder/(key+'-'+mode+'.jsonl')
 with (src.open() if src.exists() else gzip.open(str(src)+'.gz','rt')) as f:
  h,*r,t=map(json.loads,f)
 assert (h['pin'],h['digest'])==pins[side] and h['frozen']==t['end'] and h['bauart']==mode
 assert t['rows']==len(r) and t['failures']==sum(x['status']=='failed' for x in r)
 assert t['exit']==(1 if t['failures'] else 0)
 for x in r:
  if side not in ('z01','z06','ax','s02'): continue
  for v in x.get('images',{}).values():figs.add(v)
  for k in ['list','image','pixels']:
   if isinstance(x.get(k),str):figs.add(x[k])
 starts.append(h['at']);ends.append(t['at'])
 return r
selected=sorted(pins)
if len(sys.argv)>2:selected=sys.argv[2:]
for side in selected:
 for mode in ['live','test']:
  f,g,m,t=[load(n) for n in ('first','grade2','merge2','turn')]
  if side=='z01' and ((root/side/('dupe-'+mode+'.jsonl.gz')).exists() or (root/side/('dupe-'+mode+'.jsonl')).exists()):
   t=t[:-9]+load('dupe')
  assert [len(x) for x in [f,g,m,t]]==[22,9,11 if mode=='live' else 35,54]
  rows={(z,x['test'],x['step']):x for z,y in zip('fgmt',[f,g,m,t]) for x in y}
  assert len(rows)==96+(24 if mode=='test' else 0)
  counts=collections.Counter(x['status'] for x in rows.values())
  print(side,mode,len(rows),dict(counts))
  allsets[side,mode]=rows
  if side!='z01':
   assert counts['passed']==len(rows)
   assert all(x.get('siblingUnchanged',True) for x in f)
   assert all(not x.get('answers') for x in m)
   for x in m:
    if x['step']=='resend':assert x['received']==x['unique']==18
    if x['step']=='match':
     assert len(x['sheets'])==len(x['due'])==2
     assert len(x['attempts'])==(2 if x['test'].endswith('-legacy') else 4)
   checks=load('code');assert len(checks)==13 and all(x['status']=='passed' for x in checks)
   late=load('late')
   assert len(late)==(8 if mode=='live' else 11)
   if side>='z03':assert all(x['status']=='passed' for x in late)
   print('  + code',len(checks),'+ late',len(late),dict(collections.Counter(x['status'] for x in late)))
  if side>='z03':
   dialogue=load('tab');assert len(dialogue)==1
   if mode=='test':
    restore=load('restore2');assert len(restore)==4
    if side>='z04':assert all(x['status']=='passed' for x in restore)
    print('  + restore',dict(collections.Counter(x['status'] for x in restore)))
   if side>='z04':
    tabraw=load('tabraw');assert len(tabraw)==4
    for x in tabraw:
     assert x['while']['child']['raw']==x['while']['reader']['raw']
     if mode=='test':
      assert x['while']['reader']['raw']['attempts']==None
      assert sum(e[1]=='sheet_result' for e in x['while']['reader']['raw']['events'])==1
     if side=='z06':
      assert x['while']['reader']['raw']==x['after']['observer']['raw']
      assert x['reloaded'][0]==['no'] and len(x['reloaded'][1])==1
    dialogue+=tabraw
    print('  + tabs',dict(collections.Counter(x['status'] for x in dialogue)))
   if side=='z06':
    assert all(x['status']=='passed' for x in dialogue)
    focus=load('focus');assert len(focus)==5 and all(x['status']=='passed' for x in focus)
    print('  + focus',len(focus))
for mode in ['live','test']:
 before=allsets['z01',mode];after=allsets['z06',mode]
 assert set(before)==set(after)
 assert sum(x['status']=='failed' for x in before.values())==(22 if mode=='live' else 36)
 for k,x in before.items():
  y=after[k]
  for field in ('bad','correct','task','times','seed','want','n','increments','order'):
   assert x.get(field)==y.get(field)
  if k[2]=='create':
   assert x['tasks']==y['tasks'][:len(x['tasks'])]
  if mode=='test' and k in [('m',o,'help-'+l) for o in ['AB','BA'] for l in ['en','de']]:
   assert x['answers']==['346']
 print(mode,'paired inputs confirmed')
images=[p for d in selected if d in ('z01','z06') for p in (root/d).glob('*.png')];assert figs=={hashlib.sha256(p.read_bytes()).hexdigest() for p in images}
print('Image files',len(images),'UTC',min(starts),max(ends))

if (root/'ax').is_dir():
 side='ax'; pins[side]=('b189a8e51f0d7e352d37032bd6920dbaf105e973','9b48a0e215a3d645e0dc1dcfa2f12b1b300fa41b51dda3d47a896a155d4555ce')
 figs.clear()
 for mode in ['live','test']:
  x=load('ax');y=load('tabraw');assert len(x)==7 and len(y)==4 and all(z['status']=='passed' for z in x+y)
  assert all(k['while']['reader']['raw']==k['after']['observer']['raw'] for k in y)
 assert {hashlib.sha256(p.read_bytes()).hexdigest() for p in (root/'ax').glob('*.png')}==figs
 print('AX appendix 22/22',max(ends))
if (root/'s02').is_dir():
 side='s02';pins[side]=pins['ax'];figs.clear()
 for mode in ['live','test']:
  f,g,l,t,r=[load(n) for n in ('first','grade2','late','tab','tabraw')]
  assert list(map(len,(f,g,l,t,r)))==[22,9,8 if mode=='live' else 11,1,4]
  assert all(x['status']=='passed' for x in f+g+l+t+r)
  for x in r:
   assert x['initial']['parent']['raw']==x['initial']['child']['raw']==x['initial']['observer']['raw']
   assert x['while']['child']['raw']==x['while']['reader']['raw']==x['after']['observer']['raw']
  for x in f:
   other=allsets['z06',mode]['f',x['test'],x['step']]
   for field in ('tasks','times','actual','expected','reviews'):
    assert x.get(field)==other.get(field)
 assert {hashlib.sha256(p.read_bytes()).hexdigest() for p in (root/'s02').glob('*.png')}==figs
 print('S02 UI 91/91',max(ends))
 for item in ('sync-first','sync-proof','sync'):
  path=root/'s02'/(item+'.jsonl')
  if not path.exists() and item!='sync':continue
  rows=[json.loads(line) for line in path.read_text().splitlines()]
  assert rows[0]['pin']==pins[side][0] and rows[-1]['exit']==0
  assert hashlib.sha256((pathlib.Path(__file__).parent/(item+'.mjs')).read_bytes()).hexdigest()==rows[0]['script']
  labels={x['label']:x for x in rows if 'label'in x}
  b,r,f,a,d,h=[labels[k] for k in ('base','401','accepted','rejected-event','details','history')]
  if item!='sync-first':assert b['status']['state']=='bestaetigt' and b['ids']==labels['initial']['ids']
  for x in (b,f,h):
   assert x['done']==x['imported']==x['stored']==16 and x['profiles']==4 and not x['rejected'] and x['displayed']
  assert b['ids']==r['ids']!=f['ids']==a['ids']==d['ids']==h['ids']
  assert r['responses']['401'] and r['reconnect'] and r['error']=='zugang'
  assert b['status']['last']==r['status']['last']<f['status']['last']==a['status']['last']<h['status']['last']
  assert a['done']==15 and a['rejected']==d['details']==1 and a['link'] and h['details']==0 and h['archive']==['format']
  for x,y in zip([x for x in rows if x.get('label')=='pending'],[b,r,f],strict=True):
   assert x['held'] and x['status']['busy'] and not x['displayed'] and x['ids']==y['ids'] and x['seq']==y['seq']
  print(item,'sync states confirmed',rows[-1]['at'])
