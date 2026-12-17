// Pakete E2a–e (Konzept Elternbereich 5.11, 7.0): „So helfen Sie“ je Fach umsortiert und gekürzt (freigegeben von Peter).
//  E2a Mathe: aktueller Guide mit positiven Hilfeschritten + unverändertem „Besser nicht“, höchstens 2 Ideen; Word Problems ohne die
//  doppelte Idee (Peter 02.11.: „2“); die alten langen Sätze fehlen; DE und EN.
//  E2b English: dieselben Regeln; Opinion Writing ohne die Idee, die „Fragen statt erklären“ wiederholt.
//   node --test tests/elternbereich-e2.test.mjs

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {runInNewContext} from 'node:vm';
const guide=readFileSync(new URL('../styleguide/lieferung2-23.js',import.meta.url),'utf8'),start=guide.indexOf('const quests = ['),end=guide.indexOf('\n];',start);assert.ok(start>=0&&end>start);
const guideQuests=JSON.parse(JSON.stringify(runInNewContext(guide.slice(start+'const quests = '.length,end+2))));
const approvedCopy=JSON.parse(readFileSync(new URL('../docs/pruefung/eltern-styleguide-teil1/evidence/bilingual-copy.json',import.meta.url),'utf8')).versions.after.langs;
// Peter11Dec B4 supersedes only this one EN expectation; historical8034 copy stays immutable.
const currentApprovedCopy=structuredClone(approvedCopy);
assert.equal(currentApprovedCopy.en['Quest combos helpful 2'],'let [Name] find their own ways; every correct way counts.','exact historical EN expectation before one explicit B4 projection');
currentApprovedCopy.en['Quest combos helpful 2']='let [Name] find different ways; every correct way counts.';
const mathsKeys=['numbers','round','combos','wordprob','detective'];
// Keep the historical Guide comparison. Only the rotating ideas have been
// replaced by #446. Compare their rendered wording against the pinned HELP_Q.
import {invertGlanceFile} from './glance-inversen.mjs';
const source=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const ideasOf=text=>JSON.parse(JSON.stringify(runInNewContext('('+text.match(/const HELP_Q=(\{[\s\S]*?\n\});/)[1]+')')));
const historical=ideasOf(invertGlanceFile('index.html',source)),current=ideasOf(source);
const homeIdeas=(k,lang)=>current[k][lang][2].map(idea=>idea.replaceAll('@',lang==='de'?'Ihrem Kind':'your child'));
function mathsReference(q,lang){const k=q.k,g=guideQuests[mathsKeys.indexOf(k)],copy=currentApprovedCopy[lang],helpful=lang==='de'?g.helpful.map(x=>x.replaceAll('[Name]','Ihr Kind')):Object.keys(copy).filter(x=>x.startsWith('Quest '+k+' helpful ')).map(x=>copy[x].replaceAll('[Name]','your child'));return{helpful,school:copy['Quest '+k+' school method']||'',guide:g};}
import {appServer,browserStarten,appOeffnen,elternOeffnen,elternMenueAktion} from './app-hilfen.mjs';

let browser, server;
before(async () => { server = await appServer(); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });

