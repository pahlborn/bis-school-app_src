import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {styledFixture,surfaces,root} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite} from './app-hilfen.mjs';
import {correctionSnapshot,assertCorrectionRetention,historicalModuleRoot} from './ui-korrektur-erhalt-hilfen.mjs';

test('UI current 0.165 to 0.165.1: retained rendered facts, actions and logical fields with only ID-scoped approved projections',async t=>{
 const source=execFileSync('git',['show','0aa8c05:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024});
 const current=await readFile(root+'index.html','utf8'),names=[...new Set([...source.matchAll(/^(?:async )?function ([\w$]+)\(/gm),...current.matchAll(/^(?:async )?function ([\w$]+)\(/gm)].map(x=>x[1]))];
 const constants=['EVIDENCE_MAX','KEY','CONF','WANT','ADAPT_BUILDS','DUE_MAX','GAPS','STANDARDS','GAP_WEAK','GAP_BUILDS','PROFILE_EMOJIS','PSTAND','SL','KNOWLEDGE_LIMITS','SCHOOL_STANDARD_CATALOG'];
 const instrument=s=>s.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__uiFunctionBytes={${names.map(n=>JSON.stringify(n)+':typeof '+n+"==='function'?"+n+'.toString():null').join(',')}};window.__uiConstants={${constants.map(n=>JSON.stringify(n)+':typeof '+n+"==='undefined'?null:"+n).join(',')}};window.__uiDeviceTimes=()=>{const de=PL()==='de',k=kontoIch();if(!k)return[];return[k.kennung,...(k.art==='parent'?kontoVerb(k).kinder.filter(c=>c.name).map(c=>c.id):[])].flatMap(pid=>anmGeraete({ablage:localStorage,person:pid,now:Date.now()}).map(d=>({key:pid+'|'+d.geraet,stableKey:(pid===k.kennung?'SELF':kontoVerb(k).kinder.find(c=>c.id===pid)?.name||pid)+'|'+d.name+'|'+!!d.diesesGeraet,text:(de?'seit':'since')+' '+kontoZeit(d.erstesMal)+' · '+(de?'zuletzt':'last')+' '+kontoZeit(d.zuletzt)+(d.entfernt?' · '+(de?'entfernt am ':'removed on ')+kontoZeit(d.entfernt):'')+(d.wartet?' · '+(de?'wird beim nächsten Abgleich entfernt':'is removed with the next sync'):''),stable:(de?'seit':'since')+' DEVICE_CREATED · '+(de?'zuletzt':'last')+' DEVICE_LAST'+(d.entfernt?' · '+(de?'entfernt am ':'removed on ')+'DEVICE_REMOVED':'')+(d.wartet?' · '+(de?'wird beim nächsten Abgleich entfernt':'is removed with the next sync'):'' )})));};})();</script>`);
 const moduleRoot=await historicalModuleRoot(t,'0aa8c05',root);
 const before=await styledFixture(t,{source:instrument(source),moduleRoot}),after=await styledFixture(t,{source:instrument(current)}),a=[],b=[];
 assert.deepEqual(await after.page.evaluate(()=>window.__uiConstants),await before.page.evaluate(()=>window.__uiConstants),'critical existing assessment, retry, growth, difficulty and mapping constants');
 const changedModules=execFileSync('git',['diff','0aa8c05','--name-only','--','src/module/'],{cwd:root,encoding:'utf8'}).trim().split('\n').filter(Boolean);assert.deepEqual(changedModules,['src/module/ansichtszustand.mjs','src/module/inhaltsfeedback.mjs','src/module/lueckentexte.mjs','src/module/tagesinhalte.mjs'],'only two presentation wrappers, exact reading-helper exports and literal approved H04 texts differ');const readingModule=await readFile(root+'src/module/ansichtszustand.mjs','utf8'),oldReadingModule=execFileSync('git',['show','0aa8c05:src/module/ansichtszustand.mjs'],{cwd:root,encoding:'utf8'});assert.equal(readingModule.replace(/^export function readingPath/m,'function readingPath').replace(/^export function readingNode/m,'function readingNode'),oldReadingModule,'only expose two existing UI path helpers; every module body stays exact');
 assert.equal(execFileSync('git',['diff','1cd366d','--name-only','--','styleguide/','docs/styleguide/'],{cwd:root,encoding:'utf8'}).trim(),'','protected canonical sources stay unchanged');
 const exactV4=JSON.parse(await readFile(new URL('./fixtures/ui-v4-functions.json',import.meta.url),'utf8'));
 const oldFunctions=await before.page.evaluate(()=>window.__uiFunctionBytes),newFunctions=await after.page.evaluate(()=>window.__uiFunctionBytes);
 // H03/H04: invert only the three exact approved literals/formatter calls.
 // Whole function/module hashes then retain every other behavior byte.
 for(const[name,pin]of Object.entries(exactV4.h0104.functions)){
  const current=newFunctions[name];assert.equal(createHash('sha256').update(current).digest('hex'),pin.afterSHA256,name+' exact H03/H04 bytes');
  assert.equal(current.split(pin.afterLiteral).length,2,name+' one literal consumer');
  const inverted=current.replace(pin.afterLiteral,pin.beforeLiteral);assert.equal(createHash('sha256').update(inverted).digest('hex'),pin.beforeSHA256,name+' all other f610 behavior bytes');newFunctions[name]=inverted;
 }
 let textModule=await readFile(root+exactV4.h0104.module,'utf8');
 for(const{before:old,after:current}of exactV4.h0104.moduleLiteralChanges){assert.equal(textModule.split(current).length,2,'one exact H04 text consumer');textModule=textModule.replace(current,old);}
 assert.equal(textModule,execFileSync('git',['show',exactV4.h0104.baseline+':'+exactV4.h0104.module],{cwd:root,encoding:'utf8'}),'all other text-module bytes equal f610');

 // Exact current-baseline guard for every ordinary declaration. The exception
 // list names only the approved UI renderers/binders, never a domain wildcard.
 const uiFunctions=new Set(['parentExitFocusState','restoreParentExitFocus','askParentExit','kontoElternStart','parentHeaderHTML','evaluationsViewHTML','renderFun','glanceHTML','parentRouteCore','scrollToRouteSec','helpGoHash','helpViewHTML','schoolStandardCatalogHTML','bindSchoolList','schoolPlainReview','parentLoadingHTML','mySchoolAdminHTML','schoolNativeImportControl','kontoBlattHTML','kontoFamilieHTML','parentQuestStatus','parentLearnMore','aboutSectionsHTML','issueSummary','syncRejectionsHTML','parentLoadingHelpHTML','extrasHTML','settingDialogButton','backupSettingsSummary','grantsSettingsSummary','familySettingsSummary','settingsSecs','reminderHTML','backupHTML','backupDataHTML','profileAdminHTML','bindStoryCap','basisHTML','parentHomeHTML','legendHTML','parentQuestJourney','parentPracticeStatus','parentSubjectHTML','sheetsPageHTML','grantsHTML','settingsViewHTML','parentHelpBody','appendChildComingUp','schoolSourceHTML','schoolDocumentHTML','schoolHTML','bqPresent','focusModeQuestion','setFocusMode','toggleFocus','canonicalCheck','parentProfileHTML','practiceRow','practiceBadge','practiceGroup','practiceSubjects','practiceGoalKeys','practiceEvaluation','practiceGoalActions','practiceGoalDetails','practiceGoalHTML','practiceClosedGoalsHTML','practiceSettingsHTML','bindPracticeSettings','personalSettingsSummary','renderSheets','childComingUpHTML','schoolMarkedSource','schoolStandardEffectHTML','schoolTaskEffectHTML','schoolListHTML','schoolDetailHTML','schoolDocumentFormHTML','schoolDocumentPreviewHTML','schoolEvaluationHTML','bindSchoolEvaluation']);
 const exitInverses={renderSheets:s=>s.replace('  const exitFocus=activeParentExit&&(activeParentExit.trigger===document.activeElement||activeParentExit.wrap.contains(document.activeElement))?activeParentExit.focusState:parentExitFocusNodes.get(document.activeElement);\n','').replace('  if(exitFocus)restoreParentExitFocus(exitFocus);\n',''),askParentExit:s=>s.replace('  const focusState=parentExitFocusState(trigger);\n','').replace('resolve,allowed,focusState}','resolve,allowed}'),kontoElternStart:s=>s.replace("const redraw=parentLoadNotice!==null||value.state!=='ready';",'').replace("if(redraw&&state.screen==='about'&&state.aboutTab==='sheets')renderSheets();","if(state.screen==='about'&&state.aboutTab==='sheets')renderSheets();")};for(const[name,invert]of Object.entries(exitInverses))assert.equal(createHash('sha256').update(invert(newFunctions[name])).digest('hex'),exactV4.exit_focus_before_sha256[name],name+' all other permission/data/effect bytes unchanged from142d06f');
 const restoreClear="  backupNote='';msg.textContent='';\n";assert.equal(newFunctions.readRestoreFile.split(restoreClear).length,2,'only exact successful-preview UI-message clear');assert.ok(newFunctions.readRestoreFile.includes("restoreCandidate=body;\n"+restoreClear+"  pv.innerHTML="),'message clear occurs only after complete successful file validation');assert.equal(newFunctions.readRestoreFile.replace(restoreClear,''),oldFunctions.readRestoreFile,'restore validation, permissions, candidate and apply behavior remain byte-identical');newFunctions.readRestoreFile=oldFunctions.readRestoreFile;for(const[name,hash]of Object.entries(exactV4.sha256))assert.equal(createHash('sha256').update(newFunctions[name]).digest('hex'),hash,name+' exact bounded V4 function bytes');const changed=names.filter(n=>oldFunctions[n]!==newFunctions[n]);assert.deepEqual(changed.filter(n=>!uiFunctions.has(n)),[],'all non-presentation declarations retain exact current-baseline function bytes');
 const sink=s=>s.slice(s.indexOf("if(mode==='manual'){"));assert.equal(sink(newFunctions.setFocusMode),sink(oldFunctions.setFocusMode),'exact existing mode mutation sink');
 t.diagnostic('Exact function bytes protected: '+names.filter(n=>oldFunctions[n]!==null&&!uiFunctions.has(n)).length+'; enumerated UI changes: '+changed.join(', '));
 // Fill both REAL versions by the same child action and actual account sync.
 for(const f of[before,after]){const k=f.K.page,p=f.page,unchanged=await k.evaluate(()=>({total:window.__step2.read('total',0),attempts:window.__step2.read('attempts',[])}));await k.locator('[data-open-word]').click();await k.locator('#dailyWord [data-content-vote="up"]').click();await k.evaluate(()=>window.__step2.kontoAbgleich());await p.evaluate(()=>window.__step2.kontoAbgleich());await p.reload();await p.locator('#pContentFeedback').waitFor();assert.deepEqual(await k.evaluate(()=>({total:window.__step2.read('total',0),attempts:window.__step2.read('attempts',[])})),unchanged,'the real vote retains learning and rewards');}
 assert.equal(await before.page.locator('#pDailyExplain .bq-explain-box').count(),0,'old module really has the old daily markup');assert.equal(await before.page.locator('#pContentFeedback li').count(),1,'old module really has the old filled feedback markup');assert.equal(await after.page.locator('#pDailyExplain .bq-explain-box').count(),1);assert.equal(await after.page.locator('#pContentFeedback .bq-interest').count(),1);
 await surfaces(before,async(n,name,p)=>a.push({n,name,...await correctionSnapshot(p,{baseline:true})}));
 let negativeFacts=false,negativeAction=false,negativeField=false,negativeDaily=false,negativeFeedback=false;
 // V4 keeps each old fact test, following only its exact approved existing destination.
 let mappingFacts=null;
 const addFacts=(target,bag)=>{for(const[token,count]of Object.entries(bag))target[token]=(target[token]||0)+count;};
 const wordBag=text=>{const bag={};for(const token of text.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu)||[])bag[token]=(bag[token]||0)+1;return bag;};
 await surfaces(after,async(n,name,p)=>{const actual={n,name,...await correctionSnapshot(p)};
  if(n===4||n===14){
   const standards=await p.locator('.pfmode [data-gapstd]').evaluateAll(es=>[...new Set(es.map(e=>e.dataset.gapstd))]);
   if(standards.length){
    const origin=p.url(),openStates=await p.locator('.pfmode details').evaluateAll(es=>es.map(e=>({label:e.querySelector(':scope > summary').textContent,open:e.open})));await elternSeite(p,'home');await p.locator('[data-psubj="maths"]').first().click();
    for(const standard of standards){const source=p.locator('#pSchool .pgap').filter({has:p.locator('[data-journey="'+standard+'"]')});assert.equal(await source.count(),1,'one existing history destination for '+standard);assert.ok(await source.isVisible());addFacts(actual.facts['UI001-004-007-practice'],wordBag(await source.innerText()));}
    await elternSeite(p,'sheets');assert.equal(p.url(),origin,'history fact inspection returns to the exact original child route');await p.locator('.pfmode').waitFor();const details=await p.locator('.pfmode details').all();assert.equal(details.length,openStates.length);for(let i=0;i<details.length;i++){assert.equal(await details[i].locator(':scope > summary').textContent(),openStates[i].label);if(await details[i].evaluate(e=>e.open)!==openStates[i].open)await details[i].locator(':scope > summary').click({position:{x:12,y:12}});}
   }
  }
  if(n===5&&mappingFacts===null){
   const origin=p.url();await p.locator('#pEvaluations [data-help-go="catalog"]').click();const catalog=p.locator('#pStandardCatalog');assert.ok(await catalog.isVisible());assert.equal(await catalog.evaluate(e=>e.open),true);
   mappingFacts=(await correctionSnapshot(p)).facts['UI010-013-016-017-evaluations'];assert.ok(mappingFacts);await p.goBack();assert.equal(p.url(),origin);await p.locator('#pEvaluations').waitFor();
  }
  if((n===5||n===9)&&mappingFacts)addFacts(actual.facts['UI010-013-016-017-evaluations'],mappingFacts);
  b.push(actual);
  if(name==='settings'){const original=await correctionSnapshot(p),time=p.locator('.kgeraete > li > span.small').first();await time.evaluate(e=>e.hidden=true);const hidden=await correctionSnapshot(p);assert.throws(()=>assertCorrectionRetention(original,hidden,'hidden real device timestamp despite unchanged device data'));await time.evaluate(e=>e.hidden=false);}
  if(name==='family'){const disclosure=p.locator('#pDeleteMyAccount');assert.equal(await disclosure.evaluate(d=>d.open),false,'canonical family delete disclosure initially closed');const action=p.locator('#kKontoLoeschen');assert.equal(await action.isVisible(),false);await disclosure.locator(':scope > summary').click();assert.equal(await action.isVisible(),true,'original deletion action is reachable via its actual disclosure');await disclosure.locator(':scope > summary').click();const original=await correctionSnapshot(p);await action.evaluate(e=>e.hidden=true);const missing=await correctionSnapshot(p);assert.throws(()=>assertCorrectionRetention(original,missing,'missing closed-disclosure action'));await action.evaluate(e=>e.hidden=false);}
  if(name==='profile-school'){
   const reader=()=>correctionSnapshot(p),original=await reader();
   const field=p.locator('#ppFirst'),value=await field.inputValue();await field.evaluate(e=>e.hidden=true);
   const missing=await reader();assert.throws(()=>assertCorrectionRetention(original,missing,'hidden actual profile field'));assert.equal(await field.inputValue(),value,'negative probe leaves model value intact');await field.evaluate(e=>e.hidden=false);negativeField=true;
  }
  if(name==='overview'){
   const original=await correctionSnapshot(p);
   for(const [selector,kind]of[['#pDailyExplain strong','daily question'],['#pContentFeedback .bq-interest-label','filled feedback source label']]){const fact=p.locator(selector);await fact.evaluate(e=>e.hidden=true);const missing=await correctionSnapshot(p);assert.throws(()=>assertCorrectionRetention(original,missing,'hidden original module '+kind));await fact.evaluate(e=>e.hidden=false);if(kind==='daily question')negativeDaily=true;else negativeFeedback=true;}
   const fact=p.locator('.psubject .pname').first();await fact.evaluate(e=>e.hidden=true);const hidden=await correctionSnapshot(p);assert.throws(()=>assertCorrectionRetention(original,hidden,'hidden actual subject fact'));await fact.evaluate(e=>e.hidden=false);negativeFacts=true;
   const action=p.locator('#pHelp');await action.evaluate(e=>e.hidden=true);const removed=await correctionSnapshot(p);assert.throws(()=>assertCorrectionRetention(original,removed,'hidden existing help action'));await action.evaluate(e=>e.hidden=false);negativeAction=true;
  }
 });
 if(process.env.BQ_UI_RETENTION)await writeFile(process.env.BQ_UI_RETENTION,JSON.stringify({a,b},null,2));
 assert.equal(a.length,b.length);for(let i=0;i<a.length;i++){assert.equal(a[i].name,b[i].name);assertCorrectionRetention(a[i],b[i],a[i].name);}
 assert.ok(negativeFacts&&negativeAction&&negativeField&&negativeDaily&&negativeFeedback,'all meaningful rendered loss counterexamples are detected without changing data functions');assert.deepEqual(before.errors,[]);assert.deepEqual(after.errors,[]);
});
