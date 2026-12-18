// #456 D-06 R02. Historical comparisons run against the exact DU01 source.
// A different file, function or hash must pass through unchanged.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import pin from './fixtures/d06-allowance.json' with {type:'json'};

const sha=s=>createHash('sha256').update(s).digest('hex');
let prior;
export function reviewedDU01(){
  if(!prior){
    prior=execFileSync('git',['show',pin.baseline+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(prior),pin.before);
  }
  return prior;
}

export function withoutD06(file,source){
  return file==='index.html'&&sha(source)===pin.after?reviewedDU01():source;
}

export function invertD06Functions(actual){
  const before={...actual};
  for(const [name,{after,range}] of Object.entries(pin.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===after)
      before[name]=range?reviewedDU01().slice(...range):null;
  }
  return before;
}
