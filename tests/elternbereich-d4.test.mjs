import {practiceManual,returnFromPracticeManual} from './bq-417-aufgabenhilfe.mjs';
import {elternSeite,focusOeffnen,elternMenueAktion,browserStarten,detailsOeffnen} from './app-hilfen.mjs';
// Paket D4 (Konzept Elternbereich 6.6, R10, R11): die Lücke für Eltern. Erfundene Schuldaten, keine echten.
//  T19: „Jetzt angehen“, „Als geschlossen markieren“, „Weiter üben“ wirken und werden vermerkt; Lehrkraft sieht keine Knöpfe.
//  T17: Fortschritt in Aufgaben, keine Zeitwörter; „Learning goal geschlossen“ im Block „Aus der Schule“.
//   node --test tests/elternbereich-d4.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';

import {newEvent,checkEvent} from '../src/module/ereignisse.mjs';
import { konto, kontenServer, oeffnen, anmelden, passwortSetzen } from './konten-hilfen.mjs';

const C = { mia: 'ABCD-EFGH', papa: 'PAPA-2345', frau: 'TEAC-HER2',admin:'ADMI-N234' };
const tag = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);
const txt = (de, en) => ({ de, en });
// gaps in maths: M-N1 (Time & Numbers, RS, active), M-N2 (Data Detective, C, waits); forces is the current topic
const SCHULE = { version: 1, kinder: { mia: { asOf: tag(-1), tasks: [
  { day: tag(-40), area: 'math', title: 'Check A', std: { 'M-N2': 'C' }, quests: ['detective'], focusNext: [], good: txt('a', 'a'), next: txt('', '') },
  { day: tag(-20), area: 'math', title: 'Check B', std: { 'M-N1': 'RS' }, quests: ['numbers'], focusNext: [], good: txt('b', 'b'), next: txt('', '') },
  { day: tag(-5), area: 'science', title: 'Forces', std: { 'S-F1': 'M' }, quests: ['forces'], focusNext: ['forces'], good: txt('c', 'c'), next: txt('Begründen.', 'Explain.') }
] } } };

let browser, server;
before(async () => {
  server = await kontenServer({ users: [await konto('mia', 'student', C.mia), await konto('papa', 'parent', C.papa, { kinder: ['mia'] }), await konto('frau', 'teacher', C.frau),await konto('admin','parent',C.admin,{admin:true})] }, { schule: SCHULE,anpassen:app=>app.replace(/\}\)\(\);\s*<\/script>/,'window.__gapRecord=recordAnswer;window.__gapControl={gapAct,openGaps};})();</script>') });
  browser = await browserStarten();
});
after(async () => { await browser?.close(); server?.close(); });

const ID = (n) => server.konten.users.find((u) => u.user === n).id;
const versuche = (skill, n, tage) => Array.from({ length: n }, (_, i) => ({ day: tag(-tage[i % tage.length]), skill, level: 2, attempt: 1, ok: true, help: false }));
const uebung = (skill, n, tage) => { const a = versuche(skill, n, tage); return { attempts: a, ev: { [skill]: a.map((x) => [x.day, x.level, 1]) } }; };
const setze = (page, d) => page.evaluate(([id, daten]) => { for (const [k, v] of Object.entries(daten)) { if (v === null) localStorage.removeItem('bq2_' + id + '__' + k); else localStorage.setItem('bq2_' + id + '__' + k, JSON.stringify(v)); } }, [ID('mia'), d]);
const lies = (page) => page.evaluate((id) => JSON.parse(localStorage.getItem('bq2_' + id + '__gaps') || 'null'), ID('mia'));
// V4 compact fields and their preserved, actually reachable source history are checked together.
async function retainedHistory(page,standard){
 await elternSeite(page,'home');await page.locator('[data-psubj="maths"]').click();
 await detailsOeffnen(page,'.pquest');await detailsOeffnen(page,'[data-quest-journey]');await detailsOeffnen(page,'[data-part=school]');const destination=standard?page.locator('.pquest').filter({has:page.locator('[data-journey="'+standard+'"]')}).first():page.locator('.pquests');
 assert.ok(await destination.isVisible(),'existing subject history stays visibly reachable');const text=await destination.innerText();
 await focusOeffnen(page);return text;
}
const liste=async page=>{await detailsOeffnen(page,'.pfmode .bq-inline-disclosure');const compact=await page.locator('.pfmode').innerText();return(compact+' '+await retainedHistory(page)).replace(/\s+/g,' ');};
const goalText=async(page,s)=>{const compact=await page.locator('.bq-focus-row').filter({has:page.locator('[data-gapstd="'+s+'"]')}).innerText();return compact+'\n'+await retainedHistory(page,s);};
async function mathe(page) {
  await elternSeite(page,'home');
  await elternMenueAktion(page,'.phdr [data-plang="en"]'); await elternMenueAktion(page,'.phdr [data-plang="de"]');   // render again
  await page.locator('[data-psubj="maths"]').click(); await page.waitForSelector('.pquests');
}
const karte = (page, k) => page.locator(`[data-parent-quest="${k}"]`);

