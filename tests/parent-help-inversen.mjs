// #474 · undo only the reviewed U01 bytes before applying both I01 guards.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

export const helpPin=JSON.parse(readFileSync(new URL('./fixtures/parent-help-allowance.json',import.meta.url)));
const sha=source=>createHash('sha256').update(source).digest('hex');
let prior;
function original(){
  if(!prior){
    prior=execFileSync('git',['show',helpPin.baseline+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(prior),'8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d');
  }
  return prior;
}

export function invertParentHelpFile(file,source){
  return file==='index.html'&&sha(source)===helpPin.afterSHA256?original():source;
}

export function invertParentHelpFunctions(actual){
  const result={...actual};
  for(const [name,digest] of Object.entries(helpPin.functions)){
    if(typeof actual[name]!=='string'||sha(actual[name])!==digest)continue;
    result[name]=name==='helpHTML'?original().match(/^function helpHTML\(a\)\{[\s\S]*?^\}/m)[0]:null;
  }
  return result;
}
