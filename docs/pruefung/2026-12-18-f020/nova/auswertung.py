"""Offline-Nachprüfung für BQ:477:F020:UX:01, im Ausgabeordner starten."""
from pathlib import Path
from hashlib import sha256
import csv, json, re
from collections import Counter
import sys
root=Path(sys.argv[1] if len(sys.argv)>1 else '.')
def dataset(side):
 folder=root/side
 meta=json.loads((folder/'run.json').read_text())
 assert meta['complete'] and meta['synthetic'] and not meta['errors']
 assert meta['script']==sha256(Path(__file__).with_name('f020.mjs').read_bytes()).hexdigest()
 text=dict(row.split('\t',1) for row in (folder/'text.tsv').read_text().splitlines())
 for h,s in text.items():assert h==sha256(s.encode()).hexdigest()[:16]
 with (folder/'matrix.tsv').open() as f:
  rows={row['key']:row for row in csv.DictReader(f,delimiter='\t')}
 assert meta['count']==len(rows)
 for key,r in rows.items():
  for f in ('tables','advice','settings','lesson','lines'):r[f]=text[r[f]]
  if r['png']!='-':assert sha256((folder/(key+'.png')).read_bytes()).hexdigest()==r['png']
 return meta,rows
A,a=dataset('vor')
B,b=dataset('nach')
G,g=dataset('R07.21')
assert A['input']==B['input']
assert a.keys()==b.keys() and len(a)==160 and len(g)==128
savings={}
for case in ['D0','D1','D2','D3','X1']:
 for lang in ['de','en']:
  for width in [320,390,820,1280]:
   for theme in ['light','dark']:
    for pct in [100,150]:
     key=f'{case}-{width}-{lang}-{theme}-{pct}'
     old,new=a[key],b[key]
     equal=['lang','theme','open','width','guide','help','title','count','splitDue','splitTable','next','overD','overG','overH','pageOverflow','minSummary','statusFont','settings','tables','advice','rest','extra','dev','support']
     for k in equal:assert old[k]==new[k],(key,k)
     n=int(case[1])
     de=lang=='de'
     expected='-'
     if n:expected=(f'Wiederholungen · {n} Wiederholung'+('' if n==1 else 'en')+' offen') if de else (f'Reviews · {n} review'+('' if n==1 else 's')+' open')
     assert new['count']==expected and new['open']=='1' and new['lang']==('de' if de else 'en-US') and new['theme']==theme
     count_before=0 if case=='X1' else min(n,2)
     assert int(old['examples'])==count_before and old['after']==('H3,UL' if count_before else '-')
     assert int(new['examples'])==0 and new['after']=='-' and new['splitDue']=='-'
     assert int(new['extra'])==0
     assert new['splitTable']==('beantwortet' if de and width==320 and pct==150 else '-')
     assert new['gap']==new['space']=='18' and new['next']=='0' and float(new['minSummary'])>=44
     if n:assert new['statusFont']==('15px' if pct==100 else '22.5px')
     for prop in ['overD','overG','overH','pageOverflow']:assert new[prop]=='0'
     assert not re.search(r'8[.,]1(?:49|50)|4[.,]605|Beispiel zur Wiederholung|Example for review|Mia hat zuerst|on the first try\. The last digit|What is the value of the 6|Richtig ist|The correct answer is',new['lesson'])
     delta=round(float(old['details'])-float(new['details']),3)
     if count_before:
      assert old['lesson'].startswith(new['lesson']) and delta>0
      assert abs(delta-(float(old['space'])-18))<.003
     else:assert old['lesson']==new['lesson'] and delta==0 and new['png']==old['png']
     savings.setdefault(case,[]).append(delta)
     if case=='D2':assert key not in g
     else:
      ref=g[key]
      for k in ['title','tables','lang','theme','open','space','next']:assert ref[k]==new[k],(key,k)
      assert ref['dev']=='1' and int(ref['support'])==count_before
      assert ref['examples']=='0' and ref['after']=='-'
      if n:assert ref['count'].startswith(str(n)+' ') and ref['statusFont']==new['statusFont']
      else:assert ref['count']=='-'
print('Synthetische Daten · Vorher',A['pin'][0],'· Nachher',B['pin'][0])
print('160 App-Paare · 128 Vergleiche mit R07.21 · 18 px Abstand · 0 px Überlauf im App-Ausschnitt')
for c,d in savings.items():
 print(c,len(d),'Paare · Verkürzung in CSS-px',min(d),'bis',max(d))
print('Worttrennung Tabelle vorher und nachher',Counter(x['splitTable'] for x in b.values()))
for k in ['overD','overG','overH','pageOverflow']:
 print('R07.21',k,Counter(r[k] for r in g.values() if r[k]!='0'))
