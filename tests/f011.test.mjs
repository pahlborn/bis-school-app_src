import {test} from 'node:test';
import assert from 'node:assert/strict';
import {modern} from './paket3-schritt2-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';

const decorate=source=>source.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__f011Probe={deadline:PARENT_LOAD_TIMEOUT_MS,allOut:logout,resetAccess:()=>{kontoZug=null;},legacyKeyStart:()=>{kontoKeysReady=kontoSchluesselLaden();},legacyKeyResult:()=>kontoKeysReady,status:()=>({running:!!kontoLauf,attempt:kontoKeyAttempt,last:!!kontoStatus.letzter}),observation:()=>{const x=JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')||'null');return{current:x?.aktuell.length,details:x?.aktuell.map(({bereich,grund,am,beobachtung})=>({bereich,grund,am,beobachtung})),history:JSON.parse(localStorage.getItem('bq_abgleichVerworfen')||'[]').length};},install(){const begin=beginSyncRejectionObservation,finish=finishSyncRejectionObservation,observe=observeSyncRejections;observeSyncRejections=function(store,report,now){const result=observe(store,report,now);window.__f011.onObserved?.(report);return result;};beginSyncRejectionObservation=function(store){const batch=begin(store);window.__f011.active++;window.__f011.maximum=Math.max(window.__f011.maximum,window.__f011.active);window.__f011.begins++;return batch;};finishSyncRejectionObservation=function(...args){try{return finish(...args);}finally{window.__f011.active--;window.__f011.ends++;}};}};})();</script>`);
async function checksum(page){return page.evaluate(async()=>{const text=JSON.stringify(Object.keys(localStorage).sort().map(key=>[key,localStorage.getItem(key)]));return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))).map(n=>n.toString(16).padStart(2,'0')).join('');});}
async function start(page){await page.evaluate(()=>window.__step2.kontoElternStart({id:window.__step2.kontoIch().kennung,user:'synthetic-parent'},()=>window.__step2.openAbout('sheets')));}

