from Auswertung import Path,versions,hashlib,collections,json,csv
import gzip
dest=Path('menue')
dest.mkdir(exist_ok=True)
table=[]
for version,folder in [('vor','menu'),('s02','S02/menu')]:
 source=Path('../../sentinel/abgabe')/folder
 p=source/'runs.json.gz'
 data=json.loads(gzip.decompress(p.read_bytes()))
 assert data['end'] and (data['before']['head'],data['before']['html'])==versions[version]
 print(version,p,hashlib.sha256(p.read_bytes()).hexdigest())
 for img in source.glob('de-390-32-light-during-keyboard-delta-*.png'):
  target=dest/(version+'-'+img.name.split('-')[-1])
  target.write_bytes(img.read_bytes())
  print(target,hashlib.sha256(img.read_bytes()).hexdigest())
 for r in data['rows']:
  seq={s['tag']:s for s in r['states']}
  start,arrive,end=[seq[tag] for tag in ['started','arrived','done']]
  a,b=start['active'],arrive['active']
  assert start['data']['n']==4 and arrive['data']['n']==5 and arrive['data']['delta']==1 and start['data']['base'] and arrive['data']['base']
  assert start['child']==arrive['child'] and start['route']==arrive['route']
  row={'Stand':version,'Fall':r['id'],'Ziel_vorher':a['id'],'Ziel_nachher':b['id'],'Knoten_gleich':a['node']==b['node'],'Kontur_gleich':a['ring'] and b['ring'] and a['css']==b['css'],'Y_vorher':a['y'],'Y_nachher':b['y'],'unten_vorher':a['bottom'],'unten_nachher':b['bottom'],'Position_gleich':all(a[k]==b[k] for k in ['x','y','bottom','right']),'Sichtbar':b['visible'],'Treffer':all(b['hit']),'Route_nach_Enter':end['route'],'Kontur_nach_Enter':end['active']['ring'],'Sichtbar_nach_Enter':end['active']['visible']}
  table.append(row)
 for k in list(row)[2:6]+list(row)[10:]:
  print(k,dict(collections.Counter(e[k] for e in table if e['Stand']==version)))
with open('Menue.csv','w') as f:
 w=csv.DictWriter(f,fieldnames=row);w.writeheader();w.writerows(table)
