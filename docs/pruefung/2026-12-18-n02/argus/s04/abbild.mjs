// N02 S04. Voller V1-Verlauf, V1-Abbild mit dem vollen Verlauf oder nur seiner Fortsetzung.
import {assert,mod,base,now,valid,derive,a,key,emit} from '../abgabe/basis.mjs';
import {createHash} from 'node:crypto';
const {makeSnapshot,stateFrom}=await mod('schnappschuss'),{newEvent}=await mod('ereignisse');
const sha=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const id='2026-12-18-mxsxrpc0',day='2026-12-18';
const event=(type,payload,i,device='d_1')=>newEvent({type,payload,author:['sheet_created','sheet_result'].includes(type)?'p_kind':'p_eltern',at:new Date(base+i).toISOString(),device});
const paper={day,no:1,writing:'en',items:[{q:a,res:null}]};
const create=(i,identity=id)=>event('sheet_created',{sheet:identity,...paper},i,i===0?'d_1':'d_2');
const restore=i=>event('restore_state',{field:'learning',state:{sheets:[{id,...paper}]}},i);
const del=i=>event('sheet_discarded',{sheet:id},i,'d_3');
const mark=(i,identity=id)=>event('sheet_result',{sheet:identity,index:0,res:'no',day,qid:key(a)},i,'d_4');
const shift=Array.from({length:8},(_,i)=>create(i+1,'other'+i));
const status=s=>s.sheets.filter(x=>x.id===id).map(x=>x.items[0].res??'-').join('');
const one=create(0);
for(const [kind,prefix,suffix,expect,noHistory] of [
 ['ordinary',[one],[mark(20)],'no','no'],
 ['ordinary-del',[one],[del(20)],'',''],
 ['duplicate-transmission',[one],[one,mark(20)],'no','no'],
 ['distinct-next',[one],[create(10,'other'),mark(20)],'no','no'],
 ['restore-copy',[one],[restore(10),mark(20)],'no','no'],
 ['restore-initial',[restore(0)],[del(1),create(10),mark(20)],'-','-'],
 ['restore-and-new',[one,restore(1)],[del(2),create(10),mark(20)],'-','-'],
 ['discard-inside',[one],[del(1),create(10),mark(20)],'-','-'],
 ['eviction-inside',[one],[...shift,create(10),del(20)],'-','-'],
 ['discard-before-cut',[one,del(1)],[create(10),mark(20)],'-','no'],
 ['eviction-before-cut',[one,...shift],[create(10),del(20)],'-',''],
 ['both-before-cut',[one,del(1),create(10)],[del(20)],'-','']
]){
 const log=valid([...prefix,...suffix]);
 const opt={now,author:'p_eltern',device:'d_3'};
 const snap=await makeSnapshot(valid(prefix),opt);
 const full=derive(log,{now});
 const kept=await stateFrom(log,snap,{now}),only=await stateFrom(suffix,snap,{now});
 const partial=prefix.length>1?await stateFrom([prefix[0],...suffix],snap,{now}):null;
 emit('cut',{kind,now:new Date(now).toISOString(),upTo:snap.payload.upTo,digest:sha(log),full:status(full),kept:status(kept.state),identical:sha(full)===sha(kept.state),withoutHistory:status(only.state),partial:partial?.weg??null});
 assert.deepEqual(kept.state,full);assert.equal(status(full),expect);assert.equal(status(only.state),noHistory);
 if(partial)assert.deepEqual(partial,{state:null,weg:'nachladen'});
}
console.log('end',new Date().toISOString());
