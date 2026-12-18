// Argus N02 R01 · Nur lokale synthetische Eingaben. Pfade Stand und Vergleich.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync as exec} from 'node:child_process';
const sha=x=>createHash('sha256').update(x).digest('hex');
const rev=dir=>exec('git',['-C',dir,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
const [A,B]=process.argv.slice(2).map(p=>resolve(p));
assert(A&&B);
const before='0950d3b49ab1875939fa012a6770863e1f69c7dc';assert.equal(rev(B),before);
const current=rev(A),baseline=current===before;
for(const root of new Set([A,B])){
 exec('git',['-C',root,'diff','--quiet','HEAD','--','index.html','src/module','tests/app-sandbox.mjs','werkzeug','tests/fixtures/ueh-r02.json']);
 console.log('pin',rev(root),sha(read(root+'/index.html')));
}
const load=(root,name)=>import(pathToFileURL(resolve(root,name)));
const lib=await load(A,'tests/app-sandbox.mjs'),oldLib=await load(B,'tests/app-sandbox.mjs');
const mod=name=>load(A,'src/module/'+name+'.mjs');
const oldMod=name=>load(B,'src/module/'+name+'.mjs');
const {appSandbox,stellbareUhr,text}=lib;
const {derive}=await mod('ableitung');
const {mergeLog,checkEvent,newEvent}=await mod('ereignisse');
const {checkEvent:oldCheck,mergeLog:oldMerge}=await oldMod('ereignisse');
const {derive:oldDerive}=await oldMod('ableitung');
const cases=JSON.parse(read(A+'/tests/fixtures/ueh-r02.json'));
const a=cases.find(x=>x.id==='08.1').q,b=cases.find(x=>x.id==='04.1').q,r=cases.find(x=>x.q.world==='round').q;
const base=Date.parse('2026-12-18T12:00Z'),now=base+5000;
function vm(bauart='test',seed=474,at=0,speicher={},orig=false,other={}){
 const x=orig?oldLib:lib,uhr=x.stellbareUhr(base+at),app=x.appSandbox({bauart,seed,uhr,speicher,...other}),g=app.holen;
 const get=k=>g('store').get(k,[]),events=()=>structuredClone(g('evKindZielLog(evPre()).liste()'));
 function answer(input,v){
  const q=structuredClone(input);
  assert(q.options.includes(v)&&v!==q.options[q.answer]);
  Object.assign(g('state'),{world:q.world,round:[q],idx:0,results:[null],sheet:null});
  g('renderQuestion')();g('observeAttempt')(q,false,v);
 }
 function first(lang='en',k='numbers'){
  g('setLang')(lang);
  const html=g('helpHTML')({k,level:'c'});
  const list=Array.from(html.matchAll(/<p data-ueh-first>.*?<span[^>]*>(.*?)<\/span>/g),m=>text(m[1]));
  assert.equal((html.match(/data-ueh-example/g)||[]).length,list.length);
  if(!list.length)assert(html.includes('phpart home'));
  return list.join('/')||'-';
 }
 function check(list,lang){const value=first(lang);assert.equal(value,list.join('/')||'-');return value;}
 function prepare(q){
  const items=[{q:structuredClone(q),res:null}],day=g('dayKey')();
  g('store').set('sheets',[{id:'argus',day,no:1,writing:'en',items}]);
  g('eventHook')('sheet_created',{sheet:'argus',day,no:1,writing:'en',items});
  g('sheetResult')('argus',0,'no');
  assert.equal(get('attempts').at(-1).sheet,'argus:0');
  assert.equal(get('attempts').at(-1).response,undefined);
 }
 return {app,g,uhr,get,events,answer,first,check,prepare};
}
function valid(log){
 assert(log.every(e=>e.v===1&&checkEvent(e).length===0&&oldCheck(e).length===0));
 const m=mergeLog([log,log],now);
 assert.equal(m.events.length,new Set(log.map(e=>e.id)).size);
 assert.equal(m.invalid.length+m.conflicts.length,0);
 assert.deepEqual(oldMerge([log],now).events,m.events);
 return m.events;
}
function event(type,payload,ms=0){
 const e=newEvent({type,payload,author:'p_kind',device:'d_01',at:new Date(base+ms).toISOString()});
 assert.deepEqual(checkEvent(e),[]);return e;
}
const key=q=>q.dueId||[q.prompt||'',q.visual||'',q.options?q.options.slice().sort().join('/'):'',q.items?q.items.slice().sort().join('/'):'',q.kind==='mc'?q.options[q.answer]:q.answer].join('|');
const emit=(id,data)=>console.log(id,JSON.stringify(data));
console.log('start',new Date().toISOString(),process.version,baseline?'before':'after');
export {assert,mod,oldMod,appSandbox,stellbareUhr,text,derive,oldDerive,mergeLog,checkEvent,oldCheck,base,now,baseline,cases,a,b,r,vm,valid,event,key,emit};
