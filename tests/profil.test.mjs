// S9 (30.10.): "My profile" bundles name, birthday and emoji. Real clicks and visibility checks only.
//   node --test tests/profil.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import {schriftenEinsetzen,schriftenLesen} from '../werkzeug/schriften.mjs';
import { appServer, browserStarten, appOeffnen, elternOeffnen, elternSeite } from './app-hilfen.mjs';

let browser, server;
before(async () => { server = await appServer({anpassen:h=>schriftenEinsetzen(h,schriftenLesen(new URL('../',import.meta.url).pathname))}); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });

const lies = (page, k) => page.evaluate((key) => localStorage.getItem('bq2_' + key), k);
const imBild = (page, sel) => page.$eval(sel, (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth; });

const GERAETE = [
  ['iPhone SE', { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true }],
  ['Smartphone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
  ['iPad', { viewport: { width: 810, height: 1080 }, isMobile: true, hasTouch: true }],
  ['Laptop', { viewport: { width: 1366, height: 768 } }]
];

for (const [name, kontext] of GERAETE) {
  test(`${name}: profile button visible at start, dialog fully on screen, save shows one confirmation`, async () => {
    const { ctx, page, fehler } = await appOeffnen(browser, server.url, kontext);
    // Check the actual embedded product fonts, including clipping inside the modal.
    await page.evaluate(()=>document.fonts.ready);
    const anfragen = [];
    page.on('request', (r) => { if (!r.url().startsWith(server.url)) anfragen.push(r.url()); });
    assert.ok(await imBild(page, '#profileBtn'), 'profile button in view without scrolling');
    await page.locator('#profileBtn').click();
    for (const sel of ['#pfName', '#pfLast', '#pfDay', '#pfMonth', '#pfEmojis', '#pfClose', '#pfSave']) assert.ok(await imBild(page, sel), sel + ' fully on screen');
    for(const sel of ['#pfClose','#pfSave'])assert.ok(await page.locator(sel).evaluate(e=>{const r=e.getBoundingClientRect(),d=document.querySelector('#profileDlg').getBoundingClientRect();return r.top>=d.top&&r.bottom<=d.bottom;}),sel+' is inside the visible modal, not clipped');
    const ueber = await page.$eval('#profileDlg', (d) => d.scrollWidth - d.clientWidth);
    assert.ok(ueber <= 0, 'no horizontal overflow: ' + ueber);
    const klein = await page.$$eval('#profileDlg button, #profileDlg select, #profileBtn', (b) => b.filter((x) => { const r = x.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).map((x) => x.id || x.textContent));
    assert.deepEqual(klein, []);
    await page.fill('#pfName', 'Alex');
    await page.selectOption('#pfDay', '05');
    await page.selectOption('#pfMonth', '07');
    await page.locator('#pfEmojis button').nth(2).click();
    await page.locator('#pfSave').click();
    assert.equal(await page.isVisible('#profileDlg'), false, 'dialog closed');
    assert.equal(await page.locator('#savedNote:visible').count(), 1);
    assert.ok(await imBild(page, '#savedNote'), 'confirmation in view');
    assert.equal(await lies(page, 'name'), '"Alex"');
    assert.equal(await lies(page, 'birthday'), '"07-05"');
    assert.equal(await lies(page, 'emoji'), '"🦁"');
    assert.equal(await page.textContent('#profileName'), 'Alex');
    assert.equal(await page.textContent('#profileEmoji'), '🦁');
    assert.deepEqual(anfragen, []);
    assert.deepEqual(fehler, []);
    await ctx.close();
  });
}

test('existing name and birthday are pre-filled; Close and Save without change keep storage byte-identical', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await page.evaluate(() => { localStorage.setItem('bq2_name', '"Alex"'); localStorage.setItem('bq2_birthday', '"03-14"'); });
  await page.reload(); await page.waitForSelector('#home h1');
  assert.equal(await page.textContent('#profileName'), 'Alex');
  await page.locator('#profileBtn').click();
  assert.equal(await page.inputValue('#pfName'), 'Alex');
  assert.equal(await page.inputValue('#pfDay'), '14');
  assert.equal(await page.inputValue('#pfMonth'), '03');
  await page.locator('#pfClose').click();
  assert.equal(await page.isVisible('#profileDlg'), false);
  const vorher = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).filter(([k]) => k.startsWith('bq2_')).sort()));
  await page.locator('#profileBtn').click();
  await page.locator('#pfSave').click();
  const nachher = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).filter(([k]) => k.startsWith('bq2_')).sort()));
  assert.equal(nachher, vorher);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('birthday: "—" removes it, half a date or a non-existent day is not saved', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url);
  await page.evaluate(() => localStorage.setItem('bq2_birthday', '"03-14"'));
  await page.locator('#profileBtn').click();
  await page.selectOption('#pfDay', '');
  await page.locator('#pfSave').click();
  assert.ok(await page.isVisible('#profileDlg'), 'half a date: dialog stays open');
  assert.match(await page.textContent('#pfMessage'), /day and a month/);
  await page.selectOption('#pfDay', '31'); await page.selectOption('#pfMonth', '02');
  await page.locator('#pfSave').click();
  assert.match(await page.textContent('#pfMessage'), /does not exist/);
  assert.equal(await lies(page, 'birthday'), '"03-14"');
  await page.selectOption('#pfDay', ''); await page.selectOption('#pfMonth', '');
  await page.locator('#pfSave').click();
  assert.equal(await lies(page, 'birthday'), null);
  await ctx.close();
});

