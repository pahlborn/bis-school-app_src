// Real account registration and encrypted sync against the synthetic GitHub storage.
// Output contains only named checks/booleans/counts, never accounts, codes, keys or raw DOM.
import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {appServer,browserStarten,elternMenueAktion,elternSeite} from './app-hilfen.mjs';
import {githubNachbau} from './module/github-nachbau.mjs';
import {githubSpeicher} from '../src/module/github.mjs';
import {startcodeAusstellen,ersteAnmeldung} from '../src/module/konto.mjs';
import {anmEinladungslink} from '../src/module/anmeldung.mjs';
import {abgleichMitVerbindungen} from '../src/module/einladung.mjs';
const REPO='synthetic/display-names',TOKEN='github_pat_SYNTHETIC_'+'q8Rt'.repeat(10),PW='Puffin-Lake-Moss-4857';
let mock,server,browser,z,admin,starts;
before(async()=>{
 mock=await githubNachbau({token:TOKEN,repos:[REPO]});z=githubSpeicher({repo:REPO,token:TOKEN,basis:mock.basis}).geraet('d_fixture');
 const s=await startcodeAusstellen({zugang:z,art:'admin',anmeldename:'fixture.admin',now:Date.now()});admin=await ersteAnmeldung({zugang:z,code:s.code,passwort:PW,now:Date.now()});
 starts=[];for(const name of['fixture.parent.a','fixture.parent.b','fixture.teacher'])starts.push(await startcodeAusstellen({zugang:z,aussteller:admin,art:name.endsWith('teacher')?'teacher':'parent',anmeldename:name,displayName:'Shared adult',now:Date.now()}));
 server=await appServer({bauart:'test',anpassen:h=>h.replace('/*BQ_SPEICHER*/null',()=>JSON.stringify({art:'github',repo:REPO,wurzel:'',basis:mock.basis})).replace(/\}\)\(\);\s*<\/script>/,()=>`window.__display={parentAbmelden,kontoProfilSchreibbereit,kontoEigenerName,evPersonLog,kontoAbgleich,renderSheets,anmKindAnlegen,kontoZugang,kontoIch,kontoVerb,evKindLog,evPre,storeKey,anmElternEinladen,setLang,errors:()=>eventErrors,get parentAccess(){return parentAccess},get adultUser(){return adultUser}};})();</script>`)});browser=await browserStarten();
});
after(async()=>{await browser?.close();server?.close();await mock?.schliessen();});
async function device(){const ctx=await browser.newContext({viewport:{width:530,height:1000}});await ctx.route('**/*',r=>(r.request().url().startsWith(server.url)||r.request().url().startsWith(mock.basis))?r.continue():r.abort());await ctx.addInitScript(()=>{window.AudioContext=undefined;window.webkitAudioContext=undefined;});return{ctx,page:await ctx.newPage()};}
async function register(d,start){await d.page.goto(anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:start.anmeldename,code:start.code,fingerabdruck:start.fingerabdruck}));await d.page.locator('#kontoNeuForm').waitFor();await d.page.locator('#kontoNeuPw').fill(PW);await d.page.locator('#kontoNeuGo').click();await d.page.locator('#recGo').waitFor();await d.page.locator('#recGo').click();await d.page.locator('#welcomeGo').click();await d.page.locator('#pMenu').waitFor();await sync(d);}
async function sync(d){await d.page.evaluate(async()=>{await window.__display.kontoAbgleich();});}
async function login(d,name){if(!await d.page.locator('#roleAdult').isVisible()){await d.page.goto(anmEinladungslink(server.url,{zugang:TOKEN}));}await d.page.locator('#roleAdult').click();await d.page.locator('#loginUser').fill(name);await d.page.locator('#loginPw').fill(PW);await d.page.locator('#loginGo').click();await d.page.locator('#pMenu').waitFor();await sync(d);}
async function profile(d,expected){
 const p=d.page;
 if(await p.locator('#kMeinProfilForm').isVisible()){
   await p.locator('#kBack').click();
   await p.locator('#kMeinProfilForm').waitFor({state:'hidden'});
 }
 await elternMenueAktion(p,'#kMeinProfil');
 await p.locator('#kPersonal').waitFor();
 const role=await p.evaluate(()=>__display.kontoIch().art);
 if(role==='parent'){
   assert.equal(await p.locator('#kOwnName').count(),0,'021 · no duplicate adult name under the child');
   assert.equal(await p.locator('.phdr .bq-parent-kid').isVisible(),true);
 }else{
   assert.equal(await p.locator('#kOwnName').isVisible(),true,'retain non-parent label');
 }
 const label=p.locator('#kPersonal small');
 if(expected!==undefined)assert.equal(await label.innerText(),expected);
 assert.equal(await label.locator('img').count(),0,'profile label is literal text');
 await p.locator('#kPersonal').click();
 await p.locator('#kDisplayName').waitFor();
}
async function save(d,value){await d.page.locator('#kDisplayName').fill(value);await d.page.locator('#kMeinProfilForm button[type=submit]').click();await d.page.waitForFunction(()=>!!document.querySelector('#kDisplayStatus')?.textContent);}
async function child(d,suffix){const qr=await d.page.evaluate(async suffix=>{const r=await window.__display.anmKindAnlegen({zugang:window.__display.kontoZugang(),ablage:localStorage,konto:window.__display.kontoIch(),anmeldename:'fixture.child.'+suffix,anzeigename:'Shared child',now:Date.now()});return{code:r.code};},suffix);const account=await ersteAnmeldung({zugang:z,code:qr.code,passwort:PW,now:Date.now()}),m=new Map(),ablage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v))},id='d_fixtureChild'+suffix;ablage.setItem('bq2_evDevice',JSON.stringify(id));const childSync=()=>abgleichMitVerbindungen({ablage,zugang:githubSpeicher({repo:REPO,token:TOKEN,basis:mock.basis}).geraet(id),konten:[account],now:Date.now(),heute:new Date().toISOString().slice(0,10)});await childSync();await sync(d);await childSync();}

