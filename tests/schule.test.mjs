import {focusOeffnen,toggleEvaluations,elternSeite,elternMenueAktion,browserStarten,zustand} from './app-hilfen.mjs';
// School ratings (Peter, 01.11.): overview in the grown-ups area, the school line at each quest, and the
// ratings as the starting point for choosing tasks while there is too little own practice. Real clicks.
//   node --test tests/schule.test.mjs

import { test, before, after } from 'node:test';
import { appLesen } from '../werkzeug/module.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { WURZEL, QUELLEN } from '../werkzeug/bauen.mjs';
import { kontenEinsetzen, pbkdf2Hex, normCode, ausV1 } from '../werkzeug/konten.mjs';
import { schuleEinsetzen, schuleLesen } from '../werkzeug/schule.mjs';


const CODES = { kathie: 'KATH-2345', lia: 'LIAA-2345', papa: 'PAPA-2345' };
const konto = async (user, role, x = {}) => { const salt = Array.from({ length: 16 }, (_, i) => i + user.length); return { user, role, ...x, start: { salt, hash: await pbkdf2Hex(normCode(CODES[user]), salt) } }; };
const KONTEN = { users: [await konto('kathie', 'student'), await konto('lia', 'student'), await konto('papa', 'parent', { kinder: ['kathie', 'lia'] })] };
// school data come from werkzeug/schuldaten.json and are assigned by the ID of the account "kathie" (S11 P2)
const K2 = ausV1(KONTEN);
const app = schuleEinsetzen(kontenEinsetzen(await appLesen(), K2), await schuleLesen(), K2);
let browser, server;
before(async () => {
  browser = await browserStarten();
  server = http.createServer((q, r) => { if (q.url.split('?')[0] !== '/') { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(app); });
  await new Promise((r) => server.listen(0, '127.0.0.1', r)); server.url = `http://127.0.0.1:${server.address().port}/`;
});
after(async () => { await browser?.close(); server?.close(); });

async function oeffnen({time}={}) {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 900 } });
  await ctx.route('**/*', (r) => (r.request().url().startsWith(server.url) ? r.continue() : r.abort()));
  await ctx.addInitScript(() => { window.claude = { hot: { snapshot(fn) { try { window.__bq = JSON.parse(JSON.stringify(fn())); } catch (e) {} } } }; window.AudioContext = undefined; });
  const page = await ctx.newPage(); const fehler = []; page.on('pageerror', (e) => fehler.push(e.message));
  if(time)await page.clock.setFixedTime(new Date(time));
  await page.goto(server.url); await page.waitForSelector('#roleStudent');
  return { ctx, page, fehler };
}
async function login(page, rolle, user, pw) {
  if (await page.locator('#roleStudent').isVisible().catch(() => false)) await page.locator(rolle === 'student' ? '#roleStudent' : '#roleAdult').click();
  await page.locator('#loginUser').fill(user); await page.locator('#loginPw').fill(CODES[user]); await page.locator('#loginGo').click();
  await page.locator('#newPw1').fill(pw); await page.locator('#newPw2').fill(pw); await page.locator('#setPwGo').click();
  await page.locator('#welcomeGo').click();
}
async function quest(page, name) {
  const n = await page.$$eval('#subjects button.subject', (b) => b.length);
  for (let i = 0; i < n; i++) {
    await page.locator('#subjects button.subject').nth(i).click();
    const k = page.locator('#subjectBody button.world', { hasText: name });
    if (await k.count()) { await k.first().click(); await page.waitForSelector('#play:not([hidden])'); return zustand(page); }
    await page.locator('#subjectBack').click();
  }
  throw new Error('quest not found ' + name);
}

