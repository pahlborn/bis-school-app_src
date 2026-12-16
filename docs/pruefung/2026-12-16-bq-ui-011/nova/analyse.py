import sys,json,collections
from pathlib import Path
out=Path('nova')/sys.argv[1]
cases={}
for p in ([out] if (out/'data.json').exists() else [Path(str(out)+'-'+str(i)) for i in range(3)]):
 if (p/'data.json').exists():cases.update(json.loads((p/'data.json').read_text()))
diff=collections.defaultdict(list)
dims=set()
for k,(a,b) in cases.items():
 for f in a:
  if a[f]!=b[f]:diff[f].append(k)
 if a['overflow'] or b['overflow']:print('Überlauf',k,a['overflow'],b['overflow'])
 if a['font']!=k.split('-')[1]+'px':print('Schrift',k,a['font'])
 dims.add((k.split('-')[0],a['width'],b['width']))
print(len(cases),dims)
for f,keys in diff.items():
 k=keys[0];print(f,len(keys),k, str([p[f] for p in cases[k]])[:190])
