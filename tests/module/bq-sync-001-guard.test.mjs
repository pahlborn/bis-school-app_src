import {invertPresentationFile} from '../bq-sync-002-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {syncPin,invertSyncFile,invertSyncFunctions} from '../bq-sync-001-inversen.mjs';
const root=new URL('../../',import.meta.url);
test('SYNC-001 · exact technical changes, preserving every historical source guard',()=>{
  assert.equal(syncPin.baseline,'bf8c8fd9597af1b99012854121ac4d8debd6bf15');
  assert.deepEqual(Object.keys(syncPin.files),['index.html',...['anmeldung','geraeteabgleich','github','konto','parent-loading'].map(n=>'src/module/'+n+'.mjs')]);
  for(const [file,pin] of Object.entries(syncPin.files)){
    const source=invertPresentationFile(file,readFileSync(new URL(file,root),'utf8'));
    const base=execFileSync('git',['show',syncPin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
    assert.ok(invertSyncFile(file,source)===base,file);
    assert.ok(invertSyncFile(file,source+'\n')!==base,'neighbor byte');
    const lines=source.match(/[^\n]*\n|[^\n]+$/g);
    for(const {start} of pin.edits){
      const mutated=[...lines];
      mutated.splice(start,0,'/* mutation */');
      assert.ok(invertSyncFile(file,mutated.join(''))!==base,file+' hunk '+start);
    }
    if(file==='index.html')for(const [name,info] of Object.entries(syncPin.functions)){
      const match=source.match(new RegExp('^(?:async )?function '+name+'\\(.*','m'));
      const fn=match[0].endsWith('}')?match[0]:source.slice(match.index,source.indexOf('\n}',match.index)+2);
      assert.ok(invertSyncFunctions({[name]:fn})[name]===info.before,name);
      assert.ok(invertSyncFunctions({[name]:fn+' '})[name]!==info.before,name+' mutated');
    }
  }
});
