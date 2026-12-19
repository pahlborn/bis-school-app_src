import assert from 'node:assert/strict';
// Gemeinsame Werkzeuge fuer die Tests der Klartext-App (index.html).
//
// Zugang zu den Fragen: die App ruft an mehreren Stellen
// window.claude.hot.snapshot(() => state) auf (Rest aus der Claude-Vorschau).
// appOeffnen() setzt dort einen eigenen Empfaenger ein und bekommt so jede
// Runde samt Musterloesung, ohne dass die App dafuer geaendert werden muss.
//
// Klicks laufen direkt im Seitenkontext: Playwrights Wartelogik kostet je
// Klick mehrere hundert ms, bei ueber tausend Klicks pro Lauf zu viel. Ein
// gesperrter Knopf reagiert auf click() genauso wenig wie auf einen Finger.

import fs from 'node:fs/promises';
import { appLesen } from '../werkzeug/module.mjs';
import { testbauLeser } from './testbau-leser.mjs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';
import { WURZEL, QUELLEN } from '../werkzeug/bauen.mjs';

// bauart 'test' = with the stage-2 modules; anpassen(text) changes the page (e.g. a test hook)
// bauart 'test': the test build; then tests read and prepare the storage through testbauLeser (3b-2a, see there)
export async function appServer({ bauart = process.env.BQ_BAUART || 'live', anpassen } = {}) {
  const leser = bauart === 'test' ? testbauLeser : null;
  const inhalt = anpassen || leser ? (leser || ((h) => h))(anpassen ? anpassen(appLesen('utf8', { bauart })) : appLesen('utf8', { bauart })) : appLesen(null, { bauart });
  const server = http.createServer(async (req, res) => {
    if (req.url.split('?')[0] === '/styleguide/bausteine.css') {
      res.writeHead(200, { 'content-type': 'text/css; charset=utf-8' });
      return res.end(await fs.readFile(path.join(WURZEL, 'styleguide/bausteine.css')));
    }
    if (req.url.split('?')[0] !== '/') { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(inhalt);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  server.url = `http://127.0.0.1:${server.address().port}/`;
  return server;
}

// Loading a test page gets 90 s instead of 30 s (04.11.): with several sessions working on the same machine, page.goto
// sometimes took longer than 30 s and gave false red results. Real errors still show - only later.
export const LADEZEIT_MS = 90000;
// args: further Chromium switches (e.g. a fake camera for "Connect this device", task "Erstanmeldung per QR-Code")
export async function browserStarten({ args } = {}) {
  const pfad = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch({ ...(pfad ? { executablePath: pfad } : {}), ...(args ? { args } : {}) });
  const neu = browser.newContext.bind(browser);
  browser.newContext = async (opts) => { const ctx = await neu(opts); ctx.setDefaultNavigationTimeout(LADEZEIT_MS); return ctx; };
  return browser;
}

export async function appOeffnen(browser, url, kontextMitZeit = {}) {
  // zeit: feste Uhrzeit fuer die Seite (Mottozeiten, Geburtstag, Adventskalender)
  const { zeit, fixture, ...kontext } = kontextMitZeit;
  const ctx = await browser.newContext(kontext);
  await ctx.route('**/*', (r) => (r.request().url().startsWith(url) ? r.continue() : r.abort()));
  await ctx.addInitScript((fixture) => {
    window.claude = { hot: { snapshot(fn) { try { window.__bq = JSON.parse(JSON.stringify(fn())); } catch (e) { /* egal */ } } } };
    if(fixture) window.claude.hot.ready=fn=>fn({screen:'play',world:fixture.world,round:fixture.round,idx:0,stars:0,streak:0,results:fixture.round.map(()=>null)});
    window.AudioContext = undefined; window.webkitAudioContext = undefined; // kein Ton im Test
  }, fixture);
  const page = await ctx.newPage();
  if (zeit) await page.clock.setFixedTime(new Date(zeit));
  const fehler = [];
  page.on('pageerror', (e) => fehler.push(e.message));
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector(fixture?'#play:not([hidden])':'#home h1');
  return { ctx, page, fehler };
}

export const zustand = (page) => page.evaluate(() => window.__bq);

export const klick = async (page, sel) => {
 if(/#(?:pSettings|pPractice|parentClose)|data-plang/.test(sel))return elternMenueAktion(page,sel);
 return page.evaluate((s) => {
  const e = document.querySelector(s);
  if (!e) throw new Error('nicht gefunden: ' + s);
  e.click();
}, sel);};

export const sichtbar = (page, sel) => page.evaluate((s) => {
  const e = document.querySelector(s);
  return !!e && !e.hidden && !e.closest('[hidden]');
}, sel);

export const textAus = (html) => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/** Set up/unlock the parental UI with a deliberately non-secret test PIN. */
export async function elternOeffnen(page){
  await klick(page,'#aboutBtn');
  await klick(page,'#tabSheets');
  await page.fill('#parentPin','4826');
  if(await page.$('#parentPinAgain')) await page.fill('#parentPinAgain','4826');
  await page.locator('#parentForm button[type="submit"]').click();
  await page.waitForSelector('#pMenu');
}

/** Sections in ⚙ Settings (concept "Elternbereich" 5.5, B1); the guide ('app') is the ? help view (B2);
 *  all other chapters are on the overview. */
export const EINSTELLUNGEN = ['settings', 'extras','reminder', 'backup', 'grants', 'accounts', 'aboutapp', 'family', 'devices'];

/** Which view of the grown-ups area is open: 'settings' (⚙), 'help' (?) or null (overview / subject). */
export async function elternAnsicht(page) {
  if(await page.$('[data-parent-concept]'))return 'concept';
  if(await page.$('[data-parent-about]'))return 'aboutapp';
  if (await page.$('#pEvaluations')) return 'evaluations';
  if (await page.$('#pPracticeBack')) return 'practice';
  if (await page.$('#pSetBack')) return 'settings';
  if (await page.$('#pHelpBack')) return 'help';
  return null;
}
/** Open a view of the grown-ups area with real clicks: 'settings', 'help' or null (overview). */
export async function elternAnsichtOeffnen(page, ziel) {
  const jetzt=await elternAnsicht(page);if(jetzt===ziel)return;
  if(!ziel){const seen=new Set();while(true){
    const back=page.locator(':is(#pSetBack,#pHelpBack,#pPracticeBack,#pBack,#pAboutBack,#pConceptBack,#kBack,#pEvaluations [data-practice-go],[data-eval-page-frame] [data-eval-back]):visible').first();if(!await back.count())break;
    const before=await page.evaluate(()=>({href:location.href,entry:history.state?.bqReading||null,evaluationFrame:!!document.querySelector('[data-eval-page-frame]')})),key=JSON.stringify(before);if(seen.has(key))throw Error('parent Back did not advance to its actual origin');seen.add(key);
    await back.click();await page.waitForFunction(before=>location.href!==before.href||(history.state?.bqReading||null)!==before.entry||!!document.querySelector('[data-eval-page-frame]')!==before.evaluationFrame,before);
  }await page.waitForSelector('#pSetBack, #pHelpBack',{state:'detached'});return;}
  if(ziel==='evaluations'){await elternAnsichtOeffnen(page,'practice');await page.locator('[data-practice-link]').click();await page.waitForSelector('#pEvaluations');return;}
  if(ziel==='practice'){await elternMenueAktion(page,'#pPractice');await page.waitForSelector('#pPracticeBack');return;}
  await elternMenueAktion(page,ziel==='settings'?'#pSettings':'#pHelp');await page.waitForSelector(ziel==='settings'?'#pSetBack':'#pHelpBack');
}
/** Use the real header/menu before activating an action moved into that menu. */
export async function elternMenueAktion(page,selector,{touch=false}={}){const language=selector.match(/data-plang=[\"'](de|en)[\"']/)?.[1];if(language&&!await page.locator(selector).count()){const other=page.locator('.bq-parent-flag[data-plang="'+(language==='de'?'en':'de')+'"]');if(await other.count()===1)return;}const control=page.locator(selector).first(),activate=e=>touch?e.tap():e.click();await control.waitFor({state:'attached'});if(!await control.isVisible()&&await page.locator('#pMenu').count())await activate(page.locator('#pMenu'));await activate(control);}
/** Select an authorized child through the actual current popup; archived sources keep their native select. */
export async function elternKindWaehlen(page,option){if(await page.locator('#pKidTrigger').count()){await page.locator('#pKidTrigger').click();const value=typeof option==='string'?option:option.value;if(value)await page.locator('[data-parent-child="'+value+'"]').click();else await page.locator('#pKidPopup').getByRole('button',{name:option.label,exact:true}).click();}else await page.locator('#pKidSel').selectOption(option);}
/** Open existing native disclosures with actual keyboard-operable summary clicks. */
export async function detailsOeffnen(page, selector){
  const list=page.locator(selector);
  for(let i=0;i<await list.count();i++){
    const d=list.nth(i);
    const ancestors=await d.evaluateHandle(d=>{const a=[];for(let p=d.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS'&&!p.open)a.unshift(p);return a;});
    const props=await ancestors.getProperties();for(const h of props.values()){const el=h.asElement();if(el)await (await el.$(':scope > summary')).click();}await ancestors.dispose();
    if(!await d.evaluate(d=>d.open))await d.locator(':scope > summary').click();
  }
}
/** Grown-ups area: overview on top, chapters (school, sheets, support, concept) open in place; settings, backup,
 *  grants and "about the app" are in ⚙, the admin chapter stays on the overview; the guide ('app') is the ? help view. 'home' leaves a subject
 *  page or a view; every other chapter is opened with real clicks (⚙ first where needed, then its title). */
export async function toggleEvaluations(page){await elternSeite(page,(await elternAnsicht(page))==='evaluations'?'home':'school');}
export async function elternSeite(page, seite) {
  if(seite==='aboutapp'){await elternMenueAktion(page,'#pAbout');await page.waitForSelector('[data-parent-about]');return;}
  if(seite==='school'){await elternAnsichtOeffnen(page,'evaluations');return;}
  if(seite==='sheets'){await elternAnsichtOeffnen(page,'practice');return;}
  if (seite === 'home') {
    await elternAnsichtOeffnen(page, null);
    if (await page.$('#pBack')) await page.locator('#pBack').click();
    return;
  }
  if (seite === 'app') { await elternAnsichtOeffnen(page, 'help'); return; }
  if(['concept','support'].includes(seite)){
    if(seite==='concept'&&await page.locator('[data-parent-concept]').count())return;
    await elternAnsichtOeffnen(page,null);
    const old=page.locator('#aboutBody details.psec[data-psec="'+seite+'"]');
    if(await old.count()){if(!await old.evaluate(e=>e.open))await old.locator(':scope > summary').click();return;}
    await elternAnsichtOeffnen(page,'help');
    if(seite==='concept'){if(await page.locator('#pLearnMore [data-phelp-concept="control"]').count())await page.locator('#pLearnMore [data-phelp-concept="control"]').click();else{await elternMenueAktion(page,'#pAbout');await page.locator('[data-phelp-concept="principles"]').click();}await page.locator('[data-parent-concept]').waitFor();}
    else{await detailsOeffnen(page,'#pQuickAnswers');await detailsOeffnen(page,'[data-faq="support"]');}
    return;
  }
  // E3 splits the former disclosure groups. Exercise the visible controls on the
  // current app while retaining the historical paths for comparison checkouts.
  if(EINSTELLUNGEN.includes(seite)&&await page.locator('#kMeinProfil[data-e8-menu]').count()){
    const paths={family:['#pFamily'],devices:['#kMeinProfil','sicherheit','geraete'],settings:['#pSettings','kind'],
      backup:['#pSettings','sicherung','sicherung/backup'],grants:['#pSettings','freigaben'],extras:['#pSettings','extras'],reminder:['#pSettings','kalender']};
    if(paths[seite]){
      const [root,...steps]=paths[seite];
      if(await page.locator(`[data-psec="${seite}"]`).count())return;
      await elternMenueAktion(page,root);
      for(const path of steps)await page.locator(`[data-e8="${path}"]`).click();
      await page.locator(`[data-psec="${seite}"]`).waitFor();
      return;
    }
  }
  await elternAnsichtOeffnen(page, EINSTELLUNGEN.includes(seite) ? 'settings' : null);
  if(!await page.locator(`#aboutBody details.psec[data-psec="${seite}"]`).count()&&await page.locator('[data-settings-back]').count()){await page.locator('[data-settings-back]').click();await page.waitForSelector(`#aboutBody details.psec[data-psec="${seite}"]`);}
  const d = page.locator(`#aboutBody details.psec[data-psec="${seite}"]`);
  if (!(await d.evaluate((e) => e.open))) await d.locator('summary').first().click();
  await page.waitForSelector(`#aboutBody details.psec[data-psec="${seite}"][open]`);
  const focus=page.locator(`[data-focus-setting="${seite}"]`).first();if(await focus.count()){await focus.click();await page.waitForSelector(`[data-focused-setting="${seite}"]`);}
}

/** "So funktioniert Big Quest": open the topic whose title contains the text (real click). */
export async function aboutAbschnitt(page, text) {
  const d = page.locator('#aboutBody details.about-sec').filter({ has: page.locator('summary', { hasText: text }) }).first();
  if (!(await d.evaluate((e) => e.open))) await d.locator('summary').first().click();
  await page.waitForFunction((t) => [...document.querySelectorAll('#aboutBody details.about-sec[open] > summary')].some((s) => s.textContent.includes(t)), text);
  return d;
}

/** Zurueck zur Startseite, egal wo die App gerade steht. */
export async function zurStart(page) {
  for (let i = 0; i < 4; i++) {
    const wo = await page.evaluate(() => ['home', 'subject', 'play', 'results', 'studioScreen', 'about'].find((id) => !document.getElementById(id).hidden));
    if (wo === 'home') return;
    await klick(page, { subject: '#subjectBack', play: '#quitBtn', results: '#homeBtn', studioScreen: '#studioBack', about: '#aboutBack' }[wo]);
  }
  throw new Error('Startseite nicht erreicht');
}

/**
 * Alle Karten aller Faecher: [{ fach, karte, item, studio, text, archiv }]. item ist der Schluessel (numbers, studio:read, mix_maths). fach/karte sind
 * die Positionen fuer karteOeffnen(). Karten im (zugeklappten) Archiv zaehlen mit.
 */
export async function alleKarten(page) {
  await zurStart(page);
  const n = await page.evaluate(() => document.querySelectorAll('#subjects button.subject').length);
  const alle = [];
  for (let fach = 0; fach < n; fach++) {
    await page.evaluate((i) => document.querySelectorAll('#subjects button.subject')[i].click(), fach);
    const karten = await page.evaluate(() => [...document.querySelectorAll('#subjectBody button.world')].map((b) => ({ item: b.dataset.item, studio: b.dataset.item.startsWith('studio:'), text: b.querySelector('.name').textContent, archiv: !!b.closest('details') })));
    karten.forEach((k, karte) => alle.push({ fach, karte, ...k }));
    await zurStart(page);
  }
  return alle;
}

/** Oeffnet eine Karte (Quest oder Studio) ueber Startseite -> Fach -> Karte. */
export async function karteOeffnen(page, { fach, karte }) {
  await zurStart(page);
  await page.evaluate(([f, k]) => {
    document.querySelectorAll('#subjects button.subject')[f].click();
    document.querySelectorAll('#subjectBody button.world')[k].click();
  }, [fach, karte]);
}

/** Startet die Quest, deren Name den Text enthaelt. */
export async function questStarten(page, text) {
  const k = (await alleKarten(page)).find((x) => x.text.includes(text));
  if (!k) throw new Error('Quest nicht gefunden: ' + text);
  await karteOeffnen(page, k);
}

/** Beantwortet die angezeigte Frage richtig. */
export async function frageBeantworten(page, q) {
  // Practise Today bietet die letzte Frage als freiwillige Challenge an: annehmen
  if (await page.$('#takeChallenge')) await klick(page, '#takeChallenge');
  if (q.kind === 'mc') await klick(page, `#qAnswers .opt[data-i="${q.answer}"]`);
  else if (q.kind === 'type') {
    // A second attempt keeps the child's previous entry visible.
    const old = await page.textContent('#typedOut');
    for (const z of old) await klick(page, '#qAnswers .key[aria-label="Delete"]');
    for (const z of q.answer) await klick(page, `#qAnswers .key[aria-label="${z}"]`);
    await klick(page, '#qAnswers .key.go');
  } else {
    for (const k of q.correct) await klick(page, `#qAnswers .ord[data-i="${k}"]`);
    await klick(page, '#checkOrder');
  }
}

/** Approved moved focus controls. Accept only the explicit mode-change confirmation. */
export async function focusOeffnen(page){await elternAnsichtOeffnen(page,'practice');await detailsOeffnen(page,'#pManualFocus');await page.locator('#pManualFocus details').evaluateAll(ds=>ds.forEach(d=>d.open=true));}
export async function focusAktion(page,action){
  const question=page.locator('[data-focus-question]'),answer=page.locator('[data-focus-confirm]');
  const waiting=question.waitFor({state:'visible',timeout:5000}).then(()=>true).catch(()=>false),pending=Promise.resolve().then(action);
  await Promise.race([pending.then(()=>false),waiting]);
  if(await question.isVisible()){if(!/Sind Sie sich sicher|Are you sure/.test(await question.innerText()))throw Error('Unexpected focus confirmation');await answer.click();}
  return await pending;
}
export async function focusModus(page,mode){await elternAnsichtOeffnen(page,'practice');await focusAktion(page,()=>page.locator(`[data-fmode="${mode}"]`).first().click());}
export async function focusQuest(page,k){await focusOeffnen(page);await focusAktion(page,()=>page.locator(`[data-native-check="focusQuest-${k}"]`).click());}
export async function questFreigabe(page,k,on){await elternAnsichtOeffnen(page,'practice');await detailsOeffnen(page,'#pAllUnlocks');await page.locator('#pAllUnlocks details').evaluateAll(ds=>ds.forEach(d=>d.open=true));await page.locator(`[data-quest-available="${k}"]`).setChecked(on);}


// Guide9.4 is a real separate visible page. Return through its visible Back
// before an older list/overview test resumes its original assertions.
export async function evaluationsListeNachBestaetigung(page){
 const result=page.locator('[data-eval-result]'),frame=page.locator('[data-eval-page-frame]'),back=frame.locator('[data-eval-back]');await result.waitFor();assert.equal(await frame.count(),1,'normal confirmed evaluation retains Guide9 frame');assert.equal(await back.isVisible(),true);assert.equal((await back.getAttribute('href')).split('?')[0],'#eltern/evaluations');await back.click();assert.equal(await page.locator('[data-eval-result],[data-eval-page-frame]').count(),0,'real Back returns to the list without a new draft');await page.locator('[data-eval-action="open"]').waitFor();assert.equal(await page.locator('#pEvaluations > h1').isVisible(),true);
}

/** Page8 follows its real summary → separate form → summary route. Historical sources keep native disclosures. */
export async function profilBearbeiten(page,kind='profile'){
 const id=kind==='profile'?'pProfileForm':'pSchoolForm',old=kind==='profile'?'.pprofile-edit':'.pschool-edit';
 if(await page.locator('#'+id).isVisible().catch(()=>false))return;
 if(await page.locator('.e8 #pProfileForm,.e8 #pSchoolForm').count()){await page.locator('#pSetBack').click();await page.locator('[data-profile-edit]').first().waitFor();}
 if(await page.locator('[data-profile-back]').count())await page.locator('[data-profile-back]').click();
 const action=page.locator('[data-profile-edit="'+kind+'"]');
 if(await action.count()){await action.click();await page.locator('#'+id).waitFor();return;}
 await detailsOeffnen(page,old);await page.locator('#'+id).waitFor();
}

// D-06 · explicitly exercise a single voluntary discard, only around the named action.
export function entwurfVerwerfen(page,action,wechsel=false){
  return entscheideEntwurf(page,action,true,wechsel);
}

export async function entscheideEntwurf(page,action,verwerfen,wechsel=false){
  const dialogs=[];
  const accept=async d=>{
    dialogs.push([d.type(),d.message()]);
    await (verwerfen ? d.accept() : d.dismiss());
  };
  page.on('dialog',accept);
  try{await action();}finally{page.off('dialog',accept);}
  assert.equal(dialogs.length,1,JSON.stringify(dialogs));
  assert.equal(dialogs[0][0],'confirm');
  const expected=wechsel?
    ['Ungespeicherte Eingaben zur Evaluation verwerfen und die Ansicht wechseln?','Discard unsaved evaluation changes and switch views?']:
    ['Ungespeicherte Eingaben zur Evaluation verwerfen?','Discard unsaved evaluation changes?'];
  assert.ok(expected.includes(dialogs[0][1]),dialogs[0][1]);
}
