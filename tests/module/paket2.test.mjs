// Paket 2 acceptance: shipped text, exact approved copy and compatible stored badges.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { TREE_TEXT } from '../../src/module/wissensbaum.mjs';
import { STORY_LIST } from '../../src/module/geschichten.mjs';
import { NOW_MC } from '../../src/module/aufgabenbanken.mjs';
import { appSandbox, text } from '../app-sandbox.mjs';

const root = new URL('../../', import.meta.url);
const html = fs.readFileSync(new URL('index.html', root), 'utf8');
const labels = { riskTaker:'Brave Spark', thinker:'Problem Solver', openMinded:'Creative Cookie', reflective:'Amazing Attitude', principled:'Mission Finisher', balanced:'Unplugged Hero', inquirer:'Curiosity Champion', knowledgeable:'Practice Pro' };
const oldBadgeNames = /\b(?:Risk-taker|Thinker|Open-minded|Reflective|Balanced|Inquirer|Principled|Knowledgeable)\b/;
const forbidden = /Believe\. Inspire|Primary Years|\bPYP\b|IB school|IB-Schule|International Baccalaureate|Reflective!|Balanced!|ATL stands|Risk-taker|Grows through knowledge|Wächst durch Wissen|A place for everyone to grow and flourish|Voice, choice and ownership|We take risks in a supportive culture/i;
// Only the two actual literal source lists are exceptions, never arbitrary comments or imported words.
function acceptanceHits(source, name) {
  const checked = name === 'index.html' ? source.replace(/const (?:ABOUT_SOURCES|SCHOOL_SOURCES)=\[[\s\S]*?\n\];/g, '') : source;
  const hits = checked.split('\n').flatMap((line, i) => forbidden.test(line) ? [`${name}:${i+1}: forbidden public wording`] : []);
  for (const line of checked.split('\n').filter(x => /^const BADGES=|^<li><b>(?:Badges|Abzeichen):/.test(x))) {
    if (oldBadgeNames.test(line)) hits.push(`${name}: old displayed badge name`);
  }
  return hits;
}
function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes:true }).flatMap(e => e.isDirectory() ? sourceFiles(path.join(dir,e.name)) : [path.join(dir,e.name)]);
}
test('Paket 2 acceptance search covers index.html and every src file; only source-list citations are exempt', () => {
  const files = ['index.html', ...sourceFiles(new URL('src/',root).pathname).map(f => path.relative(root.pathname,f))];
  assert.ok(files.length > 40);
  assert.deepEqual(files.flatMap(f => acceptanceHits(fs.readFileSync(new URL(f,root),'utf8'), f)), []);
});
test('countercheck: each prohibited phrase and each old displayed badge name fails the intended search', () => {
  for (const phrase of ['Believe. Inspire. Succeed.', 'Primary Years Programme','PYP','IB school','IB-Schule','International Baccalaureate','Reflective!','Balanced!','ATL stands for…','Risk-taker','risk-taker','Grows through knowledge','Wächst durch Wissen']) {
    assert.deepEqual(acceptanceHits('<p>'+phrase+'</p>','index.html').map(x=>x.split(': ').at(-1)), ['forbidden public wording'], phrase);
    assert.equal(acceptanceHits('// '+phrase,'src/module/example.mjs').length, 1, 'delivered code comments count too');
  }
  for (const name of ['Thinker','Open-minded','Reflective','Balanced','Inquirer','Principled','Knowledgeable']) {
    assert.match(acceptanceHits(html.replace("thinker:'Problem Solver'", `thinker:'${name}'`),'index.html').join(), /old displayed badge name/);
    assert.equal(acceptanceHits(`<li><b>Badges:</b> ${name} (test)</li>`,'index.html').length, 1);
    assert.deepEqual(acceptanceHits(`const imported = { atl: { '${name}': 'Ind.' } };`,'src/module/example.mjs'), [], 'teacher terms are not badge labels');
  }
  assert.deepEqual(acceptanceHits("const ABOUT_SOURCES=[\n ['International Baccalaureate – PYP curriculum', 'https://example.org',2]\n];",'index.html'), []);
  assert.equal(acceptanceHits("const OTHER_LIST=[\n 'International Baccalaureate – PYP'\n];",'index.html').length, 1, 'no broad list exemption');
});

