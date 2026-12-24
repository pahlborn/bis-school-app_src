import {practiceManual,returnFromPracticeManual} from './bq-417-aufgabenhilfe.mjs';
// Peter05.12 / merged PR388: actual retained disclosures/counts and three primary consumers.
// Local modern accounts and synthetic evaluations; no provider/network side effects.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {styledFixture,expand,root} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite,elternMenueAktion,browserStarten,aboutAbschnitt} from './app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './konten-hilfen.mjs';
const css=await readFile(root+'styleguide/bausteine.css','utf8');
const raw=await readFile(root+'index.html','utf8');
const source=raw.replace(/\}\)\(\);\s*<\/script>/,'window.__h0104={focusManualMode,practiceSelectionCount,practiceData,focusTopics,gapData,openGaps,schoolEvaluationEffects,schoolEvaluationTarget};})();</script>');
const props=['backgroundColor','color','borderColor','borderRadius','boxShadow','fontSize','fontWeight','minHeight','paddingTop','paddingBottom'];
const paint=loc=>loc.evaluate((e,props)=>Object.fromEntries(props.map(k=>[k,getComputedStyle(e)[k]])),props);
async function language(p,lang){if(await p.locator('.phdr [data-plang="'+lang+'"][aria-pressed="true"]').count())return;await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');}
async function primary(f,loc,tag){
 assert.equal(await loc.count(),1,tag+' exactly one dedicated action');assert.equal(await loc.evaluate(e=>e.tagName),'BUTTON');
 const ref=await f.ctx.newPage();
 try{
  const theme=await f.page.evaluate(()=>document.documentElement.dataset.theme);
  await ref.setContent('<html data-preset="peter" data-shadow="subtle" data-button="shadow" data-theme="'+theme+'"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style></head><body class="bq"><button type="button" class="bq-button bq-button--primary">Return</button></body></html>');
  if(tag==='confirmed-import')await ref.locator('button').evaluate(e=>{const box=document.createElement('div');box.className='bq-evaluation-impact bq-evaluation-impact--success';e.before(box);box.append(e);});
  const expected=await paint(ref.locator('button')),actual=await paint(loc);assert.deepEqual(actual,expected,tag+' computed canonical filled primary');
  assert.notEqual(actual.backgroundColor,'rgba(0, 0, 0, 0)');
 }finally{await ref.close();}
}
async function capture(p,label,width){
 if(!process.env.BQ_H0104_GALLERY)return;
 const folder=process.env.BQ_H0104_GALLERY;await mkdir(folder,{recursive:true});
 const media=()=>p.evaluate(()=>({width:innerWidth,height:innerHeight,theme:document.documentElement.dataset.theme,coarse:matchMedia('(pointer:coarse)').matches,hoverNone:matchMedia('(hover:none)').matches,touchPoints:navigator.maxTouchPoints,scrollY,hash:location.hash,parentLanguage:document.querySelector('[data-plang][aria-pressed="true"]')?.dataset.plang}));
 const before=await media();assert.equal(before.width,width);assert.equal(before.coarse,width===390);assert.equal(before.hoverNone,width===390);
 const file=label+'-'+width+'-'+before.theme+'.png';await p.screenshot({path:folder+'/'+file,fullPage:false});const after=await media();assert.deepEqual(after,before,'capture preserves actual media/context');
 await writeFile(folder+'/'+file+'.json',JSON.stringify({file,sha256:createHash('sha256').update(await readFile(folder+'/'+file)).digest('hex'),before,after,sourceIndexSHA256:createHash('sha256').update(raw).digest('hex'),captureCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),capturedUTC:new Date().toISOString(),servedFixtureSHA256:createHash('sha256').update(await (await p.request.get(p.url().split('#')[0])).body()).digest('hex'),physicalDevice:false,synthetic:true,fullPage:false},null,2));
}
for(const width of[390,1280])test('H01–H03 actual initial/return state, hierarchy counts and all three computed primary contexts '+width,async t=>{
 const f=await styledFixture(t,{source,contextOptions:{viewport:{width,height:900},hasTouch:width===390,isMobile:width===390}}),p=f.page;
 await p.locator('[data-psubj="maths"]').first().click();
 assert.ok(await p.locator('.pquest').count());assert.equal(await p.locator('.pquest[open]').count(),0,'fresh subject entry keeps all whole quest cards closed');
 const quest=p.locator('#parent-quest-numbers');await quest.locator(':scope > summary').click();
 assert.equal(await quest.evaluate(e=>e.open),true);assert.ok(await quest.locator('.qh-history').isVisible());
 assert.ok(await quest.locator('[data-part=guide] > summary').isVisible());
 assert.equal(await quest.locator('details[open]').count(),0);
 assert.equal(await quest.locator('.bq-detail-footer > .bq-actions').count(),1,'open inner canonical recipe retained');
 await p.locator('#pHelp').click();await p.goBack();await quest.waitFor();assert.equal(await quest.evaluate(e=>e.open),true,'back navigation retains already-open reading state');
 await elternSeite(p,'sheets');
 await expand(p,'#pManualFocus');await expand(p,'#pManualFocus .ppractice-subject >> nth=0');await expand(p,'#pManualFocus .ppractice-group >> nth=0');
 const hierarchy=await p.evaluate(()=>{const data=window.__step2.practiceData(),focus=window.__step2.focusTopics(),actual=[...document.querySelectorAll('#pManualFocus .ppractice-subject')];return data.map((s,i)=>({label:actual[i].querySelector(':scope > summary').textContent,on:s.items.filter(x=>x.kind!=='studio'&&focus.includes(x.id)).length,groups:s.groups.filter(g=>g.id).map((g,j)=>({label:actual[i].querySelectorAll('.ppractice-group > summary')[j].textContent,on:s.items.filter(x=>x.group===g.id&&x.kind!=='studio'&&!window.__step2.isLocked(x.id)&&focus.includes(x.id)).length})),checks:[...actual[i].querySelectorAll('[data-focus-quest]')].map(e=>({id:e.dataset.focusQuest,checked:e.matches('input[type=checkbox]')?e.checked:e.getAttribute('aria-checked')==='true',expected:focus.includes(e.dataset.focusQuest)}))}));});
 for(const s of hierarchy){assert.ok(s.label.includes(s.on+' im Fokus'),'actual subject count');for(const g of s.groups)assert.ok(g.label.includes(g.on+' im Fokus'),'actual group count');for(const c of s.checks)assert.equal(c.checked,c.expected,'backing quest value '+c.id);}
 const values=await p.evaluate(()=>window.__step2.manualSelection());
 await p.locator('.plang [data-fmode="manual"]').click();await p.locator('[data-focus-cancel]').click();assert.equal(await p.evaluate(()=>window.__h0104.focusManualMode()),false);assert.deepEqual(await p.evaluate(()=>window.__step2.manualSelection()),values,'Cancel changes no saved selection');
 await p.locator('.plang [data-fmode="manual"]').click();await p.locator('[data-focus-confirm]').click();
 const checkContext=async label=>{for(const lang of['en','de']){await language(p,lang);for(const theme of['light','dark']){await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);const action=p.locator('[data-practice-panel] > .bq-actions > [data-fmode="auto"]');await primary(f,action,label);assert.equal(await p.locator('.plang [data-fmode="auto"]').evaluate(e=>e.classList.contains('bq-button--primary')),false,'segmented Automatic is unchanged');await action.scrollIntoViewIfNeeded();await capture(p,label+'-'+lang,width);}}};
 assert.equal(await p.evaluate(()=>window.__step2.schoolData()?.tasks.length||0),0);await checkContext('manual-no-evaluation');
 const day=new Date(Date.now()-4*864e5).toISOString().slice(0,10);
 await p.evaluate(day=>window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[{day,area:'math',title:'Synthetic H03 school source',std:{'M-N1':'C'},quests:['numbers']}]}}),day);await elternSeite(p,'home');await elternSeite(p,'sheets');await checkContext('manual-with-evaluation');
 await elternSeite(p,'school');await p.locator('[data-eval-action="open"]').click();const form=p.locator('#pSchoolEvaluation');await form.locator('[name="title"]').fill('Synthetic H03 confirmed');await form.locator('[name="day"]').fill(new Date(Date.now()-3*864e5).toISOString().slice(0,10));await form.locator('[name="doc-area"]').selectOption('maths');await form.locator('[data-doc-criterion]').fill('Synthetic place value');await form.locator('[data-doc-standard]').selectOption('M-N1');await form.locator('[data-doc-rating]').selectOption('C');await form.locator('button[type="submit"]').click();await p.locator('[data-eval-effects]').waitFor();await form.locator('button[type="submit"]').click();await p.locator('[data-eval-result]').waitFor();
 assert.equal(await p.evaluate(()=>window.__h0104.focusManualMode()),true,'confirmed evaluation retains Manual');
 for(const lang of['en','de']){await language(p,lang);for(const theme of['light','dark']){await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);const action=p.locator('[data-eval-result] [data-eval-action="automatic"]');await primary(f,action,'confirmed-import');await action.scrollIntoViewIfNeeded();await capture(p,'confirmed-import-'+lang,width);}}
 await p.locator('[data-eval-result] [data-eval-action="automatic"]').click();await p.locator('[data-focus-cancel]').click();assert.equal(await p.evaluate(()=>window.__h0104.focusManualMode()),true,'Cancel keeps Manual');
 await p.locator('[data-eval-result] [data-eval-action="automatic"]').click();await p.locator('[data-focus-confirm]').click();assert.equal(await p.evaluate(()=>window.__h0104.focusManualMode()),false,'fresh explicit confirm returns to Automatic');

 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});

