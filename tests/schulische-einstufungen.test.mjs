import {toggleEvaluations,elternMenueAktion,browserStarten,appServer,appOeffnen} from './app-hilfen.mjs';
// Evaluations neu gestaltet (Peter, 05.11., Punkt 4). Erfundene Schuldaten (60 Aufgaben über gut ein Schuljahr),
// keine echten. Echte Klicks.
//  T1  Tabelle: eine Zeile je bewerteter Aufgabe (Datum · Fach · Aufgabe · Einstufungen in Worten · Details), neueste zuerst;
//      „Awaiting evaluation“ als eigener kleiner Block; Stand aus den Daten (asOf, neueste Evaluation), kein festes Datum.
//  T2  Filter Fach, Zeitraum (letzte 8 Wochen, dieses Schuljahr), nur „Requires support \(RS\) / Consolidating \(C\)“; Sortierung
//      Datum, Fach, Einstufung; leeres Ergebnis mit „Filter zurücksetzen“. Erwartung unabhängig von der App gerechnet.
//  T3  Details in fester Gliederung (Standards · Bewertungsraster · Stärken · Areas of Development) für JEDE Aufgabe, kurze Punkte;
//      Raster Lehrkraft / Selbst nebeneinander.
//  T4  Englisch: dieselbe Ansicht, kein Deutsch.
//  T5  iPhone-Breite: Karten statt Tabelle, nichts ragt über den Rand.
//  T6  Kind sieht nichts davon; Lehrkraft nur mit Freigabe „Schuldaten“ – dann dieselbe Ansicht.
//  T7  Keine fest eingetragenen Daten mehr: Seite „Das Konzept von Big Quest“ nimmt den Stand aus der Version, Startseite ohne Datum.
//   node --test tests/schulische-einstufungen.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { appLesen } from '../werkzeug/module.mjs';
import { SCHOOL_STANDARD_CATALOG } from '../src/module/standardkatalog.mjs';

import { konto, kontenServer, oeffnen, anmelden, passwortSetzen } from './konten-hilfen.mjs';

const C = { mia: 'ABCD-EFGH', papa: 'PAPA-2345', frau: 'TEAC-HER2' };
function schulDaten(stichtag) {
const tag = (d) => new Date(Date.parse(stichtag+'T12:00:00Z') + d * 864e5).toISOString().slice(0, 10);
const txt = (de, en) => ({ de, en });
// 60 invented assignments, every 5 days from 3 days ago back to ~10 months ago (so some lie before 1 August)
const AREAS = ['math', 'english', 'science', 'learner', 'deutsch'];
const STD = { math: ['M-N1', 'M-N3', 'M-N4'], english: ['E-S1', 'E-S2'], science: ['S-F1', 'M-M1'], deutsch: ['D-W1'], learner: [] };
const R = ['C', 'M', 'RS', 'E', 'M', 'C', 'N', 'M', 'E'];
const AUFGABEN = Array.from({ length: 60 }, (_, i) => {
  const area = AREAS[i % 5], std = Object.fromEntries(STD[area].map((s, j) => [s, R[(i + j * 2) % R.length]]));
  return {
    day: tag(-3 - 5 * ((i * 7) % 60)), area, title: 'Task ' + String(i + 1).padStart(2, '0'), std, quests: area === 'math' ? ['round'] : [], focusNext: [],
    ...(area === 'learner' ? { atl: { Thinkers: ['ES', 'Obs.', 'Ind.'][i % 3] } } : {}),
    ...(i % 4 === 0 ? { rubric: [{ crit: 'Accuracy', teacher: 'C', self: 'E' }, { crit: 'Explaining', teacher: 'M', self: 'M' }] } : {}),
    good: txt('Rundet sicher. Begründet klar; arbeitet gut mit.\nBeleg: <b>Original & Text</b>.', 'Rounds securely. Explains clearly; works well with others.\nEvidence: <b>Original & text</b>.'),
    next: i % 6 === 0 ? txt('', '') : txt('Genauer lesen; Einheiten notieren.', 'Read more carefully; write down units.'),
  };
});
const WARTET = { day: tag(-1), area: 'english', title: 'Glows check', std: {}, quests: [], focusNext: [], pending: true, good: txt('', ''), next: txt('', '') };
const ASOF = tag(-1);
const SCHULE = { version: 1, kinder: { mia: { asOf: ASOF, tasks: [...AUFGABEN, WARTET] } } };
return { SCHULE, AUFGABEN, ASOF, tag };
}
const { SCHULE, AUFGABEN } = schulDaten(new Date().toISOString().slice(0,10));
const GLIEDERUNG = { de: ['Standards', 'Assessment Criteria', 'Strengths', 'Areas of Development'], en: ['Standards', 'Assessment Criteria', 'Strengths', 'Areas of Development'] };
const WORT = { de: { rs: 'Requires support (RS)', c: 'Consolidating (C)', m: 'Meeting expectations (M)', e: 'Extending (E)' }, en: { rs: 'Requires support (RS)', c: 'Consolidating (C)', m: 'Meeting expectations (M)', e: 'Extending (E)' } };
const LV = { RS: 'rs', N: 'rs', C: 'c', M: 'm', E: 'e' }, ORDER = ['rs', 'c', 'm', 'e'];

