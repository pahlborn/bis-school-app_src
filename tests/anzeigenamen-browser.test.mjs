// Real account registration and encrypted sync against the synthetic GitHub storage.
// Output contains only named checks/booleans/counts, never accounts, codes, keys or raw DOM.
import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {appServer,browserStarten} from './app-hilfen.mjs';
import {githubNachbau} from './module/github-nachbau.mjs';
import {githubSpeicher} from '../src/module/github.mjs';
import {startcodeAusstellen,ersteAnmeldung} from '../src/module/konto.mjs';
import {anmEinladungslink} from '../src/module/anmeldung.mjs';
const REPO='synthetic/display-names',TOKEN='github_pat_SYNTHETIC_'+'q8Rt'.repeat(10),PW='Puffin-Lake-Moss-4857';
let mock,server,browser,z,admin,starts;
before(async()=>{
 mock=await githubNachbau({token:TOKEN,repos:[REPO]});z=githubSpeicher({repo:REPO,token:TOKEN,basis:mock.basis}).geraet('d_fixture');
 const s=await startcodeAusstellen({zugang:z,art:'admin',anmeldename:'fixture.admin',now:Date.now()});admin=await ersteAnmeldung({zugang:z,code:s.code,passwort:PW,now:Date.now()});
 starts=[];for(const name of['fixture.parent.a','fixture.parent.b','fixture.teacher'])starts.push(await startcodeAusstellen({zugang:z,aussteller:admin,art:name.endsWith('teacher')?'teacher':'parent',anmeldename:name,displayName:'Shared adult',now:Date.now()}));
 server=await appServer({bauart:'test',anpassen:h=>h.replace('/*BQ_SPEICHER*/null',()=>JSON.stringify({art:'github',repo:REPO,wurzel:'',basis:mock.basis})).replace(/\}\)\(\);\s*<\/script>/,()=>`window.__display={kontoEigenerName,evPersonLog,kontoAbgleich,renderSheets,anmKindAnlegen,kontoZugang,kontoIch,kontoVerb,evKindLog,evPre,storeKey,anmElternEinladen,setLang,errors:()=>eventErrors,get parentAccess(){return parentAccess},get adultUser(){return adultUser}};})();</script>`)});browser=await browserStarten();
});
after(async()=>{await browser?.close();server?.close();await mock?.schliessen();});
async function device(){const ctx=await browser.newContext({viewport:{width:530,height:1000}});await ctx.route('**/*',r=>(r.request().url().startsWith(server.url)||r.request().url().startsWith(mock.basis))?r.continue():r.abort());await ctx.addInitScript(()=>{window.AudioContext=undefined;window.webkitAudioContext=undefined;});return{ctx,page:await ctx.newPage()};}
async function register(d,start){await d.page.goto(anmEinladungslink(server.url,{zugang:TOKEN,anmeldename:start.anmeldename,code:start.code,fingerabdruck:start.fingerabdruck}));await d.page.locator('#kontoNeuForm').waitFor();await d.page.locator('#kontoNeuPw').fill(PW);await d.page.locator('#kontoNeuGo').click();await d.page.locator('#recGo').waitFor();await d.page.locator('#recGo').click();await d.page.locator('#welcomeGo').click();await d.page.locator('#pMenu').waitFor();await sync(d);}
async function sync(d){await d.page.evaluate(async()=>{await window.__display.kontoAbgleich();if(window.__display.parentAccess)window.__display.renderSheets();});}
async function login(d,name){if(!await d.page.locator('#roleAdult').isVisible()){await d.page.goto(anmEinladungslink(server.url,{zugang:TOKEN}));}await d.page.locator('#roleAdult').click();await d.page.locator('#loginUser').fill(name);await d.page.locator('#loginPw').fill(PW);await d.page.locator('#loginGo').click();await d.page.locator('#pMenu').waitFor();await sync(d);}
async function profile(d){await d.page.locator('#pMenu').click();await d.page.locator('#kMeinProfil').click();await d.page.locator('#kDisplayName').waitFor();}
async function save(d,value){await d.page.locator('#kDisplayName').fill(value);await d.page.locator('#kMeinProfilForm button[type=submit]').click();await d.page.waitForFunction(()=>!!document.querySelector('#kDisplayStatus')?.textContent);}
async function child(d,suffix){const qr=await d.page.evaluate(async suffix=>{const r=await window.__display.anmKindAnlegen({zugang:window.__display.kontoZugang(),ablage:localStorage,konto:window.__display.kontoIch(),anmeldename:'fixture.child.'+suffix,anzeigename:'Shared child',now:Date.now()});return{code:r.code};},suffix);await ersteAnmeldung({zugang:z,code:qr.code,passwort:PW,now:Date.now(),runden:1000});await sync(d);}

test('Display labels: own profile, literal HTML, two families, two devices, account switch and all adult roles',async()=>{
 const A=await device(),B=await device(),A2=await device(),T=await device(),D=await device();
 await register(A,starts[0]);await register(B,starts[1]);
 assert.equal(await A.page.locator('#kOwnName').evaluate(e=>e.textContent.startsWith('Shared adult')),true,'invitation label becomes an actual own account label');
 await child(A,'a');await child(B,'b');
 const baseline=await A.page.evaluate(()=>JSON.stringify({connections:window.__display.kontoVerb(window.__display.kontoIch()),child:window.__display.evKindLog(window.__display.evPre()).stand()}));
 await profile(A);const literal='Admin <img src=x onerror=alert(1)> & "';await save(A,literal);
 assert.equal(await A.page.locator('#kOwnName').evaluate((e,s)=>e.textContent.startsWith(s),literal),true);
 assert.equal(await A.page.locator('#kOwnName img').count(),0,'HTML is literal text');
 assert.equal(await A.page.evaluate(before=>JSON.stringify({connections:window.__display.kontoVerb(window.__display.kontoIch()),child:window.__display.evKindLog(window.__display.evPre()).stand()})===before,baseline),true,'own edit leaves selected child and family untouched');
 await sync(A);await A2.page.goto(anmEinladungslink(server.url,{zugang:TOKEN}));await login(A2,starts[0].anmeldename);await profile(A2);
 assert.deepEqual(await Promise.all([A,A2].map(d=>d.page.evaluate(value=>({matches:window.__display.kontoEigenerName()===value,present:window.__display.evPersonLog(window.__display.kontoIch().kennung).liste().some(e=>e.type==='person_set'&&e.payload.field==='displayName'),reasons:window.__display.errors().length}),literal))),[{matches:true,present:true,reasons:0},{matches:true,present:true,reasons:0}],'second device fetches the actual encrypted own value');
 await save(A,'');await sync(A);await sync(A2);assert.equal(await A2.page.locator('#kDisplayName').inputValue(),'','clear travels to second device');
 assert.equal(await A2.page.locator('#kOwnName').evaluate(e=>!e.textContent.includes('Shared adult')&&!e.textContent.includes('<img')),true);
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
  await I.page.setViewportSize({width,height:1000});await I.page.evaluate(({dark,lang})=>{document.documentElement.dataset.theme=dark?'dark':'light';window.__display.setLang(lang);}, {dark,lang});
  if(!await I.page.locator('#kDisplayName').isVisible())await profile(I);
  assert.equal(await I.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'profile fits viewport');
  await I.page.screenshot({path:process.env.BQ_DISPLAY_EVIDENCE+`/profile-${width}-${dark?'dark':'light'}-${lang}.jpg`,type:'jpeg',quality:80,fullPage:false});
 }}
 for(const d of[A,B,A2,T,D,I])await d.ctx.close();
});
