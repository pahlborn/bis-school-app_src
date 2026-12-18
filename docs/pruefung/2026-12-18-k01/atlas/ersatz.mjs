// Replay the approved #474 suite with the same case-insensitive substitutions
// used by the local TEST build. Inputs and app are transformed together.
// Usage from repository root: node /path/to/ersatz.mjs /path/to/empty/output
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync,symlinkSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
const dir=resolve(process.argv[2]);
const read=path=>readFileSync(path,'utf8');
const swap=s=>{
  const {ersetzen}=JSON.parse(read('werkzeug/testinstanz-ersatz.json'));
  for(const [find,value] of ersetzen)s=s.replace(new RegExp(find.replace(/[.*+?^${\}()|[\]\\]/g,'\\$&'),'gi'),()=>value);
  return s;
};
mkdirSync(dir);
for(const d of ['module','fixtures'])mkdirSync(resolve(dir,d));
for(const file of ['app-sandbox.mjs','app-hilfen.mjs'])symlinkSync(resolve('tests',file),resolve(dir,file));
const json='fixtures/ueh-r02.json';
writeFileSync(resolve(dir,json),swap(read('tests/'+json)));
const exp='ueh-expectations.mjs';
writeFileSync(resolve(dir,exp),read('tests/'+exp));
const file='module/ueh-matrix.test.mjs',before=read('tests/'+file);
const suite=before.replace("appSandbox({bauart:'live',seed:474})","appSandbox({bauart:'live',seed:474,anpassen:swap})");
assert.notEqual(suite,before);
writeFileSync(resolve(dir,file),"import {readFileSync} from 'node:fs';\nconst read=path=>readFileSync(path,'utf8');\nconst swap="+swap.toString()+";\n"+suite);
const path=resolve(dir,'anzeigen.json');
const run=spawnSync(process.execPath,['--test',resolve(dir,file)],{stdio:'inherit',env:{...process.env,BQ_UEH_RESULTS:path}});
assert.equal(run.status,0);
const a=JSON.parse(read('docs/pruefung/474/R01/anzeigen.json')),b=JSON.parse(read(path));
assert.equal(a.length,416);
assert.equal(b.length,a.length);
const changed=[];
for(const [i,row] of a.entries()){
  const x=b[i];
  if(x.task===row.task)assert.deepEqual(x,row);
  else{
    changed.push(x.name);
    assert.deepEqual(x,{...row,task:swap(row.task),visible:row.visible.replace(row.task,swap(row.task))});
  }
}
assert.deepEqual(changed.sort(),['U01-23.1-en-q','U01-23.1-en-q2','U01-42.1-de-q2','U01-42.1-en-q2'].sort());
console.log('416 TEST rows matched. Changed titles only:',changed);
