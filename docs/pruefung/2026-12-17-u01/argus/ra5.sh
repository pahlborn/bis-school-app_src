#!/bin/sh
# I01 · unabhängiger Konsolenabruf · ausschließlich synthetische Konten.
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
   await page.locator('#adultBtn').click();await login('adult',teacher);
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
   const verify=async(tag,kind)=>{
     const x=await page.evaluate(()=>{
       const q=s=>document.querySelector(s),count=s=>document.querySelectorAll(s).length;
       return {kid:q('[data-selected-child]')?.dataset.selectedChild||'-',
         subjects:count('#pWhere [data-psubj]'),links:count('[data-pquest],[data-pmore]'),glance:!!q('#pGlance'),
         cards:count('[data-parent-quest]'),open:q('[data-parent-quest][open]')?.dataset.parentQuest||'-',
         raw:!!q('[data-grade-score],.qh-history,[data-milestone]'),source:!!q('[data-pevaluation]'),
         grade:q('#parent-quest-numbers [data-milestone] .qh-level')?.textContent.trim()||'-',
         score:q('#parent-quest-numbers [data-grade-percent]')?.textContent?.trim()||'-',
         denied:!!q('#pRouteUnavailable')};
     });
     const ax=await page.locator('#aboutBody').ariaSnapshot();
     const rating=/Time & Numbers|Meeting expectations|Consolidating|67\s*%|100\s*%/i;
     const exposed=rating.test(ax);
     const maths=page.locator('#pWhere [data-psubj=maths]');
     const accessible=await maths.count()?await maths.ariaSnapshot():'';
     const buttons=await page.getByRole('button',{name:/Maths.*Time & Numbers/i}).count();
     const permitted=kind.startsWith('learning'),home=kind==='learning-home';
     // Die Legende nennt alle Kategorien. Nur in Freigabefällen den Wert des konkreten Themas auslesen.
     const ok=permitted?(x.kid===b&&!x.source&&!/SYNTHETIC-|Time & Numbers[^\n]*Meeting expectations/.test(ax)
       &&(home?x.subjects>=5&&x.glance&&/Time & Numbers.*Consolidating/i.test(accessible)
         :x.cards>0&&x.open==='numbers'&&x.raw&&/Consolidating/.test(x.grade)&&/^67\s*%$/.test(x.score)))
       :(!x.subjects&&!x.links&&!x.glance&&!x.cards&&!x.raw&&!exposed&&!buttons
         &&(kind==='denied'?x.denied:x.kid===a));
     n++;if(!ok)errors++;
     console.log(lang,width,tag,ok?'OK':'GAP',JSON.stringify({...x,exposed,buttons,accessible:accessible.split('\n')[0]}));
   };
   await go(a);await verify('school-home','school');
   await direct(a);await verify('school-direct','school');
   await go(a);await elternKindWaehlen(page,b);await verify('learning-switch','learning-home');
   await direct(b);await verify('learning-direct','learning-direct');
   await go(b);await elternKindWaehlen(page,a);await verify('school-return','school');
   await direct(a);await verify('school-direct-again','school');
   await write(b,{grants:[{...grant(b),revokedAt:date(16).toISOString()}]});
   await go(b);await verify('revoked-home','denied');
   await direct(b);await verify('revoked-direct','denied');
   await page.clock.setFixedTime(date(19));
   await go(a);await verify('expired-home','denied');
   await direct(a);await verify('expired-direct','denied');
   if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));
   await ctx.close();
 }
 if(index!==hash())throw Error('Quelle während der Prüfung verändert');
 console.log('checks',n,'gaps',errors,'page errors 0');
 if(errors)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
