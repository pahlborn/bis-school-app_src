import {detailsOeffnen,toggleEvaluations,elternMenueAktion,browserStarten} from './app-hilfen.mjs';
// Paket C1 (Konzept Elternbereich 5.3, 5.4, 5.9): Schule in der Fachansicht. Erfundene Schuldaten, keine echten.
//  T13: „Aus der Schule“ zeigt nur die Standards des Fachs, jeder Standard steht in genau einem Fach;
//       Lehrkraft ohne Umfang „Schuldaten“ sieht weder Block noch Schul-Punkt noch Verlauf; Fokus-Etikett passt zu den nächsten Schritten.
//  Außerdem: 🏫-Punkt an den Kacheln mit der schwächsten Einstufung; Kapitel „Evaluations“ (bis 05.11. „Bewertungen der Schule – Verlauf“) nur mit Aufgaben.
// Echte Klicks.
//   node --test tests/elternbereich-c1.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';

import { konto, kontenServer, oeffnen, anmelden, passwortSetzen } from './konten-hilfen.mjs';

const C = { mia: 'ABCD-EFGH', papa: 'PAPA-2345', frau: 'TEAC-HER2' };
const tag = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);
const txt = (de, en) => ({ de, en });
// invented school data: rounding secure (before consolidating), word problems needs support, forces consolidating,
// measuring (M-M1, practised only in science) secure; one waiting assignment; learning skills
const SCHULE = { version: 1, kinder: { mia: { asOf: tag(-2), tasks: [
  { day: tag(-40), area: 'math', title: 'Rounding check A', std: { 'M-N3': 'C' }, quests: ['round'], focusNext: [], good: txt('Rundet sicher auf Zehner.', 'Rounds to tens.'), next: txt('', '') },
  { day: tag(-10), area: 'math', title: 'Rounding check B', std: { 'M-N3': 'M', 'M-N4': 'RS' }, quests: ['round', 'wordprob'], focusNext: ['wordprob'], good: txt('Runden gelingt.', 'Rounding works.'), next: txt("Sachaufgaben in zwei Schritten üben.\nHinweis: <b>Original & Text</b>.", "Practise two-step word problems.\nNote: <b>Original & text</b>.") },
  { day: tag(-8), area: 'science', title: 'Forces lab', std: { 'S-F1': 'C', 'M-M1': 'M' }, quests: ['forces', 'units'], focusNext: ['forces'], good: txt('Misst genau.', 'Measures carefully.'), next: txt('Begründen, warum etwas rutscht.', 'Explain why things slide.') },
  { day: tag(-6), area: 'learner', title: 'Learner check', std: {}, atl: { 'Thinker': 'Obs.' }, atlHeading:'Teacher <b>learning & reflection</b>', quests: [], focusNext: [], good: txt('Fragt nach.', 'Asks questions.'), next: txt('', '') },
  { day: tag(-1), area: 'english', title: 'Persuasive letter', std: {}, quests: ['opinion'], focusNext: [], pending: true, good: txt('', ''), next: txt('', '') }
] } } };

let browser, server;
before(async () => {
  server = await kontenServer({ users: [await konto('mia', 'student', C.mia), await konto('papa', 'parent', C.papa, { kinder: ['mia'] }), await konto('frau', 'teacher', C.frau)] }, { schule: SCHULE, anpassen: app => app.replace(/\}\)\(\);\s*<\/script>/, 'window.__cgSource=()=>JSON.parse(JSON.stringify(schoolData()));})();</script>') });
  browser = await browserStarten();
});
after(async () => { await browser?.close(); server?.close(); });

const ID = (n) => server.konten.users.find((u) => u.user === n).id;
async function kindDann(page, wer) {
  await anmelden(page, 'student', 'mia', C.mia); await passwortSetzen(page, 'Tiger-Lamp-River-4271');
  await page.waitForSelector('#home:not([hidden])');
  await page.locator('#adultBtn').click();
  await anmelden(page, 'adult', wer, C[wer]); await passwortSetzen(page, 'Moon-Glass-Paper-8812');
  await page.waitForSelector('#pMenu');
}
const fach = async (page, key) => { if (await page.$('#pBack')) await page.locator('#pBack').click(); await page.locator(`[data-psubj="${key}"]:visible`).click(); await page.waitForSelector('#pBack'); };
const standardZeilen = (page) => page.$$eval('#pSchool table tbody tr td:first-child', (td) => td.map((x) => x.textContent.trim()));

