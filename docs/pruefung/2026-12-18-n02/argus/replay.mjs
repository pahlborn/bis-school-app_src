// Kontrollierte V1-Protokolle. Rein lokale Projektion, keine Aussage über Zustellung oder Bedienfolge.
import {assert,mod,oldMod,base,now,baseline,a,b,r,vm,valid,key,event,derive,emit} from './basis.mjs';
const {makeSnapshot,stateFrom}=await mod('schnappschuss'),old=await oldMod('schnappschuss'),{evProtokoll}=await mod('lesen');
const day='2026-12-18',id='2026-12-18-mxsxrpc0';
const created=(q,ms=0,sheet=id)=>event('sheet_created',{sheet,day,no:ms+1,writing:'en',items:[{q,res:null}]},ms);
const result=(q,ms,res='no',sheet=id)=>event('sheet_result',{sheet,index:0,res,day,qid:key(q)},ms);
const review=(q,ms)=>event('review',{day,qid:key(q),box:0,question:{...q,dueId:key(q)},dueAt:'2026-12-19'},ms);
const answer=(q,v,ms)=>event('answer',{day,skill:q.world,level:2,qid:key(q),attempt:1,ok:false,response:v},ms);
const oldAnswer=[review(a,1),answer(a,'89',2)];
const duplicate=[created(b),...oldAnswer,created(a,3),review(b,4),result(b,5),review(a,6),result(a,7)];
const late=[created(a),...oldAnswer,...Array.from({length:8},(_,i)=>created(b,i+3,'shift'+i)),review(a,11),result(a,12)];
const toRaw=s=>Object.fromEntries(['attempts','sheets','due'].map(k=>['bq2_'+k,JSON.stringify(s[k])]));
const render=s=>vm('live',474,5000,toRaw(s)).first();
const shape=s=>({sheets:s.sheets.length,slots:s.attempts.filter(x=>x.sheet).length,
  inconsistent:s.sheets.filter(sh=>sh.items.some(i=>i.rec?.due&&key(i.q)!==i.rec.due)).length,
  results:s.sheets.flatMap(sh=>sh.items.map(it=>it.res||'-')).join('/'),due:s.due.length});
for(const [kind,input,expected] of [
 ['unique',[created(b),...oldAnswer,review(b,4),result(b,5)],'89'],
 ['repeat',[...duplicate.slice(0,3),duplicate[0],review(b,4),result(b,5)],'89'],
 ['duplicate',duplicate,'-'],
 ['fresh',[...duplicate,review(a,8),answer(a,'87',9)],'87'],
 ['swapped',[created(a),...oldAnswer,created(b,3),review(a,4),result(a,5),review(b,6),result(b,7)],'-'],
 ['foreign',[created(r),...oldAnswer,created(a,3),review(a,4),result(a,5)],'-'],
 ['mismatch',[created(b),...oldAnswer,review(a,4),result(a,5)],'-'],
 ['late',late,'-'],
 ['late-fresh',[...late,review(a,13),answer(a,'87',14)],'87'],
 ['discard',[created(b),created(a,1),event('sheet_discarded',{sheet:id},2)],'-']]){
 const log=valid(input);
 const s=derive(log,{now});
 const t=vm('test',474,5000,{bq2_events:JSON.stringify(log)});
 const shown=t.first(),de=t.first('de');
 assert.equal(de,shown);
 const p=evProtokoll({laden:()=>[],speichern:()=>{},now:()=>now});p.stand();
 for(const ev of log){p.schreiben(p.liste().concat(ev));p.stand();}
 const full=shape(s),inc=shape(p.stand());
 const cut=[...new Set([1,Math.floor(log.length/2),log.length])];
 const snaps=[];
 for(const n of cut){
   const opt={now,author:'p_eltern',device:'d_01'};
   const snap=await makeSnapshot(log.slice(0,n),opt);
   const from=await stateFrom(log.slice(n),snap,{now});
   if(JSON.stringify(shape(from.state))!==JSON.stringify(full))snaps.push(n);
 }
 const oldSnap=await old.makeSnapshot(log,{now,author:'p_eltern',device:'d_01'});
 const historical=(await stateFrom([],oldSnap,{now})).state;
 emit(kind,{expected,shown,full,incEqual:JSON.stringify(inc)===JSON.stringify(full),splitDeltas:snaps,oldSnapshotOnly:render(historical)});
}
console.log('end',new Date().toISOString());
// Verlustgrenze ohne Rohereignisse. Zwei V1-Verläufe in der alten Ableitung vergleichen.
const {derive:legacy}=await oldMod('ableitung');
const collapsed=legacy(late,{now}),clean=legacy(late.slice(0,-2),{now});
const same=JSON.stringify(collapsed)===JSON.stringify(clean);
emit('legacyLimit',{eventsWithout:late.length-2,eventsWith:late.length,same,changedKeys:Object.keys(collapsed).filter(k=>JSON.stringify(collapsed[k])!==JSON.stringify(clean[k]))});