const notices = {
  en: [
    'This is a fun learning app without any pedagogical origin or professional advice.',
    'Big Quest is an independent, privately developed app.',
    'Tasks and code were created with the help of AI; errors are possible.',
    'Any practice status kept by Big Quest is not an assessment and permits no conclusions about school grades.',
    'Big Quest does not know who solved a task or with what help.',
    'The information shown in Big Quest is for guidance only; Big Quest cannot take responsibility for learning success or for decisions.'
  ],
  de: [
    'Es handelt sich um eine Spaß- und Lernanwendung ohne pädagogische Herkunft und ohne fachliche Beratung.',
    'Big Quest ist ein unabhängiges, privat entwickeltes Angebot.',
    'Aufgaben und Programmierung sind mit Unterstützung von KI entstanden, Fehler sind möglich.',
    'Ein in Big Quest ermittelter Übungsstand ist keine Bewertung und lässt keine Rückschlüsse auf schulische Beurteilungen zu.',
    'Big Quest weiß nicht, wer eine Aufgabe gelöst hat und mit welchen Hilfsmitteln.',
    'Die Anzeigen in Big Quest sind lediglich Hinweise; die Verantwortung für den Lernerfolg und für Entscheidungen kann Big Quest nicht übernehmen.'
  ]
};
const principles = {
  en: ['Progress is celebrated without comparing.','Your child chooses subject, topic and challenge.','Mistakes are part of learning; taking on a challenge counts, however it turns out.','Think, explain, look back: what went well (Glow), what do I want to practice (Grow)?'],
  de: ['Fortschritt wird gefeiert, ohne zu vergleichen.','Ihr Kind wählt Fach, Thema und Herausforderung selbst.','Fehler gehören zum Lernen; eine angenommene Herausforderung zählt, gleich wie sie ausgeht.','Denken, begründen, zurückschauen: Was ist gut gelungen (Glow), was will ich üben (Grow)?']
};
test('approved notices retain exact sentences 1/4/5 and use exact new sentences 2/3/6; own guiding principles have no quote markup', () => {
  const S = appSandbox();
  for (const lang of ['en','de']) {
    const about = S.holen(lang==='en'?'ABOUT_EN':'ABOUT_DE')();
    const note = about.match(/<div class="note"><b>[^<]+<\/b> ([\s\S]*?)<\/div>/)[1];
    assert.equal(note, notices[lang].join(' '));
    assert.equal((html.match(new RegExp(lang==='en'?'Please note\\.':'Wichtiger Hinweis\\.','g'))||[]).length,1, 'all note placements derive from this one source');
    const heading = lang==='en'?'Big Quest’s guiding principles':'Leitgedanken von Big Quest';
    const list = about.slice(about.indexOf('<p>'+heading+'</p>')).match(/<ul>([\s\S]*?)<\/ul>/)[1];
    assert.deepEqual([...list.matchAll(/<li>(.*?)<\/li>/g)].map(m=>m[1]), principles[lang]);
    assert.match(about, lang==='en'? /<p>Tasks for: Grade 3<\/p>/ : /<p>Aufgaben für: Grade 3<\/p>/);
    assert.equal(about.match(/<p>(.*?)<\/p>/)[1],lang==='en' ? 'Big Quest is a playful practice app for elementary school children. It follows the topics of the school year and invites children to practice voluntarily, anytime and anywhere – alongside lessons and homework, never instead of them.' : 'Big Quest ist ein spielerisches Übungsangebot für Kinder im Grundschulalter. Es begleitet die Inhalte des Schuljahres und lädt ein, zwischendurch und überall freiwillig zu üben – ergänzend zum Unterricht und zu den Hausaufgaben, nie an ihrer Stelle.');
  }
});
test('stored badge keys, counters and tiers remain readable with all eight new labels after reload', () => {
  const stored = Object.fromEntries(Object.keys(labels).map((k,i)=>[k,[1,5,15,2,6,16,3,7][i]]));
  const ev={numbers:Array.from({length:70},(_,i)=>[new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10),1,1,true])};
  let S = appSandbox({ seite:true, speicher:{bq2_badges:JSON.stringify(stored),bq2_ev:JSON.stringify(ev)} });
  assert.deepEqual(JSON.parse(JSON.stringify(S.holen('BADGES'))),labels);
  S.holen('renderHome')();
  for (const [k,label] of Object.entries(labels)) assert.ok(S.$('#badges').innerHTML.includes(label),k);
  assert.equal(S.$('#badges').querySelectorAll('.silver').length,3);
  assert.equal(S.$('#badges').querySelectorAll('.gold').length,2);
  assert.deepEqual(JSON.parse(S.ablage.get('bq2_badges')),stored);
  S.holen('addBadge')('riskTaker');
  assert.deepEqual(JSON.parse(S.ablage.get('bq2_badges')),{...stored,riskTaker:2});
  S = appSandbox({ seite:true,speicher:Object.fromEntries(S.ablage) });
  S.holen('renderHome')();
  assert.ok(text(S.$('#badges').innerHTML).includes('Brave Spark ×2'));
});

