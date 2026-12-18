from pathlib import Path
from hashlib import sha256
from collections import Counter
import json,sys
def load(case):
 return list(map(json.loads,Path(case+'.jsonl').read_text().splitlines()))
def checksum(path):
 return sha256(Path(path).read_bytes()).hexdigest()
basis='0950d3b49ab1875939fa012a6770863e1f69c7dc'
def one(rows,key):
 q=[x['data'] for x in rows if x['key']==key]
 assert len(q)==1, key
 return q[0]
for case,script in {'A01':'Ablauf-R01','V01':'Varianten-R01','K01':'Tastatur-R01','H01':'Hilfe-R01','H02':'Hilfe-R02','I01':'Ausgabe-R01','I02':'Ausgabe-R02'}.items():
 rows=load(case)
 source=one(rows,'Quellstand')
 assert source['sha']==source['actual']==basis and source['valid']
 assert source['script']==checksum(script+'.mjs') and source['basis']==checksum('Basis.mjs')
 print(case,rows[0]['UTC'],rows[-1]['UTC'],len(rows))
 if case=='I01':continue
 if case=='I02':
  rows=[r['data'] for r in rows if r['key']=='DisplayOnly']
  assert len(set((x['lang'],x['test']) for x in rows))==24
  for x in rows:
   en=x['lang']=='en'
   exp={'timeout','service','offline','access'}
   if x['test'] in exp: assert x['action']==('Try again' if en else 'Erneut versuchen')
   elif x['test']=='partial':assert x['action']==('Check again' if en else 'Erneut prüfen')
   else:assert x['action'] is None
   if x['test'] in ['removed','renewed']:assert 'kNeuAnmelden' in x['header'] and not x['articleNamesSignIn']
  continue
 for lang in ['de','en']:
  b=[r for r in rows if isinstance(r['data'],dict) and r['data'].get('lang')==lang]
  initial=one(b,'confirmed')
  assert initial['actor']=='parent' and initial['child']=='synthetic-child' and initial['confirmedChild'] and initial['stand']=='bestaetigt' and initial['answers']==0 and initial['last']==initial['now']==1797617040000 and initial['report']==[[True,True,0]]*6
  if case=='H01':
   assert one(b,'Erstfehler')['page']['focus']=='pTopic-data'
   continue
  end=one(b,'Laufende')
  assert not end['errors'] and end['valid']
  en=lang=='en'
  retry,check=('Try again','Check again') if en else ('Erneut versuchen','Erneut prüfen')
  if case=='A01':
   assert [one(b,k)['stand'] for k in ['before','pending','after','aborted','retry-started','retry-confirmed','rejection','hidden','reconfirmed','429']]==['bestaetigt','laeuft','bestaetigt','teilweise','laeuft','bestaetigt','teilweise','teilweise','bestaetigt','teilweise']
   assert one(b,'aborted')['action']==retry and one(b,'rejection')['action']==check
   for k in ['BQ-3001','BQ-3002']:
    assert one(b,k)['route']=='#eltern/hilfe/'+k
   assert one(b,'BQ-3002')['unread']==one(b,'BQ-3002')['rows']==1 and one(b,'BQ-3002')['technical']==0
   assert one(b,'hidden')['unread']==one(b,'hidden')['rows']==0 and one(b,'hidden')['ack']==None
   assert one(b,'429')['error']=='limit' and one(b,'429')['action']==None
  if case=='V01':
   assert one(b,'pluralArticle')['unread']==one(b,'pluralArticle')['rows']==2 and one(b,'pluralArticle')['technical']==0
   for status in ['503','401']:
    assert one(b,'HTTP '+status)['action']==retry and one(b,'success after '+status)['stand']=='bestaetigt'
  if case=='K01':
   assert one(b,'after ack')['focus'][0]=='SUMMARY' and one(b,'after ack')['focusVisible']
   print(lang,'Tastatur nach Ausblenden / nach Abgleich',one(b,'after ack')['rect'],one(b,'after sync')['focus'][0])
  if case=='H02':
   d=[r['data'] for r in b if r['key']=='dialog']
   assert len(set((x['theme'],x['width'],x['font'],x['topic']) for x in d))==36
   for x in d:
    details=x['dialog']
    for k in ['actor','child','stand','last','now','report','unread','answers','confirmedChild']: assert initial[k]==details[k]
    assert x['theme']==details['actualTheme'] and details['rootFont']==str(x['font'])+'px'
    assert x['returns'] and not details['overflowX']
    if x['screenshot']:assert x['screenshot']['y']==x['screenshot']['after']
   print(lang,Counter((x['topic'],x['ax'],x['dialog']['title'],x['dialog']['dialogLang'],x['infoCount']) for x in d))
   assert one(b,'manual')['route']=='#eltern/handbuch/data'
   assert one(b,'FirstStepsAndFAQ')['manualLinks']
print('Daten, Zuordnung und Belegintegrität geprüft. Redaktionelle und funktionale Befunde im Bericht.')
