import {compactHelp,openHelpSection} from './bq-417-hilfe.mjs';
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
 await expand(p,'#parent-quest-wordprob [data-part=school]');await p.locator('#parent-quest-wordprob [data-pevaluation]').click();
 const detail=p.locator('[data-psdetrow]:not([hidden])');await detail.waitFor();
 const titleHeading=detail.locator('h3.bq-mini-title').filter({hasText:'Synthetic further assessments'});assert.equal(await titleHeading.textContent(),'Synthetic further assessments');assert.equal(await titleHeading.isVisible(),true);assert.deepEqual(await titleHeading.evaluate(e=>({size:getComputedStyle(e).fontSize,transform:getComputedStyle(e).textTransform})),{size:'16px',transform:'uppercase'});const text=await detail.innerText();for(const value of['Requires support (RS)','Consolidating (C)','Synthetischer nächster Schritt.','Synthetic self-management','selbstständig','Daraus im automatischen Fokus','Word Problems'])assert.ok(text.includes(value),'Evaluation retains '+value);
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
 await expand(p,'#parent-quest-wordprob [data-part=school]');await p.locator('#parent-quest-wordprob [data-pevaluation]').click();const detail=p.locator('[data-psdetrow]:not([hidden])');await detail.waitFor();const titleHeading=detail.locator('h3.bq-mini-title').filter({hasText:'Synthetic modern assessments'});assert.equal(await titleHeading.textContent(),'Synthetic modern assessments');assert.equal(await titleHeading.isVisible(),true);assert.deepEqual(await titleHeading.evaluate(e=>({size:getComputedStyle(e).fontSize,transform:getComputedStyle(e).textTransform})),{size:'16px',transform:'uppercase'});const text=await detail.innerText();for(const value of['Consolidating (C)','Synthetischer moderner Schritt.','Synthetic collaboration','selbstständig','Daraus im automatischen Fokus'])assert.ok(text.includes(value),'current Evaluation retains '+value);
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});

test('Teil1 removed duplicates have stronger destinations, full support answer and restorable concept page',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 await elternMenueAktion(p,'.phdr [data-plang="de"]');
 assert.equal(await p.locator('.poverview-details,[data-psec="concept"],[data-psec="support"],#pSummary').count(),0,'only authorized overview duplicates removed');
 await p.locator('[data-psubj="maths"]').click();assert.equal(await p.locator('#pSchool').count(),0,'old school block removed');assert.ok(!(await p.locator('#aboutBody').innerText()).includes('Zusammenfassung zum Fach'));
 assert.equal(await p.locator('#pBack').innerText(),'‹ Übersicht');
 await expand(p,'#parent-quest-numbers');assert.equal(await p.locator('#parent-quest-numbers [data-part=guide]').evaluate(e=>e.open),false,'R07.2 opens empty topics with the explanation closed');assert.equal(await p.locator('#parent-quest-numbers .phelpq').evaluate(e=>e.open),false,'F-018 inner advice starts closed');await expand(p,'#parent-quest-numbers [data-part=guide]');await p.locator('#parent-quest-numbers [data-part=guide] > summary').click();assert.equal(await p.locator('#parent-quest-numbers [data-part=guide]').evaluate(e=>e.open),false,'native user collapse');await expand(p,'#parent-quest-numbers .phelpq');await p.locator('#parent-quest-numbers .phelpq').scrollIntoViewIfNeeded();const y=await p.evaluate(()=>scrollY);
 await p.locator('#pHelp').evaluate(e=>e.click());assert.equal(await p.locator('#pHelpBack').innerText(),'‹ Übersicht');await expand(p,'#pQuickAnswers');await expand(p,'[data-faq="support"]');
 const support=p.locator('[data-faq="support"]');assert.equal(await support.locator('ol > li').count(),5);assert.ok((await support.innerText()).includes('2–3 Runden pro Woche'));assert.equal(await support.locator('a[href*="/kalender"]').count(),1);
 await p.locator('#pReadConcept').click();assert.equal(await p.locator('[data-parent-concept]').count(),1,'dedicated Concept page');assert.equal(await p.locator('.pwhere,[data-psec="concept"]').count(),0);
 const titles=await p.locator('[data-parent-concept] > details > summary h2').allTextContents();for(const title of['Grundidee','Aufbau','So lernt das Kind','Helfen wie die Schule','Wie Big Quest einstuft','Learning goals erreichen','Genaue Schwellen','Herkunft der Aufgaben','Quellen'])assert.ok(titles.includes(title),'own canonical chapter '+title);
 const thresholds=p.locator('[data-parent-concept] > details').filter({has:p.locator(':scope > summary h2',{hasText:'Genaue Schwellen'})});await thresholds.locator(':scope > summary').click();
 await p.locator('#pConceptBack').click();assert.equal(await support.evaluate(e=>e.open),true,'Concept Back retains FAQ disclosure');
 await p.goForward();await p.locator('[data-parent-concept]').waitFor();assert.equal(await thresholds.evaluate(e=>e.open),true,'forward restores Concept section');await p.goBack();await p.locator('[data-faq="support"]').waitFor();await p.goBack();await p.locator('#parent-quest-numbers').waitFor();
 assert.equal(await p.locator('#parent-quest-numbers').evaluate(e=>e.open),true);assert.equal(await p.locator('#parent-quest-numbers .phelpq').evaluate(e=>e.open),true);assert.equal(await p.locator('#parent-quest-numbers [data-part=guide]').evaluate(e=>e.open),false,'Back retains explicit native inner collapse');assert.ok(Math.abs(await p.evaluate(()=>scrollY)-y)<3,'browser Back retains subject reading position');
 await p.locator('#pHelp').click();await p.locator('#pHelpBack').click();await p.locator('#pWhere').waitFor();assert.equal(await p.locator('.pquest').count(),0,'Overview-labelled link reaches Overview');
 assert.deepEqual(f.errors,[]);
});

