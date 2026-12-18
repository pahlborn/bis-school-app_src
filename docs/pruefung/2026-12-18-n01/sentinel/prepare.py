from pathlib import Path
import subprocess,sys,hashlib
# Reuse the independent K01 probes verbatim from the archive, replacing only the artifact verification.
for name in ['k01','rechte','weg']:
 src=subprocess.check_output(['git','-C',sys.argv[1],'--no-optional-locks','show','3b911a6b56adae6a566331e56f6b4e3c76630be4:docs/pruefung/2026-12-18-k01/sentinel/'+name+'.mjs']).decode()
 src=src[:src.index('const [path,')]+"""const [path,out,pin,hash]=process.argv.slice(2);
const phase='nach',cwd=resolve(path),worker=cwd;
const inputs=fs.readFileSync(join(worker,'tests/fixtures/ueh-r02.json'));
assert.equal(sha(inputs),'ea8cf932e476ca704bd78be6b9cd9125f737c13ff0e8e688092ed02ab6a48f52');
const bank=JSON.parse(inputs),entry=id=>bank.find(x=>x.id===id);
function state(){
  const actual=[fs.readFileSync(join(cwd,'commit'),'utf8').trim(),sha(fs.readFileSync(join(cwd,'index.html')))];
  assert.deepEqual(actual,[pin,hash]);
  execFileSync('sha256sum',['--check','--quiet','paths.sha256'],{cwd});
  return {pin,hash,files:sha(fs.readFileSync(join(cwd,'paths.sha256')))};
}
"""+src[src.index('const initial=state()'):]
 Path(name+'.mjs').write_text(src)
 print(name,hashlib.sha256(src.encode()).hexdigest())
