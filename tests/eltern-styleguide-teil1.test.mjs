// Real rendered application; isolated, labelled synthetic product data and local transport only.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {expand} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite,elternMenueAktion,browserStarten} from './app-hilfen.mjs';
import {evidenceFixture} from './eltern-styleguide-teil1-hilfen.mjs';
test('Teil1 migration: each correct opened Quest retains complete learning evidence and Evaluation destination',async t=>{
 const f=await evidenceFixture(t),p=f.page;
 if(process.env.BQ_MIGRATION_ONLY)assert.equal(await p.locator('.poverview-details').count(),1,'pre-deletion overview still exists');
 await p.locator('[data-psubj="maths"]').click();
 assert.equal(await p.locator('.pquest[open]').count(),0,'H01 fresh cards closed');
 if(process.env.BQ_MIGRATION_ONLY){assert.equal(await p.locator('#pSchool').count(),1,'pre-deletion school source still exists');assert.ok((await p.locator('#aboutBody').innerText()).includes('Zusammenfassung zum Fach'));}
 const saved=await p.evaluate(key=>localStorage.getItem(key),f.gapsKey);
 for(const [quest,marks]of[['numbers',['○','○','○','○','○','○']],['wordprob',['✓','×','?','✓','✓','✓']],['round',['✓','✓','✓','✓','✓','×']]]){
  const card=p.locator('#parent-quest-'+quest);await expand(p,'#parent-quest-'+quest);await expand(p,'#parent-quest-'+quest+' [data-quest-journey]');
  const journey=card.locator('[data-quest-journey="'+quest+'"]');assert.equal(await journey.count(),1);
  assert.equal(await journey.locator('[data-stage]').count(),4,'all four evidence stages');
  assert.deepEqual(await journey.locator('.gjdot').allTextContents(),marks,'exact per-quest six-answer evidence');
  assert.ok((await journey.innerText()).includes('3 von 6 richtig'),'initial comparison retained');
  assert.ok((await journey.innerText()).includes('5 von 6 richtig'),'recent comparison retained');
  if(quest==='round'){assert.ok((await journey.innerText()).includes('Gruppe 1:'));assert.ok((await journey.innerText()).includes('Gruppe 2'));assert.equal(await journey.locator('.bq-notice--warning').count(),1,'later uncertainty remains visible');}
  if(quest==='wordprob')assert.equal(await journey.locator('[data-stage="4"] .gjdot').nth(2).getAttribute('aria-label'),'3: ?','unknown independence preserved');
 }
 assert.equal(await p.evaluate(key=>localStorage.getItem(key),f.gapsKey),saved,'reading and migration do not rewrite stored evidence');
 await p.locator('#parent-quest-wordprob [data-pevaluation]').click();
 const detail=p.locator('[data-psdetrow]:not([hidden])');await detail.waitFor();
 const text=await detail.innerText();for(const value of['Requires support (RS)','Consolidating (C)','Synthetischer nächster Schritt.','Synthetic further assessments','Synthetic self-management','selbstständig','Daraus im automatischen Fokus','Word Problems'])assert.ok(text.includes(value),'Evaluation retains '+value);
 assert.deepEqual(f.errors,[]);
});

test('Teil1 current signed-in accounts: two Quests sharing a standard keep their own event-derived evidence',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 const today=new Date().toISOString().slice(0,10);
 await p.evaluate(day=>window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[{day,area:'math',title:'Synthetic modern evidence',std:{'M-N4':'C'},quests:['combos','wordprob'],next:{de:'Synthetischer moderner Schritt.',en:'Synthetic modern next step.'},focusNext:['wordprob'],atlHeading:'Synthetic modern assessments',atl:{'Synthetic collaboration':'Ind.'}}]}}),today);
 await p.evaluate(()=>window.__step2.kontoAbgleich());await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());
 await f.K.page.evaluate(day=>{for(const skill of['combos','wordprob'])for(let i=0;i<12;i++)window.__step2.eventHook('answer',{day,skill,level:2,attempt:1,ok:skill==='wordprob'||i%2===0,qid:'synthetic-journey-'+skill+'-'+i,help:false,hintShown:false,exampleShown:false,solutionShown:false});},today);
 await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());await p.evaluate(()=>window.__step2.kontoAbgleich());await elternSeite(p,'home');
 await elternMenueAktion(p,'.phdr [data-plang="de"]');await p.locator('[data-psubj="maths"]').click();
 for(const quest of['combos','wordprob']){await expand(p,'#parent-quest-'+quest);await expand(p,'#parent-quest-'+quest+' [data-quest-journey]');}
 const a=p.locator('#parent-quest-combos [data-quest-journey]'),b=p.locator('#parent-quest-wordprob [data-quest-journey]');
 assert.ok((await a.locator('[data-stage="2"]').innerText()).includes('3 von 6 richtig'),'combos own 3/6 retained');
 assert.ok((await b.locator('[data-stage="2"]').innerText()).includes('6 von 6 richtig'),'Word Problems own 6/6 retained');
 assert.deepEqual(await a.locator('.gjdot').allTextContents(),['○','○','○','○','○','○'],'combos does not inherit best other Quest held proof');
 assert.deepEqual(await b.locator('.gjdot').allTextContents(),['✓','✓','✓','✓','✓','✓'],'actual child events produce own held evidence');
 await p.locator('#parent-quest-wordprob [data-pevaluation]').click();const detail=p.locator('[data-psdetrow]:not([hidden])');await detail.waitFor();const text=await detail.innerText();for(const value of['Consolidating (C)','Synthetischer moderner Schritt.','Synthetic modern assessments','Synthetic collaboration','selbstständig','Daraus im automatischen Fokus'])assert.ok(text.includes(value),'current Evaluation retains '+value);
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});

