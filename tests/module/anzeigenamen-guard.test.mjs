import {invertSyncFile} from '../bq-sync-001-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {displayNamePin,invertDisplayNameFile,invertDisplayNameFunctions} from '../anzeigenamen-inversen.mjs';
const root=new URL('../../',import.meta.url);
test('Display-name source delta is exact; every changed hunk and every security neighbor remains guarded',()=>{
 assert.deepEqual(Object.keys(displayNamePin.files).sort(),['index.html','src/module/anmeldung.mjs','src/module/einladung.mjs','src/module/ereignisse.mjs','src/module/kinddaten.mjs','src/module/konto.mjs','src/module/lesen.mjs'].sort());
 for(const[file,pin]of Object.entries(displayNamePin.files)){
  const raw=readFileSync(new URL(file,root),'utf8'),base=execFileSync('git',['show',displayNamePin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
  assert.equal(invertDisplayNameFile(file,raw)===base,true,'the full prior source is restored');
  const displaySource=invertSyncFile(file,raw);
  for(const edit of pin.edits){const mutation=displaySource.replace(edit.after,()=>edit.after+'/* unauthorized mutation */');assert.ok(mutation!==displaySource);assert.notEqual(invertDisplayNameFile(file,mutation)===base,true,'every changed hunk rejects unpinned additions');}
  assert.notEqual(invertDisplayNameFile(file,raw+'\n/* unauthorized neighbor */')===base,true);
 }
 for(const[name,pin]of Object.entries(displayNamePin.functions)){
  assert.equal(invertDisplayNameFunctions({[name]:pin.after})[name]===pin.before,true);
  assert.throws(()=>invertDisplayNameFunctions({[name]:pin.after+'/* changed */'}),assert.AssertionError,'function edits remain exact');
 }
});
