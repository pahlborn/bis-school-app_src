import {invertStand7File} from '../stand7-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {profilePin,invertProfileFile,invertProfileFunctions} from '../profilkonflikt-436-inversen.mjs';
const root=new URL('../../',import.meta.url);
test('#436 · exact profile conflict changes, preserving every historical source guard',()=>{
  assert.equal(profilePin.baseline,'5bc470fa3eea4372073f5926e19b2351afd71bc1');
  assert.deepEqual(Object.keys(profilePin.files),['index.html']);
  for(const [file,pin] of Object.entries(profilePin.files)){
    const source=invertStand7File(file,readFileSync(new URL(file,root),'utf8'));
    const base=execFileSync('git',['show',profilePin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
    assert.ok(invertProfileFile(file,source)===base,file);
    assert.ok(invertProfileFile(file,source+'\n')!==base,'neighbor byte');
    const lines=source.match(/[^\n]*\n|[^\n]+$/g);
    for(const {start} of pin.edits){
      const mutated=[...lines];
      mutated.splice(start,0,'/* mutation */');
      assert.ok(invertProfileFile(file,mutated.join(''))!==base,file+' hunk '+start);
    }
    if(file==='index.html')for(const [name,info] of Object.entries(profilePin.functions)){
      const match=source.match(new RegExp('^(?:async )?function '+name+'\\(.*','m'));
      const fn=source.slice(match.index,match.index+info.length);
      assert.equal(fn.length,info.length);
      assert.ok(invertProfileFunctions({[name]:fn})[name]===info.before,name);
      assert.ok(invertProfileFunctions({[name]:fn+' '})[name]!==info.before,name+' mutated');
    }
  }
});
