#!/bin/sh
# U01 · unabhängiger Konsolenabruf · ausschließlich synthetische Konten.
# Aufruf aus der jeweiligen App-Wurzel. Exit 1 bedeutet festgestellte Abweichung.
set -eu
node --input-type=module <<'JS'
import {randomBytes,createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {browserStarten,elternMenueAktion,elternKindWaehlen} from './tests/app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './tests/konten-hilfen.mjs';
const a='schule-eins',b='lernen-zwei',par='eltern-drei',teacher='lehrer-vier';
const secret=()=>randomBytes(16).toString('hex'),codes=Object.fromEntries([a,b,par,teacher].map(k=>[k,secret()]));
const users=await Promise.all([konto(a,'student',codes[a]),konto(b,'student',codes[b]),konto(par,'parent',codes[par],{kinder:[a,b]}),konto(teacher,'teacher',codes[teacher])]);
const task={day:'2026-12-12',area:'math',title:'Synthetic grade',std:{'M-N1':'C'},quests:['numbers'],good:{de:'SYNTHETIC-DE',en:'SYNTHETIC-US'},focusNext:['numbers']};
const data={asOf:task.day,tasks:[task]};
const server=await kontenServer({users},{bauart:'live',schule:{version:1,kinder:{[a]:data,[b]:data}}});
const id=k=>server.konten.users.find(u=>u.user===k).id;
const hash=()=>createHash('sha256').update(readFileSync('index.html')).digest('hex');
const browser=await browserStarten(),head=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const index=hash();
console.log('HEAD',head,'index',index,'Chromium',browser.version(),process.version);
let n=0,errors=0;
try{
 for(const [lang,width] of [['de',390],['en',1280]]){
   const {ctx,page,fehler}=await oeffnen(browser,server,{viewport:{width,height:844},isMobile:width===390,hasTouch:width===390});
   page.setDefaultTimeout(45000);
   const date=day=>new Date('2026-12-'+day+'T12:00:00Z');
   await page.clock.setFixedTime(date(16));
   const login=async(role,k)=>{
     await anmelden(page,role,k,codes[k]);await passwortSetzen(page,secret());
     await page.locator(role==='student'?'#home:not([hidden])':'#pMenu').waitFor();
   };
   const write=(k,rows)=>page.evaluate(({prefix,rows})=>{
     for(const [key,value] of Object.entries(rows))localStorage.setItem(prefix+key,JSON.stringify(value));
   },{prefix:'bq2_'+id(k)+'__',rows});
   const grant=k=>({id:'s-'+k,by:id(par),grantee:id(teacher),scope:[k===a?'school':'learning'],from:'2026-12-08',until:'2026-12-18'});
   for(const k of [b,a]){
     await login('student',k);
     const rows=Array.from({length:6},(_,i)=>['2026-12-10',2,+(k===a||i<4),k===a||i<4]);
     await write(k,{name:k===a?'Alpha':'Beta',grants:[grant(k)],ev:{numbers:rows}});
     if(k===b)await page.locator('#logoutBtn').click();
   }
   await page.locator('#adultBtn').click();await login('adult',par);
   await elternMenueAktion(page,'[data-plang="'+lang+'"]');
   const go=async(k,path='')=>{
     await page.evaluate(({key,path})=>new Promise(resolve=>{
       const next='#eltern'+path+'?kind='+encodeURIComponent(key);
       if(location.hash===next)return resolve();
       window.addEventListener('hashchange',()=>requestAnimationFrame(()=>resolve()),{once:true});
       location.hash=next;
     }),{key:id(k),path});
   };
   const direct=k=>go(k,'/fach/maths/numbers');
   const flush=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))));
   const check=(tag,ok,details)=>{n++;if(!ok)errors++;console.log(lang,width,tag,ok?'OK':'GAP',JSON.stringify(details));};
   const storage=async()=>createHash('sha256').update(await page.evaluate(()=>JSON.stringify(Object.entries(localStorage).filter(([k])=>/__([a-zA-Z]*[Aa]ttempts|ev|gaps|due|tried|grants|treeLedger|star.*|sheets|score|history)$/.test(k)).sort()))).digest('hex');
   const surface=async()=>{
     const q=page.locator('#parent-quest-numbers');
     return {kid:await page.locator('[data-selected-child]').getAttribute('data-selected-child',{timeout:1400}).catch(()=>null),card:await q.isVisible(),preview:await q.locator('[data-ppreview]').isVisible(),sheet:await q.locator('[data-psheetq]').count(),teacherSheets:await page.locator('[data-psheetq]').count(),play:await page.locator('#play [data-parent-task-preview]').isVisible()};
   };
   await direct(a);await flush();
   let x=await surface();
   check('parent-a',x.kid===a&&x.card&&x.preview&&x.sheet===1,x);
   await go(a);
   console.log('Glance',await page.locator('#pGlance [data-pquest]').evaluateAll(xs=>xs.map(e=>[e.id,e.dataset.pquest])));
   await elternMenueAktion(page,'#parentClose');
   await page.locator('#adultBtn').click();await login('adult',teacher);
   await elternMenueAktion(page,'[data-plang="'+lang+'"]');
   await direct(a);await flush();
   x=await surface();check('teacher-school-a',x.kid===a&&!x.card&&!x.preview&&!x.teacherSheets&&!x.play,x);
   await go(a,'/vorschau/numbers');await flush();
   x=await surface();check('teacher-school-a-url',!x.play&&!x.preview,x);
   if(x.play){await page.locator('#play #quitBtn').click();await flush()}
   await direct(b);await flush();
   x=await surface();check('teacher-learning-b',x.kid===b&&x.card&&x.preview&&!x.teacherSheets&&!x.play,x);
   const before=await storage();
   await page.locator('[data-ppreview=numbers]').first().click({timeout:2200});
   await flush();x=await surface();check('teacher-learning-b-preview',x.play&&!x.teacherSheets,x);
   await page.locator('#play #quitBtn').click();await flush();
   x=await surface();check('teacher-learning-b-return',(await storage())===before&&!x.play&&!x.teacherSheets&&x.card,x);
   if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));await ctx.close()
 }
 if(index!==hash())throw Error('Quelle während der Prüfung verändert');
 console.log('checks',n,'gaps',errors,'page errors 0');
 if(errors)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
