// User documentation (Peter, 31.10.): a guide for grown-ups and a simple one for the child, plus
// help (ⓘ) buttons at the places where questions come up. Real clicks.
//   node --test tests/info.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import {appServer,browserStarten,appOeffnen,alleKarten,karteOeffnen,elternOeffnen,elternSeite,elternMenueAktion} from './app-hilfen.mjs';
const offen = (page) => page.$$eval('#aboutBody details.about-sec[open] > summary', (s) => s.map((x) => x.textContent.trim()));

let browser, server;
before(async () => { server = await appServer(); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });
const BEWERTUNG = /Requires support|Consolidating|Meeting expectations|Extending|\bgrade [A-F]\b|\bscore\b/i;

async function hilfe(page, sel, titel) {
  await page.locator(sel).first().click();
  assert.ok(await page.isVisible('#helpDlg'), 'help dialog open: ' + sel);
  assert.equal(await page.textContent('#helpTitle'), titel);
  const box = await page.locator(sel).first().boundingBox();
  assert.ok(box.width >= 44 && box.height >= 44, 'info button at least 44 px');
  return page.textContent('#helpText');
}

test('child: ❓ Help opens the child guide; ⓘ at the learning tree explains it and leads to the guide', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.locator('#guideBtn').click();
  assert.deepEqual(await offen(page), ['How to use Big Quest'], 'the child guide opens in place');
  assert.ok(!BEWERTUNG.test(await page.locator('#aboutBody details.about-sec[open] .about-sec-body').textContent()), 'the opened child guide shows no assessment');
  assert.equal(await page.locator('#aboutBody .pSchool, #aboutBody .pqchip, #aboutBody .pslv').count(), 0, 'school results and parent assessment chips are absent');
  await page.locator('#aboutBack').click();
  const t = await hilfe(page, '#home .info-btn[data-help="tree"]', 'Your learning tree');
  assert.ok(!BEWERTUNG.test(t));
  assert.ok(await page.isVisible('#helpGuide'));
  await page.locator('#helpGuide').click();
  assert.equal(await page.isVisible('#helpDlg'), false);
  assert.deepEqual(await offen(page), ['How to use Big Quest']);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('child: ⓘ while playing, in the reading studio and at the practice sheet', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await karteOeffnen(page, (await alleKarten(page)).find((k) => k.item === 'numbers'));
  await hilfe(page, '#play .info-btn', 'How a question works');
  await page.locator('#helpClose').click();
  assert.equal(await page.isVisible('#helpDlg'), false);
  assert.ok(await page.isVisible('#play'), 'the round goes on');
  await karteOeffnen(page, (await alleKarten(page)).find((k) => k.item === 'studio:read'));
  const rec = await page.locator('#recorder .info-btn').count();
  if (rec) { await hilfe(page, '#recorder .info-btn', 'Recording yourself'); await page.locator('#helpClose').click(); }
  await page.locator('#studioBack').click();
  await page.locator('#subjectBack').click().catch(() => {});
  await page.evaluate(() => { window.print = () => {}; });
  await page.locator('#sheetBtn').click();
  await hilfe(page, '#sheetDlg .info-btn', 'Practice sheet');
  await page.locator('#helpClose').click();
  assert.ok(await page.isVisible('#sheetDlg'), 'back in the sheet dialog');
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('grown-ups area: every section has ⓘ with a German explanation; no guide jump (would log out)', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await elternOeffnen(page);
  const infos = async () => page.$$eval('#aboutBody .info-btn', (b) => b.map((x) => x.dataset.help));
  assert.equal(await page.locator('#pSummary,[data-help="overview"]').count(),0,'approved duplicate summary and its button removed');await page.locator('[data-psubj="maths"]').click();assert.equal(await page.locator('.pquest [data-part=guide]').count(),await page.locator('.pquest').count(),'per-Quest guidance remains reachable');assert.equal(await page.locator('.pquest .pbasis').count(),0,'no invented data for empty topics');await page.locator('#pBack').click();
  await elternSeite(page, 'support');
  assert.equal(await page.locator('[data-faq="support"] ol > li').count(),5,'all guidance content moved into the full support answer');assert.match(await page.locator('[data-faq="support"]').innerText(),/Unser Vorschlag[\s\S]*Tipps zum Thema finden Sie in der Quest unter „So können Sie Ihrem Kind helfen“/);const keys = await infos();
  // ? help (B2): the guide
  await elternSeite(page, 'app');
  keys.push(...(await infos()));
  // ⚙ settings (B1): the child's settings and "about the app" with the version
  await elternSeite(page, 'settings');keys.push(...await infos());await elternSeite(page,'extras');keys.push(...await infos());await elternSeite(page,'reminder');keys.push(...await infos());
  await elternSeite(page, 'aboutapp');
  keys.push(...(await infos()));
  await elternSeite(page,'sheets');keys.push(...await infos());await elternSeite(page,'extras');
  for (const k of ['calendar', 'storycap', 'profile', 'version', 'sheets']) assert.ok(keys.includes(k), 'info at ' + k);
  const t = await hilfe(page, '#aboutBody .info-btn[data-help="storycap"]', 'Pisolala-Geschichten');
  assert.match(t, /spannend/);
  assert.equal(await page.isVisible('#helpGuide'), false);
  await page.locator('#helpClose').click();
  assert.ok(await page.locator('#parentClose').count(), 'still in the grown-ups area');
  await elternSeite(page,'settings');
  assert.match(await hilfe(page,'#aboutBody .info-btn[data-help="profile"]','Profilangaben'),/Die Angaben liegen nur auf diesem Gerät\./);
  await page.locator('#helpClose').click();await elternMenueAktion(page,'[data-plang="en"]');
  const localProfile=await hilfe(page,'#aboutBody .info-btn[data-help="profile"]','Profile details');assert.match(localProfile,/Stored only on this device\./);assert.doesNotMatch(localProfile,/sync across/);await page.locator('#helpClose').click();
  assert.deepEqual(fehler, []);
  await ctx.close();
});
