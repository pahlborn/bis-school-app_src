import json,sys
for f in sys.argv[1:]:
 print(f)
 print('scenario phase scroll max #kSync cardY cardH topicY whereY active date revision cardText sha')
 for line in open(f):
  r=json.loads(line)
  if 'failure' in r: print(r)
  if 'phase' not in r or 'trace' not in r: continue
  if r['phase'] in ['confirmed-A','select-B','return-A','initial']: continue
  print(r['scenario'],r['phase'],r['y'],r['max'],round(r['status'][4],2),round(r['card'][1],2) if r['card'] else '-',round(r['card'][4],2) if r['card'] else '-',round(r['topic'][1],2) if r['topic'] else '-',round(r['where'][1],2) if r['where'] else '-',r['active'],r['clock'][11:19],r['revision'][:6],(r.get('cardText') or '')[:6])
