import {part2Guide} from './eltern-styleguide-teil2-hilfen.mjs';
import {START_PACKAGE,withFocusProbe} from './startpaket-fixture.mjs';
// Uebungsblaetter zum Ausdrucken, Eintragen durch das Kind (A9), Stand fuer Erwachsene (A10), Seite "About".
//   node --test tests/blaetter.test.mjs

import { test, before, after } from 'node:test';
import { appLesen } from '../werkzeug/module.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { WURZEL, QUELLEN } from '../werkzeug/bauen.mjs';
import {appServer,browserStarten,appOeffnen,klick,zurStart,elternOeffnen,elternSeite,aboutAbschnitt,zustand,sichtbar,frageBeantworten,elternMenueAktion} from './app-hilfen.mjs';

const quelltext = await appLesen('utf8');
const VERBOTEN = ['requires support', 'consolidating', 'meeting expectations', 'extending', 'level '];

let browser, server;
before(async () => { server = await appServer({anpassen:withFocusProbe}); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });

async function app() {
  const a = await appOeffnen(browser, server.url);
  await a.page.evaluate(() => { window.print = () => { window.__gedruckt = (window.__gedruckt || 0) + 1; }; });
  return a;
}
const lies = (page, k) => page.evaluate((key) => JSON.parse(localStorage.getItem('bq2_' + key) || 'null'), k);

test('Uebungsblatt: 6 Aufgaben aus den Fokus-Themen, Schreibaufgabe, Loesungsseite, Druck ausgeloest', async () => {
  const { ctx, page, fehler } = await app();
  // The Show-your-work contract needs actual Maths. The approved full starter set also has non-Maths topics.
  const selected=['numbers','sentences'];await page.evaluate(keys=>{localStorage.setItem('bq2_focusMode',JSON.stringify('manual'));localStorage.setItem('bq2_focusManual',JSON.stringify(keys));},selected);
  assert.equal(await lies(page,'focusMode'),'manual');assert.deepEqual(await lies(page,'focusManual'),selected);assert.deepEqual(await page.evaluate(()=>window.__sheetFocus()),{manual:true,topics:selected});
  await page.locator('#sheetBtn').click();
  await page.locator('#sheetPrint').click();
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate(() => window.__gedruckt), 1);
  const seiten = await page.$$eval('#printArea .sheet', (s) => s.length);
  assert.equal(seiten, 2, 'Aufgabenseite und Loesungsseite');
  const aufgaben = await page.$$eval('#printArea .sheet:first-child .task', (t) => t.length);
  assert.equal(aufgaben, 8, '6 Aufgaben + Schreibaufgabe + Haken/Glow-Grow');
  assert.equal(await page.$$eval('#printArea .answers-page li', (l) => l.length), 7);
  assert.ok(await page.$$eval('#printArea .work', (w) => w.length) >= 1, 'Kasten fuer den Rechenweg');
  const blaetter = await lies(page, 'sheets');
  assert.equal(blaetter.length, 1);
  assert.equal(blaetter[0].items.length, 6);
  assert.ok(blaetter[0].items.some(i=>i.q.world==='numbers'),'non-vacuous Math working-box fixture');assert.ok(blaetter[0].items.some(i=>i.q.world==='sentences'),'actual language task alongside Maths');assert.equal(await page.locator('#printArea .work').count(),blaetter[0].items.filter(i=>i.q.world==='numbers').length+1);assert.equal(await page.locator('#printArea .work').filter({hasText:'Check it another way'}).count(),1,'mandatory second-way positive');assert.ok(blaetter[0].items.every(i=>selected.includes(i.q.world)),'the real Manual focus is respected');
  assert.deepEqual(blaetter[0].items.map((i) => i.q.world).filter((w) => !START_PACKAGE.includes(w)), []);
  const text = (await page.evaluate(() => document.querySelector('#printArea').innerText)).toLowerCase();
  assert.deepEqual(VERBOTEN.filter((w) => text.includes(w)), []);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('beim Drucken erscheint nur das Blatt, hell', async () => {
  const { ctx, page } = await app();
  await klick(page, '#sheetBtn');
  await page.emulateMedia({ media: 'print', colorScheme: 'dark' });
  const anzeige = await page.evaluate(() => ({
    app: getComputedStyle(document.querySelector('#app')).display,
    blatt: getComputedStyle(document.querySelector('#printArea')).display,
    farbe: getComputedStyle(document.querySelector('#printArea')).color
  }));
  assert.equal(anzeige.app, 'none');
  assert.equal(anzeige.blatt, 'block');
  assert.equal(anzeige.farbe, 'rgb(0, 0, 0)');
  await page.emulateMedia({ media: 'screen' });
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('#printArea')).display), 'none');
  await ctx.close();
});