test('school data in the grown-ups area (C1): correct Quest plus Evaluation details retain standards, next steps and learning skills; history of the assignments; school rating next to the app status', async () => {
  // This historical15Oct next step is inside the real56-day focus window on10Dec.
  // Freeze only this fixture date; keep the exact teacher/source/content assertions.
  const { ctx, page, fehler } = await oeffnen({time:'2026-12-10T12:00:00Z'});
  await login(page, 'student', 'kathie', 'Tiger-Lamp-River-4271');
  await page.locator('#adultBtn').click(); await login(page, 'adult', 'papa', 'langes-passwort');
  await page.waitForSelector('#pMenu');
  // history chapter: only the assignments (evaluated and waiting), with rubric and next steps
  await toggleEvaluations(page);
  const t = await page.locator('#pEvaluations').innerText();
  assert.match(t, /Evaluations/);
  for (const w of ['Mastering Basic Numbers and Calculations – Milestone', 'Persuade for the Park!', 'Friction Frenzy', 'Lesson 4', 'Awaiting evaluation']) assert.ok(t.includes(w), w);
  assert.ok(!t.includes('Standards – zuletzt') && !t.includes('ES = mit Unterstützung'), 'standards table and learning skills moved to the subjects');
  assert.ok(!/BIS\b|3B/.test(t), 'neutral wording');
  // rubric: the teacher's rating and the child's own rating side by side (Peter 01.11.) - since 05.11. in the details row
  const zeile = page.locator('#pEvaluations section.psrow', { hasText: 'Milestone' });
  const disclosure=zeile.locator('[data-psdet]');assert.equal(await disclosure.getAttribute('aria-expanded'),'false');const before=await disclosure.evaluate(el=>({marker:getComputedStyle(el,'::after').content,background:getComputedStyle(el,'::after').backgroundColor,transform:getComputedStyle(el,'::after').transform}));assert.equal(before.marker,'""');assert.equal(await disclosure.evaluate(e=>getComputedStyle(e,'::after').borderRightStyle),'solid');assert.equal(before.background,'rgba(0, 0, 0, 0)');
  await disclosure.click();assert.equal(await disclosure.getAttribute('aria-expanded'),'true');assert.notEqual(await disclosure.evaluate(el=>getComputedStyle(el,'::after').transform),before.transform,'table disclosure arrow follows the handler state');
  const ms = page.locator(`#pEvaluations div.psdet[data-psdetrow="${await zeile.getAttribute('data-psrow')}"]`);
  assert.deepEqual(await ms.locator('table.psrub tbody tr', { hasText: 'Sticker combinations' }).locator('td').allInnerTexts(), ['Sticker combinations', 'Consolidating (C)', 'Extending (E)']);
  assert.match(t, /Stand der Daten: 01\.11\.2026 · neueste Evaluation: 27\.10\.2026\. Einstufungen der Lehrkraft/);
  assert.match(await ms.innerText(), /Daraus im automatischen Fokus: Word Problems/);
  // The actual Evaluation details retain history, ratings, next steps and ATL after the duplicate is removed.
  const detailControls=page.locator('#pEvaluations [data-psdet]');for(let i=0;i<await detailControls.count();i++)if(await detailControls.nth(i).getAttribute('aria-expanded')==='false')await detailControls.nth(i).click();
  const allDetails=await page.locator('#pEvaluations').innerText();
  for(const text of ['Stellenwert','Consolidating (C)','03.10.2026','Runden auf Zehner, Hunderter und Tausender','Meeting expectations (M)','27.10.2026','Areas of Development','Daraus im automatischen Fokus','Word Problems','Weitere Einschätzungen','mit Unterstützung','beobachtet','selbstständig'])assert.ok(allDetails.includes(text),'retained Evaluation fact: '+text);
  await elternSeite(page,'home');await page.locator('[data-psubj="maths"]').click();
  assert.equal(await page.locator('#pSchool').count(),0,'approved duplicate removed');
  const b=await page.locator('.pquests').textContent();assert.ok(!/Friction|S-F1|Kräfte/.test(b),'no science evidence in Maths');
  // the school rating next to the app status at the quest
  await page.locator('[data-parent-quest="round"] > summary').click();
  const round = await page.locator('[data-parent-quest="round"]').innerText();
  assert.match(round, /Evaluation der Schule\s+27\.10\.2026[\s\S]*Meeting expectations \(M\)/);
  assert.equal(await page.locator('.pquest .phead .focus').count(),0);
  assert.match(round, /Areas of Development \(Lehrkraft\)/);
  // ATL remains reachable from the original Evaluation, rather than a second subject table.
  await page.locator('#parent-quest-round [data-part=school] > summary').click();
  await page.locator('#parent-quest-round a[href^="#eltern/evaluation/M-N3"]').click();assert.match(await page.locator('[data-psdetrow]:not([hidden])').innerText(),/Runden auf Zehner, Hunderter und Tausender[\s\S]*Meeting expectations \(M\)/,'the Quest opens its original rating source');
  const atlDetail=async()=>{await elternSeite(page,'school');const row=page.locator('.psrow',{hasText:'Friction Frenzy'});const toggle=row.locator('[data-psdet]');if(await toggle.getAttribute('aria-expanded')==='false')await toggle.click();return row.locator('[data-psdetrow]');};assert.match(await (await atlDetail()).innerText(),/Weitere Einschätzungen[\s\S]*Responsibility: mit Unterstützung/,'ATL remains with its original science Evaluation, not the unrelated Maths source');
  // English
  await elternSeite(page,'home');await page.locator('[data-psubj="maths"]').click();
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  await page.locator('[data-parent-quest="round"] > summary').click();
  assert.match(await page.locator('[data-parent-quest="round"]').innerText(), /School evaluation\s+Oct 27, 2026[\s\S]*Meeting expectations \(M\)/);
  await page.locator('#parent-quest-round [data-part=school] > summary').click();
  await page.locator('#parent-quest-round a[href^="#eltern/evaluation/M-N3"]').click();assert.match(await (await atlDetail()).innerText(),/Further assessments[\s\S]*Responsibility: emerging with support/);
  // Check the teacher's next steps in the actual focus controls (F-019).
  await focusOeffnen(page);
  assert.equal(await page.locator('[data-focus-quest="wordprob"]').isChecked(),true);
  assert.equal(await page.locator('[data-focus-quest="detective"]').isChecked(),false);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('the school rating is the starting point for the task mix while there is too little own practice', async () => {
  const { ctx, page } = await oeffnen();
  await login(page, 'student', 'kathie', 'Tiger-Lamp-River-4271');
  await page.waitForSelector('#home:not([hidden])');
  // rounding: school "secure" (M) -> 2 to 3 challenge tasks; number combinations: "consolidating" (C) -> at most 1
  for (let r = 0; r < 3; r++) {
    const s = await quest(page, 'Rounding Road');
    const l3 = s.round.filter((q) => q.level === 3).length;
    assert.ok(l3 >= 2 && l3 <= 3, 'rounding challenge tasks: ' + l3);
    await page.locator('#quitBtn').click(); await page.waitForSelector('#home:not([hidden]), #subject:not([hidden])');
    if (await page.locator('#subjectBack').isVisible()) await page.locator('#subjectBack').click();
    const c = await quest(page, 'Number Combinations');
    assert.ok(c.round.filter((q) => q.level === 3).length <= 1, 'combos: at most one challenge');
    await page.locator('#quitBtn').click(); await page.waitForSelector('#home:not([hidden]), #subject:not([hidden])');
    if (await page.locator('#subjectBack').isVisible()) await page.locator('#subjectBack').click();
  }
  await ctx.close();
});

test('another child has no school ratings: overview says so, no starting point', async () => {
  const { ctx, page, fehler } = await oeffnen();
  await login(page, 'student', 'lia', 'Owl-Cake-Moon-1357');
  await page.locator('#adultBtn').click(); await login(page, 'adult', 'papa', 'langes-passwort');
  await page.waitForSelector('#pMenu');
  await toggleEvaluations(page);
  assert.match(await page.locator('#pEvaluations').innerText(), /Hier erscheinen die übernommenen Evaluations Ihres Kindes\./);
  if(await page.locator('#pEvaluations').count())await toggleEvaluations(page);await page.locator('[data-psubj="maths"]').click();
  assert.equal(await page.locator('.pquest', { hasText: '🏫 Schule' }).count(), 0);
  assert.deepEqual(fehler, []);
  await ctx.close();
});
