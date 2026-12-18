// #477 · F-022 U02. Only the exact registered document and function bodies
// can be projected onto the preceding source. Never normalise unknown edits.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import pin from './fixtures/f022-allowance.json' with {type:'json'};

export {pin as pin022};
const sha=s=>createHash('sha256').update(s).digest('hex');
let prior;
export function beforeF022(){
  if(!prior){
    prior=execFileSync('git',['show',pin.baseline+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(prior),pin.beforeSHA256);
  }
  return prior;
}

export function withoutF022(file,source){
  return file==='index.html'&&sha(source)===pin.afterSHA256?beforeF022():source;
}

export function invertF022Functions(actual){
  const result={...actual};
  for(const [name,{afterSHA256,start,length}] of Object.entries(pin.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===afterSHA256)
      result[name]=length?beforeF022().slice(start,start+length):null;
  }
  return result;
}
