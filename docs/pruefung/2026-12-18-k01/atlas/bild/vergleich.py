from pathlib import Path
import csv, collections, sys
def table(path):
    with (path/'messung.tsv').open() as f:
        rows=list(csv.DictReader(f,delimiter='\t'))
    out={(r['kind'],r['id'],r['width'],r['lang'],r['theme'],r['font']):r for r in rows}
    assert len(rows)==len(out)
    return out
def compare(name,a,b):
    assert set(a)==set(b)
    print(name,len(a),'cases',dict(collections.Counter(k[0] for k in a)))
    fields=collections.Counter()
    heights=collections.Counter()
    for k in a:
        for field in a[k]:
            if a[k][field]==b[k][field]: continue
            fields[k[0],field]+=1
            if field=='box':
                w,h=a[k][field].split('x')
                x,y=b[k][field].split('x')
                assert w==x
                heights[round(float(y)-float(h),1)]+=1
    print('changed fields',dict(fields),'height deltas',dict(heights))
    return fields
root=Path(sys.argv[1])
archive=Path('docs/pruefung/2026-12-17-u01/nova')
joint=table(root/'gesamt/U01')
compare('U01 archive vs K01',table(archive/'U01'),joint)
compare('K1 archive vs K01',table(archive/'Karte1/U01'),table(root/'gesamt/Karte1/U01'))
z01=table(root/'vorher/U01')
practice={k:v for k,v in joint.items() if k[0]=='US02'}
compare('Z01 vs K01',z01,practice)
if (root/'kontrolle/U01/messung.tsv').exists() and len(table(root/'kontrolle/U01'))==352:
    compare('Z01 vs K01 with old collapsed help caption (diagnostic)',z01,table(root/'kontrolle/U01'))