test('Teil1 Help uses actual container width; every message retains its internal identifier only in DE/EN, Honey light/dark at390/530/820',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 await p.locator('#pHelp').click();await expand(p,'#pMessages');
 for(const width of[390,530,554,556,558,820])for(const lang of['de','en'])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:1000});await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
  const layout=await p.evaluate(()=>{const body=document.querySelector('#aboutBody'),row=document.querySelector('#pFirstSteps .bq-step-row'),link=row.querySelector('a'),codes=[...document.querySelectorAll('.pissue[data-issue] > summary')];return{containerType:getComputedStyle(body).containerType,width:body.getBoundingClientRect().width,columns:getComputedStyle(row).gridTemplateColumns.split(' ').length,linkColumn:getComputedStyle(link).gridColumnStart,codes:codes.map(e=>({code:e.parentElement.dataset.issue,text:e.innerText})), maxWidth:getComputedStyle(document.querySelector('#app')).maxWidth,overflow:document.documentElement.scrollWidth>innerWidth};});
  assert.equal(layout.containerType,'inline-size');assert.equal(layout.columns,layout.width<=520?2:3,'canonical step recipe responds to available width');assert.equal(layout.linkColumn,layout.width<=520?'2':'auto');assert.equal(layout.maxWidth,'560px');assert.deepEqual(layout.codes.map(c=>c.code).sort(),['BQ-1001','BQ-2001','BQ-2002','BQ-2003','BQ-2004','BQ-2005','BQ-2006','BQ-2007','BQ-3001','BQ-3002','BQ-5001','BQ-5002','BQ-5003']);assert.ok(layout.codes.every(c=>c.text.trim().startsWith(c.code+' · ')&&c.text.trim().length>c.code.length+3),'D-06: each catalogue title displays its own identifier');assert.equal(layout.overflow,false);
 }
 assert.deepEqual(f.errors,[]);
});

test('Teil1 Areas-of-Development-only Quest links to its original Evaluation without inventing a rating',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 const day=new Date().toISOString().slice(0,10);await p.evaluate(day=>window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[{day,area:'math',title:'Synthetic unrated next step',std:{},quests:['combos'],focusNext:['combos'],next:{de:'Synthetischer Originaltext ohne Note.',en:'Synthetic original text without a rating.'}}]}}),day);
 await elternMenueAktion(p,'.phdr [data-plang="de"]');await p.locator('[data-psubj="maths"]').click();await expand(p,'#parent-quest-combos');
 await expand(p,'#parent-quest-combos [data-part=school]');const assessment=p.locator('#parent-quest-combos [data-part=school]');assert.ok((await assessment.innerText()).includes('Areas of Development'));assert.ok((await assessment.innerText()).includes('ohne Einstufung'));assert.equal(await assessment.locator('.bq-rating-outline').count(),0);
 await assessment.locator('[data-pevaluation]').click();const detail=p.locator('[data-psdetrow]:not([hidden])');await detail.waitFor();assert.ok((await detail.innerText()).includes('Synthetischer Originaltext ohne Note.'));assert.deepEqual(f.errors,[]);
});

test('Teil1 visible in-body Concept link and Back retain the actual Help reading origin; import action preserves English and actual route',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 await p.locator('#pHelp').click();await elternMenueAktion(p,'.phdr [data-plang="de"]');
 await compactHelp(p);await openHelpSection(p,'pFirstSteps');
 const originHash=new URL(p.url()).hash;
 const selected=await p.evaluate(()=>window.__step2.selectedId());
 assert.ok(selected);
 assert.equal(new URLSearchParams(originHash.split('?')[1]).get('kind'),selected);
 const action=p.locator('#pFirstSteps [data-evaluation-new]');assert.equal(await action.innerText(),'Evaluations ›');assert.equal((await action.getAttribute('href')).split('?')[0],'#eltern/evaluations');
 await elternMenueAktion(p,'.phdr [data-plang="en"]');await openHelpSection(p,'pFirstSteps');assert.equal(await action.innerText(),'Bring in an evaluation ›','unchanged existing English action words');await action.click();await p.locator('#pSchoolEvaluation [name="source"]').waitFor();assert.equal(await p.evaluate(()=>window.__step2.selectedId()),selected);
 await p.goBack();await p.locator('details.phelp-section#pFirstSteps[open]').waitFor();
 assert.equal(new URL(p.url()).hash,originHash);
 assert.equal(await action.innerText(),'Bring in an evaluation ›');
 await expand(p,'#pQuickAnswers');await expand(p,'[data-faq="support"]');const link=p.locator('[data-faq="support"] [data-phelp-concept]');await link.scrollIntoViewIfNeeded();
 const origin=await link.evaluate(e=>{const r=e.getBoundingClientRect();return{scrollY,top:r.top,bottom:r.bottom,viewport:innerHeight};});assert.ok(origin.top>=-1&&origin.bottom<=origin.viewport+1,'actual in-body link already visible before clicking '+JSON.stringify(origin));
 await link.click();await p.locator('[data-parent-concept]').waitFor();await p.locator('#pConceptBack').click();await link.waitFor();const restored=await link.evaluate(e=>({scrollY,top:e.getBoundingClientRect().top}));
 assert.equal(new URL(p.url()).hash,originHash);
 assert.equal(await p.evaluate(()=>window.__step2.selectedId()),selected);
 assert.ok(Math.abs(restored.scrollY-origin.scrollY)<3);assert.ok(Math.abs(restored.top-origin.top)<3);assert.equal(await p.locator('[data-faq="support"]').evaluate(e=>e.open),true);assert.deepEqual(f.errors,[]);
});

