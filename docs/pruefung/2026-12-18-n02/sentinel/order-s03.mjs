import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const base=resolve(process.argv[2]),load=local=>import(pathToFileURL(resolve(base,local)));
const sha=raw=>createHash('sha256').update(raw).digest('hex');
const read=local=>readFileSync(resolve(base,local));
const pin=read('commit').toString().trim();
assert.equal(pin,'8ceb8e0747b58b23d9ce3e508ae632ff5c196e34');
assert.equal(sha(read('src/module/lesen.mjs')),'f986f23597f43cf5c635c86f2ac015181614ec79189df9e903bb58318f2961b6');
const {newEvent,checkEvent}=await load('src/module/ereignisse.mjs');
const {leSheetEvents}=await load('src/module/lesen.mjs');
const {appLesen}=await load('werkzeug/module.mjs');
const task=JSON.parse(read('tests/fixtures/ueh-r02.json'));
const day='2026-12-16',now=Date.parse(day+'T12:00:00Z'),id=day+'-'+now.toString(36);
const sheet=n=>({no:1,id,day,writing:'en',items:[{q:task.find(e=>e.id===n).q,res:null}]});
const orig=sheet('08.1'),next=sheet('04.1');
const event=(i,type,payload,offset=0)=>{
 const e=newEvent({type,payload,device:'d_synthetic',author:'p_SyntheticParent',at:new Date(now+offset).toISOString()},{rand:n=>new Uint8Array(n).fill(i)});
 assert.deepEqual(checkEvent(e),[]);return e;
};
const log=entry=>console.log(JSON.stringify({at:new Date().toISOString(),...entry}));
for(const bauart of ['live','test']){
 const raw=appLesen('utf8',{bauart});
 const present=raw.includes('mergeLog'),definition=raw.includes('function leSheetEvents(');
 assert.equal(present,bauart==='test');assert.equal(definition,bauart==='test');
 log({pin,bauart,bundle:sha(raw),present,definition});
}
for(const timed of [0,1])for(const reverse of [false,true])for(const mode of ['none','same','changed','base']){
 const events=[],creation=event(1,'sheet_created',{no:1,day,sheet:id,items:orig.items,writing:'en'});
 if(mode!=='base')events.push(creation);
 if(mode!=='none')events.push(event(2,'restore_state',{field:'learning',state:{sheets:[mode==='same'?orig:next],sheetNo:1}},timed));
 const answer=event(3,'sheet_result',{day,sheet:id,qid:'opaqueV1',index:0,res:'no'},2*timed);
 events.push(answer,structuredClone(answer),{v:0});
 if(reverse)events.reverse();
 const before=sha(JSON.stringify(events));
 let reads=0;
 const r=leSheetEvents(events,now,()=>{reads++;return mode==='base'?[orig]:[];});
 const actual=r.ordered.map(e=>e.type);
 const expected=[...(mode==='base'?[]:['sheet_created']),...(mode==='none'?[]:['restore_state']),'sheet_result'];
 const conflict=mode==='changed'||mode==='base';
 assert.deepEqual(actual,expected);assert.deepEqual([...r.blocked],conflict?[id]:[]);
 assert.equal(reads,mode==='none'?0:1);assert.equal(before,sha(JSON.stringify(events)));
 log({timed,reverse,mode,input:before,actual,conflict,reads});
}
log({exit:0});