for(const phase of ['headers','body'])test('F011 native '+phase+' hang: deadline, Settings-preserving fresh retry, closed old batch and ignored late response',async t=>{
 const f=await modern(t,{decorate}),p=f.page;await p.evaluate(()=>window.__step2.kontoAbgleich());await p.clock.install();
 // A cold connection has a real response body; conditional 304 responses have none.
 if(phase==='body')await p.evaluate(()=>window.__f011Probe.resetAccess());
 await p.evaluate(phase=>{
  const original=window.fetch;window.__f011={mode:phase,requests:0,aborts:0,held:0,releases:[],active:0,maximum:0,begins:0,ends:0};window.__f011Probe.install();
  window.fetch=async(url,options={})=>{const state=window.__f011;state.requests++;if(state.mode==='normal')return original(url,options);options.signal?.addEventListener('abort',()=>state.aborts++);const response=await original(url,options);
   if(state.mode==='headers')return new Promise(resolve=>{state.held++;state.releases.push(()=>resolve(response));});
   const data=await response.json();return{status:response.status,headers:response.headers,json:()=>new Promise(resolve=>{state.held++;state.releases.push(()=>resolve(data));})};
  };
 },phase);
 await start(p);await p.waitForFunction(()=>window.__f011.held===1);await p.clock.fastForward(await p.evaluate(()=>window.__f011Probe.deadline+1));await p.waitForFunction(()=>document.querySelector('[data-parent-load-notice]')?.dataset.syncError==='BQ-3001');
 assert.equal(await p.evaluate(()=>window.__f011Probe.status().running),false,'old native finally completed before retry');assert.equal(await p.evaluate(()=>window.__f011.active),0);assert.ok(await p.evaluate(()=>window.__f011.aborts>=1));
 const warning=p.locator('.bq-parent-head > .phdr > #kSync + [data-parent-load-notice][data-sync-error="BQ-3001"]');
 assert.equal(await warning.locator('.bq-sync-message.bq-notice--error').isVisible(),true,'the current parent header shows the failure immediately after its sync status');
 // The short E3 family page still needs a scrollable viewport, even while
 // the temporarily smaller progress message replaces the error notice.
 await p.setViewportSize({width:820,height:460});
 await elternSeite(p,'family');
 await p.evaluate(()=>{window.scrollTo(0,120);window.__f011.savedURL=location.href;window.__f011.savedFamily=document.querySelector('[data-psec="family"]');window.__f011.savedScroll=scrollY;});
 assert.equal(await p.evaluate(()=>window.__f011.savedScroll),120,'real scrolled family card');
 const before=await p.evaluate(()=>window.__f011.requests);await p.locator('[data-parent-load-retry]').click();await p.waitForFunction(n=>window.__f011.requests>n,before);await p.clock.fastForward(await p.evaluate(()=>window.__f011Probe.deadline+1));await p.waitForFunction(()=>document.querySelector('[data-parent-load-notice]')?.dataset.syncError==='BQ-3001');
 assert.equal(await p.evaluate(()=>location.href===window.__f011.savedURL),true);assert.equal(await p.evaluate(()=>document.querySelector('[data-psec="family"]')===window.__f011.savedFamily&&window.__f011.savedFamily.checkVisibility()&&!!window.__f011.savedFamily.querySelector('#kKindAnlegen')),true,'retry/deadline never replace the current chapters');assert.equal(await p.evaluate(()=>Math.abs(scrollY-window.__f011.savedScroll)<2),true);
 await p.evaluate(()=>window.__f011.mode='normal');const failedRequests=await p.evaluate(()=>window.__f011.requests);await p.locator('[data-parent-load-retry]').click();await p.locator('[data-parent-load-notice]').waitFor({state:'detached'});assert.equal(await p.evaluate(()=>window.__step2.loading().state.state),'ready','new unpractised synthetic child is loaded after genuine successful sync');
 assert.equal(await p.evaluate(n=>window.__f011.requests>n,failedRequests),true,'retry made a fresh actual transport request');assert.equal(await p.evaluate(()=>window.__f011.maximum),1,'new Begin never overlaps the old native batch');assert.equal(await p.evaluate(()=>window.__f011.begins===window.__f011.ends),true);
 assert.equal(await p.evaluate(()=>location.href===window.__f011.savedURL&&document.querySelector('[data-psec="family"]')===window.__f011.savedFamily&&window.__f011.savedFamily.checkVisibility()&&!!window.__f011.savedFamily.querySelector('#kKindAnlegen')),true,'successful retry also keeps the current route/visible family card');
 const saved=await checksum(p),requests=await p.evaluate(()=>window.__f011.requests);await p.evaluate(()=>window.__f011.releases.forEach(release=>release()));await p.clock.runFor(1);assert.equal(await checksum(p),saved,'late cancelled responses cannot mutate current device state');assert.equal(await p.evaluate(()=>window.__f011.requests),requests,'cancelled old continuations cannot start more requests');assert.deepEqual(f.errors,[]);
});

