import {step2OwnProfile} from './paket-s-teil3-schritt2-hilfen.mjs';
import http from 'node:http';
import path from 'node:path';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './konten-hilfen.mjs';
import {moduleEinsetzen} from '../werkzeug/module.mjs';
import {ausV1,kontenEinsetzen} from '../werkzeug/konten.mjs';
import {schuleEinsetzen} from '../werkzeug/schule.mjs';
import {browserStarten} from './app-hilfen.mjs';
import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {styledFixture,expand,root} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';
import {SCHOOL_STANDARD_CATALOG} from '../src/module/standardkatalog.mjs';

const css=await readFile(root+'styleguide/bausteine.css','utf8');
const raw=await readFile(root+'index.html','utf8');
const source=raw.replace(/\}\)\(\);\s*<\/script>/,'window.__v4Present=bqPresent;})();</script>');
const properties=['fontSize','fontWeight','backgroundColor','borderRadius','boxShadow','paddingTop','paddingBottom','minHeight'];
const paint=(locator,props=properties)=>locator.evaluate((e,props)=>Object.fromEntries(props.map(k=>[k,getComputedStyle(e)[k]])),props);
async function reference(f,theme,markup){
 const p=await f.ctx.newPage();
 await p.setContent(`<html data-preset="peter" data-palette="honig" data-shadow="subtle" data-button="shadow" data-theme="${theme}"><head><style>${css}</style></head><body class="bq">${markup}</body></html>`);
 return p;
}
const evidence=process.env.BQ_V4_EVIDENCE;
let captureBrowser=null;
const captures=[],sha=value=>createHash('sha256').update(value).digest('hex');
async function capture(p,name){
 if(!evidence)return;
 await mkdir(evidence,{recursive:true});
 const previousViewport=p.viewportSize(),previousTheme=await p.evaluate(()=>document.documentElement.dataset.theme),served=await p.request.get(p.url().split('#')[0]),servedSourceSHA256=sha(await served.body());captureBrowser=p.context().browser().version();
 for(const width of[390,768,864,1280])for(const colorScheme of['light','dark']){
  await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme});
  await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,colorScheme);
  await p.evaluate(()=>document.fonts.ready);
  const file=`${name}-${width}-${colorScheme}.png`;
  await p.screenshot({path:evidence+'/'+file,fullPage:true});
  captures.push({file,sha256:sha(await readFile(evidence+'/'+file)),state:name,width,colorScheme,url:p.url(),servedSourceSHA256,overflow:await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),observed:await p.evaluate(()=>{const b=document.querySelector('#aboutBody')||document.querySelector('#app'),containers=[];for(let e=b;e;e=e.parentElement){const s=getComputedStyle(e);if(s.containerType!=='normal')containers.push({tag:e.tagName,classes:e.className,width:e.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)});}return{htmlLanguage:document.documentElement.lang,parentLanguage:document.querySelector('[data-plang][aria-pressed="true"]')?.dataset.plang||null,coarse:matchMedia('(pointer:coarse)').matches,fine:matchMedia('(pointer:fine)').matches,hoverNone:matchMedia('(hover:none)').matches,theme:document.documentElement.dataset.theme,queryContainers:containers};})});
 }
 if(previousViewport)await p.setViewportSize(previousViewport);await p.emulateMedia({colorScheme:previousTheme});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,previousTheme);
}
after(async()=>{if(evidence){assert.equal(captures.filter(x=>x.overflow).length,0);await writeFile(evidence+'/manifest.json',JSON.stringify({synthetic:true,physicalDevice:false,captureStatus:'captured_unreviewed',visualPassCount:0,sourceCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),sourceIndexSHA256:sha(raw),canonicalSHA256:sha(css),node:process.version,browser:captureBrowser,captures},null,2));}});

