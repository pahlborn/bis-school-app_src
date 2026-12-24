import {selectRoundingFocus} from './glance-focus.mjs';
// Actual modern account directory, admission, encrypted storage reader and local sync.
import {retainedActualSync} from './lieferung6-e1-hilfen.mjs';
import {test} from 'node:test';import assert from 'node:assert/strict';
import {appServer,browserStarten,elternSeite,elternMenueAktion,elternKindWaehlen} from './app-hilfen.mjs';
import {githubNachbau} from './module/github-nachbau.mjs';import {githubSpeicher} from '../src/module/github.mjs';
import {startcodeAusstellen,ersteAnmeldung} from '../src/module/konto.mjs';import {anmEinladungslink} from '../src/module/anmeldung.mjs';import {keyFingerprint} from '../src/module/krypto.mjs';
const REPO='example/synthetic-p3-fix',TOKEN='synthetic-local-p3-fix-access';
async function register(page){await page.locator('#kontoNeuUse').click();await page.locator('#kontoNeuGo').click();}
async function expand(page,s){const d=page.locator(s);if(!await d.evaluate(d=>d.open))await d.locator(':scope > summary').click();}
async function modern(t){
 const storage=await githubNachbau({token:TOKEN,repos:[REPO]});t.after(()=>storage.schliessen());
 const access=githubSpeicher({repo:REPO,token:TOKEN,basis:storage.basis}).geraet('d_SyntheticFixTool');
 const code=await startcodeAusstellen({zugang:access,aussteller:null,anmeldename:'synthetic-admin',art:'admin',now:Date.now()});
 const admin=await ersteAnmeldung({zugang:access,code:code.code,passwort:'Synthetic-Admin-Fixture-1',now:Date.now()});
 const invite=await startcodeAusstellen({zugang:access,aussteller:admin,anmeldename:'synthetic-parent',art:'parent',now:Date.now()});
 const other=await startcodeAusstellen({zugang:access,aussteller:admin,anmeldename:'other-parent',art:'parent',now:Date.now()});
 const config=JSON.stringify({art:'github',repo:REPO,wurzel:'',basis:storage.basis});
 const server=await appServer({bauart:'test',anpassen:h=>h.replace('/*BQ_SPEICHER*/null',()=>config).replace(/\}\)\(\);\s*<\/script>/,()=>`window.__fixModern={eventHook,observe:records=>observeSyncRejections(localStorage,{bereiche:Object.fromEntries([...new Set(records.map(r=>r.bereich))].map(area=>[area,{ok:true,vollstaendig:true,verworfen:records.filter(r=>r.bereich===area)}])),verworfen:records},Date.now()),kontoAbgleich,kontoIch,migrRetry,renderSheets,selected:()=>viewedKid(),selectedId:()=>accByRef({user:viewedKid()})?.id,verb:()=>kontoVerb(kontoIch()),preview:()=>!!parentPreview};})();</script>`)});t.after(()=>server.close());
 const browser=await browserStarten();t.after(()=>browser.close());
 const device=async()=>{const ctx=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true,locale:'en-US'});await ctx.route('**/*',r=>[server.url,storage.basis].some(u=>r.request().url().startsWith(u))?r.continue():r.abort());const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));return{ctx,page,errors};};
 const P=await device(),K=await device();
 await P.page.goto(anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:'synthetic-parent',code:invite.code,fingerabdruck:invite.fingerabdruck}));await register(P.page);await P.page.locator('#recGo').click();await P.page.locator('#welcomeGo').click();await P.page.waitForSelector('#pMenu');
 await elternMenueAktion(P.page,await P.page.locator('#pFamily').count()?'#pFamily':'#pSettings');if(!await P.page.locator('[data-psec="family"]').count())t.diagnostic(JSON.stringify({category:'family-settings-setup',expectedRole:'parent',familyElements:await P.page.locator('[data-psec="family"]').count(),settingsBackElements:await P.page.locator('#pSetBack').count(),parentMenuElements:await P.page.locator('#pMenu').count(),documentReady:await P.page.evaluate(()=>document.readyState==='complete'),actualRoleMatches:await P.page.evaluate(()=>window.__fixModern.kontoIch()?.art==='parent'),pageErrorCount:P.errors.length}));
 await elternSeite(P.page,'family');await P.page.locator('#kKindAnlegen').click();await P.page.locator('#kKindName').fill('Synthetic Child');await P.page.waitForSelector('#kKindLogin');await P.page.goBack();await P.page.waitForSelector('#kKindAnlegen');await P.page.goForward();await P.page.waitForSelector('#kKindLogin');await P.page.locator('#kKindLogin').fill('synthetic-child');await P.page.locator('#kKindGo').click();await P.page.locator('#kQr svg').waitFor();
 const childCode=(await P.page.locator('#kCode').textContent()).trim();
 const pub=await P.page.evaluate(()=>new Promise((resolve,reject)=>{const d=indexedDB.open('bq2_konto',1);d.onerror=()=>reject(d.error);d.onsuccess=()=>{const r=d.result.transaction('schluessel').objectStore('schluessel').getAll();r.onsuccess=()=>{d.result.close();resolve(r.result[0].pub);};};}));
 await K.page.goto(anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:'synthetic-child',code:childCode,fingerabdruck:await keyFingerprint(pub)}));await register(K.page);await K.page.waitForSelector('#home:not([hidden])');
 await P.page.waitForFunction(()=>/signed in|ist angemeldet/.test(document.querySelector('#kQrStatus')?.textContent||''));await P.page.locator('#kQrFertig').click();
 await elternSeite(P.page,'home');return{...P,K,storage,access,newDevice:device,baseUrl:server.url,parentFingerprint:await keyFingerprint(pub),otherLink:anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:'other-parent',code:other.code,fingerabdruck:other.fingerabdruck})};
}
test('modern profile: semantic reading, two destinations, preview return and unauthorized direct route',async t=>{
 const{page,errors}=await modern(t);const selected=await page.evaluate(()=>window.__fixModern.selected());
 await page.locator('[data-psubj="maths"]').click();await expand(page,'[data-parent-quest="round"]');await expand(page,'[data-parent-quest="round"] [data-part=guide]');
 await page.locator('[data-parent-quest="round"] [data-part=guide] > summary').scrollIntoViewIfNeeded();const y=await page.evaluate(()=>scrollY);
 await page.locator('#pHelp').evaluate(b=>b.click());await expand(page,'#pQuickAnswers');await expand(page,'[data-faq="colors"]');
 const paragraph=page.locator('[data-faq="colors"] > .bq-inline-body > p');await paragraph.scrollIntoViewIfNeeded();
 await page.locator('.phdr [data-plang="en"]').evaluate(b=>b.click());assert.equal(await paragraph.isVisible(),true);assert.ok(await paragraph.evaluate(p=>{const r=p.getBoundingClientRect();return r.bottom>document.querySelector('.phdr').getBoundingClientRect().bottom&&r.top<innerHeight;}));assert.equal(await page.locator('[data-faq="colors"]').evaluate(d=>d.open),true);
 await paragraph.locator('a').first().count();await page.locator('[data-faq="colors"] [data-phelp-concept]').click();await page.waitForSelector('[data-parent-concept]');await page.goBack();await page.waitForSelector('#pQuickAnswers[open]');await page.goBack();await page.waitForSelector('[data-parent-quest="round"][open]');assert.ok(Math.abs(await page.evaluate(()=>scrollY)-y)<5);assert.equal(await page.evaluate(()=>window.__fixModern.selected()),selected);
 await page.locator('[data-ppreview="round"]').click();await page.goBack();await page.waitForSelector('[data-parent-quest="round"][open]');await page.goForward();await page.waitForSelector('#play:not([hidden])');await page.locator('#quitBtn').click();await page.waitForSelector('[data-parent-quest="round"][open]');assert.equal(await page.locator('[data-parent-quest="round"] [data-part=guide]').evaluate(d=>d.open),true);
 await page.locator('#pHelp').click();await expand(page,'#pFirstSteps');await page.locator('#pFirstSteps [data-help-go="backup"]').click();await page.waitForSelector('section.bq-card[data-focused-setting="backup"]');await page.goBack();await page.waitForSelector('#pFirstSteps[open]');await page.goForward();await page.waitForSelector('section.bq-card[data-focused-setting="backup"]');
 await page.evaluate(()=>location.hash='#eltern/kapitel/administration');await page.waitForFunction(()=>location.hash.endsWith('administration'));assert.equal(await page.locator('[data-psec="administration"]').count(),0);assert.equal(await page.evaluate(()=>window.__fixModern.selected()),selected);assert.deepEqual(errors,[]);
});
test('modern sync rejection runs through the actual reader to BQ-3002; a later sync keeps honest history',async t=>{
 const{page,errors,storage,otherLink}=await modern(t);const access=githubSpeicher({repo:REPO,token:TOKEN,basis:storage.basis}).geraet('d_SyntheticRejected');const parent=await page.evaluate(()=>window.__fixModern.kontoIch().kennung);
 const count=page.locator('.phdr [data-parent-load-notice] .bq-sync-count');
 assert.equal(await count.count(),0);
 // Reuse the E1 bridge so Chromium retains the real sync promise until it settles.
 await page.evaluate(()=>{window.__step2={kontoAbgleich:window.__fixModern.kontoAbgleich};});
 await retainedActualSync(page);
 const area='person:'+parent;await access.put(area,'d_SyntheticRejected',{nr:1,inhalt:{v:1,kv:1,eintraege:[{id:'e_bad',iv:'AAAA',ct:'AAAA'}]}});
 await retainedActualSync(page);
 const observed=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')));
 const report=await observed();
 const rejection=await page.evaluate(()=>JSON.parse(localStorage.getItem('bq_abgleichVerworfen')));
 const [entry]=report.aktuell;
 assert.equal(report.aktuell.length,1);
 assert.equal(entry.grund,'entschluesseln');
 assert.equal(entry.bereich,area);
 assert.ok(Number.isFinite(Date.parse(entry.am)));
 assert.ok(rejection.some(x=>x.grund===entry.grund&&x.bereich===entry.bereich&&x.am===entry.am));
 const warning=page.locator('.phdr > #kSync + [data-parent-load-notice][data-sync-error="BQ-3001"]');
 await warning.locator('.bq-sync-message.bq-notice--error').waitFor();
 const de=await page.locator('.phdr [data-plang="en"]').count()===1;
 assert.equal(await count.innerText(),de?'BQ-3002 · 1 Eintrag wurde zurückgewiesen.':'BQ-3002 · 1 entry was rejected.');
 await warning.locator('#pSyncHelp').click();
 await warning.locator('[data-sync-help-panel] [data-sync-help-code="BQ-3002"]').click();
 const issue=page.locator('[data-issue="BQ-3002"][open]');
 await issue.waitFor();
 const presentation=await issue.evaluate(article=>({shown:article.innerText,rows:article.querySelectorAll('[data-sync-current]').length,
  history:article.querySelectorAll('dd,[data-sync-history]').length,buttons:article.querySelectorAll('button').length,
  detailText:[article.querySelector(':scope > .bq-inline-body > p'),article.querySelector('[data-sync-current] > p')].map(paragraph=>
   paragraph?.checkVisibility()?paragraph.innerText:null),
  receipts:[...article.querySelectorAll('button[data-sync-ack]')].map(button=>({visible:button.checkVisibility(),text:button.innerText})),
  sequence:JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')).folge}));
 assert.equal(presentation.sequence,report.folge,'article and warning refer to the same observation');
 assert.equal(presentation.rows,1);
 assert.match(presentation.shown,/could not be decrypted|nicht entschlüsselt/);
 assert.equal(presentation.detailText[0],de?'Hier sehen Sie, was nicht übernommen wurde.':'This shows what wasn’t accepted.');
 const rejectedAt=await page.evaluate(({am,lang})=>new Date(am).toLocaleString(lang),{am:entry.am,lang:de?'de-DE':'en-US'});
 const rejectionStatus=de?'Beim Abgleich zurückgewiesen.':'Rejected during sync.';
 assert.equal(presentation.detailText[1],rejectedAt+' · '+rejectionStatus);
 assert.equal(presentation.history,0,'technical history is absent from parent DOM');
 assert.equal(presentation.buttons,1);
 assert.deepEqual(presentation.receipts,[{visible:true,text:de?'Ausblenden':'Hide'}],'L6 only adds the authorized reading receipt');
 assert.ok(!presentation.shown.includes(TOKEN));assert.ok(!presentation.shown.includes('Synthetic Child'));assert.ok(!presentation.shown.includes('AAAA'));
 await retainedActualSync(page);assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq_abgleichVerworfen'))),rejection);
 const clean=await observed();
 assert.ok(clean.bereiche[area].erledigt>report.folge,'a newer complete successful sync resolved the same area');
 assert.equal(await count.count(),0);
 assert.equal(await issue.locator('[data-sync-current]').count(),0);
 assert.equal(await issue.locator('[data-sync-ack]').count(),0);
 await page.reload();await page.waitForSelector('#pMenu');await page.evaluate(()=>location.hash='#eltern/hilfe/BQ-3002');await page.waitForSelector('[data-issue="BQ-3002"][open]');assert.equal(await page.locator('[data-sync-current],[data-sync-history]').count(),0,'parent does not receive retained Admin history');
 await elternMenueAktion(page,'#parentClose');await page.goto(otherLink);await register(page);await page.locator('#recGo').click();await page.locator('#welcomeGo').click();await page.waitForSelector('#pMenu');assert.equal(await count.count(),0,'other actual parent has no access to the first parent’s diagnostic');
 await page.evaluate(()=>location.hash='#eltern/hilfe/BQ-3002');await page.waitForSelector('[data-issue="BQ-3002"][open]');assert.equal(await page.locator('.pdiag').count(),0,'direct route rechecks the current actor');assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq_abgleichVerworfen'))),rejection,'account switch does not erase the existing record');assert.deepEqual(errors,[]);
});

test('modern two-child generated href preserves the chosen child through click, reload and a new tab; another real parent cannot use it',async t=>{
 const f=await modern(t),{page,ctx}=f;
 await elternSeite(page,'family');await page.locator('#kKindAnlegen').click();await page.locator('#kKindName').fill('Synthetic Second');await page.locator('#kKindLogin').fill('synthetic-second');await page.locator('#kKindGo').click();await page.locator('#kQr svg').waitFor();
 const code=(await page.locator('#kCode').textContent()).trim(),second=await f.newDevice();
 await second.page.goto(anmEinladungslink(f.baseUrl,{zugang:TOKEN,anmeldename:'synthetic-second',code,fingerabdruck:f.parentFingerprint}));await register(second.page);await second.page.waitForSelector('#home:not([hidden])');await page.waitForFunction(()=>/signed in|ist angemeldet/.test(document.querySelector('#kQrStatus')?.textContent||''));await page.locator('#kQrFertig').click();await elternSeite(page,'home');
 const names=await page.locator('[data-parent-child]').evaluateAll(xs=>xs.map(x=>x.dataset.parentChild));assert.equal(names.length,2);const initial=await page.locator('[data-selected-child]').getAttribute('data-selected-child'),chosen=names.find(n=>n!==initial);await elternKindWaehlen(page,chosen);await selectRoundingFocus(page);
 const id=await page.evaluate(()=>window.__fixModern.selectedId());const link=page.locator('#pGlance a[data-pquest-subject="maths"]').first(),href=await link.getAttribute('href');assert.equal(new URLSearchParams(href.split('?')[1]).get('kind'),id,'the real href carries the chosen child BEFORE clicking');
 await link.click();await page.waitForSelector('[data-parent-quest="round"]');await expand(page,'[data-parent-quest="round"]');assert.equal(await page.locator('[data-selected-child]').getAttribute('data-selected-child'),chosen);await page.locator('[data-ppreview="round"]').click();assert.ok((await page.locator('#parentPreviewNote').innerText()).includes(chosen==='synthetic-second'?'Synthetic Second':'Synthetic Child'),'actual preview uses the chosen child’s content context');await page.locator('#quitBtn').click();await page.waitForSelector('[data-parent-quest="round"]');
 await page.reload();try{await page.waitForSelector('[data-parent-quest="round"]');}catch(e){t.diagnostic(JSON.stringify({phase:'reload',url:page.url(),text:(await page.locator('body').innerText()).slice(0,1000),choices:await page.locator('[data-parent-child]').evaluateAll(xs=>xs.map(x=>x.dataset.parentChild))}));throw e;}assert.equal(await page.locator('[data-selected-child]').getAttribute('data-selected-child'),chosen,'reload keeps the explicit context');
 const tab=await ctx.newPage();await tab.goto(f.baseUrl+href);try{await tab.waitForSelector('[data-parent-quest="round"]');}catch(e){t.diagnostic(JSON.stringify({url:tab.url(),text:(await tab.locator('body').innerText()).slice(0,800),choices:await tab.locator('[data-parent-child]').evaluateAll(xs=>xs.map(x=>x.dataset.parentChild))}));throw e;}assert.equal(await tab.locator('[data-selected-child]').getAttribute('data-selected-child'),chosen,'new tab uses exactly the previously captured href');
 const denied=await f.newDevice();await denied.page.goto(f.otherLink);await register(denied.page);await denied.page.locator('#recGo').click();await denied.page.locator('#welcomeGo').click();await denied.page.waitForSelector('#pMenu');
 const raw=()=>denied.page.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>/^bq2_p_[^_]+__/.test(k)).sort().map(k=>[k,localStorage.getItem(k)])));const before=await raw();await denied.page.goto(f.baseUrl+href);await denied.page.waitForSelector('#pRouteUnavailable');assert.equal(await denied.page.locator('[data-parent-quest],[data-ppreview]').count(),0);assert.doesNotMatch(await denied.page.locator('#aboutBody').innerText(),/Synthetic Child|Synthetic Second|Rounding Road/);assert.deepEqual(await raw(),before,'denied child link writes no child records');await denied.page.evaluate(()=>location.hash='#eltern');await denied.page.waitForSelector('#pRouteUnavailable',{state:'detached'});assert.equal(await denied.page.locator('[data-parent-quest],[data-ppreview]').count(),0,'a manually childless route uses only this parent’s ordinary available context');assert.deepEqual(await raw(),before);assert.deepEqual(f.errors,[]);assert.deepEqual(second.errors,[]);assert.deepEqual(denied.errors,[]);
});
test('modern membership permits saved rejection diagnosis before child content is cached; foreign entries stay hidden',async t=>{
 const f=await modern(t),{page}=f,id=await page.evaluate(()=>window.__fixModern.selectedId());await page.evaluate(id=>location.hash='#eltern?kind='+encodeURIComponent(id),id);await page.waitForFunction(()=>new URLSearchParams(location.hash.split('?')[1]).has('kind'));await page.evaluate(()=>window.__fixModern.kontoAbgleich());await page.route(f.storage.basis+'/**',r=>r.abort());
 const saved=[{bereich:'kind:lern:'+id,grund:'unterschrift',am:'2026-12-01T10:00:00.000Z'},{bereich:'kind:lern:p_00000000000000000000000000',grund:'entschluesseln',am:'2026-12-01T09:00:00.000Z'}];
 await page.evaluate(({id,saved})=>{for(const key of Object.keys(localStorage))if(key.startsWith('bq2_'+id+'__'))localStorage.removeItem(key);window.__fixModern.observe(saved);window.__fixModern.renderSheets();},{id,saved});
 assert.ok(await page.evaluate(id=>window.__fixModern.verb().kinder.some(c=>c.id===id),id),'real family membership still exists');assert.equal(await page.evaluate(id=>Object.keys(localStorage).filter(k=>k.startsWith('bq2_'+id+'__')).length,id),0);
 assert.equal(await page.locator('#pRouteUnavailable').count(),0,'cache absence is not a permission denial');
 const notice=page.locator('.phdr > #kSync + [data-parent-load-notice]');
 const de=await page.locator('.phdr [data-plang="en"]').count()===1;
 assert.equal(await notice.locator('.bq-sync-count').innerText(),de?'BQ-3002 · 1 Eintrag wurde zurückgewiesen.':'BQ-3002 · 1 entry was rejected.');
 await notice.locator('#pSyncHelp[data-sync-details]').click();
 const issue=page.locator('[data-issue="BQ-3002"][open]');
 await issue.waitFor();
 const route=new URL(page.url()).hash;
 assert.equal(route.split('?')[0],'#eltern/hilfe/BQ-3002');
 assert.equal(new URLSearchParams(route.split('?')[1]).get('kind'),id,'the real diagnostic action retains the permitted child');
 assert.equal(await page.locator('#pRouteUnavailable').count(),0);
 const current=issue.locator('.pdiag[data-sync-current]');
 assert.equal(await current.count(),1);
 assert.match(await current.innerText(),/signature|Signatur/);
 assert.doesNotMatch(await issue.innerText(),/decrypted|entschlüsselt|p_00000000000000000000000000/);
 assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq_abgleichVerworfen')).map(({am,beobachtung,...r})=>r)),saved.map(({am,...r})=>r),'no rejection history is erased; actual observation owns its time');assert.deepEqual(f.errors,[]);
});


