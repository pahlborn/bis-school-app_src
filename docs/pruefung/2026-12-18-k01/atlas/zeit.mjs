// Recheck the expired-sheet setup without depending on wall clock resolution.
// Run from the repository root with a fresh temporary output directory.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,symlinkSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
const dir=resolve(process.argv[2]);
mkdirSync(dir);
mkdirSync(resolve(dir,'module'));
for(const name of ['app-sandbox.mjs','fixtures'])symlinkSync(resolve('tests',name),resolve(dir,name));
const suite=readFileSync('tests/module/ueh-r01.test.mjs','utf8')
  .replace('{appSandbox,text}','{appSandbox,text,stellbareUhr}')
  .replace('function fixture(lang){','function fixture(lang,uhr){')
  .replace('appSandbox({seed:474})','appSandbox({seed:474,uhr})')
  .replace("+' quest',()=>{\n    const {get,log,start,answer,check}=fixture(lang);",
    "+' quest',async()=>{\n    const clock=stellbareUhr(Date.UTC(2026,11,18,12));\n    const {get,log,start,answer,check}=fixture(lang,clock);")
  .replace("for(let i=0;i<7;i++)get('buildSheet')(['round']);",
    "for(let i=0;i<7;i++){await clock.vor(1);get('buildSheet')(['round']);}")
  .replace("    get('buildSheet')(['round']);","    await clock.vor(1);get('buildSheet')(['round']);");
assert.equal(suite.split('await clock.vor(1)').length,3);
assert.ok(suite.includes('fixture(lang,clock)'));
const script=resolve(dir,'module/expired.test.mjs');
writeFileSync(script,suite);
for(const bauart of ['live','test']){
  console.log('Local projection',bauart);
  const x=spawnSync(process.execPath,['--test','--test-name-pattern=expired sheet',script],
    {stdio:'inherit',env:{...process.env,BQ_BAUART:bauart}});
  assert.equal(x.status,0);
}
