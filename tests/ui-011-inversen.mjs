import {invertF017File,invertF017Functions} from './f017-inversen.mjs';
import {invertF018File,invertF018Functions} from './f018-inversen.mjs';
// #457 · pass only the exact reviewed card through the historical source guards.
// A changed byte in or outside the card must still reach those guards unmodified.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

export const pin011=JSON.parse(readFileSync(new URL('./fixtures/ui-011-allowance.json',import.meta.url)));
const sha=s=>createHash('sha256').update(s).digest('hex');
let prior;
function original(){
  if(!prior){
    prior=execFileSync('git',['show',pin011.baseline+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(prior),pin011.beforeSHA256);
  }
  return prior;
}

export function invertUI011File(file,source){
  // Both approvals start with the same bytes. Only their joint result may
  // pass through the older guards. Any other input must remain unmodified.
  const subjects=invertF017File(file,source),history=invertF018File(file,source);
  assert.ok(subjects===history,'F-017 and F-018 must agree on the integrated source');
  source=subjects;
  return file==='index.html'&&sha(source)===pin011.afterSHA256?original():source;
}

export function invertUI011Functions(actual){
  // Function sets overlap at parentSubjectHTML, with the same original slice.
  actual=invertF018Functions(invertF017Functions(actual));
  const result={...actual};
  for(const [name,{afterSHA256,start,length}] of Object.entries(pin011.functions)){
    const value=actual[name];
    if(value===null?afterSHA256===null:typeof value==='string'&&sha(value)===afterSHA256){
      result[name]=length?original().slice(start,start+length):null;
    }
  }
  return result;
}
