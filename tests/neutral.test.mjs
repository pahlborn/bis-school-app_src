// S8 (30.10.): no class, school, teacher names or home/school places anywhere in the app.
//   node --test tests/neutral.test.mjs

import { test, before, after } from 'node:test';
import { appLesen } from '../werkzeug/module.mjs';
import { ohneAdventGrafiken } from '../werkzeug/adventgrafik.mjs';
import { ADVENT_ART } from '../src/module/adventgrafik.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { WURZEL, QUELLEN } from '../werkzeug/bauen.mjs';
import { browserStarten, appOeffnen, elternOeffnen, elternSeite, zustand, zurStart } from './app-hilfen.mjs';

// The app runs in a closed function. For these tests only, the served copy exposes a few
// internals at the very end of that function; the app file itself is not changed.
async function appServer() {
  const html = (await appLesen('utf8'))
    .replace(/\}\)\(\);\s*<\/script>/, 'window.__bqi={WORLDS,isPrivate,neutralQ,dueToday};})();</script>');
  if (!html.includes('window.__bqi=')) throw new Error('test hook not inserted');
  const server = http.createServer((req, res) => {
    if (req.url.split('?')[0] !== '/') { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(html);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  server.url = `http://127.0.0.1:${server.address().port}/`;
  return server;
}

// Patterns that must never be visible. BIS is checked case-sensitively (German "bis" is fine).
const MUSTER = [/\b3B\b/, /Grade 3B/i, /Bavaria/i, /\bBIS\b/, /International School/i, /Zeckser/i, /Bhan/i, /Schl(?:ü|u)er/i,
  /Haimhausen/i, /Munich/i, /Legoland/i, /bis-school\.com/i, /our school is in/i, /we live in/i];
const treffer = (text) => MUSTER.filter((m) => m.test(text)).map(String);

const quelltext = await appLesen('utf8');

let browser, server;
before(async () => { server = await appServer(); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });

test('source: every question pool, text and archived quest is free of class, school, teacher and place names', () => {
  const ohne = ohneAdventGrafiken(quelltext)
    .replace(/\/\*[\s\S]*?\*\//g, '')                       // code comments (never visible)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/const PRIVATE_RE=.*\r?\n/, '')                  // the detector itself
    .replace(/const LEGACY_TEXT=\[[\s\S]*?\n\];/, '')         // rewrite table for old stored copies
    .replace(/const SCHOOL_SOURCES=\[[\s\S]*?\n\];/, '')      // adult-only links (URLs only, neutral labels)
    .replace(/https:\/\/pahlborn\.github\.io\/bis-school-app\//g, ''); // public address (Peter decides)
  const zeilen = ohne.split('\n').map((z, i) => [i, z]).filter(([, z]) => treffer(z).length);
  assert.deepEqual(zeilen.map(([, z]) => z.trim().slice(0, 120)), []);
  const uri = ADVENT_ART['custom-nicholas'].src;
  assert.deepEqual(treffer(ohneAdventGrafiken(JSON.stringify(uri))), []);
  for (const input of ['Bhan ' + JSON.stringify(uri), JSON.stringify(uri) + ' Bhan', '"data:image/png;base64,Bhan"', JSON.stringify(uri + 'suffix'), JSON.stringify(uri.replace('base64,', 'base64,A'))]) {
    assert.ok(treffer(ohneAdventGrafiken(input)).includes('/Bhan/i'), 'original patterns still detect adjacent text and unknown/mutated/suffixed URI');
  }
});

test('generated questions of every quest (50 builds each, incl. archived) contain no private names', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  const funde = await page.evaluate(() => {
    const { WORLDS, isPrivate } = window.__bqi, out = [];
    for (const k of Object.keys(WORLDS)) {
      if (!WORLDS[k].build) continue;
      for (let i = 0; i < 50; i++) WORLDS[k].build().forEach((q) => { if (isPrivate(q)) out.push(k + ': ' + JSON.stringify(q).slice(0, 100)); });
    }
    return out;
  });
  assert.deepEqual(funde, []);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('title and home screen are neutral; own motto fully visible on a 320 px phone', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url, { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
  assert.equal(await page.title(), 'Grade 3 – Big Quest');
  assert.equal(await page.textContent('#home h1'), 'Grade 3 – Big Quest');
  assert.equal(await page.locator('#home .hero .eyebrow').count(), 0);
  const sichtbarerText = (p) => p.$eval('#home .hero .motto', e => [...e.childNodes].filter(n => n.id !== 'themeIcon').map(n => n.textContent).join(''));
  assert.equal((await sichtbarerText(page)).trim(), 'Be curious. Be brave. Keep growing.');
  await page.setViewportSize({ width: 1366, height: 768 });
  assert.equal((await sichtbarerText(page)).trim(), 'Be curious. Be brave. Keep growing.');
  await page.setViewportSize({ width: 320, height: 568 });
  assert.equal(await page.getAttribute('meta[name="apple-mobile-web-app-title"]', 'content'), 'Big Quest');
  const eb = await page.$eval('#home .hero .motto', (e) => ({ sw: e.scrollWidth, cw: e.clientWidth, to: getComputedStyle(e).textOverflow }));
  assert.ok(eb.sw <= eb.cw && eb.to !== 'ellipsis', JSON.stringify(eb));
  assert.deepEqual(treffer(await page.evaluate(() => document.body.innerText)), []);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('About (DE/EN) names no school, class or place; adults retain 4 neutral school references with 3 public links', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await page.locator('#aboutBtn').click();
  // intro and every topic of the info pages (opened in place), German and English
  for (const tab of ['#tabDe', '#tabEn']) {
    await page.locator(tab).click();
    const n = await page.locator('#aboutBody details.about-sec').count();
    assert.ok(n >= 7, 'topics: ' + n);
    const seiten = [await page.textContent('#aboutBody')];
    for (let i = 0; i < n; i++) {
      const d = page.locator('#aboutBody details.about-sec').nth(i);
      await d.locator('summary').first().click();
      seiten.push(await d.textContent());
      assert.equal(await page.locator('#aboutBody a[href*="bis-school.com"]').count(), 0);
      await d.locator('summary').first().click();
    }
    for (const s of seiten) {
      assert.deepEqual(treffer(s), []);
      assert.doesNotMatch(s, /Requires support(?! \(RS\))|Consolidating(?! \(C\))|Meeting expectations(?! \(M\))|Extending(?! \(E\))/, 'named school levels include their correct code');
    }
    for (const term of ['Requires support (RS)', 'Consolidating (C)', 'Meeting expectations (M)', 'Extending (E)']) assert.ok(seiten.join('\n').includes(term), 'the concept explains the original school levels');
  }
  await page.locator('#aboutBack').click();
  await elternOeffnen(page);
  await page.locator('.phdr [data-plang="de"]').click();
  await elternSeite(page, 'concept');
  const links = page.locator('#aboutBody a[href*="bis-school.com"]');
  assert.equal(await page.locator('#aboutBody [data-school-source]').count(), 4, 'all four source references remain');
  assert.equal(await links.count(), 3, 'three non-identifying original links remain');
  assert.equal(await page.locator('#aboutBody [data-school-source] .school-source-reference').count(), 1, 'one identifying link becomes an unchanged neutral text reference');
  for (const t of await links.allTextContents()) { assert.match(t, /^Website der Schule/); assert.deepEqual(treffer(t), []); }
  assert.deepEqual(treffer(await page.textContent('#aboutBody')), []);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

const ALT_861 = { kind: 'mc', prompt: '3B looked up force words with Ms. Zeckser using books, Britannica and…', options: ['telescopes', 'iPads', 'microwaves', 'typewriters'], answer: 1, explain: 'Books, iPads and Britannica.', label: 'Library Research', world: 'library', dueId: 'alt-861' };
const ALT_BHAN = { kind: 'mc', prompt: 'Which word MUST have a capital letter, even in the middle of a sentence?', visual: '<div class="quote">my teacher is ms. bhan.</div>', options: ['bhan', 'teacher', 'is', 'my'], answer: 0, explain: '‘Bhan’ is a name.', label: 'Capital Letters & Full Stops', world: 'sentences', dueId: 'alt-cap', grid: true };
const gestern = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10); };

test('old stored reviews are shown with neutral text and keep their id (before the cleanup at the next start)', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  const due = [{ id: 'alt-861', box: 0, at: gestern(), q: ALT_861 }, { id: 'alt-cap', box: 1, at: gestern(), q: ALT_BHAN }];
  await page.evaluate((d) => localStorage.setItem('bq2_due', JSON.stringify(d)), due);
  const vorher = await page.evaluate(() => localStorage.getItem('bq2_due'));
  const heute = await page.evaluate(() => window.__bqi.dueToday());
  const a = heute.find((q) => q.dueId === 'alt-861'), b = heute.find((q) => q.dueId === 'alt-cap');
  assert.ok(a && b, 'both reviews are still due');
  assert.equal(a.prompt, 'Your class looked up force words using books, Britannica and…');
  assert.equal(a.options[a.answer], 'iPads', 'learning goal and right answer stay');
  assert.equal(b.world, 'sentences'); assert.equal(b.kind, 'mc');
  assert.deepEqual(heute.filter((q) => treffer(JSON.stringify(q)).length).map((q) => JSON.stringify(q).slice(0, 300)), []);
  // real click: Practise Today puts the rewritten review into the round
  await page.locator('#todayBtn').click();
  const runde = (await zustand(page)).round;
  assert.deepEqual(treffer(JSON.stringify(runde)), []);
  assert.ok(runde.some((q) => q.dueId === 'alt-861'));
  assert.equal(await page.evaluate(() => localStorage.getItem('bq2_due')), vorher, 'storage is only cleaned at start and after a restore');
  assert.deepEqual(fehler, []);
  await ctx.close();
});

// A1 (02.11.): old copies are removed from the storage itself; ids stay linked; no view shows a name.
const QID_861 = ALT_861.prompt + '||iPads/microwaves/telescopes/typewriters||iPads';
const QID_CAP = 'Which word needs a capital letter?|<div class="quote">ms. zeckser showed us britannica on the ipads.</div>|Zeckser/on/showed/us||Zeckser';
const ALT_CAP = { kind: 'mc', prompt: 'Which word needs a capital letter?', visual: '<div class="quote">ms. zeckser showed us britannica on the ipads.</div>', options: ['Zeckser', 'showed', 'us', 'on'], answer: 0, explain: 'Ms. Zeckser is a name.', label: 'Capital Letters & Full Stops', world: 'sentences', dueId: QID_CAP };
const GRANTS_ROH = JSON.stringify([{ sig: 'ab+3B/cd==' }]);   // base64 can contain "3B" - grants are never touched

test('A1: at start old copies are cleaned in storage, ids stay linked, grants untouched, no view shows a name', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  const q861 = { ...ALT_861, dueId: QID_861 };
  await page.evaluate(({ q861, cap, qid861, qidCap, tag, grants }) => {
    const due = [{ id: qid861, box: 0, at: tag, q: q861 }, { id: qidCap, box: 1, at: tag, q: cap }];
    localStorage.setItem('bq2_due', JSON.stringify(due));
    localStorage.setItem('bq2_attempts', JSON.stringify([
      { day: tag, skill: 'library', level: 1, attempt: 1, ok: false, qid: qid861, response: 'Ms. Zeckser' },
      { day: tag, skill: 'sentences', level: 1, attempt: 1, ok: false, qid: qidCap, response: 'zeckser' }]));
    localStorage.setItem('bq2_sheets', JSON.stringify([{ id: 'alt', day: tag, no: 1, writing: 'en',
      items: [{ q: q861, res: 'no', rec: { ev: null, key: 'alt:0', due: qid861 } }, { q: cap, res: null }] }]));
    localStorage.setItem('bq2_bridgeNext', JSON.stringify([cap]));
    localStorage.setItem('bq2_vorRueckspielen', JSON.stringify({ at: '2026-11-01T10:00:00Z', data: { due: JSON.stringify(due), grants } }));
    localStorage.setItem('bq2_grants', grants);
  }, { q861, cap: ALT_CAP, qid861: QID_861, qidCap: QID_CAP, tag: gestern(), grants: GRANTS_ROH });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#home h1');
  const ls = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])));
  for (const k of ['bq2_due', 'bq2_attempts', 'bq2_sheets', 'bq2_bridgeNext']) assert.deepEqual(treffer(ls[k]), [], k);
  assert.equal(ls.bq2_grants, GRANTS_ROH, 'grants are never touched');
  const vor = JSON.parse(ls.bq2_vorRueckspielen);
  assert.deepEqual(treffer(vor.data.due), []); assert.equal(vor.data.grants, GRANTS_ROH);
  const due = JSON.parse(ls.bq2_due), att = JSON.parse(ls.bq2_attempts), sh = JSON.parse(ls.bq2_sheets)[0];
  assert.equal(due.length, 2, 'reviews stay');
  assert.ok(due[0].q.prompt.startsWith('Your class looked up force words'), due[0].q.prompt);
  assert.equal(due[0].q.options[due[0].q.answer], 'iPads');
  assert.match(due[1].id, /^alt-[0-9a-z]+$/, 'an id that cannot be rewritten becomes a neutral one');
  assert.equal(due[1].q.world, 'sentences');
  for (const d of due) assert.equal(d.q.dueId, d.id, 'question and review keep the same id');
  assert.deepEqual(att.map((a) => a.qid), due.map((d) => d.id), 'answer log stays linked to the reviews');
  assert.equal(sh.items[0].rec.due, due[0].id, 'sheet entry stays linked');
  assert.deepEqual(att.map((a) => a.response), ['Ms. [name]', '[name]']);
  // every view of child and grown-ups: no name visible
  assert.deepEqual(treffer(await page.evaluate(() => document.body.innerText)), []);
  await page.locator('#todayBtn').click();
  assert.deepEqual(treffer(JSON.stringify((await zustand(page)).round)), []);
  assert.deepEqual(treffer(await page.evaluate(() => document.body.innerText)), []);
  await zurStart(page);
  await elternOeffnen(page);
  const texte = [await page.textContent('#aboutBody')];
  for (const s of await page.$$eval('[data-psubj]', (b) => [...new Set(b.map((x) => x.dataset.psubj))])) {
    await page.locator(`[data-psubj="${s}"]`).first().click();
    texte.push(await page.textContent('#aboutBody'));
    await elternSeite(page, 'home');
  }
  await elternSeite(page, 'sheets');
  texte.push(await page.textContent('#aboutBody'));
  for (const t of texte) assert.deepEqual(treffer(t), []);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('old practice sheets and pending bridges are shown without private names', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await page.evaluate((q) => {
    localStorage.setItem('bq2_sheets', JSON.stringify([{ id: 'alt', day: '2026-10-28', items: [{ q, res: null }], writing: 'en' }]));
    localStorage.setItem('bq2_bridgeNext', JSON.stringify([q]));
  }, ALT_861);
  await elternOeffnen(page);
  await elternSeite(page, 'sheets');
  const text = await page.textContent('#aboutBody');
  assert.ok(text.includes('Your class looked up force words'), 'old sheet prompt rewritten');
  assert.deepEqual(treffer(text), []);
  await page.locator('#parentClose').click();
  await page.locator('#aboutBack').click();
  await page.locator('#todayBtn').click();
  assert.deepEqual(treffer(JSON.stringify((await zustand(page)).round)), []);
  assert.deepEqual(fehler, []);
  await ctx.close();
});
