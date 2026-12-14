import {invertProfileFile} from '../profilkonflikt-436-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {correctionPin,invertCorrectionFile,invertCorrectionFunctions} from '../nacharbeit-433-inversen.mjs';
const root=new URL('../../',import.meta.url);
test('#433 · exact correction changes, preserving every historical source guard',()=>{
  assert.equal(correctionPin.baseline,'ce5c64fdfecead6b7fbb2527548d17b4514781fb');
  assert.deepEqual(Object.keys(correctionPin.files),['index.html']);
  for(const [file,pin] of Object.entries(correctionPin.files)){
    const source=invertProfileFile(file,readFileSync(new URL(file,root),'utf8'));
    const base=execFileSync('git',['show',correctionPin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
    assert.ok(invertCorrectionFile(file,source)===base,file);
    assert.ok(invertCorrectionFile(file,source+'\n')!==base,'neighbor byte');
    const lines=source.match(/[^\n]*\n|[^\n]+$/g);
    for(const {start} of pin.edits){
      const mutated=[...lines];
      mutated.splice(start,0,'/* mutation */');
      assert.ok(invertCorrectionFile(file,mutated.join(''))!==base,file+' hunk '+start);
    }
    if(file==='index.html')for(const [name,info] of Object.entries(correctionPin.functions)){
      const match=source.match(new RegExp('^(?:async )?function '+name+'\\(.*','m'));
      const fn=source.slice(match.index,match.index+info.length);
      assert.equal(fn.length,info.length);
      assert.ok(invertCorrectionFunctions({[name]:fn})[name]===info.before,name);
      assert.ok(invertCorrectionFunctions({[name]:fn+' '})[name]!==info.before,name+' mutated');
    }
  }
});