const gesamtEv = async (page) => Object.values((await lies(page, 'ev')) || {}).reduce((s, l) => s + l.length, 0);

/* A9 (02.11.): the child enters its sheet itself - with real clicks, like Practise Today */
async function falschGeben(page, q) {
  if (q.kind === 'mc') await klick(page, `#qAnswers .opt[data-i="${(q.answer + 1) % q.options.length}"]`);
  else if (q.kind === 'type') { for (const z of String(+q.answer + 1)) await klick(page, `#qAnswers .key[aria-label="${z}"]`); await klick(page, '#qAnswers .key.go'); }
  else { for (const k of [...q.correct].reverse()) await klick(page, `#qAnswers .ord[data-i="${k}"]`); await klick(page, '#checkOrder'); }
}
/** one task of the running sheet round; returns the result the app should write */
async function blattAufgabe(page, wie) {
  const z = await zustand(page), q = z.round[z.idx];
  let erwartet;
  if (wie === 'richtig') { await frageBeantworten(page, q); erwartet = 'ok'; }
  else if (wie === 'tipp') { await klick(page, '#helpBtn'); await frageBeantworten(page, q); erwartet = 'help'; }
  else if (wie === 'loesung') { await falschGeben(page, q); if (!(await sichtbar(page, '#nextBtn'))) await klick(page, '#answerBtn'); erwartet = 'no'; }
  else { await falschGeben(page, q); if (await sichtbar(page, '#nextBtn')) erwartet = 'no'; else { await frageBeantworten(page, q); erwartet = 'help'; } }   // second try
  assert.ok(await sichtbar(page, '#nextBtn'), 'task decided: ' + wie);
  await klick(page, '#nextBtn');
  return erwartet;
}
async function neuesBlatt(page) { await klick(page, '#sheetBtn'); await page.locator('#sheetClose').click(); await zurStart(page); }

