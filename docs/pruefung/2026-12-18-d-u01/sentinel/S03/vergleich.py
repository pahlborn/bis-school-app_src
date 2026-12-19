"""Vergleich identischer fachlicher Versuche. Verschlüsselung und Kennungen je Familie separat."""
from pathlib import Path
import csv,gzip,json
from collections import Counter
root=Path(__file__).parent
sets=[('S01',root.parent,'0950d3b49ab1875939fa012a6770863e1f69c7dc'),('S02',root.parent/'S02','06bacfa5d22eb7e77a00e426e02053af611d12d8'),('S03',root,'fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc')]
data={}
seen={}
meta={}
for typ in ['focus','menu']:
 for stage,where,sha in sets:
  d=json.load(gzip.open(where/typ/'runs.json.gz'))
  assert d['synthetic'] and d['before']==d['after'] and d['before']['head']==sha
  assert d['browser']=='141.0.7390.37' and d['utcDay']=='2026-12-18'
  assert len(d['rows'])==(72 if typ=='focus' else 36)
  a=[(g['lang'],g['answers'],g['day'],g['groups']) for g in d['groups']]
  assert a==meta.setdefault(typ,a)
  for r in d['rows']:
   case=r['id']
   assert r['eventMatch'] and r['status']!='invalid' and r['env']==seen.setdefault(case,r['env'])
   v={s['tag']:s for s in r['states']}
   s0=v['confirmed0'];s1=v['grants'] if typ=='menu' else s0;held=v['held'];last=v['arrived'] if typ=='menu' else v['confirmed']
   for s in [s0,s1,held,last]:
    assert s['owner'] and s['child']==0 and s['data']['base'] and s['data']['school']==1 and not s['data']['reject']
   assert s0['stand']==s1['stand']==last['stand']=='bestaetigt'
   assert held['stand']=='laeuft' and s1['last']==held['last']<last['last']
   assert s1['data']['seq']==held['data']['seq']<last['data']['seq']
   assert s0['data']['n']==s1['data']['n']==held['data']['n']==(34 if typ=='focus' else 4)
   assert last['data']['n']==(34 if typ=='focus' else 5) and last['data']['delta']==int(typ=='menu')
   row={}
   if typ=='focus':
    assert v['held']['active']['id']==v['tab4']['active']['id']=='pGlance-forces-0'
    if r['path']=='retry':
     assert v['error']['stand']=='teilweise' and v['error']['last']==s1['last']==v['retry']['last']
     row.update(Fehlerrahmen=v['error']['active']['ring'],Tastenrahmen=v['reverse4']['active']['ring'],Arbeitsrahmen=v['retry']['active']['ring'],Abgleichziel=last['active']['id']=='kSync' and last['active']['ring'])
    else:row.update(Themenziel=last['active']['id']==held['active']['id'] and last['active']['ring'])
    row.update(Folgekontur=v['next']['active']['ring'])
   else:
    assert v['started']['active']['id']=='pSettings' and v['started']['open']
    row.update(Menüoffen=v['precommit']['open'],Menürahmen=v['precommit']['active']['id']=='pSettings' and v['precommit']['active']['ring'],Zielgenaueinmal=r['clicks']==1 and v['done']['route']=='#eltern/einstellungen' and v['done']['history']==s1['history']+1)
   data.setdefault(case,{})[stage]=row
assert len(data)==108 and all(len(r)==3 for r in data.values())
with (root/'Vergleich.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['Fall','Kriterium','N01','S02','S03'])
 sums=Counter();total=Counter()
 for case,trio in sorted(data.items()):
  for key in trio['S01']:
   total[key]+=1
   values=[int(trio[s][key]) for s,_,_ in sets]
   for i,x in enumerate(values):sums[key,i]+=x
   w.writerow([case,key,*values])
 print('Kriterium, Fälle je Stand, N01, S02, S03')
 for k,n in total.items():print(k,n,*[sums[k,i] for i in range(3)])
