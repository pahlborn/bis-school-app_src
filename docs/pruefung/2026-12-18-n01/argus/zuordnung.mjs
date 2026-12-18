// T05 Argus R01 · Nur lokale synthetische Daten, App und Module aus unverändertem Checkout.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const file=k=>pathToFileURL(resolve(k));
const {appSandbox,stellbareUhr,text}=await import(file('tests/app-sandbox.mjs'));
const {derive}=await import(file('src/module/ableitung.mjs'));
const {mergeLog}=await import(file('src/module/ereignisse.mjs'));
const cases=JSON.parse(readFileSync('tests/fixtures/ueh-r02.json'));
for(const k of ['index.html','tests/module/ueh-r01.test.mjs','tests/fixtures/ueh-r02.json','src/module/ableitung.mjs'])
 console.log(k,createHash('sha256').update(readFileSync(k)).digest('hex'));
const a=cases.find(x=>x.id==='08.1').q,b=cases.find(x=>x.id==='04.1').q,r=cases.find(x=>x.q.world==='round').q;
const base=Date.parse('2026-12-18T12:00Z'),now=base+5000;
function vm(bauart='test',seed=474,at=0,speicher={}){
 const uhr=stellbareUhr(base+at),{holen:g}=appSandbox({bauart,seed,uhr,speicher});
 const get=k=>g('store').get(k,[]),events=()=>structuredClone(g('evKindZielLog(evPre()).liste()'));
 function answer(input,v){
  const q=structuredClone(input);
  assert(q.options.includes(v)&&v!==q.options[q.answer]);
  Object.assign(g('state'),{world:q.world,round:[q],idx:0,results:[null],sheet:null});
  g('renderQuestion')();g('observeAttempt')(q,false,v);
 }
 function check(list,lang='en'){
  g('setLang')(lang);
  const html=g('helpHTML')({k:'numbers',level:'c'});
  const first=Array.from(html.matchAll(/<p data-ueh-first>.*?<span[^>]*>(.*?)<\/span>/g),m=>text(m[1]));
  assert.deepEqual(first,list);
  assert.equal((html.match(/data-ueh-example/g)||[]).length,list.length);
  if(!list.length)assert(html.includes('phpart home'));
  return first.join('/')||'-';
 }
 function prepare(q){
  const items=[{q:structuredClone(q),res:null}],day=g('dayKey')();
  g('store').set('sheets',[{id:'argus',day,no:1,writing:'en',items}]);
  g('eventHook')('sheet_created',{sheet:'argus',day,no:1,writing:'en',items});
  g('sheetResult')('argus',0,'no');
  assert.equal(get('attempts').at(-1).sheet,'argus:0');
  assert.equal(get('attempts').at(-1).response,undefined);
 }
 return {g,uhr,get,events,answer,check,prepare};
}
console.log('start',new Date().toISOString(),process.version);
const {geraetAbgleichen}=await import(file('src/module/geraeteabgleich.mjs'));
const {newPersonKeys,publicKeysOf}=await import(file('src/module/krypto.mjs'));
const {lokalerSpeicher}=await import(file('src/module/speicher.mjs'));
// As in tests/zwei-geraete.test.mjs. Keys are ephemeral, storage never leaves this process.
async function localSync(a,b,expected){
 const world=lokalerSpeicher({now:()=>now}),who={},verzeichnis={};
 for(const [id,role] of [['p_eltern','parent'],['p_kind','child']]){
  const keys=await newPersonKeys(),pub=await publicKeysOf(keys);
  who[id]={role,keys,pub};verzeichnis[id]={role,pub};
 }
 const pre='bq2_p_kind__',key=pre+'events';
 const kinder=[{id:'p_kind',pre,anker:{person:'p_eltern',...verzeichnis.p_eltern}}];
 function endpoint(id,d){
  const m=new Map([['bq2_evDevice',JSON.stringify(d)]]);
  const ablage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v))};
  return {m,sync:async at=>{
   const r=await geraetAbgleichen({ablage,zugang:world.geraet(d),personen:{[id]:who[id]},kinder,verzeichnis,now:base+at,heute:'2026-12-18'});
   assert.deepEqual(r.verworfen,[]);
   assert.equal(r.bereiche['kind:lern:p_kind'].ok,true);
   return r.inDieApp;
  }};
 }
 const p=endpoint('p_eltern','d_Parent'),x=endpoint('p_kind',a[0].device),y=endpoint('p_kind',b[0].device);
 await p.sync(-60000);await x.sync(-50000);await y.sync(-40000);
 for(const [ep,log] of [[x,a],[y,b]]){
  assert(log.every(e=>e.author==='p_kind'&&e.device===log[0].device));
  ep.m.set(key,JSON.stringify(log));
 }
 await x.sync(1000);await y.sync(2000);const incoming=await p.sync(3000);
 const delivered=JSON.parse(p.m.get(key));
 assert.deepEqual(delivered,expected);
 const people={version:2,users:[{id:'p_kind',user:'synthetic-k',kind:'child'},{id:'p_eltern',user:'synthetic-p',kind:'adult'}],guardians:[{child:'p_kind',adult:'p_eltern'}]};
 const app=appSandbox({bauart:'test',seed:478,uhr:stellbareUhr(now),speicher:Object.fromEntries(p.m),
   anpassen:h=>h.replace('/*BQ_KONTEN*/null',JSON.stringify(people))});
 const g=app.holen;
 g('parentAccess=true;adultUser=accByRef({id:"p_eltern"});state.routeKidId="p_kind";syncViewUser();');
 assert.equal(g('parentTaskAccess')('p_kind'),true);
 const answers=['en','de'].map(lang=>{
   g('setLang')(lang);
   const html=g('parentSubjectHTML')('maths');
   const node=app.ctx.document.createElement('section');node.innerHTML=html;
   const card=node.querySelector('[data-parent-quest="numbers"]');
   assert(card);
   return card.querySelectorAll('[data-ueh-first] span').map(e=>e.textContent).join('/')||'-';
 });
 return {incoming,answers};
}
async function device(seed,offset){
 const t=vm('test',seed,offset),sheet=t.g('buildSheet')(['numbers']),q=sheet.items[0].q;
 const answer=seed===476?'843':'346';
 assert.equal(q.options[q.answer],seed===476?'842':'347');
 await t.uhr.vor(seed===476?100:200);
 t.answer(q,answer);
 t.check([answer]);
 await t.uhr.vor(50);
 t.g('startSheetRound')(sheet.id);
 assert.equal(t.g('state').round[0].prompt,q.prompt);
 t.g('showWorked')();
 t.check([]);
 return t.events();
}
const one=await device(476,0);
for(const offset of [1,0]){
 const two=await device(477,offset);
 const {events,conflicts,invalid}=mergeLog([one,two],now);
 assert.equal(invalid.length+conflicts.length,0);
 assert.equal(events.length,one.length+two.length);
 const creates=events.filter(e=>e.type==='sheet_created'), results=events.filter(e=>e.type==='sheet_result');
 assert.equal(new Set(creates.map(e=>e.device)).size,2);
 assert.equal(new Set(creates.map(e=>e.payload.sheet)).size,1+offset);
 assert.equal(results.length,2);
 assert(results.every(e=>e.payload.index===0&&e.payload.res==='no'));
 const expected=derive(events,{now}),t=vm('test',480,5000,{bq2_events:JSON.stringify(events)});
 assert.equal(expected.sheets.length,1+offset);
 assert.equal(t.get('due').length,2);
 assert.equal(t.get('sheets').length,1+offset);
 assert.equal(t.get('attempts').filter(e=>e.sheet).length,1+offset);
 const first=['en','de'].map(lang=>t.check(offset?[]:['346'],lang));
 const synced=await localSync(one,two,events);
 assert.deepEqual(synced.answers,first);
 console.log('2VM',JSON.stringify({synced,offset,sheet:creates.map(e=>e.payload.sheet),at:creates.map(e=>e.at),
  resultAt:results.map(e=>e.at),results:results.length,valid:events.length,conflicts:0,sheets:expected.sheets.length,
  prior:['843','346'],due:t.get('due').length,sheetRows:t.get('attempts').filter(e=>e.sheet).length,first}));
}
// Isolate one differing field on a copy of the exact 08.1 event stream preceding assertion 154.
{
 const t=vm();t.answer(a,'89');t.prepare(a);
 for(let i=0;i<7;i++){t.g('buildSheet')(['round']);await t.uhr.vor(1);}
 const initial=t.events();
 for(const sameStamp of [false,true])for(const sameKey of [false,true])for(const sameEvent of [false,true]){
  const log=structuredClone(initial),cs=log.filter(e=>e.type==='sheet_created'&&e.payload.sheet!=='argus');
  assert.equal(cs.length,7);
  const x=cs[2],y=cs[3];
  if(sameStamp)y.at=x.at;
  if(sameKey)y.payload.sheet=x.payload.sheet;
  if(sameEvent)y.id=x.id;
  const {events,invalid,conflicts}=mergeLog([log],now);
  assert.equal(invalid.length,0);assert.equal(conflicts.length,+sameEvent);
  const s=derive(log,{now});
  assert.equal(s.sheets.length,(sameKey||sameEvent)?7:8);
  assert(s.sheets.some(x=>x.id==='argus'));
  console.log('replay',JSON.stringify({sameStamp,sameKey,sameEvent,createdAfterMerge:events.filter(e=>e.type==='sheet_created').length,
    conflicts:conflicts.length,saved:s.sheets.length}));
 }
}
for(const bauart of ['live','test']){
 for(const shifted of [0,1]){
  const t=vm(bauart),first=t.g('buildSheet')(['numbers']);
  await t.uhr.vor(shifted);
  const next=t.g('buildSheet')(['round']);
  assert.equal(first.id===next.id,!shifted);
  t.g('startSheetRound')(next.id);
  const opened=t.g('state').round[0].world;
  assert.equal(opened,shifted?'round':'numbers');
  t.g('showWorked')();
  const due=t.get('due').at(-1).q.world;
  assert.equal(due,opened);
  console.log('alias',JSON.stringify({bauart,shifted,saved:t.get('sheets').length,requested:'round',opened,due}));
 }
 for(const q of [a,b,r])for(const clash of [false,true]){
  const t=vm(bauart);t.answer(a,'89');t.prepare(q);
  const trace=[],held=q===a?[]:['89'],lost=q===r?['89']:[];
  const sample=i=>{
   const ss=t.get('sheets'),original=ss.some(s=>s.id==='argus'),stored=i-Number(i>=4&&clash&&bauart==='test');
   assert.equal(original,stored<8);assert.equal(ss.length,Math.min(8,stored+1));
   assert.equal(t.get('attempts').at(-1).sheet,'argus:0');
   const expected=original?held:lost;
   const ans=t.check(expected);
   assert.equal(t.check(expected,'de'),ans);
   trace.push([i,ss.length,+original,ans]);
  };
  sample(0);
  for(let i=1;i<=9;i++){
   await t.uhr.vor(Number(!(i===4&&clash)));
   t.g('buildSheet')(['round']);
   if(i>=7)sample(i);
  }
  t.answer(a,'87');
  t.check(['87'],'de');
  console.log('lifecycle',JSON.stringify({bauart,task:q===a?'08.1':q===b?'04.1':'round',clash,trace,fresh:t.check(['87'])}));
 }
}
console.log('end',new Date().toISOString());
