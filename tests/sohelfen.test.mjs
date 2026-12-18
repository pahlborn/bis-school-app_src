// "How you can help" per quest (Peter, 01.11.): help at the assessment, open reviews
// with the original first answer retained, and a practice sheet on one topic. Real clicks.
//   node --test tests/sohelfen.test.mjs

import { test, before, after } from 'node:test';
import { appLesen } from '../werkzeug/module.mjs';
import { schoolStandardsByQuest } from '../src/module/standardkatalog.mjs';
import {helpRecipePaint,helpRecipeSlots,inspectPresentation,failures} from './paket-s-teil3-schritt1-hilfen.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { WURZEL, QUELLEN } from '../werkzeug/bauen.mjs';
import {appServer,browserStarten,appOeffnen,elternOeffnen,questStarten,zustand,zurStart,elternMenueAktion} from './app-hilfen.mjs';

const quelltext = (await appLesen('utf8')).replace(/\r\n/g, '\n');
let browser, server;
before(async () => { server = await appServer(); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });

const tag = (back) => { const d = new Date(); d.setDate(d.getDate() - back); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function serie(skill, paare) {
  return { attempts: paare.map(([b, ok]) => ({ day: tag(b), skill, level: 2, attempt: 1, ok, help: false })), ev: paare.map(([b, ok]) => [tag(b), 2, ok ? 1 : 0]) };
}
async function mitDaten(page, serien) {
  const attempts = [], ev = {};
  for (const [k, s] of Object.entries(serien)) { attempts.push(...s.attempts); ev[k] = s.ev; }
  await page.evaluate(([a, e]) => { localStorage.setItem('bq2_attempts', JSON.stringify(a)); localStorage.setItem('bq2_ev', JSON.stringify(e)); }, [attempts, ev]);
}

test('every quest with an assessment has help in German and English (4 parts and a basis)', () => {
  const keys = Object.keys(schoolStandardsByQuest());
  assert.ok(keys.length >= 14);
  const block = quelltext.match(/const HELP_Q=\{([\s\S]*?)\n\};/)[1];
  for (const k of [...keys, 'finish']) {
    const m = block.match(new RegExp(`\\n  ${k}:\\{de:\\[([\\s\\S]*?)\\],\\n    en:\\[([\\s\\S]*?)\\]\\}`));
    assert.ok(m, 'help for ' + k);
    for (const teil of [m[1], m[2]]) assert.equal(new Function('return [' + teil + ']')().length, 5, k);
  }
});

test('help sits inside each initially closed quest: closed by default, highlighted where support helps; German and English', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await mitDaten(page, {
    units: serie('units', Array.from({ length: 10 }, (_, i) => [[5, 3, 1][i % 3], i % 5 === 0])),
    forces: serie('forces', Array.from({ length: 25 }, (_, i) => [[16, 13, 10, 7, 4, 1][i % 6], true]))
  });
  await elternOeffnen(page);
  await page.locator('[data-psubj="science"]').click();
  const karte = (k) => page.locator(`[data-parent-quest="${k}"]`);
  assert.equal(await karte('units').evaluate(d=>d.open),false,'H01 whole card closed');assert.equal(await karte('units').locator('details.phelpq.need').evaluate(d=>d.open),false,'F-018 support advice initially closed');assert.equal(await karte('units').locator('.phelpq-body').isVisible(),false);await karte('units').locator(':scope > summary').click();
  assert.equal(await karte('forces').locator('details.phelpq').evaluate((d) => d.open), false, 'F-018 advice for a secure topic also starts closed');
  assert.equal(await karte('units').locator('.phelpq-body').isVisible(),false);
  await karte('units').locator('.phelpq > summary').click();
  assert.ok(await karte('units').locator('.phelpq-body').isVisible());
  const text = await karte('units').locator('.phelpq-body').textContent();
  // E1: fixed parts in a fixed order (concept 5.11)
  for (const w of ['🎯 Ziel', '👀 Hilfreich ist oft', '💡 Ideen für zu Hause', 'Besser nicht']) assert.ok(text.includes(w), w);
  assert.ok(!text.includes('Quelle'));
  assert.equal(await karte('units').locator('.phelpq summary [data-ueh-status]').textContent(),'In Entwicklung');
  assert.ok(text.indexOf('Ziel') < text.indexOf('Hilfreich ist oft') && text.indexOf('Hilfreich ist oft') < text.indexOf('Ideen für zu Hause'), 'order of the parts');
  assert.ok(await karte('units').locator('.phelpq-body').isVisible());
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'fits a phone');
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  const en = await karte('units').locator('.phelpq-body').textContent();
  for (const w of ['🎯 Goal', '👀 What often helps', '💡 Ideas for home', 'Better not']) assert.ok(en.includes(w), w);
  assert.ok(!en.includes('Based on'));
  assert.equal(await karte('units').locator('.phelpq summary [data-ueh-status]').textContent(),'In development');
  assert.ok(!/[äöüß]/.test(en.replace(/Als Erstes|Als Nächstes|Danach|Zum Schluss/g, '')), 'English text');
  const mini=karte('units').locator('.phpart > strong.bq-mini-title');assert.ok(await mini.count()>0);assert.deepEqual(await mini.evaluateAll(xs=>xs.map(e=>getComputedStyle(e).textTransform)),Array(await mini.count()).fill('uppercase'),'canonical mini-label paint is uppercase while exact source words remain');
  await karte('forces').locator(':scope > summary').click();
  assert.equal(await karte('forces').locator('.phelpq-body').isVisible(),false);
  await karte('forces').locator('.phelpq > summary').click();
  const slots=[];for(const lang of['de','en']){await elternMenueAktion(page,'.phdr [data-plang="'+lang+'"]');for(const width of[390,1280])for(const mode of['light','dark']){await page.setViewportSize({width,height:844});await page.emulateMedia({colorScheme:mode});await page.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);const paint=await helpRecipePaint(page);assert.equal(paint.length,2,'actual support and secure help are both open');assert.deepEqual(paint.filter(x=>!x.valid),[],mode+' retains surface outer and separate soft tiles, including need state');const recipe=await helpRecipeSlots(page);assert.equal(recipe.rows.length,2);assert.deepEqual(recipe.differences,[]);assert.ok(recipe.valid);assert.ok(recipe.rows.some(r=>r.need)&&recipe.rows.some(r=>!r.need));assert.deepEqual(failures(await inspectPresentation(page)),{targets:[],inline:[],text:[],closed:[],overflow:false,canvas:false});slots.push({lang,width,mode,recipe});}}if(process.env.BQ_S1_RESULTS){await fs.mkdir(process.env.BQ_S1_RESULTS,{recursive:true});await fs.writeFile(process.env.BQ_S1_RESULTS+'/help-normal-need-slots.json',JSON.stringify(slots,null,2));}
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('F-020 · a real wrong choice leaves its first answer and solution in storage, only the count in practice details', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  let q;
  for (let i = 0; i < 10; i++) {
    await questStarten(page, 'Rounding');
    q = (await zustand(page)).round[0];
    if (q.kind === 'mc') break;
    await page.locator('#quitBtn').click(); await zurStart(page);
  }
  assert.equal(q.kind, 'mc');
  const falsch = q.options.findIndex((_, i) => i !== q.answer);
  await page.locator(`#qAnswers .opt[data-i="${falsch}"]`).click();
  await page.locator('#quitBtn').click(); await zurStart(page);
  const snapshot=()=>page.evaluate(()=>['attempts','due'].map(k=>JSON.parse(localStorage.getItem('bq2_'+k))));
  const [attempts,due]=await snapshot();
  const first=attempts.find(row=>row.skill==='round'&&row.attempt===1&&row.ok===false);
  assert.equal(first.response,q.options[falsch]);
  assert.equal(due.length,1);
  assert.equal(due[0].id,first.qid);
  assert.equal(due[0].q.options[due[0].q.answer],q.options[q.answer]);
  await elternOeffnen(page);
  await page.locator('[data-psubj="maths"]').click();
  await page.locator('[data-parent-quest="round"] > summary').click();
  const details = page.locator('[data-parent-quest="round"] .pbasis');
  const count=details.getByText('Wiederholungen · 1 Wiederholung offen',{exact:true});
  assert.equal(await count.isVisible(),false);
  await details.locator(':scope > summary').click();
  assert.ok(await count.isVisible());
  assert.equal(await details.locator('.pstuck,[data-ueh-example]').count(),0);
  assert.doesNotMatch(await details.textContent(),/Beispiel zur Wiederholung|Richtig ist |erste Antwort (?:von .* )?war /);
  assert.deepEqual(await snapshot(),[attempts,due]);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('a practice sheet on one topic straight from the quest', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await page.evaluate(() => { window.print = () => {}; });
  await elternOeffnen(page);
  await page.locator('[data-psubj="science"]').click();
  await page.locator('[data-parent-quest="units"] > summary').click();await page.locator('[data-psheetq="units"]').click();
  assert.ok(await page.locator('#sheetDlg').isVisible());
  const blatt = await page.evaluate(() => JSON.parse(localStorage.getItem('bq2_sheets')).slice(-1)[0]);
  assert.ok(blatt.items.length >= 4 && blatt.items.every((i) => i.q.world === 'units'), 'only the chosen topic');
  await page.locator('#sheetClose').click();
  await page.locator('#pBack').click();
  assert.ok(await page.locator('.psheet-note').isVisible(), 'the new sheet is waiting to be entered');
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('activity counts only first answers and never infers requests from later attempts or legacy help flags', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url);
  const a = (o) => ({ day: tag(1), skill: 'round', level: 2, attempt: 1, ok: true, help: false, ...o });
  await page.evaluate((log) => localStorage.setItem('bq2_attempts', JSON.stringify(log)),
    [a({}), a({}), a({ help: true }), a({ help: true, example: true }), a({ ok: false }), a({ attempt: 2, ok: true, help: true })].filter((x) => x.attempt === 1 || true));
  await elternOeffnen(page);
  await page.locator('[data-psubj="maths"]').click();
  // E1: level 2 is one line, the details are in "ⓘ Worauf beruht das?"
  const k = page.locator('[data-parent-quest="round"]');
  await k.locator(':scope > summary').click();
  assert.match(await k.locator('.qh-history').innerText(),/Für das Klassenniveau liegen noch keine Ergebnisse vor/);
  assert.equal(await k.locator('[data-grade-score],[data-grade-percent]').count(),0);
  assert.equal(await k.locator('details.pbasis').evaluate(d=>d.open),false,'Stand 7 practice details start closed');
  await k.locator('.pbasis > summary').click();assert.equal(await k.locator('.pcounts').isVisible(),true);
  const stat=key=>k.locator('details.pbasis [data-practice-count="'+key+'"] td').textContent();
  assert.equal(await stat('answered'),'5 an 1 Tag');assert.equal(await stat('firstRight'),'4');
  for(const key of ['hint','example','solution'])assert.equal(await stat(key),'Keine Angabe');
  assert.doesNotMatch(await k.innerText(),/selbst gelöst|mit Hilfe/);
  await ctx.close();
});