test('F011 native key-load hang: deadline, fresh reads and old cached-promise generation exclusion',async t=>{
 const f=await modern(t,{decorate}),p=f.page;await p.evaluate(()=>window.__step2.kontoAbgleich());await p.clock.install();
 await p.evaluate(()=>{
  const original=indexedDB.open.bind(indexedDB);window.__f011={held:0,reads:0,transactions:[],closes:[],releases:[],mode:'hold'};
  indexedDB.open=(...args)=>{window.__f011.reads++;if(window.__f011.mode==='normal')return original(...args);const request=original(...args),proxy={},index=window.__f011.releases.length;window.__f011.releases.push(null);window.__f011.transactions[index]=0;window.__f011.closes[index]=0;request.onupgradeneeded=event=>proxy.onupgradeneeded?.(event);request.onerror=event=>proxy.onerror?.(event);request.onsuccess=()=>{const db=request.result;proxy.result={transaction(...a){window.__f011.transactions[index]++;return db.transaction(...a);},close(){window.__f011.closes[index]++;db.close();}};window.__f011.held++;window.__f011.releases[index]=()=>proxy.onsuccess?.();};return proxy;};
  window.__f011Probe.legacyKeyStart();
 });
 await p.waitForFunction(()=>window.__f011.held===1);await start(p);await p.waitForFunction(()=>window.__f011.held===2);await p.clock.fastForward(await p.evaluate(()=>window.__f011Probe.deadline+1));await p.waitForFunction(()=>document.querySelector('[data-parent-load-notice]')?.dataset.syncError==='BQ-3001');
 const previous=await p.evaluate(()=>window.__f011Probe.status().attempt);await p.evaluate(()=>window.__f011.mode='normal');await p.locator('[data-parent-load-retry]').click();await p.locator('[data-parent-load-notice]').waitFor({state:'detached'});assert.equal(await p.evaluate(()=>window.__step2.loading().state.state),'ready');assert.equal(await p.evaluate(n=>window.__f011Probe.status().attempt>n,previous),true);assert.ok(await p.evaluate(()=>window.__f011.reads>=3),'retry did not rejoin the still-unresolved legacy key promise');
 const saved=await checksum(p);await p.evaluate(()=>window.__f011.releases[1]());await p.clock.runFor(1);assert.equal(await p.evaluate(()=>window.__f011.transactions[1]),0);assert.equal(await p.evaluate(()=>window.__f011.closes[1]),1,'aborted late open closes without starting a transaction');
 await p.evaluate(()=>window.__f011.releases[0]());assert.equal(await p.evaluate(()=>window.__f011Probe.legacyKeyResult()),false,'late un-aborted cached key read loses map-mutation authority to the newer generation');assert.equal(await checksum(p),saved);assert.deepEqual(f.errors,[]);
});

