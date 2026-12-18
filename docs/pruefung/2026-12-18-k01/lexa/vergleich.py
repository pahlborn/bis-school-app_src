"""Aufruf: python3 vergleich.py vor.json worker.json nach.json Bericht.json"""
import datetime,json,re,sys
from pathlib import Path
src=[json.loads(Path(i).read_text()) for i in sys.argv[1:4]]
for a,k,c in zip(src,['vor','worker','nach'],['282e0082fd0ab9bcaf782610d32a7aa04af31bcb','4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f','594d8b75a77bbb8c13b5beb51f081e9bdad9e375']):
    assert (a['stand'],a['commit'])==(k,c)
    assert len(a['cases'])==78 and len(a['help'])==4
old,worker,combined=src
assert old['help']==combined['help']
out={'lokal':'synthetisch · Chromium, eingetragene Lernstände · 820 px Eltern / 390 px Lehrkraft','Zeit':str(datetime.datetime.now(datetime.timezone.utc)),'Stände':[{k:v for k,v in x.items() if k not in ('cases','samples','help')} for x in src], 'Hilfe':combined['help'],'Spalten':['Probe','gezählt','Beispiele','Übungsstand wie #478 (Hashanfang)','Hilfe wie #479 (Hashanfang)'],'Vergleich':[],'Auszüge':{}}
for v,w,n in zip(*(x['cases'] for x in src)):
    assert v['test']==w['test']==n['test']
    assert v['detailHash']==n['detailHash'] and v['labels']['details']==n['labels']['details'],n['test']
    assert w['helpHash']==n['helpHash'] and w['labels']['help']==n['labels']['help'],n['test']
    assert w['examples']==n['examples']
    out['Vergleich'].append([n['test'],n['counted'],n['examples'],n['detailHash'][:16],n['helpHash'][:16]])
for lang in ('en','de'):
    for k in ('uhr','eins','summe1000','fehlenderBeleg'):
        key=lang+'/'+k
        if k in ('uhr','summe1000'):out['Auszüge'][key]=combined['samples'][key]
        else:out['Auszüge'][key]=combined['samples'][key]['visible']
    times=[x for x in combined['cases'] if x['test'].startswith('parent/'+lang+'/zeit')]
    assert len(times)==12 and sum(bool(x['examples']) for x in times)==8
print('Verglichen',len(out['Vergleich']),len(out['Hilfe']))
Path(sys.argv[4]).write_text(json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n')