test('T19/T17 parents: work on it now, mark as closed, keep practising - with notes; progress in tasks; no time words', async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server);
  await anmelden(page, 'student', 'mia', C.mia); await passwortSetzen(page, 'Tiger-Lamp-River-4271');
  await page.waitForSelector('#home:not([hidden])');
  await setze(page, uebung('numbers', 5, [0]));
  await page.locator('#adultBtn').click();
  await anmelden(page, 'adult', 'papa', C.papa); await passwortSetzen(page, 'Moon-Glass-Paper-8812');
  await page.waitForSelector('#pMenu');
  await mathe(page);await focusOeffnen(page);
  let t = await liste(page);
  const development=page.locator('.bq-focus-row').filter({hasText:'Forces'});assert.match(await development.innerText(),/Areas of Development/,'configured teacher focusNext retains actual development provenance');
  assert.match(await goalText(page,'M-N1'),/Stellenwert/);await elternSeite(page,'home');assert.match(await page.locator('#pGlance').innerText(),/die nächste Aufgabe auf Klassenniveau im ersten Versuch ohne Hilfe richtig/,'the active standard progress stays reachable on the overview (five of six)');await focusOeffnen(page);
  assert.match(await goalText(page,'M-N2'),/Zahlen vergleichen/);assert.match(await goalText(page,'M-N2'),/kommt danach dran/);
  assert.equal(await page.locator('.pfmode .pgapbar').count(),0,'compact rows do not duplicate the detailed bar');await mathe(page);await detailsOeffnen(page,'#parent-quest-numbers');assert.equal(await page.locator('#parent-quest-numbers [data-quest-journey]').count(),1,'full evidence is now in the correct Quest');await focusOeffnen(page);
  for (const w of ['fällig', 'Rückstand', 'verpasst', 'Tage bis', 'noch 3 Tage']) assert.ok(!t.includes(w), 'no time words: ' + w);
  // "work on it now": Data Detective becomes active
  await page.locator('[data-gapact="go"][data-gapstd="M-N2"]').click();
  await page.waitForSelector('[data-gapact="go"][data-gapstd="M-N1"]');
  assert.equal((await lies(page)).active, 'M-N2');
  await mathe(page);assert.equal(await karte(page, 'detective').locator('.ptag.gap').count(),1,'Data Detective now the active gap');await focusOeffnen(page);
  // "mark as closed": closed by the parents, with a note; Time & Numbers active again
  await page.locator('[data-gapact="close"][data-gapstd="M-N2"]').click();
  await page.waitForFunction(() => /Sie haben „Nicht mehr extra üben“ gewählt\./.test(document.querySelector('.pfmode')?.innerText || ''));
  t = await liste(page);
  assert.match(await goalText(page,'M-N2'),/Zusätzliches Üben · abgeschlossen/);assert.match(await goalText(page,'M-N2'),/Zahlen vergleichen/);assert.match(await goalText(page,'M-N2'),/Sie haben „Nicht mehr extra üben“ gewählt\./);
  assert.equal((await lies(page)).closed['M-N2'].by, 'parents');
  // Paket 3 B8: parents can reopen their own closure with the existing hold action.
  assert.equal(await page.locator('[data-gapact="hold"][data-gapstd="M-N2"]').innerText(),'Wieder extra üben');
  await page.locator('[data-gapact="hold"][data-gapstd="M-N2"]').click();
  assert.ok(!(await lies(page)).closed['M-N2'] && (await lies(page)).hold['M-N2']);
  assert.equal((await lies(page)).active,'M-N2');
  await page.locator('[data-gapact="close"][data-gapstd="M-N2"]').click();
  assert.equal((await lies(page)).closed['M-N2'].by,'parents');

  await mathe(page);assert.equal(await karte(page,'numbers').locator('.ptag.gap').count(),1);await focusOeffnen(page);
  // the app closes Time & Numbers after six following answers at the common secure stand → "keep practising"
  await setze(page, uebung('numbers', 24, [1, 3, 5, 8, 12, 16]));
  if(process.env.BQ_BAUART==='test'){
    // In the event-reading build recordAnswer alone cannot produce a journey.
    // Feed the same school data and six independent answers through its reducer.
    const data=SCHULE.kinder.mia,at=Date.now()-6;
    const event=(type,author,payload,i)=>newEvent({type,author:ID(author),device:'d_synthetic',
      at:new Date(at+i).toISOString(),payload});
    const rows=[event('school_import','papa',{asOf:data.asOf,data},0),
      ...versuche('numbers',6,[0]).map((row,i)=>event('answer','mia',{...row,qid:'synthetic-'+i},i+1))];
    for(const entry of rows)assert.deepEqual(checkEvent(entry),[]);
    await page.evaluate(([key,events])=>{
      const log=JSON.parse(localStorage.getItem(key)||'[]');
      localStorage.setItem(key,JSON.stringify([...log,...events]));
    },['bq2_'+ID('mia')+'__events',rows]);
  }else{
    await page.evaluate(()=>{for(let i=0;i<6;i++)window.__gapRecord({world:'numbers',level:2},true);});
  }
  await mathe(page);await focusOeffnen(page);
  t = await liste(page);
  assert.match(await goalText(page,'M-N1'),/Learning goal geschlossen/);assert.match(await goalText(page,'M-N1'),/Stellenwert/);assert.match(await goalText(page,'M-N1'),/Gehalten[\s\S]*6 von 6 beim ersten Versuch ohne erfasste Hilfe richtig/,'exact six independent answers stay visible at the new location');assert.equal((await lies(page)).closed['M-N1'].by,'app','automatic provenance remains persisted');
  await page.locator('[data-gapact="hold"][data-gapstd="M-N1"]').click();
  await liste(page);assert.match(await goalText(page,'M-N1'),/von Ihnen offen gehalten/);
  let g = await lies(page);
  assert.ok(!g.closed['M-N1'] && g.hold['M-N1'], 'kept open, noted');
  // stays open although the app would close it
  await mathe(page);await focusOeffnen(page);
  assert.equal(await page.locator('.bq-focus-row').filter({has:page.locator('[data-gapstd="M-N1"]')}).locator('svg[data-goal-status=held]').count(),1);
  assert.match(await liste(page), /Stellenwert[\s\S]*von Ihnen offen gehalten/, 'the app does not close a gap kept open');
  // the parents close it
  await page.locator('[data-gapact="close"][data-gapstd="M-N1"]').click();
  await page.waitForSelector('[data-gapact="hold"][data-gapstd="M-N1"]');assert.match(await goalText(page,'M-N1'),/Sie haben „Nicht mehr extra üben“ gewählt\./);
  g = await lies(page);
  assert.equal(g.closed['M-N1'].by, 'parents'); assert.ok(!g.hold['M-N1']);
  const chapter=await practiceManual(page,'de');
  const confirmation=chapter.locator('[data-learning-goals] details').filter({hasText:'Wie wird das Lernziel bestätigt?'});
  await confirmation.locator('summary').click();
  const h=await confirmation.innerText();
  assert.match(h,/die nächsten sechs gewerteten Aufgaben derselben Quest/);
  assert.match(h,/Fünf der sechs Aufgaben müssen im ersten Versuch/);assert.doesNotMatch(h,/fällig|Rückstand|verpasst/);
  await returnFromPracticeManual(page);
  // English
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  const closedEnglish=await liste(page);assert.match(closedEnglish,/Learning goal · completed[\s\S]*You chose “Stop extra practice\.”/);assert.match(closedEnglish,/Learning goal closed[\s\S]*You chose “Stop extra practice\.”/);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