test('V4 actual adapter preserves authored variants, independent checks and native details across rerenders',async t=>{
 const f=await styledFixture(t,{source}),p=f.page;
 await f.K.page.locator('[data-open-word]').click();await f.K.page.locator('#dailyWord [data-content-vote=up]').click();await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());await p.evaluate(()=>window.__step2.kontoAbgleich());await f.K.page.reload();await f.K.page.locator('#home:not([hidden])').waitFor();
 await elternSeite(p,'sheets');const noEvaluation=p.locator('[data-practice-panel]');assert.equal(await noEvaluation.locator(':scope > .bq-empty.bq-empty--compact').count(),1);assert.equal(await noEvaluation.locator('.bq-focus-row').count(),(await p.evaluate(()=>window.__step2.focusTopics())).length,'all actual no-evaluation focus rows stay inside their panel');
 await p.evaluate(()=>{const day=new Date().toISOString().slice(0,10);window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[{day,area:'math',title:'Synthetic V4 checked source',std:{'M-N1':'C','M-N3':'RS'},quests:['numbers','round']},{day,area:'deutsch',title:'Synthetic pending evaluation',pending:true}]}});});
 // Direct fixture events update the model; enter the view as the real import handler does after its save.
 await p.evaluate(()=>window.__step2.kontoAbgleich());await elternSeite(p,'home');await elternSeite(p,'sheets');
 assert.ok(await p.locator('[data-gapact=close]').count()>0,'eligible injected C/RS goals are actually rendered before paint checks');
 assert.equal(await p.locator('.pfmode [data-journey]').count(),0,'proved weak-goal history is not duplicated inside the compact row');
 const action=p.locator('[data-gapact=close]').first();
 for(const theme of['light','dark']){
  await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
  const canonical=await reference(f,theme,'<button class="bq-button bq-button--secondary bq-button--small">Stop extra practice</button>');
  assert.deepEqual(await paint(action),await paint(canonical.locator('button')),'compact action uses isolated canonical styles');
  await canonical.close();
 }
 await action.evaluate(e=>e.classList.remove('bq-button--secondary','bq-button--small'));
 assert.deepEqual(await paint(action,['fontSize','fontWeight']),{fontSize:'16px',fontWeight:'800'},'counterexample recreates the actual lost authored variant');
 await action.evaluate(e=>e.classList.add('bq-button--secondary','bq-button--small'));await p.evaluate(()=>{window.__v4Present(document.body);window.__v4Present(document.body);});
 assert.deepEqual(await paint(action,['fontSize','fontWeight']),{fontSize:'14px',fontWeight:'700'},'repeated adapter calls retain the source-authored variant');
 await capture(p,'p4-weak-goals-compact');
 await expand(p,'#pManualFocus');await expand(p,'#pManualFocus .ppractice-subject >> nth=0');await expand(p,'#pManualFocus .ppractice-group >> nth=0');
 const check=p.locator('#pManualFocus .bq-check').first(),checked=await check.getAttribute('aria-checked');
 const canonical=await reference(f,'dark','<button class="bq-check" role="checkbox" aria-checked="false"><span class="bq-check__box"></span>Quest</button>');
 assert.deepEqual(await paint(check),await paint(canonical.locator('button')),'enabled check has the isolated checkbox recipe');await canonical.close();
 await check.evaluate(e=>e.classList.add('bq-button'));assert.notEqual((await paint(check)).boxShadow,'none','counterexample detects cross-role button shadow');await check.evaluate(e=>e.classList.remove('bq-button'));
 await check.focus();await check.press('Space');await p.locator('[data-focus-question]').waitFor();await p.locator('[data-focus-cancel]').click();
 assert.equal(await p.locator('#pManualFocus .bq-check').first().getAttribute('aria-checked'),checked,'cancel restores the backing selection');
 assert.equal(await p.locator('#pManualFocus .bq-check').first().evaluate(e=>e===document.activeElement),true,'cancel restores the original check focus');
 await capture(p,'p14-manual-selection-open');
 await expand(p,'#pAllUnlocks');await expand(p,'#pAllUnlocks .ppractice-subject >> nth=0');await expand(p,'#pAllUnlocks .ppractice-group >> nth=0');
 for(const [selector,width,height,knob]of[['[data-quest-bulk]',38,22,16],['[data-quest-available]',32,18,12]]){const geometry=await p.locator(selector).first().evaluate(e=>{const track=e.querySelector('.bq-switch__track'),r=track.getBoundingClientRect(),target=e.getBoundingClientRect();return{width:r.width,height:r.height,knob:parseFloat(getComputedStyle(track,'::before').width),target:target.width>=44&&target.height>=44};});assert.deepEqual(geometry,{width,height,knob,target:true});}
 await p.locator('.plang [data-fmode=manual]').click();await p.locator('[data-focus-confirm]').click();await p.waitForFunction(()=>document.querySelector('.plang [data-fmode=manual]').getAttribute('aria-pressed')==='true');await capture(p,'p14-manual-paused');
 await p.locator('.plang [data-fmode=auto]').click();assert.equal(await p.locator('[data-focus-confirm]').textContent(),'Ja, automatisch');await capture(p,'p14-return-confirm');await p.locator('[data-focus-cancel]').click();assert.equal(await p.locator('.plang [data-fmode=manual]').getAttribute('aria-pressed'),'true');await p.locator('.plang [data-fmode=auto]').click();await p.locator('[data-focus-confirm]').click();
 await elternSeite(p,'home');assert.equal(await p.locator('#pGlance h2').evaluate(e=>getComputedStyle(e).fontSize),'20px');
 assert.equal(await p.locator('#pGlance h2').evaluate(e=>/^1\s*·/.test(e.textContent)),true);
 assert.equal(await p.locator('#pWhere > .psubjects > .psubject').first().evaluate(e=>e.tagName),'BUTTON','exact source subject navigation remains a button');
 assert.equal(await p.locator('#pWhere > .psubjects > .psubject > .psubject-status').count(),0);
 await capture(p,'p1-overview');assert.equal(await p.locator('#pContentFeedback .bq-interest').count(),1,'actual child thumb is shown');assert.equal(await p.locator('#pWhere > .poverview-details').count(),0,'approved duplicate removed');
 await p.locator('[data-psubj=maths]').first().click();
 for(const [standard,quest]of[['M-N1','numbers'],['M-N3','round']]){await expand(p,'#parent-quest-'+quest);await expand(p,'#parent-quest-'+quest+' [data-quest-journey]');assert.ok(await p.locator('#parent-quest-'+quest+' [data-journey="'+standard+'"]').isVisible(),'complete evidence in correct Quest '+standard);}
 await expand(p,'#parent-quest-numbers');
 const numbers=p.locator('#parent-quest-numbers[open]');
 assert.equal(await numbers.locator(':scope > summary .bq-quest-mark').count(),1);
 const body=numbers.locator(':scope > .pquest-body');
 assert.ok(await body.isVisible());
 assert.equal(await body.locator(':scope > [data-part=school] > *').count(),2);
 const school=body.locator(':scope > .qh-history [data-milestone=school]');
 // VIS-016 · only the active C school source is filled. RS retains its outline.
 assert.deepEqual(await school.locator('.qh-level').allTextContents(),['Consolidating (C)']);
 assert.equal(await school.locator('.qh-level.pst.c').count(),1);
 assert.equal(await school.locator('.bq-rating-outline').count(),0);
 assert.equal(await p.locator('#parent-quest-round [data-milestone=school] .bq-rating-outline--rs').count(),1);
 assert.equal(await school.locator(':scope > *').count(),2);
 assert.deepEqual(await p.locator('[data-ppreview=numbers]').evaluate(e=>{
  const style=getComputedStyle(e);
  return [style.fontSize,style.fontWeight,style.padding];
 }),['15px','650','5px 3px'],'#477 · R07.18 topic actions');
 const quietStatus=p.locator('#aboutBody > .pfmode.bq-card .bq-row');assert.equal(await quietStatus.locator(':scope > span > strong').count(),1);assert.equal(await quietStatus.locator(':scope > span > .bq-muted').count(),1);assert.doesNotMatch(await quietStatus.innerText(),/🎯/);assert.match(await quietStatus.innerText(),/Fokus/);assert.match((await quietStatus.innerText()).replace(/\s+/g,' '),/gilt für alle Fächer · Anpassen unter Evaluations & Aufgabensteuerung/);await capture(p,'p2-quest-source-open');
 await elternSeite(p,'school');const summary=p.locator('[data-psdet]').first();
 assert.equal(await summary.evaluate(e=>e.tagName),'SUMMARY');await summary.focus();await summary.press('Enter');
 await p.locator('[data-psdetrow]').first().waitFor();
 await p.locator('select[data-psf=area]').selectOption('maths');
 assert.equal(await p.locator('[data-psdet]').first().evaluate(e=>e.parentElement.open),true,'native state survives filter rerender');
 assert.equal(await p.locator('[data-psdet]').first().getAttribute('aria-expanded'),'true');
 assert.ok(await p.locator('.pspend').evaluate(e=>e.classList.contains('bq-card--dashed')));
 assert.ok(await p.locator('.pspend').evaluate(e=>!!(document.querySelector('#pSchoolAll').compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)));
 await capture(p,'p5-native-evaluation-open-pending');
 await p.locator('#pEvaluations [data-help-go=catalog]').click();
 const catalog=p.locator('#pQuickAnswers [data-faq=evaluation] > .bq-inline-body > #pStandardCatalog');assert.ok(await catalog.isVisible());assert.equal(await catalog.evaluate(e=>e.open),true);
 assert.deepEqual((await catalog.locator('[data-standard-code]').evaluateAll(es=>es.map(e=>e.dataset.standardCode))).sort(),Object.keys(SCHOOL_STANDARD_CATALOG).sort());
 const helpCard=p.locator('#pQuickAnswers');
 for(const theme of['light','dark']){await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);const canonical=await reference(f,theme,'<details class="bq-card bq-card-disclosure" open><summary><h2>Quick answers</h2></summary><div>Content</div></details>');assert.deepEqual(await paint(helpCard,['paddingTop','paddingBottom','borderRadius','boxShadow']),await paint(canonical.locator('details'),['paddingTop','paddingBottom','borderRadius','boxShadow']));assert.deepEqual(await paint(helpCard.locator(':scope > summary'),['paddingTop','paddingBottom']),{paddingTop:'0px',paddingBottom:'0px'});await canonical.close();}
 await capture(p,'p3-mapping-open');
 // VIS-003 · the catalogue deep link opens Quick answers only.
 const chapters=p.locator('#pLearnMore'),tiles=chapters.locator('.bq-guide-tile');
 assert.deepEqual(await chapters.evaluate(e=>[e.tagName,e.open]),['DETAILS',false]);
 assert.deepEqual(await tiles.evaluateAll(xs=>xs.map(e=>e.dataset.parentManual)),['practice-focus','rewards','evaluations','data']);
 assert.deepEqual(await tiles.evaluateAll(xs=>xs.map(e=>e.checkVisibility())),[false,false,false,false]);
 await chapters.locator(':scope > summary').click();
 assert.deepEqual(await tiles.evaluateAll(xs=>xs.map(e=>e.checkVisibility())),[true,true,true,true]);
 await capture(p,'p3-more-topics');
 await elternMenueAktion(p,'#pSettings');await p.locator('[data-settings-page="child"]').waitFor();assert.ok(await p.locator('.e8 > section:last-child [data-kloesch]').isVisible());assert.equal(await p.locator('#kKindAnlegen').count(),0);assert.equal(await p.locator('[data-focused-setting]').count(),0);assert.equal(await p.locator('#pSetBack').evaluate(e=>e.tagName),'A');await capture(p,'p6-settings');await elternSeite(p,'settings');await expand(p,'.pprofile-edit');await capture(p,'p8-profile-open');
 await elternSeite(p,'backup');await p.locator('#pRestoreFile').setInputFiles({name:'synthetic-invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')});await p.waitForFunction(()=>{
    const msg=document.querySelector('#pBackupMsg');
    return !!msg?.dataset.backupError;
  });
 // VIS-040 · fail on the first reported error, including a code hidden in metadata.
 const message=p.locator('#pBackupMsg');
 assert.ok(await message.isVisible());
 assert.equal(await message.getAttribute('data-backup-error'),'BQ-5001');
 assert.equal(await message.innerText(),'BQ-5001 · Das ist keine Sicherung von Big Quest.');
 assert.equal(await message.evaluate(e=>getComputedStyle(e).fontSize),'16px');await capture(p,'p11-invalid-restore');
 await elternSeite(p,'aboutapp');assert.equal(await p.locator('#pAboutBack').evaluate(e=>e.tagName),'BUTTON','exact About-back consumer remains a button');
 await elternSeite(p,'grants');await p.locator('[data-grant-form]').click();const required=p.locator('[data-native-check=pGrantLearn]');assert.equal(await required.isDisabled(),true);assert.equal(await required.getAttribute('aria-checked'),'true');assert.equal((await paint(required)).boxShadow,'none');await capture(p,'p10-grants-disabled-check');
 await elternSeite(p,'family');assert.equal(await p.locator('[data-e8="mitglieder"]').count(),1);await capture(p,'p7-family');await p.locator('#kElternEinladen').click();await p.locator('#kElternLogin').fill('synthetic-v4-invite');await p.locator('#kElternGo').click();await p.locator('#kQrFertig').click();await p.locator('[data-e8="offen"]').click();assert.equal(await p.locator('.bq-table-row [data-kzurueck]').count(),1);await capture(p,'p7-pending-invitation');
 await elternSeite(p,'school');await p.evaluate(()=>{window.bigQuestNativeImport={evaluationProtocol:'consent.v1',label:{en:'From Toddle',de:'Aus Toddle'}};window.webkit={messageHandlers:{bigQuestEvaluation:{postMessage(message){(window.__v4NativeCalls ||= []).push(message.action);if(message.action!=='cancel')throw Error('test must not send');return Promise.resolve();}}}};});await p.locator('[data-eval-action=open]').click();
 const paste=p.locator('[data-eval-source] textarea[name=source]');assert.equal(await paste.evaluate(e=>getComputedStyle(e).minBlockSize),'88px');await paste.fill('Synthetic Child has made progress.');await capture(p,'p9-source');
 await p.locator('[data-eval-action=review]').click();await p.locator('[data-source-review]').waitFor();assert.equal(await p.locator('[data-eval-consent] > .bq-actions > [data-eval-action=cancel]').count(),1);assert.equal(await p.locator('[data-eval-consent] > .bq-actions > [data-eval-action=ai]').count(),1);assert.equal(await p.locator('[data-eval-consent] [data-eval-action=source-back]').evaluate(e=>e.closest('.bq-actions')!==document.querySelector('[data-eval-consent] [data-eval-action=ai]').closest('.bq-actions')),true);await capture(p,'p9-review-adjacent-cancel');await p.locator('[data-eval-action=cancel]').click();assert.equal(await p.evaluate(()=>window.__step2.consent()),false);assert.deepEqual(await p.evaluate(()=>window.__v4NativeCalls),['cancel']);
 const child=f.K.page;assert.equal(await child.locator('#todayBtn .name').textContent(),'Practise Today');assert.equal(await child.locator('#todayBtn .bq-practice-icon svg').count(),1);await capture(child,'p13-child-practice');
 await child.evaluate(()=>{const day=new Date().toISOString().slice(0,10);window.__step2.eventHook('badge',{day,badge:'balanced'});window.__step2.eventHook('badge',{day,badge:'balanced'});});await child.reload();await child.locator('#home:not([hidden])').waitFor();assert.equal(await child.locator('#badges .bq-achievement-count').textContent(),'×2');await capture(child,'p12-existing-badges');
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
 if(evidence)assert.equal(captures.filter(x=>x.overflow).length,0);
});

