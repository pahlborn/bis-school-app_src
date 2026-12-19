import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const dir=process.argv[2],read=file=>readFileSync(resolve(dir,file));
const sha=x=>createHash('sha256').update(x).digest('hex');
const load=src=>import(pathToFileURL(resolve(dir,'src/module/'+src+'.mjs')));
const {newEvent,checkEvent}=await load('ereignisse');
const {makeSnapshot,stateFrom}=await load('schnappschuss');
const {derive}=await load('ableitung');
const time=()=>new Date().toISOString();
const now=Date.parse('2026-12-16T12:00:00Z'),day='2026-12-16',sheet=day+'-v1';
const q=JSON.parse(read('tests/fixtures/ueh-r02.json')).find(x=>x.id==='08.1').q;
const event=(i,type,payload)=>{
 const e=newEvent({at:new Date(now-1000+i).toISOString(),type,payload,author:'p_synthetic',device:'d_synthetic',rand:undefined},{rand:()=>new Uint8Array(12).fill(i)});
 assert.deepEqual(checkEvent(e),[]);return e;
};
const create=i=>event(i,'sheet_created',{no:1,day,sheet,items:[{q,res:null}],writing:'en'});
const discard=i=>event(i,'sheet_discarded',{sheet});
const entry=create(1),pos=[entry];
const snap=await makeSnapshot(pos,{now:now-998,author:'p_synthetic',device:'d_synthetic',rand:()=>new Uint8Array(12).fill(2)});
console.log(JSON.stringify({at:time(),pin:read('commit').toString().trim(),module:sha(read('src/module/ableitung.mjs')),snap:sha(JSON.stringify(snap))}));
let failures=0;
for(const complete of [true,false])for(const duplicate of [false,true])for(const grade of [false,true]){
 const later=grade?event(9,'sheet_result',{day,sheet,index:0,res:'no',qid:'opaqueV1'}):discard(9);
 const events=[...(complete?pos:[]),...(duplicate?[discard(3),create(7)]:[]),later];
 const {state,weg}=await stateFrom(events,snap,{now});
 const rows=s=>[s.sheets.map(r=>[r.no,r.items[0].res]),s.attempts?.length||0];
 const full=rows(derive(complete?events:pos.concat(events),{now}));
 const want=duplicate?[[[1,null]],0]:grade?[[[1,'no']],1]:[[],0];
 const after=rows(state);
 const ok=weg==='schnappschuss'&&[after,full].every(x=>JSON.stringify(x)===JSON.stringify(want));
 if(!ok)failures++;
 console.log(JSON.stringify({at:time(),complete,duplicate,grade,input:sha(JSON.stringify(events)),after,full,want,weg,ok}));
}
console.log(JSON.stringify({at:time(),failures,exit:failures?1:0}));if(failures)process.exitCode=1;
