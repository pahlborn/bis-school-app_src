from pathlib import Path
import json
def load(f): return json.loads(f.read_text())
for w in ('390','1024'):
 start=load(Path('runs/before2/'+w+'-start.json'))
 assert start==load(Path('runs/after/'+w+'-start.json'))
 for run in ['before2','after','extra2']:
  n=0
  for f in Path('runs/'+run).glob(w+'-*.json'):
   d=load(f)
   if not isinstance(d,dict) or 'childData' not in d:continue
   n+=1
   assert d['childData']==start['childData'],f
   if 'text' not in d:continue
   assert d['width']==int(w) and not d['errors'] and d['now']=='2026-12-22T12:00:00.000Z',f
   assert d['parentAccess'] and d['role']=='parent' and not d['preview']
   if 'removed' in f.name:assert d['kid']==None and 'Problem Solver' not in d['text']
   elif run!='before2':
    assert d['owner'] and d['ns']=='p_'+d['kid'] and ('kind='+d['ns']) in d['hash'],f
    assert ('data-selected-child="'+d['kid']+'"') in d['body'],f
    if d['kid']=='leo': assert 'Problem Solver' not in d['text'] and 'Mia' not in d['text'],f
   if 'rejected' in f.name:assert d['rejected']==1 and 'Problem Solver' in d['text']
   if 'entry-' in f.name:assert ('pManualBadges' in d['body'])==(run=='after')
  print(w,run,n)
