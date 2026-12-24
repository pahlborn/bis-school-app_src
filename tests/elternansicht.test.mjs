import {practiceManual,returnFromPracticeManual} from './bq-417-aufgabenhilfe.mjs';
import {focusOeffnen,focusModus,focusQuest,elternMenueAktion,appServer,browserStarten,appOeffnen,elternOeffnen} from './app-hilfen.mjs';
// Grown-ups view v2 (Peter, 31.10.): same structure as the child's page plus a careful summary in words.
//   node --test tests/elternansicht.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';


let browser, server;
before(async () => { server = await appServer(); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });

const tag = (back) => { const d = new Date(); d.setDate(d.getDate() - back); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
/** first tries for a quest: [daysAgo, ok] pairs → attempts log + evidence for the internal stand */
function serie(skill, paare) {
  return { attempts: paare.map(([b, ok]) => ({ day: tag(b), skill, level: 2, attempt: 1, ok, help: false })), ev: paare.map(([b, ok]) => [tag(b), 2, ok ? 1 : 0]) };
}
async function mitDaten(page, serien) {
  const attempts = [], ev = {};
  for (const [k, s] of Object.entries(serien)) { attempts.push(...s.attempts); ev[k] = s.ev; }
  await page.evaluate(([a, e]) => { localStorage.setItem('bq2_attempts', JSON.stringify(a)); localStorage.setItem('bq2_ev', JSON.stringify(e)); }, [attempts, ev]);
}
const SERIEN = {
  // 25 first tries, all right → secure with a broader descriptive evidence sample
  round: serie('round', Array.from({ length: 25 }, (_, i) => [[16, 13, 10, 7, 4, 1][i % 6], true])),
  // 10 first tries, mostly wrong → needs support with initial evidence
  units: serie('units', Array.from({ length: 10 }, (_, i) => [[5, 3, 1][i % 3], i % 5 === 0])),
  // only 4 tries → not yet possible to judge
  graphs: serie('graphs', [[2, true], [2, false], [1, true], [1, true]]),
  // 7 correct L2 tries: common secure status, still a small descriptive evidence sample
  sentences: serie('sentences', Array.from({ length: 7 }, (_, i) => [[3, 2][i % 2], true])),
  // practised long ago → older evidence
  combos: serie('combos', Array.from({ length: 9 }, (_, i) => [[40, 35, 30][i % 3], true]))
};

test('overview: same subjects as the child, summary in words, colours explained, fits a phone', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const kinderFaecher = await page.$$eval('#subjects button.subject .name', (n) => n.map((x) => x.textContent));
  await mitDaten(page, SERIEN);
  await elternOeffnen(page);
  assert.deepEqual(await page.$$eval('#aboutBody [data-psubj]', (n) => n.map((x) => (x.querySelector('strong')?.textContent||x.textContent).trim())), kinderFaecher);
  assert.equal(await page.locator('#pSummary').count(),0,'approved duplicate removed');
  assert.match(await page.locator('#pGlance').innerText(),/⭐\s+Zuletzt geübte Themen mit sicherem Übungsstand\s+Rounding Road[^]*Capital Letters & Full Stops/);
  await page.locator('[data-psubj="science"]').click();await page.locator('[data-parent-quest="units"] > summary').click();assert.match(await page.locator('[data-parent-quest="units"]').innerText(),/Requires support \(RS\)|Consolidating \(C\)/);assert.ok((await page.locator('[data-parent-quest="units"]').textContent()).includes('Wie viel wiegen beide zusammen in Kilogramm?'));await page.locator('#pBack').click();
  await page.locator('[data-psubj="maths"]').click();assert.ok(await page.locator('[data-parent-quest="combos"] .pbasis').textContent());assert.equal(await page.locator('[data-parent-quest="graphs"] .qh-history').count(),0,'Bar Graphs belongs to Science, not Maths');assert.match(await page.locator('[data-parent-quest="combos"] .pbasis').textContent(),/Details zum letzten Übungsstand/);await page.locator('#pBack').click();
  assert.doesNotMatch(await page.textContent('#aboutBody'), /So lesen Sie diese Seite/, 'no self-explanation (B4)');
  assert.deepEqual(await page.$$eval('#aboutBody .bq-legend-items > .bq-legend-item > span', (l) => l.map((x) => x.textContent.trim())),
    ['Requires support (RS)', 'Consolidating (C)', 'Meeting expectations (M)', 'Extending (E)',
     'Umrandet · Einstufung der Schule', 'Farbig ausgefüllt · Übungsstand in Big Quest', 'Grau · Noch keine Einstufung'], 'levels and all three sources are explained');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no horizontal overflow');
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('subject page: status with school term, how sure, basis, trend, recency, tip; careful with little data', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url);
  await mitDaten(page, SERIEN);
  await elternOeffnen(page);
  await page.locator('[data-psubj="science"]').click();
  const units = await page.locator('.pquest', { hasText: 'Units & Measuring' }).textContent();
  assert.match(units, /Requires support \(RS\)/); assert.doesNotMatch(units,/erste Belege/);
  assert.match(units, /2 von 10 beim ersten Versuch richtig/);   // E1: level 2
  assert.equal(await page.locator('.pquest', { hasText: 'Units & Measuring' }).locator('details.pbasis').evaluate(d=>d.open),false);assert.equal(await page.locator('.pquest',{hasText:'Units & Measuring'}).locator('.pcounts').isVisible(),false,'H01 outer Quest hides statistics');await page.locator('.pquest', {hasText:'Units & Measuring'}).locator(':scope > summary').click();
  await page.locator('[data-parent-quest="units"] .pbasis > summary').click();
  const stats=page.locator('.pquest',{hasText:'Units & Measuring'}).locator('details.pbasis .pcounts');assert.equal(await stats.locator('[data-practice-count="answered"] td').textContent(),'10 an 3 Tagen');assert.equal(await stats.locator('[data-practice-count="firstRight"] td').innerText(),'2');
  assert.doesNotMatch(units, /noch keine verlässliche Tendenz/);
  assert.doesNotMatch(units,/Belegumfang|Breitere Belege/);
  assert.match(units, /So können Sie/);
  const graphs = await page.locator('.pquest', { hasText: 'Bar Graphs' }).textContent();
  assert.match(graphs, /Noch nicht einschätzbar/);
  assert.ok(!/Requires|Consolidating|Meeting|Extending/.test(graphs), 'no level word with too little evidence');
  await page.locator('#pBack').click();
  await page.locator('[data-psubj="maths"]').click();
  const round = await page.locator('.pquest', { hasText: 'Rounding Road' }).textContent();
  assert.match(round, /Meeting expectations \(M\)/); assert.match(round,/25 an 6 Tagen/);assert.doesNotMatch(round,/breitere Belege/);
  assert.doesNotMatch(round,/Breitere Belege ab etwa 20/,'already a broader sample: no early-sample note');
  await page.locator('#pBack').click();
  await page.locator('[data-psubj="english"]').click();
  const sent = await page.locator('.pquest', { hasText: 'Capital Letters' }).textContent();
  assert.match(sent,/Meeting expectations \(M\)/,'seven correct L2 answers meet the common stand without a day veto');
  assert.match(sent,/7 an /,'the sample is still described separately');assert.doesNotMatch(sent,/wenig Belege/);
  await page.locator('#pBack').click();
  await page.locator('[data-psubj="maths"]').click();
  const combos = await page.locator('.pquest', { hasText: 'Number Combinations' }).textContent();
  assert.match(combos, /Letzter Übungsstand[\s\S]*Mehr als 21 Tage Übungspause/);
  await ctx.close();
});