test('Display labels: own profile, literal HTML, two families, two devices, account switch and all adult roles',async()=>{
 const A=await device(),B=await device(),A2=await device(),T=await device(),D=await device();
 await register(A,starts[0]);await register(B,starts[1]);
 await profile(A,'Shared adult');
 // End the no-child reading context before adding either confirmed child.
 await A.page.locator('#kBack').click();
 await A.page.locator('#kPersonal').waitFor();
 await elternSeite(A.page,'home');
 await child(A,'a');await child(B,'b');
 await A.page.locator('.phdr [data-selected-child]:not([data-selected-child=""])').waitFor();
 const snapshot=()=>A.page.evaluate(()=>{
   const {kontoVerb,kontoIch,evKindLog,evPre}=window.__display;
   return {connections:kontoVerb(kontoIch()),child:evKindLog(evPre()).stand(),scope:evPre()};
 });
 const sameAs=(before,after)=>Object.fromEntries(Object.keys(before).map(key=>[key,JSON.stringify(before[key])===JSON.stringify(after[key])]));
 const unchanged={connections:true,child:true,scope:true};
 const baseline=await snapshot();
 await profile(A);
 const beforeSave=await snapshot();
 assert.deepEqual(sameAs(baseline,beforeSave),unchanged,'opening the profile preserves the selected child and family');
 const literal='Admin <img src=x onerror=alert(1)> & "';await save(A,literal);
 await profile(A,literal);
 assert.equal(await A.page.locator('#kDisplayName').inputValue(),literal);
 assert.equal(await A.page.locator('#kMeinProfilForm img').count(),0,'HTML is literal text');
 const after=await snapshot();
 assert.deepEqual(sameAs(beforeSave,after),unchanged,'own edit leaves selected child and family untouched');
 await sync(A);await A2.page.goto(anmEinladungslink(server.url,{zugang:TOKEN}));await login(A2,starts[0].anmeldename);await profile(A2);
 assert.deepEqual(await Promise.all([A,A2].map(d=>d.page.evaluate(value=>({matches:window.__display.kontoEigenerName()===value,present:window.__display.evPersonLog(window.__display.kontoIch().kennung).liste().some(e=>e.type==='person_set'&&e.payload.field==='displayName'),reasons:window.__display.errors().length}),literal))),[{matches:true,present:true,reasons:0},{matches:true,present:true,reasons:0}],'second device fetches the actual encrypted own value');
 await save(A,'');await sync(A);await sync(A2);assert.equal(await A2.page.locator('#kDisplayName').inputValue(),'','clear travels to second device');
 await profile(A2,starts[0].anmeldename);
 await profile(B);assert.equal(await B.page.locator('#kDisplayName').evaluate(e=>e.value==='Shared adult'),true,'other family stays unchanged');
 await save(A,'Shared adult');await sync(A);await A.page.locator('#parentClose').click();await login(A,starts[1].anmeldename);await profile(A);
 assert.deepEqual(await A.page.evaluate(()=>({state:window.__display.kontoEigenerName()==='Shared adult',ui:document.querySelector('#kDisplayName')?.value==='Shared adult',account:window.__display.kontoIch().anmeldename==='fixture.parent.b',errors:window.__display.errors().length})),{state:true,ui:true,account:true,errors:0});
 // No account fallback: inject old device and child values, clear this account, revisit history.
 await save(A,'');await A.page.evaluate(()=>{localStorage.setItem('bq2_displayName',JSON.stringify('FOREIGN DEVICE LABEL'));localStorage.setItem(window.__display.storeKey('displayName'),JSON.stringify('FOREIGN CHILD LABEL'));});
 await A.page.goBack();await A.page.goForward();
 assert.equal(await A.page.evaluate(()=>document.querySelector('#aboutBody').textContent.includes('FOREIGN')),false,'back/forward never inherits an unrelated legacy label');
 await register(T,starts[2]);await profile(T);await save(T,'Admin');
 assert.equal(await T.page.evaluate(()=>window.__display.kontoIch().art==='teacher'&&window.__display.adultUser.admin!==true&&!!document.querySelector('#kDisplayName')&&!document.querySelector('#pProfileForm')),true,'privileged label grants no admin or child editing rights');
 await D.page.goto(anmEinladungslink(server.url,{zugang:TOKEN}));await login(D,admin.anmeldename);await profile(D);await save(D,'Shared adult');assert.equal(await D.page.locator('#kDisplayStatus').evaluate(e=>!!e.textContent),true,'admin can edit own display');
 // Actual ordinary parent invitation wrapper: optional label survives to recipient's own profile.
 await A.page.locator('#parentClose').click();await login(A,starts[0].anmeldename);
 const invited=await A.page.evaluate(async()=>{const r=await window.__display.anmElternEinladen({zugang:window.__display.kontoZugang(),ablage:localStorage,konto:window.__display.kontoIch(),anmeldename:'fixture.invited',anzeigename:'Invited label',now:Date.now()});return{anmeldename:r.anmeldename,code:r.code,fingerabdruck:r.fingerabdruck};});
 const I=await device();await register(I,invited);await profile(I);assert.equal(await I.page.locator('#kDisplayName').evaluate(e=>e.value==='Invited label'),true);await save(I,'');await sync(I);
 // Relevant viewport/theme/language inventory uses the genuine profile, no secret invitation view.
 if(process.env.BQ_DISPLAY_EVIDENCE){await mkdir(process.env.BQ_DISPLAY_EVIDENCE,{recursive:true});for(const width of[390,530,820])for(const dark of[false,true])for(const lang of['en','de']){
  await I.page.setViewportSize({width,height:1000});await I.page.emulateMedia({colorScheme:dark?'dark':'light'});await I.page.waitForFunction(d=>document.documentElement.dataset.theme===(d?'dark':'light'),dark);await I.page.evaluate(({dark,lang})=>{window.__display.setLang(lang);}, {dark,lang});
  if(!await I.page.locator('#kDisplayName').isVisible())await profile(I);
  assert.equal(await I.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'profile fits viewport');
  await I.page.screenshot({path:process.env.BQ_DISPLAY_EVIDENCE+`/profile-${width}-${dark?'dark':'light'}-${lang}.jpg`,type:'jpeg',quality:80,fullPage:false});
 }}
 // Children keep their actual existing profile fields; clearing the first name changes only its display fallback.
 const K=await device();await K.page.goto(anmEinladungslink(server.url,{zugang:TOKEN}));await K.page.locator('#roleStudent').click();await K.page.locator('#loginUser').fill('fixture.child.a');await K.page.locator('#loginPw').fill(PW);await K.page.locator('#loginGo').click();await K.page.locator('#home:not([hidden])').waitFor({timeout:30000});
 assert.equal(await K.page.locator('#profileName').evaluate(e=>e.textContent==='Shared child'),true);if(await K.page.locator('#greetSkip').isVisible())await K.page.locator('#greetSkip').click();await K.page.locator('#profileBtn').click();await K.page.locator('#pfName').fill('');await K.page.locator('#profileForm button[type=submit]').click();assert.equal(await K.page.locator('#profileName').evaluate(e=>e.textContent==='fixture.child.a'),true,'blank child name shows the unchanged user name');await K.page.locator('#profileBtn').click();assert.equal(await K.page.locator('#pfName').inputValue(),'','display fallback is never copied into the actual child profile');
 if(process.env.BQ_DISPLAY_EVIDENCE){await elternSeite(B.page,'family');await B.page.locator('#kElternEinladen').click();for(const width of[390,530,820])for(const dark of[false,true])for(const lang of['en','de']){
  await B.page.setViewportSize({width,height:1000});await B.page.emulateMedia({colorScheme:dark?'dark':'light'});await B.page.waitForFunction(d=>document.documentElement.dataset.theme===(d?'dark':'light'),dark);await B.page.evaluate(lang=>window.__display.setLang(lang),lang);
  assert.equal(await B.page.locator('#kElternDisplay').isVisible(),true);assert.equal(await B.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await B.page.screenshot({path:process.env.BQ_DISPLAY_EVIDENCE+`/parent-invite-${width}-${dark?'dark':'light'}-${lang}.jpg`,type:'jpeg',quality:80,fullPage:false});
 }}
 for(const d of[A,B,A2,T,D,I,K])await d.ctx.close();
});


test('Early profile save waits for actual own-device admission through delayed and offline startup',async()=>{
 const E=await device();let release,seen,online=false;const gate=new Promise(r=>release=r),blocked=new Promise(r=>seen=r);
 await E.ctx.route(mock.basis+'/**',async route=>{
  const ownKeys=decodeURIComponent(new URL(route.request().url()).pathname).includes('/keys/person:');
  if(ownKeys){seen();await gate;if(!online)return route.abort();}return route.continue();
 });
 await E.page.goto(anmEinladungslink(server.url,{zugang:TOKEN}));await E.page.locator('#roleAdult').click();await E.page.locator('#loginUser').fill(admin.anmeldename);await E.page.locator('#loginPw').fill(PW);await E.page.locator('#loginGo').click();
 await Promise.race([blocked,new Promise((_,reject)=>setTimeout(()=>reject(Error('synthetic own-sync gate was not reached')),10000))]);
 assert.equal(await E.page.evaluate(()=>window.__display.kontoProfilSchreibbereit()),false,'new device has no writing admission while transport is held');
 const earlyMenu=await E.page.locator('#pMenu').isVisible();
 if(earlyMenu){await profile(E);await E.page.locator('#kDisplayName').fill('');assert.equal(await E.page.locator('#kMeinProfilForm [type=submit]').isDisabled(),true);await E.page.locator('#kDisplayName').press('Enter');assert.equal(await E.page.locator('#kDisplayStatus').evaluate(e=>!/^(Saved\.|Gespeichert\.)$/.test(e.textContent)&&!!e.textContent),true,'clear is not falsely acknowledged while admission is pending');}
 release();await E.page.waitForTimeout(100);assert.equal(await E.page.evaluate(()=>window.__display.kontoProfilSchreibbereit()),false,'offline own-area read still gives no write permission');
 online=true;await sync(E);await E.page.locator('#pMenu').waitFor();if(!await E.page.locator('#kDisplayName').isVisible())await profile(E);
 await E.page.waitForFunction(()=>window.__display.kontoProfilSchreibbereit()&&!document.querySelector('#kMeinProfilForm [type=submit]')?.disabled);
 await save(E,'');await sync(E);
 const second=await device();await second.page.goto(anmEinladungslink(server.url,{zugang:TOKEN}));await login(second,admin.anmeldename);await profile(second);
 assert.equal(await second.page.locator('#kDisplayName').inputValue(),'','explicit post-admission clear reaches another real device');
 assert.equal(await second.page.evaluate(()=>window.__display.errors().length===0),true);
 await E.ctx.close();await second.ctx.close();
});


test('Late initial-profile IDB callback cannot restore keys after logout and account switch',async()=>{
 const first=await startcodeAusstellen({zugang:z,aussteller:admin,art:'parent',anmeldename:'fixture.race.a',displayName:'Shared adult',now:Date.now()}),second=await startcodeAusstellen({zugang:z,aussteller:admin,art:'parent',anmeldename:'fixture.race.b',now:Date.now()});
 await ersteAnmeldung({zugang:z,code:second.code,passwort:PW,now:Date.now()});const E=await device();
 // The independently discovered regression is exercised with a real native DB-open callback held at its boundary.
 await E.ctx.addInitScript(()=>{const native=indexedDB.open.bind(indexedDB);let held=false;indexedDB.open=(...args)=>{const target=!held&&new Error().stack.includes('kontoInitialnamen'),request=native(...args);if(target){held=true;Object.defineProperty(request,'onsuccess',{configurable:true,set(handler){request.addEventListener('success',event=>{window.__initialHeld=true;window.__releaseInitial=()=>handler.call(request,event);},{once:true});}});}return request;};});
 await E.page.goto(anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:first.anmeldename,code:first.code,fingerabdruck:first.fingerabdruck}));await E.page.locator('#kontoNeuForm').waitFor();await E.page.locator('#kontoNeuPw').fill(PW);await E.page.locator('#kontoNeuGo').click();await E.page.locator('#recGo').waitFor();await E.page.locator('#recGo').click();await E.page.locator('#welcomeGo').click();await E.page.waitForFunction(()=>window.__initialHeld===true);
 const count=()=>E.page.evaluate(()=>new Promise((resolve,reject)=>{const r=indexedDB.open('bq2_konto',1);r.onerror=()=>reject(Error('synthetic count failed'));r.onsuccess=()=>{const q=r.result.transaction('schluessel').objectStore('schluessel').count();q.onsuccess=()=>{resolve(q.result);r.result.close();};};}));
 await E.page.evaluate(()=>window.__display.parentAbmelden());assert.equal(await count(),0,'logout removes the initial account keys');
 await login(E,second.anmeldename);assert.equal(await count(),1,'only the next account is persisted');await E.page.evaluate(()=>window.__releaseInitial());await E.page.waitForTimeout(100);
 assert.equal(await count(),1,'the aborted initial operation cannot restore logged-out account keys');await profile(E,'fixture.race.b');await E.ctx.close();
});
