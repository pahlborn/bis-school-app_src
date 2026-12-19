// #456 D-06 R02. Historical comparisons run against the exact DU01 source.
// A different file, function or hash must pass through unchanged.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import r03 from './fixtures/d06-r03-allowance.json' with {type:'json'};
import pin from './fixtures/d06-allowance.json' with {type:'json'};

const sha=s=>createHash('sha256').update(s).digest('hex');
let prior, r02;
export function reviewedD06R02(){
  if(!r02){
    r02=execFileSync('git',['show',r03.baseline+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(r02),r03.before);
    assert.equal(r03.before,pin.after);
  }
  return r02;
}

export function withoutD06R03(file,source){
  return file==='index.html'&&sha(source)===r03.after?reviewedD06R02():source;
}

export function invertD06R03Functions(actual){
  const before={...actual};
  for(const [name,{after,range}] of Object.entries(r03.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===after)
      before[name]=range?reviewedD06R02().slice(...range):null;
  }
  return before;
}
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
  source=withoutD06R03(file,source);
  return file==='index.html'&&sha(source)===pin.after?reviewedDU01():source;
}

export function invertD06Functions(actual){
  actual=invertD06R03Functions(actual);
  const before={...actual};
  for(const [name,{after,range}] of Object.entries(pin.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===after)
      before[name]=range?reviewedDU01().slice(...range):null;
  }
  return before;
}
