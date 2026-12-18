// Argus · K01 · synthetic data · event projection under controlled clock.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
for(const dir of process.argv.slice(2)){
  const rev=execFileSync('git',['-C',dir,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
  const {appSandbox,stellbareUhr}=await import(pathToFileURL(resolve(dir,'tests/app-sandbox.mjs')));
  for(const ms of [0,1]){
    const uhr=stellbareUhr(Date.parse('2026-12-18T12:00Z'));
    const {holen:g}=appSandbox({bauart:'test',seed:474,uhr});
    const ids=[];
    for(let i=0;i<8;i++){
      ids.push(g('buildSheet')(['round']).id);
      await uhr.vor(ms);
    }
    const saved=g('store').get('sheets',[]).length;
    console.log(rev.slice(0,8),{ms,created:ids.length,distinct:new Set(ids).size,saved});
    assert.equal(saved,ms?8:1);
  }
}
