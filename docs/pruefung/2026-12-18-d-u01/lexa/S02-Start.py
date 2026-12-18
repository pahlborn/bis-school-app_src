from pathlib import Path
src=Path('Basis.mjs').read_text()
src=src.replace('digest(readFileSync(repo+\'/\'+path))',"""digest(path.startsWith('docs/')?execFileSync('git',['show',sha+':'+path],{cwd:repo}):readFileSync(repo+'/'+path))""")
src=src.replace('const valid=()=>sha===actual',"""const valid=()=>before['index.html']==='19358a4717ea38a6b76e00b5a8c0f323fb474e369a4f3782edbc34d534214d25'&&sha===actual""")
Path('Basis-S02.mjs').write_text(src)
for name in ['Tastatur-R01','Ablauf-R01','Varianten-R01','Hilfe-R02','Ausgabe-R02']:
 src=Path(name+'.mjs').read_text().replace('./Basis.mjs','./Basis-S02.mjs')
 Path(name.split('-')[0]+'-S02.mjs').write_text(src)