test('focus: "Automatic" (class topics + where support helps) or "Manual", each explained; a switch starts manual mode', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url);
  // detective is not a class topic, but needs support → in focus automatically
  await mitDaten(page, { ...SERIEN, detective: serie('detective', Array.from({ length: 10 }, (_, i) => [[5, 3, 1][i % 3], i % 5 === 0])) });
  await elternOeffnen(page);
  await focusOeffnen(page);
  assert.equal(await page.locator('[data-focus-quest=\"detective\"]').evaluate(c=>String(c.checked)), 'true', 'needs support → automatic focus');
  assert.equal(await page.locator('[data-focus-quest=\"units\"]').evaluate(c=>String(c.checked)), 'true', 'own RS status → automatic focus without an evaluation');
  assert.equal(await page.getAttribute('[data-fmode="auto"]', 'aria-pressed'), 'true', 'automatic by default');
  assert.match(await page.textContent('.pfmode'), /Automatisch: Big Quest wählt\. Manuell: Sie wählen\./);   // E1: one sentence, the rest in ⓘ
  const chapter=await practiceManual(page,'de');
  assert.match(await chapter.innerText(),/„Automatisch“ passt Big Quest den Fokus.*Bei „Manuell“ wählen Sie den Fokus für alle Fächer selbst/);
  await returnFromPracticeManual(page);
  // a switch in automatic mode starts manual mode from the current choice
  await focusOeffnen(page);await focusQuest(page,'units');
  assert.equal(await page.getAttribute('[data-fmode="manual"]', 'aria-pressed'), 'true');
  assert.equal(await page.getAttribute('[data-fmode="manual"]', 'aria-pressed'), 'true', 'manual is marked');
  assert.equal(await page.locator('[data-focus-quest=\"units\"]').evaluate(c=>String(c.checked)), 'false');
  assert.equal(await page.locator('[data-focus-quest=\"detective\"]').evaluate(c=>String(c.checked)), 'true', 'the rest of the choice stays');
  await focusQuest(page,'numbers');
  assert.equal(await page.locator('[data-focus-quest=\"numbers\"]').evaluate(c=>String(c.checked)), 'true');
  // back to automatic
  await focusModus(page,'auto');
  assert.equal(await page.locator('[data-focus-quest=\"units\"]').evaluate(c=>String(c.checked)), 'true');
  assert.equal(await page.locator('[data-focus-quest=\"numbers\"]').evaluate(c=>String(c.checked)), 'false');
  // manual without changing anything keeps the current choice
  await focusModus(page,'manual');
  assert.equal(await page.locator('[data-focus-quest=\"detective\"]').evaluate(c=>String(c.checked)), 'true');
  // inside a subject no other chapters (Peter 01.11.)
  assert.equal(await page.locator('#aboutBody .psecs').count(), 0);
  await elternMenueAktion(page,'#pPracticeBack');
  assert.equal(await page.locator('#aboutBody .psecs').count(), 1);
  await ctx.close();
});

