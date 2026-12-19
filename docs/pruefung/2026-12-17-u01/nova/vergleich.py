#!/usr/bin/env python3
"""Compare the three recorded runs. Usage: python3 vergleich.py OUTPUT_ROOT"""
from collections import Counter
import csv, sys
from pathlib import Path
base=Path(sys.argv[1])
def read(d):
    rows=list(csv.DictReader((d/'messung.tsv').open(),delimiter='\t'))
    result={(r['kind'],r['id'],r['width'],r['lang'],r['theme'],r['font']):r for r in rows}
    assert len(rows)==len(result)
    return result
def strings(d):
    return {r['id']:r['text'] for r in csv.DictReader((d/'texte.tsv').open(),delimiter='\t')}
g,b,a=[read(base/name) for name in ('R07.18','I01','U01')]
gt,at=[strings(base/name) for name in ('R07.18','U01')]
for label,rows in [('R07.18',g),('I01',b),('U01',a)]:
    overflow=Counter(k[0] for k,r in rows.items() if float(r['horizontal'])>1 or float(r['maxExcess'])>1)
    print(label,len(rows),'Profile. Überhang >1 px',dict(sorted(overflow.items())))
    print('Wertespalte, Wortbruch',dict(sorted(Counter(r['splitWords'] for r in rows.values() if r.get('splitWords')).items())))
groups={'F015':'gaps box style color h2 row title caps hint muted lines text','F016':'gap h2 style color text question boxpad badge hint tip','US02':'group row small note muted val valWidths values align btnstyle footerGap footer','F014':'msg text color buttons separated'}
for kind,keys in groups.items():
    pairs=sorted(k for k in g.keys()&a.keys() if k[0]==kind)
    print(kind,'R07.18 → U01',len(pairs),'Paare, Abweichungen')
    for s in keys.split():
        diff=Counter((g[k].get(s),a[k].get(s)) for k in pairs if g[k].get(s)!=a[k].get(s))
        if diff: print(s,sum(diff.values()),str(diff.most_common(3))[:240])
        if kind in ('F015','F016') or (kind=='US02' and s not in ('valWidths','btnstyle')):assert not diff,(kind,s)
    for k in pairs:
        if kind=='F014':
            assert at[a[k]['text']].startswith(gt[g[k]['text']].removesuffix(' ⓘ')),(k,a[k]['text'])
            assert float(a[k]['separated'])>0
        if kind=='US02':
            assert float(a[k]['minBtn'])>=44 and not a[k]['splitWords'] and not a[k]['splitHelp'],k
k1a,k1b=[read(base/'Karte1'/name) for name in ('U01','I01')]
assert len(k1a)==len(k1b)==64
for current,old in [(a,b),(k1a,k1b)]:
    k1=[k for k in current.keys()&old.keys() if k[0]=='K1']
    changed=Counter(x for k in k1 for x in ('box','style','color','text','table','secure','tags') if current[k].get(x)!=old[k].get(x))
    print('K1 I01 → U01',len(k1),'Paare, Abweichungen',dict(changed))
    assert not changed
assert len(g)==len(a)==672 and len(b)==640
assert all(max(float(r['maxExcess']),float(r['horizontal']))<=1 for r in [*a.values(),*k1a.values()])
assert all(a[k]['text']==b[k]['text'] for k in a if k[0]=='F015')
