import {appSandbox,stellbareUhr,text} from '../base/tests/app-sandbox.mjs';
import {appLesen} from '../base/werkzeug/module.mjs';
import {ausV1,kontenEinsetzen} from '../base/werkzeug/konten.mjs';
import {schuleEinsetzen} from '../base/werkzeug/schule.mjs';
import {derive} from '../base/src/module/ableitung.mjs';
import {newEvent,checkEvent,mergeLog} from '../base/src/module/ereignisse.mjs';
import {makeSnapshot,stateFrom} from '../base/src/module/schnappschuss.mjs';
import assert from 'node:assert/strict';
const accounts=ausV1({users:['alpha','owner'].map((user,i)=>({user,role:i?'parent':'student',start:{salt:Array(16).fill(i+1),hash:'11'.repeat(32)},...i?{kinder:['alpha']}:{}}))});
const school=day=>({asOf:day,tasks:[{day,area:'math',std:{'M-N1':'C'},title:'Synthetic evaluation',quests:['numbers'],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}}]});
const day='2026-12-18',now=Date.parse(day+'T14:00Z');
const plain=x=>JSON.parse(JSON.stringify(x));
const cache={};function vm(t,tz='UTC',date=day,seed=13){
 process.env.TZ=tz;
 const bauart='test',html=cache[date] ||= schuleEinsetzen(kontenEinsetzen(appLesen('utf8',{bauart}),accounts),{version:1,kinder:{alpha:school(date)}},accounts).toString('utf8');
 const S=appSandbox({bauart,seed,uhr:stellbareUhr(Date.parse(t)),anpassen:()=>html});
 const g=S.holen,s=g('store');s.set('session',{user:'alpha',id:accounts.users.find(x=>x.user==='alpha').id});
 const log=()=>plain(g('evKindZielLog(evPre()).liste()'));
 return {g,s,log}
}
console.log(process.version,new Date());const initial=vm('2026-12-17T17:00Z'),sheet=initial.g('buildSheet')(['numbers']),created=initial.log().find(e=>e.type==='sheet_created');
console.log('created',sheet.id,initial.log().map(e=>e.type),initial.g('eventErrors'));
function submit(t,tz,res,index=0){
 const {g,s,log}=vm(t,tz);
 g('evKindZielLog(evPre())').schreiben([created]);
 g('sheetResult')(sheet.id,index,res);
 const result=log().find(e=>e.type==='sheet_result');
 console.log(result,g('eventErrors'));return result;
}
const a=submit('2026-12-18T00:05Z','Europe/Berlin','ok');
const b=submit('2026-12-18T00:09Z','America/New_York','help');
const c=submit('2026-12-18T00:09Z','Europe/Berlin','help');
const d=submit('2026-12-18T00:09Z','America/New_York','help',1);
const source=(date,at)=>newEvent({type:'school_import',payload:{asOf:date,data:school(date)},author:accounts.users.find(x=>x.user==='owner').id,device:'d_parent',at});
const schoolEvent=source(day,'2026-12-18T11:00:00.000Z');
function show(name,events,date=day){
 const {g,s}=vm('2026-12-18T14:00Z','UTC',date);
 g('evKindZielLog(evPre())').schreiben(events);const st=derive(events,{now});
 const v=g('parentGoalProof')('numbers')?.v;
 console.log(name,{first:v?.first.length,recent:v?.recent.length,total:v?.total,attempts:st.attempts,ev:st.ev});
 for(const lang of ['en','de']){
 if(lang==='de')g('eventHook')('profile_set',{field:'kidLang',value:lang});assert.equal(g('PL')(),lang);
 const html=g('parentSubjectHTML')('maths').split('data-quest-journey="numbers"')[1]?.split('</details>')[0];
 assert.ok(html);const stage=text(html.match(/<li[^>]*data-stage="2".*?<\/li>/)[0]);assert.equal(stage.includes(lang==='de'?'0 von 0':'0 of 0'),['AB','BA'].includes(name));assert.equal(stage.startsWith('✓'),!['empty','B'].includes(name));console.log(lang,text(html?.match(/<li[^>]*data-stage="2".*?<\/li>/)?.[0]||'missing'),html?.match(/bq-learning-step[^>]+>[^<]+/g)?.[1]);
 }
}
console.log('created payload',JSON.stringify(created),'school',JSON.stringify(schoolEvent));assert.equal(a.author,b.author);assert.notEqual(a.device,b.device);assert.equal(a.payload.qid,b.payload.qid);
const original=[created,a,b,schoolEvent], trace=st=>st.gaps.journey?.['M-N1']?.quests.numbers;
assert.deepEqual(derive(original,{now}),derive([b,schoolEvent,a,b,created],{now}));
const newer=source('2026-12-19','2026-12-19T13:00:00.000Z');
assert.equal(trace(derive([...original,newer],{now:now+86400000})),undefined);
const snap=await makeSnapshot([created,a],{now:Date.parse(a.at)+3000,author:'p_parent',device:'d_parent'});
const continued=await stateFrom([b,schoolEvent],snap,{now});
console.log('snapshot before school',continued.weg,JSON.stringify(trace(continued.state)));
console.log('full replay',JSON.stringify(trace(derive(original,{now}))));
for(const [label,...rows]of [['empty'],['A',a],['B',b],['AB',a,b],['BA',b,a],['AC',a,c],['AD',a,d]]){
 const events=[created,...rows,schoolEvent];
 for(const e of events)assert.deepEqual(checkEvent(e),[]);
 show(label,events);
}