test('HTML practice sheet uses the approved own motto', () => {
  const S=appSandbox();
  const sheet={day:'2026-11-30',no:1,writing:'en',items:[]};
  assert.ok(S.holen('renderSheet')(sheet).includes('<span>Be curious. Be brave. Keep growing.</span>'));
});


test('exact tree rule, one learning-skills quiz and the three approved story variants in EN/DE', () => {
  assert.equal(TREE_TEXT.en.rule,'Every quest makes you grow. Everything you have grown stays.');
  assert.equal(TREE_TEXT.de.rule,'Jede Quest lässt dich wachsen. Alles Gewachsene bleibt.');
  const quiz=NOW_MC.filter(q=>q[0]==='Which of these is a <b>learning skill</b>?');
  assert.deepEqual(quiz,[['Which of these is a <b>learning skill</b>?','Asking questions to find out more',['Waiting for someone to tell you','Guessing without reading','Copying the first answer you see'],'Learning skills help you learn: finding out, thinking, talking and working together.']]);
  const story=STORY_LIST.find(s=>s.id==='alltag-rocco-berg');
  assert.ok(story.de[1].includes('Das nennt man mutig sein: Man probiert etwas Neues, auch wenn es ein bisschen schwer ist.'));
  assert.ok(story.de[2].includes('Das nennt man mutig sein: Man probiert etwas, auch wenn es ein bisschen schwer ist.'));
  assert.ok(story.de[3].includes('Das war richtig mutig.'));
  assert.ok(story.en[1].includes("That's called being brave: you try something new, even when it's a little hard."));
  assert.ok(story.en[2].includes("That's called being brave: you try something, even when it's a little hard."));
  assert.ok(story.en[3].includes('That was really brave.'));
});
test('optional original evaluation heading never borrows the assignment title; empty/absent headings use exact localized fallback', () => {
  const S=appSandbox(), h=S.holen('schoolAssessmentHeading');
  for(const lang of ['en','de']){
    const T=S.holen('schoolTexts')(lang==='de'), fallback=lang==='en'?'Further assessments':'Weitere Einschätzungen';
    for(const atlHeading of [undefined,'','   ',null,42]) assert.equal(h({title:'Assignment title',atlHeading},T),fallback);
    assert.equal(h({title:'Assignment title',atlHeading:'Learner Profile Attributes'},T),'Learner Profile Attributes');
    assert.equal(h({atlHeading:'  Teacher’s original title  '},T),'  Teacher’s original title  ');
  }
});
