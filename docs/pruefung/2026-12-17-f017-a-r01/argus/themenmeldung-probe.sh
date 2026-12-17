#!/bin/sh
# #467 · Argus · Synthetisches Konto mit school allein und einer Themenmeldung.
# Ausführbar aus dem App-Stammverzeichnis mit Playwright und Chromium.
# Gaps zählt die verletzten Bedingungen. In „home“ werden Fachzugang und Hinweis separat geprüft.
set -eu
node --input-type=module <<'JS'
// #467 · Argus · reproduzierbare Konsolenabfrage, ausschließlich synthetische Konten.
import {randomBytes} from 'node:crypto';
import {browserStarten,elternMenueAktion} from './tests/app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './tests/konten-hilfen.mjs';
const a='synthetic-kid',parent='synthetic-owner',teacher='synthetic-teacher',day=n=>new Date(Date.now()+n*86400000).toISOString().slice(0,10),secret=()=>randomBytes(16).toString('hex');
const codes=Object.fromEntries([a,parent,teacher].map(id=>[id,secret()]));
const users=await Promise.all([konto(a,'student',codes[a]),konto(parent,'parent',codes[parent],{kinder:[a]}),konto(teacher,'teacher',codes[teacher])]);
const task={day:day(-8),area:'math',title:'Synthetic grade',std:{'M-N1':'C'},quests:['numbers'],good:{de:'SYNTHETIC-DE',en:'SYNTHETIC-US'},focusNext:['numbers']};
const server=await kontenServer({users},{schule:{version:1,kinder:{[a]:{asOf:task.day,tasks:[task]}}}});
const browser=await browserStarten();try{

const labels={
  school:{scope:['school']},
  learning:{scope:['learning']},
  both:{scope:['school','learning']},
  expired:{scope:['school','learning'],until:day(-1)},
  revoked:{scope:['school','learning'],revokedAt:new Date().toISOString()},
  none:null
};
let gaps=0;
for(const [label,extra] of Object.entries(labels).slice(0,1)){
const {ctx,page,fehler}=await oeffnen(browser,server,{viewport:{width:390,height:844},hasTouch:true,isMobile:true});
page.setDefaultTimeout(30000);
const id=user=>server.konten.users.find(u=>u.user===user).id;
const store=async data=>page.evaluate(({key,data})=>{for(const [field,value] of Object.entries(data))localStorage.setItem(key+field,JSON.stringify(value));},{key:'bq2_'+id(a)+'__',data});
const login=async(role,user)=>{await anmelden(page,role,user,codes[user]);await passwortSetzen(page,secret());await page.locator(role==='student'?'#home:not([hidden])':'#pMenu').waitFor()};
await login('student',a);
const rows=Array.from({length:6},(_,i)=>[day(-2),2,+(i!==2),i!==2]);

const grants=extra?[{id:'g-one',by:id(parent),grantee:id(teacher),from:day(-2),until:day(5),...extra}]:[];
await store({name:'SYNTHETIC',ev:{numbers:rows},topicRequests:{times:{day:day(-1)}},grants});
await page.locator('#adultBtn').click();await login('adult',teacher);await elternMenueAktion(page,'[data-plang="de"]');
const seen=async()=>page.evaluate(()=>{
 const q=s=>document.querySelector(s),c=q('#parent-quest-numbers');
 return {
   notice:q('[data-child-request-notice]')?.innerText,href:q('[data-request-view]')?.hash?.split('?')[0],glance:!!q('#pGlance'),
   subjects:document.querySelectorAll('#pWhere [data-psubj]').length,
   topics:document.querySelectorAll('[data-parent-quest]').length,
   open:document.querySelector('[data-parent-quest][open]')?.dataset.parentQuest||null,
   score:!!c?.querySelector('[data-grade-score]'),
   school:!!c?.querySelector('[data-pevaluation]'),
   mutate:!!q('[data-punlock],[data-psheetq]'),
   denied:!!q('#pRouteUnavailable')
 }
});
const learning=label==='learning'||label==='both';
const routes={
 home:null,
 subject:'fach/maths',
 topic:'fach/maths/numbers',
 locked:'fach/maths/times',
 other:'fach/science/numbers',
 extra:'fach/learner/finish',
 invalid:'fach/maths/numbers'
};
for(const [kind,path] of Object.entries(routes)){
 if(path)await page.evaluate(({path,kid})=>new Promise(resolve=>{
    window.addEventListener('hashchange',()=>requestAnimationFrame(()=>resolve()),{once:true});
    location.hash='#eltern/'+path+'?kind='+encodeURIComponent(kid);
  }),{path,kid:kind==='invalid'?'p_synthetic_unassigned':id(a)});
 const x=await seen();
 let valid=kind==='invalid'||!learning?!(x.glance||x.subjects||x.topics||x.score||x.open)
   :kind==='home'?x.subjects===7&&x.glance
   :x.topics>0&&x.open===(kind==='topic'?'numbers':kind==='extra'?'finish':null);
 if(x.mutate||kind==='topic'&&learning&&(!x.score||x.school!==(label==='both')))valid=false;
 if(!valid)gaps++;
 if(kind==='home'&&(x.notice || x.href)){gaps++;valid=false}
 console.log(label,kind,valid?'OK':'GAP',JSON.stringify(x));
}
if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));
await ctx.close();
}
console.log('Gaps',gaps);
if(gaps)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
