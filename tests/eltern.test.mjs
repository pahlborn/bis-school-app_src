import {START_PACKAGE} from './startpaket-fixture.mjs';
import {focusModus,focusQuest,elternMenueAktion,appServer,browserStarten,appOeffnen,klick,elternOeffnen,elternSeite,zurStart,zustand} from './app-hilfen.mjs';
import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import { appLesen } from '../werkzeug/module.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import {WURZEL,QUELLEN} from '../werkzeug/bauen.mjs';

let server,browser;
before(async()=>{server=await appServer();browser=await browserStarten();});
after(async()=>{await browser?.close();server?.close();});
const open=o=>appOeffnen(browser,server.url,o);
const data=(p,k)=>p.evaluate(k=>JSON.parse(localStorage.getItem('bq2_'+k)||'null'),k);
async function unlock(page,pin='4826'){
  await page.fill('#parentPin',pin);
  await page.locator('#parentForm button[type="submit"]').click();
}

test('first setup stores a salted PIN verifier, not the PIN; mismatched confirmation does not unlock',async()=>{
  const {ctx,page}=await open();
  await klick(page,'#aboutBtn');await klick(page,'#tabSheets');
  await page.fill('#parentPin','4826');await page.fill('#parentPinAgain','4827');
  await page.locator('#parentForm button').click();
  assert.equal(await data(page,'parentPin'),null);
  assert.equal(await page.locator('#storyCap').count(),0);
  await page.fill('#parentPinAgain','4826');await page.locator('#parentForm button').click();
  await page.waitForSelector('#pMenu');
  const stored=await data(page,'parentPin');
  assert.equal(stored.salt.length,16);assert.equal(stored.hash.length,64);
  assert.ok(!JSON.stringify(stored).includes('4826'));
  await ctx.close();
});

test('wrong PIN and reload never expose observations or settings; correct PIN opens them',async()=>{
  const {ctx,page,fehler}=await open();
  await elternOeffnen(page);await page.reload();
  await page.waitForSelector('#parentForm');
  assert.equal(await page.locator('#focusForm').count(),0);assert.equal(await page.locator('.psubject').count(),0);
  await unlock(page,'1111');await page.waitForFunction(()=>document.querySelector('#parentMessage').textContent.includes('stimmt nicht'));
  assert.equal(await page.locator('.psubject').count(),0);
  await unlock(page);await page.waitForSelector('#pMenu');
  assert.ok(await page.locator('.psubject').count()>0);
  assert.deepEqual(fehler,[]);await ctx.close();
});

test('leaving or explicitly locking removes protected content; direct #eltern still requires PIN',async()=>{
  const {ctx,page}=await open();
  await elternOeffnen(page);await klick(page,'#aboutBack');
  assert.equal(await page.locator('.psubject').count(),0);
  await page.evaluate(()=>location.hash='eltern');await page.waitForSelector('#parentForm');
  assert.equal(await page.locator('#focusForm').count(),0);
  await unlock(page);await page.waitForSelector('#pMenu');await klick(page,'#parentClose');
  assert.equal(await page.locator('#storyCap').count(),0);
  await ctx.close();
});

test('no idle or background lock (Peter 31.10.): the area stays open until it is locked',async()=>{
  const {ctx,page}=await open();await page.clock.install();
  await elternOeffnen(page);
  await page.clock.fastForward(60*60*1000);
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));});
  assert.ok(await page.locator('.psubject').count()>0,'still open');
  await klick(page,'#parentClose');
  assert.equal(await page.locator('.psubject').count(),0);
  assert.ok(await page.isVisible('#parentForm'));
  await ctx.close();
});

test('an in-flight PIN check cannot reopen the area after it was left or hidden',async()=>{
  const {ctx,page}=await open();await elternOeffnen(page);await klick(page,'#parentClose');
  await page.fill('#parentPin','4826');
  await page.evaluate(()=>{
    const original=crypto.subtle.deriveBits.bind(crypto.subtle);
    crypto.subtle.deriveBits=async(...args)=>{await new Promise(r=>setTimeout(r,200));return original(...args);};
    document.querySelector('#parentForm').requestSubmit();
    document.querySelector('#aboutBack').click();
    document.querySelector('#aboutBtn').click();
    document.querySelector('#tabSheets').click();
  });
  await page.waitForTimeout(350);
  assert.ok(await page.isVisible('#parentForm'));
  assert.equal(await page.locator('.psubject').count(),0);
  await ctx.close();
});

