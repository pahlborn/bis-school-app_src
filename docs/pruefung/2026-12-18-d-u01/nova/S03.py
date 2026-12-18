from Auswertung import Path,collect,ids,versions,collections,csv,stages,nav
versions['s03']=('fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc','9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5')
prior=collect(sorted(Path('.').glob('s02-*/lauf.jsonl')),'s02')
new=collect(sorted(Path('.').glob('s03-*/lauf.jsonl')),'s03')
rows=[]
for id in ids:
 if 'end' not in new[id]:continue
 a,b=prior[id],new[id]
 for key in ['Start','A-B-A','ausstehend','BQ-3001','wiederholen','bestätigt','Extras','end']:
  if key not in a:
   assert key in ['BQ-3001','wiederholen'] and id.endswith('-stay')
   continue
  da,db=a[key]['data'],b[key]['data']
  assert {k:da[k] for k in da if k!='seq'}=={k:db[k] for k in db if k!='seq'},(id,key)
 p,q=a['storycap'],b['storycap']
 actions=q.get('actions',[])
 count=len(actions)
 assert bool(count)==('-390-32-' in id)
 if count:
  assert q['same'] and all(z['ok'] for z in b['switch']['result']) and all(z['back'] and z['correct'] for z in actions)
 row={'Fall':id,'Fundstelle_S02':p['fundstelle'],'Fundstelle_S03':q['fundstelle'],'Geometrie':p['m']==q['m'],'Pixel':p['data']==q['data'],'Treffer':q['m']['hits'],'Symbolpixel':q['data']['visible'],'Fehlpixel':q['data']['misses'],'Kontur_Text':q['data']['cross'],'Kontur_Symbol':q['data']['touching'],'Text_aktiv':q['data']['textHits'],'Aktionen':count,'Eingaben_gleich':actions==p['actions'] if count else '','Daten_gleich':True}
 for stage in stages:
  if stage not in a:continue
  old=a[stage]['view']['a'];cur=b[stage]['active']
  row[stage+'_Ziel_und_Rahmen']=old==cur
  row[stage+'_vollständig']=cur['whole']
 rows.append(row)
print('S03 Anzahl',len(rows))
for k in list(rows[0])[3:]:print(k,dict(collections.Counter(r.get(k) for r in rows)))
print('Aktionen',sum(r['Aktionen'] for r in rows),'Symbolpixel',sum(r['Symbolpixel'] for r in rows))
with open('S03.csv','w') as f:
 w=csv.DictWriter(f,fieldnames=rows[0]);w.writeheader();w.writerows(rows)
