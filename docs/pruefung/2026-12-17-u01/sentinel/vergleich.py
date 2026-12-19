"""Vergleicht identische Profile aus den zwei echten Läufen. Keine Appdaten werden geschrieben."""
from pathlib import Path
import gzip, json, re
here=Path(__file__).parent
def read(name):
    with gzip.open(here/(name+'.json.gz'),'rt',encoding='utf-8') as f:
        return json.load(f)
old,pre,new=map(read,['alt','probe','post'])
stand='d837b838803395cc0a1678465649fa75a6deac1d'
def scope(run,key,n):
    r=run[key]
    assert len(r['rows'])==n,key
    return r['rows']
for key in ('mat','nav','ak','son','u','mid','roll','kachel2','e','schutz','zusatz'):
    r=new[key].get('meta',new[key])
    assert r['exit']==0 and not r.get('blocked') and not r.get('invalid'),key
    assert (r['before']['head'] if 'before' in r else r['head'])==stand,key
for key,n in [('nav',12),('mat',96)]:
    first=scope(old,key,n)
    last=scope(new,key,n)
    assert [(r['conf'],r['kind'],r['touch']) for r in first]==[(r['conf'],r['kind'],r['touch']) for r in last]
    assert all(not r['focus'] and r['position']==(r['kind']=='glance') for r in first)
    assert all(r['ok'] and r['focus'] and r['position'] and r['sameKid'] and r['details'] and r['sameData'] and r['noHover'] for r in last)
    print(key,n,'Rückwege mit korrektem Ausschnitt, Auslöser, Kind und Lernwerten')
base=scope(old,'ak',44)
for key in ['ak','kachel2']:
    final=scope(new,key,44)
    assert new[key]['noHover'] and new[key]['stable']
    for prior,x in zip(base,final):
        for attr in ['k','role','lang','original']:
            assert prior[attr]==x[attr],(key,attr,prior['k'])
        assert not x['fail'] and x['to']['focused']
        if x['role']=='parent':
            assert x['sheetTo']['focused'] and abs(x['sheetTo']['top']-x['sheetFrom']['top'])<2
            assert x['paper']==dict(count=6,subject=True,pages=2,writing=True,print=True)
        else:
            assert 'paper' not in x
        if x['k'] not in ['Z07','Z12']:
            assert ('Aufgaben auf Klassenniveau' if x['lang']=='de' else 'Grade-level questions') in x['detailText']
    print(key,'44 identische Verlaufstexte, 44 Vorschauen und 22 Blätter')
for prior,x in zip(scope(old,'u',32),scope(new,'u',32)):
    for attr in ['k','lang','head','card','topics','icons','bars','stats']:
        assert prior[attr]==x[attr],(attr,x['k'],x['lang'])
    assert [v['text'] for v in x['votes']]==[v['text'] for v in prior['votes']]
    if x['k']=='holding':
        for sample,gap in [(prior,28),(x,12)]:
            boxes=[v['box'] for v in sample['votes']]
            assert all(abs(n[1]-p[1]-p[3]-gap)<.05 for p,n in zip(boxes,boxes[1:]))
print('32 unveränderte Übersichten und Bewertungsreihenfolgen')
for prior,x in zip(scope(old,'roll',267),scope(new,'roll',267)):
    assert prior['config']==x['config'] and prior['id']==x['id']
    for attr in ['score','dates','moons','parts','links','returned','tab','focused','stale','directAbsent','keys','hasSource']:
        assert prior['seen'].get(attr)==x['seen'].get(attr),(x['config'],x['id'],attr)
print('267 Rollen- und Quellenprüfungen, 21/22 Tage, unveränderte Reihenfolge und Details')
for prior,x in zip(scope(old,'e',16),scope(new,'e',16)):
    for attr in ['label','history','kind','visible']:
        assert prior['open'][attr]==x['open'][attr],(x['topic'],attr)
for x in scope(new,'mid',6):
    assert x['stable'] and x['first']['day']!=x['second']['day'] and not x['fail']
assert all(not x['fail'] for x in scope(new,'son',8))
for key,n in [('schutz',83),('zusatz',12)]:
    assert re.search(r'pass '+str(n)+r'\b',new[key]['stdout'])
print('16 Erfolge und Gegenfälle, sechs Mitternachtswechsel, acht Sonderwege, Schutz und Zusatz bestanden')
r3=read('r3')
for key,n in [('ak',44),('kachel2',44),('nav',12),('son',8),('css',16)]:
    rows=scope(r3,key,n)
    assert r3[key].get('meta',r3[key])['exit']==0
    if key in ['ak','kachel2']:
        for prior,x in zip(base,rows):
            assert all(prior[a]==x[a] for a in ('k','role','lang','original'))
            assert x['to']['focused'] and not x['fail']
            if 'paper' in x:
                assert x['sheetTo']['focused'] and abs(x['sheetTo']['top']-x['sheetFrom']['top'])<2
print('3bf91a5, alle regulären Stichproben einschließlich Tabellen auf schmalen Geräten bestätigt')
def findings(run,key):
    return [x['k'] for x in scope(run,key,11) if x['fail']]
assert findings(new,'w')==['start-revoked','quit-revoked','back-revoked']
assert findings(r3,'w')==findings(r3,'w2')==['quit-revoked','back-revoked']
for x in r3['w2']['rows']:
    if x['fail']:
        for v in (x['immediate'],x['settled']):
            assert v['selected']=='synth-other' and not v['nameA'] and '0 von 6' in v['score']
print('Widerruf auf Alt-URL, zwei unerwartete Wechsel in 3bf91a5 bestätigt')
end=read('r4')
for key,n in [('nav',12),('mat',96),('ak',44),('son',8),('w2',11)]:
    rows=scope(end,key,n)
    info=end[key].get('meta',end[key])
    assert info['exit']==0 and (info['before']['head'] if 'before' in info else info['head'])=='c1f9c37518fe4d9a7ed665f64efb16584de57266'
    if key=='ak':
        for prior,x in zip(base,rows):
            assert all(prior[a]==x[a] for a in ('k','role','lang','original'))
            assert x['to']['focused'] and not x['fail']
            if 'paper' in x:
                assert x['sheetTo']['focused'] and abs(x['sheetTo']['top']-x['sheetFrom']['top'])<2
assert not findings(end,'w2')
for x in end['w2']['rows']:
    if x['k'].endswith('-revoked'):
        assert all(x[t]['denied'] and not x[t]['score'] and not x[t]['trigger'] and not x[t]['preview'] for t in ('immediate','settled'))
print('c1f9c375, reguläre Rückwege und alle Widerrufsgegenproben einschließlich Fokus bestanden')
