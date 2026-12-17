import {invertParentHelpFile,invertParentHelpFunctions} from './parent-help-inversen.mjs';
// #440 F-018 · pass only the exact reviewed card through the historical source guards.
// A changed byte in or outside the card must still reach those guards unmodified.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

export const pin018=JSON.parse(readFileSync(new URL('./fixtures/f018-allowance.json',import.meta.url)));
const sha=s=>createHash('sha256').update(s).digest('hex');
let prior;
function original(){
  if(!prior){
    prior=execFileSync('git',['show',pin018.baseline+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(prior),pin018.beforeSHA256);
  }
  return prior;
}

export function invertF018File(file,source){
  source=invertParentHelpFile(file,source);
  return file==='index.html'&&sha(source)===pin018.afterSHA256?original():source;
}

export function invertF018Functions(actual){
  actual=invertParentHelpFunctions(actual);
  const result={...actual};
  for(const [name,{afterSHA256,start,length}] of Object.entries(pin018.functions)){
    const value=actual[name];
    if(value===null?afterSHA256===null:typeof value==='string'&&sha(value)===afterSHA256){
      result[name]=length?original().slice(start,start+length):null;
    }
  }
  return result;
}
