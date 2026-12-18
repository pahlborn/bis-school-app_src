// Argus N02 Z04. V1-Kontrollen über die Grenze der Wiederherstellung.
import {assert,mod,a,b,valid,key,event,derive,oldDerive,now,emit} from './basis.mjs';
const {makeSnapshot,stateFrom}=await mod('schnappschuss'),{evProtokoll,altStand}=await mod('lesen');
const day='2026-12-18',id='2026-12-18-mxsxrpc0';
const sheet=(q,i=id)=>({id:i,no:1,day,writing:'en',items:[{q,res:null}]});
const created=(q,ms=0,i=id)=>event('sheet_created',{sheet:i,day,no:1,writing:'en',items:[{q,res:null}]},ms);
const result=(q,ms=3)=>event('sheet_result',{sheet:id,index:0,res:'no',day,qid:key(q)},ms);
const restore=(q,ms=1)=>event('restore_state',{field:'learning',state:{sheets:[sheet(q)]}},ms);
const del=(ms=3)=>event('sheet_discarded',{sheet:id},ms);
const version=s=>s.sheets.map(sh=>[sh.items[0].q.prompt===a.prompt?'a':'b',sh.items[0].res||'-'].join('')).join('');
const opt={author:'p_eltern',device:'d_00',now};
for(const [kind,input,expected] of [
 ['otherDevice',[created(a,0,id+'b'),restore(b),del()],''],
 ['sameContents',[created(b),restore(b),del()],''],
 ['reused',[created(a),restore(b),del()],'b-'],
 ['reusedAgain',[created(a),restore(b),restore(a,2),del()],'a-'],
 ['viaRestore',[restore(a,0),restore(b),del()],'b-'],
 ['knownLateResult',[created(a),restore(b),result(a)],'b-'],
 ['knownIntentResult',[created(a),restore(b),result(b)],'b-'],
 ['normalResult',[created(b),restore(b),result(b)],'bno'],
 ['earlyDiscard',[created(a),del(1),restore(b,2)],'b-'],
 ['unknownOrigin',[restore(b),del()],'']]){
 const log=valid(input),full=version(derive(log,{now})),old=version(oldDerive(log,{now}));
 const loops=[];
 for(const order of [log,[...log].reverse()]){
  const p=evProtokoll({laden:()=>[],speichern:()=>{},now:()=>now});p.stand();
  for(const e of order){p.schreiben([...p.liste(),e]);p.stand();}
  loops.push(version(p.stand()));
 }
 const snap=await makeSnapshot(log.slice(0,-1),opt);
 const kept=version((await stateFrom(log,snap,{now})).state);
 const suffix=version((await stateFrom(log.slice(-1),snap,{now})).state);
 emit('restore',{kind,expected,full,old,loops,kept,suffix});
 assert.equal(full,expected);
 assert.equal(kept,full);
 assert.deepEqual(loops,[full,full]);
}
for(const prior of [a,b]){
 const basis=()=>altStand({sheets:[sheet(prior)]});
 const p=evProtokoll({laden:()=>[],speichern:()=>{},basis,now:()=>now});p.stand();
 for(const ev of valid([restore(b),del()])){p.schreiben([...p.liste(),ev]);p.stand();}
 const left=version(p.stand());
 emit('initialStore',{prior:prior===a?'other':'same',left});assert.equal(left,prior===a?'b-':'');
}
console.log('end',new Date().toISOString());