test('modern authorized deletion keeps the existing completion message; the old child href stays unavailable without writes',async t=>{
 const f=await modern(t),{page}=f,id=await page.evaluate(()=>window.__fixModern.selectedId());await selectRoundingFocus(page);const href=await page.locator('#pGlance [data-pquest-subject="maths"]').first().getAttribute('href');
 await page.evaluate(()=>window.__fixModern.kontoAbgleich());assert.equal(await page.evaluate(id=>JSON.stringify(JSON.parse(localStorage.getItem('bq_abgleichBeobachtung'))).includes(id),id),true,'countercheck sees existing child observation before deletion');
 await elternMenueAktion(page,'#pSettings');await page.locator(`[data-kloesch="${id}"]`).click();await page.locator('#kLoeschName').fill('not-this-child');assert.equal(await page.locator('#kLoeschGo').isDisabled(),true);await page.locator('#kLoeschForm').evaluate(f=>f.requestSubmit());assert.match(await page.locator('#kMsg').innerText(),/does not match|stimmt nicht/);assert.ok(await page.evaluate(id=>window.__fixModern.verb().kinder.some(c=>c.id===id),id),'wrong confirmation preserves membership');
 await page.locator('#kLoeschName').fill(' SYNTHETIC-CHILD ');assert.equal(await page.locator('#kLoeschGo').isEnabled(),true);await page.locator('#kLoeschName').fill('not-this-child');assert.equal(await page.locator('#kLoeschGo').isDisabled(),true);await page.locator('#kLoeschName').fill('synthetic-child');
 let release,seen;const gate=new Promise(r=>release=r),held=new Promise(r=>seen=r);t.after(()=>release());await page.route(f.storage.basis+'/**',async route=>{seen();await gate;await route.continue();});await page.locator('#kLoeschGo').click();await held;await page.locator('#kLoeschName').fill('not-this-child');assert.equal(await page.locator('#kLoeschGo').isDisabled(),true,'input cannot re-enable during the original deletion request');await page.locator('#kLoeschName').fill('synthetic-child');assert.equal(await page.locator('#kLoeschGo').isDisabled(),true,'even matching input keeps the current async operation disabled');release();await page.waitForFunction(()=>/Synthetic Child is deleted|Synthetic Child ist gelöscht/.test(document.querySelector('#aboutBody')?.textContent||''));
 assert.equal(await page.locator('#pRouteUnavailable').count(),0);assert.equal(await page.locator('section.bq-card[data-focused-setting="family"]').count(),1);assert.equal(await page.locator('[data-kloesch]').count(),0);assert.ok(await page.locator('#kKindAnlegen').isVisible(),'current parent family actions remain accessible');assert.equal(await page.evaluate(()=>window.__fixModern.verb().kinder.length),0);
 const raw=()=>page.evaluate(id=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('bq2_'+id+'__')).sort().map(k=>[k,localStorage.getItem(k)])),id),before=await raw();assert.deepEqual(before,{},'successful deletion removes local child content');assert.equal(await page.evaluate(id=>JSON.stringify(JSON.parse(localStorage.getItem('bq_abgleichBeobachtung'))).includes(id),id),false,'authorized local deletion also removes child observation rows/status');
 await page.goto(f.baseUrl+href);await page.waitForSelector('#pRouteUnavailable');assert.equal(await page.locator('[data-parent-quest],[data-ppreview]').count(),0);assert.deepEqual(await raw(),before,'old child href does not recreate or write child records');assert.deepEqual(f.errors,[]);
});
