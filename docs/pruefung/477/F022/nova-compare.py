"""Vergleicht zwei Läufe von nova.mjs, pflegt CSV und Bildauswahl."""
from pathlib import Path
import json,csv,shutil,hashlib,collections
selected=set("""
de-390-150-dark-child
en-820-100-light-focus
de-390-100-light-glance
en-390-150-dark-subject
de-820-150-light-legend
de-390-150-dark-none
de-1280-100-light-open
en-390-150-dark-open-proof
de-1280-100-light-reached
de-390-150-light-reached-proof
de-1280-100-light-held
de-390-150-dark-held-proof
en-820-150-dark-practice
de-390-100-light-faq
en-1280-150-dark-faq
en-820-100-light-manual
de-390-150-dark-manual
en-1280-100-light-teacher
en-820-100-dark-topics
de-390-150-dark-topics
""".split())
dest=Path('nova-bilder');dest.mkdir(exist_ok=True)
def digest(file):
 return hashlib.sha256(file.read_bytes()).hexdigest()
summary=collections.Counter();cases=[];meta=set();saved=set()
for lang in ('de','en'):
 def stage(key):
  raw=json.loads(Path('nova-'+key,lang+'.json').read_text())
  assert raw['end']==digest(Path('nova-original' if key=='alt' else 'app','index.html'))
  if raw['sha']!=raw['end']:
   # Nur für die ursprüngliche DE-Aufnahme. Neue Gesamtläufe lesen einen einzigen Stand.
   assert key=='neu' and lang=='de' and raw['sha']=='37c393581e0f4b674f7cfa94dcf970aa7415b2ebed8ea6c4beddfd5c2f06620d'
   html=Path('app/index.html').read_text()
   before=html.replace('zusätzlich geübt wird.`:`<p>${goalSymbol', 'zusätzlich geübt wird.</p>`:`<p>${goalSymbol').replace('e is currently active.`} <a class=', 'e is currently active.</p>`}<p><a class=')
   assert hashlib.sha256(before.encode()).hexdigest()==raw['sha']
   patch=Path('nova-faq/de.json')
   if not patch.exists():raise SystemExit('DE-FAQ-Nachlauf steht noch aus')
   ext=json.loads(patch.read_text())
   assert ext['sha']==ext['end']==raw['end'] and not ext['errors'] and ext['fixture']==raw['fixture'] and ext['browser']==raw['browser']
   changes={r['id']:r for r in ext['rows']}
   assert len(changes)==12 and set(changes)=={r['id'] for r in raw['rows'] if r['role']=='faq'}
   for r in raw['rows']:
    if r['role']=='faq':
     r.update(changes[r['id']]);r['origin']='nova-faq';r['newsha']=ext['sha']
  assert not raw['errors'] and len(raw['rows'])==216 and raw['lang']==lang and raw['stage']==key
  meta.add((raw['browser'],raw['fixture']))
  return raw['sha'],{d['id']:d for d in raw['rows']}
 alt,a=stage('alt');neu,b=stage('neu')
 assert len(meta)==1 and len(b)==216 and a.keys()==b.keys()
 print(lang,alt,neu,meta)
 for k,r in b.items():
  q=a[k];icons=r['icons'];issue=[]
  assert (r['width'],r['font'],r['theme'])==(q['width'],q['font'],q['theme'])==(r['width'],('24px' if r['z']==150 else '16px'),r['t'])
  spacing=r.get('spacing',{})
  if q['overflow'] or r['overflow']:
   if spacing and spacing['overflow']=='visible' and spacing['gap']>0 and not q['overflow'] and len(r['overflow'])==1 and r['overflow'][0][:2]==['SPAN','']:
    summary['Innenmaß']+=1
   else:issue.append('Breite')
  expected={'child':'open','glance':'open','subject':'open','teacher':'held','none':'','focus':'','child-held':'','open':'open','reached':'reached','held':'held','manual':'open held','faq':'open held','legend':'open held','topics':'open held'}
  role=r['role']
  de=lang=='de'
  if role in ('faq','manual') and any(not i['hidden'] for i in icons):issue.append('Wiederholung')
  if role in ('topics','faq','manual') and not de and not all(s in r['text'] for s in ('Learning goal not yet confirmed in this topic.','Learning goal confirmed in this topic.')):issue.append('US-Wortlaut')
  if role in ('topics','faq','manual') and de and not all(s in r['text'] for s in ('Lernziel noch nicht in diesem Thema bestätigt.','Lernziel in diesem Thema bestätigt.')):issue.append('Themenlegende')
  if role.endswith('-proof') and [i['state'] for i in icons]!=[role[:-6]]:issue.append('Nachweis')
  if role in ('manual','faq') and not all(s in r['text'] for s in (('4.605','600','5 der nächsten 6') if de else ('4,605','600','5 of the next 6'))):issue.append('Hilfe')
  if role=='reached-proof' and not all(s in r['text'] for s in (('28.11.2026','0 von 6 bearbeitet','Für die Bestätigung genügen 5 von 6 ohne erfasste Hilfe.') if de else ('Nov 28, 2026','0 of 6 completed','Confirmation requires 5 out of 6 with no recorded help.'))):issue.append('Zähler')
  if role=='held-proof' and not all(s in r['text'] for s in (('28.11.2026','04.12.2026','Gehalten · 5 von 6') if de else ('Nov 28, 2026','Dec 4, 2026','Held · 5 of 6'))):issue.append('Bestätigung')
  if role in expected and set(i['state'] for i in icons)!=set(expected[role].split()):issue.append('Status')
  if role in ('open','reached','held','teacher','none') and len(r['line'])!=int(role!='none'):issue.append('Zeile')
  for line,margin,height,bold in r['line']:
   if margin!='12px' or not bold:issue.append('Typografie')
  for i in icons:
   summary[i['state']]+=1
   if i['size']!=[22,22] or not i['match']:issue.append('SVG')
   if i['hidden']:
    summary['dekorativ']+=1
    if i['label']:issue.append('Doppelname')
   elif i['label'] and i['role']=='img' and i['label'] in r['ax']:summary['Name']+=1
   else:issue.append('AX')
  files=[]
  for key,entry in [('alt',q),('neu',r)]:
   orig=Path(entry.get('origin','nova-'+key),entry['file']);assert digest(orig)==entry['hash']
   name=''
   if k in selected:
    name=k+'-'+key+'.png';shutil.copyfile(orig,dest/name);saved.add(k)
   files.append(name)
  summary['gleich' if r['hash']==q['hash'] else 'geändert']+=1
  if issue:print(k,issue,r['overflow'],r['line'])
  cases.append([k,lang,r['width'],r['z'],r['theme'],role,*q['size'],*r['size'],q['hash'],r['hash'],*files,' '.join(i['state'] for i in icons),sum(i['hidden'] for i in icons),' | '.join(i['label'] for i in icons if i['label']),str(r['line']),str(q['overflow']),str(r['overflow']),' '.join(r['text'].split()) if role in ('legend','topics') else '',str(spacing),','.join(issue) or 'OK',alt,r.get('newsha',neu)])
