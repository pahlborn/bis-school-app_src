// Paket E1 (Konzept Elternbereich 5.4, 5.11): einheitliche Quest-Karte mit drei Ebenen.
//  T16 (Aufbau): jede Quest hat Ebene 1 (Name, App-Stand), Ebene 2 (eine Zeile), Ebene 3 („💡 So helfen Sie“, „ⓘ Worauf beruht
//  das?“, Übungsblatt und Fokus-Schalter); „So helfen Sie“ nur mit den Teilen aus 5.11 in fester Reihenfolge;
//  kein „Was kann ich hier tun?“, Fokus in einem Satz mit ⓘ.
//   node --test tests/elternbereich-e1.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import { appServer, browserStarten, appOeffnen, elternOeffnen } from './app-hilfen.mjs';

let browser, server;
before(async () => { server = await appServer(); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });

const TEILE = ['goal', 'stuck', 'trip', 'ask', 'way', 'home'];

test('T16 every quest card in every subject has the three levels; "How to help" has only the parts of 5.11 in their order', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await elternOeffnen(page);
  const faecher = await page.$$eval('[data-psubj]', (b) => [...new Set(b.map((x) => x.dataset.psubj))]);
  let karten = 0;
  for (const f of faecher) {
    await page.locator(`[data-psubj="${f}"]`).first().click(); await page.waitForSelector('#pBack');
    const t = await page.textContent('#aboutBody');
    assert.ok(!t.includes('Was kann ich hier tun?'), 'no self-explanation in ' + f);
    assert.match(await page.textContent('.pfmode'), /Fokus · Automatisch · gilt für alle Fächer · Anpassen unter Evaluations & Aufgabensteuerung/);
    assert.equal(await page.locator('.pfmode [data-practice-go]').count(), 1);
    const r = await page.$$eval('.pquest', (qs) => qs.map((q) => ({
      name: q.querySelector('.pqn')?.textContent || '',
      outerOpen:q.open,
      basisOpen:q.querySelector('details.pbasis')?.open,
      helpOpen:q.querySelector('details.phelpq')?.open??null,
      innerVisible:[...q.querySelectorAll('details.pbasis,details.phelpq')].some(e=>e.checkVisibility()),
      stand: !!q.querySelector('.pq2 .pqchips .pst'),
      zeile: q.querySelector('.pq2')?.textContent.trim() || '',
      hilfe: !!q.querySelector('details.phelpq, .phelp'),
      teile: [...q.querySelectorAll('details.phelpq .phpart')].map((p) => [...p.classList].find((c) => c !== 'phpart')),
      fuss: !!q.querySelector('details.phelpq .pfoot') || !q.querySelector('details.phelpq'),
      basis: !!q.querySelector('details.pbasis > summary'),
      blatt: !!q.querySelector('.pq3 [data-psheetq]'),
      fokus: !q.querySelector('.pq3 [data-pfocus]') && !!document.querySelector('[data-practice-go]'),
      preview: !!q.querySelector('[data-ppreview]')
    })));
    for (const q of r) {
      karten++;
      assert.equal(q.outerOpen,false,'H01 whole Quest starts closed: '+q.name);assert.equal(q.basisOpen,false,'Stand 7 practice details default closed: '+q.name);if(q.helpOpen!==null)assert.equal(q.helpOpen,true,'Guide help default open inside its closed Quest: '+q.name);assert.equal(q.innerVisible,false,'closed whole Quest hides inner content despite its own open defaults');
      assert.ok(q.name && q.stand, 'level 1: ' + JSON.stringify(q));
      assert.match(q.zeile, /Übungsstand in Big Quest[\s\S]*(Noch nicht geübt|\d+ von \d+ beim ersten Versuch richtig)/, 'level 2: ' + q.name);
      assert.ok(q.hilfe && q.basis && q.blatt && q.fokus && q.preview, 'level 3: ' + JSON.stringify(q));
      assert.ok(q.fuss, 'source as a footer: ' + q.name);
      assert.ok(q.teile.every((x) => TEILE.includes(x)), 'only the parts of 5.11: ' + q.teile.join(','));
      assert.deepEqual(q.teile, TEILE.filter((x) => q.teile.includes(x)), 'fixed order: ' + q.name + ' ' + q.teile.join(','));
      if (q.teile.length) assert.ok(['goal', 'trip', 'home'].every((x) => q.teile.includes(x)), 'goal, stumbling block, ideas always: ' + q.name);
    }
    await page.locator('#pBack').click();
  }
  assert.ok(karten >= 15, 'all quest cards checked: ' + karten);
  // "ⓘ What is this based on?" opens a table
  await page.locator('[data-psubj="maths"]').first().click();
  const card=page.locator('.pquest').first(),b=card.locator('details.pbasis'),h=card.locator('details.phelpq');
  const hash=x=>createHash('sha256').update(x).digest('hex'),storage=()=>page.evaluate(()=>JSON.stringify(Object.fromEntries(Object.entries(localStorage).sort(([a],[b])=>a.localeCompare(b))))),before=hash(await storage());
  assert.equal(await card.evaluate(d=>d.open),false,'H01 outer card starts closed');assert.equal(await b.evaluate(d=>d.open),false,'Stand 7 statistics begins closed');assert.equal(await h.evaluate(d=>d.open),true,'Guide advice begins open');assert.equal(await b.isVisible(),false);assert.equal(await h.isVisible(),false);
  await card.locator(':scope > summary').click();assert.equal(await b.isVisible(),true);assert.equal(await h.isVisible(),true);assert.match(await b.innerText(),/Details zum (?:aktuellen |letzten )?Übungsstand/);
  await b.locator(':scope > summary').click();assert.equal(await b.evaluate(d=>d.open),true,'details open by summary');
  await b.locator(':scope > summary').click();assert.equal(await b.evaluate(d=>d.open),false,'statistics still collapses natively');assert.equal(await h.evaluate(d=>d.open),true,'statistics collapse leaves advice open');await h.locator(':scope > summary').click();assert.equal(await h.evaluate(d=>d.open),false,'advice independently collapses');
  await b.locator(':scope > summary').click();assert.equal(await b.evaluate(d=>d.open),true,'statistics reopens by summary');assert.equal(await h.evaluate(d=>d.open),false,'statistics reopen leaves explicit advice choice');await h.locator(':scope > summary').click();assert.equal(await h.evaluate(d=>d.open),true,'advice reopens by summary');
  await card.locator(':scope > summary').click();assert.equal(await b.isVisible(),false);assert.equal(await h.isVisible(),false);await card.locator(':scope > summary').click();assert.equal(await b.evaluate(d=>d.open),true);assert.equal(await h.evaluate(d=>d.open),true,'native outer collapse retains both inner choices');assert.equal(hash(await storage()),before,'all disclosure reads/toggles leave persisted values unchanged');
  assert.deepEqual(fehler, []);
  await ctx.close();
});
