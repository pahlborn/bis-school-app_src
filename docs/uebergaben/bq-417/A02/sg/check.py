import json
s={}
for k in ['first','second','third','fourth']:s.update(json.load(open('sg/proof/'+k+'.json')))
links=json.load(open('sg/proof/links.json'));links.update(json.load(open('sg/proof/links2.json')))
assert all(not x.get('error') and not x['errors'] for x in links.values())
assert all(not x.get('error') and not x['errors'] and x['width'][0]==x['width'][1] for x in s.values())
source=open('before.html').read()
for w in [390,1024]:
 get=lambda k,j=1:s[f'{j}-{w}-{k}']
 t=lambda k,j=1:get(k,j)['text']
 for k in ['ar4','ar6']:
  q,p=[a for a in get(k)['pos'] if a[0] in ['SPAN','P']]
  assert (p[4]>=q[4]+q[6] if w==390 else p[3]>=q[3]+q[5])
 assert 'Passwort ändern' not in t('ar6') and 'Passwort ändern' in t('ar6',0)
 assert 'Antwort steht noch aus.' in t('ar5') and 'Zurückziehen' in t('ar5')
 for k,n in [('b31',4),('b36',3)]:
  assert len([p for p in get(k)['pos'] if p[0]=='A' and p[5]>0])==n+2
  assert [p[1:3] for p in get(k)['pos'] if p[0]=='A']==[p[1:3] for p in get(k,0)['pos'] if p[0]=='A']
 for k,p in [('b23','Das Kind wählt'),('b26','Eine Lehrkraft'),('kap10','Eine Lehrkraft'),('b37','Dieser Name'),('ar0','Ein gemeinsam')]:
  assert next(x for x in t(k).splitlines() if x.startswith(p)) in source
 assert 'Explain it to me · Sie und Ihr Kind sehen dieselbe Tagesfrage.' in t('b23')
 for k in ['ar7','ar8']:assert '📄 Daten von Mia' in t(k)
 assert t('ar9').index('29.11.2026')<t('ar9').index('💾')
 for k,code in [('m6','BQ-2007'),('m7','BQ-2004')]:
  assert code in t(k) and 'Mia' not in t(k) and get(k)['active'] and 'Erneut geprüft.' in get(k)['checked'] and code in get(k)['article'][0]
 assert 'Übersicht 1 öffnen' in t('m6') and '14:30' in t('m12') and 'zu viele Abgleiche' not in t('m12')
 assert t('m12').count('Neu anmelden')==2 and t('m12').count('Synchronisierung fehlgeschlagen')==2
 assert 'Was bedeutet das?' in t('m14') and 'Was bedeutet das?' in links[f'{w}-064']['article']
 a,b,c=get('st3')['pos'];assert a[4]==b[4] and (c[4]==b[4])==(w==1024) and get('st3')['count']==get('st3',0)['count']
 assert t('st4').splitlines()==['Evaluation korrigieren','Evaluation zurücknehmen']
 a,b=get('st9')['pos'][-2:];assert (b[4]>=a[4]+a[6])==(w==390)
 assert all(u in t('st9') for u in ['Kind · Mia','Addition & Subtraction Milestone · 05.11.2026','Fassungsverlauf','neue Tagesrunden'])
 assert '📖 Das Konzept von Big Quest' in t('b18') and 'Leitgedanken von Big Quest' in t('b18')
 assert 'Sicherung und Daten' in t('b17') and 'Mein Konto löschen' in t('deletion')
 assert t('st0',0).replace('🎯 Aufgabensteuerung','Aufgabensteuerung')==t('st0')
 assert t('m3',0).replace('22.11.','22.11.2026')==t('m3')
print('OK')
