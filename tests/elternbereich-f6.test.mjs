import {compactHelp,openHelpSection} from './bq-417-hilfe.mjs';
import {elternSeite,elternMenueAktion,browserStarten} from './app-hilfen.mjs';
// Paket F6 (Konzept Elternbereich 7.0, 7.6, 7.9): Schlussdurchgang. Erfundene Schuldaten, keine echten.
//  Gesammelt wird der sichtbare Text aller Elternseiten (Übersicht, alle Fächer, alle Kapitel, ⚙ mit allen Abschnitten,
//  ? Hilfe) und aller ⓘ-Texte, je Sprache.
//  T5:  jeder Ortsname in „…“ mit Symbol (📖 ⚙️ 💡 🎯 🔐 💾 🤝 🏫 👧 🛠 ℹ️ 📄) in Hilfe- und ⓘ-Texten sowie der symbolfreie Hilfetitel sind auf den Seiten sichtbar.
//  T12: die Sätze der Streichliste kommen nicht vor (Kennungen und Prüfwerte nur im Datenschutz).
//  T17: keine Zeitwörter; Lücken-Fortschritt in Aufgaben. Dazu: Konkrete Aktivität in der Übersicht; „?“ gedrückt lesbar.
//   node --test tests/elternbereich-f6.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';

import { konto, kontenServer, oeffnen, anmelden, passwortSetzen } from './konten-hilfen.mjs';

const C = { mia: 'ABCD-EFGH', papa: 'PAPA-2345' };
const tag = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);
const txt = (de, en) => ({ de, en });
const SCHULE = { version: 1, kinder: { mia: { asOf: tag(-1), tasks: [
  { day: tag(-20), area: 'math', title: 'Check B', std: { 'M-N1': 'RS' }, quests: ['numbers'], focusNext: [], good: txt('b', 'b'), next: txt('', '') },
  { day: tag(-5), area: 'science', title: 'Forces', std: { 'S-F1': 'M' }, quests: ['forces'], focusNext: ['forces'], good: txt('c', 'c'), next: txt('Begründen.', 'Explain.') }
] } } };
let browser, server;
before(async () => {
  server = await kontenServer({ users: [await konto('mia', 'student', C.mia), await konto('papa', 'parent', C.papa, { kinder: ['mia'] })] }, { schule: SCHULE });
  browser = await browserStarten();
});
after(async () => { await browser?.close(); server?.close(); });

const ZEIT = /\b(fällig\w*|Rückstand|verpasst\w*|overdue|behind|im Verzug)\b/i;
const STREICHEN = ['So lesen Sie diese Seite', 'Was kann ich hier tun', 'Kurzanleitung', 'Quick guide', 'eigenen Speicher', 'own storage', 'in Vorbereitung', 'being prepared',
  'Neue Versionen lädt', 'loads new versions', 'kürzeres Passwort', 'shorter password', 'Face ID', 'Touch ID', 'veränderte Datei', 'changed file', 'mit Stufe 2', 'with stage 2',
  'Einzelheiten stehen im Elternbereich', 'die Eltern legen fest, welche Themen'];
const NUR_DATENSCHUTZ = ['Prüfwert', 'check value', 'zufälligen Kennung', 'random ID'];
const ID = (n) => server.konten.users.find((u) => u.user === n).id;