// the expectation, computed here (not taken from the app)
const tage = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);
const schwach = (t) => { const l = Object.values(t.std).map((r) => ORDER.indexOf(LV[r])); return l.length ? Math.min(...l) : 4; };
function erwartet(f, heute, AUFGABEN) {
  const [y, m] = heute.split('-').map(Number), jahr = (m >= 8 ? y : y - 1) + '-08-01';
  let l = AUFGABEN.map((t, i) => ({ t, i }));
  if (f.area) l = l.filter((x) => (x.t.area==='math'?'maths':x.t.area) === f.area);
  if (f.period === '8w') l = l.filter((x) => tage(x.t.day, heute) <= 56);
  if (f.period === 'year') l = l.filter((x) => x.t.day >= jahr);
  if (f.weak) l = l.filter((x) => Object.values(x.t.std).some((r) => ['RS', 'N', 'C'].includes(r)));
  const datum = (a, b) => (a.t.day < b.t.day ? 1 : a.t.day > b.t.day ? -1 : a.i - b.i);
  const fach = ['maths', 'science', 'english', 'deutsch', 'reading','learner','events'];   // the school's order (Maths, Science, English, Deutsch, Me as a Learner)
  const cmp = f.sort === 'subject' ? (a, b) => fach.indexOf(a.t.area==='math'?'maths':a.t.area) - fach.indexOf(b.t.area==='math'?'maths':b.t.area) || datum(a, b) : f.sort === 'level' ? (a, b) => schwach(a.t) - schwach(b.t) || datum(a, b) : datum;
  return l.sort(cmp).map((x) => x.i);
}

let browser, server;
async function schulServer(SCHULE) {
  return kontenServer({ users: [await konto('mia', 'student', C.mia), await konto('papa', 'parent', C.papa, { kinder: ['mia'] }), await konto('frau', 'teacher', C.frau)] }, { schule: SCHULE, anpassen: source=>source.replace(/\}\)\(\);\s*<\/script>/, 'window.__part2School={filtered:f=>schoolFiltered(schoolData(),f,dayKey()).map(x=>x.i),sort:sort=>{state.sfilt={...(state.sfilt||SCHOOL_FILTER0),sort};renderSheets();}};})();</script>') });
}
before(async () => {
  server = await schulServer(SCHULE);
  browser = await browserStarten();
});
after(async () => { await browser?.close(); server?.close(); });


async function kindAnmelden(page) {
  await anmelden(page, 'student', 'mia', C.mia); await passwortSetzen(page, 'Tiger-Lamp-River-4271');
  await page.waitForSelector('#home:not([hidden])');
}
async function erwachsen(page, wer, pw = C[wer]) {
  await page.locator('#adultBtn').click();
  await anmelden(page, 'adult', wer, pw);
  if (pw === C[wer]) await passwortSetzen(page, 'Moon-Glass-Paper-8812');
  await page.waitForSelector('#pMenu');
}
const kapitel = (page) => page.locator('#pEvaluations');
async function kapitelOeffnen(page) { if(!await page.locator('#pEvaluations').count())await toggleEvaluations(page); }
const zeilen = (page) => page.$$eval('#pEvaluations section.psrow', (r) => r.map((x) => Number(x.dataset.psrow)));
async function filtern(page, f) {
  for (const k of ['area', 'period']) if (f[k] !== undefined) await kapitel(page).locator(`select[data-psf="${k}"]`).selectOption(f[k]);
  if(f.sort!==undefined)await page.evaluate(sort=>window.__part2School.sort(sort),f.sort);
  if(f.weak!==undefined){const control=kapitel(page).locator('[data-native-check=pSchoolWeak]');if((await control.getAttribute('aria-checked'))!==String(f.weak))await control.click();assert.equal(await kapitel(page).locator('input[data-psf="weak"]').isChecked(),f.weak);}
}
const fmtDe = (d) => d.split('-').reverse().join('.');


