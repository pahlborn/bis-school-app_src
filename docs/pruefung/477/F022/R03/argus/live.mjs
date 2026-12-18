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
 const bauart='live',html=cache[date] ||= schuleEinsetzen(kontenEinsetzen(appLesen('utf8',{bauart}),accounts),{version:1,kinder:{alpha:school(date)}},accounts).toString('utf8');
 const S=appSandbox({bauart,seed,uhr:stellbareUhr(Date.parse(t)),anpassen:()=>html});
 const g=S.holen,s=g('store');s.set('session',{user:'alpha',id:accounts.users.find(x=>x.user==='alpha').id});
 const log=()=>plain(g('evKindZielLog(evPre()).liste()'));
 return {g,s,log}
}
const {g,s}=vm('2026-12-18T14:00Z');
function inspect(name){
 const v=g('parentGoalProof')('numbers')?.v;
 const html=g('parentSubjectHTML')('maths').split('data-quest-journey="numbers"')[1].split('</details>')[0];
 const stage=text(html.match(/<li[^>]*data-stage="2".*?<\/li>/)[0]);
 console.log(name,v?.total,stage);
 assert.ok(!stage.includes('0 of 0'));
}
inspect('empty');
const sh=g('buildSheet')(['numbers']);inspect('sheet only');
g('sheetResult')(sh.id,0,'ok');g('sheetResult')(sh.id,0,'help');
assert.equal(s.get('attempts',[]).length,1);inspect('answered and locked');
s.del('gaps');inspect('synthetic historical attempts only');
s.del('attempts');s.set('ev',{numbers:Array.from({length:6},()=>[day,2,1])});inspect('historical ev only');
s.set('attempts',[{skill:'numbers',attempt:2,day},{skill:'numbers',attempt:1,day,hintShown:true},{skill:'numbers',attempt:1,day:'2026-12-17'},{skill:'combos',attempt:1,day}]);inspect('filtered attempts only');
