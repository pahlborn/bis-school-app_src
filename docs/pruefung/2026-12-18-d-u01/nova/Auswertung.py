from pathlib import Path
import collections,json,csv,hashlib,itertools
versions={'vor':('0950d3b49ab1875939fa012a6770863e1f69c7dc','b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206'),'s02':('06bacfa5d22eb7e77a00e426e02053af611d12d8','19358a4717ea38a6b76e00b5a8c0f323fb474e369a4f3782edbc34d534214d25')}
def collect(files,version):
 out=collections.defaultdict(dict)
 for f in files:
  rows=[json.loads(line) for line in f.read_text().splitlines()]
  assert rows[0]['htmlhash']==versions[version][1] and rows[0]['digest']=='dea621780ef014e922cef6cd97cf6236a40aabcfc1ea5f985f2d1ff6dffc7ac7'
  for n,r in enumerate(rows[1:],2):
   assert 'error' not in r and not r.get('errors')
   if 'stage' in r:
    assert r['stage'] not in out[r['id']]
    out[r['id']][r['stage']]={**r,'fundstelle':str(f)+'#L'+str(n)}
   elif 'after' in r:
    print('Zurückweisung',f,r['before']['rejected'],r['after']['rejected'],r['details'],r.get('notice'))
    assert r['before']['rejected']==0 and r['after']['rejected']==1 and r['details'] and r['notice']
 return out
ids=['-'.join(pts) for pts in itertools.product(('de','en'),('light','dark'),('390','820','1280'),('32','24','16'),('retry','stay'))]
def nav(stage):
 v=stage['view'];a=v['a']
 return [a['tag'],a['top'],a['bottom'],v['y'],'ganz' if a['whole'] else 'außen' if a['bottom']<=0 or a['top']>=v['height'] else 'teilweise',a['focus']]
stages=['ausstehend','BQ-3001','retry','wiederholen','bestätigt']
def main():
 runs={v:collect(sorted(Path('.').glob(v+'-*/lauf.jsonl')),v) for v in versions}
 jobs=[id for id in ids if all('end' in runs[v][id] for v in versions)]
 print('Paare',len(jobs))
 table=[]
 for v in versions:
  for id in jobs:
   s=runs[v][id]
   for state in ['Start','A-B-A','ausstehend','BQ-3001','wiederholen','bestätigt','Extras','end']:
    if state not in s and id.endswith('stay') and state in ('BQ-3001','wiederholen'):continue
    data=s[state]['data']
    assert data['stored']==35 and data['rejected']==0 and data['child']=='A' and data['now']=='2026-12-18T22:00:00.000Z'
    assert data['done']==(0 if state in ['BQ-3001','wiederholen'] else 2)
    assert data['forecast']==(state in ['Start','bestätigt'])
   if id.endswith('retry'):assert s['ausstehend']['view']['a']['id']==s['BQ-3001']['view']['a']['id']
   for topic in ['storycap','abgleich']:
    r=s[topic];d=r['data'];m=r['m'];prev=runs['vor'][id][topic];a=r['actions']
    row={'Stand':v,'Fall':id,'Ziel':topic,'Beleg':r['fundstelle'],'Treffer_44x44':m['hits'],'Mittellinie':m['middle'],'Symbolpixel':d['visible'],'Verfehlt':d['misses'],'Kontur_Text':d['cross'],'Symbol_Text':d['intersects'],'Text_aktiv':d['textHits'],'Kontur_Symbol':d.get('touching',''),'Textrechtecke':len(m['nodes']),'Zeichenrechtecke':len(m['chars']),'Ueberstand':m['over'],'Nachbarabstand':m['gap'],'Ueberlauf':m['overflow'],'Fokus':m['focus'],'Kontur':m.get('ring',m['outline']),'Abstand':m.get('off',m['offset']),'Bild_ohne_Kontur_identisch':d['hashIdle']==prev['data']['hashIdle'],'Textbild_identisch':d['hashInk']==prev['data']['hashInk'],'Geometrie_identisch':all(m[k]==prev['m'][k] for k in ('x','y','w','h','scrollY','font','nodes','chars')),'Aktionen':len(a),'Fehler':' '.join(x['key'] for x in a if not(x['correct'] and x['back'])),'Schalter_unberuehrt':r['same'],'Beide_Nachbarn':all(x['ok'] for x in s['switch']['result']),'Stand_nachher':s['end']['data']['stored']}
    for stage in stages:
     if stage in s:row.update({stage+'_'+k:z for k,z in zip(['Ziel','oben','unten','Scroll','Kontur','Fokus'],nav(s[stage]))})
    table.append(row)
  print(v)
  for stage in stages:
   print(stage,collections.Counter((nav(runs[v][i][stage])[0],nav(runs[v][i][stage])[4],nav(runs[v][i][stage])[5]) for i in jobs if stage in runs[v][i]))
  for topic in ['storycap','abgleich']:
   list1=[r for r in table if r['Stand']==v and r['Ziel']==topic]
   print(topic,'voll',sum(x['Treffer_44x44']==1936 for x in list1),'Pixel',sum(x['Symbolpixel'] for x in list1),'Klicks',sum(x['Aktionen'] for x in list1),'Fehlpixel',sum(x['Verfehlt'] for x in list1))
   for key in ['Verfehlt','Kontur_Text','Symbol_Text','Text_aktiv','Kontur_Symbol','Textrechtecke','Zeichenrechtecke','Ueberlauf','Fokus','Kontur','Abstand','Bild_ohne_Kontur_identisch','Textbild_identisch','Geometrie_identisch','Fehler','Schalter_unberuehrt','Beide_Nachbarn']:
    print(key,dict(collections.Counter(x[key] for x in list1)))
 with open('Matrix.csv','w') as f:
  w=csv.DictWriter(f,fieldnames=table[0]);w.writeheader();w.writerows(table)
if __name__=='__main__':main()
