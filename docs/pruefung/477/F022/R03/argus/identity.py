"""BQ #477 U02 R03 QP04 · independent invariant audit on Sentinel raw traces."""
import json,sys,hashlib
for path in sys.argv[1:]:
 raw=open(path,'rb').read()
 doc=json.loads(raw)
 assert doc['sha']=='671165a07a1c39c8d8b4f53a6c4981f429536c68'
 print(path,hashlib.sha256(raw).hexdigest())
 for case in doc['cases']:
  tr=case['trace'];mode=case['mode']
  print(case['lang'],mode,end=' ')
  def mark(s):return next(e for e in tr if e['event']==s)
  assert mark('before-create')['ids']==[]
  once=mark('before-close');assert once['open'] and len(once['ids'])==1
  final=tr[-1];ids=final['ids'];assert len(ids)==len(set(ids))
  prev=0
  for e in tr:
   assert prev<=e['count']==len(e['ids'])==(e['no'] or 0)
   assert e['ids']==ids[:e['count']]
   prev=e['count']
  enter=[e for e in tr if e['event']=='keydown' and e['key']=='Enter'][-1]
  assert enter['trusted'] and enter['ids']==once['ids'] and case['otherUnchanged']
  assert ('kind='+case['child']) in enter['route'] and ('kind='+case['child']) in final['route']
  if mode=='held':
   keys=[(e['event'],e['target'],e.get('repeat')) for e in tr[tr.index(once):] if e.get('key')=='Enter']
   assert keys[0]==('keydown','sheetClose',False) and keys[1]==('keydown','pWorksheet-numbers',True) and keys[2][0]=='keyup'
   print('repeat=true vor keyup',end=' ')
  print(enter['focus'],enter['route'],enter['open'],enter['ids'],'->',final['focus'],final['route'],final['open'],ids,end=' ')
  if len(ids)==1:
   assert case['created']==case['result']
   print('identisch')
  else:
   assert len(ids)==2 and enter['focusNode']==enter['sheet'] and final['open']
   print('zweite ID')
