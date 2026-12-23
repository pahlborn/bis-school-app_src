// #473 R54 · #506 + #508. The historical pins start at the unmodified Build 417.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {withoutI04,invertI04Functions} from './bq-417-i04-inversen.mjs';
import pin from './fixtures/bq-417-i03.json' with {type:'json'};

const sha=s=>createHash('sha256').update(s).digest('hex');
const build417='6fcff8f81e00123713faf98df41f49365c24a53f97d05c1090a28c19de2e62ef';
const integrated='caa6e88ea03dbb2c9f0a229072a92b10d790bc6ec466cb138a922da55e43de2a';
let original;
function baseline(){
  if(original===undefined){
    const text=execFileSync('git',['show',pin.baseline+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6,
    });
    assert.equal(sha(text),build417,'unmodified Build 417');
    original=text;
  }
  return original;
}

// Each edit specifies the R53 ID, old first line/count, new first line/count
// and digest of the exact replacement. No tolerance for a changed neighbour.
export function restore417(source){
  const before=baseline().split('\n'),current=source.split('\n');
  let oldEnd=0,newEnd=0;
  const restored=[];
  for(const [id,oldLine,removed,line,added,digest] of pin.edits){
    const i=oldLine-1,j=line-1;
    assert.ok(i>=oldEnd&&j>=newEnd&&i-oldEnd===j-newEnd,id+' ranges');
    assert.equal(sha(current.slice(j,j+added).join('\n')),digest,id+' at line '+line);
    restored.push(...current.slice(newEnd,j),...before.slice(i,i+removed));
    oldEnd=i+removed;
    newEnd=j+added;
  }
  const result=restored.concat(current.slice(newEnd)).join('\n');
  assert.ok(result===baseline(),'foreign byte outside approved BQ-417 edits');
  return result;
}

export function without417(file,source){
  source=withoutI04(file,source);
  // VIS-060 · only a 401 has this extra device-access reason. Keep the
  // generic access error, surrounding transport and all other codes pinned.
  if(file==='src/module/github.mjs'&&sha(source)==='f8a8825f7e67c4262790dfbd35129b8f9bcf1a1d66f265e988373b83eb797805'){
    const prior=source.replace("if(status===401)throw ghsFehler('zugang',{ursache:'geraetezugang'});",
      "if(status===401)throw ghsFehler('zugang');");
    assert.equal(sha(prior),'c473d075859cb43467bf3fd9cce1a94c51e3514a8e13040b15230f11fb190290');
    return prior;
  }
  return file==='index.html'&&sha(source)===integrated?restore417(source):source;
}

export function invert417Functions(actual){
  actual=invertI04Functions(actual);
  const result={...actual};
  for(const [name,[range,digest]] of Object.entries(pin.functions)){
    if(typeof actual[name]!=='string'||sha(actual[name])!==digest)continue;
    result[name]=range?baseline().slice(range[0],range[0]+range[1]):null;
  }
  return result;
}
