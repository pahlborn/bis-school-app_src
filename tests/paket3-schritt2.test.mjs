import {comingUpRequest} from './bq-417-coming-up.mjs';
import {entwurfVerwerfen,entscheideEntwurf,evaluationsListeNachBestaetigung} from './app-hilfen.mjs';
import {part2Guide} from './eltern-styleguide-teil2-hilfen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {modern,expand,register} from './paket3-schritt2-hilfen.mjs';
import {elternSeite,frageBeantworten,elternMenueAktion} from './app-hilfen.mjs';
import {START_PACKAGE} from './startpaket-fixture.mjs';
import {anmEinladungslink} from '../src/module/anmeldung.mjs';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const events=page=>page.evaluate(()=>Object.keys(localStorage).filter(k=>/^bq2_p_[^_]+__events$/.test(k)).flatMap(k=>JSON.parse(localStorage.getItem(k)||'[]')));
async function practice(page){await elternMenueAktion(page,'#pPractice');await page.waitForSelector('#pAllUnlocks');}
async function evaluations(page){await page.evaluate(()=>location.hash='#eltern/evaluations');await page.waitForSelector('[data-eval-action="open"]');await page.locator('[data-eval-action="open"]').click();}
async function confirmClick(page,selector,accept){const target=page.locator(selector).first(),proxy=await target.getAttribute('id');if(await target.getAttribute('hidden')!==null&&proxy)await page.locator('[data-native-check="'+proxy+'"]').click();else await target.evaluate(b=>b.click());await page.locator('[data-focus-question]').waitFor();const text=await page.locator('[data-focus-question]').innerText();await page.locator(accept?'[data-focus-confirm]':'[data-focus-cancel]').click();await page.locator('[data-focus-question]').waitFor({state:'detached'});return text;}