test('A9: Kind traegt sein Blatt selbst ein – Ansicht wie Practise Today, Nummer vom Blatt, nur das Blatt-Ergebnis', async () => {
  const { ctx, page, fehler } = await app();
  assert.equal(await sichtbar(page, '#mySheets'), false, 'no open sheet: no "My sheets"');
  await neuesBlatt(page);
  const blatt = (await lies(page, 'sheets'))[0];
  assert.equal(blatt.no, 1, 'running number');
  assert.ok(await sichtbar(page, '#mySheets'), '"My sheets" under the sheet button');
  assert.match(await page.textContent('#mySheets'), /My sheets.*Sheet 1 · .*enter my answers/s);
  const vorher = { attempts: (await lies(page, 'attempts')) || [], total: (await lies(page, 'total')) || 0 };
  await page.locator('#mySheets [data-mysheet]').click();
  let z = await zustand(page);
  assert.ok(await sichtbar(page, '#play'));
  assert.equal(z.round.length, 6);
  assert.deepEqual(z.round.map((q) => q.prompt), blatt.items.map((i) => i.q.prompt), 'same tasks in the order of the paper');
  assert.match(await page.textContent('#qLabel'), /^Task 1 of 6 – on your sheet: number 1$/);
  if (z.round[0].kind === 'mc') assert.equal(await page.textContent('#qAnswers .opt[data-i="1"] .optletter'), 'B', 'the letter from the paper');
  // four tasks: right, with the tip, answer shown, wrong then a second try - then interrupted
  const erwartet = [];
  for (const wie of ['richtig', 'tipp', 'loesung', 'zweiter']) erwartet.push(await blattAufgabe(page, wie));
  await klick(page, '#quitBtn');
  let s = (await lies(page, 'sheets'))[0];
  assert.deepEqual(s.items.map((i) => i.res), [...erwartet, null, null]);
  const neu = ((await lies(page, 'attempts')) || []).slice(vorher.attempts.length);
  assert.deepEqual(neu.filter((a) => !a.sheet), [], 'no normal answers on top (would count twice)');
  assert.deepEqual(neu.map((a) => [a.ok, a.help]), erwartet.map((r) => [r !== 'no', r === 'help']), 'one line per task, like before');
  assert.equal(await gesamtEv(page), 4, 'one piece of evidence per task');
  const ev = await lies(page, 'ev');
  erwartet.forEach((r, i) => { const w = blatt.items[i].q.world; assert.ok(ev[w].some((e) => e[2] === (r === 'no' ? 0 : 1) && (r !== 'help' || e[1] === 1)), `task ${i + 1}: ${r}`); });
  assert.ok((await lies(page, 'due')).some((d) => d.q.prompt === blatt.items[2].q.prompt), 'not yet -> comes back later');
  assert.deepEqual(Object.keys((await lies(page, 'badges')) || {}), [], 'no badges on top while the sheet is not finished');
  assert.equal(((await lies(page, 'bridgeNext')) || []).length, 0, 'no bridge tasks');
  // later: go on with the rest
  assert.match(await page.textContent('#mySheets'), /4 of 6 done, go on/);
  await page.locator('#mySheets [data-mysheet]').click();
  z = await zustand(page);
  assert.equal(z.round.length, 2);
  assert.match(await page.textContent('#qLabel'), /^Task 1 of 2 – on your sheet: number 5$/);
  for (let i = 0; i < 2; i++) erwartet.push(await blattAufgabe(page, 'richtig'));
  assert.ok(await sichtbar(page, '#results'));
  assert.equal(await sichtbar(page, '#againBtn'), false, 'a sheet is entered once');
  s = (await lies(page, 'sheets'))[0];
  assert.deepEqual(s.items.map((i) => i.res), erwartet);
  assert.equal((await lies(page, 'badges')).principled, 1, 'Principled: the whole sheet');
  assert.ok((await lies(page, 'total')) > vorher.total, 'the stars count');
  await zurStart(page);
  assert.equal(await sichtbar(page, '#mySheets'), false, 'finished sheet leaves "My sheets"');
  const text = (await page.evaluate(() => document.body.innerText)).toLowerCase();
  assert.deepEqual(VERBOTEN.filter((w) => text.includes(w)), []);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('A10: Elternseite zeigt nur den Stand – keine Eingabeknoepfe; leeres Blatt verwerfen; Hinweis in der Uebersicht', async t => {
  const { ctx, page, fehler } = await app();
  // 045 · This local, account-free fixture has no profile name by default.
  await page.evaluate(()=>localStorage.setItem('bq2_name',JSON.stringify('Nora')));
  await neuesBlatt(page);
  await page.clock.setFixedTime(new Date(Date.now() + 60000));   // the sheet id contains the time
  await neuesBlatt(page);
  const [b1, b2] = await lies(page, 'sheets');
  assert.deepEqual([b1.no, b2.no], [1, 2], 'two sheets on the same day are told apart');
  // the child enters three tasks of sheet 1
  await page.locator(`#mySheets [data-mysheet="${b1.id}"]`).click();
  for (const wie of ['richtig', 'tipp', 'loesung']) await blattAufgabe(page, wie);
  await zurStart(page);
  await elternOeffnen(page);
  // calm note on the overview, says where the child enters; the button only shows the state
  assert.match(await page.textContent('.psheet-note'), /2 Übungsblätter sind noch offen.*Ihr Kind trägt die Antworten selbst ein: Startseite → „My sheets“/);
  const progress=page.locator('.psheet-note button[data-opensheet]');
  assert.equal(await progress.getAttribute('data-opensheet'),String(b2.id));
  await progress.click();
  assert.equal(new URL(page.url()).hash.split('?')[0],'#eltern/steuerung');
  const d2 = page.locator(`details.psheet[data-sheetid="${b2.id}"]`);
  assert.ok(await d2.evaluate((d) => d.open), 'sheet opened');
  assert.equal(await page.locator('#aboutBody button[data-res]').count(), 0, 'no entering by grown-ups');
  const child=await page.locator('.phdr .bq-parent-child').innerText();
  assert.equal(child,'Nora');
  assert.equal(await page.locator('[data-parent-sheet-intro]').innerText(),
    `Mit den Übungsblättern kann ${child} auf Papier üben. Für ein gemischtes Blatt wählt Big Quest Aufgaben aus denselben Themen wie bei „Practise Today“. ${child} kann die Antworten anschließend unter „My sheets“ eintragen. Die App berücksichtigt die Ergebnisse beim Übungsstand. Hier sehen Sie, wie ${child} die einzelnen Aufgaben gelöst hat.`);
  const sheets=page.locator('#pPracticeSheets');
  assert.equal(await sheets.locator('h2 button[data-help="sheets"]').isVisible(),true);
  assert.equal((await sheets.innerText()).split('My sheets').length-1,1);
  assert.doesNotMatch(await sheets.innerText(),/Ihr Kind trägt die Antworten selbst ein:/);
  assert.match(await d2.locator('summary').textContent(), /Blatt 2 · .*noch nicht angefangen/);
  const d1 = page.locator(`details.psheet[data-sheetid="${b1.id}"]`);
  const guide=await part2Guide(t,page.context().browser()),reference=guide.locator('[data-bq-page="4"] .bq-sheet-row').filter({hasText:'Blatt 2 ·'}).locator('.bq-sheet-status .bq-badge');
  const partial=async()=>{assert.match(await d1.locator('summary').textContent(),/Blatt 1 ·/);assert.equal(await d1.locator('progress').evaluate(e=>e.value),3);assert.equal(await d1.locator('progress').evaluate(e=>e.max),6);assert.equal(await d1.locator('.bq-sheet-progress > span').textContent(),'3 von 6');assert.equal(await d1.locator('.psheet-st').textContent(),await reference.textContent(),'actual original Guide status, separate original progress counts retained');};await partial();await d1.locator('.psheet-st').evaluate(e=>e.textContent='3 von 6 erledigt');await assert.rejects(partial(),assert.AssertionError,'old progress-only status fails the actual Guide caption');await d1.locator('.psheet-st').evaluate(e=>e.textContent='in Arbeit');await partial();assert.equal(await d2.locator('[data-discard]').textContent(),await guide.locator('[data-bq-page="4"] .bq-sheet-row').filter({hasText:'Blatt 3 ·'}).locator('button').textContent());
  await d1.locator('summary').click();
  assert.deepEqual(await d1.locator('.sres').allTextContents(), ['✓ Richtig', '🤝 Mit Hilfe', '↻ Noch nicht', '○ noch offen', '○ noch offen', '○ noch offen']);
  assert.equal(await d1.locator('[data-discard]').count(), 0, 'a sheet with entries stays');
  // discard the empty sheet 2 - only grown-ups, only here
  await d2.locator('[data-discard]').click();
  await page.locator('#discardSheetDlg [data-confirm-discard]').click();
  await d2.waitFor({state:'detached'});
  assert.deepEqual((await lies(page, 'sheets')).map((s) => s.id), [b1.id]);
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  const englishPartial=page.locator(`details.psheet[data-sheetid="${b1.id}"]`);assert.match(await englishPartial.locator('summary').textContent(),/Sheet 1 ·/);assert.equal(await englishPartial.locator('progress').evaluate(e=>e.value),3);assert.equal(await englishPartial.locator('progress').evaluate(e=>e.max),6);assert.equal(await englishPartial.locator('.bq-sheet-progress > span').textContent(),'3 of 6');assert.equal(await englishPartial.locator('.psheet-st').textContent(),'In progress');
  assert.equal(await sheets.locator('[data-parent-sheet-intro]').innerText(),
    `With practice sheets, ${child} can practice on paper. For a mixed sheet, Big Quest selects questions from the same topics as “Practise Today.” ${child} can then enter the answers under “My sheets.” The app counts the results toward the practice level. Here you can see how ${child} answered each question.`);
  assert.equal(await sheets.locator('h2 button[data-help="sheets"]').isVisible(),true);
  assert.equal((await sheets.innerText()).split('My sheets').length-1,1);
  assert.doesNotMatch(await sheets.innerText(),/Your child enters the answers: start page/);
  await page.locator('#pPracticeBack').click();
  assert.match(await page.locator('.psheet-note').innerText(),/Your child enters the answers: start page → “My sheets”/);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('nicht eingetragen nach 14 Tagen: zaehlt nicht, ruhiger Vermerk, kein Hinweis mehr', async () => {
  const { ctx, page } = await app();
  await klick(page, '#sheetBtn'); await page.locator('#sheetClose').click(); await zurStart(page);
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('bq2_sheets')); s[0].day = '2026-09-01'; localStorage.setItem('bq2_sheets', JSON.stringify(s)); });
  await page.reload(); await page.waitForSelector('#home h1');
  assert.equal(await sichtbar(page, '#mySheets'), false, 'an old, never entered sheet is not offered any more');
  await elternOeffnen(page);
  assert.equal(await page.locator('.psheet-note').count(), 0);
  await elternSeite(page, 'sheets');
  assert.match(await page.textContent('details.psheet > summary'), /zählt nicht, ist in Ordnung/);
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  assert.match(await page.textContent('details.psheet > summary'), /Sheet 1 · Sep 1, 2026.*doesn’t count, and that’s fine/);
  await ctx.close();
});

test('Blatt-Nummer steht auf dem Papier und in der PDF-Datei', async () => {
  const { ctx, page } = await app();
  await page.locator('#sheetBtn').click();
  await page.locator('#sheetPrint').click();
  const text = await page.evaluate(() => document.querySelector('#printArea').innerText);
  assert.match(text, /Sheet 1 · Date:/);
  assert.match(text, /Sheet 1 · \d{4}-\d{2}-\d{2}/);
  assert.match(text, /Your child enters the answers: Practice sheet → My sheets/, 'A10: the answer page says who enters');
  assert.doesNotMatch(text, /Grown-ups → Practice sheets/);
  await ctx.close();
});

test('About: Hinweis, Leitgedanken, Lernlogik, Herkunft, Datenschutz und Quellen, deutsch und englisch', async () => {
  const { ctx, page, fehler } = await app();
  await klick(page, '#aboutBtn');
  const de = await page.textContent('#aboutBody');
  for (const t of ['Wichtiger Hinweis', 'ohne pädagogische Herkunft', 'Leitgedanken', 'So lernt das Kind', 'Herkunft der Aufgaben', 'Datenschutz', 'Quellen', 'Unterstützung von KI']) assert.ok(de.includes(t), t);
  // Peter 30./31.10.: topics open in place - the sources are only visible when opened
  assert.equal(await page.locator('#aboutBody a[href^="https://"]:visible').count(), 0, 'overview without visible source list');
  await aboutAbschnitt(page, 'Quellen');
  // F4: the sources sit in folded groups - open them all
  for (const g of await page.locator('#aboutBody details.psrc > summary').all()) await g.click();
  assert.ok(await page.locator('#aboutBody a[href^="https://"]:visible').count() >= 8);
  await klick(page, '#tabEn');
  const en = await page.textContent('#aboutBody');
  for (const t of ['Please note', 'without any pedagogical origin', 'Sources']) assert.ok(en.includes(t), t);
  await klick(page, '#aboutBack');
  assert.ok(await page.isVisible('#home'));
  assert.deepEqual(fehler, []);
  await ctx.close();
});


test('full automatic starter and explicit non-Maths sheets retain task/answer/print contracts without inventing a Maths task',async()=>{
 for(const selected of [null,['sentences','examples','words']]){
  const{ctx,page,fehler}=await app();try{
   if(selected){await page.evaluate(keys=>{localStorage.setItem('bq2_focusMode',JSON.stringify('manual'));localStorage.setItem('bq2_focusManual',JSON.stringify(keys));},selected);assert.equal(await lies(page,'focusMode'),'manual');assert.deepEqual(await lies(page,'focusManual'),selected);assert.deepEqual(await page.evaluate(()=>window.__sheetFocus()),{manual:true,topics:selected});}
   if(!selected)assert.deepEqual(await page.evaluate(()=>window.__sheetFocus()),{manual:false,topics:START_PACKAGE},'the actual Automatic default contains the entire 19-topic starter set');
   await page.locator('#sheetBtn').click();await page.locator('#sheetPrint').click();await page.waitForFunction(()=>window.__gedruckt===1);
   const sheets=await lies(page,'sheets');assert.equal(sheets.length,1);const items=sheets[0].items;assert.equal(items.length,6);assert.ok(items.every(i=>(selected||START_PACKAGE).includes(i.q.world)));
   assert.equal(await page.locator('#printArea .sheet').count(),2);assert.equal(await page.locator('#printArea .sheet:first-child .task').count(),8);assert.equal(await page.locator('#printArea .answers-page li').count(),7);
   const math=items.filter(i=>['numbers','round','combos','wordprob','detective','units','graphs'].includes(i.q.world)).length;
   assert.equal(await page.locator('#printArea .sheet:first-child .work').count(),math+(math?1:0),'each real Maths task gets working space and one gets the second-way box');if(selected)assert.equal(math,0,'explicit language-only selection remains language-only');
   const text=(await page.locator('#printArea').innerText()).toLowerCase();assert.deepEqual(VERBOTEN.filter(w=>text.includes(w)),[]);assert.deepEqual(fehler,[]);
  }finally{await ctx.close();}
 }
});