async function checkSchoolFilterLayout(page) {
  assert.equal(await page.locator('select[data-psf="sort"]').count(),0,'5.1 removes the Sort field');
  const subject = page.locator('select[data-psf="area"]');
  const options = await subject.locator('option').allTextContents();
  // DejaVu exposes the select's intrinsic minimum width; default metrics must fit too.
  for (const profile of ['DejaVu Sans', '']) {
    await page.evaluate(profile => {
      for (const key of ['--body', '--display']) profile ? document.documentElement.style.setProperty(key, '"' + profile + '"') : document.documentElement.style.removeProperty(key);
    }, profile);
    await page.evaluate(async () => { await document.fonts.ready; await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame); });
    const layout = await parentLayout(page);
    assert.ok(layout.document <= layout.viewport, `320 px (${profile || 'default'}): ${JSON.stringify(layout)}`);
    const controls = await page.locator('.psfilters label, .psfilters select').evaluateAll(elements => elements.map(e => {
      const r = e.getBoundingClientRect(), parent = e.closest('.psfilters').getBoundingClientRect();
      return { tag: e.tagName, field: e.dataset.psf || '', left: r.left, right: r.right, parentLeft: parent.left, parentRight: parent.right };
    }));
    assert.ok(controls.every(e => e.left >= e.parentLeft && e.right <= e.parentRight), `filter controls fit their parent: ${JSON.stringify(controls)}`);
    assert.deepEqual(await subject.locator('option').allTextContents(), options, 'all subject filter texts remain intact');
    await subject.selectOption('maths');
    assert.equal(await subject.inputValue(), 'maths');
    await subject.selectOption('');
    assert.equal(await page.locator('select[data-psf="sort"]').count(),0,'no replacement sorting UI');
  }
}

async function parentLayout(page) {
  return page.evaluate(() => {
    const viewport = innerWidth, path = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().replace(/\s+/g, '.') : '') + (e.dataset?.l ? '[data-l="' + e.dataset.l + '"]' : '') + (e.dataset?.psf ? '[data-psf="' + e.dataset.psf + '"]' : '');
    const visible = e => e.getClientRects().length && e.checkVisibility({ checkVisibilityCSS: true });
    const elements = [...document.body.querySelectorAll('*')].filter(visible);
    const boxes = elements.filter(e => e.getBoundingClientRect().right > viewport || e.scrollWidth > e.clientWidth).map(e => {
      const r = e.getBoundingClientRect(), css = getComputedStyle(e);
      return { element: path(e), parent: path(e.parentElement), left: r.left, right: r.right, scroll: e.scrollWidth, client: e.clientWidth, minWidth: css.minWidth, width: css.width, font: css.font, whiteSpace: css.whiteSpace, overflowWrap: css.overflowWrap,
        before: getComputedStyle(e, '::before').content, after: getComputedStyle(e, '::after').content };
    }).sort((a, b) => b.right - a.right).slice(0, 25);
    const texts = [], walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent.trim() || !visible(node.parentElement)) continue;
      const range = document.createRange(); range.selectNodeContents(node);
      for (const r of range.getClientRects()) if (r.right > viewport) texts.push({ element: path(node.parentElement), text: node.textContent.trim().slice(0, 120), left: r.left, right: r.right });
    }
    return { document: document.documentElement.scrollWidth, viewport, rootClient: document.documentElement.clientWidth, bodyClient: document.body.clientWidth, bodyScroll: document.body.scrollWidth, boxes, texts: texts.slice(0, 25) };
  });
}

