#!/bin/sh
# #462 · Argus · reproduzierbare Konsolenabfrage, ausschließlich synthetische Konten.
# Aufruf aus der jeweiligen App-Wurzel mit Playwright und Chromium.
set -eu
node --input-type=module <<'JS'
import {randomBytes,createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {browserStarten,elternMenueAktion} from './tests/app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './tests/konten-hilfen.mjs';
console.log('index',createHash('sha256').update(readFileSync('index.html')).digest('hex'));
const a='synthetic-kid',parent='synthetic-owner',teacher='synthetic-teacher',day=n=>new Date(Date.now()+n*86400000).toISOString().slice(0,10),secret=()=>randomBytes(16).toString('hex');
const codes=Object.fromEntries([a,parent,teacher].map(id=>[id,secret()]));
const users=await Promise.all([konto(a,'student',codes[a]),konto(parent,'parent',codes[parent],{kinder:[a]}),konto(teacher,'teacher',codes[teacher])]);
const task={day:day(-2),area:'math',title:'Synthetic grade',std:{'M-N1':'C'},quests:['numbers'],good:{de:'SYNTHETIC-DE',en:'SYNTHETIC-US'},focusNext:['numbers']};
const server=await kontenServer({users},{schule:{version:1,kinder:{[a]:{asOf:task.day,tasks:[task]}}}});
const browser=await browserStarten();try{
console.log(browser.version(),day(-6),task.day);
const labels={school:{scope:['school']},learning:{scope:['learning']},both:{scope:['school','learning']},
 expired:{scope:['school','learning'],until:day(-1)},revoked:{scope:['school','learning'],revokedAt:new Date().toISOString()},none:null};
let gaps=0;
for(const [label,extra] of Object.entries(labels)){
 const {ctx,page,fehler}=await oeffnen(browser,server,{viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 page.setDefaultTimeout(30000);
 const id=user=>server.konten.users.find(u=>u.user===user).id;
 const store=async data=>page.evaluate(({key,data})=>{for(const [field,value] of Object.entries(data))localStorage.setItem(key+field,JSON.stringify(value));},{key:'bq2_'+id(a)+'__',data});
 const login=async(role,user)=>{await anmelden(page,role,user,codes[user]);await passwortSetzen(page,secret());await page.locator(role==='student'?'#home:not([hidden])':'#pMenu').waitFor()};
 await login('student',a);
 const rows=Array.from({length:6},(_,i)=>[day(-6),2,+(i!==2),i!==2]);
 const grants=extra?[{id:'g-one',by:id(parent),grantee:id(teacher),from:day(-2),until:day(5),...extra}]:[];
 await store({name:'SYNTHETIC',ev:{numbers:rows},grants});
 await page.locator('#adultBtn').click();await login('adult',teacher);await elternMenueAktion(page,'[data-plang="de"]');
 const learning=label==='learning'||label==='both';
 for(const [kind,path] of Object.entries({topic:'fach/maths/numbers',invalid:'fach/maths/numbers'})){
   await page.evaluate(({path,kid})=>new Promise(resolve=>{
     window.addEventListener('hashchange',()=>requestAnimationFrame(()=>resolve()),{once:true});
     location.hash='#eltern/'+path+'?kind='+encodeURIComponent(kid);
   }),{path,kid:kind==='invalid'?'p_synthetic_unassigned':id(a)});
   const x=await page.evaluate(()=>{
     const q=s=>document.querySelector(s),c=q('#parent-quest-numbers');
     return {open:c?.open??false,score:!!c?.querySelector('[data-grade-score]'),school:!!c?.querySelector('[data-pevaluation]'),
       mutate:!!q('[data-punlock],[data-psheetq]'),history:c?.querySelector('.qh-history')?.textContent.trim().replace(/\s+/g,' ')||''}
   });
   const show=learning&&kind==='topic',valid=x.open===show&&x.score===show&&x.school===(show&&label==='both')&&!x.mutate
     &&(show?x.history.includes('83')&&x.history.includes('Evaluation')===(label==='both'):!x.history);
   if(!valid)gaps++;
   console.log(label,kind,valid?'OK':'GAP',JSON.stringify(x));
 }
 if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));
 await ctx.close();
}
console.log('Gaps',gaps);
if(gaps)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
