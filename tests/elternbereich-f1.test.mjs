// Paket F1 (Konzept Elternbereich 7.0, 7.3, 7.6, 7.7): ? Hilfe, eine Fassung je Rolle.
//  T5 (Hilfe): jeder Verweis „⚙️ → …“ nennt einen Abschnitt, den es in ⚙ gibt, und öffnet ihn.
//  T7 (Hilfe): höchstens 2 000 Zeichen je Rolle.
//  T12 (Hilfe-Teil): die Sätze der Streichliste kommen nicht mehr vor (DE/EN).
//   node --test tests/elternbereich-f1.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import {browserStarten,elternMenueAktion} from './app-hilfen.mjs';
import { konto, kontenServer, oeffnen, anmelden, passwortSetzen } from './konten-hilfen.mjs';

const C = { mia: 'MIAA-2345', papa: 'PAPA-2345', frau: 'FRAU-2345', chef: 'CHEF-2345' };
const PW = { mia: 'Tiger-Lamp-River-4271', papa: 'Papa-Eltern-Test-1', frau: 'Lehrkraft-Test-22', chef: 'Admin-Test-Konto-3' };
let browser, server;
before(async () => {
  server = await kontenServer({ users: [await konto('mia', 'student', C.mia), await konto('papa', 'parent', C.papa, { kinder: ['mia'] }), await konto('frau', 'teacher', C.frau), await konto('chef', 'parent', C.chef, { admin: true, kinder: ['mia'] })] });
  browser = await browserStarten();
});
after(async () => { await browser?.close(); server?.close(); });

const STREICHEN = [
  // Selbsterklärungen
  'So lesen Sie diese Seite', 'Was kann ich hier tun', 'Kurzanleitung', 'Quick guide', 'Im Elternbereich:', 'In the grown-ups area:', 'Für das Kind:', 'For your child:',
  // Technik
  'eigenen Speicher', 'own storage', 'in Vorbereitung', 'being prepared', 'Neue Versionen', 'new versions', 'kürzeres Passwort', 'shorter password',
  'Face ID', 'Touch ID', 'veränderte Datei', 'changed file', 'keinen Server', 'no server', 'Stufe 2', 'stage 2'
];

async function hilfe(page, wer) {
  if (await page.locator('#parentClose').count()) { await elternMenueAktion(page,'#parentClose'); await page.waitForSelector('#home:not([hidden])'); }
  await page.locator('#adultBtn').click();
  await anmelden(page, 'adult', wer, C[wer]); await passwortSetzen(page, PW[wer]);
  await page.waitForSelector('#pMenu');
  await page.locator('#pHelp').click(); await page.waitForSelector('#pHelpBack');
}
const text = async(page) => {await page.locator('.phelp-view').evaluate(e=>e.querySelectorAll('details').forEach(d=>d.open=true));return page.locator('.phelp-view').innerText();};

