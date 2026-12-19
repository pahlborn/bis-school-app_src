import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createParentLoadOperation, parentLoadAwait, parentLoadAbortError } from '../ui010d/src/module/parent-loading.mjs';

const path = new URL('../ui010d/index.html', import.meta.url);
const source = readFileSync(path, 'utf8');
const segment = (first, next) => {
  const start = source.indexOf(first);
  const end = source.indexOf(next, start);
  assert.ok(start !== -1 && end > start);
  return source.slice(start, end);
};
const product = [
  segment('const kontoStatus=', 'const $ ='),
  segment('function kontoKontextEnde()', '/* a child in the middle of a round:'),
  segment('function kontoFehlerklasse(result)', '/* own entries (eventHook):'),
].join('\n');
const t0 = Date.parse('2026-12-18T19:44:00.000Z');
function deferred() {
  let arrived, release;
  return { entered: new Promise(r => { arrived = r; }), arrive: arrived, gate: new Promise(r => { release = r; }), release };
}
function scenario() {
  let now = t0;
  let admission = true;
  let actor = 'synthetic-parent-a';
  let calls = 0;
  let transport = async () => ({bericht:{bereiche:{person:{ok:true}},verworfen:[]}});
  const context = vm.createContext({
    Date:{now:()=>now}, KONTO_UI:true, parentAccess:true, kontoOffen:new Map([['fixture',{}]]),
    kontoLauf:null, kontoOperation:null, kontoNochmal:false, kontoBericht:null, kontoLoeschtGerade:false,
    parentLoading:null, parentLoadNotice:null, state:{screen:'about',aboutTab:'sheets'}, kontoAuftraege:new Map(),
    kontoIch:()=>({kennung:actor}), kontoZugang:()=>admission?{}:null,
    createParentLoadOperation, parentLoadAbortError, parentLoadAwait,
    localStorage:{}, kontoKonto:id=>({kennung:id}), kontoPlanen:()=>{},
    beginSyncRejectionObservation:()=>({}), finishSyncRejectionObservation:()=>({verworfen:[]}),
    kontoEinladungen:()=>[], kontoInRunde:()=>false, dayKey:()=>'', kontoGeraetName:()=>'', kontoNachAbgleich:()=>{},
    kontoInitialnamen:async()=>{}, kontoKindPendingNachAbgleich:async()=>{}, kontoKindPendingPruefen:async()=>false,
    kontoNeuZeichnen:()=>{}, kontoNeuAnmelden:()=>null, kontoNeueKennung:()=>false,
    kontoZeileAuffrischen:()=>{}, kontoKopfAuffrischen:()=>{},
    anmPflichtbereiche:()=>new Set(['person']),
    anmAbschluss:({bericht})=>!!bericht.bereiche.person?.ok,
    anmAbgleich:async()=>{calls++;return transport();},
  });
  const api = vm.runInContext(product+'\n({sync:kontoAbgleich,end:kontoKontextEnde,state:kontoStatus})',context);
  return {
    api, context, clock:ms=>{now=ms;}, current:()=>now, actor:id=>{actor=id;},
    admission:enabled=>{admission=enabled;}, transport:work=>{transport=work;},
    calls:()=>calls, read:()=>JSON.parse(JSON.stringify(api.state)),
  };
}
async function run(name, check) {
  const result = await check(scenario());
  console.log(JSON.stringify({name,...result}));
}
await run('First success: start and confirmation belong to one run', async s => {
  s.transport(async()=>{s.clock(t0+166);return {bericht:{bereiche:{person:{ok:true}},verworfen:[]}};});
  await s.api.sync();
  const {versuch,last,letzter,stand}=s.read();
  assert.equal(versuch,t0);assert.equal(letzter,t0+166);assert.equal(stand,'bestaetigt');assert.equal(s.calls(),1);
  return {versuch,letzter,stand,calls:s.calls()};
});
await run('A later failure records start, preserves success, and exposes no failure time', async s => {
  await s.api.sync();s.clock(t0+356);
  const g=deferred();
  s.transport(async()=>{g.arrive();await g.gate;throw Object.assign(new Error('synthetic offline'),{code:'offline'});});
  const work=s.api.sync();await g.entered;
  const before=s.read();assert.equal(before.versuch,t0+356);assert.equal(before.fehler,null);
  s.clock(t0+2100);g.release();await work;
  const after=s.read();assert.equal(after.versuch,before.versuch);assert.equal(after.letzter,t0);assert.equal(after.fehler,'offline');
  return {versuch:after.versuch,letzter:after.letzter,syntheticObservedAt:s.current(),reason:after.fehler};
});
await run('Account change & preflight: stale timestamp remains while reported error is new', async s => {
  await s.api.sync();s.api.end();s.actor('synthetic-parent-b');s.admission(false);s.clock(t0+356);
  await s.api.sync();
  const st=s.read();assert.equal(st.letzter,0);assert.equal(st.versuch,t0);assert.equal(st.fehler,'zugang');assert.equal(s.calls(),1);
  return {currentActor:'B',versuch:st.versuch,letzter:st.letzter,reason:st.fehler,calls:s.calls()};
});
await run('Wait limit does not start another pass', async s => {
  await s.api.sync();s.clock(t0+356);
  s.transport(async()=>({limit:60000,bericht:{bereiche:{person:{fehler:'limit'}},verworfen:[]}}));
  await s.api.sync();s.clock(t0+500);await s.api.sync();
  const st=s.read();assert.equal(st.letzter,t0);assert.equal(st.versuch,t0+356);assert.equal(st.fehler,'limit');assert.equal(s.calls(),2);
  return {versuch:st.versuch,letzter:st.letzter,retryNotBefore:st.wartenBis,calls:s.calls()};
});
await run('Ordinary cancellation after start does not publish an outcome', async s => {
  await s.api.sync();s.clock(t0+356);
  const g=deferred();
  s.transport(async()=>{g.arrive();await g.gate;});
  const work=s.api.sync();await g.entered;
  await s.api.sync({abbrechen:true});g.release();await work;
  const st=s.read();assert.equal(st.letzter,t0);assert.equal(st.versuch,t0+356);assert.equal(st.fehler,null);assert.equal(st.stand,'laeuft');
  return {versuch:st.versuch,letzter:st.letzter,stand:st.stand,reason:st.fehler};
});
await run('An overlapping notification joins ongoing work without a new start', async s => {
  const g=deferred();
  s.transport(async()=>{g.arrive();await g.gate;return {bericht:{bereiche:{person:{ok:true}},verworfen:[]}};});
  const first=s.api.sync();await g.entered;s.clock(t0+356);
  const second=s.api.sync();assert.equal(first,second);assert.equal(s.read().versuch,t0);
  g.release();await second;assert.equal(s.calls(),1);
  return {versuch:s.read().versuch,letzter:s.read().letzter,calls:s.calls()};
});
await run('A second pass in a single controller operation overwrites raw attempt', async s => {
  const g=deferred(),h=deferred();
  s.transport(async()=>{if(s.calls()===1){g.arrive();await g.gate;}else{h.arrive();await h.gate;}return {bericht:{bereiche:{person:{ok:true}},verworfen:[]}};});
  const first=s.api.sync();await g.entered;s.clock(t0+356);
  s.api.state.neu=true;
  const followup=s.api.sync();assert.equal(first,followup);
  g.release();await h.entered;
  assert.equal(s.read().versuch,t0+356);assert.equal(s.read().letzter,0);
  s.clock(t0+920);h.release();await followup;
  assert.equal(s.calls(),2);assert.equal(s.read().letzter,t0+920);
  return {versuch:s.read().versuch,letzter:s.read().letzter,calls:s.calls(),controllerOperations:1};
});
await run('Wall clock reversal does not reverse causal order', async s => {
  await s.api.sync();s.clock(t0-1000);
  s.transport(async()=>{throw Object.assign(new Error('synthetic offline'),{code:'offline'});});
  await s.api.sync();
  const st=s.read();assert.ok(st.versuch<st.letzter);assert.equal(st.fehler,'offline');assert.equal(s.calls(),2);
  return {versuch:st.versuch,letzter:st.letzter,reason:st.fehler,calls:s.calls()};
});
await run('Exact same millisecond can belong to two separate runs', async s => {
  await s.api.sync();
  const first=s.read();assert.equal(first.versuch,first.letzter);assert.equal(s.calls(),1);
  s.transport(async()=>{throw Object.assign(new Error('synthetic offline'),{code:'offline'});});
  await s.api.sync();
  const two=s.read();assert.equal(two.versuch,two.letzter);assert.equal(s.calls(),2);assert.equal(two.fehler,'offline');
  return {versuch:two.versuch,letzter:two.letzter,reason:two.fehler,calls:s.calls()};
});
