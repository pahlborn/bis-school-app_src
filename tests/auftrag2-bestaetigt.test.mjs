// W1: common knowledge status and gap progress without day gates.
// Synthetic school/account histories; actual app answers and parent touch rendering.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import {browserStarten,zustand,elternSeite,elternMenueAktion,detailsOeffnen} from './app-hilfen.mjs';
import { konto, kontenServer, oeffnen, anmelden, passwortSetzen } from './konten-hilfen.mjs';

// Primary recipe: bausteine.css .bq-step-cards auto-fit/minmax(145px), gap8.
async function journeyGeometry(journey){return journey.evaluate(e=>{const grid=e.querySelector('.bq-journey-stages'),s=getComputedStyle(grid),box=x=>{const r=x.getBoundingClientRect();return{x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height};};return{grid:box(grid),outer:box(e),display:s.display,gap:parseFloat(s.columnGap),scroll:grid.scrollWidth,client:grid.clientWidth,cards:[...grid.querySelectorAll(':scope > [data-stage]')].map(box)};});}
function assertJourneyGeometry(m){
 const near=(a,b,label)=>assert.ok(Math.abs(a-b)<1,label+': '+a+' vs '+b);
 assert.equal(m.display,'grid','canonical stages are a grid');assert.equal(m.gap,8,'canonical gap');assert.equal(m.cards.length,4);
 assert.ok(m.scroll<=m.client+1,'stage grid has no horizontal overflow');
 const columns=Math.min(4,Math.max(1,Math.floor((m.grid.width+8)/153))),width=(m.grid.width-(columns-1)*8)/columns;
 for(let i=0;i<4;i++){
  const c=m.cards[i],column=i%columns;assert.ok(c.width>0&&c.height>0,'stage is painted');near(c.width,width,'equal canonical track width');near(c.x,m.grid.x+column*(width+8),'auto-fit column');
  assert.ok(c.x>=m.outer.x-1&&c.right<=m.outer.right+1&&c.y>=m.grid.y-1&&c.bottom<=m.grid.bottom+1,'every full stage remains inside the actual disclosure and grid');
  if(column)near(c.y,m.cards[i-column].y,'same row');else if(i)near(c.y,Math.max(...m.cards.slice(i-columns,i).map(x=>x.bottom))+8,'next row with canonical gap');
 }
}
const C = { mia: 'ABCD-EFGH', papa: 'PAPA-2345' };
const tag = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);
const txt = (de, en) => ({ de, en });
// one gap: M-N1 (Time & Numbers, RS); forces is the current topic
const SCHULE = { version: 1, kinder: { mia: { asOf: tag(-1), tasks: [
  { day: tag(-20), area: 'math', title: 'Check B', std: { 'M-N1': 'RS' }, quests: ['numbers'], focusNext: [], good: txt('b', 'b'), next: txt('', '') },
  { day: tag(-5), area: 'science', title: 'Forces', std: { 'S-F1': 'M' }, quests: ['forces'], focusNext: ['forces'], good: txt('c', 'c'), next: txt('Begründen.', 'Explain.') }
] } } };
const HAKEN = (app) => app.replace(/\}\)\(\);\s*<\/script>/, `window.__g={assessQuest,openGaps,standOf,questProgress,recordAnswer,gapData,
  prepareSyntheticM(){for(let i=0;i<6;i++){const q=missingPartQuestion('numbers',2,{total:80+i*10,parts:[30]});recordAnswer(q,true);logAttempt({day:dayKey(),skill:'numbers',level:2,attempt:1,ok:true,qid:qId(q),help:false});}},
  actualQuestionRound(){const batch=(this.batch||0)+1;this.batch=batch;state.sheet=null;state.world='numbers';state.back='home';state.round=Array.from({length:8},(_,i)=>missingPartQuestion('numbers',2,{total:200+batch*100+i*10,parts:[30]}));state.idx=0;state.stars=0;state.streak=0;state.results=state.round.map(()=>null);state.noteShown=true;state.noteNow=null;show('play');renderQuestion();}
};})();</script>`);