const woerter = (s) => s.trim().split(/\s+/).length;
async function teile(page, fach) {
  if (await page.$('#pBack')) await page.locator('#pBack').click();
  await page.locator(`[data-psubj="${fach}"]`).first().click(); await page.waitForSelector('#pBack');
  await page.$$eval('.pquest, details.phelpq', (d) => d.forEach((x) => { x.open = true; }));
  return helpSnapshot(page);
}
async function helpSnapshot(page){return page.$$eval('.pquest', (qs) => qs.filter((q) => q.querySelector('details.phelpq .phpart')).map((q) => {
    const p = (c) => q.querySelector(`.phpart.${c}`);
    return {
      k: q.dataset.parentQuest,
      ziel: p('goal')?.querySelector('p:not(.ph)')?.innerText || '',
      tripTitel:p('trip')?.querySelector('strong')?.textContent||'',
      tripCanonical:!!p('trip')?.matches('.bq-soft-card')&&!!p('trip')?.querySelector('ul.bq-bullets'),
      source:q.querySelector('.pfoot')?.innerText||'',
      stolper: [...(p('trip')?.querySelectorAll('li') || [])].map((x) => x.innerText),
      ideen: [...(p('home')?.querySelectorAll('li') || [])].map((x) => x.innerText),
      schule: p('way')?.querySelector('p:not(.ph)')?.innerText || '',
      alles: q.querySelector('.phelpq-body').innerText
    };
  }));
}
function regeln(q, besser, reference=null) {
  assert.ok(woerter(q.ziel) <= 20, 'goal: one short sentence: ' + q.ziel);
  const nicht = q.stolper.filter((s) => s.startsWith(besser));
  assert.equal(nicht.length, 1, '"better not" once: ' + q.k);
  if(reference){assert.equal(q.tripTitel,besser==='Besser nicht:'?'👀 Hilfreich ist oft':'👀 What often helps');assert.equal(q.tripCanonical,true,'positive help uses canonical section/list');assert.deepEqual(q.stolper.slice(0,-1),reference.helpful,'every approved positive step in order, no old stumbling-block replacement');assert.ok(q.stolper.at(-1).startsWith(besser),'retained Better not follows the positive list');assert.equal(q.schule,reference.school,'retained approved school-method text');}
  else assert.ok(q.stolper.length - 1 >= 1 && q.stolper.length - 1 <= 2, 'stumbling block 1–2 points: ' + q.k + ' ' + q.stolper.join(' | '));
  assert.ok(q.ideen.length >= 1 && q.ideen.length <= 2, 'at most 2 ideas: ' + q.k);
  for (const s of [q.ziel, ...(reference?nicht:q.stolper), ...q.ideen, ...(reference?[]:[q.schule])].filter(Boolean)) assert.ok(woerter(s) <= 24, 'short: ' + s);
}

test('E2a maths: shortened "How to help" in the parts of 5.11, German and English', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await elternOeffnen(page);
  const de = await teile(page, 'maths');
  assert.deepEqual(de.map((q) => q.k).sort(), ['combos', 'detective', 'numbers', 'round', 'wordprob']);
  for(const q of de){const r=mathsReference(q,'de');regeln(q,'Besser nicht:',r);assert.deepEqual(historical[q.k].de[2],r.guide.home,'prior DE ideas still match the approved Guide');assert.deepEqual(q.ideen,homeIdeas(q.k,'de'),'rendered DE ideas match #446');assert.equal(current[q.k].de[4],r.guide.source,'DE source equals primary Guide');assert.equal(q.source,'','R06 omits source line');if(r.guide.school)assert.equal(q.schule,r.guide.school,'actual DE school method equals primary Guide');}
  // Real rendered counterexample: restoring a negative stumbling-block line
  // must fail even though section, item count and all other data stay present.
  const item=page.locator('#parent-quest-numbers .phpart.trip li').first(),original=await item.innerHTML();await item.evaluate(e=>e.textContent='Die Null als Platzhalter fehlt.');const changed=(await helpSnapshot(page)).find(q=>q.k==='numbers');assert.throws(()=>regeln(changed,'Besser nicht:',mathsReference(changed,'de')),assert.AssertionError);await item.evaluate((e,html)=>e.innerHTML=html,original);const restored=(await helpSnapshot(page)).find(q=>q.k==='numbers');regeln(restored,'Besser nicht:',mathsReference(restored,'de'));
  const W = de.find((q) => q.k === 'wordprob');
  assert.equal(W.ideen.length, 1, 'word problems: the doubled idea is gone');
  assert.ok(!W.ideen.join(' ').includes('278'), 'no repeat of the school example in the ideas');
  assert.equal(de.find((q) => q.k === 'round').ziel, 'Auf Zehner, Hunderter und Tausender runden und erklären, woher man es weiß.');
  const alt = ['Erst mit Begründung erfüllt', 'eine Regel wird aufgesagt', 'Zahlen im Text ungenau gelesen', '400 + 90 + 13', 'A hat 278', '+22 → 300', 'Markieren Sie 100 und 200'];
  for (const s of alt) assert.ok(!de.some((q) => q.alles.includes(s)), 'old long text gone: ' + s);
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  const en = await teile(page, 'maths');
  for(const q of en){regeln(q,'Better not:',mathsReference(q,'en'));assert.deepEqual(q.ideen,homeIdeas(q.k,'en'),'rendered EN ideas match #446');}
  const combo=en.find(q=>q.k==='combos'),oldHelpful=approvedCopy.en['Quest combos helpful 2'].replaceAll('[Name]','your child');assert.throws(()=>regeln({...combo,stolper:combo.stolper.map((line,i)=>i===1?oldHelpful:line)},'Better not:',mathsReference(combo,'en')),assert.AssertionError,'old pronoun-bearing B4 line is rejected with all other rendered fields unchanged');
  assert.equal(en.find((q) => q.k === 'wordprob').ideen.length, 1);
  assert.ok(!en.some((q) => /[äöüß]|„/.test(q.alles)), 'English only');
  assert.ok(!en.some((q) => /practis(ed|ing)|colour/.test(q.alles)), 'American English');
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('E2b English: shortened "How to help" in the parts of 5.11, German and English', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await elternOeffnen(page);
  const de = await teile(page, 'english');
  assert.deepEqual(de.map((q) => q.k).sort(), ['examples', 'opinion', 'sentences', 'words']);
  for (const q of de) regeln(q, 'Besser nicht:');
  const O = de.find((q) => q.k === 'opinion');
  assert.equal(O.ideen.length, 1, 'opinion writing: the idea repeating "ask instead of explaining" is gone');
  assert.ok(!O.ideen.join(' ').includes('Hast du ein Beispiel'));
  for (const s of ['in logischer Reihenfolge', 'Eigennamen klein', 'Vorsilbe benannt, aber nicht gesagt, was sie bewirkt']) assert.ok(!de.some((q) => q.alles.includes(s)), 'old text gone: ' + s);
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  const en = await teile(page, 'english');
  for (const q of en) regeln(q, 'Better not:');
  assert.equal(en.find((q) => q.k === 'opinion').ideen.length, 1);
  assert.ok(!en.some((q) => /[äöüß]|„/.test(q.alles)), 'English only');
  assert.ok(!en.some((q) => /practis(ed|ing)|colour/.test(q.alles)), 'American English');
  assert.deepEqual(fehler, []);
  await ctx.close();
});