// Peter, 04.11. (task "Name und Geburtsdatum"): last name and the year of birth are added - so a teacher with a grant can
// tell children with the same first name apart. Still no age field. Peter, 05.11. (task "Schule und Klasse"): grade, class
// and school get their own small dialog "My school" (tests/schule-klasse.test.mjs) - in "My profile" only the button to it.
test('data minimisation: exactly first name, last name, birthday (day and month only), emoji; no age field; school only behind its own button; old controls are gone', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url);
  assert.equal(await page.locator('#bdayBtn').count(), 0);
  assert.equal(await page.locator('#playerName').count(), 0);
  await page.locator('#profileBtn').click();
  assert.equal(await page.locator('#profileDlg input[type="text"]').count(), 2);
  assert.equal(await page.locator('#profileDlg select').count(), 2);
  const text = await page.textContent('#profileDlg');
  assert.ok(!/\bage\b|class|grade/i.test(text), text);
  assert.equal(text.split('school').length - 1, 1, 'only the button "My school"');
  assert.equal((await page.textContent('#pfSchool')).trim(), '🏫 My school');
  assert.equal(text.split('This stays on this device.').length - 1, 1);
  assert.equal(await page.locator('#pfEmojis button').count(), 12);
  await ctx.close();
});

test('stored birth year is erased; last name is independent and leap-day birthdays need no year', async () => {
 const {ctx,page,fehler}=await appOeffnen(browser,server.url);await page.evaluate(()=>localStorage.setItem('bq2_birthday','"2017-03-14"'));await page.reload();await page.waitForSelector('#home h1');assert.equal(await lies(page,'birthday'),'"03-14"');await page.locator('#profileBtn').click();assert.equal(await page.locator('#pfYear').count(),0);assert.equal(await page.inputValue('#pfDay'),'14');assert.equal(await page.inputValue('#pfMonth'),'03');await page.selectOption('#pfDay','29');await page.selectOption('#pfMonth','02');await page.fill('#pfLast','  Becker  ');await page.locator('#pfSave').click();assert.equal(await lies(page,'birthday'),'"02-29"');assert.equal(await lies(page,'lastName'),'"Becker"');await page.locator('#profileBtn').click();await page.fill('#pfLast','');await page.locator('#pfSave').click();assert.equal(await lies(page,'lastName'),null);assert.equal(await lies(page,'birthday'),'"02-29"');assert.deepEqual(fehler,[]);await ctx.close();
});

