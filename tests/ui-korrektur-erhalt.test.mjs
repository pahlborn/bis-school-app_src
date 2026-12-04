import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {styledFixture,surfaces,root} from './paket-s-teil3-schritt1-hilfen.mjs';
import {correctionSnapshot,assertCorrectionRetention,historicalModuleRoot} from './ui-korrektur-erhalt-hilfen.mjs';

test('UI current 0.165 to 0.165.1: retained rendered facts, actions and logical fields with only ID-scoped approved projections',async t=>{
 const source=execFileSync('git',['show','0aa8c05:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024});
 const current=await readFile(root+'index.html','utf8'),names=[...new Set([...source.matchAll(/^(?:async )?function ([\w$]+)\(/gm),...current.matchAll(/^(?:async )?function ([\w$]+)\(/gm)].map(x=>x[1]))];
 const constants=['EVIDENCE_MAX','KEY','CONF','WANT','ADAPT_BUILDS','DUE_MAX','GAPS','STANDARDS','GAP_WEAK','GAP_BUILDS','PROFILE_EMOJIS','PSTAND','SL','KNOWLEDGE_LIMITS','SCHOOL_STANDARD_CATALOG'];
 const instrument=s=>s.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__uiFunctionBytes={${names.map(n=>JSON.stringify(n)+':typeof '+n+"==='function'?"+n+'.toString():null').join(',')}};window.__uiConstants={${constants.map(n=>JSON.stringify(n)+':typeof '+n+"==='undefined'?null:"+n).join(',')}};window.__uiDeviceTimes=()=>{const de=PL()==='de',k=kontoIch();if(!k)return[];return[k.kennung,...(k.art==='parent'?kontoVerb(k).kinder.filter(c=>c.name).map(c=>c.id):[])].flatMap(pid=>anmGeraete({ablage:localStorage,person:pid,now:Date.now()}).map(d=>({key:pid+'|'+d.geraet,stableKey:(pid===k.kennung?'SELF':kontoVerb(k).kinder.find(c=>c.id===pid)?.name||pid)+'|'+d.name+'|'+!!d.diesesGeraet,text:(de?'seit':'since')+' '+kontoZeit(d.erstesMal)+' · '+(de?'zuletzt':'last')+' '+kontoZeit(d.zuletzt)+(d.entfernt?' · '+(de?'entfernt am ':'removed on ')+kontoZeit(d.entfernt):'')+(d.wartet?' · '+(de?'wird beim nächsten Abgleich entfernt':'is removed with the next sync'):''),stable:(de?'seit':'since')+' DEVICE_CREATED · '+(de?'zuletzt':'last')+' DEVICE_LAST'+(d.entfernt?' · '+(de?'entfernt am ':'removed on ')+'DEVICE_REMOVED':'')+(d.wartet?' · '+(de?'wird beim nächsten Abgleich entfernt':'is removed with the next sync'):'' )})));};})();</script>`);
 const moduleRoot=await historicalModuleRoot(t,'0aa8c05',root);
 const before=await styledFixture(t,{source:instrument(source),moduleRoot}),after=await styledFixture(t,{source:instrument(current)}),a=[],b=[];
 assert.deepEqual(await after.page.evaluate(()=>window.__uiConstants),await before.page.evaluate(()=>window.__uiConstants),'critical existing assessment, retry, growth, difficulty and mapping constants');
 const changedModules=execFileSync('git',['diff','0aa8c05','--name-only','--','src/module/'],{cwd:root,encoding:'utf8'}).trim().split('\n').filter(Boolean);assert.deepEqual(changedModules,['src/module/inhaltsfeedback.mjs','src/module/tagesinhalte.mjs'],'all data/reward/consent modules stay byte-identical; only the two enumerated presentation wrappers differ');
 assert.equal(execFileSync('git',['diff','1cd366d','--name-only','--','styleguide/','docs/styleguide/'],{cwd:root,encoding:'utf8'}).trim(),'','protected canonical sources stay unchanged');
 const oldFunctions=await before.page.evaluate(()=>window.__uiFunctionBytes),newFunctions=await after.page.evaluate(()=>window.__uiFunctionBytes);
 // Exact current-baseline guard for every ordinary declaration. The exception
 // list names only the approved UI renderers/binders, never a domain wildcard.
 const uiFunctions=new Set(['aboutSectionsHTML','issueSummary','syncRejectionsHTML','parentLoadingHelpHTML','extrasHTML','settingDialogButton','backupSettingsSummary','grantsSettingsSummary','familySettingsSummary','settingsSecs','reminderHTML','backupHTML','backupDataHTML','profileAdminHTML','bindStoryCap','basisHTML','parentHomeHTML','legendHTML','parentQuestJourney','parentPracticeStatus','parentSubjectHTML','sheetsPageHTML','grantsHTML','settingsViewHTML','parentHelpBody','appendChildComingUp','schoolSourceHTML','schoolDocumentHTML','schoolHTML','bqPresent','focusModeQuestion','setFocusMode','toggleFocus','canonicalCheck','parentProfileHTML','practiceRow','practiceBadge','practiceGroup','practiceSubjects','practiceGoalKeys','practiceEvaluation','practiceGoalActions','practiceGoalDetails','practiceGoalHTML','practiceClosedGoalsHTML','practiceSettingsHTML','bindPracticeSettings','personalSettingsSummary','renderSheets','childComingUpHTML','schoolMarkedSource','schoolStandardEffectHTML','schoolTaskEffectHTML','schoolListHTML','schoolDetailHTML','schoolDocumentFormHTML','schoolDocumentPreviewHTML','schoolEvaluationHTML','bindSchoolEvaluation']);
 const changed=names.filter(n=>oldFunctions[n]!==newFunctions[n]);assert.deepEqual(changed.filter(n=>!uiFunctions.has(n)),[],'all non-presentation declarations retain exact current-baseline function bytes');
 const sink=s=>s.slice(s.indexOf("if(mode==='manual'){"));assert.equal(sink(newFunctions.setFocusMode),sink(oldFunctions.setFocusMode),'exact existing mode mutation sink');
 t.diagnostic('Exact function bytes protected: '+names.filter(n=>oldFunctions[n]!==null&&!uiFunctions.has(n)).length+'; enumerated UI changes: '+changed.join(', '));
 // Fill both REAL versions by the same child action and actual account sync.
 for(const f of[before,after]){const k=f.K.page,p=f.page,unchanged=await k.evaluate(()=>({total:window.__step2.read('total',0),attempts:window.__step2.read('attempts',[])}));await k.locator('[data-open-word]').click();await k.locator('#dailyWord [data-content-vote="up"]').click();await k.evaluate(()=>window.__step2.kontoAbgleich());await p.evaluate(()=>window.__step2.kontoAbgleich());await p.reload();await p.locator('#pContentFeedback').waitFor();assert.deepEqual(await k.evaluate(()=>({total:window.__step2.read('total',0),attempts:window.__step2.read('attempts',[])})),unchanged,'the real vote retains learning and rewards');}
 assert.equal(await before.page.locator('#pDailyExplain .bq-explain-box').count(),0,'old module really has the old daily markup');assert.equal(await before.page.locator('#pContentFeedback li').count(),1,'old module really has the old filled feedback markup');assert.equal(await after.page.locator('#pDailyExplain .bq-explain-box').count(),1);assert.equal(await after.page.locator('#pContentFeedback .bq-interest').count(),1);
 await surfaces(before,async(n,name,p)=>a.push({n,name,...await correctionSnapshot(p,{baseline:true})}));
 let negativeFacts=false,negativeAction=false,negativeField=false,negativeDaily=false,negativeFeedback=false;
 await surfaces(after,async(n,name,p)=>{const actual={n,name,...await correctionSnapshot(p)};b.push(actual);
  if(name==='settings'){const original=await correctionSnapshot(p),time=p.locator('.kgeraete > li > span.small').first();await time.evaluate(e=>e.hidden=true);const hidden=await correctionSnapshot(p);assert.throws(()=>assertCorrectionRetention(original,hidden,'hidden real device timestamp despite unchanged device data'));await time.evaluate(e=>e.hidden=false);}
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