test('EV3: alle Lernbereiche nach Fach, ohne Quest mit Hinweis, DE/EN und per Tastatur bei 320 px', async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server, { viewport: { width: 320, height: 800 } });
  await kindAnmelden(page); await erwachsen(page, 'papa');
  for (const lang of ['de', 'en']) {
    await elternMenueAktion(page,`.phdr [data-plang="${lang}"]`);
    await kapitelOeffnen(page);
    await page.locator('#pEvaluations [data-help-go="catalog"]').click();
    const catalog = page.locator('#pQuickAnswers [data-faq="evaluation"] > .bq-inline-body > #pStandardCatalog');
    if(await catalog.evaluate(d=>d.open)){await catalog.locator('summary').focus();await page.keyboard.press('Enter');assert.equal(await catalog.evaluate(d=>d.open),false,'native keyboard closes the preserved state');}
    await catalog.locator('summary').focus();
    await page.keyboard.press('Enter');
    assert.equal(await catalog.evaluate(element => element.open), true, 'native Tastaturbedienung');
    const codes = await catalog.locator('[data-standard-code]').evaluateAll(elements => elements.map(element => element.dataset.standardCode));
    assert.deepEqual(codes.slice().sort(), Object.keys(SCHOOL_STANDARD_CATALOG).sort());
    assert.equal(new Set(codes).size, codes.length);
    for (const [code, entry] of Object.entries(SCHOOL_STANDARD_CATALOG)) {
      const row = catalog.locator(`[data-standard-code="${code}"]`);
      assert.ok((await row.innerText()).includes(entry.text[lang]), `${code}: ${lang}`);
      assert.equal(await row.evaluate(element => element.closest('[data-standard-subject]').dataset.standardSubject), entry.subject);
    }
    assert.match(await catalog.locator('[data-standard-code="E-S1"]').innerText(), lang === 'de' ? /wird angezeigt, keine Übung in Big Quest/ : /shown here, no exercise in Big Quest/);
    // Measure final font metrics and the layout after rendering, without relaxing the width limit.
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(resolve));
      await new Promise(resolve => requestAnimationFrame(resolve));
    });
    await page.goBack();await page.locator('select[data-psf="area"]').waitFor();
    await checkSchoolFilterLayout(page);
    const width = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    assert.ok(width[0] <= width[1], `320 px ohne Überlauf: ${JSON.stringify(await parentLayout(page))}`);
  }
  assert.deepEqual(fehler, []);
  await ctx.close();
});

// 047/048 · isolated clocks for the original comparison and each boundary.
async function amStichtag(t, day = '2026-12-23') {
  const data = schulDaten(day);
  const local = await schulServer(data.SCHULE);
  t.after(() => local.close());
  const opened = await oeffnen(browser, local, { viewport: { width: 1000, height: 900 }, timezoneId: 'UTC' });
  await opened.page.clock.setFixedTime(new Date(day+'T12:00:00Z'));
  return { ...opened, ...data, ID: n => local.konten.users.find(u => u.user === n).id };
}
async function schoolYearThenAll(page, AUFGABEN, day = '2026-12-23'){

  const k=kapitel(page),period=k.locator('select[data-psf="period"]');
  const today=await page.evaluate(()=>{const d=new Date(),pad=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());});
  assert.equal(today,day);
  assert.equal(await k.locator('select[data-psf="area"]').inputValue(),'');
  assert.equal(await k.locator('input[data-psf="weak"]').isChecked(),false);
  assert.equal(await period.inputValue(),'year');
  assert.equal(await k.locator('section.psrow').count(), {'2026-12-23':29,'2026-07-31':60,'2026-08-01':0}[day]);
  assert.deepEqual(await zeilen(page),erwartet({period:'year'},today,AUFGABEN),'047 · current year from 1 August');
  assert.equal(await k.locator('.pscount').count(),0);
  await period.selectOption('all');
  assert.equal(await period.inputValue(),'all');
  assert.deepEqual(await zeilen(page),erwartet({},today,AUFGABEN),'explicit All gives complete source rows');
  assert.equal(await k.locator('.pscount').count(),0);
}

for (const day of ['2026-07-31','2026-08-01']) {
  test('047/048 Stichtag '+day, async t => {
    const {ctx,page,fehler,AUFGABEN} = await amStichtag(t,day);
    try {
      await kindAnmelden(page); await erwachsen(page,'papa'); await kapitelOeffnen(page);
      await schoolYearThenAll(page,AUFGABEN,day);
      await filtern(page,{period:'8w'});
      assert.deepEqual(await zeilen(page),erwartet({period:'8w'},day,AUFGABEN));
      assert.equal((await zeilen(page)).length,11);
      await filtern(page,{area:'learner',period:'all',weak:true});
      await kapitel(page).locator('[data-psreset]').click();
      await schoolYearThenAll(page,AUFGABEN,day);
      assert.deepEqual(fehler,[]);
    } finally { await ctx.close(); }
  });
}

