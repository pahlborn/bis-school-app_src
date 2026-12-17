#!/bin/sh
# #467 · Argus · Konsolenabfrage, ausschließlich synthetische Konten.
# Aufruf aus Wurzelverzeichnis der lokalen App mit Playwright und Chromium.
# Die Anzeige wird erfasst, die Bewertung erfolgt bei der unabhängigen Sichtprüfung.
set -eu
node --input-type=module <<'JS'
import {randomBytes} from 'node:crypto';
import {browserStarten,elternMenueAktion} from './tests/app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './tests/konten-hilfen.mjs';
const a='synthetic-kid',parent='synthetic-owner',teacher='synthetic-teacher',day=n=>new Date(Date.now()+n*86400000).toISOString().slice(0,10),secret=()=>randomBytes(16).toString('hex');
const codes=Object.fromEntries([a,parent,teacher].map(id=>[id,secret()]));
const users=await Promise.all([konto(a,'student',codes[a]),konto(parent,'parent',codes[parent],{kinder:[a]}),konto(teacher,'teacher',codes[teacher])]);
const task={day:day(-8),area:'math',title:'Synthetic grade',std:{'M-N1':'C','M-N4':'C','E-W1':'M'},quests:['numbers'],good:{de:'SYNTHETIC-DE',en:'SYNTHETIC-US'},focusNext:['numbers']};
const server=await kontenServer({users},{schule:{version:1,kinder:{[a]:{asOf:task.day,tasks:[task]}}}});
const browser=await browserStarten();try{

const {ctx,page,fehler}=await oeffnen(browser,server,{viewport:{width:390,height:844},hasTouch:true,isMobile:true});
page.setDefaultTimeout(30000);
const id=user=>server.konten.users.find(u=>u.user===user).id;
const store=async data=>page.evaluate(({key,data})=>{for(const [field,value] of Object.entries(data))localStorage.setItem(key+field,JSON.stringify(value));},{key:'bq2_'+id(a)+'__',data});
const login=async(role,user)=>{await anmelden(page,role,user,codes[user]);await passwortSetzen(page,secret());await page.locator(role==='student'?'#home:not([hidden])':'#pMenu').waitFor()};
await login('student',a);

const rows=(n,right,level=2,ago=2)=>Array.from({length:n},(_,i)=>[day(-ago),level,+(i<right),i<right]);
const other={round:[...rows(6,5),...rows(4,4,3)],combos:rows(6,2),wordprob:rows(8,6),detective:rows(3,2),units:rows(6,5)};
await store({name:'SYNTHETIC',ev:{numbers:rows(6,5),...other},locked:['library','poetry']});
await page.locator('#adultBtn').click();await login('adult',parent);await elternMenueAktion(page,'[data-plang="de"]');
const seen=async()=>page.evaluate(()=>Array.from(document.querySelectorAll('#pWhere [data-psubj]'),el=>[el.dataset.psubj,el.innerText.replace(/\s+/g,' '),Array.from(el.querySelectorAll('.pdots i'),m=>m.className.split(' ')[0]+(m.classList.contains('school-base')?'*':''))]));
console.log('Overview',JSON.stringify(await seen()));
const direct=async path=>page.evaluate(({path,kid})=>new Promise(resolve=>{
 window.addEventListener('hashchange',()=>requestAnimationFrame(()=>resolve()),{once:true});
 location.hash='#eltern'+path+'?kind='+encodeURIComponent(kid);
}),{path,kid:id(a)});
for(const [n,right,ago] of [[5,5,21],[6,5,22],[6,4,1]]){
 await store({ev:{numbers:rows(n,right,2,ago),...other}});
 await direct('/fach/maths/numbers');console.log('topic',JSON.stringify(await page.locator('[data-parent-quest]').evaluateAll(list=>list.map(x=>[x.dataset.parentQuest,x.querySelector('summary').innerText.replace(/\s+/g,' '),!!x.querySelector('[data-moon]')]))));
 await direct('');console.log(n,right,ago,JSON.stringify((await seen())[0]));
}
const keys=['numbers','round','combos','wordprob','detective','times','fractions','area','elapsed','mass'];
await store({unlocked:keys.slice(5),ev:Object.fromEntries(keys.map(k=>[k,rows(6,2)]))});
await direct('/fach/maths/mass');await direct('');
for(const width of [320,390,820]){
 await page.setViewportSize({width,height:844});await page.addStyleTag({content:':root {font-size:24px!important;--bq-font-size:24px!important}'});
 console.log(width,'10/10',JSON.stringify(await page.locator('button[data-psubj=maths]').evaluate(el=>({text:el.innerText.replace(/\s+/g,' '),marks:Array.from(el.querySelectorAll('.pdots i'),q=>[q.innerText,q.clientWidth,q.scrollWidth]),overflow:el.scrollWidth-el.clientWidth}))));
}
console.log(fehler);
}finally{await browser.close();server.close()}
JS