test('A: real route, data counts, separate focus picker, both confirmations and sheet relocation at 320px',async t=>{
 const f=await modern(t),{page}=f;await page.setViewportSize({width:320,height:740});await practice(page);
 assert.equal(await page.locator('[data-psec="school"],[data-psec="sheets"]').count(),0);
 const ids=await page.evaluate(()=>window.__step2.practiceData().filter(s=>!['learner','events'].includes(s.key)).flatMap(s=>s.items.filter(i=>i.kind==='quest').map(i=>i.id)));
 await expand(page,'#pAllUnlocks');const visible=await page.locator('#pAllUnlocks [data-practice-quest]').evaluateAll(xs=>xs.map(x=>x.dataset.practiceQuest));assert.deepEqual(visible,ids);
 assert.ok(await page.locator('#pAllUnlocks .bq-switch-group > button[data-quest-bulk]').count()>0);
 assert.match(await confirmClick(page,'[data-fmode="manual"]',false),/Sind Sie sich sicher|Are you sure/);assert.equal(await page.locator('[data-fmode="auto"]').first().getAttribute('aria-pressed'),'true');
 await confirmClick(page,'[data-fmode="manual"]',true);assert.equal(await page.locator('[data-fmode="manual"]').getAttribute('aria-pressed'),'true');
 await confirmClick(page,'[data-fmode="auto"]',false);assert.equal(await page.locator('[data-fmode="manual"]').getAttribute('aria-pressed'),'true');
 await confirmClick(page,'[data-fmode="auto"]',true);assert.equal(await page.locator('[data-fmode="auto"]').getAttribute('aria-pressed'),'true');
 await expand(page,'#pManualFocus');assert.equal(await page.locator('#pManualFocus [data-focus-quest="times"]').count(),0,'locked quests absent from manual focus');
 assert.equal(await page.locator('#pPracticeSheets').count(),1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(f.errors,[]);
});

test('D: actual encrypted two-device request, Asked, parent resolution and child cannot play or unlock',async t=>{
 const f=await modern(t),{page,K}=f;await K.page.evaluate(()=>window.__step2.openSubject('maths'));await K.page.locator('[data-school-topic="times"]').click();assert.match(await K.page.locator('dialog[open]').innerText(),/Thanks for telling us/);await K.page.locator('dialog[open] button').click();assert.match(await K.page.locator('[data-locked-quest="times"]').innerText(),/✓ Asked/);assert.equal(await K.page.evaluate(()=>window.__step2.isLocked('times')),true);
 await K.page.evaluate(()=>window.__step2.kontoAbgleich());await page.evaluate(()=>window.__step2.kontoAbgleich());await page.waitForSelector('[data-child-request-notice]');await page.locator('[data-request-view]').click();await expand(page,'.ppreview');
 await (await comingUpRequest(page)).click();await page.evaluate(()=>window.__step2.kontoAbgleich());await K.page.evaluate(()=>window.__step2.kontoAbgleich());assert.equal(await K.page.evaluate(()=>window.__step2.isLocked('times')),false);
 assert.equal((await events(page)).filter(e=>e.type==='topic_resolved'&&e.payload.quest==='times').length,1,'enable resolves once');assert.equal(await page.locator('[data-child-request-notice]').count(),0);
 await practice(page);await expand(page,'#pAllUnlocks');await page.locator('[data-quest-available="times"]').evaluate(c=>{if(c.getAttribute('aria-checked')==='true')c.click();});await page.evaluate(()=>window.__step2.kontoAbgleich());await K.page.evaluate(()=>window.__step2.kontoAbgleich());await K.page.evaluate(()=>window.__step2.openSubject('maths'));await K.page.locator('[data-school-topic="times"]').click();await K.page.locator('dialog[open] button').click();await K.page.evaluate(()=>window.__step2.kontoAbgleich());await page.evaluate(()=>window.__step2.kontoAbgleich());await expand(page,'#pAllUnlocks');await page.locator('#pAllUnlocks [data-request-resolve="times"]:not([data-request-enable])').evaluate(b=>b.click());assert.equal(await page.evaluate(()=>window.__step2.isLocked('times')),true);await page.reload();await page.waitForSelector('#pMenu');assert.equal(await page.locator('[data-child-request-notice]').count(),0);assert.deepEqual(f.errors,[]);assert.deepEqual(K.errors,[]);
});

// 053 · read the preview before the click. No new setting may accompany confirmation.
const previewFixture=t=>modern(t,{decorate:h=>h.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__bPreview=()=>schoolEvaluationPayload(schoolEvaluationDraft);})();</script>`)});
async function beforeConfirmation(page) {
 const expected=await page.evaluate(()=>window.__bPreview());
 const state=()=>page.evaluate(()=>[__step2.schoolEvaluationTarget().id,__step2.read('focusMode','auto'),__step2.manualSelection()]);
 const previous=await state();
 assert.equal(expected.child,previous[0]);
 assert.ok(expected.evaluation && expected.revision);
 const relevant=async()=>(await events(page)).filter(e=>e.type==='school_evaluation'||(e.type==='setting_set'&&['focusMode','focusManual'].includes(e.payload.setting)));
 const original=await relevant();
 return async()=>{
   const now=await relevant();
   assert.deepEqual(now.filter(e=>original.some(x=>x.id===e.id)),original);
   const added=now.filter(e=>!original.some(x=>x.id===e.id));
   assert.equal(added.length,1);
   assert.equal(added[0].type,'school_evaluation');
   assert.deepEqual(added[0].payload,expected);
   assert.deepEqual(await state(),previous);
   return added[0];
 };
}

test('C: full app siblings sanitize locally, fresh exact consent, no raw fallback, cancel and manual preview/confirm',async t=>{
 const modern=previewFixture; // Local to the sibling case. Keep the existing setup line intact.
 const f=await modern(t),{page}=f;await elternSeite(page,'family');await page.locator('#kKindAnlegen').click();await page.locator('#kKindName').fill('Synthetic Sibling');await page.locator('#kKindLogin').fill('synthetic-sibling');await page.locator('#kKindGo').click();await page.locator('#kQr svg').waitFor();const code=(await page.locator('#kCode').textContent()).trim();const sibling=await f.newDevice();await sibling.page.goto(anmEinladungslink(f.baseUrl,{zugang:'synthetic-local-p3-fix-access',anmeldename:'synthetic-sibling',code,fingerabdruck:f.parentFingerprint}));await register(sibling.page);await sibling.page.waitForSelector('#home:not([hidden])');await page.waitForFunction(()=>/signed in|ist angemeldet/.test(document.querySelector('#kQrStatus')?.textContent||''));await page.locator('#kQrFertig').click();
 await sibling.page.evaluate(()=>{const id=window.__step2.selectedId();});
 // Actual profile events, not a sanitizer-only array: both sibling names reach the parent's real sync cache.
 for(const [child,last] of [[f.K.page,'Onefamily'],[sibling.page,'Twofamily']]){await child.locator('#profileBtn').click();await child.locator('#pfLast').fill(last);await child.locator('#pfSave').click();await child.evaluate(()=>window.__step2.kontoAbgleich());}
 await page.evaluate(()=>window.__step2.kontoAbgleich());assert.equal((await page.evaluate(()=>window.__step2.profiles())).length,2);
 await page.evaluate(()=>{window.bigQuestNativeImport={evaluationProtocol:'consent.v1',label:{en:'From Toddle',de:'Aus Toddle'}};window.__messages=[];window.webkit={messageHandlers:{bigQuestEvaluation:{async postMessage(m){window.__messages.push(m);if(m.action==='prepare'){if(!window.bigQuestEvaluationForm.authorized(m.context,m.evaluation,m.source))throw Error('not authorized');return{ticket:'synthetic-once'};}if(m.action==='send')return{title:'Synthetic evaluation',date:'2026-11-18',goal:'Explain',instructions:'Show the steps',feedback:'Keep trying',criteria:[{criterion:'Multiply',rating:'C',standard:'M-N4',evidence:'Synthetic source'}]};}}}};});
 await evaluations(page);await page.locator('[name="source"]').fill('Synthetic Child Onefamily and Synthetic Sibling Twofamily. Mr. Example Teacher: Example');const before=await events(page);await page.locator('[data-eval-action="review"]').click();await page.waitForSelector('[data-eval-consent]');const sanitized=await page.locator('[name="source"]').inputValue();assert.doesNotMatch(sanitized,/Onefamily|Twofamily|Synthetic|Sibling|Child|Example/);assert.deepEqual(await page.evaluate(()=>window.__messages),[]);assert.deepEqual(await events(page),before);
 await page.locator('[data-source-review]').fill(sanitized+'\nChecked locally.');await page.locator('[data-eval-action="ai"]').click();await page.waitForFunction(()=>window.__messages.some(m=>m.action==='send'));const sent=await page.evaluate(()=>window.__messages);assert.deepEqual(sent.map(m=>m.action),['prepare','send']);assert.equal(sent[0].source,sanitized+'\nChecked locally.');await page.waitForFunction(()=>document.querySelector('[name="title"]')?.value==='Synthetic evaluation');assert.equal(await page.locator('[name="title"]').isVisible(),true);assert.equal(await page.locator('[data-doc-standard]').inputValue(),'M-N4');assert.equal(await page.locator('[data-eval-action="ai"]').count(),0);assert.deepEqual(await events(page),before,'AI does not save before confirmation');await page.locator('[data-eval-action="cancel"]').click();
 // Missing sibling cache fails closed even after the overview became available; manual input remains usable.
 await page.evaluate(()=>{window.__messages=[];const key='bq_abgleich';window.__savedProfileStates=localStorage.getItem(key);const states=JSON.parse(window.__savedProfileStates),sibling=window.__step2.profiles()[1].id;delete states['kind:privat:'+sibling];localStorage.setItem(key,JSON.stringify(states));});
 await page.locator('[data-eval-action="open"]').click();await page.locator('[name="source"]').fill('Synthetic Sibling Twofamily');await page.locator('[data-eval-action="review"]').click();await page.waitForFunction(()=>/profiles are still loading|Kinderprofile werden noch geladen/.test(document.querySelector('#pSchoolEvaluation [role="alert"]')?.textContent||''));assert.deepEqual(await page.evaluate(()=>window.__messages),[]);assert.equal(await page.locator('[data-eval-action="ai"]').count(),0);assert.equal(await page.locator('[name="title"]').isVisible(),true);
 await page.evaluate(()=>localStorage.setItem('bq_abgleich',window.__savedProfileStates));await page.locator('[data-eval-action="review"]').click();await page.waitForSelector('[data-eval-consent]');await page.locator('[data-eval-action="source-back"]').click();assert.equal(await page.evaluate(()=>window.__step2.consent()),false);assert.equal((await page.evaluate(()=>window.__messages)).filter(m=>m.action==='prepare'||m.action==='send').length,0);await page.locator('[data-eval-action="review"]').click();await page.waitForSelector('[data-eval-consent]');
 const openHelp=()=>page.locator('#pHelp').click(),reviewText=await page.locator('[data-source-review]').innerText();
 await entscheideEntwurf(page,openHelp,false);
 assert.equal(await page.locator('[data-source-review]').innerText(),reviewText);
 assert.equal((await page.evaluate(()=>window.__messages)).filter(m=>m.action==='prepare'||m.action==='send').length,0);
 await entwurfVerwerfen(page,openHelp);
 await page.locator('#pHelpBack').waitFor();
 assert.equal(await page.evaluate(()=>window.__step2.consent()),false);assert.equal((await page.evaluate(()=>window.__messages)).filter(m=>m.action==='prepare'||m.action==='send').length,0);await page.evaluate(()=>location.hash='#eltern/evaluations');await page.waitForSelector('[data-eval-action="open"]');
 // An old native shell cannot be coerced into legacy {source}; local manual entry remains.
 await page.evaluate(()=>{delete window.bigQuestNativeImport.evaluationProtocol;window.__messages=[];});await page.locator('[data-eval-action="open"]').click();assert.equal(await page.locator('[data-eval-action="review"]').count(),0);assert.match(await page.locator('[data-eval-shell-update]').innerText(),/Update|Aktualisieren/);await page.locator('[name="title"]').fill('Synthetic local entry');await page.locator('[name="day"]').fill('2026-11-18');await page.locator('[name="doc-area"]').selectOption('maths');await page.locator('[data-doc-criterion]').fill('Synthetic addition');await page.locator('[data-doc-rating]').selectOption('C');await page.locator('#pSchoolEvaluation button[type="submit"]').click();assert.equal(await page.locator('[data-eval-effects]').count(),1);assert.deepEqual(await events(page),before);
 const verify=await beforeConfirmation(page);
 await page.locator('#pSchoolEvaluation button[type="submit"]').click();await page.locator('[data-eval-result] > h2').waitFor();
 await verify();
 assert.equal(await page.locator('[data-eval-result] [data-eval-sync]').count(),0);
 assert.equal(await page.locator('[data-eval-result] > h2').innerText(),await page.locator('.bq-parent-flag[data-plang="en"]').count()?'✅ Evaluation übernommen':'✅ Evaluation brought in');
 assert.equal(await page.locator('[data-eval-result] .bq-notice--success').count(),0);
 assert.equal(await page.locator('[data-eval-result] [data-eval-effects]').isVisible(),true);
 assert.equal((await events(page)).filter(e=>e.type==='school_evaluation'&&e.payload.title==='Synthetic local entry').length,1);assert.equal((await events(page)).filter(e=>e.type==='school_evaluation').length,before.filter(e=>e.type==='school_evaluation').length+1);assert.deepEqual(await page.evaluate(()=>window.__messages.filter(m=>m.action!=='cancel')),[]);
 // Cached-count contract: persist DE through the actual L6 flag roundtrip.
 // Default DE with no stored preference is not a user language selection.
 // A fresh unknown preference has separate neutral-loading/all-writes coverage in Schritt3 G5.
 await elternMenueAktion(page,'.phdr [data-plang="en"]');await elternMenueAktion(page,'.phdr [data-plang="de"]');await page.evaluate(()=>window.__step2.kontoAbgleich());assert.equal(await page.evaluate(()=>window.__step2.read('parentLang',null)),'de');
 let releaseReload;const reloadHeld=new Promise(r=>releaseReload=r);await page.route(f.storage.basis+'/**',async route=>{if(await page.locator('#parentLoadProgress').count())await reloadHeld;await route.continue().catch(()=>{});});await page.reload();await page.waitForFunction(()=>__step2.loading()?.state?.total===2);assert.doesNotMatch(await page.locator('#parentLoadProgress').innerText(),/\d/);assert.equal(await page.locator('#parentClose').count(),0,'two ready cached profiles do not bypass the actual sync');releaseReload();await page.waitForSelector('#pMenu');assert.deepEqual(f.errors,[]);
});

test('E: actual parent login waits for sync, local readiness kept private, 15s deadline, BQ-3001 recovery and stale logout',async t=>{
 const f=await modern(t),{page}=f;await elternMenueAktion(page,'.phdr [data-plang="en"]');await page.evaluate(()=>window.__step2.kontoAbgleich());assert.equal(await page.evaluate(()=>window.__step2.read('parentLang',null)),'en');await elternMenueAktion(page,'#parentClose');await page.goto(f.baseUrl);if(await page.locator('#roleAdult').count())await page.locator('#roleAdult').click();await page.locator('#loginUser').fill('synthetic-parent');await page.locator('#loginPw').fill(f.parentPassword);
 let release;const held=new Promise(r=>release=r);let holding=true;await page.route(f.storage.basis+'/**',async route=>{if(holding&&await page.locator('#parentLoadProgress').count())await held;await route.continue().catch(()=>{});});await page.locator('#loginGo').click();await page.waitForSelector('#parentLoadProgress');assert.match(await page.locator('#loginBody').innerText(),/Wir prüfen den Lernstand|Checking your children/);assert.equal(await page.locator('#parentClose').count(),0,'overview waits during actual transport');await page.waitForFunction(()=>__step2.loading()?.state?.total===1);assert.doesNotMatch(await page.locator('#parentLoadProgress').innerText(),/\d/);
 await page.waitForSelector('[data-parent-load-notice]',{timeout:20000});assert.equal(await page.locator('[data-parent-load-notice]').getAttribute('data-sync-error'),'BQ-3001');assert.deepEqual((await page.locator('[data-parent-load-notice]').innerText()).match(/BQ-\d{4}/g),['BQ-3001']);assert.match(await page.locator('[data-parent-load-notice]').locator('[role=status]').innerText(),/^BQ-3001 · \S/);holding=false;release();await page.locator('[data-parent-load-retry]').click();await page.waitForSelector('[data-parent-load-notice]',{state:'detached'});assert.equal(await page.locator('#parentClose').count(),1);
 await page.unroute(f.storage.basis+'/**');await page.route(f.storage.basis+'/**',r=>r.abort());await elternMenueAktion(page,'#parentClose');await page.goto(f.baseUrl);if(await page.locator('#roleAdult').count())await page.locator('#roleAdult').click();await page.locator('#loginUser').fill('synthetic-parent');await page.locator('#loginPw').fill(f.parentPassword);await page.locator('#loginGo').click();
 // The login itself needs the storage. Re-enable it, then fail only the actual post-login sync.
 assert.ok(await page.locator('#loginMsg').isVisible());await page.unroute(f.storage.basis+'/**');await page.locator('#loginGo').click();await page.waitForSelector('#pMenu');
 await page.route(f.storage.basis+'/**',r=>r.abort());await page.evaluate(()=>window.__step2.kontoElternStart({id:window.__step2.kontoIch().kennung,user:'synthetic-parent'},()=>window.__step2.openAbout('sheets')));await page.waitForSelector('[data-parent-load-notice]');assert.equal(await page.locator('[data-parent-load-notice]').getAttribute('data-sync-error'),'BQ-3001');assert.deepEqual((await page.locator('[data-parent-load-notice]').innerText()).match(/BQ-\d{4}/g),['BQ-3001']);assert.match(await page.locator('[data-parent-load-notice]').locator('[role=status]').innerText(),/^BQ-3001 · \S/);await page.locator('[data-parent-load-help]').click();await page.waitForSelector('[data-issue="BQ-3001"][open]');assert.match(await page.locator('[data-issue="BQ-3001"]').innerText(),/Last synced|Zuletzt synchronisiert/);await page.unroute(f.storage.basis+'/**');await page.locator('[data-parent-load-retry]').click();await page.waitForSelector('[data-parent-load-notice]',{state:'detached'});
 await page.route(f.storage.basis+'/**',async route=>{await pause(300);await route.continue().catch(()=>{});});await page.evaluate(()=>{window.__step2.kontoElternStart({id:window.__step2.kontoIch().kennung,user:'synthetic-parent'},()=>window.__step2.openAbout('sheets'));window.__step2.parentAbmelden();});await pause(700);assert.equal(await page.locator('#parentClose').count(),0,'late completion cannot reopen a logged-out parent');assert.deepEqual(f.errors,[]);
});

test('B: evaluation page uses app subject order including Reading, true quotations, C/RS filtering and retained withdrawal history',async t=>{
 const f=await modern(t),{page}=f;await evaluations(page);
 for(const row of [{title:'Synthetic reading source',area:'reading',standard:'E-W2',rating:'C'},{title:'Synthetic math source',area:'maths',standard:'M-N1',rating:'M'}]){
  if(await page.locator('[data-eval-action="open"]').count())await page.locator('[data-eval-action="open"]').click();await page.locator('[name="title"]').fill(row.title);await page.locator('[name="day"]').fill('2026-11-18');await page.locator('[name="doc-area"]').selectOption(row.area);await page.locator('[name="doc-goal"]').fill('Synthetic quoted goal.');await page.locator('[name="doc-instructions"]').fill('Synthetic quoted instructions.');await page.locator('[name="doc-feedback"]').fill('Synthetic quoted feedback.');await page.locator('[data-doc-criterion]').fill('Synthetic quoted criterion.');await page.locator('[data-doc-standard]').selectOption(row.standard);await page.locator('[data-doc-rating]').selectOption(row.rating);await page.locator('#pSchoolEvaluation button[type="submit"]').click();assert.match(await page.locator('[data-eval-effects]').textContent(),/Effect in Big Quest|Wirkt in Big Quest/);await page.locator('#pSchoolEvaluation button[type="submit"]').click();await evaluationsListeNachBestaetigung(page);
 }
 await page.locator('[data-psf="period"]').selectOption('all');
 const saved=(await events(page)).filter(e=>e.type==='school_evaluation');
 const target=await page.evaluate(()=>__step2.schoolEvaluationTarget().id);
 const reading=saved.filter(e=>e.payload.child===target && e.payload.title==='Synthetic reading source');
 assert.equal(reading.length,1);
 assert.deepEqual(await page.locator('[data-psf="area"] option').evaluateAll(xs=>xs.map(x=>x.value)),['','maths','reading']);await page.locator('[data-native-check=pSchoolWeak]').click();assert.equal(await page.locator('[data-psf="weak"]').isChecked(),true);assert.equal(await page.locator('.psrow').count(),1);assert.match(await page.locator('.psrow').innerText(),/Synthetic reading source/);assert.match(await page.locator('.psrow .pseval-effect').innerText(),/Effect in Big Quest|Wirkt in Big Quest/);await page.locator('[data-psdet]').click();const detail=page.locator('.psdet:not([hidden])');assert.deepEqual(await detail.locator('h3.bq-mini-title q').allTextContents(),['Learning goals','Instructions','Teacher feedback','Assessment Criteria','Strengths','Areas of Development']);const text=await detail.innerText();assert.ok(text.indexOf('Synthetic quoted goal.')<text.indexOf('Synthetic quoted instructions.'));assert.ok(text.indexOf('Synthetic quoted instructions.')<text.indexOf('Synthetic quoted feedback.'));
 await detail.locator('[data-pseval-op="withdraw"]').click();assert.match(await page.locator('#pSchoolEvaluation button[type="submit"]').textContent(),/^(Confirm withdrawal|Evaluation zurücknehmen)$/);const count=(await events(page)).filter(e=>e.type==='school_evaluation').length;await page.locator('[data-eval-action="cancel"]').click();assert.equal((await events(page)).filter(e=>e.type==='school_evaluation').length,count);await detail.locator('[data-pseval-op="withdraw"]').click();await page.locator('#pSchoolEvaluation button[type="submit"]').click();assert.equal((await events(page)).filter(e=>e.type==='school_evaluation').length,count+1);const revisions=(await events(page)).filter(e=>e.type==='school_evaluation').map(e=>e.payload);
 const withdrawn=revisions.at(-1),source=revisions.find(r=>r.revision===withdrawn.base);
 assert.deepEqual(revisions.slice(0,-1),saved.map(e=>e.payload));
 assert.deepEqual(source,reading[0].payload);
 assert.ok(!saved.some(e=>e.payload.revision===withdrawn.revision));
 assert.deepEqual(withdrawn,{...source,base:source.revision,revision:withdrawn.revision,withdrawn:true});
 assert.equal(await page.locator('[data-eval-result] .bq-notice--success [data-eval-sync]').getAttribute('data-eval-sync'),withdrawn.revision);
 assert.ok(source);assert.equal(withdrawn.withdrawn,true);assert.equal(withdrawn.evaluation,source.evaluation);
 assert.deepEqual(withdrawn.assessment,source.assessment);
 const withdrawnRow=page.locator('.psrow').filter({hasText:'Synthetic reading source'});
 assert.equal(await withdrawnRow.locator('[data-eval-history-active]').getAttribute('data-eval-history-active'),withdrawn.revision);
 assert.equal(await withdrawnRow.locator('[data-pseval-op]').count(),0);
 assert.match(await withdrawnRow.locator('.pseval-effect').innerText(),/withdrawn|zurückgenommen/i);
 assert.match(await withdrawnRow.locator('.bq-card-head p').innerText(),/withdrawn|zurückgenommen/i);
 assert.equal(await withdrawnRow.locator('[data-eval-history]').count(),0);assert.deepEqual(f.errors,[]);
});

test('C: locked/manual effects wait for confirmed evaluation before separate parent actions',async t=>{
 const f=await previewFixture(t),{page}=f;await practice(page);await confirmClick(page,'[data-fmode="manual"]',true);await page.locator('[data-quest-available="numbers"]').evaluate(c=>{if(c.getAttribute('aria-checked')==='true')c.click();});await evaluations(page);
 await page.locator('[name="title"]').fill('Synthetic locked effect');await page.locator('[name="day"]').fill('2026-11-18');await page.locator('[name="doc-area"]').selectOption('maths');await page.locator('[data-doc-criterion]').fill('Synthetic place value');await page.locator('[data-doc-standard]').selectOption('M-N1');await page.locator('[data-doc-rating]').selectOption('C');const before=await events(page);await page.locator('#pSchoolEvaluation button[type="submit"]').click();assert.match(await page.locator('[data-eval-effects]').innerText(),/locked|gesperrt/);assert.match(await page.locator('[data-eval-effects]').innerText(),/Manual|Manuell/);assert.equal(await page.locator('[data-eval-unlock],[data-eval-action="automatic"]').count(),0,'preview cannot save unlock/focus settings');assert.deepEqual(await events(page),before);
 const guide=await part2Guide(t,page.context().browser()),reference=guide.locator('[data-bq-page="9"] [data-l2-step-key="9-7"] .bq-eval-mapping-row');assert.equal(await reference.count(),1);const mapping=page.locator('.bq-preview-mapping-row');assert.equal(await mapping.count(),1);assert.match(await mapping.innerText(),/Synthetic place value[\s\S]*Consolidating \(C\)[\s\S]*Place value|Synthetic place value[\s\S]*Consolidating \(C\)[\s\S]*Stellenwert/);const recipe=async()=>{const props=['display','flexWrap','alignItems','gap','paddingTop','paddingBottom','fontSize','borderTopWidth'],paint=loc=>loc.evaluate((e,props)=>Object.fromEntries(props.map(k=>[k,getComputedStyle(e)[k]])),props);assert.deepEqual(await paint(mapping),await paint(reference),'actual unchanged Guide9 flex/wrap recipe, retaining natural host widths');assert.equal(await mapping.evaluate(e=>e.classList.contains('bq-eval-mapping-row')&&!e.classList.contains('bq-detail-table')),true);assert.deepEqual(await mapping.locator(':scope > *').evaluateAll(xs=>xs.map(e=>e.tagName)),['DIV','DIV','SPAN']);const facts=await mapping.locator(':scope > *').allTextContents();assert.equal(facts[0],'Synthetic place value','complete original criterion');assert.equal(facts[1],'Consolidating (C)','complete original rating');assert.match(facts[2],/^(Place value|Stellenwert)[\s\S]*→ Learning goal$/,'original mapped area and actual goal indication');};for(const width of[390,1280]){await page.setViewportSize({width,height:900});await guide.setViewportSize({width,height:900});await recipe();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}const obsolete=await page.addStyleTag({content:'.bq-preview-mapping-row{display:grid!important;grid-template-columns:repeat(3,1fr)!important}'});await assert.rejects(recipe(),assert.AssertionError,'old3-column paint fails the actual Guide9 comparison');await obsolete.evaluate(e=>e.remove());await recipe();
 const verify=await beforeConfirmation(page);
 await page.locator('#pSchoolEvaluation button[type="submit"]').click();await page.waitForSelector('[data-eval-unlock="numbers"]');
 const confirmed=await verify();
 assert.equal(await page.locator('[data-eval-result] > h2').textContent(),await page.locator('.bq-parent-flag[data-plang="en"]').count()?'✅ Evaluation übernommen':'✅ Evaluation brought in','actual Guide confirmation heading in the current locale');assert.equal(await page.locator('[data-eval-result] .bq-notice--success,[data-eval-result] [data-eval-sync]').count(),0);
 assert.equal((await events(page)).filter(e=>e.type==='school_evaluation').length,before.filter(e=>e.type==='school_evaluation').length+1);
 assert.equal((await events(page)).filter(e=>e.type==='setting_set'&&e.payload.setting==='focusMode').at(-1).payload.value,'manual');assert.ok(await page.locator('[data-eval-result] .bq-inset--area [data-eval-unlock="numbers"]').isVisible());assert.equal(await page.evaluate(()=>window.__step2.isLocked('numbers')),true);await page.locator('[data-eval-unlock="numbers"]').click();assert.equal(await page.evaluate(()=>window.__step2.isLocked('numbers')),false);assert.equal((await events(page)).filter(e=>e.type==='school_evaluation').length,before.filter(e=>e.type==='school_evaluation').length+1);
 await confirmClick(page,'[data-eval-action="automatic"]',false);assert.equal((await events(page)).filter(e=>e.type==='setting_set'&&e.payload.setting==='focusMode').at(-1).payload.value,'manual');await confirmClick(page,'[data-eval-action="automatic"]',true);assert.equal((await events(page)).filter(e=>e.type==='setting_set'&&e.payload.setting==='focusMode').at(-1).payload.value,null);
 assert.deepEqual((await events(page)).filter(e=>e.type==='school_evaluation'),[...before.filter(e=>e.type==='school_evaluation'),confirmed]);
 assert.deepEqual(f.errors,[]);
});

test('E: actual post-login malformed child cache produces BQ-3001 and recovers without cross-session callbacks',async t=>{
 const f=await modern(t),{page}=f;await page.reload();await page.waitForSelector('#pMenu');
 const original=await page.evaluate(()=>localStorage.getItem('bq_abgleich'));assert.ok(original);
 await page.evaluate(async()=>{localStorage.setItem('bq_abgleich','{invalid synthetic child cache');await window.__step2.loading().refresh();});
 assert.equal(await page.evaluate(()=>window.__step2.loading().state.code),'BQ-3001');assert.equal(await page.evaluate(()=>window.__step2.notice().code),'BQ-3001');assert.equal(await page.locator('[data-parent-load-notice]').getAttribute('data-sync-error'),'BQ-3001');assert.deepEqual((await page.locator('[data-parent-load-notice]').innerText()).match(/BQ-\d{4}/g),['BQ-3001']);assert.match(await page.locator('[data-parent-load-notice]').locator('[role=status]').innerText(),/^BQ-3001 · \S/);
 await page.locator('[data-parent-load-help]').click();await page.waitForSelector('[data-issue="BQ-3001"][open]');assert.match(await page.locator('[data-issue="BQ-3001"]').innerText(),/Messages|storage|Speicher/);
 await page.evaluate(value=>localStorage.setItem('bq_abgleich',value),original);await page.locator('[data-parent-load-retry]').click();await page.waitForSelector('[data-parent-load-notice]',{state:'detached'});assert.equal(await page.evaluate(()=>window.__step2.loading().state.state),'ready');assert.deepEqual(f.errors,[]);
});


test('A: reselected Manual focus stays in app display order while stored insertion order and Automatic priority stay intact',async t=>{
 const f=await modern(t),{page}=f;await practice(page);
 const names=await page.evaluate(()=>Object.fromEntries(window.__step2.practiceData().flatMap(s=>s.items).map(i=>[i.id,i.name])));
 const visible=()=>page.locator('.pfmode .bq-focus-group').first().locator('.bq-focus-row > div:first-child > strong').allTextContents();
 assert.deepEqual(await page.evaluate(()=>window.__step2.focusTopics()),START_PACKAGE);
 await expand(page,'#pManualFocus');await expand(page,'#pManualFocus .ppractice-subject:has([data-focus-quest="graphs"])');
 await confirmClick(page,'[data-focus-quest="graphs"]',true);assert.equal(await page.locator('[data-fmode="manual"]').getAttribute('aria-pressed'),'true');
 await expand(page,'#pManualFocus');await expand(page,'#pManualFocus .ppractice-subject:has([data-focus-quest="graphs"])');await page.locator('[data-native-check="focusQuest-graphs"]').check();
 const insertion=START_PACKAGE.filter(k=>k!=='graphs').concat('graphs');
 assert.deepEqual(await page.evaluate(()=>window.__step2.manualSelection()),insertion,'stored list-event insertion order is retained');assert.deepEqual(await page.evaluate(()=>window.__step2.focusTopics()),insertion,'the mixer/cache receives exactly the same insertion order');
 assert.deepEqual(await visible(),START_PACKAGE.map(k=>names[k]),'only the visible Manual list follows app order');
 await page.reload();await page.waitForSelector('#pAllUnlocks');assert.deepEqual(await visible(),START_PACKAGE.map(k=>names[k]));assert.deepEqual(await page.evaluate(()=>window.__step2.focusTopics()),insertion);
 await confirmClick(page,'[data-fmode="auto"]',true);assert.deepEqual(await page.evaluate(()=>window.__step2.focusTopics()),START_PACKAGE);assert.deepEqual(await visible(),START_PACKAGE.map(k=>names[k]));
 // Actual child answer events make the RS topic later in App order outrank the C topic.
 await f.K.page.evaluate(()=>{const day=new Date().toISOString().slice(0,10);for(const [skill,right]of [['words',0],['numbers',3]])for(let i=0;i<6;i++)window.__step2.eventHook('answer',{day,skill,level:2,attempt:1,ok:i<right,qid:'synthetic-order-'+skill+'-'+i});});await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());await page.evaluate(()=>window.__step2.kontoAbgleich());
 assert.deepEqual(await page.evaluate(()=>window.__step2.focusTopics()),['words','numbers'],'Automatic retains RS before C rather than App order');assert.deepEqual(await visible(),[names.words,names.numbers],'presentation does not reorder the Automatic priority lane');assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});


test('D: complete child rounds show the slim result header and Back returns to the real origin without duplicate learning or rewards',async t=>{
 const f=await modern(t),page=f.K.page;
 await page.evaluate(()=>window.__step2.kontoAbgleich());await f.page.evaluate(()=>window.__step2.kontoAbgleich());await page.evaluate(()=>window.__step2.kontoAbgleich());await page.waitForFunction(()=>window.__step2.kontoKindIstBereit(window.__step2.activeChild()));
 const progress=()=>page.evaluate(()=>Object.fromEntries(['total','best_today','best_numbers','starLedger'].map(k=>[k,window.__step2.read(k,null)])));
 const learning=async()=> (await events(page)).filter(e=>['answer','round_done','round_reward','discovery_bonus'].includes(e.type)).sort((a,b)=>a.id.localeCompare(b.id));
 for(const origin of ['home','maths']){
  if(origin==='home')await page.locator('#todayBtn').click();else{await page.locator('#subjects .subject').filter({hasText:'Maths'}).click();await page.locator('[data-item="numbers"]').click();}
  await page.waitForSelector('#play:not([hidden])');assert.equal(await page.evaluate(()=>window.__step2.roundState().round.length),8);
  for(let i=0;i<8;i++){const s=await page.evaluate(()=>window.__step2.roundState());assert.equal(s.idx,i);await frageBeantworten(page,s.round[s.idx]);await page.locator('#nextBtn').click();}
  await page.waitForSelector('#results:not([hidden])');assert.equal(await page.locator('#resScore').innerText(),'8');assert.equal(await page.locator('#resCount').innerText(),'8');
  assert.deepEqual(await page.locator('#results .topbar .child-brand').allTextContents(),['Big Quest']);assert.equal(await page.locator('#results .motto:visible').count(),0);assert.equal(await page.locator('#resultsBack').isVisible(),true);assert.ok(await page.locator('#againBtn').isVisible());assert.ok(await page.locator('#homeBtn').isVisible());
  await page.evaluate(()=>window.__step2.kontoAbgleich());const before=await progress(),recorded=await learning();assert.ok(recorded.some(e=>e.type==='round_reward'&&e.payload.count===8),JSON.stringify({types:recorded.map(e=>e.type),before,keys:await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.endsWith('events')||k.endsWith('pendingEvents'))),activeChild:await page.evaluate(()=>window.__step2.activeChild())}));
  await page.locator('#resultsBack').click();await page.waitForSelector(origin==='home'?'#home:not([hidden])':'#subject:not([hidden])');if(origin==='maths'){assert.equal(await page.locator('#subjectChip').innerText(),'Maths');assert.ok(await page.locator('[data-item="numbers"]').isVisible());}
  assert.deepEqual(await progress(),before,'Back leaves actual points/bests/reward receipts intact');assert.deepEqual(await learning(),recorded,'Back neither writes answers nor commits rewards again');
 }
 assert.deepEqual(f.K.errors,[]);
});
