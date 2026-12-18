import assert from 'node:assert/strict';
import {run,a,p,clock,sha,load} from './qa.mjs';
const stream={}, {mergeLog}=await load('src/module/ereignisse.mjs');
const names=['A','B','B1','AB','BA','AB1','BA1','AB-legacy','BA-legacy'];
const clockOffset=10000;
const slim=log=>log.filter(e=>['sheet_created','sheet_result','review','answer','attempt'].includes(e.type)).map(e=>[e.type,Date.parse(e.at)-clock,e.payload.sheet?sha(e.payload.sheet).slice(0,12):null]);
const highlight=(x)=>({sheets:(x.sheets||[]).map(s=>[s.no,sha(s.id).slice(0,12),s.items[0].q.options,s.items[0].res]),attempts:(x.attempts||[]).map(row=>[row.skill,row.response||null,row.sheet?sha(row.sheet).slice(0,12):null]),due:(x.due||[]).map(d=>d.q.options)});
const type=process.argv.at(-1);
await run(type==='test'?names:names.slice(0,3),async({ctx,name,page,el,login,id,select,locale,put,read,shot,record,step,bauart})=>{
 await login(a);
 if(['A','B','B1'].includes(name)){
   step('generate');
   await put(a,{focusMode:'manual',focusManual:['numbers']});await ctx.setOffline(true);
   const one=name==='A',seed=one?476:477;
   const bad=one?'843':'346',correct=one?'842':'347';
   await page.evaluate(seed=>{let s=seed;Math.random=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;}},seed);
   await page.clock.setFixedTime(new Date(clock+(name==='B1'?1:0)));await el('#sheetBtn').click();await el('#sheetClose').click();
   const sheet=(await read()).sheets[0],q=sheet.items[0].q;
   assert.equal(q.options[q.answer],correct);assert.ok(q.options.includes(bad));
   if(!one)record('distinct',stream.A.id!==sheet.id,{sameClock:name==='B',fingerprints:[stream.A.id,sheet.id].map(x=>sha(x).slice(0,12))});
   await put(a,{bridgeNext:[q]});
   step('wrong');
   await page.clock.setFixedTime(new Date(clock+(one?100:200)));
   await el('#subjects button.subject').filter({hasText:'Maths'}).first().click();await el('#subjectBody [data-item=numbers]').click();await el('#play:not([hidden])').waitFor();
   assert.deepEqual(await el('#qAnswers .opt').allInnerTexts(),q.options);
   await el('#qAnswers .opt').nth(q.options.indexOf(bad)).click();
   assert.equal((await read()).attempts.at(-1).response,bad);
   await el('#quitBtn').click();await el('#subjectBack').click();
   step('solve');
   await page.clock.setFixedTime(new Date(clock+(one?150:250)));
   await el('#mySheets [data-mysheet]').click();
   assert.deepEqual(await el('#qAnswers .opt').allInnerTexts(),q.options.map((v,i)=>'ABCD'[i]+'\n'+v));
   await el('#helpBtn').click();await el('#answerBtn').click();
   assert.ok((await el('#feedback .worked').innerText()).includes(correct));
   const snapshot=await read(),attempt=snapshot.attempts.at(-1);
   record('solution',snapshot.sheets[0].items[0].res==='no'&&attempt.sheet===sheet.id+':0'&&!attempt.response&&snapshot.due.length===1,{seed,bad,correct,task:sha(q),...highlight(snapshot),events:slim(snapshot.events||[])});
   stream[name]={id:sheet.id,events:snapshot.events||[]};
   await el('#quitBtn').click();await ctx.setOffline(false);
 }else{
   step('transfer');
   const legacy=name.endsWith('-legacy'),order=name.slice(0,2).split('');
   const groups=order.map(k=>structuredClone(stream[k==='B'&&name.endsWith('1')?'B1':k].events));
   if(legacy){
    for(const ev of groups.flat())if(ev.payload.sheet)ev.payload.sheet='2026-12-16-'+clock.toString(36);
   }
   assert.equal(new Set(groups.flat().map(e=>e.device)).size,2);assert.ok(groups.flat().every(e=>e.author===id(a)));
   const {events,invalid,conflicts}=mergeLog([...groups,...groups],clock+clockOffset);
   const unique=new Set(groups.flat().map(e=>e.id));
   record('resend',!invalid.length&&!conflicts.length&&events.length===unique.size&&unique.size===groups.flat().length,{order,legacy,unique:unique.size,received:events.length,invalid:invalid.length,conflicts:conflicts.length,events:slim(events)});
   await page.clock.setFixedTime(new Date(clock+clockOffset));
   await put(a,{events});await page.reload();await el('#home:not([hidden])').waitFor();
   const x=await read(),rows=x.attempts?.filter(row=>row.sheet)||[];
   const complete=x.sheets?.length===2&&new Set(x.sheets.map(s=>s.id)).size===2&&rows.length===2&&x.due?.length===2&&x.sheets.every(s=>s.items[0].res==='no'&&rows.some(r=>r.sheet===s.id+':0')&&x.due.some(d=>sha(d.q.options)===sha(s.items[0].q.options)));
   record('match',legacy?!x.sheets?.some(s=>s.items?.[0]?.res)&&!rows.length:!!complete,highlight(x));
 }
 step('parent');
 await login(p);await select(a);
 for(const lang of ['en','de']){
   await locale(lang);await page.evaluate(hash=>{location.hash=hash},'#eltern/fach/maths/numbers?kind='+encodeURIComponent(id(a)));
   const card=el('#parent-quest-numbers[open]');await card.waitFor();
   for(const selector of ['[data-part=data]','.phelpq']){
    const d=card.locator(selector);if(await d.count()&&!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click();
   }
   const answers=await card.locator('[data-ueh-first] span').allInnerTexts(),examples=await card.locator('[data-ueh-example]').count();
   const general=await card.locator('.phpart.home').isVisible();
   const pixels=['AB','AB-legacy'].includes(name)?await shot(lang,card.locator('.phelpq')):null;
   record('help-'+lang,answers.length===0&&examples===0&&general,{answers,examples,general,pixels});
 }
});