test('T1–T3 table, filters, sorting and fixed outline (German, 60 assignments)', async t => {
  const { ctx, page, fehler, AUFGABEN, ASOF } = await amStichtag(t);
  await kindAnmelden(page); await erwachsen(page, 'papa');
  await kapitelOeffnen(page);
  const heute = await page.evaluate(() => { const d = new Date(), p = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); });
  const k = kapitel(page), text = await k.innerText();
  // T1: data date from the data, newest evaluation, no old hard-coded status line
  const neueste = AUFGABEN.map((t) => t.day).sort().pop();
  assert.ok(text.includes(`Stand der Daten: ${fmtDe(ASOF)} · neueste Evaluation: ${fmtDe(neueste)}.`), text.slice(0, 300));
  assert.ok(!/Stand:\s*30\. Oktober 2026\.?|Stand:\s*30\.10\.2026\.?/.test(text), 'no old fixed status line');
  // waiting assignment: its own small block, not in the table
  assert.match(await k.locator('.pspend').innerText(), /Awaiting evaluation[\s\S]*Glows check/);
  assert.ok(!(await k.locator('.pstab').innerText()).includes('Glows check'));
  // T1: one row per evaluated assignment, newest first, columns in this order
  assert.deepEqual(await k.locator('.pstab > .pslabels > span').allTextContents().then((x) => x.slice(0, 4)), ['Datum', 'Fach', 'Aufgabe', 'Einstufung']);
  await schoolYearThenAll(page,AUFGABEN);
  assert.equal(await k.locator('section.psrow').count(),60);
  const erste = AUFGABEN[(await zeilen(page))[0]];
  const header=k.locator('section.psrow').first().locator(':scope > .bq-card-head');assert.equal(await header.locator('h2').innerText(),erste.title);assert.equal(await header.locator('p').innerText(),fmtDe(erste.day)+' · '+{math:'Maths',english:'English',science:'Science',learner:'Lernen',deutsch:'Deutsch'}[erste.area]);
  // ratings in words, weakest first, with the number of standards; never letter codes
  for (const i of [0, 1, 2, 4]) {
    const t = AUFGABEN[i], n = {};
    Object.values(t.std).forEach((r) => { n[LV[r]] = (n[LV[r]] || 0) + 1; });
    const soll = ORDER.filter((x) => n[x]).map((x) => (n[x] > 1 ? n[x] + '× ' : '') + WORT.de[x]);
    assert.deepEqual(await k.locator(`section.psrow[data-psrow="${i}"] .pslv .pst`).evaluateAll(xs=>xs.map(e=>e.getAttribute('aria-label'))), soll, t.title+' full accessible original rating');
    assert.deepEqual(await k.locator(`section.psrow[data-psrow="${i}"] .pslv .pst`).allInnerTexts(),ORDER.filter(x=>n[x]).map(x=>n[x]+' × '+x.toUpperCase()),t.title+' canonical count×stage');
  }
  const chips = (await k.locator('section.psrow .pslv .pst').evaluateAll(xs=>xs.map(e=>e.getAttribute('aria-label')))).join(' | ');
  assert.ok(!/\b(RS|C|M|E|N)\b/.test(chips.replace(/Extending \(E\)|Meeting expectations \(M\)|Consolidating \(C\)|Requires support \(RS\)/g, '')), 'level codes occur only with their original terms');
  // T2: filters (each alone and combined) and sorting - expectation computed here
  const faelle = [{ area: 'maths' }, { area: 'learner' }, { period: '8w' }, { period: 'year' }, { weak: true }, { sort: 'subject' }, { sort: 'level' },
    { area: 'english', period: 'year', weak: true, sort: 'level' }, { area: 'science', period: '8w', sort: 'date' }];
  for (const f of faelle) {
    const voll = { area: '', period: 'all', weak: false, sort: 'date', ...f };
    await filtern(page, voll);
    assert.deepEqual(await page.evaluate(f=>window.__part2School.filtered(f),voll),erwartet(voll,heute,AUFGABEN),'all original helper filter/sort rules remain unchanged '+JSON.stringify(f));
    const soll = erwartet({...voll,sort:'date'}, heute,AUFGABEN);
    assert.ok(soll.length > 0, 'test data cover ' + JSON.stringify(f));
    assert.deepEqual(await zeilen(page), soll, JSON.stringify(f));
    assert.equal(await k.locator('.pscount').count(),0);
    assert.equal(await k.locator('section.psrow').count(),soll.length);
  }
  assert.notDeepEqual(erwartet({sort:'subject'},heute,AUFGABEN),erwartet({sort:'date'},heute,AUFGABEN),'counterexample: date rendering differs from old subject order');
  assert.notDeepEqual(erwartet({sort:'level'},heute,AUFGABEN),erwartet({sort:'date'},heute,AUFGABEN),'counterexample: date rendering differs from old rating order');
  assert.ok(erwartet({ period: '8w' }, heute,AUFGABEN).length < erwartet({ period: 'year' }, heute,AUFGABEN).length && erwartet({ period: 'year' }, heute,AUFGABEN).length < 60, 'periods differ');
  // nothing matches: a clear sentence and "reset"
  await filtern(page, { area: 'learner', period: 'all', weak: true, sort: 'date' });
  assert.match(await k.locator('#psList').innerText(), /Keine Aufgabe passt zu diesem Filter/);
  await k.locator('[data-psreset]').click();
  await schoolYearThenAll(page,AUFGABEN);
  assert.equal(await k.locator('select[data-psf="area"]').inputValue(), '');
  assert.equal(await k.locator('input[data-psf="weak"]').isChecked(), false);
  // T3: details - the same outline for EVERY assignment; verbatim teacher text; rubric side by side
  const gliederung = await k.locator('div.psdet').evaluateAll((r) => r.map((x) => [...x.querySelectorAll('h3.bq-mini-title')].map((h) => h.textContent)));
  assert.equal(gliederung.length, 60);
  for (const [i,g] of gliederung.entries()) {
    const row=await k.locator('div.psdet').nth(i).getAttribute('data-psdetrow');
    assert.deepEqual(g, AUFGABEN[Number(row)].atl ? ['Standards','Weitere Einschätzungen',...GLIEDERUNG.de.slice(1)] : GLIEDERUNG.de);
  }
  assert.equal(await k.locator('div.psdet:not([hidden])').count(), 0, 'details closed at first');
  const b = k.locator('section.psrow[data-psrow="0"] [data-psdet]');
  assert.equal((await b.innerText()).trim(), 'Details');
  await b.click();
  const d0 = k.locator('div.psdet[data-psdetrow="0"]');
  assert.ok(await d0.isVisible());
  assert.equal(await b.getAttribute('aria-expanded'), 'true');
  assert.deepEqual(await d0.locator('table.psrub thead th').allInnerTexts(), ['Kriterium', 'Lehrkraft', 'Selbst']);
  assert.deepEqual(await d0.locator('table.psrub tbody tr').first().locator('td').allInnerTexts(), ['Accuracy', 'Consolidating (C)', 'Extending (E)']);
  const punkte = await d0.locator('h3.bq-mini-title:has-text("Strengths") + ul > li').allInnerTexts();
  assert.deepEqual(punkte, [AUFGABEN[0].good.de], 'the complete teacher text keeps punctuation, line breaks and literal markup');
  assert.equal(await d0.locator('.pssource-text b').count(), 0, 'teacher markup is escaped');
  for (let i = 0; i < AUFGABEN.length; i++) {
    const detail = k.locator(`div.psdet[data-psdetrow="${i}"]`);
    for (const [field, heading] of [['good', 'Strengths'], ['next', 'Areas of Development']])
      assert.deepEqual(await detail.locator(`h3.bq-mini-title:has-text("${heading}") + ul > li`).allTextContents(), AUFGABEN[i][field].de ? [AUFGABEN[i][field].de] : [], 'each German source text stays complete');
  }
  assert.deepEqual(await d0.locator('h3.bq-mini-title:has-text("Areas of Development") + p').allInnerTexts(), ['keine Angabe'], 'empty next steps: the heading stays');
  const std0 = await d0.locator('h3.bq-mini-title:has-text("Standards") + .bq-detail-table > strong:not(.bq-table-label)').allInnerTexts();
  assert.equal(std0.length,Object.keys(AUFGABEN[0].std).length);assert.deepEqual(std0,Object.values(AUFGABEN[0].std).map(r=>WORT.de[LV[r]]),'each original standard rating remains in its corresponding canonical table row');
  // learner: learning skills in words
  await k.locator('section.psrow[data-psrow="3"] [data-psdet]').click();
  assert.deepEqual(await k.locator('div.psdet[data-psdetrow="3"] h3.bq-mini-title:has-text("Weitere Einschätzungen") + ul > li').allInnerTexts(), ['Thinkers: mit Unterstützung']);
  // details stay open while filtering
  await filtern(page, { area: 'maths' });
  assert.ok(await k.locator('div.psdet[data-psdetrow="0"]').isVisible(), 'still open after filtering');
  await k.locator('section.psrow[data-psrow="0"] [data-psdet]').click();
  assert.ok(!(await k.locator('div.psdet[data-psdetrow="0"]').isVisible()));
  // the ⓘ explains the view
  await k.locator(':scope > h1 .info-btn').click(); await page.waitForSelector('#helpDlg[open]');
  assert.match(await page.textContent('#helpText'), /Eine Zeile je bewerteter Aufgabe/);
  await page.locator('#helpClose').click();
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('T4 English: the same view, no German', async t => {
  const { ctx, page, fehler, AUFGABEN } = await amStichtag(t);
  await kindAnmelden(page); await erwachsen(page, 'papa');
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  await kapitelOeffnen(page);
  const k = kapitel(page);
  assert.deepEqual(await k.locator('.pstab > .pslabels > span').allTextContents().then((x) => x.slice(0, 4)), ['Date', 'Subject', 'Assignment', 'Rating']);
  await schoolYearThenAll(page,AUFGABEN);
  assert.equal(await k.locator('section.psrow').count(),60);
  for (const {i,g} of await k.locator('div.psdet').evaluateAll(r=>r.map(x=>({i:Number(x.dataset.psdetrow),g:[...x.querySelectorAll('h3.bq-mini-title')].map(h=>h.textContent)}))))
    assert.deepEqual(g, AUFGABEN[i].atl ? ['Standards','Further assessments',...GLIEDERUNG.en.slice(1)] : GLIEDERUNG.en);
  await k.locator('section.psrow[data-psrow="0"] [data-psdet]').click();
  assert.deepEqual(await k.locator('div.psdet[data-psdetrow="0"] table.psrub tbody tr').first().locator('td').allInnerTexts(), ['Accuracy', 'Consolidating (C)', 'Extending (E)']);
  assert.deepEqual(await k.locator('div.psdet[data-psdetrow="0"] h3.bq-mini-title:has-text("Strengths") + ul > li').allInnerTexts(), [AUFGABEN[0].good.en]);
  assert.equal(await k.locator('div.psdet[data-psdetrow="0"] .pssource-text b').count(), 0, 'teacher markup is escaped');
  for (let i = 0; i < AUFGABEN.length; i++) {
    const detail = k.locator(`div.psdet[data-psdetrow="${i}"]`);
    for (const [field, heading] of [['good', 'Strengths'], ['next', 'Areas of Development']])
      assert.deepEqual(await detail.locator(`h3.bq-mini-title:has-text("${heading}") + ul > li`).allTextContents(), AUFGABEN[i][field].en ? [AUFGABEN[i][field].en] : [], 'each English source text stays complete');
  }
  const text = await k.innerText();
  assert.match(text, /Data as of: .* · latest evaluation: /);
  assert.match(text, /Awaiting evaluation[\s\S]*Glows check/);
  for (const w of ['Stärken', 'Zeitraum', 'Sortieren', 'Aufgabe', 'Einstufung', 'Wird sicherer', 'Lehrkraft', 'Datum', 'Mathe', 'Englisch', 'Lernen', 'Stand der Daten', 'keine Angabe', 'Filter zurücksetzen'])
    assert.ok(!text.includes(w), 'German in English: ' + w);
  assert.ok(text.includes('Consolidating (C)'),'original full rating in English');
  const visibleDetail=k.locator('div.psdet[data-psdetrow="0"]');assert.equal(await visibleDetail.isVisible(),true);const sourceHeadings=visibleDetail.locator('.bq-detail-box > h3.bq-mini-title').filter({hasText:/^(Strengths|Areas of Development)$/});assert.deepEqual(await sourceHeadings.allTextContents(),['Strengths','Areas of Development'],'original English heading text nodes stay exact');for(const heading of await sourceHeadings.all()){assert.equal(await heading.isVisible(),true);assert.deepEqual(await heading.evaluate(e=>({size:getComputedStyle(e).fontSize,transform:getComputedStyle(e).textTransform})),{size:'16px',transform:'uppercase'});}
  const period=k.locator('select[data-psf="period"]'),ordered=[['year','This school year',false],['8w','Last 8 weeks',false],['all','All',false]];
  const periodDisplay=async selected=>{assert.deepEqual(await period.locator('option').evaluateAll(xs=>xs.map(e=>[e.value,e.textContent,e.disabled])),ordered,'actual Guide option order with complete original English labels and values');assert.equal(await period.inputValue(),selected,'display order does not change the selected filter');};
  await periodDisplay('all');
  // The actual former order must fail, even while the selected value and all
  // option labels/values/disabled states remain exactly the same.
  await period.evaluate(e=>{e.insertBefore(e.querySelector('[value="all"]'),e.firstElementChild);e.value='all';});assert.equal(await period.inputValue(),'all');await assert.rejects(periodDisplay.bind(null,'all'),assert.AssertionError,'old All/8w/year display order fails the unchanged Guide order');await period.evaluate(e=>{e.append(e.querySelector('[value="all"]'));e.value='all';});await periodDisplay('all');
  const today=await page.evaluate(()=>{const d=new Date(),pad=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());});
  for(const value of['year','8w','all']){await period.selectOption(value);await periodDisplay(value);const expected=erwartet({period:value},today,AUFGABEN);assert.deepEqual(await zeilen(page),expected,'original independent period filtering stays correct in English');assert.equal(await k.locator('.pscount').count(),0);assert.equal(await k.locator('section.psrow').count(),expected.length);}

  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('T5 iPhone width: cards instead of the table, nothing sticks out', async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await kindAnmelden(page); await erwachsen(page, 'papa');
  await kapitelOeffnen(page);
  const k = kapitel(page);
  assert.equal(await k.locator('.pstab > .pslabels').isVisible(), false, 'no table head');
  const karte = k.locator('section.psrow').first();
  assert.equal(await karte.evaluate((e) => getComputedStyle(e).display), 'grid');
  const first=AUFGABEN[Number(await karte.getAttribute('data-psrow'))];assert.equal(await karte.locator(':scope > .bq-card-head h2').innerText(),first.title);assert.equal(await karte.locator(':scope > .bq-card-head p').innerText(),fmtDe(first.day)+' · '+{math:'Maths',english:'English',science:'Science',learner:'Lernen',deutsch:'Deutsch'}[first.area]);assert.ok(await karte.locator('.pslv').isVisible(),'original rating remains visible in compact header');assert.ok(await karte.locator(':scope > .bq-card-head h2').evaluate(e=>e.scrollWidth<=e.clientWidth),'full title wraps within mobile header');
  await karte.locator('[data-psdet]').click();
  assert.ok(await k.locator('div.psdet[data-psdetrow="0"]').isVisible());
  const breit = await page.evaluate(() => ({ seite: document.documentElement.scrollWidth, fenster: window.innerWidth, zu: [...document.querySelectorAll('#pEvaluations *')].filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1).map((e) => e.tagName + '.' + e.className).slice(0, 5) }));
  assert.ok(breit.seite <= breit.fenster, JSON.stringify(breit));
  assert.deepEqual(breit.zu, []);
  // closed details stay hidden in the card layout
  assert.equal(await k.locator('div.psdet[data-psdetrow="1"]').isVisible(), false);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('T6 the child sees none of it; a teacher only with the grant "school data" - then the same view', async t => {
  const { ctx, page, fehler, AUFGABEN, tag, ID } = await amStichtag(t);
  await kindAnmelden(page);
  const kind = await page.evaluate(() => document.body.innerText);
  for (const w of ['Evaluations', 'Evaluations', 'Task 01', 'Glows check', 'Stand der Daten', 'Data as of']) assert.ok(!kind.includes(w), 'child sees ' + w);
  assert.equal(await page.locator('.pstab, #pSchoolAll').count(), 0);
  const freigabe = (scope) => page.evaluate(([id, g]) => localStorage.setItem('bq2_' + id + '__grants', JSON.stringify([g])), [ID('mia'), { id: 'g1', grantee: ID('frau'), scope, from: tag(0), until: tag(10), by: ID('papa') }]);
  await freigabe(['learning']);
  await erwachsen(page, 'frau');
  assert.equal(await page.locator('details.psec[data-psec="school"], .pstab').count(), 0, 'learning only: no school assessments');
  await elternMenueAktion(page,'#parentClose'); await page.waitForSelector('#home:not([hidden])');
  await freigabe(['learning', 'school']);
  await erwachsen(page, 'frau', 'Moon-Glass-Paper-8812');
  await kapitelOeffnen(page);
  await schoolYearThenAll(page,AUFGABEN);
  assert.equal(await kapitel(page).locator('section.psrow').count(), 60, 'the same table');
  await kapitel(page).locator('select[data-psf="area"]').selectOption('maths');
  assert.equal(await kapitel(page).locator('section.psrow').count(), 12, 'the teacher can filter');
  await kapitel(page).locator('section.psrow').first().locator('[data-psdet]').click();
  assert.equal(await kapitel(page).locator('div.psdet:not([hidden]) h3.bq-mini-title').count(), 4);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('T7 no fixed dates: the concept page is as of the build of the version; the home page names no date', async () => {
  const html = (await appLesen()).toString('utf8');
  for (const w of ['Stand: 30. Oktober 2026', 'Last updated: 30 October 2026', 'updated 30 October']) assert.ok(!html.includes(w), w);
  const s = await appServer({ anpassen: (a) => a.replace('/*BQ_VERSION*/null', JSON.stringify({ major: 0, minor: 150, patch: 0, kanal: 'beta', hash: 'abc1234', date: '04.12.2026 18:05', draft: false })) });
  try {
    const { ctx, page, fehler } = await appOeffnen(browser, s.url);
    await page.locator('#aboutBtn').click();
    assert.equal((await page.locator('#aboutBody .about-stand').innerText()).trim(), 'Stand: 04.12.2026.');
    assert.ok(!(await page.locator('#home').innerText().catch(() => '')).includes('30 October'));
    await page.locator('#tabEn').click();
    assert.equal((await page.locator('#aboutBody .about-stand').innerText()).trim(), 'Last updated: Dec 4, 2026.');
    assert.deepEqual(fehler, []);
    await ctx.close();
  } finally { s.close(); }
});