/** visible text of every grown-ups page and every ⓘ, in the current language */
async function allesSammeln(page,lang) {
  const de=lang==='de';
  const targets={
    sheets:[['school','h1','Evaluations'],['sheets','#pPracticeSheets > h2',de?'Übungsblätter':'Practice sheets']],
    school:[['school','#pEvaluations > h1','Evaluations']],
    settings:[['storycap','.bq-setting-toggle strong',de?'Pisolala-Geschichten':'Pisolala stories'],
              ['calendar','h2',de?'Kalender-Erinnerung':'Calendar reminder']],
    about:[['version','#versionInfo',de?'Big Quest-Version':'Big Quest version']]
  };
  const seiten = [], infos = [], entries=[], hilfetitel = new Set();
  const auf = () => page.evaluate(() => document.querySelectorAll('#aboutBody details').forEach((d) => { d.open = true; }));
  const infosLesen = async (scene) => {
    const expected=targets[scene]??[];
    const keys=await page.locator('#aboutBody .info-btn').evaluateAll(xs=>xs.map(x=>x.dataset.help));
    assert.deepEqual(keys.sort(),expected.map(([key])=>key).sort(),scene);
    for(const [key,parent,title] of expected){
      const entry=scene+'/'+key, origin=page.url();
      const button=page.locator(`#aboutBody ${parent} > .info-btn[data-help="${key}"]`);
      assert.equal(await button.count(),1,entry);
      assert.equal(await button.isVisible(),true,entry);
      await button.click();
      const dialog=page.locator('#helpDlg[open]');
      assert.equal(await dialog.locator('#helpTitle').innerText(),title,entry);
      assert.ok((await dialog.locator('#helpText').innerText()).trim(),entry);
      infos.push(await dialog.innerText());
      await dialog.locator('#helpClose').click();
      assert.equal(await dialog.count(),0,entry);
      assert.equal(page.url(),origin,entry);
      assert.equal(await button.isVisible(),true,entry);
      assert.equal(await button.evaluate(e=>document.activeElement===e),true,entry);
      entries.push(entry);
    }
  };
  if (await page.$('#pBack')) await page.locator('#pBack').click();
  await auf(); seiten.push(await page.locator('#aboutBody').innerText()); await infosLesen();
  for (const f of await page.locator('[data-psubj]').evaluateAll((b) => b.map((x) => x.dataset.psubj))) {
    await page.locator(`[data-psubj="${f}"]`).click(); await page.waitForSelector('#pBack');
    await auf(); seiten.push(await page.locator('#aboutBody').innerText()); await infosLesen();
    for (const title of await page.locator('.phelpq > summary > span > span:first-child').allInnerTexts()) {
      hilfetitel.add(title.trim());
    }
    await page.locator('#pBack').click(); await page.waitForSelector('#pBack', { state: 'detached' });
  }
  await elternSeite(page,'concept');await auf();const conceptPrivacy=await page.locator('[data-parent-concept] > details').filter({has:page.locator(':scope > summary h2',{hasText:/^(Datenschutz|Privacy)$/})}).innerText();seiten.push((await page.locator('#aboutBody').innerText()).replace(conceptPrivacy,''));await infosLesen();await elternSeite(page,'home');
  for(const view of ['sheets','school']){await elternSeite(page,view);await auf();seiten.push(await page.locator('#aboutBody').innerText());await infosLesen(view);
    if(view==='sheets'){
      assert.equal(await page.locator('.pfmode .info-btn').count(),0);
      assert.equal(await page.locator('.pfmode #pPracticeManual[data-parent-manual="practice-focus"]').isVisible(),true);
    }
  }await elternSeite(page,'home');
  await elternMenueAktion(page,'#pSettings'); await page.waitForSelector('#pSetBack');
  await auf();
  seiten.push(await page.locator('#aboutBody').innerText());await infosLesen('settings');
  await elternMenueAktion(page,'#pAbout');await page.locator('[data-about-toggle="privacy"]').click();await page.locator('[data-about-toggle="imprint"]').click();await page.locator('[data-about-toggle="notice"]').click();
  const datenschutz=await page.locator('#pAbout-privacy').innerText();seiten.push((await page.locator('#aboutBody').innerText()).replace(datenschutz,''));await infosLesen('about');
  await page.locator('#pHelp').click(); await page.waitForSelector('#pHelpBack');
  await compactHelp(page);
  await openHelpSection(page,'pFirstSteps');
  await openHelpSection(page,'pLearnMore');
  await auf();seiten.push(await page.locator('#aboutBody').innerText());
  const hilfe = await page.locator('.phelp-view').innerText();
  // 044 removed the quoted destination from the reachable focus Info.
  // Read the two visible help links and verify the actual destination.
  const step=page.locator('#pFirstSteps a[data-help-go="practice"]');
  const faq=page.locator('[data-faq="selection"] a[data-help-go="practice"]');
  const label=await step.innerText(), heading=await faq.innerText();
  assert.equal(label,de?'Aufgabensteuerung ›':'Practice settings ›');
  assert.equal(heading,de?'Evaluations & Aufgabensteuerung':'Evaluations & Practice Settings');
  const practice=label.slice(0,-2);
  for(const a of [step,faq])assert.equal((await a.getAttribute('href')).split('?')[0],'#eltern/steuerung');
  await step.click();
  await page.locator('.pfmode #pPracticeManual').waitFor();
  assert.equal(new URL(page.url()).hash.split('?')[0],'#eltern/steuerung');
  assert.equal(await page.locator('.pfmode > .bq-row > h2').innerText(),practice);
  assert.equal(await page.locator('#pPracticeBack').evaluate(e=>e.parentElement.nextElementSibling.firstChild.textContent.trim()),heading);
  await elternSeite(page,'home'); await page.waitForSelector('#pHelpBack', { state: 'detached' });
  assert.deepEqual(entries.sort(),['about/version','school/school','settings/calendar','settings/storycap','sheets/school','sheets/sheets']);
  return { seiten: seiten.join('\n'), infos, hilfe, hilfetitel, datenschutz, practice, heading };
}