let browser, server, meetingServer;
before(async () => {
  server = await kontenServer({ users: [await konto('mia', 'student', C.mia), await konto('papa', 'parent', C.papa, { kinder: ['mia'] })] }, { schule: SCHULE, anpassen: HAKEN });
  const meeting=structuredClone(SCHULE);meeting.kinder.mia.tasks[0].std['M-N1']='M';
  meetingServer=await kontenServer({users:[await konto('mia','student',C.mia),await konto('papa','parent',C.papa,{kinder:['mia']})]},{schule:meeting,anpassen:HAKEN});
  browser = await browserStarten();
});
after(async () => { await browser?.close(); server?.close(); meetingServer?.close(); });

const ID = (n) => server.konten.users.find((u) => u.user === n).id;
/** first attempts on numbers: [days back, right?, level in the evidence (2 year level, 1 with help)] */
const reihe = (spec) => spec.map(([d, ok, lvl = 2]) => ({ day: tag(-d), skill: 'numbers', level: lvl, attempt: 1, ok, help: false }));
const daten = (a) => ({ attempts: a, ev: { numbers: a.map((x) => [x.day, x.level, x.ok ? 1 : 0]) }, gaps: null });
const mal = (n, tage, ok = true, lvl = 2) => Array.from({ length: n }, (_, i) => [tage[i % tage.length], ok, lvl]);
const setze = (page, d) => page.evaluate(([id, daten]) => { for (const [k, v] of Object.entries(daten)) { if (v === null) localStorage.removeItem('bq2_' + id + '__' + k); else localStorage.setItem('bq2_' + id + '__' + k, JSON.stringify(v)); } }, [ID('mia'), d]);
const sprache = async (page, l) => { await elternMenueAktion(page,`.phdr [data-plang="${l === 'de' ? 'en' : 'de'}"]`); await elternMenueAktion(page,`.phdr [data-plang="${l}"]`); };
async function mathe(page, l = 'de') {
  if(await page.locator('#pPracticeBack').count())await elternSeite(page,'home');
  if (await page.$('#pBack')) await page.locator('#pBack').click();
  await sprache(page, l);   // render again with the new data
  await page.locator('[data-psubj="maths"]').click(); await page.waitForSelector('#parent-quest-numbers');await detailsOeffnen(page,'#parent-quest-numbers');await detailsOeffnen(page,'#parent-quest-numbers [data-quest-journey]');
  return page.locator('#parent-quest-numbers [data-quest-journey]').innerText();
}
async function blick(page, l = 'de') {
  if (await page.$('#pBack')) await page.locator('#pBack').click();
  await sprache(page, l);
  return page.locator('#pGlance').innerText();
}
async function checkProgress(page,expected){
  const progress=await page.evaluate(()=>window.__g.questProgress('numbers'));
  assert.equal(Math.floor(progress.frac*100+1e-9),expected);
  assert.equal(await page.locator('#pGlance .pgapbar').count(),0,'R06.1 · text instead of a second bar');
  assert.equal(await page.locator('#pGlance [data-pquest="numbers"]').count(),1);
}

// Synthetic non-secure cases: exact quantity/accuracy, no descriptive20/day gate.
const FAELLE = [
  {name:'five correct L2, weak school fallback until six',a:mal(5,[0]),de:/die nächste Aufgabe auf Klassenniveau im ersten Versuch ohne Hilfe richtig, ist in Big Quest/,en:/the next grade-level question correctly on the first try/,w:83},
  {name:'70 percent L2: two sliding-window successes needed',a:mal(6,[0],false).concat(mal(14,[0])),de:/die nächsten beiden Aufgaben auf Klassenniveau im ersten Versuch ohne Hilfe richtig, ist in Big Quest/,en:/the next two grade-level questions correctly on the first try/,w:90},
  {name:'20 successful foundations are not year-level mastery',a:mal(20,[0],true,1),de:/die nächsten 6 Aufgaben auf Klassenniveau im ersten Versuch ohne Hilfe richtig, ist in Big Quest/,en:/the next 6 grade-level questions correctly on the first try/,w:0},
  {name:'five L2 plus foundations still needs one relevant L2',a:mal(5,[0]).concat(mal(12,[0],true,1)),de:/die nächste Aufgabe auf Klassenniveau im ersten Versuch ohne Hilfe richtig, ist in Big Quest/,en:/the next grade-level question correctly on the first try/,w:83},
];