test('DE/EN switch changes the whole grown-ups view and is remembered', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url);
  await mitDaten(page, SERIEN);
  await elternOeffnen(page);
  await elternMenueAktion(page,'[data-plang="en"]');
  const s = await page.textContent('#aboutBody');
  assert.match(s, /Grown-ups area/); assert.match(s, /Requires support \(RS\)/); assert.match(s, /Most recently practiced topics rated secureRounding Road › · Rounding to the nearest ten or hundred/); assert.equal(await page.locator('#pSummary').count(),0);assert.match(s,/Solid color · Big Quest practice level/);
  await page.locator('[data-psubj="science"]').click();
  const topic=page.locator('#parent-quest-units');
  await topic.locator(':scope > summary').click();
  assert.match(await topic.innerText(),/LEARNING JOURNEY.*Current practice level.*Based on practice in Big Quest.*Requires support \(RS\).*Practice details/s);
  await page.reload();await page.waitForSelector('#parentForm');await page.fill('#parentPin','4826');await page.locator('#parentForm button[type="submit"]').click();await page.waitForSelector('#pMenu');
  assert.match(await page.textContent('#aboutBody'), /Grown-ups area/);
  await ctx.close();
});

test('without any practice the summary says so and every quest is "not yet possible to judge"', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url);
  await elternOeffnen(page);
  assert.equal(await page.locator('#pSummary').count(),0);await page.locator('[data-psubj="maths"]').click();const cards=page.locator('[data-parent-quest]');assert.ok(await cards.count()>0);for(const card of await cards.all()){await card.locator(':scope > summary').click();assert.match(await card.locator('.qh-history').innerText(),/Für dieses Thema liegen noch keine Übungsergebnisse vor/);}
  await ctx.close();
});