// Retained historical closure records are distinct from a new modern import:
// an unclosed journey is removed by gapProjectSource at M/E, as before this copy change.
test('H04 actual retained legacy M/E/parent history and help are reachable in both locales without saved-gap writes',async t=>{
 const day=new Date(Date.now()-864e5).toISOString().slice(0,10),password='Synthetic-H04-Password-1';
 const users=[await konto('synthetic-h04-child','student','ABCD-EFGH'),await konto('synthetic-h04-parent','parent','PAPA-2345',{kinder:['synthetic-h04-child']})];
 const school={version:1,kinder:{'synthetic-h04-child':{asOf:day,tasks:[{day,area:'math',title:'Synthetic retained H04 history',std:{'M-N1':'M','M-N2':'E','M-N3':'E'},quests:['numbers','detective','round']}]}}};
 const server=await kontenServer({users},{schule:school});t.after(()=>server.close());const browser=await browserStarten();t.after(()=>browser.close());const id=server.konten.users.find(x=>x.user==='synthetic-h04-child').id;
 for(const width of[390,1280]){
  const{ctx,page:p,fehler}=await oeffnen(browser,server,{viewport:{width,height:900},hasTouch:width===390,isMobile:width===390});t.after(()=>ctx.close());
  await anmelden(p,'student','synthetic-h04-child','ABCD-EFGH');await passwortSetzen(p,password);await p.locator('#home:not([hidden])').waitFor();
  const trace=quest=>({schoolDay:day,quests:{[quest]:{first:[],recent:[],checks:[],groups:[],later:[],total:0,complete:false}}});
  const gaps={closed:{'M-N1':{at:day,by:'app',schoolDay:day},'M-N2':{at:day,by:'parents',schoolDay:day},'M-N3':{at:day,by:'app',schoolDay:day}},hold:{},active:null,journey:{'M-N1':trace('numbers'),'M-N2':trace('detective'),'M-N3':trace('round')}};
  await p.evaluate(({id,gaps})=>localStorage.setItem('bq2_'+id+'__gaps',JSON.stringify(gaps)),{id,gaps});
  await p.locator('#adultBtn').click();await anmelden(p,'adult','synthetic-h04-parent','PAPA-2345');await passwortSetzen(p,password);await p.locator('#pMenu').waitFor();
  const saved=await p.evaluate(id=>localStorage.getItem('bq2_'+id+'__gaps'),id);
  for(const lang of['en','de']){
   await language(p,lang);await elternSeite(p,'home');await p.locator('[data-psubj="maths"]').click();
   const school=p.locator('.pquests');await expand(p,'#parent-quest-numbers');await expand(p,'#parent-quest-detective');await expand(p,'#parent-quest-round');
   const proofs=school.locator('[data-part=history][data-quest-journey]');
   assert.equal(await school.locator('[data-part=proof],.goal-line,.pquest>summary [data-goal-status]').count(),0);
   assert.equal(await proofs.count(),3);
   for(const j of await proofs.all()){
    assert.equal(await j.evaluate(e=>e.open),false);
    await j.locator(':scope > summary').click();
   }
   for(const [standard,grade]of[['M-N1','Meeting expectations (M)'],['M-N3','Extending (E)']]){
    const journey=school.locator('[data-journey="'+standard+'"]');assert.ok(await journey.isVisible(),'existing reachable retained history '+standard);assert.equal(await journey.locator('[data-stage]').count(),4);assert.ok((await journey.locator('[data-stage="4"]').innerText()).includes((lang==='en'?'Evaluation: ':'Laut Evaluation: ')+grade+'.'));
   }
   const parent=school.locator('[data-journey="M-N2"]');assert.ok((await parent.locator('[data-stage="4"]').innerText()).includes(lang==='en'?'You chose “Stop extra practice.”':'Sie haben „Nicht mehr extra üben“ gewählt.'));
   const mark=school.locator('#parent-quest-detective [data-milestone=school]');
   assert.equal(await mark.locator('.qh-level').innerText(),'Extending (E)','school rating stays separate from the parent decision');
   const stamp=await mark.locator('small').first().innerText();
   assert.match(stamp,/\d{4}/);
   assert.ok((await parent.locator('[data-stage="1"]').innerText()).includes(stamp),'retained stage points to the same evaluation date');
   assert.doesNotMatch(await parent.locator('[data-stage="1"]').innerText(),/Extending \(E\)/,'no duplicate rating');
   for(const theme of['light','dark']){
    await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
    for(const [standard,label]of[['M-N1','school-M'],['M-N3','school-E'],['M-N2','parent-closed']]){await school.locator('[data-journey="'+standard+'"] [data-stage="4"]').scrollIntoViewIfNeeded();await capture(p,label+'-'+lang,width);}
   }
   await elternSeite(p,'sheets');
   const chapter=await practiceManual(p,lang);
   const more=chapter.locator('[data-learning-goals] details').filter({hasText:lang==='en'?'What happens next and what can I change?':'Was passiert danach und was kann ich ändern?'});
   await more.locator('summary').click();
   assert.ok((await more.innerText()).includes(lang==='en'?'“Resume extra practice” reopens the goal':'„Wieder extra üben“ öffnet das Ziel erneut'));
   for(const theme of['light','dark']){
     await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
     await more.scrollIntoViewIfNeeded();await capture(p,'learning-goals-help-'+lang,width);
   }
   await returnFromPracticeManual(p);
   await p.locator('#pHelp').click();await p.locator('#pReadConcept').click();await aboutAbschnitt(p,lang==='en'?'Reaching learning goals':'Learning goals erreichen');
   const closed=p.locator('[data-concept-anchor="goals"] + p + ul > li:nth-child(3)');assert.ok((await closed.innerText()).includes(lang==='en'?'You can also end extra practice yourself:':'Sie können das Extra-Üben auch selbst beenden:'));
   assert.equal(await p.locator('[data-concept-anchor="goals"] + p + ul > li:nth-child(4)').innerText(),lang==='en'?'Closed stays closed. With “Resume extra practice,” Big Quest practices it extra again until you choose “Stop extra practice.” Later mistakes produce a note; the learning goal stays closed. A learning goal never ends because time has passed.':'Geschlossen bleibt geschlossen. Mit „Wieder extra üben“ übt Big Quest es wieder extra, bis Sie „Nicht mehr extra üben“ wählen. Spätere Fehler geben einen Hinweis; das Learning goal bleibt geschlossen. Ein Learning goal endet nie durch Zeit.');
   for(const theme of['light','dark']){await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);await closed.scrollIntoViewIfNeeded();await capture(p,'about-closed-'+lang,width);}
   assert.equal(await p.evaluate(id=>localStorage.getItem('bq2_'+id+'__gaps'),id),saved,'read/navigation/locale/paint never changes retained gap records');
  }
  assert.deepEqual(fehler,[]);await ctx.close();
 }
});
