// #477 N02. Recover only the exact independently tested product. Every
// changed byte in another revision must reach the older historical guards.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import pin from './fixtures/n02-allowance.json' with {type:'json'};

const sha=s=>createHash('sha256').update(s).digest('hex');
const cache=new Map();
// The EP04/05 comparison must still check every byte of the reward logic.
// Only change the one historical sheet lookup in its expected source.
export function withCheckedSheetLookup(name,expected){
  if(name!=='showResults')return expected;
  const old="store.get('sheets',[]).find(x=>x.id===state.sheet.id)";
  assert.equal(expected.split(old).length,2);
  return expected.replace(old,'activeSheet()');
}

export function n02Original(file){
  if(!cache.has(file)){
    const input=execFileSync('git',['show',pin.baseline+':'+file],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(input),pin.files[file].before);
    cache.set(file,input);
  }
  return cache.get(file);
}

export function withoutN02(file,source){
  return Object.hasOwn(pin.files,file)&&sha(source)===pin.files[file].after?n02Original(file):source;
}

export function invertN02Functions(actual){
  const before={...actual};
  for(const [name,{after,range}] of Object.entries(pin.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===after)
      before[name]=range?n02Original('index.html').slice(...range):null;
  }
  return before;
}
