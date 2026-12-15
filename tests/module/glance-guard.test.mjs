import {invertSettingsFile} from '../settings-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {glancePin,invertGlanceFile,invertGlanceFunctions} from '../glance-inversen.mjs';
const root=new URL('../../',import.meta.url);
test('#446 · exact overview changes, preserving every historical source guard',()=>{
  assert.equal(glancePin.baseline,'9f874e806b111b8c13f437592e08d940b7363095');
  assert.deepEqual(Object.keys(glancePin.files),['index.html','src/module/inhaltsfeedback.mjs']);
  for(const [file,pin] of Object.entries(glancePin.files)){
    const source=invertSettingsFile(file,readFileSync(new URL(file,root),'utf8'));
    const base=execFileSync('git',['show',glancePin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
    assert.ok(invertGlanceFile(file,source)===base,file);
    assert.ok(invertGlanceFile(file,source+'\n')!==base,'neighbor byte');
    const lines=source.match(/[^\n]*\n|[^\n]+$/g);
    for(const {start} of pin.edits){
      const mutated=[...lines];
      mutated.splice(start,0,'/* mutation */');
      assert.ok(invertGlanceFile(file,mutated.join(''))!==base,file+' hunk '+start);
    }
    if(file==='index.html')for(const [name,info] of Object.entries(glancePin.functions)){
      const match=source.match(new RegExp('^(?:async )?function '+name+'\\(.*','m'));
      const fn=source.slice(match.index,match.index+info.length);
      assert.equal(fn.length,info.length);
      assert.ok(invertGlanceFunctions({[name]:fn})[name]===info.before,name);
      assert.ok(invertGlanceFunctions({[name]:fn+' '})[name]!==info.before,name+' mutated');
    }
  }
});