test('Teil1 parent worksheet uses canonical inline Help/actions and restores the unchanged child dialog',async t=>{
 const {appServer,appOeffnen,elternOeffnen,zurStart}=await import('./app-hilfen.mjs');const server=await appServer(),browser=await browserStarten();t.after(async()=>{await browser.close();server.close();});const f=await appOeffnen(browser,server.url),p=f.page;
 const childPaint=()=>p.locator('#sheetDlg').evaluate(d=>({description:d.querySelector('p.small').innerHTML,rows:[...d.querySelectorAll(':scope > .row')].map(e=>[...e.classList].sort()),buttons:[...d.querySelectorAll(':scope > .row > button')].map(e=>({id:e.id,class:e.className,flex:getComputedStyle(e).flex}))}));
 const before=await childPaint();await elternOeffnen(p);await p.locator('[data-psubj="maths"]').click();await expand(p,'#parent-quest-round');await p.locator('[data-psheetq="round"]').click();await p.locator('#sheetDlg[open]').waitFor();
 const d=p.locator('#sheetDlg');assert.equal(await d.getAttribute('data-parent-sheet'),'');assert.equal(await d.locator(':scope > .row').count(),0,'old stretch rule does not apply to parent actions');assert.equal(await d.locator(':scope > [data-sheet-actions].bq-actions').count(),3);assert.equal(await d.locator('[data-help="sheet"]').isVisible(),false);assert.equal(await d.locator('[data-parent-sheet-help]').evaluate(e=>e.open),false);
 const saved=await p.evaluate(()=>localStorage.getItem('bq2_sheets'));await d.locator('[data-parent-sheet-help] > summary').click();assert.equal(await d.locator('[data-parent-sheet-help] .bq-inline-body p').count(),2);assert.match(await d.innerText(),/A sheet with 6 tasks and a writing task/);assert.equal(await p.evaluate(()=>localStorage.getItem('bq2_sheets')),saved,'inline help never rewrites worksheet data');
 const canonical=await d.locator('#sheetPdf').evaluate(e=>{const r=e.getBoundingClientRect(),a=e.parentElement.getBoundingClientRect();return{width:r.width,available:a.width,flex:getComputedStyle(e).flex};});assert.ok(canonical.width<canonical.available,'canonical intrinsic action instead of old full-width row');assert.equal(canonical.flex,'0 1 auto');
 await p.locator('#sheetClose').click();await elternMenueAktion(p,'#parentClose');await zurStart(p);await p.locator('#sheetBtn').click();assert.equal(await d.locator('[data-parent-sheet-help]').count(),0);assert.equal(await d.locator('[data-help="sheet"]').isVisible(),true);assert.deepEqual(await childPaint(),before,'exact original child dialog description, row classes and button paint restored');assert.deepEqual(f.fehler,[]);
});