// R2 uses the actual R1 wrong source as a counterexample, not a setup failure.
const r2WrongRaw=execFileSync('git',['show','5e6c603:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024});
const r2School={version:1,kinder:{'synthetic-r2-child':{asOf:'2026-12-01',tasks:[{day:'2026-12-01',title:'Synthetic R2 catalogue source',area:'math',std:{'M-N1':'C','M-N2':'RS'},quests:['numbers','detective'],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}}]}}};
const r2Codes={child:'CHLD-2345',parent:'PRNT-2345',teacher:'TCHR-2345',admin:'ADMI-2345'};
async function r2CatalogueServer(t,index){
 const users=[await konto('synthetic-r2-child','student',r2Codes.child),await konto('synthetic-r2-parent','parent',r2Codes.parent,{kinder:['synthetic-r2-child']}),await konto('synthetic-r2-teacher','teacher',r2Codes.teacher),await konto('synthetic-r2-admin','parent',r2Codes.admin,{admin:true})],accounts=ausV1({users});
 const served=String(schuleEinsetzen(kontenEinsetzen(moduleEinsetzen(index),accounts),r2School,accounts));
 const server=await kontenServer({users},{schule:r2School,anpassen:()=>served});server.konten=accounts;t.after(()=>server.close());return{server,servedSHA256:sha(served),rawSHA256:sha(index)};
}
const r2ChildStore=(p,id)=>p.evaluate(id=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('bq2_'+id+'__')).sort().map(k=>[k,localStorage.getItem(k)])),id);
async function r2CatalogueActor(t,browser,fixture,role,scope,languages,expectCurrent){
 const f=await oeffnen(browser,fixture.server,{viewport:{width:864,height:900},hasTouch:true}),p=f.page;t.after(()=>f.ctx.close());
 await anmelden(p,'student','synthetic-r2-child',r2Codes.child);await passwortSetzen(p,'Synthetic-R2-Child-1');await p.locator('#home:not([hidden])').waitFor();
 const child=fixture.server.konten.users.find(x=>x.user==='synthetic-r2-child'),adult=fixture.server.konten.users.find(x=>x.user==='synthetic-r2-'+role);
 if(role!=='parent')await p.evaluate(({id,grantee,scope})=>localStorage.setItem('bq2_'+id+'__grants',JSON.stringify([{id:'synthetic-r2-existing-grant',grantee,scope,from:'2026-01-01',until:'2027-01-01',by:'synthetic-r2-parent'}])),{id:child.id,grantee:adult.id,scope});
 await p.locator('#adultBtn').click();await anmelden(p,'adult','synthetic-r2-'+role,r2Codes[role]);await passwortSetzen(p,'Synthetic-R2-Adult-1');await p.locator('#pMenu').waitFor();
 const rows=[];
 if(expectCurrent&&role!=='parent'){assert.equal(await p.locator('#pSettings').count(),0,'teacher/granted-admin still has no Settings');for(const selector of['#pHelp','#pPractice','#pAbout'])assert.equal(await p.locator(selector).evaluate(e=>e.tagName),'A');}
 for(const language of languages){
  await elternMenueAktion(p,'[data-plang="'+language+'"]');
  if(scope.includes('school'))await elternSeite(p,'school');else{await p.evaluate(()=>location.hash='#eltern/evaluations');await p.locator('#pEvaluations').waitFor();}
  const initialRows=await p.locator('[data-psrow]').count(),before=await r2ChildStore(p,child.id),link=p.locator('#pEvaluations [data-help-go="catalog"]');
  assert.equal(initialRows,scope.includes('school')?1:0,'actual evaluation access prerequisite');
  if(scope.includes('school')){
   if(role==='parent'||!expectCurrent){assert.equal(await link.count(),1);await link.click();await p.locator('#pHelpBack').waitFor();}
   else{assert.equal(await link.count(),0,'readonly roles retain their existing catalogue consumer');assert.ok(await p.locator('#pEvaluations #pStandardCatalog').count());}
  }else{await p.evaluate(()=>location.hash='#eltern/hilfe/zuordnung');await p.locator('#pHelpBack').waitFor();}
  const catalogue=p.locator('#pStandardCatalog'),exists=await catalogue.count();
  if(exists){
   const summary=catalogue.locator(':scope > summary');if(await catalogue.evaluate(e=>e.open)){await summary.focus();await summary.press('Space');assert.equal(await catalogue.evaluate(e=>e.open),false);}
   await summary.focus();await summary.press('Enter');assert.equal(await catalogue.evaluate(e=>e.open),true);
  }
  const entries=await p.locator('#pStandardCatalog [data-standard-code]').evaluateAll(es=>es.map(e=>({code:e.dataset.standardCode,text:e.innerText,visible:e.checkVisibility()})));
  if(expectCurrent&&scope.includes('school')){
   assert.ok(exists&&await catalogue.isVisible(),'full catalogue is actually reachable');
   assert.deepEqual(entries.map(x=>x.code).sort(),Object.keys(SCHOOL_STANDARD_CATALOG).sort(),'all actual schema entries, no demo quota');
   for(const e of entries){assert.ok(e.visible,'entry is rendered, not a hidden-node proxy');assert.ok(e.text.includes(SCHOOL_STANDARD_CATALOG[e.code].text[language]),'actual localized source text '+e.code);}
  }else if(!scope.includes('school')){assert.equal(exists,0);assert.deepEqual(entries,[],'learning-only actors remain denied');}
  if(evidence&&expectCurrent&&scope.includes('school')&&role!=='parent'&&language==='de')await capture(p,'r2-'+role+'-catalogue');
  assert.deepEqual(await r2ChildStore(p,child.id),before,'catalogue reading/navigation writes no child values');
  assert.deepEqual(f.fehler,[]);rows.push({role,scope,language,initialRows,codes:entries.map(x=>x.code),allVisible:entries.every(x=>x.visible),url:p.url(),noChildWrites:true,...fixture});
  delete rows.at(-1).server;
 }
 await f.ctx.close();return rows;
}
test('V4 R2 catalogue preserves actual parent and granted teacher/admin access, denies learning-only and detects R1 loss',async t=>{
 const browser=await browserStarten();t.after(()=>browser.close());const fixed=await r2CatalogueServer(t,raw),wrong=await r2CatalogueServer(t,r2WrongRaw),rows=[];
 for(const[role,scope]of[['parent',['learning','school']],['teacher',['learning','school']],['admin',['learning','school']],['teacher',['learning']],['admin',['learning']]])rows.push(...await r2CatalogueActor(t,browser,fixed,role,scope,['de','en'],true));
 for(const role of['teacher','admin']){
  const old=await r2CatalogueActor(t,browser,wrong,role,['learning','school'],['de'],false);
  assert.equal(old[0].initialRows,1,'R1 really has authorized school data');assert.deepEqual(old[0].codes,[],'exact valid R1 Help route loses the catalogue: meaningful counterexample');rows.push(...old);
 }
 if(evidence){await mkdir(evidence,{recursive:true});await writeFile(evidence+'/r2-catalogue-roles.json',JSON.stringify({synthetic:true,physicalDevice:false,rows},null,2));}
});

