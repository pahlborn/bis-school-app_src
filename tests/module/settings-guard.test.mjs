import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {settingsPin,invertSettingsFile,invertSettingsFunctions} from '../settings-inversen.mjs';
const root=new URL('../../',import.meta.url);
test('#451 · exact settings and help changes, preserving every historical source guard',()=>{
  assert.equal(settingsPin.baseline,'d76439381d68ff1b1a396d4f3200178e6bd34db6');
  assert.deepEqual(Object.keys(settingsPin.files),['index.html']);
  for(const [file,pin] of Object.entries(settingsPin.files)){
    const source=readFileSync(new URL(file,root),'utf8');
    const base=execFileSync('git',['show',settingsPin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
    assert.ok(invertSettingsFile(file,source)===base,file);
    assert.ok(invertSettingsFile(file,source+'\n')!==base,'neighbor byte');
    const lines=source.match(/[^\n]*\n|[^\n]+$/g);
    for(const {start} of pin.edits){
      const mutated=[...lines];
      mutated.splice(start,0,'/* mutation */');
      assert.ok(invertSettingsFile(file,mutated.join(''))!==base,file+' hunk '+start);
    }
    if(file==='index.html')for(const [name,info] of Object.entries(settingsPin.functions)){
      const match=source.match(new RegExp('^(?:async )?function '+name+'\\(.*','m'));
      const fn=source.slice(match.index,match.index+info.length);
      assert.equal(fn.length,info.length);
      assert.ok(invertSettingsFunctions({[name]:fn})[name]===info.before,name);
      assert.ok(invertSettingsFunctions({[name]:fn+' '})[name]!==info.before,name+' mutated');
    }
  }
});
