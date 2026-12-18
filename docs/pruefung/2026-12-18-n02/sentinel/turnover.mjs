import assert from 'node:assert/strict';
import {run,a,b,p,clock,sha,qbank} from './qa.mjs';
const a1=qbank.find(x=>x.id==='08.1').q,a2=qbank.find(x=>x.id==='04.1').q,a3=qbank.find(x=>x.q.world==='round').q;
const cases=['same','place','round'].flatMap(label=>['initial','seven','eight','fresh'].map(step=>label+'-'+step)).concat(['same-distinct','place-distinct','round-distinct','dupe-same','dupe-reverse','dupe-fresh']);
const date='2026-12-16',prior=date+'-'+(clock-20000).toString(36);
const original=(q,no=1)=>({id:prior,no,day:date,writing:'en',items:[{q,res:null}]});
await run(process.env.DUPES?cases.slice(-3):cases,async({ctx,name,page,el,login,id,select,locale,put,read,shot,record,step,bauart})=>{
 const [key,which]=name.split('-'),dupe=key==='dupe',variant=key==='place'?a2:key==='round'?a3:a1;
 const increments=which==='distinct'?1:0;
 const n=dupe||which==='initial'?0:which==='seven'?7:8;
 step('setup');await login(a);
 await put(a,{name:'Alpha',focusManual:['round'],focusMode:'manual',unlocked:['round'],sheetNo:1,sheets:[original(variant)]});
 const answer=async value=>{
   await put(a,{bridgeNext:[a1]});
   await el('#subjects button.subject').filter({hasText:'Maths'}).first().click();await el('#subjectBody [data-item=numbers]').click();
   assert.deepEqual(await el('#qAnswers .opt').allInnerTexts(),a1.options);
   await el('#qAnswers .opt').nth(a1.options.indexOf(value)).click();
   const x=await read();assert.equal(x.attempts.at(-1).response,value);
   await el('#quitBtn').click();await el('#subjectBack').click();
 };
 step('first');await answer('89');
 step('solution');
 await el('#mySheets [data-mysheet]').click();await el('#helpBtn').click();await el('#answerBtn').click();await el('#quitBtn').click();
 const saved=await read();
 assert.equal(saved.sheets[0].items[0].res,'no');assert.equal(saved.attempts.at(-1).sheet,prior+':0');
 if(dupe){
   // A saved duplicate has the same lesson, key and saved index but another task.
   // Preserve the actual attempt and the actual renewal. Only the extra old record is synthetic.
   const copy=original(a2,2),itm=copy.items[0];
   itm.res='no';itm.rec={...saved.sheets[0].items[0].rec,due:[a2.prompt,a2.visual,a2.options.slice().sort().join('/'),'',a2.options[a2.answer]].join('|')};
   const pair=[saved.sheets[0],copy];if(which==='reverse')pair.reverse();
   // Simulate a saved old base on BOTH builds, so the overwritten event log cannot shadow the artificial pair.
   await put(a,{events:[],sheets:pair,attempts:saved.attempts,due:saved.due,ev:saved.ev});
   const restored=await read();
   for(const k of ['attempts','due','ev'])assert.equal(sha(saved[k]),sha(restored[k]));
   assert.equal(sha(pair),sha(restored.sheets));
 }else{
   step('replacement');await ctx.setOffline(true);
   for(let i=0;i<n;i++){
     await page.clock.setFixedTime(new Date(clock+increments*i));
     await page.evaluate(i=>{let s=477+i;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)},i);
     await el('#sheetBtn').click();await el('#sheetClose').click();
   }
   await ctx.setOffline(false);
 }
 if(which==='fresh'){step('fresh');await answer('87');}
 const snapshot=await read();
 const retained=snapshot.sheets.some(s=>s.id===prior),count=snapshot.sheets.length,log=snapshot.attempts,retainedAttempt=log.some(v=>v.sheet===prior+':0');
 const unique=new Set(snapshot.sheets.map(s=>s.id)).size;
 const expected=dupe||n<8;
 record('capacity',retained===expected&&retainedAttempt&&(dupe?count===2:count===Math.min(n+1,8)&&unique===count),{n,increments,retained,count,unique,retainedAttempt,earlier:log.map(x=>[x.skill,x.response||null,!!x.sheet]),ids:snapshot.sheets.map(s=>sha(s.id).slice(0,10))});
 step('parent');await login(p);await select(a);
 for(const lang of ['en','de']){
   await locale(lang);await page.evaluate(hash=>{location.hash=hash},'#eltern/fach/maths/numbers?kind='+encodeURIComponent(id(a)));
   const card=el('#parent-quest-numbers[open]');await card.waitFor();
   for(const selector of ['[data-part=data]','.phelpq']){
     const d=card.locator(selector);await d.waitFor();if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click();
   }
   const first=await card.locator('[data-ueh-first] span').allInnerTexts(),right=await card.locator('[data-ueh-answer] span').allInnerTexts();
   const want=which==='fresh'?['87']:key==='round'||key==='place'&&n<8?['89']:[];
   const general=await card.locator('.phpart.home').isVisible();
   const count=await card.locator('[data-part=data] [data-ueh-example]').count();
   const status=await card.locator('[data-ueh-status]').innerText();
   record('parent-'+lang,sha(first)===sha(want)&&sha(right)===sha(want.map(()=>'90'))&&(want.length||general)&&!count&&status===(lang==='en'?'In development':'In Entwicklung'),{want,first,right,general,count,statusText:status});
 }
});