test('F011 native cancellation finishes the old E1 batch with real rejection metadata, not success; the next separate clean retry resolves it',async t=>{
 const f=await modern(t,{decorate}),p=f.page;await p.evaluate(()=>window.__step2.kontoAbgleich());await p.clock.install();
 await f.K.page.evaluate(()=>window.__step2.eventHook('profile_set',{field:'name',value:'Synthetic accepted follow-up'}));await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());
 const area=await p.evaluate(()=>'person:'+window.__step2.kontoIch().kennung);await f.access.put(area,f.access.geraet,{nr:1,inhalt:{v:0}});
 await p.evaluate(()=>{const original=window.fetch;window.__f011={mode:'normal',requests:0,hung:0,active:0,maximum:0,begins:0,ends:0,saw:false,onObserved(report){if(report.verworfen.length&&!this.saw){this.saw=true;this.mode='hang';}}};window.__f011Probe.install();window.fetch=(url,options)=>{window.__f011.requests++;if(window.__f011.mode==='hang'){window.__f011.hung++;return new Promise(()=>{});}return original(url,options);};});
 await start(p);await p.waitForFunction(()=>window.__f011.saw&&window.__f011.hung>0);await p.clock.fastForward(await p.evaluate(()=>window.__f011Probe.deadline+1));await p.waitForFunction(()=>!window.__f011Probe.status().running&&document.querySelector('[data-parent-load-notice]')?.dataset.syncError==='BQ-3001');
 const observation=await p.evaluate(()=>window.__f011Probe.observation());
 assert.equal(observation.current,1,'legitimate incomplete-operation rejection metadata survives cancellation');
 const [record]=observation.details;
 assert.equal(record.bereich,area);
 assert.equal(record.grund,'format');
 assert.ok(Number.isFinite(Date.parse(record.am)));
 assert.match(record.beobachtung,/^[1-9]\d*$/);
 assert.equal(await p.evaluate(()=>window.__f011.active),0);
 const warning=p.locator('.bq-parent-head > .phdr > #kSync + [data-parent-load-notice][data-sync-error="BQ-3001"]');
 const de=await p.locator('.phdr [data-plang="en"]').count()===1;
 assert.equal(await warning.locator('.bq-sync-count').innerText(),de?'1 Eintrag wurde zurückgewiesen.':'1 entry was rejected.');
 await warning.locator('#pSyncHelp').click();
 const choices=warning.locator('[data-sync-help-panel]');
 assert.equal(await choices.isVisible(),true);
 assert.deepEqual(await choices.locator('[data-sync-help-code]').evaluateAll(buttons=>buttons.map(button=>button.dataset.syncHelpCode)),['BQ-3001','BQ-3002']);
 await choices.locator('[data-sync-help-code="BQ-3002"]').click();
 const current=p.locator('[data-issue="BQ-3002"][open] [data-sync-current]');
 await current.waitFor();
 assert.equal(await current.count(),1);
 const time=await p.evaluate(({am,de})=>new Date(am).toLocaleString(de?'de-DE':'en-US'),{am:record.am,de});
 assert.deepEqual(await current.locator('p').allInnerTexts(),de?
  [time+' · Beim zuletzt beobachteten Abgleich zurückgewiesen.','Grund: Das Format des Eintrags wurde nicht übernommen.']:
  [time+' · Rejected during the last observed sync.','Reason: The entry format was not accepted.']);
 await p.locator('#pHelpBack').click();
 assert.equal(await warning.isVisible(),true,'help return preserves the incomplete sync and its retry');
 const history=await p.evaluate(()=>window.__f011Probe.observation().history);await p.evaluate(()=>{window.__f011.onObserved=null;window.__f011.mode='normal';});await p.locator('[data-parent-load-retry]').click();await p.locator('[data-parent-load-notice]').waitFor({state:'detached'});assert.equal(await p.evaluate(()=>window.__f011Probe.observation().current),0);assert.equal(await p.evaluate(()=>window.__f011Probe.observation().history),history);assert.equal(await p.evaluate(()=>window.__f011.maximum),1);assert.deepEqual(f.errors,[]);
});

for(const removal of ['parent','all'])test('F011 held key read cannot restore removed keys after '+removal+' logout',async t=>{
 const f=await modern(t,{decorate}),p=f.page;await p.evaluate(()=>window.__step2.kontoAbgleich());const parent=await p.evaluate(()=>window.__step2.kontoIch().kennung);
 await p.evaluate(()=>{const open=indexedDB.open.bind(indexedDB);window.__keyReadHold={used:false,held:0};indexedDB.open=(...args)=>{if(args[0]!=='bq2_konto')return open(...args);const request=open(...args),proxy={};request.onerror=event=>proxy.onerror?.(event);request.onupgradeneeded=event=>proxy.onupgradeneeded?.(event);request.onsuccess=()=>{const db=request.result;proxy.result={close:()=>db.close(),transaction(name,mode){const actual=db.transaction(name,mode);if(mode!=='readonly'||window.__keyReadHold.used)return actual;window.__keyReadHold.used=true;const transaction={objectStore:key=>actual.objectStore(key),abort:()=>actual.abort()};actual.onerror=()=>transaction.onerror?.();actual.onabort=()=>transaction.onabort?.();actual.oncomplete=()=>{window.__keyReadHold.held++;window.__keyReadHold.release=()=>transaction.oncomplete?.();};return transaction;}};proxy.onsuccess?.();};return proxy;};window.__f011Probe.legacyKeyStart();});
 await p.waitForFunction(()=>window.__keyReadHold.held===1);
 if(removal==='parent')await p.locator('#parentClose').click();else await p.evaluate(()=>window.__f011Probe.allOut());
 assert.ok(!(await p.evaluate(()=>window.__p3.openKeys())).includes(parent),'removed parent absent immediately');
 await p.evaluate(()=>window.__keyReadHold.release());await p.evaluate(()=>window.__f011Probe.legacyKeyResult());
 assert.ok(!(await p.evaluate(()=>window.__p3.openKeys())).includes(parent),'late actual pre-logout snapshot cannot restore a removed parent key');assert.equal(await p.evaluate(()=>window.__p3.parent()),false);assert.equal(await p.evaluate(()=>window.__p3.account()),null);assert.deepEqual(f.errors,[]);
});

