import {invertGlanceFile} from '../glance-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {stand7Pin,invertStand7File,invertStand7Functions} from '../stand7-inversen.mjs';
const root=new URL('../../',import.meta.url);
test('#440 · exact Stand 7 changes, preserving every historical source guard',()=>{
  assert.equal(stand7Pin.baseline,'e0ada473d5e42cc9a87c2b423b99da4683074f63');
  assert.deepEqual(Object.keys(stand7Pin.files),['index.html']);
  for(const [file,pin] of Object.entries(stand7Pin.files)){
    const source=invertGlanceFile(file,readFileSync(new URL(file,root),'utf8'));
    const base=execFileSync('git',['show',stand7Pin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
    assert.ok(invertStand7File(file,source)===base,file);
    assert.ok(invertStand7File(file,source+'\n')!==base,'neighbor byte');
    const lines=source.match(/[^\n]*\n|[^\n]+$/g);
    for(const {start} of pin.edits){
      const mutated=[...lines];
      mutated.splice(start,0,'/* mutation */');
      assert.ok(invertStand7File(file,mutated.join(''))!==base,file+' hunk '+start);
    }
    if(file==='index.html')for(const [name,info] of Object.entries(stand7Pin.functions)){
      const match=source.match(new RegExp('^(?:async )?function '+name+'\\(.*','m'));
      const fn=source.slice(match.index,match.index+info.length);
      assert.equal(fn.length,info.length);
      assert.ok(invertStand7Functions({[name]:fn})[name]===info.before,name);
      assert.ok(invertStand7Functions({[name]:fn+' '})[name]!==info.before,name+' mutated');
    }
  }
});
