// N02 T01/T03/T04 · K01/N01-Szenario 476/477 mit lokaler Gerätesynchronisierung.
import {assert,mod,appSandbox,stellbareUhr,derive,oldDerive,base,now,baseline,vm,valid,key,emit} from './basis.mjs';
const {geraetAbgleichen}=await mod('geraeteabgleich');
const {newPersonKeys,publicKeysOf}=await mod('krypto');
const {lokalerSpeicher}=await mod('speicher');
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
 assert.equal(await p.sync(3200),0);await x.sync(3400);await y.sync(3600);
 for(const c of [x,y])assert.deepEqual(JSON.parse(c.m.get(key)),expected);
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
async function device(seed,offset,orig=false){
 const t=vm('test',seed,offset,{},orig),sheet=t.g('buildSheet')(['numbers']),q=sheet.items[0].q;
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
const {makeSnapshot,stateFrom}=await mod('schnappschuss');
const {evProtokoll}=await mod('lesen');
const one=await device(476,0);
for(const [kind,offset] of [['same',0],['delta',1],...baseline?[]:[['mixed',0],['legacy',0]]]){
 const x=kind==='legacy'?await device(476,0,true):one;
 const y=await device(477,offset,['legacy','mixed'].includes(kind));
 const e=valid([...x,...y]);
 assert.equal(e.length,x.length+y.length);
 const creates=e.filter(i=>i.type==='sheet_created'),results=e.filter(i=>i.type==='sheet_result');
 assert.equal(new Set(creates.map(i=>i.device)).size,2);
 const ids=creates.map(i=>i.payload.sheet),clash=new Set(ids).size===1;
 assert.equal(results.length,2);
 assert(results.every(e=>e.payload.index===0&&e.payload.res==='no'));
 const projected=derive(e,{now}),t=vm('test',480,5000,{bq2_events:JSON.stringify(e)});
 assert.deepEqual(derive([...e,...e],{now}),projected);
 const old=oldDerive(e,{now});
 const proof=s=>s.sheets.map(sh=>[sh.items[0].q.options[0],sh.items[0].res,sh.items[0].rec?.due===key(sh.items[0].q)]);
 const rows=projected.attempts.filter(a=>a.sheet);
 const first=['en','de'].map(lang=>t.first(lang));
 const titles=s=>new Set(s.sheets.map(sh=>t.g('kidSheetName')(sh))).size;
 emit('projected',{kind,ids,events:e.length,due:projected.due.length,sheets:proof(projected),attempts:rows.length,first,distinctTitles:titles(projected),oldReader:proof(old)});
 for(const [a,b] of [[x,y],[y,x]]){
  const synced=await localSync(a,b,e);
  assert.deepEqual(synced.answers,first);
  emit('synced',{kind,firstSource:a===x?'A':'B',...synced});
 }
 const p=evProtokoll({laden:()=>[],speichern:()=>{},now:()=>now});
 p.stand();
 for(const ev of e){p.schreiben(p.liste().concat(ev));p.stand();}
 const full=p.stand();
 const snapshot=[];
 for(const n of [1,2,3,4,5,6,7,8,9,10,11,12,13,14]){
  const snap=await makeSnapshot(e.slice(0,n),{now,author:'p_eltern',device:'d_00'});
  if(!snap||e[n]?.at===snap.payload.upTo)continue;
  const s=await stateFrom(e.slice(n),snap,{now});
  if(JSON.stringify(s.state.sheets)!==JSON.stringify(projected.sheets)||JSON.stringify(s.state.attempts)!==JSON.stringify(projected.attempts))snapshot.push(n);
 }
 emit('continuation',{kind,fullSheets:proof(full),rows:full.attempts.filter(a=>a.sheet).length,incremental:p.zaehler.weiter,snapshotDiff:snapshot});
 if(!clash){
  assert.equal(new Set(rows.map(a=>a.sheet)).size,2);
  assert.equal(projected.sheets.length,2);assert.equal(projected.due.length,2);
  for(const s of [projected,old,full])assert(s.sheets.every(sh=>sh.items[0].res==='no'&&sh.items[0].rec.due===key(sh.items[0].q)));
  assert.equal(snapshot.length,0);
 }
 assert.equal(clash,kind==='legacy'||baseline&&kind==='same');
 if(!clash||!baseline)assert.deepEqual(first,['-','-']);
}
console.log('end',new Date().toISOString());
// Device A answers its first sheet while offline. Before A's result, B creates 7 or 8 more sheets.
const lag=await device(477,0);
for(const n of [7,8]){
 const other=vm('test',474,10);
 for(let i=0;i<n;i++){other.g('buildSheet')(['round']);await other.uhr.vor(1);}
 const more=other.events(),events=valid([...lag,...more]);
 const s=derive(events,{now}),t=vm('test',480,5000,{bq2_events:JSON.stringify(events)});
 const shown=t.first();
 const synced=await localSync(lag,more,events);
 t.answer(s.due[0].q,s.due[0].q.options[1]);
 emit('late',{n,sheets:s.sheets.length,attempts:s.attempts.filter(x=>x.sheet).length,due:s.due.length,shown,synced,fresh:t.first()});
}
console.log('end-late',new Date().toISOString());