assert saved==selected
with (dest/'vergleich.csv').open('w',newline='') as f:
 w=csv.writer(f,lineterminator='\n');w.writerow('Fall Sprache Breite TextProzent Modus Ansicht AltB AltH NeuB NeuH AltSHA256 NeuSHA256 AltPNG NeuPNG SVGStatus Dekorativ Namen Zielzeile ÜberbreiteAlt ÜberbreiteNeu Legendentext Symbolfeld Prüfsignale AltHTML NeuHTML'.split());w.writerows(cases)
history=[]
for lang in ('de','en'):
 source=Path('nova-historie')
 report=source/(lang+'.json')
 assert report.exists(), 'Historienprüfung ausstehend'
 data=json.loads(report.read_text())
 assert data['sha']==data['end']==neu and data['link'] and not data['errors'] and len(data['rows'])==2
 for r in data['rows']:
  src=source/r['file']
  assert not r['icons'] and not r['overflow'] and not r['line'] and digest(src)==r['hash']
  shutil.copyfile(src,dest/src.name)
  history.append([lang,r['role'],src.name,r['hash'],neu,'OK'])
if history:
 assert len(history)==4
 with (dest/'historie.csv').open('w',newline='') as f:
  w=csv.writer(f,lineterminator='\n');w.writerow('Sprache Fall PNG SHA256 HTML Absatzlink'.split());w.writerows(history)
(dest/'SHA256SUMS').write_text(''.join(f'{digest(file)}  {file.name}\n' for file in sorted(dest.iterdir()) if file.suffix in ('.png','.csv')))
print(summary,len(cases),len(saved))