test('T13 "From school" per subject: only its standards, each standard in exactly one subject; next steps and focus tag; learning skills; tile dot; history', async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server);
  await kindDann(page, 'papa');
  // Full school aggregate remains in the existing overview details; compact top buttons retain quest markers.
  await detailsOeffnen(page,'#pWhere > .poverview-details');
  const punkt = async (key) => page.locator(`a.psubject-retained[data-pmore="${key}"] .pschooldot .pdots i`).evaluate(e=>[...e.classList].sort()).catch(() => null);
  assert.deepEqual(await punkt('maths'), ['rs','bq-quest-mark','bq-quest-mark--rs'].sort(), 'maths: word problems need support');
  assert.deepEqual(await punkt('science'), ['c','bq-quest-mark','bq-quest-mark--c'].sort(), 'science: forces consolidating');
  assert.equal(await page.locator('a.psubject-retained[data-pmore="deutsch"] .pschooldot').count(), 0, 'no school rating for German');
  await page.locator('#pWhere > .poverview-details > summary').click();assert.equal(await page.locator('#pWhere > .poverview-details').evaluate(e=>e.open),false,'restore the actual compact overview before testing its navigation');
  // every rated standard in exactly one subject
  const alle = [];
  for (const key of ['maths', 'science', 'english', 'deutsch', 'reading', 'learner', 'events']) {
    await fach(page, key);
    alle.push(...(await standardZeilen(page)).map((s) => key + ': ' + s));
  }
  const namen = alle.map((s) => s.split(': ').slice(1).join(': '));
  assert.equal(new Set(namen).size, namen.length, 'no standard twice: ' + alle.join(' | '));
  assert.equal(namen.length, 4, 'all four rated standards shown: ' + alle.join(' | '));
  assert.ok(alle.some((s) => s.startsWith('science: ') && /Messen|Einheiten|measur/i.test(s)), 'measuring (practised only in science) is shown in science: ' + alle.join(' | '));
  // maths: rounding with its earlier rating, next steps with the focus that follows from them
  await fach(page, 'maths');
  const b = await page.locator('#pSchool').innerText();
  assert.match(b, /Meeting expectations \(M\)[\s\S]*vorher: Consolidating \(C\)/);
  assert.match(b, /Sachaufgaben in zwei Schritten üben\.[\s\S]*Daraus im automatischen Fokus: Word Problems/);
  assert.ok(!b.includes('Begründen, warum etwas rutscht'), 'science next step not in maths');
  await page.locator('.pquest').evaluateAll(ds=>ds.forEach(d=>d.open=true));
  assert.match(await page.locator('[data-parent-quest="wordprob"]').innerText(), /Areas of Development \(Lehrkraft\)/);
  assert.equal(String(await page.locator('[data-parent-quest=\"wordprob\"] .ptag.focus').count()>0), 'true', 'focus tag matches the automatic focus');
  assert.match(await page.locator('[data-parent-quest="round"]').innerText(), /Evaluation \d\d\.\d\d\.\d{4}[\s\S]*Meeting expectations \(M\)/);assert.equal(await page.locator('[data-parent-quest="round"] .passessment > .bq-detail-content > .bq-row > .bq-rating-outline').innerText(),'Meeting expectations (M)');
  // learner: learning skills
  await fach(page, 'learner');
  assert.match(await page.locator('#pSchool').innerText(), /Teacher <b>learning & reflection<\/b>[\s\S]*Thinker: Obs\./);
  assert.deepEqual(await page.locator('#pSchool h4.psub').allTextContents(), ['Teacher <b>learning & reflection</b>']);
  assert.equal(await page.locator('#pSchool h4 b, #pSchool h4 script').count(), 0, 'source heading is escaped');
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  assert.deepEqual(await page.locator('#pSchool h4.psub').allTextContents(), ['Teacher <b>learning & reflection</b>'], 'source heading stays verbatim in English');
  await elternMenueAktion(page,'.phdr [data-plang="de"]');
  // history: only the assignments, the waiting one included; no standards table
  await page.locator('#pBack').click();
  await toggleEvaluations(page);
  const h = await page.locator('#pEvaluations').innerText();
  for (const w of ['Evaluations', 'Rounding check B', 'Forces lab', 'Awaiting evaluation', 'Persuasive letter']) assert.ok(h.includes(w), w);
  // since 05.11. one table of the assignments (and rubrics in the details), still no standards table
  assert.equal(await page.locator('#pEvaluations table:not(.pstab):not(.psrub)').count(), 0, 'no standards table in the history');
  assert.ok(!h.includes('Standards – zuletzt'));
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('T13 teacher: with "learning" only no school data anywhere; with "school data" block, dot and history', async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server);
  await anmelden(page, 'student', 'mia', C.mia); await passwortSetzen(page, 'Tiger-Lamp-River-4271');
  await page.waitForSelector('#home:not([hidden])');
  const freigabe = (scope) => page.evaluate(([id, g]) => localStorage.setItem('bq2_' + id + '__grants', JSON.stringify([g])), [ID('mia'), { id: 'g1', grantee: ID('frau'), scope, from: tag(0), until: tag(10), by: ID('papa') }]);
  await freigabe(['learning']);
  await page.locator('#adultBtn').click();
  await anmelden(page, 'adult', 'frau', C.frau); await passwortSetzen(page, 'Moon-Glass-Paper-8812');
  await page.waitForSelector('#pMenu');
  assert.equal(await page.locator('.pschooldot, details.psec[data-psec="school"]').count(), 0, 'learning only: no dot, no history');
  await fach(page, 'maths');
  assert.equal(await page.locator('#pSchool, .pqschool').count(), 0, 'learning only: no block, no school chip');
  await elternMenueAktion(page,'#parentClose'); await page.waitForSelector('#home:not([hidden])');
  await freigabe(['learning', 'school']);
  await page.locator('#adultBtn').click();
  await anmelden(page, 'adult', 'frau', 'Moon-Glass-Paper-8812');
  await page.waitForSelector('#pMenu');
  assert.ok(await page.locator('.pschooldot').count(), 'school data: dot');
  await toggleEvaluations(page);assert.equal(await page.locator('#pEvaluations .pstab').count(),1,'school grant: actual evaluations route contains history');await toggleEvaluations(page);
  await fach(page, 'maths');
  assert.equal(await page.locator('#pSchool').count(), 1, 'school data: block');
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('C/G original school terms in both parent languages preserve source data', async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server);
  await kindDann(page, 'papa');
  const snapshot = () => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => /__(?:school|events)$/.test(k)).map(k => [k, localStorage.getItem(k)])));
  const before = await snapshot();
  const source = await page.evaluate(() => window.__cgSource());
  assert.equal(source.tasks.length, 5, 'all source evaluations are present');
  for (const lang of ['de', 'en']) {
    await elternMenueAktion(page,`.phdr [data-plang="${lang}"]`);
    await fach(page, 'maths');
    const school = await page.locator('#pSchool').innerText();
    await page.locator('.pquest').evaluateAll(ds=>ds.forEach(d=>d.open=true));
    assert.deepEqual(await page.locator('.pquest .pq2 > b').allTextContents(), Array(await page.locator('.pquest').count()).fill(lang==='de'?'Übungsstand in Big Quest':'Practice status in Big Quest'), 'practice source names Big Quest in either language');
    assert.deepEqual(await page.locator('.pquest .pq2 > b').evaluateAll(xs=>xs.map(e=>getComputedStyle(e).textTransform)),Array(await page.locator('.pquest').count()).fill('uppercase'),'canonical mini-title renders uppercase without changing source words');
    assert.doesNotMatch(school, /\b(?:die App|the app)\b/i, 'visible explanatory text names Big Quest');
    for (const term of ['Meeting expectations (M)', 'Consolidating (C)', 'Requires support (RS)', 'Areas of Development', 'Learning goals', 'Evaluation']) assert.ok(school.includes(term), `${lang}: ${term}`);
    assert.ok(school.includes(SCHULE.kinder.mia.tasks[1].next[lang]), `${lang}: teacher text stays verbatim`);
    const nextRow = page.locator('#pSchool .psteps li').filter({ hasText: source.tasks[1].title });
    const nextText = nextRow.locator('.pssource-text');
    assert.equal(await nextText.isVisible(), true, `${lang}: the original next text is visible in the subject`);
    assert.equal(await nextText.innerText(), source.tasks[1].next[lang], `${lang}: visible next text keeps every character and line break`);
    assert.equal(await nextText.evaluate(element => getComputedStyle(element).whiteSpace), 'pre-wrap');
    assert.equal(await nextText.locator('b, script').count(), 0, `${lang}: teacher markup stays literal text`);
    assert.doesNotMatch(school, /Lücke|\b[Gg]aps?\b/);
    await page.locator('#pBack').click();
    await toggleEvaluations(page);
    assert.match(await page.locator('#pEvaluations').innerText(), /Evaluations[\s\S]*Awaiting evaluation/);
    await page.locator('[data-psdet]').first().click();
    assert.match(await page.locator('.psdet').first().innerText(), /Strengths[\s\S]*Areas of Development/);
    assert.deepEqual(await page.evaluate(() => window.__cgSource()), source, `${lang}: original source records unchanged`);
    assert.deepEqual(await snapshot(), before, `${lang}: school data and revisions unchanged`);
    await toggleEvaluations(page);
  }
  assert.deepEqual(fehler, []);
  await ctx.close();
});
