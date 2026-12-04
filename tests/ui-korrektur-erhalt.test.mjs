import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {styledFixture,surfaces,root} from './paket-s-teil3-schritt1-hilfen.mjs';
import {correctionSnapshot,assertCorrectionRetention} from './ui-korrektur-erhalt-hilfen.mjs';

test('UI current 0.165 to 0.165.1: retained rendered facts, actions and logical fields with only ID-scoped approved projections',async t=>{
 const source=execFileSync('git',['show','0aa8c05:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024});
 const current=await readFile(root+'index.html','utf8'),names=[...new Set([...source.matchAll(/^(?:async )?function ([\w$]+)\(/gm),...current.matchAll(/^(?:async )?function ([\w$]+)\(/gm)].map(x=>x[1]))];
 const constants=['EVIDENCE_MAX','KEY','CONF','WANT','ADAPT_BUILDS','DUE_MAX','GAPS','STANDARDS','GAP_WEAK','GAP_BUILDS','PROFILE_EMOJIS','PSTAND','SL','KNOWLEDGE_LIMITS','SCHOOL_STANDARD_CATALOG'];
 const instrument=s=>s.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__uiFunctionBytes={${names.map(n=>JSON.stringify(n)+':typeof '+n+"==='function'?"+n+'.toString():null').join(',')}};window.__uiConstants={${constants.map(n=>JSON.stringify(n)+':typeof '+n+"==='undefined'?null:"+n).join(',')}};})();</script>`);
 const before=await styledFixture(t,{source:instrument(source)}),after=await styledFixture(t,{source:instrument(current)}),a=[],b=[];
 assert.deepEqual(await after.page.evaluate(()=>window.__uiConstants),await before.page.evaluate(()=>window.__uiConstants),'critical existing assessment, retry, growth, difficulty and mapping constants');
 const changedModules=execFileSync('git',['diff','0aa8c05','--name-only','--','src/module/'],{cwd:root,encoding:'utf8'}).trim().split('\n').filter(Boolean);assert.deepEqual(changedModules,['src/module/inhaltsfeedback.mjs','src/module/tagesinhalte.mjs'],'all data/reward/consent modules stay byte-identical; only the two enumerated presentation wrappers differ');
 assert.equal(execFileSync('git',['diff','1cd366d','--name-only','--','styleguide/','docs/styleguide/'],{cwd:root,encoding:'utf8'}).trim(),'','protected canonical sources stay unchanged');
 const oldFunctions=await before.page.evaluate(()=>window.__uiFunctionBytes),newFunctions=await after.page.evaluate(()=>window.__uiFunctionBytes);
 // Exact current-baseline guard for every ordinary declaration. The exception
 // list names only the approved UI renderers/binders, never a domain wildcard.
 const uiFunctions=new Set(['profileAdminHTML','bindStoryCap','basisHTML','parentHomeHTML','legendHTML','parentQuestJourney','parentPracticeStatus','parentSubjectHTML','sheetsPageHTML','grantsHTML','settingsViewHTML','parentHelpBody','appendChildComingUp','schoolSourceHTML','schoolDocumentHTML','schoolHTML','bqPresent','focusModeQuestion','setFocusMode','toggleFocus','canonicalCheck','parentProfileHTML','practiceRow','practiceBadge','practiceGroup','practiceSubjects','practiceGoalKeys','practiceEvaluation','practiceGoalActions','practiceGoalDetails','practiceGoalHTML','practiceClosedGoalsHTML','practiceSettingsHTML','bindPracticeSettings','personalSettingsSummary','renderSheets','childComingUpHTML','schoolMarkedSource','schoolStandardEffectHTML','schoolTaskEffectHTML','schoolListHTML','schoolDetailHTML','schoolDocumentFormHTML','schoolDocumentPreviewHTML','schoolEvaluationHTML','bindSchoolEvaluation']);
 const changed=names.filter(n=>oldFunctions[n]!==newFunctions[n]);assert.deepEqual(changed.filter(n=>!uiFunctions.has(n)),[],'all non-presentation declarations retain exact current-baseline function bytes');
 const sink=s=>s.slice(s.indexOf("if(mode==='manual'){"));assert.equal(sink(newFunctions.setFocusMode),sink(oldFunctions.setFocusMode),'exact existing mode mutation sink');
 t.diagnostic('Exact function bytes protected: '+names.filter(n=>oldFunctions[n]!==null&&!uiFunctions.has(n)).length+'; enumerated UI changes: '+changed.join(', '));
 await surfaces(before,async(n,name,p)=>a.push({n,name,...await correctionSnapshot(p,{baseline:true})}));
 let negativeFacts=false,negativeAction=false,negativeField=false;
 await surfaces(after,async(n,name,p)=>{const actual={n,name,...await correctionSnapshot(p)};b.push(actual);
  if(name==='profile-school'){
   const reader=()=>correctionSnapshot(p),original=await reader();
   const field=p.locator('#ppFirst'),value=await field.inputValue();await field.evaluate(e=>e.hidden=true);
   const missing=await reader();assert.throws(()=>assertCorrectionRetention(original,missing,'hidden actual profile field'));assert.equal(await field.inputValue(),value,'negative probe leaves model value intact');await field.evaluate(e=>e.hidden=false);negativeField=true;
  }
  if(name==='overview'){
   const original=await correctionSnapshot(p),fact=p.locator('.psubject .pname').first();await fact.evaluate(e=>e.hidden=true);const hidden=await correctionSnapshot(p);assert.throws(()=>assertCorrectionRetention(original,hidden,'hidden actual subject fact'));await fact.evaluate(e=>e.hidden=false);negativeFacts=true;
   const action=p.locator('#pHelp');await action.evaluate(e=>e.hidden=true);const removed=await correctionSnapshot(p);assert.throws(()=>assertCorrectionRetention(original,removed,'hidden existing help action'));await action.evaluate(e=>e.hidden=false);negativeAction=true;
  }
 });
 if(process.env.BQ_UI_RETENTION)await writeFile(process.env.BQ_UI_RETENTION,JSON.stringify({a,b},null,2));
 assert.equal(a.length,b.length);for(let i=0;i<a.length;i++){assert.equal(a[i].name,b[i].name);assertCorrectionRetention(a[i],b[i],a[i].name);}
 assert.ok(negativeFacts&&negativeAction&&negativeField,'all meaningful rendered loss counterexamples are detected without changing data functions');assert.deepEqual(before.errors,[]);assert.deepEqual(after.errors,[]);
});
