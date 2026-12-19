import json
print('| Sprache | Fall | Schließen bis close / Rückfokus / nächstes Enter (ms) | Enter-Ziel | Blätter zuletzt |')
print('| --- | --- | --- | --- | --- |')
for f in ['first','held']:
 for r in json.load(open(f+'.json'))['cases']:
  trace=r['trace']
  q=trace[next(i for i,e in enumerate(trace) if e['event']=='before-close'):]
  t=next(e['t'] for e in q if e['event']=='keydown')
  def elapsed(kind,focus=None):
   return next((str(round(e['t']-t,1)) for e in q if e['event']==kind and (focus is None or e['focus']==focus)),'–')
  key=[e for e in q if e['event']=='keydown' and e.get('key')=='Enter'][-1]
  print('|',r['lang'],'|',r['mode'],'|',elapsed('close'),'/',elapsed('focusin','pWorksheet-numbers'),'/',round(key['t']-t,1),'|',key['target'],'|',', '.join(q[-1]['ids']),'|')
