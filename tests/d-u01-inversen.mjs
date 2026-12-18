// #456 D-U01. Historical comparisons run against the exact N01 source.
// A different file, function or hash must pass through unchanged.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {withoutD06,invertD06Functions} from './d06-inversen.mjs';
import pin from './fixtures/d-u01-allowance.json' with {type:'json'};

const sha=s=>createHash('sha256').update(s).digest('hex');
let prior;
export function reviewedN01(){
  if(!prior){
    prior=execFileSync('git',['show',pin.baseline+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(prior),pin.before);
  }
  return prior;
}

export function withoutDU01(file,source){
  source=withoutD06(file,source);
  return file==='index.html'&&sha(source)===pin.after?reviewedN01():source;
}

export function invertDU01Functions(actual){
  actual=invertD06Functions(actual);
  const before={...actual};
  for(const [name,{after,range}] of Object.entries(pin.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===after)
      before[name]=range?reviewedN01().slice(...range):null;
  }
  return before;
}