test('Teil1 removed duplicates have stronger destinations, full support answer and restorable concept page',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 await elternMenueAktion(p,'.phdr [data-plang="de"]');
 assert.equal(await p.locator('.poverview-details,[data-psec="concept"],[data-psec="support"],#pSummary').count(),0,'only authorized overview duplicates removed');
 await p.locator('[data-psubj="maths"]').click();assert.equal(await p.locator('#pSchool').count(),0,'old school block removed');assert.ok(!(await p.locator('#aboutBody').innerText()).includes('Zusammenfassung zum Fach'));
 assert.equal(await p.locator('#pBack').innerText(),'‹ Übersicht');
 await expand(p,'#parent-quest-numbers');await expand(p,'#parent-quest-numbers .phelpq');await p.locator('#parent-quest-numbers .phelpq').scrollIntoViewIfNeeded();const y=await p.evaluate(()=>scrollY);
 await p.locator('#pHelp').evaluate(e=>e.click());assert.equal(await p.locator('#pHelpBack').innerText(),'‹ Übersicht');await expand(p,'#pQuickAnswers');await expand(p,'[data-faq="support"]');
 const support=p.locator('[data-faq="support"]');assert.equal(await support.locator('ol > li').count(),5);assert.ok((await support.innerText()).includes('2–3 Runden pro Woche'));assert.equal(await support.locator('a[href*="/kalender"]').count(),1);
 await p.locator('#pLearnMore [data-phelp-concept="control"]').click();assert.equal(await p.locator('[data-parent-concept]').count(),1,'dedicated Concept page');assert.equal(await p.locator('.pwhere,[data-psec="concept"]').count(),0);
 const titles=await p.locator('[data-parent-concept] > details > summary h2').allTextContents();for(const title of['Grundidee','Aufbau','So lernt das Kind','Helfen wie die Schule','Wie Big Quest einstuft','Learning goals erreichen','Genaue Schwellen','Herkunft der Aufgaben','Quellen'])assert.ok(titles.includes(title),'own canonical chapter '+title);
 const thresholds=p.locator('[data-parent-concept] > details').filter({has:p.locator(':scope > summary h2',{hasText:'Genaue Schwellen'})});await thresholds.locator(':scope > summary').click();
 await p.locator('#pConceptBack').click();assert.equal(await support.evaluate(e=>e.open),true,'Concept Back retains FAQ disclosure');
 await p.goForward();await p.locator('[data-parent-concept]').waitFor();assert.equal(await thresholds.evaluate(e=>e.open),true,'forward restores Concept section');await p.goBack();await p.locator('[data-faq="support"]').waitFor();await p.goBack();await p.locator('#parent-quest-numbers').waitFor();
 assert.equal(await p.locator('#parent-quest-numbers').evaluate(e=>e.open),true);assert.equal(await p.locator('#parent-quest-numbers .phelpq').evaluate(e=>e.open),true);assert.ok(Math.abs(await p.evaluate(()=>scrollY)-y)<3,'browser Back retains subject reading position');
 await p.locator('#pHelp').click();await p.locator('#pHelpBack').click();await p.locator('#pWhere').waitFor();assert.equal(await p.locator('.pquest').count(),0,'Overview-labelled link reaches Overview');
 assert.deepEqual(f.errors,[]);
});

