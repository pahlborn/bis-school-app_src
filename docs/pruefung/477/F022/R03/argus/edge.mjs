import {readFileSync} from 'node:fs';
import {roleMayWrite} from '../base/src/module/annahme.mjs';
import {derive} from '../base/src/module/ableitung.mjs';
import {checkEvent,mergeLog} from '../base/src/module/ereignisse.mjs';
import assert from 'node:assert/strict';
const [raw,school]=readFileSync(new URL('./third.log',import.meta.url),'utf8').split('created payload ')[1].split('\n')[0].split(' school ').map(JSON.parse);
const now=Date.parse('2026-12-18T14:00Z');
const mk=(id,day,res)=>({id:'e_'+id.repeat(24),v:1,type:'sheet_result',at:'2026-12-18T00:05:00.000Z',author:raw.author,device:'d_'+id.repeat(20),payload:{sheet:raw.payload.sheet,index:0,res,day,qid:'Think about odd or even. Which number is <b>odd</b>?||32/33/34/36||33'}});
for(const [x,y] of [['1','2'],['2','1']]){
 const a=mk(x,'2026-12-18','ok'),b=mk(y,'2026-12-17','help');
 const ev=[raw,school,a,b];for(const e of ev){assert.deepEqual(checkEvent(e),[]);assert.ok(roleMayWrite(e===school?'parent':'child',e));}
 assert.ok(!roleMayWrite('child',school));
 const st=derive(ev,{now});assert.deepEqual(st,derive(ev.reverse(),{now}));
 console.log('synthetic tie',x,y,mergeLog([ev],now).events.map(e=>e.payload.res||e.type),st.gaps.journey?.['M-N1']?.quests.numbers.total,st.attempts);
}