/** E2c–e: one subject, same rules, plus quest-specific checks */
async function fachPruefen(page, fach, quests, extra = () => {}) {
  const de = await teile(page, fach);
  assert.deepEqual(de.map((q) => q.k).sort(), quests.slice().sort());
  for (const q of de) regeln(q, 'Besser nicht:');
  extra(de);
  await elternMenueAktion(page,'.phdr [data-plang="en"]');
  const en = await teile(page, fach);
  for (const q of en) regeln(q, 'Better not:');
  assert.ok(!en.some((q) => /[äöüß]|„/.test(q.alles.replace(/Als Erstes|Als Nächstes|Danach|Zum Schluss|Zuerst faltet man|Danach schneidet man|Dann schneidet man das Papier|aus\.“|“du”|“man”/g, ''))), 'English only');
  assert.ok(!en.some((q) => /practis(ed|ing)|colour/.test(q.alles)), 'American English');
  await elternMenueAktion(page,'.phdr [data-plang="de"]');
}

test('E2c German: "Anleitung schreiben" shortened; the goal no longer repeats "how school shows it"', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await elternOeffnen(page);
  await fachPruefen(page, 'deutsch', ['anleitung'], (de) => {
    const a = de[0];
    assert.equal(a.ziel, 'Eine vollständige Anleitung in richtiger Reihenfolge schreiben und selbst prüfen.');
    assert.ok(!/Man-Form|Vorsilbe|zusammengesetzte/.test(a.ziel), 'details only in "how school shows it"');
    assert.match(a.schule, /Man-Form/);
  });
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('E2d science: Forces, Units, Bar Graphs shortened', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await elternOeffnen(page);
  await fachPruefen(page, 'science', ['forces', 'units', 'graphs'], (de) => {
    const t = de.map((q) => q.alles).join('\n');
    for (const s of ['Messwerte vollständig', 'die Vermutung zählt mehr', '5 m und 500 cm']) assert.ok(!t.includes(s), 'old text gone: ' + s);
    assert.equal(de.find((q) => q.k === 'units').ziel, 'Längen (cm, m) und Gewichte (g, kg) schätzen und messen, immer mit Einheit.');
  });
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('E2e Library & Reading, Me as a Learner: Library & Research and Finish Every Task shortened; quests without help unchanged', async () => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url);
  await elternOeffnen(page);
  await fachPruefen(page, 'reading', ['library'], (de) => assert.ok(!de[0].alles.includes('auf die Stelle zeigen')));
  await fachPruefen(page, 'learner', ['finish'], (de) => assert.equal(de[0].ideen.length, 1));
  assert.deepEqual(fehler, []);
  await ctx.close();
});
