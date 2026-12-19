from Auswertung import Path,collect,csv
rows=[]
for stand in ['vor','s02']:
 cases=collect([Path('lesen-'+stand+'/lauf.jsonl')],stand)
 assert len(cases)==15
 for id,s in cases.items():
  a,b=s['vor'],s['nach']
  v,n=a['view'],b['view']
  assert a['text']==b['text'] and a['data']['stored']==b['data']['stored']==35
  assert not a['data']['forecast'] and b['data']['forecast'] and b['data']['done']==2 and b['data']['rejected']==0
  assert a['data']['now']==b['data']['now'] and a['data']['child']==b['data']['child']=='A'
  if id.endswith('anfang'):assert v['y']==n['y']==0
  if id.endswith('ende'):assert v['y']==v['max'] and n['y']==n['max']
  row={'Stand':stand,'Fall':id,'Vor':a['fundstelle'],'Nach':b['fundstelle'],'Text':a['text'],'Ziel':v['a']['tag'],'Folgeziel':n['a']['tag'],'vor_eigener_Bewegung':s['vor-wechsel']['view']['y'] if 'vor-wechsel'in s else ''}
  for typ,vals in [('ScrollY',[v['y'],n['y']]),('Grenze',[v['max'],n['max']]),('DokumentY',[v['first']['docY'],n['first']['docY']]),('FensterY',[v['first']['top'],n['first']['top']]),('KarteY',[v['card']['top'],n['card']['top']])]:
   row.update({typ+'_'+key:z for key,z in zip(['vor','nach','Delta'],vals+[vals[1]-vals[0]])})
  rows.append(row)
with open('Leseposition.csv','w') as f:
 w=csv.DictWriter(f,fieldnames=row);w.writeheader();w.writerows(rows)
