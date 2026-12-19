import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {noticeFixture,reportTopic,noticePaint,assertInfoPaint,infoSubject,practiceForBackup,root} from './lieferung6-hinweisfarben-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';
import {invertLieferung6Source,invertLieferung6CanonicalCSS} from './lieferung6-hilfen.mjs';
const expected={light:{info:['rgb(74, 63, 42)','rgb(239, 229, 207)'],success:['rgb(23, 102, 58)','rgb(238, 247, 239)'],warning:['rgb(122, 74, 0)','rgb(255, 244, 229)']},dark:{info:['rgb(213, 224, 255)','rgb(42, 57, 90)'],success:['rgb(179, 245, 203)','rgb(23, 57, 41)'],warning:['rgb(255, 224, 165)','rgb(70, 50, 25)']}};
export async function assertNotice(p,selector,kind,theme){const rows=await noticePaint(p),row=rows.find(x=>selector==='[data-child-request-notice]'?x.classes.includes('bq-notice--success')&&x.text.includes('Synthetic Child'):x.selector.includes(selector));assert.ok(row,selector);assert.deepEqual([row.color,row.background],expected[theme][kind]);for(const d of row.descendants)assert.equal(d.color,row.color,'actual descendant '+d.text);return row;}

test('L6 Hinweisfarben exact approved source/CSS inverses reject paint and behavior counterexamples',async()=>{
 const source=await readFile(root+'index.html','utf8'),css=await readFile(root+'styleguide/bausteine.css','utf8');invertLieferung6Source(source);invertLieferung6CanonicalCSS(css);
 assert.throws(()=>invertLieferung6Source(source.replace('phow bq-notice--success" data-child-request-notice','phow" data-child-request-notice')),assert.AssertionError);
 assert.throws(()=>invertLieferung6Source(source.replace('Ansehen ›','Ansehen !')),assert.AssertionError);
 for(const mutant of[css.replace('--bq-info: #4a3f2a','--bq-info: #33415c'),css.replace('--bq-info-bg: #efe5cf','--bq-info-bg: #f3f6fc'),css.replace('--bq-info: #d5e0ff','--bq-info: #4a3f2a')])assert.throws(()=>invertLieferung6CanonicalCSS(mutant),assert.AssertionError);
});

test('L6 actual single/multiple child reports retain text, small View effect and requests; success both themes',async t=>{
 const f=await noticeFixture(t),p=f.page;await reportTopic(f);
 for(const count of[1,2]){
  if(count===2)await reportTopic(f,'fractions');
  for(const width of[390,820])for(const theme of['light','dark']){
   await p.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);await elternSeite(p,'home');
   const row=await assertNotice(p,'[data-child-request-notice]','success',theme);assert.match(row.text,count===1?/^📣 Synthetic Child meldet: „We did this at school!“ · Times Tables Ansehen ›$/:/^📣 Synthetic Child hat 2 Themen gemeldet, die schon in der Schule dran waren\. Ansehen ›$/);
   const action=p.locator('[data-request-view]');assert.equal(await action.textContent(),'Ansehen ›');assert.equal(await action.getAttribute('class'),'bq-button bq-button--secondary bq-button--small');
   const prior=await p.evaluate(()=>window.__step2.read('topicRequests'));assert.equal(Object.keys(prior).length,count);await action.click();await p.waitForURL(/#eltern\/fach\/maths/);assert.deepEqual(await p.evaluate(()=>window.__step2.read('topicRequests')),prior,'View only opens subject');
  }
 }
 await elternSeite(p,'home');await elternMenueAktion(p,'[data-plang="en"]');assert.match(await p.locator('[data-child-request-notice]').textContent(),/Synthetic Child reported 2 topics already covered at school\. View ›$/);assert.equal(await p.locator('[data-request-view]').textContent(),'View ›');
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});

test('L6 actual Info consumers and warning descendants keep canonical light/dark cascades; injected override fails',async t=>{
 const f=await noticeFixture(t),p=f.page;await reportTopic(f);await practiceForBackup(f);
 await assertNotice(p,'pnew-note','info','light');assert.equal(await p.locator('.pbackup-note').count(),0,'original two-optional-notice cap keeps New here and child request first');
 await p.locator('[data-pfirststeps]').click();await p.locator('#pFirstSteps').waitFor();await elternSeite(p,'home');await p.locator('.pbackup-note').waitFor();
 for(const width of[390,820])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);await elternSeite(p,'home');
  await assertNotice(p,'pbackup-note','warning',theme);
  await infoSubject(p);await p.locator('[data-ppreview="round"]').click();await p.locator('#parentPreviewNote').waitFor();await assertNotice(p,'#parentPreviewNote','info',theme);await p.locator('#quitBtn').click();
  await elternSeite(p,'grants');assert.equal(await p.locator('[data-focused-setting="grants"] > p').first().evaluate(e=>!e.classList.contains('bq-notice')&&!e.classList.contains('phow')),true,'Guide10 overview explanation is plain prose');await elternSeite(p,'support');assertInfoPaint(await noticePaint(p),theme);
  await elternMenueAktion(p,'#pPractice');const badges=p.locator('.bq-badge--focus-neutral');assert.ok(await badges.count()>0,'actual neutral info badges');const rows=await noticePaint(p);assert.ok(assertInfoPaint(rows,theme).some(x=>x.classes.includes('bq-badge--focus-neutral')));
  await elternSeite(p,'home');
  const paint=locator=>locator.evaluate(element=>{const style=getComputedStyle(element);return [style.color,style.backgroundColor];});
  await p.evaluate(()=>window.__l6NoticeFixture.loading('loading'));
  const loading=p.locator('[data-parent-load-notice]').filter({has:p.locator('[data-parent-work]')});
  await loading.waitFor();
  assert.deepEqual(await paint(loading),expected[theme].info,'visible loading notice keeps Info paint');
  await p.evaluate(()=>window.__l6NoticeFixture.loading('error'));
  const error=p.locator('[data-parent-load-notice][data-sync-error="BQ-3001"] > .bq-sync-message.bq-notice--error');
  await error.waitFor();
  assert.deepEqual(await paint(error),theme==='light'?['rgb(163, 44, 50)','rgb(253, 232, 232)']:['rgb(255, 200, 204)','rgb(75, 37, 43)'],'visible failed sync notice retains error paint');
  await p.evaluate(()=>window.__l6NoticeFixture.loading(null));
 }
 await p.emulateMedia({colorScheme:'light'});await p.waitForFunction(()=>document.documentElement.dataset.theme==='light');await elternSeite(p,'home');
 await elternSeite(p,'support');const original=await noticePaint(p);assertInfoPaint(original,'light');const fault=await p.addStyleTag({content:'.phow{color:var(--bq-ink)!important}'});const actualFault=await noticePaint(p);assert.throws(()=>assertInfoPaint(actualFault,'light'),assert.AssertionError);await fault.evaluate(e=>e.remove());assertInfoPaint(await noticePaint(p),'light');
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});
