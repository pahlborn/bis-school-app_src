import csv,json,hashlib,os
from pathlib import Path
src=Path('nova')
def read(kind):
 return json.loads(Path('nova-'+kind+'.json').read_text())
a=read('app')
assert a['source']==hashlib.sha256(Path('app/index.html').read_bytes()).hexdigest()
r12,r13=[read(k)['cases'] for k in ('r12','r13')]
assert len(r12)==len(r13)==80
assert len(a['cases'])==96
def norm(x):return ' '.join(x.split())
def size(x):return '×'.join(map(str,x['size']))
fails=[]
images={}
def image(name):
 path=src/name
 digest=hashlib.sha256(path.read_bytes()).hexdigest()
 canonical=images.setdefault(digest,name)
 if canonical!=name:path.unlink()
 return canonical
with (src/'vergleich.csv').open('w',newline='') as f:
 out=csv.writer(f,lineterminator=chr(10))
 out.writerow(['Fall','R07.12 px','R07.13 px','App px','Δ Höhe App zu R07.13 px','Beispiele im DOM','Status px App','Prüfhinweise','R07.12','R07.13','App'])
 for id,ref in r13.items():
  prev=r12[id];app=a['cases'][id];lang,width,name,scene,state=id.split('-')
  errors=[]
  for label,x in [('R12',prev),('R13',ref),('App',app)]:
   if x['overflow']:errors.append(label+' Breite '+str(x['overflow']))
   if not x['status'] or min(x['status'])<1:errors.append(label+' Status')
   if x['count']!=dict(odd=1,clock=1,missing=0,two=2,zero=0)[scene]:errors.append(label+' Anzahl')
   if norm(x['heading'])!=norm(ref['heading']):errors.append(label+' Kopf')
   if name=='neutral' and 'Mia' in x['text']:errors.append(label+' Name')
  if scene=='two' and app['text']!=a['cases'][id.replace('-two-','-valid-')]['text']:errors.append('Gültige dritte Aufgabe')
  if scene=='missing' and app['text']!=a['cases'][id.replace('-missing-','-zero-')]['text']:errors.append('Fehlender Erstbeleg')
  if scene=='clock' and state=='open':
   if not all(t in app['text'] for t in ['6:30','6:25','6:35','7:30']):errors.append('Uhrzeit')
   if not app.get('clock') or app['clock'][0]!=62:errors.append('Uhrzeiger')
  if errors:fails.append((id,errors))
  out.writerow([id,size(prev),size(ref),size(app),app['size'][1]-ref['size'][1],app['count'],app['status'],', '.join(errors) or '–',*[image(id+'-'+kind+'.png') for kind in ('r12','r13','app')]])
for id in a['cases']:
 if '-valid-' in id:
  path=src/(id+'-app.png')
  if not any(id.replace('-valid-','-two-')==bad for bad,_ in fails):path.unlink()
print(a['version'],a['source'],a['build'],len(fails),fails[:5])
for id in ['de-390-Mia-clock-open','en-1280-neutral-two-open','de-390-neutral-zero-open']:
 x=a['cases'][id];print(id,x.get('clock'),x['text'][:1100])