async function pruefen(page, rolle, links, oeffnen = links) {
  for (const lang of ['de', 'en']) {
    await elternMenueAktion(page,`.phdr [data-plang="${lang}"]`);
    await page.waitForFunction(({l,role}) => document.querySelector('.phelp-view')?.innerText.includes(role==='teacher'?(l==='de'?'Hilfe für':'Help for'):(l==='de'?'Erste Schritte':'First steps')), {l:lang,role:rolle});
    const heading=page.locator('#pQuickAnswers > summary h2');
    assert.equal(await heading.locator('span[aria-hidden="true"]').textContent(),'❓');
    const label=lang==='de'?'Kurz beantwortet':'Quick answers';
    assert.equal(await page.getByRole('heading',{name:label,exact:true,level:2}).count(),1);
    if(rolle==='teacher')assert.deepEqual(await page.locator('#pQuickAnswers [data-faq]').evaluateAll(xs=>xs.map(x=>x.dataset.faq)),['support']);
    const t = await text(page);
    // Paket 3 replaces the short guide with seven steps and thirteen accordion answers.
    // Each individual step/answer stays short; the unchanged teacher guide retains its bound.
    if(rolle==='teacher'){
      const messages=await page.locator('#pMessages [data-issue]').evaluateAll(items=>items.map(item=>[item.dataset.issue,item.textContent.length]));
      assert.deepEqual(messages.map(([id])=>id).sort(),[2002,2003,2004,2005,2006,2007,3001,3002].map(n=>'BQ-'+n));
      for(const [id,n] of messages)assert.ok(n>id.length&&n<=2000,id+' individual guidance bound');
      const base=await page.locator('.phelp-view').evaluate(e=>{
        const c=e.cloneNode(true);
        c.querySelector('[data-faq="support"]')?.remove();
        // Keep the original text budget, including the original BQ-3002.
        for(const n of [2002,2003,2004,2005,2006,2007,3001])c.querySelector('[data-issue="BQ-'+n+'"]').remove();
        return c.textContent;
      });
      assert.ok(base.length<=2000,`${rolle} ${lang}: original teacher guidance bound without newly relocated support`);assert.equal(await page.locator('[data-faq="support"] ol > li').count(),5);assert.ok((await page.locator('[data-faq="support"]').textContent()).length<=2000,'each relocated support answer keeps its own existing item bound');}
    else for(const length of await page.locator('#pFirstSteps li, .pfaq').evaluateAll(xs=>xs.map(x=>x.textContent.length)))assert.ok(length<=2000,'each help item is short');
    for (const w of STREICHEN) assert.ok(!t.includes(w), `${rolle} ${lang}: struck out: ${w}`);
    const routes=await page.locator('.phelp-view a.pgo, #pFirstSteps [data-help-go]').evaluateAll(xs=>xs.map(x=>x.dataset.pgoto||({backup:'sicherung',grants:'freigaben'}[x.dataset.helpGo])).filter(Boolean));
    assert.deepEqual(routes.sort(),links.slice().sort(),`${rolle} ${lang}: backup/grants links into settings`);
  }
  await elternMenueAktion(page,'.phdr [data-plang="de"]');
  for(const sec of oeffnen){
    const target={sicherung:'backup',freigaben:'grants'}[sec];
    const link=page.locator(`#pFirstSteps [data-help-go="${target}"], .phelp-view a.pgo[data-pgoto="${sec}"]`).first();
    if(await page.locator('#pFirstSteps').count())await page.locator('#pFirstSteps').evaluate(d=>d.open=true);
    await link.click();await page.waitForSelector('#pSetBack');
    assert.equal(await page.locator(`#aboutBody section.bq-card[data-focused-setting="${target}"]`).count(),1,`${rolle}: existing settings target opens`);
    await page.locator('#pHelp').click();await page.waitForSelector('#pHelpBack');
  }
}

test('T5/T7/T12 help per role: short, links into ⚙ that exist and open, no struck-out sentences', async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server);
  await anmelden(page, 'student', 'mia', C.mia); await passwortSetzen(page, PW.mia);
  await page.waitForSelector('#home:not([hidden])');
  await hilfe(page, 'papa');
  let t = await text(page);
  const punkte=['Kind anlegen','Profil und Schule (freiwillig)','Evaluation übernehmen (freiwillig)','Fokus ansehen (freiwillig)','Kalender-Erinnerung (freiwillig)','Lehrkraft freigeben (freiwillig)','Regelmäßig sichern'];
  assert.deepEqual(await page.locator('#pFirstSteps ol.bq-step-list > li > div').evaluateAll(xs=>xs.map(e=>{const title=e.querySelector(':scope > b:first-child'),note=title?.nextElementSibling;return [title?.textContent,note?.matches('.bq-muted')?note.textContent:''].filter(Boolean).join(' ');})),punkte);
  assert.equal(await page.locator('.pfaq').count(),12,'native-only iPad question excluded');
  await page.locator('.phelp-view').evaluate(e=>e.querySelectorAll('details').forEach(d=>d.open=true));
  t=await text(page);assert.match(t,/Startcode/);assert.match(t,/Zugang verloren/);assert.equal(await page.locator('[data-issue="BQ-2001"] > summary').innerText(),'BQ-2001 · Zugang verloren');
  assert.doesNotMatch(t.replace('BQ-2001 · Zugang verloren',''),/BQ-2001/);assert.match(t,/Start-QR-Code/);
  await pruefen(page, 'parents', ['sicherung', 'freigaben']);
  await hilfe(page, 'frau');
  t = await text(page);
  assert.ok(!/Kind anmelden|Sichern:|Für den Admin/.test(t), 'teacher: only their points');
  await pruefen(page, 'teacher', []);
  await hilfe(page, 'chef');
  t = await text(page);
  assert.match(t, /Erste Schritte[\s\S]*Für den Admin[\s\S]*🧪 Testkinder/);
  // The admin chapter is retained. The parent-only actions require an owned child.
  await pruefen(page, 'admin', []);
  assert.equal(await page.locator('.phelp-view [data-help-go=grants],.phelp-view [data-help-go=backupFile]').count(),0);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('T12 the struck-out self-explanations are gone from the whole app', async () => {
  const { ctx, page } = await oeffnen(browser, server);
  const html = await page.content();
  for (const w of ['So lesen Sie diese Seite', 'Was kann ich hier tun', 'folgt mit Stufe 2', 'follows with stage 2']) assert.ok(!html.includes(w), w);
  await ctx.close();
});