test('Auftrag 2: Fortschritt unter 100 % und der passende Text, wenn genau eine Bedingung fehlt (DE/EN, Fachansicht und Auf einen Blick)', async () => {
  const { ctx, page, fehler } = await oeffnen(browser, server);
  await anmelden(page, 'student', 'mia', C.mia); await passwortSetzen(page, 'Tiger-Lamp-River-4271');
  await page.waitForSelector('#home:not([hidden])');
  await page.locator('#adultBtn').click();
  await anmelden(page, 'adult', 'papa', C.papa); await passwortSetzen(page, 'Moon-Glass-Paper-8812');
  await page.waitForSelector('#pMenu');
  for (const f of FAELLE) {
    await setze(page, daten(reihe(f.a)));
    const a = await page.evaluate(() => window.__g.assessQuest('numbers'));
    assert.ok(!['m','e'].includes(a.level),f.name+': common status is not secure');
    let t = await mathe(page);
    assert.match(t,/Learning goal noch offen/,f.name+': full open evidence reachable in correct Quest');
    assert.ok(!/Learning goal geschlossen/.test(t), f.name + ': gap still open');
    assert.equal(await page.locator('#pSchool').count(),0,'old duplicate absent');
    for (const z of ['fällig', 'Rückstand', 'verpasst', 'Tage bis', 'Wochen', 'bis zum', 'weiter üben']) assert.ok(!t.includes(z), f.name + ': no ' + z);
    t = await mathe(page, 'en');
    assert.match(t,/Learning goal still open/,f.name+': English full evidence');
    for (const z of [/overdue/, /behind/, /weeks/, /days until/, /\bdue\b/, /until the/]) assert.ok(!z.test(t), f.name + ': no ' + z);
    // "At a glance" explains the same simulation in full sentences
    const enGlance=await blick(page,'en');assert.match(enGlance,f.en,f.name+': retained English progress text at its overview destination');await checkProgress(page,f.w);
    t = await blick(page);
    assert.match(t, f.de, f.name + ': same text at a glance');
    await checkProgress(page,f.w);
  }
  assert.deepEqual(fehler, []);
  await ctx.close();
});

