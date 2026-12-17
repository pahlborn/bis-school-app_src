#!/bin/sh
# #462 · Argus. Direkter Konsolenabruf ab App-Stamm, keine Produktänderungen.
set -eu
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {appSandbox,stellbareUhr,dekodieren} from './tests/app-sandbox.mjs';
import {ausV1,kontenEinsetzen} from './werkzeug/konten.mjs';
import {schuleEinsetzen} from './werkzeug/schule.mjs';
import {newEvent,checkEvent} from './src/module/ereignisse.mjs';
import {derive} from './src/module/ableitung.mjs';
const hash=x=>createHash('sha256').update(x).digest('hex');
console.log('index',hash(readFileSync('index.html')));
const now=Date.parse('2026-12-16T12:00Z'),school='2026-12-12',ten='2026-12-10',late='2026-12-13';
const accounts=ausV1({users:[{user:'kind',role:'student',start:{salt:Array(16).fill(1),hash:'00'.repeat(32)}},{user:'eltern',role:'parent',kinder:['kind'],start:{salt:Array(16).fill(2),hash:'11'.repeat(32)}}]});
const clean=h=>dekodieren(h.replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim();
const cases=[
 ['A1',{}],['A2',{day:'2026-11-25'}],['A3',{day:'2026-11-24'}],
 ['RS-E',{answers:'001001',rating:'E'}],['C-M',{answers:'1100110',rating:'M'}],
 ['E-RS',{answers:'111101eeee',rating:'RS'}],['M-N',{answers:'111101',rating:'N'}],
 ['C-C',{answers:'010101'}],['L3',{answers:'eeeeee'}],['Fenster',{answers:'001'+'1'.repeat(16)+'0000'}],
 ['Anderes-Fach',{skill:'forces',std:'S-F1',answers:'11111110',rating:'RS'}],
 ['Nur-ev',{evOnly:true}],['Schulwechsel',{old:true}],['Fremd-neuer',{extra:true}],
 ['gleich',{day:school}],['spaeter',{day:late}],['danach-1',{mixed:true}],
 ['bestaetigt',{day:late,answers:'1'.repeat(12)}],['fremd',{foreign:true}],['ohne-Schule',{rating:null}],
 ['erst-5',{answers:'11111'}],['ohne-Uebung',{answers:''}],
 ['unbekannt',{unclear:'all'}],['teils-unbekannt',{unclear:'last'}],
 ['teils-unplausibel',{unclear:'wrong'}],['teils-zukuenftig',{unclear:'future'}],
 ['Protokoll-offen',{unclear:'log'}],['Schule-zukuenftig',{sch:'2026-12-21'}]
];
const states=[],proofs=[],views=[];
for(const [id,{day=ten,rating='C',skill='numbers',std='M-N1',sch=school,answers='111111',evOnly,old,extra,mixed,foreign,unclear}] of cases){
 const events=[];
 function add(type,payload,date){
   const seq=events.length+1,author=type==='answer'?'p_kind':'p_eltern';
   const e=newEvent({type,payload,author,device:'d_synthetic',at:new Date(Date.parse(date+'T11:00Z')+seq*100).toISOString()},
      {rand:n=>new Uint8Array(n).fill(seq)});
   assert.deepEqual(checkEvent(e),[]);events.push(e);
 }
 const task=(s,k,r,d)=>({day:d,area:k==='forces'?'science':'math',title:'Synthetic '+s,std:{[s]:r},
   quests:[k],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}});
 const tasks=rating?[foreign?task('M-N2','detective','C',school):task(std,skill,rating,sch)]:[];
 if(old)tasks.push(task(std,skill,'RS','2026-12-01'));
 if(extra)tasks.push(task('M-N2','detective','E','2026-12-15'));
 const data={tasks,asOf:extra?'2026-12-15':sch};
 if(rating)add('school_import',{asOf:data.asOf,data},data.asOf);
 [...answers].forEach((x,i)=>{
   const date=(mixed&&i===answers.length-1||answers.length===12&&i>=6)?'2026-12-15':day;
   add('answer',{day:date,skill,level:x==='e'?3:2,attempt:1,ok:x!=='0',qid:'syn-'+i,help:false},date);
 });
 const state=derive(events,{now});
 // Ausschließlich diese Randfälle enthalten nach dem Replay verkürzte oder defekte Altprojektionen.
 if(unclear==='log')state.attempts.at(-1).day=null;
 else if(evOnly||unclear)state.attempts=[];
 if(unclear&&unclear!=='log')for(const r of unclear==='all'?state.ev[skill]:state.ev[skill].slice(-1))
   r[0]=unclear==='wrong'?'2026-11-31':unclear==='future'?'2026-12-22':null;
 const get=appSandbox({seed:18,uhr:stellbareUhr(now),bauart:'live',
   anpassen:h=>schuleEinsetzen(kontenEinsetzen(h,accounts),{version:1,kinder:{kind:data}},accounts).toString('utf8')}).holen;
 const store=get('store');
 store.set('session',{user:'kind',id:accounts.users.find(x=>x.user==='kind').id});
 const keys=['ev','attempts','gaps','due'];
 for(const key of keys)if(state[key])store.set(key,state[key]);
 const snapshot=()=>JSON.stringify(keys.map(k=>store.get(k,null))),before=snapshot();
 const a=get('assessQuest')(skill),s=get('schoolStandFor')(skill),p=get('parentGoalProof')(skill),grade=get('yearLevelEv')(skill);
 states.push([id,before,a,s,p,grade]);
 const rows=[];
 for(const lang of ['de','en'])for(const name of ['','Luz & Pat']){
   store.set(get('langKey')(),lang);store.set('name',name);
   const history=get('parentQuestHistory')(a,s,p),proof=get('parentQuestProof')(skill,a,p);
   const basis=get('basisHTML')(a,p),evaluation=get('parentQuestAssessmentHTML')(skill,std,s);
   const hit=clean(history.match(/data-grade-score[^>]*>(.*?)<\/p>/s)?.[1]||'');
   assert.equal(snapshot(),before);
   proofs.push([proof,evaluation,get('helpHTML')(a),get('parentPracticeGuide')(a,p)]);
   views.push([id,lang,name,history,basis]);
   rows.push([lang,name,history,hit,clean(basis.match(/<summary>(.*?)<\/summary>/s)?.[1]||'')]);
 }
 const markers=rows[0][2],dateOrder=rows.map(([,name,h,hit,label])=>{
   const practice=h.indexOf('pst '+a.level),schoolPos=h.indexOf('bq-rating-outline');
   return [practice>=0&&schoolPos>practice,/Vor der Evaluation|Before the evaluation/.test(hit),!hit||!!name===hit.includes('Luz & Pat'),/vom |details for /i.test(label)].map(Number).join('');
 });
 console.log(id,a.last,a.age,a.level,s?.st||'-',grade.filter(r=>r[2]===1).length+'/'+grade.length,
   [...markers.matchAll(/data-milestone="([^"]+)"/g)].map(m=>m[1]).join(',')||'-',
   markers.includes('data-moon=')?'Mond':'-',p?.v?.reached?.kind||'-',p?.held?'held':'-',
   [...new Set(dateOrder)].join(','),hash(JSON.stringify(views.slice(-4))).slice(0,12));
 if(['A1','A2','A3','E-RS','L3','teils-unbekannt','gleich','spaeter'].includes(id))
   for(const [lang,name,h,,title] of [rows[0],rows[3]])console.log(lang,name||'-',clean(h),'|',title);
}
console.log('Zustand',hash(JSON.stringify(states)));
console.log('Ziel, Schule, Hilfe, Leitfaden',hash(JSON.stringify(proofs)));
console.log('Verlauf, Details',views.length,hash(JSON.stringify(views)));
JS