async function r2OriginalGuide(t,browser){
 const server=http.createServer(async(req,res)=>{try{
  const pathname=new URL(req.url,'http://fixture').pathname,file=path.resolve(root,'.'+(pathname==='/'?'/styleguide/index.html':pathname));if(!file.startsWith(path.resolve(root)+path.sep))throw Error('outside fixture');
  const bytes=await readFile(file),ext=path.extname(file),types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};res.writeHead(200,{'content-type':types[ext]||'application/octet-stream'});res.end(bytes);
 }catch{res.writeHead(404);res.end();}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));t.after(()=>server.close());const base='http://127.0.0.1:'+server.address().port;
 const ctx=await browser.newContext({viewport:{width:1280,height:900},hasTouch:true,isMobile:true});t.after(()=>ctx.close());await ctx.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base+'/styleguide/index.html#alle');await p.evaluate(()=>preset('peter'));await p.locator('[data-bq-page="1"] .bq-subject-row').first().waitFor();return{p,errors};
}
const r2Containers=e=>{const out=[];for(let p=e.parentElement;p;p=p.parentElement){const s=getComputedStyle(p);if(s.containerType!=='normal')out.push({tag:p.tagName,classes:p.className,width:p.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight),type:s.containerType});}return out;};
async function r2FooterMeasure(locator){return locator.evaluate(e=>{
 const r=e.getBoundingClientRect(),s=getComputedStyle(e),actions=[...e.querySelectorAll('button,a')].filter(a=>a.checkVisibility()).map(a=>{const q=a.getBoundingClientRect();return{text:a.textContent.replace(/\s+/g,' ').trim(),tag:a.tagName,x:q.x-r.x,y:q.y-r.y,width:q.width,height:q.height};}),containers=[];for(let p=e.parentElement;p;p=p.parentElement){const st=getComputedStyle(p);if(st.containerType!=='normal')containers.push({width:p.getBoundingClientRect().width-parseFloat(st.borderLeftWidth)-parseFloat(st.borderRightWidth)-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight),classes:p.className});}
 return{width:r.width,height:r.height,display:s.display,actions,containers};
});}
function r2CloseGeometry(actual,expected,label){assert.equal(actual.actions.length,expected.actions.length,label+' action count '+actual.actions.length+'/'+expected.actions.length);for(const key of['width','height'])assert.ok(Math.abs(actual[key]-expected[key])<.15,label+' footer '+key+' '+actual[key]+'/'+expected[key]);for(let i=0;i<actual.actions.length;i++){assert.equal(actual.actions[i].text,expected.actions[i].text);for(const key of['x','y','width','height'])assert.ok(Math.abs(actual.actions[i][key]-expected.actions[i][key])<.15,label+' action '+i+' '+key+' '+actual.actions[i][key]+'/'+expected.actions[i][key]);}}
test('V4 R2 exact original footer nesting and compact arrow paint match equal component/query widths and reject R1 conflicts',async t=>{
 const f=await styledFixture(t,{source,contextOptions:{viewport:{width:390,height:900},hasTouch:true,isMobile:true}}),p=f.page,guide=await r2OriginalGuide(t,p.context().browser()),ref=guide.p,rows=[];
 await elternMenueAktion(p,'[data-plang="de"]');
 for(const width of[390,768,864,1280])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:theme});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,theme);
  await ref.setViewportSize({width,height:900});await ref.locator('#sg-controls-toggle').focus();await ref.locator('#sg-controls-toggle').press('Enter');await ref.locator('[data-choice="themeChoice"]').selectOption(theme);await ref.locator('#sg-controls-close').focus();await ref.locator('#sg-controls-close').press('Enter');await ref.waitForFunction(mode=>document.documentElement.dataset.theme===mode,theme);await ref.evaluate(()=>document.fonts.ready);await p.evaluate(()=>document.fonts.ready);
  await elternSeite(p,'home');const tile=p.locator('#pWhere > .psubjects > button.psubject').first(),cardWidth=await p.locator('#pWhere').evaluate(e=>e.getBoundingClientRect().width);
  await ref.evaluate(({width,cardWidth})=>{const gallery=document.querySelector('.sg-gallery');gallery.style.maxWidth='none';gallery.style.width=(width+36)+'px';const page=document.querySelector('[data-bq-page="1"]');page.style.maxWidth='none';page.querySelector('.bq-subjects').closest('section.bq-card').style.width=cardWidth+'px';},{width:await p.locator('#aboutBody').evaluate(e=>e.getBoundingClientRect().width),cardWidth});
  const tileRef=ref.locator('[data-bq-page="1"] .bq-subject-row').first(),arrow=async x=>x.evaluate(e=>{const a=e.lastElementChild,s=getComputedStyle(a),r=e.getBoundingClientRect(),ar=a.getBoundingClientRect(),es=getComputedStyle(e),containers=[];for(let p=e.parentElement;p;p=p.parentElement){const st=getComputedStyle(p);if(st.containerType!=='normal')containers.push({width:p.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight),classes:p.className});}return{display:es.display,padding:es.padding,cols:es.gridTemplateColumns,arrowWidth:ar.width,tag:e.tagName,text:a.textContent,tileWidth:r.width,arrowSize:s.fontSize,alignSelf:s.alignSelf,left:ar.left-r.left-parseFloat(es.paddingLeft)-parseFloat(es.borderLeftWidth),containers};});
  // The original reference remains the control. Only the three subject
  // rules from Stand 7 change the arrow size, column and alignment.
  const old=await arrow(tileRef);
  const css7=(await readFile(root+'styleguide/stand-7/stand7.css','utf8')).split('\n').filter(line=>line.startsWith('.bq .bq-subject-row'));
  assert.equal(css7.length,3);
  // The R2 tiles preset forces display:flex. Scope the Stand 7 rules to
  // that preset so their explicit grid wins just as it does under #pWhere.
  const style7=await ref.addStyleTag({content:css7.map(rule=>':root[data-subjects="tiles"] '+rule).join('\n')});
  const b=await arrow(tileRef);await style7.evaluate(e=>e.remove());assert.equal(b.tag,'BUTTON');
  // F01 supersedes the older full-height arrow column. Compare its alignment
  // with the actual title and keep the original R2 / Stand 7 negative control.
  const titleArrow=()=>tile.evaluate(e=>{
   const icon=e.querySelector('strong svg.pnav-arrow'),a=icon.getBoundingClientRect(),t=e.querySelector('strong').getBoundingClientRect();
   return [e.tagName,a.width,a.height,Math.abs(a.right-t.right)<.15,Math.abs(a.top+a.height/2-t.top-t.height/2)<.15,getComputedStyle(icon).transform];
  });
  const a=await titleArrow();
  assert.deepEqual(a,['BUTTON',16,16,true,true,'none']);
  if(width===1280&&theme==='light'){
   const fault=await p.addStyleTag({content:'.psubject .pnav-arrow{width:24px!important;position:relative;top:12px}'});
   const bad=await titleArrow();assert.notEqual(bad[1],a[1],'wrong size detected');assert.equal(bad[4],false,'wrong alignment detected');await fault.evaluate(e=>e.remove());
   assert.notEqual(b.arrowSize,old.arrowSize,'Stand 6 uses a different size');
  }
  await p.locator('[data-psubj="maths"]').click();await expand(p,'[data-parent-quest="numbers"]');
  const card=p.locator('[data-parent-quest="numbers"] > .pquest-body'),footer=card.locator(':scope > .bq-detail-footer');
  const sourceCard=ref.locator('[data-bq-page="2"] .bq-detail-card').first();
  if(!await sourceCard.evaluate(e=>e.open))await sourceCard.locator(':scope > summary').click();
  await ref.evaluate(width=>{
    const gallery=document.querySelector('.sg-gallery');gallery.style.maxWidth='none';gallery.style.width=(width+36)+'px';
    document.querySelector('[data-bq-page="2"]').style.maxWidth='none';
  },await p.locator('#aboutBody').evaluate(e=>e.getBoundingClientRect().width));
  // I01: queries use the outer Quest. Its nested card reserves horizontal
  // padding and borders. Derive both constraints independently of the footer.
  const sizes=await card.evaluate(e=>{
    const content=el=>{
      const s=getComputedStyle(el);
      return el.getBoundingClientRect().width-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)
        -parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth);
    };
    return {query:content(e.parentElement),inner:content(e)};
  });
  assert.ok(sizes.query>sizes.inner);
  await sourceCard.evaluate((el,{query,inner})=>{
    if(!el.parentElement.hasAttribute('data-quest-query')){
      const outer=document.createElement('div');
      outer.setAttribute('data-quest-query','');outer.style.containerType='inline-size';
      el.before(outer);outer.append(el);
    }
    el.parentElement.style.width=query+'px';
    el.style.containerType='normal';el.style.boxSizing='content-box';el.style.width=inner+'px';
  },sizes);
  const sourceFooter=sourceCard.locator(':scope > .bq-detail-footer');assert.equal(await footer.locator(':scope > .bq-actions > button').count(),2,'actual retained footer action row');assert.equal(await sourceFooter.locator(':scope > .bq-actions > button').count(),2,'canonical retained footer action row');assert.equal(await sourceFooter.locator(':scope > [data-l4-quest-preview][hidden],:scope > [data-l4-quest-sheet][hidden]').count(),2,'additional canonical demonstration panels remain closed and are not rendered footer geometry');
  // #477 · preserve V4 nesting, containers and mutation checks. Only the
  // footer spacing and typography follow the later R07.18 topic reference.
  await sourceFooter.evaluate(el=>{
    Object.assign(el.style,{marginTop:'4px',paddingTop:'9px'});
    const row=el.querySelector(':scope > .bq-actions');
    row.style.gap='2px 20px';
    for(const button of row.querySelectorAll('button'))
      Object.assign(button.style,{padding:'5px 3px',fontSize:'15px',fontWeight:'650'});
  });
  const actual=await r2FooterMeasure(footer),expected=await r2FooterMeasure(sourceFooter);
  assert.ok(Math.abs(actual.width-sizes.inner)<.15,'footer fills the inner card');
  assert.ok(Math.abs(actual.containers[0].width-sizes.query)<.15,'query uses the outer Quest');
  assert.ok(Math.abs(actual.containers[0].width-expected.containers[0].width)<.15,'same relevant footer query width');r2CloseGeometry(actual,expected,width+'/'+theme);
  assert.deepEqual(await footer.locator('[data-ppreview],[data-psheetq]').evaluateAll(es=>es.map(e=>[e.tagName,e.dataset.ppreview||e.dataset.psheetq])),[['BUTTON','numbers'],['BUTTON','numbers']],'original actions/hooks remain native buttons');
  if(width===1280&&theme==='light'){
   const inner=await footer.evaluateHandle(e=>e.firstElementChild);
   await footer.evaluate(e=>{const g=e.firstElementChild;for(const child of[...g.childNodes])e.append(child);g.remove();e.classList.add('bq-actions');});
   const bad=await r2FooterMeasure(footer);assert.ok(Math.abs(bad.height-expected.height)>1&&Math.abs(bad.actions[0].width-expected.actions[0].width)>1,'actual old same-node footer makes tall stretched action rows');
   await footer.evaluate((e,g)=>{e.classList.remove('bq-actions');for(const child of[...e.childNodes])g.append(child);e.append(g);},inner);await inner.dispose();r2CloseGeometry(await r2FooterMeasure(footer),expected,'restored footer');
  }
  rows.push({width,theme,arrow:{actual:a,canonical:b},footer:{actual,canonical:expected},media:await p.evaluate(()=>({language:document.documentElement.lang,coarse:matchMedia('(pointer:coarse)').matches,hoverNone:matchMedia('(hover:none)').matches})),canonicalURL:ref.url(),canonicalCSSSHA256:sha(css)});
 }
 if(evidence){await elternSeite(p,'home');await capture(p,'r2-p1-subject-arrows');await p.locator('[data-psubj="maths"]').click();await expand(p,'[data-parent-quest="numbers"]');await capture(p,'r2-p2-footer');}
 assert.deepEqual(f.errors,[]);assert.deepEqual(guide.errors,[]);
 if(evidence){await mkdir(evidence,{recursive:true});await writeFile(evidence+'/r2-source-geometry.json',JSON.stringify({synthetic:true,physicalDevice:false,sourceIndexSHA256:sha(raw),rows},null,2));}
});

