// Actual modern account directory, admission, encrypted storage reader and local sync.
// Synthetic accounts and an entirely local encrypted-storage transport; no provider requests.
import {appServer,browserStarten,elternSeite} from './app-hilfen.mjs';
import {githubNachbau} from './module/github-nachbau.mjs';import {githubSpeicher} from '../src/module/github.mjs';
import {startcodeAusstellen,ersteAnmeldung} from '../src/module/konto.mjs';import {anmEinladungslink} from '../src/module/anmeldung.mjs';import {keyFingerprint} from '../src/module/krypto.mjs';
const REPO='example/synthetic-p3-fix',TOKEN='synthetic-local-p3-fix-access';
export async function register(page){await page.locator('#kontoNeuUse').click();const password=await page.locator('#kontoNeuPw').inputValue();await page.locator('#kontoNeuGo').click();return password;}
export async function expand(page,s){const d=page.locator(s);if(!await d.evaluate(d=>d.open))await d.locator(':scope > summary').click();}
export async function modern(t){
 const storage=await githubNachbau({token:TOKEN,repos:[REPO]});t.after(()=>storage.schliessen());
 const access=githubSpeicher({repo:REPO,token:TOKEN,basis:storage.basis}).geraet('d_SyntheticFixTool');
 const code=await startcodeAusstellen({zugang:access,aussteller:null,anmeldename:'synthetic-admin',art:'admin',now:Date.now()});
 const admin=await ersteAnmeldung({zugang:access,code:code.code,passwort:'Synthetic-Admin-Fixture-1',now:Date.now()});
 const invite=await startcodeAusstellen({zugang:access,aussteller:admin,anmeldename:'synthetic-parent',art:'parent',now:Date.now()});
 const other=await startcodeAusstellen({zugang:access,aussteller:admin,anmeldename:'other-parent',art:'parent',now:Date.now()});
 const config=JSON.stringify({art:'github',repo:REPO,wurzel:'',basis:storage.basis});
 const server=await appServer({bauart:'test',anpassen:h=>h.replace('/*BQ_SPEICHER*/null',()=>config).replace(/\}\)\(\);\s*<\/script>/,()=>`window.__step2={kontoAbgleich,kontoIch,renderSheets,openAbout,openSubject,startRound,eventHook,roundState:()=>state,activeChild:()=>evAktivesKindId(),read:(k,d)=>store.get(k,d),isLocked,practiceData,focusTopics,manualSelection:()=>store.get('focusManual',[]),schoolEvaluationTarget,kontoKindIstBereit,kontoElternStart,parentAbmelden,loginDone,profiles:()=>kontoVerb(kontoIch()).kinder.map(c=>({id:c.id,name:kidRead({id:c.id},'name',''),lastName:kidRead({id:c.id},'lastName','')})),consent:()=>!!schoolEvaluationDraft?.consent,notice:()=>parentLoadNotice,loading:()=>parentLoading,selected:()=>viewedKid(),selectedId:()=>accByRef({user:viewedKid()})?.id,verb:()=>kontoVerb(kontoIch()),preview:()=>!!parentPreview};})();</script>`)});t.after(()=>server.close());
 const browser=await browserStarten();t.after(()=>browser.close());
 const device=async()=>{const ctx=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true,locale:'en-US'});await ctx.route('**/*',r=>[server.url,storage.basis].some(u=>r.request().url().startsWith(u))?r.continue():r.abort());const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>{errors.push(e.message);t.diagnostic('Actual page error: '+e.message);});return{ctx,page,errors};};
 const P=await device(),K=await device();
 await P.page.goto(anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:'synthetic-parent',code:invite.code,fingerabdruck:invite.fingerabdruck}));const parentPassword=await register(P.page);await P.page.locator('#recGo').click();await P.page.locator('#welcomeGo').click();await P.page.waitForSelector('#parentClose');
 await P.page.locator('#pSettings').click();if(!await P.page.locator('[data-psec="family"]').count())t.diagnostic(JSON.stringify({url:P.page.url(),text:await P.page.locator('#aboutBody').innerText(),errors:P.errors,who:await P.page.evaluate(()=>{const k=window.__step2.kontoIch();return k&&{art:k.art,kennung:k.kennung};})}));
 await elternSeite(P.page,'family');await P.page.locator('#kKindAnlegen').click();await P.page.locator('#kKindName').fill('Synthetic Child');await P.page.locator('#kKindWeiter').click();await P.page.waitForSelector('#kKindLogin');await P.page.goBack();await P.page.waitForSelector('#kKindName');await P.page.goForward();await P.page.waitForSelector('#kKindLogin');await P.page.locator('#kKindLogin').fill('synthetic-child');await P.page.locator('#kKindGo').click();await P.page.locator('#kQr svg').waitFor();
 const childCode=(await P.page.locator('#kCode').textContent()).trim();
 const pub=await P.page.evaluate(()=>new Promise((resolve,reject)=>{const d=indexedDB.open('bq2_konto',1);d.onerror=()=>reject(d.error);d.onsuccess=()=>{const r=d.result.transaction('schluessel').objectStore('schluessel').getAll();r.onsuccess=()=>{d.result.close();resolve(r.result[0].pub);};};}));
 await K.page.goto(anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:'synthetic-child',code:childCode,fingerabdruck:await keyFingerprint(pub)}));await register(K.page);await K.page.waitForSelector('#home:not([hidden])');
 await P.page.waitForFunction(()=>/signed in|ist angemeldet/.test(document.querySelector('#kQrStatus')?.textContent||''));await P.page.locator('#kQrFertig').click();
 await elternSeite(P.page,'home');return{...P,K,storage,access,parentPassword,newDevice:device,baseUrl:server.url,parentFingerprint:await keyFingerprint(pub),otherLink:anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:'other-parent',code:other.code,fingerabdruck:other.fingerabdruck})};
}