/* Focus is automatic; grown-ups deviate only with the switch at each quest (Peter 31.10./01.11.). */
async function fokusSchalter(page,k){await focusQuest(page,k);await elternSeite(page,'home');}

test('parent-selected focus persists and controls Today, badges and paper worksheets',async()=>{
  const {ctx,page}=await open();
  const assertTodayFocus=async()=>{
    const round=(await zustand(page)).round;
    assert.equal(round.length,8);
    assert.equal(round.filter(q=>q.neuland).length,1,'one discovery slot beside the selected focus');
    assert.ok(round.filter(q=>!q.neuland).every(q=>q.world==='units'),'all seven normal cards retain the selected focus');
  };
  await page.evaluate(()=>{localStorage.setItem('bq2_focusMode','"manual"');localStorage.setItem('bq2_focusManual','[]');});   // manual, nothing chosen
  await elternOeffnen(page);
  assert.equal(await page.locator('#focusForm').count(),0,'no second focus list');
  await fokusSchalter(page,'units');
  assert.deepEqual(await data(page,'focusManual'),['units']);
  await klick(page,'#parentClose');
  await zurStart(page);
  const signs=await page.$$eval('#subjects .focus',e=>e.map(x=>x.textContent));
  assert.deepEqual(signs,['1 focus']);
  await klick(page,'#todayBtn');await assertTodayFocus();
  await zurStart(page);await page.evaluate(()=>window.print=()=>{});await klick(page,'#sheetBtn');await page.locator('#sheetClose').click();
  assert.ok((await data(page,'sheets'))[0].items.every(i=>i.q.world==='units'));
  await page.reload();await klick(page,'#todayBtn');await assertTodayFocus();
  await ctx.close();
});

test('empty focus remains empty but allows mixed practice; "Automatic" restores it',async()=>{
  const {ctx,page}=await open();
  await page.evaluate(()=>{localStorage.setItem('bq2_focusMode','"manual"');localStorage.setItem('bq2_focusManual','["units"]');});   // manual, only units
  await elternOeffnen(page);
  await fokusSchalter(page,'units');
  assert.equal(await data(page,'focusMode'),'manual');
  assert.deepEqual(await data(page,'focusManual'),[]);
  await klick(page,'#parentClose');
  await zurStart(page);await klick(page,'#todayBtn');assert.equal((await zustand(page)).round.length,8);
  await zurStart(page);await elternOeffnen(page);
  await page.locator('[data-psubj]').first().click();await focusModus(page,'auto');
  assert.equal(await data(page,'focusMode'),null);assert.equal(await data(page,'focusManual'),null);
  assert.equal(await page.getAttribute('[data-fmode="auto"]','aria-pressed'),'true');
  await klick(page,'#parentClose');await zurStart(page);
  const n=(await page.$$eval('#subjects .focus',e=>e.map(x=>+x.textContent.split(' ')[0]))).reduce((a,b)=>a+b,0);
  assert.equal(n,START_PACKAGE.length);await ctx.close();
});