test('V4 R2 six exact parent navigation consumers are real child-scoped anchors with single keyboard navigation and retained button roles',async t=>{
 const f=await styledFixture(t,{source}),p=f.page,id=await p.evaluate(()=>window.__step2.selectedId()),targets=[['pHelp','/hilfe'],['kMeinProfil','/einstellungen/profil'],['pFamily','/einstellungen/familie'],['pPractice','/steuerung'],['pSettings','/einstellungen'],['pAbout','/ueber']];
 await p.evaluate(()=>{window.__r2Nav={pushes:[],clicks:[]};const push=history.pushState.bind(history);history.pushState=(...args)=>{window.__r2Nav.pushes.push(String(args[2]));return push(...args);};document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&['pHelp','kMeinProfil','pFamily','pPractice','pSettings','pAbout'].includes(a.id))window.__r2Nav.clicks.push({id:a.id,prevented:e.defaultPrevented});});});
 for(const[control,path]of targets){const link=p.locator('#'+control);assert.equal(await link.evaluate(e=>e.tagName),'A');const href=await link.getAttribute('href');assert.ok(href.startsWith('#eltern'+path));assert.equal(new URLSearchParams(href.split('?')[1]).get('kind'),id,'real href retains selected child');}
 const own=await step2OwnProfile(p);assert.equal(own.valid,true,'the additional own-profile action has the exact acting-account label, order and native link role');for(const selector of['#pMenu','[data-plang]','#parentClose'])assert.ok((await p.locator(selector).evaluateAll(es=>es.map(e=>e.tagName))).every(x=>x==='BUTTON'));
 await p.locator('#pMenu').focus();await p.locator('#pMenu').press('Enter');assert.equal(await p.locator('#kMeinProfil').evaluate(e=>e===document.activeElement),true,'the authorized first menu action receives Enter focus');await p.keyboard.press('Tab');assert.equal(await p.locator('#pFamily').evaluate(e=>e===document.activeElement),true,'family follows profile in the E3 keyboard order');await p.keyboard.press('Escape');assert.equal(await p.locator('#pMenu').evaluate(e=>e===document.activeElement),true);
 if(evidence){await p.locator('#pMenu').click();await capture(p,'r2-parent-native-menu');await p.keyboard.press('Escape');}
 for(const[control,path]of targets){
  await elternSeite(p,'home');const before=await p.evaluate(()=>window.__r2Nav.pushes.length);if(control!=='pHelp')await p.locator('#pMenu').click();
  const link=p.locator('#'+control);await link.focus();await link.press('Enter');await p.waitForURL(new RegExp('#eltern'+path+'(?:\\?|$)'));assert.equal(await p.evaluate(()=>window.__r2Nav.pushes.length),before+1,'exactly one navigation push');assert.deepEqual(await p.evaluate(()=>window.__r2Nav.clicks.at(-1)),{id:control,prevented:true},'actual keyboard activation prevents duplicate default navigation');assert.equal(new URLSearchParams(p.url().split('?')[1]).get('kind'),id);assert.equal(await p.locator('#'+control).getAttribute('aria-current'),'page','exact current destination retains its native link state');assert.equal(await p.locator('.phdr [aria-current=page]').count(),1);assert.equal(await p.locator('.phdr a[aria-pressed]').count(),0);
  if(control==='pAbout'){assert.equal(await p.locator('#pAboutBack').evaluate(e=>e.tagName),'BUTTON');await p.locator('#pAboutBack').click();}else await p.goBack();await p.locator('#pWhere').waitFor();
 }
 assert.equal(await p.locator('#pWhere > .psubjects > [data-psubj]').first().evaluate(e=>e.tagName),'BUTTON');
 const wrong=await styledFixture(t,{source:r2WrongRaw}),old=wrong.page;assert.equal(await old.locator('#pWhere').count(),1,'valid exact R1 overview, not setup failure');
 assert.equal(await old.locator('#kMeinProfil,#pFamily').count(),0,'R1 predates the two new menu anchors');
 for(const control of ['pHelp','pPractice','pSettings','pAbout']){assert.equal(await old.locator('#'+control).evaluate(e=>e.tagName),'BUTTON','actual wrong R1 native consumer is detected');assert.equal(await old.locator('#'+control).getAttribute('href'),null);}
 assert.deepEqual(f.errors,[]);assert.deepEqual(wrong.errors,[]);
});