test('Teil1 Help uses actual container width; every message badge stays whole in DE/EN, Honey light/dark at390/530/820',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 await p.locator('#pHelp').click();await expand(p,'#pMessages');
 for(const width of[390,530,554,556,558,820])for(const lang of['de','en'])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:1000});await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
  const layout=await p.evaluate(()=>{const body=document.querySelector('#aboutBody'),row=document.querySelector('#pFirstSteps .bq-step-row'),link=row.querySelector('a'),codes=[...document.querySelectorAll('.pissue > summary > .bq-badge')];return{containerType:getComputedStyle(body).containerType,width:body.getBoundingClientRect().width,columns:getComputedStyle(row).gridTemplateColumns.split(' ').length,linkColumn:getComputedStyle(link).gridColumnStart,codes:codes.map(e=>{const r=document.createRange();r.selectNodeContents(e);return{text:e.textContent,lines:new Set([...r.getClientRects()].filter(r=>r.width).map(r=>Math.round(r.top))).size,shrink:getComputedStyle(e).flexShrink};}),maxWidth:getComputedStyle(document.querySelector('#app')).maxWidth,overflow:document.documentElement.scrollWidth>innerWidth};});
  assert.equal(layout.containerType,'inline-size');assert.equal(layout.columns,layout.width<=520?2:3,'canonical step recipe responds to available width');assert.equal(layout.linkColumn,layout.width<=520?'2':'auto');assert.equal(layout.maxWidth,'560px');assert.equal(layout.codes.length,7);assert.ok(layout.codes.every(c=>/^BQ-\d{4}$/.test(c.text)&&c.lines===1&&c.shrink==='0'),'all seven actual code strings remain whole');assert.equal(layout.overflow,false);
 }
 assert.deepEqual(f.errors,[]);
});

test('Teil1 Areas-of-Development-only Quest links to its original Evaluation without inventing a rating',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 const day=new Date().toISOString().slice(0,10);await p.evaluate(day=>window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[{day,area:'math',title:'Synthetic unrated next step',std:{},quests:['combos'],focusNext:['combos'],next:{de:'Synthetischer Originaltext ohne Note.',en:'Synthetic original text without a rating.'}}]}}),day);
 await elternMenueAktion(p,'.phdr [data-plang="de"]');await p.locator('[data-psubj="maths"]').click();await expand(p,'#parent-quest-combos');
 const assessment=p.locator('#parent-quest-combos .passessment');assert.ok((await assessment.innerText()).includes('Areas of Development'));assert.ok((await assessment.innerText()).includes('ohne Einstufung'));assert.equal(await assessment.locator('.bq-rating-outline').count(),0);
 await assessment.locator('[data-pevaluation]').click();const detail=p.locator('[data-psdetrow]:not([hidden])');await detail.waitFor();assert.ok((await detail.innerText()).includes('Synthetischer Originaltext ohne Note.'));assert.deepEqual(f.errors,[]);
});

test('Teil1 visible in-body Concept link and Back retain the actual Help reading origin; import action preserves English and actual route',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 await p.locator('#pHelp').click();await elternMenueAktion(p,'.phdr [data-plang="de"]');
 const action=p.locator('#pFirstSteps [data-evaluation-new]');assert.equal(await action.innerText(),'Evaluations ›');assert.equal((await action.getAttribute('href')).split('?')[0],'#eltern/evaluations');
 await elternMenueAktion(p,'.phdr [data-plang="en"]');assert.equal(await action.innerText(),'Bring in an evaluation ›','unchanged existing English action words');await action.click();await p.locator('#pSchoolEvaluation [name="source"]').waitFor();await p.goBack();await p.locator('#pFirstSteps').waitFor();
 await expand(p,'#pQuickAnswers');await expand(p,'[data-faq="support"]');const link=p.locator('[data-faq="support"] [data-phelp-concept]');await link.scrollIntoViewIfNeeded();
 const origin=await link.evaluate(e=>{const r=e.getBoundingClientRect();return{scrollY,top:r.top,bottom:r.bottom,viewport:innerHeight};});assert.ok(origin.top>=-1&&origin.bottom<=origin.viewport+1,'actual in-body link already visible before clicking '+JSON.stringify(origin));
 await link.click();await p.locator('[data-parent-concept]').waitFor();await p.locator('#pConceptBack').click();await link.waitFor();const restored=await link.evaluate(e=>({scrollY,top:e.getBoundingClientRect().top}));
 assert.ok(Math.abs(restored.scrollY-origin.scrollY)<3);assert.ok(Math.abs(restored.top-origin.top)<3);assert.equal(await p.locator('[data-faq="support"]').evaluate(e=>e.open),true);assert.deepEqual(f.errors,[]);
});