for(const viewer of['frau','admin'])test(`T19 ${viewer} with a grant reads the journey without actions, movement or persistence`, async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server,{viewport:{width:768,height:1024},hasTouch:true});
  try{
  await anmelden(page, 'student', 'mia', C.mia); await passwortSetzen(page, 'Tiger-Lamp-River-4271');
  await page.waitForSelector('#home:not([hidden])');
  await setze(page, { grants: [{ id: 'g1', grantee: ID(viewer), scope: ['learning', 'school'], from: tag(0), until: tag(10), by: ID('papa') }] });
  await page.evaluate(()=>{for(let i=0;i<12;i++)window.__gapRecord({world:'numbers',level:2},true);});
  // The viewer receives the same historical proof in both builds. A confirmed
  // journey may be present even though no closure has been persisted yet.
  const rule='independent-first.v1',six=Array(6).fill({ok:true,level:2,independent:true});
  const trace={rule,total:12,complete:true,first:six,recent:six,checks:six,groups:[],
    reached:{day:tag(-10),kind:'reached'},held:{day:tag(-5),rule}};
  const proof={schoolDay:tag(-20),usedAfter:'',quests:{numbers:trace}};
  await setze(page,{gaps:{closed:{},hold:{},active:null,journey:{'M-N1':proof}}});
  const before=await lies(page);
  await page.locator('#adultBtn').tap();
  await anmelden(page, 'adult', viewer, C[viewer]); await passwortSetzen(page, 'Moon-Glass-Paper-8812');
  await page.waitForSelector('#pMenu');
  await page.locator('[data-psubj="maths"]').tap(); await page.waitForSelector('.pquests');
  await detailsOeffnen(page,'#parent-quest-numbers');await detailsOeffnen(page,'#parent-quest-numbers [data-quest-journey]');await detailsOeffnen(page,'#parent-quest-numbers [data-part=school]');assert.match(await page.locator('#parent-quest-numbers [data-part=school]').innerText(), /Stellenwert/);assert.equal(await page.locator('[data-gapact]').count(), 0, 'no gap buttons through grant');
  assert.equal(await page.locator('#parent-quest-numbers [data-milestone="held"]').count(),1);
  assert.match(await page.locator('#parent-quest-numbers .gjstate').innerText(),/Learning goal geschlossen/);
  assert.ok(!(await lies(page)).closed['M-N1'],'no stored closure created by a viewer');
  await page.evaluate(()=>{for(const a of['go','close','hold'])window.__gapControl.gapAct(a,'M-N2');window.__gapControl.openGaps();});
  await elternMenueAktion(page,'.phdr [data-plang="en"]',{touch:true});assert.deepEqual(await lies(page),before,'render, attempted actions and language change preserve the exact gap state');
  assert.deepEqual(fehler, []);
  }finally{await ctx.close();}
});
