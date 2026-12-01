// Actual modern account directory, admission, encrypted storage reader and local sync.
import {test} from 'node:test';import assert from 'node:assert/strict';
import {appServer,browserStarten,elternSeite} from './app-hilfen.mjs';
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
 const server=await appServer({bauart:'test',anpassen:h=>h.replace('/*BQ_SPEICHER*/null',()=>config).replace(/\}\)\(\);\s*<\/script>/,()=>`window.__fixModern={kontoAbgleich,kontoIch,migrRetry,renderSheets,selected:()=>viewedKid(),preview:()=>!!parentPreview};})();</script>`)});t.after(()=>server.close());
 const browser=await browserStarten();t.after(()=>browser.close());
 const device=async()=>{const ctx=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true,locale:'en-US'});await ctx.route('**/*',r=>[server.url,storage.basis].some(u=>r.request().url().startsWith(u))?r.continue():r.abort());const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));return{ctx,page,errors};};
 const P=await device(),K=await device();
 await P.page.goto(anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:'synthetic-parent',code:invite.code,fingerabdruck:invite.fingerabdruck}));await register(P.page);await P.page.locator('#recGo').click();await P.page.locator('#welcomeGo').click();await P.page.waitForSelector('#parentClose');
 await P.page.locator('#pSettings').click();if(!await P.page.locator('[data-psec="family"]').count())t.diagnostic(JSON.stringify({url:P.page.url(),text:await P.page.locator('#aboutBody').innerText(),errors:P.errors,who:await P.page.evaluate(()=>{const k=window.__fixModern.kontoIch();return k&&{art:k.art,kennung:k.kennung};})}));
 await elternSeite(P.page,'family');await P.page.locator('#kKindAnlegen').click();await P.page.locator('#kKindName').fill('Synthetic Child');await P.page.locator('#kKindWeiter').click();await P.page.waitForSelector('#kKindLogin');await P.page.goBack();await P.page.waitForSelector('#kKindName');await P.page.goForward();await P.page.waitForSelector('#kKindLogin');await P.page.locator('#kKindLogin').fill('synthetic-child');await P.page.locator('#kKindGo').click();await P.page.locator('#kQr svg').waitFor();
 const childCode=(await P.page.locator('#kCode').textContent()).trim();
 const pub=await P.page.evaluate(()=>new Promise((resolve,reject)=>{const d=indexedDB.open('bq2_konto',1);d.onerror=()=>reject(d.error);d.onsuccess=()=>{const r=d.result.transaction('schluessel').objectStore('schluessel').getAll();r.onsuccess=()=>{d.result.close();resolve(r.result[0].pub);};};}));
 await K.page.goto(anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:'synthetic-child',code:childCode,fingerabdruck:await keyFingerprint(pub)}));await register(K.page);await K.page.waitForSelector('#home:not([hidden])');
 await P.page.waitForFunction(()=>/signed in|ist angemeldet/.test(document.querySelector('#kQrStatus')?.textContent||''));await P.page.locator('#kQrFertig').click();
 await elternSeite(P.page,'home');return{...P,K,storage,access,otherLink:anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:'other-parent',code:other.code,fingerabdruck:other.fingerabdruck})};
}
test('modern profile: semantic reading, two destinations, preview return and unauthorized direct route',async t=>{
 const{page,errors}=await modern(t);const selected=await page.evaluate(()=>window.__fixModern.selected());
 await page.locator('[data-psubj="maths"]').click();await expand(page,'[data-parent-quest="round"]');await expand(page,'[data-parent-quest="round"] .pbasis');
 await page.locator('[data-parent-quest="round"] .pbasis > summary').scrollIntoViewIfNeeded();const y=await page.evaluate(()=>scrollY);
 await page.locator('#pHelp').evaluate(b=>b.click());await expand(page,'#pQuickAnswers');await expand(page,'[data-faq="colors"]');
 const paragraph=page.locator('[data-faq="colors"] > p');await paragraph.scrollIntoViewIfNeeded();
 await page.locator('.phdr [data-plang="de"]').evaluate(b=>b.click());assert.equal(await paragraph.isVisible(),true);assert.ok(await paragraph.evaluate(p=>{const r=p.getBoundingClientRect();return r.bottom>document.querySelector('.phdr').getBoundingClientRect().bottom&&r.top<innerHeight;}));assert.equal(await page.locator('[data-faq="colors"]').evaluate(d=>d.open),true);
 await paragraph.locator('a').first().count();await page.locator('[data-faq="colors"] [data-phelp-concept]').click();await page.waitForSelector('[data-psec="concept"][open]');await page.goBack();await page.waitForSelector('#pQuickAnswers[open]');await page.locator('#pHelpBack').click();await page.waitForSelector('[data-parent-quest="round"][open]');assert.ok(Math.abs(await page.evaluate(()=>scrollY)-y)<5);assert.equal(await page.evaluate(()=>window.__fixModern.selected()),selected);
 await page.locator('[data-ppreview="round"]').click();await page.goBack();await page.waitForSelector('[data-parent-quest="round"][open]');await page.goForward();await page.waitForSelector('#play:not([hidden])');await page.locator('#quitBtn').click();await page.waitForSelector('[data-parent-quest="round"][open]');assert.equal(await page.locator('[data-parent-quest="round"] .pbasis').evaluate(d=>d.open),true);
 await page.locator('#pHelp').click();await expand(page,'#pFirstSteps');await page.locator('#pFirstSteps [data-help-go="backup"]').click();await page.waitForSelector('[data-psec="backup"][open]');await page.goBack();await page.waitForSelector('#pFirstSteps[open]');await page.goForward();await page.waitForSelector('[data-psec="backup"][open]');
 await page.evaluate(()=>location.hash='#eltern/kapitel/administration');await page.waitForFunction(()=>location.hash.endsWith('administration'));assert.equal(await page.locator('[data-psec="administration"]').count(),0);assert.equal(await page.evaluate(()=>window.__fixModern.selected()),selected);assert.deepEqual(errors,[]);
});
test('modern sync rejection runs through the actual reader to BQ-3002; a later sync keeps honest history',async t=>{
 const{page,errors,storage,otherLink}=await modern(t);const access=githubSpeicher({repo:REPO,token:TOKEN,basis:storage.basis}).geraet('d_SyntheticRejected');const parent=await page.evaluate(()=>window.__fixModern.kontoIch().kennung);
 assert.equal(await page.locator('[data-sync-details]').count(),0);
 const area='person:'+parent;await access.put(area,'d_SyntheticRejected',{nr:1,inhalt:{v:1,kv:1,eintraege:[{id:'e_bad',iv:'AAAA',ct:'AAAA'}]}});
 await page.evaluate(()=>window.__fixModern.kontoAbgleich());await page.waitForSelector('[data-sync-details]');
 const rejection=await page.evaluate(()=>JSON.parse(localStorage.getItem('bq_abgleichVerworfen')));assert.ok(rejection.some(x=>x.grund==='entschluesseln'&&x.bereich===area&&x.am));
 await page.locator('[data-sync-details]').click();await page.waitForSelector('[data-issue="BQ-3002"][open]');const issue=page.locator('[data-issue="BQ-3002"]');assert.match(await issue.innerText(),/could not be decrypted|nicht entschlüsselt/);assert.match(await issue.innerText(),/unknown|unbekannt/);assert.equal(await issue.locator('button').count(),0);
 const shown=await issue.textContent();assert.ok(!shown.includes(TOKEN));assert.ok(!shown.includes('Synthetic Child'));assert.ok(!shown.includes('AAAA'));
 await page.evaluate(()=>window.__fixModern.kontoAbgleich());assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq_abgleichVerworfen'))),rejection);
 await page.reload();await page.waitForSelector('#parentClose');await page.locator('[data-sync-details]').click();await page.waitForSelector('[data-issue="BQ-3002"][open]');assert.match(await page.locator('[data-issue="BQ-3002"]').innerText(),/Saved history|Gespeicherter Verlauf/);
 await page.locator('#parentClose').click();await page.goto(otherLink);await register(page);await page.locator('#recGo').click();await page.locator('#welcomeGo').click();await page.waitForSelector('#parentClose');assert.equal(await page.locator('[data-sync-details]').count(),0,'other actual parent has no access to the first parent’s diagnostic');
 await page.evaluate(()=>location.hash='#eltern/hilfe/BQ-3002');await page.waitForSelector('[data-issue="BQ-3002"][open]');assert.equal(await page.locator('.pdiag').count(),0,'direct route rechecks the current actor');assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq_abgleichVerworfen'))),rejection,'account switch does not erase the existing record');assert.deepEqual(errors,[]);
});