async function tapRight(page,q){
 if(await page.locator('#takeChallenge').isVisible())await page.locator('#takeChallenge').tap();
 if(q.kind==='mc')await page.locator('#qAnswers .opt[data-i="'+q.answer+'"]').tap();
 else if(q.kind==='type'){for(const digit of String(q.answer))await page.locator('#qAnswers .key[aria-label="'+digit+'"]').tap();await page.locator('#qAnswers .key.go').tap();}
 else{for(const i of q.correct)await page.locator('#qAnswers .ord[data-i="'+i+'"]').tap();await page.locator('#checkOrder').tap();}
 assert.ok(await page.locator('#feedback.good').isVisible());
}
test('W1 real touch journey separates reached M and held, permits help, survives a pause and shows later shaky answers',async()=>{
 const{ctx,page,fehler}=await oeffnen(browser,server,{viewport:{width:768,height:1024},hasTouch:true});
 try{
  await anmelden(page,'student','mia',C.mia);await passwortSetzen(page,'Tiger-Lamp-River-4271');await page.waitForSelector('#home:not([hidden])');
  const openNumbers=async()=>{await page.locator('#subjects button.subject').filter({hasText:'Maths'}).tap();await page.locator('[data-item="numbers"]').tap();};
  const home=async()=>{await page.locator('#homeBtn').tap();if(await page.locator('#subjectBack').isVisible())await page.locator('#subjectBack').tap();};
  const enterParent=async(first=false)=>{await page.locator('#adultBtn').tap();await anmelden(page,'adult','papa',C.papa);if(first)await passwortSetzen(page,'Moon-Glass-Paper-8812');await page.waitForSelector('#pMenu');};
  await openNumbers();let relevant=0;
  for(let i=0;i<8;i++){const s=await zustand(page),q=s.round[s.idx];if((q.level||2)===2)relevant++;await tapRight(page,q);await page.locator('#nextBtn').tap();}
  assert.ok(relevant>=6);assert.equal(await page.locator('#resScore').textContent(),'8');await home();
  let a=await page.evaluate(()=>window.__g.assessQuest('numbers'));assert.equal(a.level,'m');assert.equal(a.days,1);
  assert.equal(await page.evaluate(()=>window.__g.openGaps().length),1,'M alone leaves gap open');
  await enterParent(true);let t=await mathe(page);assert.match(t,/Meeting expectations \(M\) erreicht/);assert.match(t,/Learning goal noch offen/);
  const journey=page.locator('#parent-quest-numbers [data-quest-journey="numbers"]');assert.equal(await journey.locator('[data-stage]').count(),4);assert.equal(await journey.locator('[data-stage="4"].done').count(),0);
  assert.match(await journey.innerText(),/Erste gewertete Einträge nach der Evaluation/);assert.match(await journey.innerText(),/von 6 bearbeitet/);
  await elternMenueAktion(page,'#parentClose',{touch:true});await page.waitForSelector('#home:not([hidden])');await openNumbers();
  for(let i=0;i<8;i++){const s=await zustand(page),q=s.round[s.idx];if(i===0){if(await page.locator('#takeChallenge').isVisible())await page.locator('#takeChallenge').tap();await page.locator('#helpBtn').tap();}await tapRight(page,q);await page.locator('#nextBtn').tap();}
  await home();await enterParent();t=await mathe(page);assert.match(t,/Learning goal geschlossen/);assert.equal(await journey.locator('[data-stage="4"].done').count(),1);
  assert.match(await journey.innerText(),/Gehalten · 5 von 6 beim ersten Versuch ohne erfasste Hilfe richtig/);assert.ok(await page.evaluate(()=>window.__g.gapData().journey['M-N1'].quests.numbers.checks.some(x=>x.help)),'help occupies a slot; the other five independent answers confirm');
  for(const lang of['de','en']){await mathe(page,lang);for(const viewport of[{width:390,height:1100},{width:530,height:1100},{width:768,height:1024},{width:820,height:1100},{width:1024,height:768}]){
   await page.setViewportSize(viewport);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.equal(await journey.locator('[data-stage]').count(),4);
   assertJourneyGeometry(await journeyGeometry(journey));
   // Counterexample: all four stages still exist, but an overflowing first
   // stage must fail. Restore the exact style before continuing real actions.
   const stage=journey.locator('[data-stage]').first(),style=await stage.getAttribute('style');await stage.evaluate(e=>e.style.width='200%');
   const broken=await journeyGeometry(journey);assert.throws(()=>assertJourneyGeometry(broken),assert.AssertionError,'geometry guard rejects a real overflowing canonical stage despite unchanged count');await stage.evaluate((e,style)=>style===null?e.removeAttribute('style'):e.setAttribute('style',style),style);assertJourneyGeometry(await journeyGeometry(journey));
   await elternSeite(page,'sheets');assert.ok(await page.locator('[data-gapact="hold"][data-gapstd="M-N1"]').evaluate(e=>e.getBoundingClientRect().height>=44));await mathe(page,lang);
   await journey.screenshot({path:process.env.BQ_HELD_SCREENSHOTS?process.env.BQ_HELD_SCREENSHOTS+'/'+lang+'-'+viewport.width+'.png':'/tmp/bq-held-'+lang+'-'+viewport.width+'.png'});
  }}
  await elternSeite(page,'sheets');await page.locator('[data-gapact="hold"][data-gapstd="M-N1"]').tap();assert.equal(await page.evaluate(()=>window.__g.openGaps().length),1);await mathe(page,'en');assert.ok(await journey.isVisible(),'existing authorized subject history stays actually reachable');assert.match(await journey.innerText(),/kept open by you/);await elternSeite(page,'sheets');
  await page.locator('[data-gapact="close"][data-gapstd="M-N1"]').tap();await mathe(page,'en');assert.ok(await journey.isVisible());assert.match(await journey.innerText(),/You chose “Stop extra practice\.”/);
  await page.evaluate(()=>{for(let i=0;i<25;i++)window.__g.recordAnswer({world:'numbers',level:2},false);});
  t=await mathe(page,'en');assert.match(t,/Shaky lately/);assert.equal(await page.evaluate(()=>window.__g.openGaps().length),0);
  await page.clock.install({time:Date.now()});await page.clock.setFixedTime(new Date(Date.now()+31*864e5));await page.reload();await page.waitForSelector('#pMenu:visible,#home:not([hidden]),#login:not([hidden])');
  if(!await page.locator('#pMenu').isVisible()){
   if(await page.locator('#home').isVisible())await page.locator('#adultBtn').tap();
   await anmelden(page,'adult','papa','Moon-Glass-Paper-8812');await page.waitForSelector('#pMenu');
  }
  t=await mathe(page,'en');assert.match(t,/Learning goal closed/);assert.match(t,/Shaky lately/);assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});
test('W1 parent shows the school M starting point with five wrong own answers and its actual basis',async()=>{
 const{ctx,page,fehler}=await oeffnen(browser,meetingServer,{viewport:{width:768,height:1024},hasTouch:true});
 try{
  await anmelden(page,'student','mia',C.mia);await passwortSetzen(page,'Tiger-Lamp-River-4271');await page.waitForSelector('#home:not([hidden])');
  const id=meetingServer.konten.users.find(u=>u.user==='mia').id;
  await page.evaluate(([id,day])=>{const a=Array.from({length:5},()=>({day,skill:'numbers',level:2,attempt:1,ok:false,help:false}));localStorage.setItem('bq2_'+id+'__attempts',JSON.stringify(a));localStorage.setItem('bq2_'+id+'__ev',JSON.stringify({numbers:a.map(x=>[x.day,2,0])}));},[id,tag(0)]);
  await page.locator('#adultBtn').tap();await anmelden(page,'adult','papa',C.papa);await passwortSetzen(page,'Moon-Glass-Paper-8812');await page.waitForSelector('#pMenu');
  for(const lang of['de','en']){
   if(await page.locator('#pBack').count())await page.locator('#pBack').tap();await sprache(page,lang);await page.locator('[data-psubj="maths"]').tap();
   const card=page.locator('[data-parent-quest="numbers"]');
   assert.equal(await card.locator('.pbasis').evaluate(d=>d.open),false);
   await card.locator(':scope > summary').click();assert.equal(await card.locator('.pbasis > .bq-inline-body').isVisible(),false);
   await card.locator('.pbasis > summary').tap();assert.ok(await card.locator('.pbasis > .bq-inline-body').isVisible());assert.match(await card.locator('[data-milestone=school] .bq-rating-outline').innerText(),/Meeting expectations \(M\)/);
   assert.match(await card.innerText(),lang==='de'?/Ausgangspunkt für Big Quest/:/Starting point for Big Quest/);assert.doesNotMatch(await card.innerText(),/Noch nicht einschätzbar|Not yet possible to judge/);
  }
  assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});
test('W1 affected explanatory text removes knowledge-day demands while descriptive calendars remain',async()=>{
 const{appLesen}=await import('../werkzeug/module.mjs');const html=appLesen('utf8');
 for(const old of['6 Antworten an 2 Tagen','6 answers on 2 days','KEY.minDays','KEY.meetsDays','KEY.extDays','CONF.days','8 Aufgaben an 3 Tagen','8 tasks on 3 days','20 Aufgaben an 5 Übungstagen','20 tasks on 5 practice days','fewer than 6 answers or fewer than 2 days'])assert.ok(!html.includes(old),old);
 assert.ok(html.includes('Belegumfang')&&html.includes('Evidence amount'));assert.ok(html.includes('in den letzten 14 Tagen')&&html.includes('in the last 14 days'));
 assert.ok(html.includes('Ein Ast je Fach entsteht durch die erste sichere Quest')&&html.includes('The first secure quest in a subject grows a branch'),'EP05 tree now follows the same secure knowledge');
 assert.ok(html.includes('gelöstes Neuland eine Blüte (kein Könnensnachweis)')&&html.includes('a solved discovery adds a flower (not proof of secure knowledge)'));
 assert.ok(!html.includes('nach 1, 3, 6, 10, 15 und 25 Tagen')&&!html.includes('after 1, 3, 6, 10, 15 and 25 days'),'no obsolete growth-by-days rule');
});

test('W1 independent-first touch: tip/example/solution preserve stars and raw correctness; separate failed groups stay visible',async()=>{
 const{ctx,page,fehler}=await oeffnen(browser,server,{viewport:{width:768,height:1024},hasTouch:true});
 try{
  await anmelden(page,'student','mia',C.mia);await passwortSetzen(page,'Tiger-Lamp-River-4271');await page.waitForSelector('#home:not([hidden])');
  await page.evaluate(()=>window.__g.prepareSyntheticM());assert.equal(await page.evaluate(()=>window.__g.standOf('numbers')),'M');assert.equal(await page.evaluate(()=>window.__g.gapData().journey['M-N1'].quests.numbers.checks.length),0);
  const plans=[['self','self','self','self','tip','wrong','self','self'],['example','solution','self','self','self','self','self','self'],Array(8).fill('self')],ledger=[];
  for(let r=0;r<plans.length;r++){
   await page.evaluate(()=>window.__g.actualQuestionRound());
   for(const mode of plans[r]){
    const z=await zustand(page),q=z.round[z.idx];assert.equal(q.coach.family,'missing-part');
    ledger.push({mode,bridge:!!q.bridge,assisted:!!q.assisted,independent:mode==='self'&&!q.bridge&&!q.assisted,ok:mode!=='wrong'&&mode!=='solution'});
    if(['tip','example','solution'].includes(mode))await page.locator('#helpBtn').tap();
    if(mode==='example'){assert.match(await page.locator('#helpBtn').innerText(),/example/);await page.locator('#helpBtn').tap();assert.ok(await page.locator('.worked').isVisible());}
    if(mode==='solution')await page.locator('#answerBtn').tap();
    else{
     // Independent numeric oracle for this genuine generated task.
     const n=q.coach.total-q.coach.parts.reduce((a,b)=>a+b,0)+(mode==='wrong'?1:0);
     for(const digit of String(n))await page.locator('#qAnswers .key[aria-label="'+digit+'"]').tap();await page.locator('#qAnswers .key.go').tap();
     if(mode==='wrong')await page.locator('#answerBtn').tap();else assert.ok(await page.locator('#feedback.good').isVisible());
    }
    await page.locator('#nextBtn').tap();
   }
   assert.equal(await page.locator('#resScore').textContent(),String(r<2?7:8),'helped successes keep stars; revealed solution and wrong first task do not');
   const p=await page.evaluate(()=>window.__g.gapData().journey['M-N1'].quests.numbers);
   const chunks=Array.from({length:Math.ceil(ledger.length/6)},(_,i)=>ledger.slice(i*6,i*6+6));
   const passed=chunks.findIndex(group=>group.length===6&&group.filter(x=>x.independent).length>=5),current=passed>=0?passed:Math.floor((ledger.length-1)/6);
   console.log('Synthetic touch ledger after round '+(r+1)+': '+JSON.stringify(ledger));
   assert.equal(!!p.held,passed>=0);assert.equal(p.groups.length,current);
   for(let i=0;i<current;i++){assert.deepEqual(p.groups[i].map(a=>a.independent),chunks[i].map(a=>a.independent));assert.deepEqual(p.groups[i].map(a=>a.ok),chunks[i].map(a=>a.ok));}
   assert.deepEqual(p.checks.map(a=>a.independent),chunks[current].map(a=>a.independent));
   if(r===0){assert.equal(p.held,undefined);assert.equal(p.groups[0].filter(a=>a.independent).length,4,'actually completed negative group');}
   if(r===2){assert.ok(p.held);assert.equal(p.groups.length,2);assert.equal(p.checks.filter(a=>a.independent).length,5,'actually completed later positive group, after real bridges');}
   await page.locator('#homeBtn').tap();
  }
  assert.deepEqual(ledger.map((q,i)=>q.bridge?i:-1).filter(i=>i>=0),[6,7,10,11,12],'actual queueBridge cards were worked through and never counted independent');
  await page.locator('#adultBtn').tap();await anmelden(page,'adult','papa',C.papa);await passwortSetzen(page,'Moon-Glass-Paper-8812');await page.waitForSelector('#pMenu');
  for(const lang of['de','en']){
   await mathe(page,lang);const j=page.locator('#parent-quest-numbers [data-quest-journey="numbers"]');const text=await j.innerText();
   assert.match(text,lang==='de'?/Gruppe 3/:/Group 3/);assert.match(text,lang==='de'?/Gruppe 1: 4 von 6/:/Group 1: 4 of 6/);assert.match(text,lang==='de'?/Gruppe 2: 0 von 6/:/Group 2: 0 of 6/);assert.match(text,lang==='de'?/beim ersten Versuch ohne erfasste Hilfe/:/on the first try with no recorded help/);
   for(const viewport of[{width:390,height:1100},{width:530,height:1100},{width:768,height:1024},{width:820,height:1100},{width:1024,height:768}]){await page.setViewportSize(viewport);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));}
  }
  assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});
