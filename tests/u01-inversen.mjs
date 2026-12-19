// #477 · U01 follows the reviewed I01 snapshot. Keep both historical
// guard paths and pass every unrecognized edit on to them unchanged.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

export const pinU01=JSON.parse(readFileSync(new URL('./fixtures/u01-allowance.json',import.meta.url)));
const sha=source=>createHash('sha256').update(source).digest('hex');
const cache=new Map();
function original(path){
  if(!cache.has(path)){
    const text=execFileSync('git',['show',pinU01.baseline+':'+path],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(text),pinU01.files[path].beforeSHA256);
    cache.set(path,text);
  }
  return cache.get(path);
}

export function invertU01File(path,source){
  if(!Object.hasOwn(pinU01.files,path)||sha(source)!==pinU01.files[path].afterSHA256)return source;
  return original(path);
}

export function invertU01Functions(actual){
  const result={...actual};
  for(const [name,{afterSHA256,start,length}] of Object.entries(pinU01.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===afterSHA256)
      result[name]=length?original('index.html').slice(start,start+length):null;
  }
  return result;
}