for(const outcome of ['commit','failure'])test('F011 local child handoff waits for actual key deletion '+outcome+' and preserves the existing sibling',async t=>{
 const f=await modern(t,{decorate}),p=f.K.page;
 await p.locator('#adultBtn').click();if(await p.locator('#roleAdult').count())await p.locator('#roleAdult').click();await p.locator('#loginUser').fill('synthetic-parent');await p.locator('#loginPw').fill(f.parentPassword);await p.locator('#loginGo').click();await p.locator('#pMenu').waitFor();await elternSeite(p,'family');await p.locator('#kKindAnlegen').click();await p.locator('#kKindName').fill('Synthetic Handoff');await p.locator('#kKindLogin').fill('synthetic-handoff');await p.locator('#kKindGo').click();await p.locator('#kKindHier').waitFor();
 const parent=await p.evaluate(()=>window.__step2.kontoIch().kennung),origin=await p.evaluate(()=>performance.timeOrigin);
 await p.evaluate(()=>{const open=indexedDB.open.bind(indexedDB);window.__keyDeleteHold={used:false,held:false};indexedDB.open=(...args)=>{if(args[0]!=='bq2_konto'||window.__keyDeleteHold.used)return open(...args);window.__keyDeleteHold.used=true;const actual=open(...args),proxy={};actual.onupgradeneeded=event=>proxy.onupgradeneeded?.(event);actual.onerror=event=>proxy.onerror?.(event);actual.onsuccess=()=>{proxy.result=actual.result;window.__keyDeleteHold.held=true;window.__keyDeleteHold.release=ok=>{if(ok)proxy.onsuccess?.();else{actual.result.close();proxy.error=new Error('Synthetic local storage unavailable');proxy.onerror?.();}};};return proxy;};});
 await p.locator('#kKindHier').click();await p.waitForFunction(()=>window.__keyDeleteHold?.held);assert.equal(await p.evaluate(()=>performance.timeOrigin),origin,'no new document before the actual deletion result');assert.equal(await p.locator('#kontoNeuGo').count(),0);assert.ok(!(await p.evaluate(()=>window.__p3.openKeys())).includes(parent),'memory removal remains synchronous');assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('bq2_session')).user),'synthetic-child');assert.equal(await p.evaluate(()=>window.__p3.parent()),false);
 await p.evaluate(ok=>window.__keyDeleteHold.release(ok),outcome==='commit');
 if(outcome==='commit'){
  await p.locator('#kontoNeuGo').waitFor();await p.evaluate(()=>window.__f011Probe.legacyKeyResult());assert.ok(!(await p.evaluate(()=>window.__p3.openKeys())).includes(parent),'new-document bootstrap cannot reload the durably deleted parent key');assert.equal(await p.locator('#kontoNeuName').inputValue(),'synthetic-handoff');
 }else{
  await p.locator('#loginMeldung').waitFor();assert.match(await p.locator('#loginMeldung').textContent(),/storage|Speicher/);assert.equal(await p.evaluate(()=>performance.timeOrigin),origin,'a failed delete never reloads into child registration');assert.equal(await p.locator('#kontoNeuGo').count(),0);assert.ok(!(await p.evaluate(()=>window.__p3.openKeys())).includes(parent));
 }
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('bq2_session')).user),'synthetic-child');assert.equal(await p.evaluate(()=>window.__p3.account()),null);assert.deepEqual(f.K.errors,[]);
});
