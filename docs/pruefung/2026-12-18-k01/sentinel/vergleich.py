"""Summarize previously executed K01 local browser runs from compressed or raw logs."""
import hashlib, gzip, json, collections, pathlib, sys
root=pathlib.Path(__file__).parent
records=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else root
def read(name,script):
 file=records/(name+'1.jsonl')
 with (open(file) if file.is_file() else gzip.open(str(file)+'.gz','rt')) as handle:
  content=[json.loads(line) for line in handle]
 assert content[0]['script']==hashlib.sha256((root/(script+'.mjs')).read_bytes()).hexdigest()
 assert content[-1]['exit']==0 and content[-1]['end']==content[0]['start']
 assert all(r.get('status','passed')=='passed' for r in content)
 print(name,content[0]['at'],content[-1]['at'],content[-1]['elapsedMs'],'ms')
 return content
for prefix,script,total in [('', 'k01',136),('weg-','weg',20)]:
 data=[read(prefix+k,script) for k in ['vor','worker','nach']]
 assert len({d[0]['fixtureHash'] for d in data})==1
 group=[{r['key']:r for r in d if 'key' in r} for d in data]
 v,w,n=group
 assert v.keys()==w.keys()==n.keys() and len(n)==total
 keys1=['line','n','detail','protectedHash','events'] if prefix else ['line','n','detailBody','counts','header','grade','details','focusDelta']
 keys2=['line','n','help','pairs','protectedHash','events'] if prefix else ['line','n','help','statusText','examples']
 for name,old,keys in [('vor',v,keys1),('worker',w,keys2)]:
  for key in n:
   for field in keys:assert n[key].get(field)==old[key].get(field),(key,field)
  print(name,'vs nach',len(n),'matches',keys)
 print('counts',collections.Counter(r['n'] for r in n.values()))
 print('count lines',sum(bool(r.get('line')) for r in n.values()))
 print('details',sum('detailBody' in r or 'detail' in r for r in n.values()))
 print('help cardinality',collections.Counter(len(r.get('pairs',r.get('examples'))) for r in n.values()))
 for x in [w,n]:print('legacy examples in details',sum(r.get('legacy',r.get('oldExamples',0)) for r in x.values()))
 if not prefix:
  assert all(r['statusText'] and r['stored']=='unchanged' for r in n.values())
  print('focus deltas',collections.Counter((k,v) for r in n.values() for k,v in r.get('focusDelta',{}).items()))
  print('grants',collections.Counter(r['guard'] for r in data[2] if 'guard' in r))
  assert len([r for r in data[2] if 'guard' in r])==8
rights=read('rechte','rechte')
assert len([r for r in rights if 'sibling' in r and r['sibling']=='denied'])==4
print('school/learning + unauthorized child DE/US 4 checks')