test('birthday party with the year: two days before a countdown, on the day the wish with the name', async () => {
  for (const [zeit, text] of [['2026-10-31T09:00:00', /coming in 2 days/], ['2026-11-02T09:00:00', /Happy birthday, Alex/]]) {
    const { ctx, page } = await appOeffnen(browser, server.url, { zeit });
    await page.evaluate(() => { localStorage.setItem('bq2_birthday', '"2017-11-02"'); localStorage.setItem('bq2_name', '"Alex"'); localStorage.setItem('bq2_lastName', '"Becker"'); });
    await page.reload(); await page.waitForSelector('#home h1');
    assert.match(await page.textContent('#homeNote'), text, zeit);
    assert.equal(await page.textContent('#profileName'), 'Alex', 'the child sees its first name as before');
    await ctx.close();
  }
});

test('parents add last name with day/month birthday in the grown-ups area; a half date is refused; the name is shown as text', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await page.evaluate(() => { localStorage.setItem('bq2_name', '"Alex"'); localStorage.setItem('bq2_birthday', '"03-14"'); });
  await page.reload(); await page.waitForSelector('#home h1');
  await elternOeffnen(page);
  await elternSeite(page, 'settings');
  if(!await page.locator('.pprofile-edit').evaluate(d=>d.open))await page.locator('.pprofile-edit > summary').click();
  assert.equal(await page.inputValue('#ppFirst'), 'Alex');
  assert.deepEqual([await page.inputValue('#ppDay'),await page.inputValue('#ppMonth')],['14','03']);assert.equal(await page.locator('#ppYear').count(),0);
  await page.selectOption('#ppMonth', '');
  await page.locator('#pProfileForm button[type="submit"]').click();
  assert.match(await page.textContent('#pProfileMsg'), /Tag und Monat/);
  assert.equal(await lies(page, 'birthday'), '"03-14"');
  await page.selectOption('#ppMonth', '03'); await page.fill('#ppLast', 'Bé"cker<b>');
  await page.locator('#pProfileForm button[type="submit"]').click();
  assert.equal(await lies(page, 'birthday'), '"03-14"');
  assert.equal(await lies(page, 'lastName'), JSON.stringify('Bé"cker<b>'));
  const t = await page.textContent('#aboutBody');
  assert.ok(t.includes('Alex Bé"cker<b>') && t.includes('14.03.') && !t.includes('2017'), 'shown with name, last name and the full date');
  assert.equal(await page.locator('#aboutBody b b').count(), 0, 'never as HTML');
  if(!await page.locator('.pprofile-edit').evaluate(d=>d.open))await page.locator('.pprofile-edit > summary').click();
  assert.equal(await page.inputValue('#ppLast'), 'Bé"cker<b>', 'as a value, not cut at the quote');
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('name is shown as text, never as HTML', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url);
  await page.locator('#profileBtn').click();
  await page.fill('#pfName', '<b>x');
  await page.locator('#pfSave').click();
  assert.equal(await page.textContent('#profileName'), '<b>x');
  assert.equal(await page.locator('#profileName b').count(), 0);
  await ctx.close();
});

test('parents clear profile fields separately without removing learning or school data', async () => {
 const {ctx,page,fehler}=await appOeffnen(browser,server.url);await page.evaluate(()=>{for(const[k,v]of Object.entries({name:'Alex',lastName:'Becker',birthday:'2017-11-02',emoji:'🦊',total:12,ev:{round:[['2026-10-28',2,1]]}}))localStorage.setItem('bq2_'+k,JSON.stringify(v));});await page.reload();await elternOeffnen(page);await elternSeite(page,'settings');assert.equal(await page.locator('#profileDelete').count(),0);if(!await page.locator('.pprofile-edit').evaluate(d=>d.open))await page.locator('.pprofile-edit > summary').click();await page.fill('#ppFirst','');await page.fill('#ppLast','');await page.selectOption('#ppDay','');await page.selectOption('#ppMonth','');await page.locator('[data-select-field=ppEmoji][data-select-value=""]').click();await page.locator('#pProfileForm button[type="submit"]').click();assert.equal(await lies(page,'name'),'""');for(const k of ['lastName','birthday','emoji'])assert.equal(await lies(page,k),null,k);assert.equal(await lies(page,'total'),'12');assert.equal(await lies(page,'ev'),'{"round":[["2026-10-28",2,1]]}');assert.deepEqual(fehler,[]);await ctx.close();
});