test('Teil1 relocated Concept source/school links and configured Help mail preserve departure confirmation and real reading origin',async t=>{
 const {readFile,writeFile}=await import('node:fs/promises'),{root,styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs'),{historicalModuleRoot}=await import('./ui-korrektur-erhalt-hilfen.mjs'),{detailsOeffnen}=await import('./app-hilfen.mjs');
 const modules=await historicalModuleRoot(t,'7d494108',root);
 // The fixture uses today's app controller. Supply its sync and daily-content dependencies while
 // keeping the exact historical Help module and the configured-address check.
 for(const name of ['anmeldung','geraeteabgleich','github','konto','parent-loading','tagesinhalte']){
  await writeFile(modules+'/'+name+'.mjs',await readFile(root+'src/module/'+name+'.mjs'));
 }
 const file=modules+'/elternuebersicht.mjs',moduleText=await readFile(file,'utf8');assert.ok(moduleText.includes("export const BQ_SUPPORT_EMAIL = '';"));await writeFile(file,moduleText.replace("export const BQ_SUPPORT_EMAIL = '';","export const BQ_SUPPORT_EMAIL = 'synthetic-support@example.invalid';"));
 const raw=await readFile(root+'index.html','utf8'),source=raw.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__teil1ExitCalls=[];performParentExit=(url,target)=>window.__teil1ExitCalls.push({url,target});})();</script>`),f=await styledFixture(t,{source,moduleRoot:modules}),p=f.page;
 await p.locator('#pHelp').click();await p.locator('#pReadConcept').click();await detailsOeffnen(p,'[data-parent-concept] details');
 for(const school of[false,true]){
  const links=p.locator('[data-parent-concept] a[href]'),selector=await links.evaluateAll((xs,school)=>xs.filter(e=>/^https?:/.test(e.href)&&(/\.bis-school\.com$|^bis-school\.com$/.test(new URL(e.href).hostname)===school)).map(e=>e.getAttribute('href'))[0],school);assert.ok(selector,school?'actual school category':'actual source category');const link=p.locator('[data-parent-concept] a[href="'+selector+'"]').first();await link.scrollIntoViewIfNeeded();const before=await link.evaluate(e=>({scroll:scrollY,top:e.getBoundingClientRect().top,open:[...document.querySelectorAll('[data-parent-concept] details')].map(d=>d.open)})),count=await p.evaluate(()=>window.__teil1ExitCalls.length);
  for(const action of['cancel','escape']){await link.click();const q=p.locator('.bq-exit-question');await q.waitFor();assert.equal(await q.locator('h3').innerText(),school?'Website der Schule':'Quelle öffnen');assert.equal(await p.evaluate(()=>window.__teil1ExitCalls.length),count,'no departure before Continue');if(action==='cancel')await q.locator('[data-parent-exit-cancel]').click();else await p.keyboard.press('Escape');assert.equal(await q.count(),0);assert.equal(await link.evaluate(e=>e===document.activeElement),true);const after=await link.evaluate(e=>({scroll:scrollY,top:e.getBoundingClientRect().top,open:[...document.querySelectorAll('[data-parent-concept] details')].map(d=>d.open)}));assert.deepEqual(after.open,before.open);assert.ok(Math.abs(after.scroll-before.scroll)<3&&Math.abs(after.top-before.top)<3,'Cancel/Escape retains actual source reading position');}
  await link.click();await p.locator('[data-parent-exit-continue]').click();await p.waitForFunction(n=>window.__teil1ExitCalls.length===n,count+1);assert.equal((await p.evaluate(()=>window.__teil1ExitCalls.at(-1))).url,selector);assert.equal(await link.evaluate(e=>e===document.activeElement),true);
 }
 await p.locator('#pConceptBack').click();await expand(p,'#pMessages');await expand(p,'[data-issue="BQ-1001"]');const mail=p.locator('[data-support-mail="BQ-1001"]'),count=await p.evaluate(()=>window.__teil1ExitCalls.length);await mail.scrollIntoViewIfNeeded();
 for(const action of['cancel','escape']){await mail.click();assert.equal(await p.locator('.bq-exit-question h3').innerText(),'Meldung per E-Mail');assert.equal(await p.evaluate(()=>window.__teil1ExitCalls.length),count);if(action==='cancel')await p.locator('[data-parent-exit-cancel]').click();else await p.keyboard.press('Escape');assert.equal(await mail.evaluate(e=>e===document.activeElement),true);}
 await mail.click();await p.locator('[data-parent-exit-continue]').click();await p.waitForFunction(n=>window.__teil1ExitCalls.length===n,count+1);const call=await p.evaluate(()=>window.__teil1ExitCalls.at(-1));assert.ok(call.url.startsWith('mailto:synthetic-support%40example.invalid?'));assert.ok(!call.url.includes('Synthetic%20Child'));assert.equal(call.target,'_self');assert.deepEqual(f.errors,[]);
});

test('Teil1 overview omits Automatic and Manual focus lines, retains menu route, empty feedback and extras-off visibility without changing learning data',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs'),{focusOeffnen,focusModus}=await import('./app-hilfen.mjs'),{FEEDBACK_TEXT}=await import('../src/module/inhaltsfeedback.mjs');const f=await styledFixture(t),p=f.page;
 const noFocusLine=async()=>{
  assert.equal(await p.locator('#aboutBody [data-practice-link]').count(),0);
  assert.doesNotMatch(await p.locator('#aboutBody').innerText(),/Aufgaben wählen Sie selbst|Aufgaben wählt Big Quest automatisch|You choose the tasks|Big Quest picks the tasks automatically|Anpassen ›|Adjust ›/);
 };
 for(const lang of ['en','de']){await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await noFocusLine();}
 assert.equal(await p.locator('#pContentFeedback > p').innerText(),FEEDBACK_TEXT.de.empty);assert.equal(await p.locator('#pDailyExplain').count(),1);
 await focusOeffnen(p);await focusModus(p,'manual');await elternSeite(p,'home');const reading=await p.evaluate(()=>({hash:location.hash,attempts:window.__step2.read('attempts',[])}));
 for(const lang of['de','en']){await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await noFocusLine();assert.equal(await p.locator('#pContentFeedback > p').innerText(),FEEDBACK_TEXT[lang].empty);assert.equal(await p.locator('#pWhere > p.bq-muted:last-child').innerText(),lang==='de'?'Learning goals und Areas of Development aus den Evaluations stehen in der Fachansicht.':'Learning goals and Areas of Development from evaluations appear in the subject view.');await elternMenueAktion(p,'#pPractice');assert.equal(await p.evaluate(()=>location.hash.split('?')[0]),'#eltern/steuerung');await p.locator('#pPracticeBack').waitFor();await p.goBack();await p.locator('#pWhere').waitFor();assert.equal(await p.evaluate(()=>location.hash),reading.hash);}
 await elternSeite(p,'extras');for(const key of['joke','story','word','explain']){const b=p.locator('[data-extra="'+key+'"]');if(await b.getAttribute('aria-checked')==='true')await b.click();}await elternSeite(p,'home');assert.equal(await p.locator('#pContentFeedback,#pDailyExplain').count(),0,'all disabled extras remain absent, no invented empty block');assert.deepEqual(await p.evaluate(()=>window.__step2.read('attempts',[])),reading.attempts,'optional settings/display never rewrite learning answers');assert.deepEqual(f.errors,[]);
});

test('Teil1 parent preview uses canonical interactive MC and genuine numeric surfaces, preserves generated content and restores child nodes',async t=>{
 const {parentPreviewFixture}=await import('./eltern-styleguide-preview-hilfen.mjs');const {createHash}=await import('node:crypto');const hash=x=>createHash('sha256').update(x).digest('hex');
 const f=await parentPreviewFixture(t,{viewport:{width:530,height:1100}}),p=f.page;
 await p.locator('[data-psubj="maths"]').click();await expand(p,'#parent-quest-numbers');
 await p.evaluate(()=>window.__parentPreviewFixture.markChild());
 const before=hash(await p.evaluate(()=>window.__parentPreviewFixture.learning()));
 let preservedVisual=false;
 for(const kind of['mc','type']){
  await p.locator('[data-ppreview="numbers"]').click();const q=await p.evaluate(kind=>window.__parentPreviewFixture.select(kind,true)||window.__parentPreviewFixture.select(kind),kind);preservedVisual||=!!q?.visual;t.diagnostic('seed417 actual '+kind+' round kinds: '+JSON.stringify(await p.evaluate(()=>window.__parentPreviewFixture.kinds())));assert.equal(await p.evaluate(()=>window.__parentPreviewFixture.randomRestored()),true,'test RNG restored after synchronous real round generation');assert.ok(q,'real generated '+kind+' question present');assert.equal(q.kind,kind);
  const card=p.locator('[data-parent-task-preview]');assert.equal(await card.locator(':scope.bq-card > .bq-row').count(),1);assert.equal(await card.locator('#quitBtn.bq-button--secondary:not(:disabled)').count(),1);
  assert.equal(await card.locator('.topbar,.chip,.qcard,.answers,.numpad,.opt,.key,h2').count(),0,'no child layout classes in parent surface');
  assert.equal(await card.locator('section.bq-soft-card.bq-stack > h3#qPrompt').innerHTML(),q.prompt);assert.equal(await card.locator('#qVisual').innerHTML(),await p.evaluate(v=>{const d=document.createElement('div');d.innerHTML=v;return d.innerHTML;},q.visual),'actual illustration/number line retained');
  assert.equal(await card.locator('#dots .bq-dot').count(),q.count);assert.equal(await card.locator('#dots .bq-dot--outline').count(),1);assert.equal(await card.locator('#dots').getAttribute('aria-label'),`Question ${q.index+1} of ${q.count}`);
  assert.equal(await card.locator('#qLabel').innerText(),(q.label+` · Question ${q.index+1} of ${q.count}`).toUpperCase());
  if(kind==='mc'){assert.equal(await card.locator('#qAnswers > button').count(),q.options.length);const options=await card.locator('#qAnswers > button').allTextContents();if(!q.htmlOptions)assert.deepEqual(options,q.options.map(String));}
  else {assert.equal(await card.locator('output#typedOut.bq-soft-card').innerText(),'—');assert.equal(await card.locator('#qAnswers > .bq-actions > button').count(),12);assert.equal(await card.locator('#qAnswers .bq-button--primary').innerText(),'Check');}
  assert.equal(await card.locator('#qAnswers button:disabled').count(),0,'real parent answers remain available under rule5');assert.equal(await card.locator('#helpBtn:disabled,[data-help="play"]:disabled').count(),0,'both existing help paths remain available');
  await p.keyboard.press('1');if(kind==='type'){assert.equal(await card.locator('#typedOut').innerText(),'—','existing hardware-key guard retained');await card.locator('#qAnswers [aria-label="1"]').click();assert.equal(await card.locator('#typedOut').innerText(),'1','actual parent keypad accepts input');await card.locator('#qAnswers [aria-label="Delete"]').click();for(const digit of q.answer)await card.locator('#qAnswers [aria-label="'+digit+'"]').click();await card.locator('#qAnswers [aria-label="Check"]').click();}
  else await card.locator('#qAnswers [data-i="'+q.answer+'"]').click();
  assert.equal(await card.locator('#feedback.bq-notice--success').isVisible(),true,'existing answer feedback in canonical success notice');assert.equal(await card.locator('#nextBtn').isVisible(),true,'normal Next/completion capability retained');
  for(const theme of['light','dark']){await p.emulateMedia({colorScheme:theme});const controls=await card.locator('#qAnswers button').evaluateAll(xs=>xs.map(e=>({disabled:e.disabled,cursor:getComputedStyle(e).cursor})));assert.ok(controls.every(e=>e.disabled&&e.cursor==='not-allowed'),'answered canonical controls keep actual disabled paint');}
  assert.equal(hash(await p.evaluate(()=>window.__parentPreviewFixture.learning())),before,'interactive preview does not write learning events, attempts, stars or sheets');
  await p.locator('#quitBtn').click();await p.locator('#parent-quest-numbers').waitFor();assert.equal(await p.evaluate(()=>window.__parentPreviewFixture.childRestored()),true,'same child nodes, output, controls and listeners restored byte for byte');assert.equal(await card.count(),0);assert.equal(await p.locator('#parent-quest-numbers').evaluate(e=>e.open),true,'Back retains actual opened card');
 }
 assert.ok(preservedVisual,'actual generated illustration or number line exercised');assert.deepEqual(f.errors,[]);
});

test('Teil1 preview browser Back restores the same child surface and original keypad listeners on the same device',async t=>{
 const {appServer,appOeffnen,elternOeffnen,zurStart}=await import('./app-hilfen.mjs');const {previewInstrument}=await import('./eltern-styleguide-preview-hilfen.mjs');
 const server=await appServer({anpassen:previewInstrument}),browser=await browserStarten();t.after(async()=>{await browser.close();server.close();});const f=await appOeffnen(browser,server.url,{viewport:{width:390,height:1100}}),p=f.page;
 await p.locator('#subjects button.subject').filter({hasText:'Maths'}).click();await p.locator('#subjectBody [data-item="numbers"]').click();let q=await p.evaluate(()=>window.__parentPreviewFixture.select('type'));t.diagnostic('seed417 actual child round kinds: '+JSON.stringify(await p.evaluate(()=>window.__parentPreviewFixture.kinds())));assert.equal(await p.evaluate(()=>window.__parentPreviewFixture.randomRestored()),true);assert.ok(q,'actual numeric child question');await p.locator('#qAnswers button').filter({hasText:/^1$/}).click();assert.equal(await p.locator('#typedOut').innerText(),'1','original child keypad works before preview');await p.locator('#quitBtn').click();await p.locator('#subjectBack').click();await elternOeffnen(p);
 await p.locator('[data-psubj="maths"]').click();await expand(p,'#parent-quest-numbers');await p.evaluate(()=>window.__parentPreviewFixture.markChild());await p.locator('[data-ppreview="numbers"]').click();await p.goBack();await p.locator('#parent-quest-numbers').waitFor();assert.equal(await p.evaluate(()=>window.__parentPreviewFixture.childRestored()),true,'browser Back restores original numeric output and DOM nodes');
 await elternMenueAktion(p,'#parentClose');await zurStart(p);await p.locator('#home:not([hidden])').waitFor();await p.locator('#subjects button.subject').filter({hasText:'Maths'}).click();await p.locator('#subjectBody [data-item="numbers"]').click();q=await p.evaluate(()=>window.__parentPreviewFixture.select('type'));assert.ok(q);assert.equal(await p.locator('#qPrompt').evaluate(e=>e.tagName),'H2');assert.equal(await p.locator('#qAnswers.numpad').count(),0);assert.equal(await p.locator('#qAnswers .numpad').count(),1);assert.equal(await p.locator('#qAnswers button:disabled').count(),0);await p.locator('#qAnswers button').filter({hasText:/^1$/}).click();assert.equal(await p.locator('#typedOut').innerText(),'1','restored child keypad listener still works');await p.locator('#quitBtn').click();await p.locator('#subject:not([hidden])').waitFor();assert.deepEqual(f.fehler,[]);
});

test('Teil1 exact inverse restores every baseline byte and rejects parent, child and neighboring mutations',async()=>{
 const {readFile}=await import('node:fs/promises');const {execFileSync}=await import('node:child_process');const {invertTeil1File}=await import('./eltern-styleguide-teil1-inversen.mjs');const {invertLieferung6Source}=await import('./lieferung6-hilfen.mjs');
 const raw=await readFile(new URL('../index.html',import.meta.url),'utf8'),baseline=execFileSync('git',['show','7d494108:index.html'],{cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6});assert.equal(invertTeil1File('index.html',raw),baseline,'complete source before the original F011/E1/L6 chain');assert.doesNotThrow(()=>invertLieferung6Source(raw));
 for(const [before,after]of[["if(parentPreview)prepareParentPreviewSurface();","prepareParentPreviewSurface();"] ,['function startRound(k){','function startRound(k){state.stars=999;'],['function buildNumbers(){','function buildNumbers(){return [];'],["if(parentPreview)return null;","if(parentPreview)return true;"]]){assert.equal(raw.split(before).length,2,'unique actual mutation target');assert.throws(()=>invertLieferung6Source(raw.replace(before,after)),assert.AssertionError,'exact original chain rejects changed authorized, child, generator and storage-neighbor bytes');}
});

test('Teil1 parent preview retains actual generated order questions, prefix feedback, completion and canonical handling without child writes',async t=>{
 const {parentPreviewFixture}=await import('./eltern-styleguide-preview-hilfen.mjs');const {createHash}=await import('node:crypto');const hash=x=>createHash('sha256').update(x).digest('hex');const f=await parentPreviewFixture(t,{viewport:{width:530,height:1100}}),p=f.page;
 assert.equal(await f.K.page.locator('.bq-journey-stages').count(),0,'canonical full parent track class is absent from actual child surface');await p.locator('[data-psubj="deutsch"]').click();await expand(p,'#parent-quest-anleitung');await p.evaluate(()=>window.__parentPreviewFixture.markChild());const before=hash(await p.evaluate(()=>window.__parentPreviewFixture.learning()));await p.locator('[data-ppreview="anleitung"]').click();const q=await p.evaluate(()=>window.__parentPreviewFixture.select('order'));assert.ok(q,'genuine generated order task');assert.equal(q.kind,'order');assert.equal(await p.locator('#qAnswers [data-preview-answer="order"]').count(),q.items.length);assert.equal(await p.locator('#checkOrder').isDisabled(),true);
 for(const i of [...q.correct].reverse())await p.locator('#qAnswers [data-preview-answer="order"][data-i="'+i+'"]').click();assert.equal(await p.locator('#checkOrder').isDisabled(),false);await p.locator('#checkOrder').click();assert.equal(await p.locator('#feedback.bq-notice--info').isVisible(),true,'same incorrect-prefix retry and hint');assert.equal(await p.locator('#checkOrder').isDisabled(),true);await p.locator('#answerBtn').click();assert.equal(await p.locator('#feedback.bq-notice--error').isVisible(),true);assert.equal(await p.locator('#nextBtn').isVisible(),true);assert.equal(hash(await p.evaluate(()=>window.__parentPreviewFixture.learning())),before);await p.locator('#nextBtn').click();assert.equal(hash(await p.evaluate(()=>window.__parentPreviewFixture.learning())),before,'order Next also writes nothing');if(await p.locator('[data-parent-task-preview]').count())await p.locator('#quitBtn').click();assert.equal(await p.evaluate(()=>window.__parentPreviewFixture.childRestored()),true);assert.deepEqual(f.errors,[]);
});

test('Teil1 parent PDF exception uses exact DE/EN error and canonical paint at390/530/820 in both themes, then clears normally',async t=>{
 const {parentPdfFaultFixture}=await import('./eltern-pdf-error-hilfen.mjs');const {createHash}=await import('node:crypto');const hash=x=>createHash('sha256').update(x).digest('hex');const f=await parentPdfFaultFixture(t),p=f.page;await p.locator('[data-psubj="maths"]').click();await expand(p,'#parent-quest-round');await p.evaluate(()=>window.__parentPdfFault.set(true));
 for(const width of[390,530,820])for(const theme of['light','dark'])for(const lang of['de','en']){
  await p.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await expand(p,'#parent-quest-round');await p.locator('[data-psheetq="round"]').click();const before=hash(await p.evaluate(()=>window.__parentPdfFault.output())),calls=await p.evaluate(()=>window.__parentPdfFault.calls());await p.locator('#sheetPdf').click();const expected=lang==='en'?'The PDF could not be created.':'Das PDF ließ sich nicht erstellen.';await p.waitForFunction(text=>document.querySelector('#sheetMsg').textContent===text,expected);await p.waitForFunction(()=>document.querySelector('#sheetMsg').classList.contains('bq-error-text'));assert.equal(await p.evaluate(()=>window.__parentPdfFault.calls()),calls+1,'real PDF producer threw once into the existing catch');assert.equal(hash(await p.evaluate(()=>window.__parentPdfFault.output())),before,'failure leaves generated sheet and print output unchanged');assert.equal(await p.locator('#sheetMsg').getAttribute('role'),'status');assert.equal(await p.locator('#sheetDlg[data-parent-sheet]').count(),1);assert.equal(await p.locator('#sheetPrint').isVisible(),true);assert.equal(await p.locator('#sheetPdf').isEnabled(),true);
  const paint=await p.locator('#sheetMsg').evaluate(e=>{const s=getComputedStyle(e),probe=document.createElement('span');probe.className='bq-error-text';e.after(probe);const expected=getComputedStyle(probe).color;probe.remove();return{actual:s.color,expected};});assert.equal(paint.actual,paint.expected,'same canonical error color in both languages');await p.locator('#sheetClose').click();await p.locator('[data-psheetq="round"]').click();assert.equal(await p.locator('#sheetMsg').innerText(),'');await p.waitForFunction(()=>!document.querySelector('#sheetMsg').classList.contains('bq-error-text'));await p.locator('#sheetClose').click();
 }
 assert.deepEqual(f.errors,[]);
});

test('Teil1 PDF translation preserves all four German child statuses in either parent language and actual PDF bytes',async t=>{
 const {appServer,appOeffnen,elternOeffnen,zurStart}=await import('./app-hilfen.mjs');const {pdfFaultInstrument}=await import('./eltern-pdf-error-hilfen.mjs');const {createHash}=await import('node:crypto');const hash=x=>createHash('sha256').update(Buffer.from(x)).digest('hex');const server=await appServer({anpassen:pdfFaultInstrument}),browser=await browserStarten();t.after(async()=>{await browser.close();server.close();});const f=await appOeffnen(browser,server.url),p=f.page;
 await elternOeffnen(p);for(const lang of['de','en']){await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await elternMenueAktion(p,'#parentClose');await zurStart(p);await p.locator('#sheetBtn').click();assert.equal(await p.locator('#sheetDlg[data-parent-sheet]').count(),0);const bytes=await p.evaluate(()=>window.__parentPdfFault.realBytes());assert.ok(Buffer.from(bytes).subarray(0,8).toString().startsWith('%PDF-1.4'));await p.evaluate(()=>{Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>false});window.__parentPdfFault.hold();});const download=p.waitForEvent('download');await p.locator('#sheetPdf').click();assert.equal(await p.locator('#sheetMsg').innerText(),'Blatt wird vorbereitet …','child busy literal stays German');await p.evaluate(()=>window.__parentPdfFault.release());await download;await p.waitForFunction(()=>document.querySelector('#sheetMsg').textContent==='PDF gespeichert.');await p.evaluate(()=>{window.__parentPdfFault.set(false);window.__childPdfShareCalls=0;Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>true});Object.defineProperty(navigator,'share',{configurable:true,value:async()=>{window.__childPdfShareCalls++;}});});await p.locator('#sheetPdf').click();await p.waitForFunction(()=>document.querySelector('#sheetMsg').textContent==='PDF geteilt.');assert.equal(await p.evaluate(()=>window.__childPdfShareCalls),1);assert.equal(await p.locator('.bq-exit-question').count(),0,'ordinary child sharing still has its existing direct path');await p.evaluate(()=>window.__parentPdfFault.set(true));await p.locator('#sheetPdf').click();await p.waitForFunction(()=>document.querySelector('#sheetMsg').textContent==='Das PDF ließ sich nicht erstellen.');await p.waitForFunction(()=>document.querySelector('#sheetMsg').classList.contains('bq-error-text'));await p.evaluate(()=>window.__parentPdfFault.set(false));assert.equal(hash(await p.evaluate(()=>window.__parentPdfFault.realBytes())),hash(bytes),'actual successful child PDF output stays byte identical after the failure');await p.locator('#sheetClose').click();if(lang==='de')await elternOeffnen(p);}
 assert.deepEqual(f.fehler,[]);
});

test('Teil1 PDF EN delta has an exact parent-only literal inverse and rejects translation/style/child-gate mutations',async()=>{
 const {readFile}=await import('node:fs/promises');const {invertF011File}=await import('./f011-inversen.mjs');const pin=JSON.parse(await readFile(new URL('./fixtures/eltern-styleguide-teil1-allowance.json',import.meta.url),'utf8')),edit=pin.functions.sharePdf,after="parentAccess&&state.screen==='about'&&PL()==='en'?'The PDF could not be created.':'Das PDF ließ sich nicht erstellen.'";const undo=edit.after.replace(after,"'Das PDF ließ sich nicht erstellen.'");const originals=[['Creating PDF …','PDF wird erstellt …'],['PDF shared.','PDF geteilt.'],['PDF saved.','PDF gespeichert.']];let restored=undo;for(const [en,de]of originals)restored=restored.replace("parentAccess&&state.screen==='about'&&PL()==='en'?'"+en+"':'"+de+"'","'"+de+"'");assert.equal(restored,edit.before,'every other PDF handler byte unchanged from main after only four exact parent status literals');const raw=await readFile(new URL('../index.html',import.meta.url),'utf8');for(const [before,changed]of[[after,"PL()==='en'?'The PDF could not be created.':'Das PDF ließ sich nicht erstellen.'"],["'The PDF could not be created.'","'Wrong translation.'"],["['Das PDF ließ sich nicht erstellen.','The PDF could not be created.'].includes(e.textContent)","e.textContent==='Das PDF ließ sich nicht erstellen.'"]]){assert.ok(raw.includes(before));assert.throws(()=>invertF011File('index.html',raw.replace(before,changed)),assert.AssertionError,'full existing chain rejects child-gate, English-copy and canonical-style mutations');}
});

test('Teil1 parent PDF busy, saved and shared statuses follow DE/EN through real PDF/download and existing exit confirmation, with abort and no-write checks',async t=>{
 const {parentPdfFaultFixture}=await import('./eltern-pdf-error-hilfen.mjs');const {createHash}=await import('node:crypto');const {readFile}=await import('node:fs/promises');const hash=x=>createHash('sha256').update(x).digest('hex');const f=await parentPdfFaultFixture(t),p=f.page;await p.locator('[data-psubj="maths"]').click();await expand(p,'#parent-quest-round');let downloads=0;p.on('download',()=>downloads++);
 for(const lang of['de','en']){
  await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await expand(p,'#parent-quest-round');await p.locator('[data-psheetq="round"]').click();const output=hash(await p.evaluate(()=>window.__parentPdfFault.output()));await p.evaluate(()=>{Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>false});window.__parentPdfFault.hold();});const event=p.waitForEvent('download');await p.locator('#sheetPdf').click();assert.equal(await p.locator('#sheetMsg').innerText(),lang==='en'?'Preparing worksheet…':'Blatt wird vorbereitet …','actual async producer makes busy status observable');await p.evaluate(()=>window.__parentPdfFault.release());const file=await event,bytes=await readFile(await file.path());assert.ok(bytes.subarray(0,8).toString().startsWith('%PDF-1.4'));await p.waitForFunction(s=>document.querySelector('#sheetMsg').textContent===s,lang==='en'?'PDF saved.':'PDF gespeichert.');assert.equal(hash(await p.evaluate(()=>window.__parentPdfFault.output())),output);
  await p.evaluate(()=>{window.__parentPdfFault.set(false);window.__pdfShares=[];window.__pdfShareMode='success';Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>true});Object.defineProperty(navigator,'share',{configurable:true,value:async data=>{window.__pdfShares.push({title:data.title,type:data.files[0].type,bytes:Array.from(new Uint8Array(await data.files[0].arrayBuffer()))});if(window.__pdfShareMode==='abort')throw new DOMException('synthetic local cancellation','AbortError');}});});
  const before=await p.evaluate(()=>JSON.stringify({attempts:window.__step2.read('attempts',[]),sheets:window.__step2.read('sheets',[])}));await p.locator('#sheetPdf').click();await p.locator('[data-parent-exit-cancel]').waitFor();assert.equal(await p.evaluate(()=>window.__pdfShares.length),0,'real existing confirmation gates local share');await p.locator('[data-parent-exit-cancel]').click();assert.equal(await p.evaluate(()=>window.__pdfShares.length),0);assert.equal(await p.locator('#sheetMsg').innerText(),'');
  await p.locator('#sheetPdf').click();await p.locator('[data-parent-exit-continue]').click();await p.waitForFunction(s=>document.querySelector('#sheetMsg').textContent===s,lang==='en'?'PDF shared.':'PDF geteilt.');const shared=await p.evaluate(()=>window.__pdfShares);assert.equal(shared.length,1);assert.equal(shared[0].type,'application/pdf');assert.equal(hash(Buffer.from(shared[0].bytes)),hash(bytes),'real saved and locally shared PDF bytes match');assert.equal(await p.evaluate(()=>JSON.stringify({attempts:window.__step2.read('attempts',[]),sheets:window.__step2.read('sheets',[])})),before,'busy/saved/share/confirmation do not write learning or sheets');
  await p.evaluate(()=>window.__pdfShareMode='abort');const count=downloads;await p.locator('#sheetPdf').click();await p.locator('[data-parent-exit-continue]').click();await p.waitForFunction(()=>window.__pdfShares.length===2&&document.querySelector('#sheetMsg').textContent==='');assert.equal(downloads,count,'AbortError still clears status and never falls back to a download');assert.equal(hash(await p.evaluate(()=>window.__parentPdfFault.output())),output);await p.locator('#sheetClose').click();
 }
 assert.deepEqual(f.errors,[]);
});

test('11 December addendum: exact scoped inverse restores a072 and rejects text, deletion-neighbor and protected mutations',async()=>{
 const {readFile}=await import('node:fs/promises'),{execFileSync}=await import('node:child_process');
 const {invertNachtragFile}=await import('./eltern-styleguide-nachtrag-inversen.mjs');
 const {invertLieferung6Source}=await import('./lieferung6-hilfen.mjs');
 const raw=await readFile(new URL('../index.html',import.meta.url),'utf8'),prior=await (async()=>{const pin=JSON.parse(await readFile(new URL('./fixtures/eltern-styleguide-teil1-allowance.json',import.meta.url),'utf8'));let text=execFileSync('git',['show','7d494108:index.html'],{cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6});const {createHash}=await import('node:crypto'),sha=s=>createHash('sha256').update(s).digest('hex');assert.equal(sha(text),pin.beforeSHA256);for(const edit of [...pin.edits].reverse()){assert.equal(text.split(edit.before).length,2,'one exact unchanged historical forward hunk '+edit.name);text=text.replace(edit.before,()=>edit.after);}assert.equal(sha(text),pin.afterSHA256,'same immutable a072 source hash, without requiring the deleted squashed branch');return text;})();
 assert.equal(invertNachtragFile('index.html',raw),prior,'all a072 bytes, including removed renderer, restored before all historical pins');
 assert.equal((prior.match(/\bschoolSubjectHTML\b/g)||[]).length,1,'legacy name appears only at its declaration in the actual prior product source');
 assert.equal(/\bschoolSubjectHTML\b/.test(raw),false,'uncalled renderer removed from current product');
 const pin=JSON.parse(await readFile(new URL('./fixtures/eltern-styleguide-nachtrag-20261211.json',import.meta.url),'utf8'));
 const {invertStand7File}=await import('./stand7-inversen.mjs');
 for(const edit of pin.edits){
  // The ratings heading (#446) and Stand 6 subtitle (#440) have been
  // superseded. Mutate the exact prior bytes for both historical guards.
  const replaced=['B1 named escaped feedback heading','B3 canonical handbook subtitle'];
  const source=replaced.includes(edit.name)?invertStand7File('index.html',raw):raw;
  const altered=source.replace(edit.after,()=>edit.after+'/* unauthorized mutation */');assert.notEqual(altered,source);assert.throws(()=>invertLieferung6Source(altered),assert.AssertionError,edit.name+' mutation remains rejected by unchanged original chain');}
 for(const value of['function schoolSubjectLevel(key){','function buildNumbers(){','if(parentPreview)return null;']){assert.equal(raw.split(value).length,2);assert.throws(()=>invertLieferung6Source(raw.replace(value,value+'/* protected mutation */')),assert.AssertionError);}
});

test('11 December addendum: named escaped feedback, complete existing destination, handbook subtitle and pronoun-free advice render in DE/EN',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs'),{readFile}=await import('node:fs/promises');
 const f=await styledFixture(t),p=f.page,name="S<b>$&$`$'$$&";
 assert.ok(name.length<=20,'replacement tokens plus HTML characters fit the real profile name limit');
 const setName=async name=>{await f.K.page.evaluate(name=>window.__step2.eventHook('profile_set',{field:'name',value:name}),name);await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());await p.evaluate(()=>window.__step2.kontoAbgleich());await elternSeite(p,'home');};
 const day=new Date().toISOString().slice(0,10);
 await f.K.page.evaluate(day=>window.__step2.eventHook('content_vote',{kind:'story',item:'Synthetic story',value:'up',day}),day);
 await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());await p.evaluate(()=>window.__step2.kontoAbgleich());
 for(const lang of['de','en']){
  await setName(name);await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await elternSeite(p,'home');
  assert.equal(await p.locator('#pContentFeedback h2').innerText(),lang==='de'?`3 · Was ${name} gefällt – und was nicht`:`3 · What ${name} likes and dislikes`);
  assert.equal(await p.locator('#pContentFeedback h2 img,#pContentFeedback h2 b').count(),0,'actual name with literal replacement tokens is escaped rather than parsed as markup');
  await p.locator('[data-psubj="maths"]').click();
  assert.equal(await p.locator('[data-all-unlocks]').innerText(),lang==='de'?'Alle Fächer: Evaluations & Aufgabensteuerung › Quests freigeben ›':'All subjects: Evaluations & practice settings › Turn on quests ›');
  if(lang==='en'){await expand(p,'#parent-quest-combos');await expand(p,'#parent-quest-combos .phelpq');const text=await p.locator('#parent-quest-combos .phelpq').innerText();assert.ok(text.includes(`let ${name} find different ways; every correct way counts.`));assert.equal(await p.locator('#parent-quest-combos .phelpq img').count(),0);}
  await p.locator('[data-all-unlocks]').click();await p.locator('#pAllUnlocks').waitFor();
  assert.equal(new URL(p.url()).hash.split('?')[0],'#eltern/steuerung','existing practice route preserved');assert.equal(await p.locator('#pAllUnlocks').evaluate(e=>e.open),true,'existing unlock target still opens');
  await p.locator('#pHelp').click();
  assert.equal(await p.locator('#pLearnMore h2').innerText(),lang==='de'?'📖 Anwenderhandbuch':'📖 User manual');
  const links=await p.locator('#pLearnMore a').evaluateAll(xs=>xs.map(e=>e.getAttribute('href')));assert.ok(links.length>0&&links.every(h=>h.startsWith('#eltern/handbuch/')),'manual topics link directly to chapters');
 }
 assert.deepEqual(f.errors,[]);
});
