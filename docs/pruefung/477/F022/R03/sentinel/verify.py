"""Audit preserved R03-1 traces independently of the replayer's status."""
import json,sys
checks=[]
for f in ['first','held']:
 doc=json.load(open(f+'.json'))
 assert doc['sha']=='671165a07a1c39c8d8b4f53a6c4981f429536c68' and not doc['before'] and not doc['after']
 for c in doc['cases']:
  lang,mode=c['lang'],c['mode']
  events=c['trace']
  q=events[next(i for i,e in enumerate(events) if e['event']=='before-close'):]
  real=[e for e in q if e['event'] in ['keydown','keyup','click']]
  assert all(e['trusted'] for e in real)
  keys=[e for e in real if e.get('key') in ('Enter','Escape')]
  assert keys[0]['target']=='sheetClose' and keys[0]['open']
  assert keys[0]['count']==keys[0]['no']==1
  close=next(e for e in q if e['event']=='close' and e['target']=='sheetDlg')
  focus=next(e for e in q if e['event']=='focusin' and e['focus']=='pWorksheet-numbers')
  assert not close['open'] and not focus['open'] and close['t']<=focus['t']
  assert focus['focusNode']==focus['sheet']
  if mode=='early':
   forced=next(e for e in q if e['event']=='forced')
   assert forced['focus']=='pBack' and forced['t']<=close['t']
  if mode=='held':
   assert [(e['event'],e['repeat']) for e in keys]==[('keydown',False),('keydown',True),('keyup',False)]
  else:
   assert [e['event'] for e in keys]==['keydown','keyup','keydown','keyup']
  last=keys[-2]
  result=q[-1]
  assert c['otherUnchanged'] and not c['errors']
  assert all(e.get('selected')=='kid-north' for e in q)
  assert q[0]['ids']==last['ids']
  before=next(e for e in events if e['event']=='before-create')
  assert before['count']==0 and before['sheet']!=focus['sheet'] and before['focusNode']==before['sheet']
  if mode in ['normal','fast','escape']:
   assert last['focusNode']==last['back'] and last['target']=='pBack'
   assert result['maths'] and result['route'].split('?')[0]=='#eltern' and not result['open']
   assert c['created']==c['result'] and result['ids']==q[0]['ids']
   verdict='passed'
  elif last['target']=='pWorksheet-numbers':
   assert last['focusNode']==last['sheet'] and last['t']>=focus['t']
   assert result['route']==q[0]['route'] and result['open']
   assert result['no']==2 and len(set(result['ids']))==2 and result['ids'][:1]==q[0]['ids']
   assert any(e['event']=='click' and e['target']=='pWorksheet-numbers' for e in real)
   verdict='failed' if mode=='held' else 'passed'
  else:
   verdict='inspect timing'
  checks.append(dict(lang=lang,mode=mode,verdict=verdict,firstID=keys[0]['ids'][0],finalIDs=result['ids'],target=last['target']))
print(json.dumps(checks,indent=2))
assert len(checks)==14