test('T5/T12/T17 final pass over all grown-ups texts (DE/EN); activity summary once; pressed ? readable', async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server);
  await anmelden(page, 'student', 'mia', C.mia); await passwortSetzen(page, 'Tiger-Lamp-River-4271');
  await page.waitForSelector('#home:not([hidden])');
  const v = (skill, n, t) => Array.from({ length: n }, (_, i) => ({ day: tag(-t[i % t.length]), skill, level: 2, attempt: 1, ok: true, help: false }));
  const f = v('forces', 12, [1, 2, 3, 4]);
  await page.evaluate(([id, d]) => { for (const [k, x] of Object.entries(d)) localStorage.setItem('bq2_' + id + '__' + k, JSON.stringify(x)); }, [ID('mia'), { attempts: v('numbers', 3, [1, 2, 3]).concat(f), ev: { numbers: v('numbers', 3, [1, 2, 3]).map(x => [x.day, 2, 1]), forces: f.map((x) => [x.day, 2, 1]) } }]);
  await page.locator('#adultBtn').click();
  await anmelden(page, 'adult', 'papa', C.papa); await passwortSetzen(page, 'Moon-Glass-Paper-8812');
  await page.waitForSelector('#pMenu');
  for (const lang of ['de', 'en']) {
    await elternMenueAktion(page,`.phdr [data-plang="${lang}"]`);
    const { seiten, infos, hilfe, hilfetitel, datenschutz, practice, heading } = await allesSammeln(page,lang);
    const alles = seiten + '\n' + infos.join('\n');
    assert.equal(infos.length,6, `${lang}: ⓘ texts collected (${infos.length})`);
    // T17
    const z = alles.match(ZEIT); assert.equal(z, null, `${lang}: time word: ${z && z[0]}`);
    assert.match(alles, lang === 'de' ? /die nächsten \d+ Aufgaben auf Klassenniveau im ersten Versuch ohne Hilfe richtig/ : /next \d+ grade-level questions correctly on the first try without help/, `${lang}: gap progress in tasks`);
    // T12
    for (const w of STREICHEN) assert.ok(!alles.includes(w), `${lang}: struck out: ${w}`);
    for (const w of NUR_DATENSCHUTZ) assert.ok(!alles.includes(w), `${lang}: only in privacy: ${w}`);
    assert.ok(NUR_DATENSCHUTZ.some((w) => datenschutz.includes(w)), `${lang}: … and there it is`);
    // T5: find the quoted destinations, including the quest help heading without an icon.
    const orte = [...(hilfe + '\n' + infos.join('\n')).matchAll(/[„“]((?:📖|⚙️|💡|🎯|🔐|💾|🤝|🏫|👧|🛠|ℹ️|📄|So können Sie |How you can help |Aufgabensteuerung|Practice settings)[^“”„]*?)(?:\s→[^“”]*)?[“”]/g)].map((m) => m[1].trim());
    // #477 N01-04: require a real title from a quest, not just another match in the help page itself.
    const expected = lang === 'de' ? 'So können Sie Ihrem Kind helfen' : 'How you can help your child';
    assert.deepEqual([...hilfetitel], [expected]);
    assert.ok(hilfe.includes(lang === 'de' ? '„' + expected + '“' : '“' + expected + '”'));
    assert.doesNotMatch(hilfe, /💡 (So helfen Sie|How you can help)/);
    assert.ok(orte.includes(expected));
    const settings=lang==='de'?'Aufgabensteuerung':'Practice settings';
    orte.push(practice,heading);
    assert.ok(orte.includes(settings));
    assert.ok(!orte.includes('🎯 '+settings));
    assert.ok(orte.length >= 3, `${lang}: places found in help/ⓘ: ${orte.join(' | ')}`);
    for (const o of new Set(orte)) assert.ok(seiten.includes(o), `${lang}: place named in help/ⓘ exists: „${o}“; actual start: ${seiten.slice(0,800)}`);
  }
  await elternMenueAktion(page,'.phdr [data-plang="de"]');
  // A single activity summary replaces the generic success heading (#446).
  assert.equal(await page.locator('#pGlance .gl6date').count(),1);
  assert.doesNotMatch(await page.locator('#aboutBody').innerText(),/Das gelingt/);
  // pressed ? readable: white on blue
  await page.locator('#pHelp').click(); await page.waitForSelector('#pHelpBack');
  const farbe = await page.evaluate(() => getComputedStyle(document.querySelector('#pHelp')).color);
  assert.equal(farbe,await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--bq-ink').trim()).then(async token=>page.evaluate(token=>{const e=document.createElement('span');e.style.color=token;document.body.append(e);const c=getComputedStyle(e).color;e.remove();return c;},token)),'Help consumes the canonical normal-button ink');
  assert.deepEqual(fehler, []);
  await ctx.close();
});
