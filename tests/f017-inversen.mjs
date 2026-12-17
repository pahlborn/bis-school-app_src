import {invertParentHelpFile,invertParentHelpFunctions} from './parent-help-inversen.mjs';
// #467 F-017 · pass only the exact reviewed F-017 change through the historical source guards.
// A changed byte anywhere must still reach those guards unmodified.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

export const pin017=JSON.parse(readFileSync(new URL('./fixtures/f017-allowance.json',import.meta.url)));
const sha=s=>createHash('sha256').update(s).digest('hex');
let prior;
function original(){
  if(!prior){
    prior=execFileSync('git',['show',pin017.baseline+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(prior),pin017.beforeSHA256);
  }
  return prior;
}

export function invertF017File(file,source){
  source=invertParentHelpFile(file,source);
  return file==='index.html'&&sha(source)===pin017.afterSHA256?original():source;
}

export function invertF017Functions(actual){
  actual=invertParentHelpFunctions(actual);
  const result={...actual};
  for(const [name,{afterSHA256,start,length}] of Object.entries(pin017.functions)){
    const value=actual[name];
    if(value===null?afterSHA256===null:typeof value==='string'&&sha(value)===afterSHA256){
      result[name]=length?original().slice(start,start+length):null;
    }
  }
  return result;
}
