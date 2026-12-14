import {invertCorrectionFile} from '../nacharbeit-433-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {presentationPin,invertPresentationFile,invertPresentationFunctions} from '../bq-sync-002-inversen.mjs';
const root=new URL('../../',import.meta.url);
test('SYNC-002 · exact presentation changes, preserving every historical source guard',()=>{
  assert.equal(presentationPin.baseline,'802e217614085051c7341ad3875d92496fb44a34');
  assert.deepEqual(Object.keys(presentationPin.files),['index.html']);
  for(const [file,pin] of Object.entries(presentationPin.files)){
    const source=invertCorrectionFile(file,readFileSync(new URL(file,root),'utf8'));
    const base=execFileSync('git',['show',presentationPin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
    assert.ok(invertPresentationFile(file,source)===base,file);
    assert.ok(invertPresentationFile(file,source+'\n')!==base,'neighbor byte');
    const lines=source.match(/[^\n]*\n|[^\n]+$/g);
    for(const {start} of pin.edits){
      const mutated=[...lines];
      mutated.splice(start,0,'/* mutation */');
      assert.ok(invertPresentationFile(file,mutated.join(''))!==base,file+' hunk '+start);
    }
    if(file==='index.html')for(const [name,info] of Object.entries(presentationPin.functions)){
      const match=source.match(new RegExp('^(?:async )?function '+name+'\\(.*','m'));
      const fn=source.slice(match.index,match.index+info.length);
      assert.equal(fn.length,info.length);
      assert.ok(invertPresentationFunctions({[name]:fn})[name]===info.before,name);
      assert.ok(invertPresentationFunctions({[name]:fn+' '})[name]!==info.before,name+' mutated');
    }
  }
});
