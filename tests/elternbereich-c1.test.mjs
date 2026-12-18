import {focusOeffnen,detailsOeffnen,toggleEvaluations,elternMenueAktion,browserStarten,elternSeite} from './app-hilfen.mjs';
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

async function sourceDetails(page){
 await elternSeite(page,'school');for(const action of await page.locator('[data-psdet]').all())if(await action.getAttribute('aria-expanded')==='false')await action.click();return page.locator('#pEvaluations');
}

test('T13 school facts retain exact Evaluation destinations after removing subject/overview duplicates',async()=>{
 const {ctx,page,fehler}=await oeffnen(browser,server);await kindDann(page,'papa');
 assert.equal(await page.locator('.poverview-details,#pSchool').count(),0);
 for(const [subject,quest,grade]of[['maths','Word Problems','rs'],['science','Forces & Friction','c']]){const dot=page.locator('[data-psubj="'+subject+'"] .pdots i[title="'+quest+'"]');assert.ok(await dot.evaluate((e,grade)=>e.classList.contains(grade)&&e.classList.contains('school-base'),grade),'actual per-Quest school starting point');}
 await fach(page,'maths');await detailsOeffnen(page,'#parent-quest-round');const round=page.locator('#parent-quest-round');assert.match(await round.innerText(),/Evaluation[\s\S]*Meeting expectations \(M\)/);assert.equal(await round.locator('[data-milestone=school] .bq-rating-outline').innerText(),'Meeting expectations (M)');assert.equal(await page.locator('#parent-quest-wordprob .ptag.focus').count(),0);
 await detailsOeffnen(page,'#parent-quest-round [data-part=school]');await round.locator('[data-pevaluation]').click();await page.locator('[data-psdetrow]:not([hidden])').waitFor();assert.match(await page.locator('[data-psdetrow]:not([hidden])').innerText(),/Sachaufgaben in zwei Schritten üben\.[\s\S]*Daraus im automatischen Fokus: Word Problems/);
 const source=await sourceDetails(page),text=await source.innerText();for(const word of['Rounding check A','Rounding check B','Forces lab','Persuasive letter','Awaiting evaluation','Consolidating (C)','Meeting expectations (M)','Requires support (RS)'])assert.ok(text.includes(word),word+' retained at source');
 const heading=source.locator('.bq-detail-box > h3.bq-mini-title').filter({hasText:'Teacher <b>learning & reflection</b>'});assert.equal(await heading.count(),1);assert.equal(await heading.locator('b,script').count(),0,'source heading stays escaped');assert.match(await heading.locator('..').innerText(),/Thinker: beobachtet/);
 await elternMenueAktion(page,'.phdr [data-plang="en"]');assert.equal(await heading.textContent(),'Teacher <b>learning & reflection</b>','quoted heading text node unchanged in English');assert.equal(await heading.isVisible(),true);assert.deepEqual(await heading.evaluate(e=>({size:getComputedStyle(e).fontSize,transform:getComputedStyle(e).textTransform})),{size:'16px',transform:'uppercase'});
 await focusOeffnen(page);
 assert.equal(await page.locator('[data-focus-quest="wordprob"]').isChecked(),true);
 assert.deepEqual(fehler,[]);await ctx.close();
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
  assert.ok(await page.locator('.psubject .pdots i.school-base').count(),'school data: actual per-Quest source markers');
  await toggleEvaluations(page);assert.equal(await page.locator('#pEvaluations .pstab').count(),1,'school grant: actual evaluations route contains history');await toggleEvaluations(page);
  await fach(page, 'maths');
  assert.equal(await page.locator('#pSchool').count(),0,'approved duplicate removed even with school access');await detailsOeffnen(page,'#parent-quest-round');await detailsOeffnen(page,'#parent-quest-round [data-part=school]');await page.locator('#parent-quest-round [data-pevaluation]').click();assert.ok(await page.locator('[data-psdetrow]:not([hidden])').isVisible(),'authorized source details remain reachable');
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
    const school = await page.locator('.pquests').textContent();
    await page.locator('.pquest').evaluateAll(ds=>ds.forEach(d=>d.open=true));
    assert.deepEqual(await page.locator('.pquest .qh-kicker').allTextContents(), Array(await page.locator('.pquest').count()).fill(lang==='de'?'Lernverlauf':'Learning journey'), 'one localized journey heading per Quest');
    assert.deepEqual(await page.locator('.pquest .qh-kicker').evaluateAll(xs=>xs.map(e=>getComputedStyle(e).textTransform)),Array(await page.locator('.pquest').count()).fill('uppercase'),'canonical mini-title renders uppercase without changing source words');
    assert.doesNotMatch(school, /\b(?:die App|the app)\b/i, 'visible explanatory text names Big Quest');
    const allSource=await sourceDetails(page),full=await allSource.innerText();for(const term of ['Meeting expectations (M)','Consolidating (C)','Requires support (RS)','Areas of Development','Learning goal','Evaluation'])assert.ok(full.includes(term),`${lang}: ${term}`);
    assert.ok(full.includes(SCHULE.kinder.mia.tasks[1].next[lang]), `${lang}: teacher text stays verbatim`);
    const nextRow=page.locator('[data-psrow]').filter({has:page.locator('h2',{hasText:source.tasks[1].title})});const nextText=nextRow.locator('.bq-detail-box').filter({has:page.locator('h3.bq-mini-title',{hasText:'Areas of Development'})}).locator('.pssource-text');
    assert.equal(await nextText.isVisible(), true, `${lang}: the original next text is visible in the subject`);
    assert.equal(await nextText.innerText(), source.tasks[1].next[lang], `${lang}: visible next text keeps every character and line break`);
    assert.equal(await nextText.evaluate(element => getComputedStyle(element).whiteSpace), 'pre-wrap');
    assert.equal(await nextText.locator('b, script').count(), 0, `${lang}: teacher markup stays literal text`);
    assert.doesNotMatch(school, /Lücke|\b[Gg]aps?\b/);
    await sourceDetails(page);
    assert.match(await page.locator('#pEvaluations').innerText(), /Evaluations[\s\S]*Awaiting evaluation/);
    assert.equal(await page.locator('[data-psdet]').first().getAttribute('aria-expanded'),'true');
    const visibleDetail=page.locator('.psdet').first();assert.equal(await visibleDetail.isVisible(),true);
    const sourceHeadings=visibleDetail.locator('.bq-detail-box > h3.bq-mini-title').filter({hasText:/^(Strengths|Areas of Development)$/});assert.deepEqual(await sourceHeadings.allTextContents(),['Strengths','Areas of Development'],'source section text nodes remain exact and ordered');for(const heading of await sourceHeadings.all()){assert.equal(await heading.isVisible(),true);assert.deepEqual(await heading.evaluate(e=>({size:getComputedStyle(e).fontSize,transform:getComputedStyle(e).textTransform})),{size:'16px',transform:'uppercase'});}
    assert.deepEqual(await page.evaluate(() => window.__cgSource()), source, `${lang}: original source records unchanged`);
    assert.deepEqual(await snapshot(), before, `${lang}: school data and revisions unchanged`);
    await toggleEvaluations(page);
  }
  assert.deepEqual(fehler, []);
  await ctx.close();
});