test('observation overview uses the school words only behind PIN and labels shared evidence honestly',async()=>{
  const {ctx,page}=await open();
  await page.evaluate(()=>{
    localStorage.setItem('bq2_ev',JSON.stringify({round:Array.from({length:10},(_,i)=>['2026-10-'+(20+i%3),2,1])}));
    localStorage.setItem('bq2_attempts',JSON.stringify(Array.from({length:10},(_,i)=>({day:'2026-10-'+(20+i%3),skill:'round',level:2,attempt:1,ok:true,help:false}))));
  });
  await elternOeffnen(page);
  await page.locator('[data-psubj="maths"]').click();
  const text=await page.textContent('#aboutBody');
  assert.ok(text.includes('Meeting expectations'));
  const card=page.locator('[data-parent-quest="round"]');await card.locator(':scope > summary').click();
  assert.match(await card.locator('.qh-history [data-milestone]:last-child .qh-level.pst').innerText(),/Meeting expectations \(M\)/,'the same ten correct L2 answers already meet the common status');
  assert.equal(await card.locator('.psure').count(),0);
  assert.match(await card.locator('[data-practice-count="answered"] td').textContent(),/^10 an 3 Tagen/,'show the actual sample alongside M');
  assert.match(text,/Details zum (letzten|aktuellen) Übungsstand/);
  await page.locator('#pHelp').click();await page.locator('#pQuickAnswers > summary').click();await page.locator('[data-faq="goal"] > summary').click();assert.match(await page.locator('[data-faq="goal"]').innerText(),/keine schulische Bewertung und keinen Nachweis, wer selbst geantwortet hat/,'the full limitation remains reachable in Help after duplicate removal');await page.goBack();await card.waitFor();
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  assert.match(await card.locator('.qh-history [data-milestone]:last-child .qh-level.pst').innerText(),/Meeting expectations \(M\)/);
  assert.equal(await card.locator('.psure').count(),0);
  assert.match(await card.locator('[data-practice-count="answered"] td').textContent(),/^10 on 3 days/);
  await zurStart(page);
  assert.ok(!(await page.evaluate(()=>document.body.innerText)).includes('Meeting expectations'));
  await ctx.close();
});

test('calendar download has valid recurrence, escaping, folding and reminder with no child identity',async()=>{
  const {ctx,page}=await open();await elternOeffnen(page);await elternSeite(page,'reminder');
  await page.locator('[data-native-check="reminderDay-MO"]').check();
  await page.locator('[data-native-check="reminderDay-TH"]').check();
  await page.fill('#reminderTime','17:30');
  await page.fill('#reminderText','Rätsel, Spaß; '+ 'Überraschung '.repeat(5));
  const downloaded=page.waitForEvent('download');
  await page.locator('#reminderForm button[type="submit"]').click();assert.equal(await page.locator('.bq-exit-question h3').textContent(),'Kalenderdatei sichern');await page.locator('[data-parent-exit-continue]').click();const download=await downloaded;
  const stream=await download.createReadStream();let text='';for await(const chunk of stream)text+=chunk;
  const unfolded=text.replace(/\r\n /g,'');
  assert.ok(unfolded.includes('RRULE:FREQ=WEEKLY;BYDAY=MO,TH'));
  assert.ok(unfolded.includes('SUMMARY:Rätsel\\, Spaß\\;'));
  assert.match(unfolded,/DTSTART:\d{8}T173000\r\n/);
  assert.ok(unfolded.includes('BEGIN:VALARM'));
  assert.ok(!unfolded.includes('bq2_'));
  assert.ok(text.split('\r\n').every(l=>Buffer.byteLength(l,'utf8')<=75));
  assert.ok(text.endsWith('END:VCALENDAR\r\n'));assert.equal(await page.locator('#reminderMessage').evaluate(e=>e.classList.contains('bq-notice--success')&&!e.classList.contains('bq-error-text')),true,'actual generated file has the canonical success status');await ctx.close();
});

test('calendar requires selected days instead of inventing a practice schedule',async()=>{
  const {ctx,page}=await open();await elternOeffnen(page);await elternSeite(page,'reminder');await page.fill('#reminderTime','17:30');
  await page.locator('#reminderForm button[type="submit"]').click();
  assert.ok((await page.textContent('#reminderMessage')).includes('mindestens einen Tag'));
  assert.equal(await page.locator('#reminderMessage').evaluate(e=>e.classList.contains('bq-error-text')),true,'actual invalid-day status is a canonical field error');
  await ctx.close();
});

test('focus and PIN forms fit on a small phone',async()=>{
  const {ctx,page}=await open({viewport:{width:320,height:568}});await elternOeffnen(page);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await ctx.close();
});
