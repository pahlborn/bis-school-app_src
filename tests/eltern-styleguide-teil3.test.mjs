import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {styledFixture} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';
import {invertTeil3File,teil3Pin} from './eltern-styleguide-teil3-inversen.mjs';
import {invertLieferung6Source} from './lieferung6-hilfen.mjs';
const raw=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const grantState=p=>p.evaluate(async()=>{const state=JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k=>k.endsWith('__grants')||k.endsWith('__grantlog')||k.endsWith('__events')).sort().map(k=>[k,localStorage.getItem(k)])));return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(state)))).map(n=>n.toString(16).padStart(2,'0')).join('');});
test('Teil3 real overview → grant form → Cancel/Back never writes grant or event data',async t=>{
 const f=await styledFixture(t),p=f.page;
 await elternSeite(p,'grants');
 for(const lang of ['en','de']){
  await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  assert.equal(await p.locator('#pGrantForm').count(),0,'overview has no grant form');
  const before=await grantState(p);
  await p.locator('[data-grant-form]').click();await p.locator('#pGrantForm').waitFor();
  assert.equal(await p.locator('[data-grant-form]').count(),0,'form has no overview action');
  assert.equal(await p.locator('[data-native-check="pGrantLearn"]').isDisabled(),true);
  assert.equal(await p.locator('[data-native-check="pGrantLearn"]').getAttribute('aria-checked'),'true');assert.equal(await p.locator('#pGrantSchool').isChecked(),false);assert.equal(await p.locator('#pGrantForm > strong').textContent(),lang==='en'?'What the person can see':'Was die Person sehen darf');assert.equal(await p.locator('[data-native-check="pGrantSchool"] .bq-muted').textContent(),lang==='en'?'· imported assessments from the teacher':'· die übernommenen Bewertungen der Lehrkraft');assert.equal(await p.locator('[data-native-check="pGrantLearn"] .bq-muted').textContent(),lang==='en'?'· always included':'· immer dabei');assert.doesNotMatch(await p.locator('[data-native-check="pGrantSchool"]').getAttribute('aria-label'),/[<>]/);
  assert.doesNotMatch(await p.locator('#pGrantForm').innerText(),/Nur Lehrkräfte|Only teachers/);
  await p.locator('#pGrantWho').fill('synthetic-unavailable');await p.locator('#pGrantDays').fill('90');
  await p.locator('[data-native-check="pGrantSchool"]').check();
  await p.locator('#pGrantForm button[type="submit"]').click();
  assert.match(await p.locator('#pGrantMsg').innerText(),lang==='en'?/not available/:/nicht für eine Freigabe verfügbar/);
  assert.equal(await grantState(p),before,'unavailable recipient writes nothing');
  await p.locator('#pGrantForm [data-grant-cancel]').click();await p.locator('[data-grant-form]').waitFor();
  assert.equal(await p.locator('#pGrantForm').count(),0);assert.equal(await grantState(p),before,'Cancel writes nothing');
  await p.locator('[data-grant-form]').click();await p.locator('#pGrantWho').fill('synthetic-discarded');
  await p.locator('[data-grant-cancel]').first().click();await p.locator('[data-grant-form]').waitFor();
  assert.equal(await grantState(p),before,'Back writes nothing');
  await p.locator('[data-grant-form]').click();assert.equal(await p.locator('#pGrantWho').inputValue(),'','discarded form is fresh');
  await p.goBack();await p.locator('[data-grant-form]').waitFor();assert.equal(await grantState(p),before,'browser Back writes nothing');
 }
 assert.deepEqual(f.errors,[]);
});
test('Teil3 exact additive inverse restores baseline and rejects old combined structure, changed permission sinks and protected neighbors',()=>{
 const base=execFileSync('git',['show',teil3Pin.baseline+':index.html'],{cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6});
 assert.ok(raw.includes("de?'So spannend dürfen sie höchstens sein:':'Stories may be at most:'"),'exact Guide6 German story-limit slot and retained English');assert.ok(!raw.includes('Geschichten dürfen höchstens so spannend sein:'),'old German slot cannot return');
 assert.equal(invertTeil3File('index.html',raw),base);assert.doesNotThrow(()=>invertLieferung6Source(raw));
 for(const edit of teil3Pin.edits){const mutant=raw.replace(edit.after,()=>edit.after+'/* unauthorized */');assert.notEqual(mutant,raw);assert.throws(()=>invertLieferung6Source(mutant),assert.AssertionError,edit.name);}
 for(const point of ["parentRoute()?.detail!=='grant'",'function grantLog','function parentKidAccess','function applyRestore','function recordAnswer','function kontoAbgleich']){assert.ok(raw.includes(point));assert.throws(()=>invertLieferung6Source(raw.replace(point,point+'FORBIDDEN')),assert.AssertionError,point);}
 for(const folder of ['src/module/','styleguide/','docs/styleguide/'])assert.equal(execFileSync('git',['diff',teil3Pin.baseline,'--',folder],{cwd:new URL('../',import.meta.url),encoding:'utf8'}),'');
});

test('Teil3 full settings and focused frames use the executed Peter Guide card/body/summary recipes in all12 configurations',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');
 const {inspectPresentation,failures,expand}=await import('./paket-s-teil3-schritt1-hilfen.mjs');
 const f=await styledFixture(t),p=f.page,g=await part2Guide(t,p.context().browser());let frames=0;
 const properties=['display','gap','paddingTop','paddingBottom','paddingLeft','paddingRight','fontFamily','fontSize','fontWeight','lineHeight','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopColor','backgroundColor','color','borderRadius','boxShadow','marginTop','marginBottom'];
 const css=loc=>loc.evaluate((e,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(e)[k]])),properties);
 for(const width of[390,530,820])for(const lang of['de','en'])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:1100});await g.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await g.emulateMedia({colorScheme:theme});
  await g.locator('[name="theme"]').evaluate(e=>{e.value='system';e.dispatchEvent(new Event('input',{bubbles:true}));});
  await elternMenueAktion(p,'[data-plang="'+lang+'"]');await p.waitForFunction(theme=>document.documentElement.dataset.theme===theme,theme);await g.waitForFunction(theme=>document.documentElement.dataset.theme===theme,theme);
  for(const [scene,n]of[['settings',8],['family',7],['grants',10],['backup',11]]){
   await elternSeite(p,scene);const card=p.locator('[data-focused-setting]'),reference=g.locator('[data-bq-page="'+n+'"] [data-l2-step-key="'+n+'-1"] > .bq-card');
   const titles={settings:['Profil und Schule','Profile and school'],family:['👪 Familie','👪 Family'],grants:['Zugriff & Freigaben','Access & grants'],backup:['Sicherung & Daten','Backup & data']};assert.equal(await p.locator('#aboutBody > h1').evaluate(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim()),titles[scene][lang==='de'?0:1],'exact whole-frame title');const scope=await p.locator('#aboutBody > h1 + p').textContent();assert.equal(scope,scene==='family'?(lang==='de'?'gilt für alle Kinder und Geräte · nur mit Konto':'applies to all children and devices · account required'):(lang==='de'?'Einstellungen für Synthetic Child':'Settings for Synthetic Child')+(scene==='settings'?(lang==='de'?' › Persönliche Einstellungen':' › Personal settings'):scene==='grants'?(lang==='de'?' · nur mit Konto':' · account required'):''),'exact complete scope');if(scene==='grants')assert.equal(await card.locator(':scope > p').first().evaluate(e=>!e.classList.contains('bq-notice')&&!e.classList.contains('phow')),true,'Guide explanation is plain body prose');
   assert.equal(await card.count(),1);assert.equal(await card.evaluate(e=>e.matches('section.bq-card')&&e.parentElement.id==='aboutBody'),true,'ordinary full-frame canonical card');
   assert.equal(await card.locator(':scope > details > summary[hidden],:scope > .psec-body').count(),0,'no old hidden-summary/body composition');
   assert.deepEqual(await css(card),await css(reference),scene+' card includes actual padding/borders/typography/shadow');
   assert.deepEqual(failures(await inspectPresentation(p)),{targets:[],inline:[],text:[],closed:[],overflow:false,canvas:false},scene+' actual complete visible frame');frames++;
  }
  await elternMenueAktion(p,'#pSettings');await expand(p,'[data-psec="reminder"]');
  const pairs=[['#aboutBody > .bq-card:first-of-type','[data-bq-page="6"] > .bq-card:first-of-type'],['#pSettingsChildGroup','[data-bq-page="6"] > .bq-card:first-of-type > details'],['#pSettingsChildGroup > summary','[data-bq-page="6"] > .bq-card:first-of-type > details > summary'],['#pSettingsChildGroup > .bq-disclosure__body','[data-bq-page="6"] > .bq-card:first-of-type > details > .bq-disclosure__body'],['[data-psec="reminder"]','[data-bq-page="6"] [data-l4-id="6.1"]'],['[data-psec="reminder"] > .bq-disclosure__body','[data-bq-page="6"] [data-l4-id="6.1"] > .bq-disclosure__body']];
  await g.locator('[data-l4-id="6.1"]').evaluate(e=>e.open=true);
  for(const [a,b]of pairs)assert.deepEqual(await css(p.locator(a)),await css(g.locator(b)),'actual full settings ancestry slot '+a);
  assert.equal(await p.locator('#pSettingsChildGroup > .bq-disclosure__body > .psecs').count(),0,'Guide direct section ancestry');
  assert.equal(await p.locator('[data-extra-description]').count(),5,'all five switch descriptors');for(const action of await p.locator('[data-focus-setting="settings"]').all())assert.equal(await action.evaluate(e=>!e.classList.contains('bq-button--small')),true,'Guide6 normal Change');
  assert.equal(await p.locator('#reminderForm fieldset > .bq-actions > .bq-check').count(),7,'seven native backed day controls grouped as Guide');frames++;
 }
 t.diagnostic('Actual safe full-frame comparisons: '+frames+'; 390/530/820, DE/EN, Honey/light and dark; natural App max560 retained.');assert.deepEqual(f.errors,[]);
});

test('Teil3 direct reset asks before changing anything; Later/Back cancel without writes and real Yes retains one-use QR semantics',async t=>{
 const f=await styledFixture(t),p=f.page;await elternSeite(p,'family');
 for(const lang of['de','en']){
  await elternMenueAktion(p,'[data-plang="'+lang+'"]');const before=await grantState(p);
  await p.locator('[data-kneu]').click();await p.locator('#kNeuJa').waitFor();
  const frame=p.locator('[data-account-panel="frageneu"]');assert.equal(await frame.count(),1);assert.match(await frame.innerText(),lang==='en'?/The progress stays\./:/Der Lernstand bleibt erhalten\./);
  assert.doesNotMatch(await frame.innerText(),/Das Gerät ist entfernt|The device is removed/);
  assert.equal(await p.locator('#kQr,#kCode').count(),0,'no reset secret generated before Yes');assert.equal(await grantState(p),before);
  await p.locator('#kNeuSpaeter').click();await p.locator('[data-kneu]').waitFor();assert.equal(await grantState(p),before,'Later saves nothing');
  await p.locator('[data-kneu]').click();await p.locator('#kBack').click();await p.locator('[data-kneu]').waitFor();assert.equal(await grantState(p),before,'Back saves nothing');
 }
 await p.locator('[data-kneu]').click();await p.locator('#kNeuJa').click();await p.locator('#kQr svg').waitFor();
 assert.equal(await p.locator('#kCode').evaluate(e=>!!e.textContent.trim()),true,'actual generated secret checked privately, never exported');
 assert.equal(await p.locator('[data-account-panel="qr"]').evaluate(e=>/Works once|Gilt einmal/.test(e.innerText)),true);
 // No screenshot or DOM export: this actual product frame always shows the QR and code.
 await p.locator('#kQrFertig').click();assert.deepEqual(f.errors,[]);
});

test('Teil3 Page8 summary → separate profile/school editing cards → local Back discards inputs in all12 configurations',async t=>{
 const {profilBearbeiten}=await import('./app-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 for(const width of[390,530,820])for(const lang of['de','en'])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await elternSeite(p,'settings');await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  const card=p.locator('[data-focused-setting="settings"]');assert.equal(await card.locator(':scope > .bq-table-row').count(),1,'empty school has its own card, profile remains separately');const empty=p.locator('[data-school-empty-card]');assert.equal(await empty.count(),1);assert.deepEqual(await empty.locator(':scope > *').evaluateAll(xs=>xs.map(e=>e.tagName)),['H2','P','P','DIV']);assert.equal(await empty.locator('h2').textContent(),lang==='de'?'Schule und Klasse':'School and class');assert.equal(await empty.locator('#pSchoolLine').textContent(),lang==='de'?'Noch nicht eingetragen.':'Not entered yet.');assert.equal(await empty.locator('[data-profile-edit="school"]').evaluate(e=>!e.classList.contains('bq-button--small')),true,'full-size empty school edit action');assert.equal(await card.locator('#pProfileForm,#pSchoolForm,.pprofile-edit,.pschool-edit').count(),0,'summary contains rows and Change controls, no old inline editing arrangement');
  const before=await grantState(p);
  await profilBearbeiten(p,'profile');assert.equal(await card.locator(':scope > #pProfileForm').count(),1);assert.equal(await card.locator('#pSchoolForm').count(),0);assert.equal(await p.locator('#ppYear').count(),0);assert.equal(await p.locator('#ppDay').count(),1);assert.equal(await p.locator('#ppMonth').count(),1);assert.equal(await card.locator(':scope > .bq-flow-nav > [data-profile-back]').count(),1);
  if(width===390&&lang==='de'&&theme==='light')await p.locator('#pProfileForm').evaluate(e=>window.__part3OldProfile=e.cloneNode(true));
  await p.locator('#ppFirst').fill('Synthetic discarded profile');await p.locator('[data-profile-back]').click();await p.locator('[data-profile-edit="profile"]').waitFor();assert.equal(await grantState(p),before,'profile Back saves nothing');
  await profilBearbeiten(p,'school');assert.equal(await card.locator(':scope > #pSchoolForm').count(),1);assert.equal(await card.locator('#pProfileForm').count(),0);if(width===390&&lang==='de'&&theme==='light')await p.locator('#pSchoolForm').evaluate(e=>window.__part3OldSchool=e.cloneNode(true));await p.locator('#psClass').fill('Synthetic discarded class');await p.locator('[data-profile-back]').click();await p.locator('[data-profile-edit="school"]').waitFor();assert.equal(await grantState(p),before,'school Back saves nothing');if(width===390&&lang==='de'&&theme==='light'){await card.evaluate(e=>{window.__part3OldProfile.dataset.counterexample='';window.__part3OldSchool.dataset.counterexample='';e.append(window.__part3OldProfile,window.__part3OldSchool);});assert.notEqual(await card.locator('#pProfileForm,#pSchoolForm').count(),0,'the original combined form composition fails the summary predicate');await card.locator('[data-counterexample]').evaluateAll(xs=>xs.forEach(e=>e.remove()));assert.equal(await card.locator('#pProfileForm,#pSchoolForm').count(),0);}
  await profilBearbeiten(p,'profile');assert.notEqual(await p.locator('#ppFirst').inputValue(),'Synthetic discarded profile');await p.locator('[data-profile-back]').click();await profilBearbeiten(p,'school');assert.notEqual(await p.locator('#psClass').inputValue(),'Synthetic discarded class');await p.locator('[data-profile-back]').click();
 }
 assert.deepEqual(f.errors,[]);
});

test('Teil3 recovery has one real native form/action group; canonical natural host recipe and Save keeps live File/Later controls',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');let checked=0;
 const f=await styledFixture(t,{onRecoveryReady:async({page:p})=>{const g=await part2Guide(t,p.context().browser()),reference=g.locator('[data-l6-entry="11"] > section.bq-card > .bq-actions'),row=p.locator('#recForm > #recActions');await row.waitFor();
  const recipe=()=>row.locator(':scope > button').evaluateAll(xs=>xs.map(e=>[e.id,e.type]));assert.deepEqual(await recipe(),[['recSave','submit'],['recFile','button'],['recGo','button']]);
  for(const width of[390,530,820])for(const theme of['light','dark']){await p.setViewportSize({width,height:1100});await g.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await g.emulateMedia({colorScheme:theme});const paint=loc=>loc.evaluate(e=>Object.fromEntries(['display','flexWrap','alignItems','gap','paddingTop','paddingRight','paddingBottom','paddingLeft'].map(k=>[k,getComputedStyle(e)[k]])));assert.deepEqual(await paint(row),await paint(reference),'same actual group recipe, natural different host widths');const codePaint=loc=>loc.evaluate(e=>Object.fromEntries(['fontFamily','fontSize','letterSpacing','overflowWrap','backgroundColor','paddingTop','paddingRight','paddingBottom','paddingLeft','borderRadius'].map(k=>[k,getComputedStyle(e)[k]])));assert.deepEqual(await codePaint(p.locator('#recCode')),await codePaint(g.locator('[data-l6-entry="11"] > section.bq-card .bq-masked-code')),'actual visible value uses original shared code typography, no masking or export');assert.equal(await p.locator('#recCode').evaluate(e=>{const r=document.createRange();r.selectNodeContents(e);const selection=getSelection();selection.removeAllRanges();selection.addRange(r);const same=selection.toString()===e.textContent;selection.removeAllRanges();return same;}),true,'original actual value remains selectable');assert.equal(await row.evaluate(e=>{const r=e.getBoundingClientRect();return [...e.children].every(c=>{const b=c.getBoundingClientRect();return b.left>=r.left-.5&&b.right<=r.right+.5;});}),true);checked++;}
  await p.locator('#recGo').evaluate(e=>{const extra=document.createElement('div');extra.className='bq-actions';e.parentElement.parentElement.append(extra);extra.append(e);});assert.notDeepEqual(await recipe(),[['recSave','submit'],['recFile','button'],['recGo','button']],'old split action rows fail the complete group predicate');await p.locator('#recGo').evaluate(e=>{const extra=e.parentElement;document.querySelector('#recActions').append(e);extra.remove();});
  assert.equal(await p.locator('#recPw').getAttribute('type'),'password');assert.equal(await p.locator('#recPw').getAttribute('autocomplete'),'new-password');await p.locator('#recSave').click();await p.locator('#recForm').waitFor({state:'detached'});assert.equal(await p.locator('#recSave').count(),0);assert.equal(await p.locator('#recSaved').isVisible(),true);assert.equal(await p.locator('#recActions > #recFile').isVisible(),true);assert.equal(await p.locator('#recActions > #recGo').isVisible(),true);
 }});assert.equal(checked,6);assert.deepEqual(f.errors,[]);
});

test('Teil3 full family substeps retain the page shell, local Back inside the actual card, shared action groups and original real QR graphic',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');const f=await styledFixture(t),p=f.page,g=await part2Guide(t,p.context().browser());let frames=0;
 const properties=['display','gap','paddingTop','paddingRight','paddingBottom','paddingLeft','borderTopWidth','borderTopColor','borderRadius','backgroundColor','fontFamily','fontSize','color'];const paint=loc=>loc.evaluate((e,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(e)[k]])),properties);
 for(const width of[390,530,820])for(const lang of['de','en'])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:1100});await g.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await g.emulateMedia({colorScheme:theme});await elternSeite(p,'family');await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  for(const [trigger,state,step]of[['#kKindAnlegen','kind1',2],['#kElternEinladen','eltern',4],['[data-kexport]','export',8],['[data-kloesch]','loeschkind',9],['[data-kneu]','frageneu',6]]){
   let deletionBefore=null;
   await p.locator(trigger).click();const card=p.locator('[data-account-panel="'+state+'"]');await card.waitFor();assert.equal(await p.locator('#aboutBody > h1[data-account-title]').textContent(),lang==='de'?'👪 Familie':'👪 Family');assert.equal(await p.locator('[data-account-scope]').textContent(),lang==='de'?'gilt für alle Kinder und Geräte · nur mit Konto':'applies to all children and devices · account required');assert.equal(await card.locator(':scope > .bq-flow-nav > #kBack').count(),1);assert.equal(await card.locator(':scope > h2').count(),1);assert.equal(await p.locator('#aboutBody > h1.psubjtitle').count(),0,'old detached action h1 is absent');assert.deepEqual(await paint(card),await paint(g.locator('[data-bq-page="7"] [data-l2-step-key="7-'+step+'"] > .bq-card')),'complete real family card recipe');
   if(state==='loeschkind'){const before=deletionBefore=await grantState(p),field=p.locator('#kLoeschName'),go=p.locator('#kLoeschGo');assert.equal(await go.isDisabled(),true,'empty Delete starts disabled');await field.fill('wrong-child');assert.equal(await go.isDisabled(),true,'wrong Delete remains disabled');await p.locator('#kLoeschForm').evaluate(e=>e.requestSubmit());assert.equal(await p.locator('#kMsg').evaluate(e=>!!e.textContent),true,'original nonempty-wrong submit validator still runs');await field.fill(' SYNTHETIC-CHILD ');assert.equal(await go.isEnabled(),true,'existing normalization enables only the accepted user name');await field.fill('wrong-child');assert.equal(await go.isDisabled(),true,'changing away disables again');assert.equal(await grantState(p),before,'all invalid input/submits write no events/grants');}
   if(state==='frageneu')assert.equal(await card.locator(':scope > .bq-actions > #kNeuJa + #kNeuSpaeter').count(),1,'one actual Yes/Later group');await p.locator('#kBack').click();await p.locator('#kKindAnlegen').waitFor();if(deletionBefore!==null)assert.equal(await grantState(p),deletionBefore,'actual Delete Back writes no events/grants');frames++;
  }
 }
 await p.locator('#kElternEinladen').click();await p.locator('#kElternLogin').fill('synthetic-second');await p.locator('#kElternGo').click();await p.locator('#kQr svg').waitFor();const qrCard=p.locator('[data-account-panel="qr"]');assert.equal(await qrCard.locator(':scope > h2').count(),1);assert.equal(await qrCard.locator('.bq-qr-row > #kQr > svg').count(),1,'original actual scannable SVG, never a placeholder');assert.equal(await qrCard.locator('.bq-qr-placeholder').count(),0);assert.deepEqual(await qrCard.locator(':scope > .bq-actions > button').evaluateAll(xs=>xs.map(e=>e.id)),['kQrMail','kQrWeg','kQrFertig']);assert.equal(await p.locator('#kCode').evaluate(e=>e.textContent.trim().length>0),true,'private actual value only; no screenshot or value export');const codeStyle=loc=>loc.evaluate(e=>Object.fromEntries(['fontFamily','fontSize','letterSpacing','overflowWrap','backgroundColor','paddingTop','paddingRight','paddingBottom','paddingLeft'].map(k=>[k,getComputedStyle(e)[k]])));assert.deepEqual(await codeStyle(p.locator('#kCode')),await codeStyle(g.locator('[data-bq-page="7"] [data-l2-step-key="7-5"] .bq-masked-code')),'actual start code shares the original Guide recipe without masking the real value');assert.equal(await p.locator('#kQr svg').evaluate(e=>e.getBoundingClientRect().width>=260),true,'existing readable functional graphic size retained');await p.locator('#kQrFertig').click();assert.equal(frames,60);assert.deepEqual(f.errors,[]);
});

test('Teil3 retained admin invitation keeps its ordinary card, original fields and authorization context outside Family',async t=>{
 const {register}=await import('./paket3-schritt2-hilfen.mjs');const f=await styledFixture(t),admin=await f.newDevice(),a=admin.page;await a.goto(await f.roleLink('admin','synthetic-p3-admin'));await register(a);await a.locator('#recGo').click();await a.locator('#welcomeGo').click();await a.locator('#pMenu').waitFor();await elternMenueAktion(a,'#pAdmin');const d=a.locator('[data-admin="invite-parent"]');if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click();await a.locator('#kAdminElternEinladen').click();await a.locator('#kAdminForm').waitFor();
 assert.equal(await a.locator('[data-account-panel="adminEltern"]').evaluate(e=>e.matches('section.bq-card')&&e.querySelector(':scope > #kAdminForm')!==null),true,'original admin extra retains a complete ordinary card');assert.equal(await a.locator('[data-account-page="family"],[data-account-title]').count(),0,'no false Family ownership or context');assert.deepEqual(await a.locator('#kAdminForm input,#kAdminForm select').evaluateAll(xs=>xs.map(e=>e.id)),['kAdminLogin','kAdminDisplay','kAdminLang']);assert.equal(await a.locator('#kAdminForm select:not(#kAdminLang)').count(),0,'fixed parent role is not turned into a role selector');assert.equal(await a.locator('#kQr,#kCode').count(),0);await a.locator('#kBack').click();await a.locator('#kAdminElternEinladen').waitFor();assert.equal(await a.locator('#kQr,#kCode').count(),0,'Back issues no invitation');assert.deepEqual(admin.errors,[]);
});

test('Teil3 private device/renewal/real child QR recipes preserve actual payload, decoder readability and no-write validation',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');
 // Read-only instrumentation lives in the test fixture closure. Actual values/SVG/pixels
 // remain inside the browser; assertions and diagnostics receive booleans/dimensions only.
 const source=raw.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__part3Private={refresh:kontoQrStatus,async qr(){
  const b=kontoBlatt,svg=document.querySelector('#kQr svg'),panel=svg.closest('.bq-inset--panel'),r=svg.getBoundingClientRect(),pr=panel.getBoundingClientRect(),css=getComputedStyle(panel),text=new XMLSerializer().serializeToString(svg),n=Math.round(r.width),h=Math.round(r.height),url=URL.createObjectURL(new Blob([text],{type:'image/svg+xml'}));
  let decoded;try{const image=new Image();image.src=url;await image.decode();const canvas=document.createElement('canvas');canvas.width=n;canvas.height=h;const c=canvas.getContext('2d');c.drawImage(image,0,0,n,h);decoded=anmQrLesen(c.getImageData(0,0,n,h).data,n,h);}finally{URL.revokeObjectURL(url);}
  const expected=anmEinladungslink(location.href,{zugang:anmZugangscode(KONTO_SPEICHER,localStorage),anmeldename:b.login,code:b.code,fingerabdruck:b.fp});
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))).join(',');window.__part3QrDigest??=digest;
  return{width:r.width,height:r.height,contained:r.left>=pr.left+parseFloat(css.paddingLeft)-.1&&r.right<=pr.right-parseFloat(css.paddingRight)+.1&&r.top>=pr.top&&r.bottom<=pr.bottom,decodedMatchesActualLink:!!decoded&&decoded===expected,actualSvgUnchanged:digest===window.__part3QrDigest};
 },childCodeCopy(de){const b=kontoBlatt,p=document.querySelector('#kCode').parentElement,nodes=[...p.childNodes],first=nodes.slice(0,nodes.findIndex(n=>n.nodeName==='BR')).map(n=>n.textContent).join('');return first===(de?'Ohne Kamera: Benutzername '+b.login+' und Startcode '+b.code+' eintippen.':'Without a camera: type the user name '+b.login+' and start code '+b.code+'.');}};})();</script>`);
 const f=await styledFixture(t,{source}),p=f.page,g=await part2Guide(t,p.context().browser());
 const props=['fontFamily','fontSize','fontWeight','lineHeight','color','display','gap','paddingTop','paddingRight','paddingBottom','paddingLeft'],paint=l=>l.evaluate((e,props)=>Object.fromEntries(props.map(k=>[k,getComputedStyle(e)[k]])),props);
 for(const lang of['de','en']){
  await elternSeite(p,'devices');await elternMenueAktion(p,'[data-plang="'+lang+'"]');const before=await grantState(p);
  await p.locator('#kVerbindenQr').click();await p.locator('#kVerbLink').waitFor();
  assert.deepEqual(await paint(p.locator('label[for="kVerbLink"]')),await paint(g.locator('[data-l4-panel="device-connect"] label.bq-field')),'ordinary canonical readonly-link caption');assert.equal(await p.locator('#kVerbLink').evaluate(e=>e.readOnly&&e.autocomplete==='off'),true);await p.locator('#kBack').click();assert.equal(await grantState(p),before,'connection Back writes no events/grants');
  await p.locator('#kErneuern').click();const form=p.locator('#kErnForm');await form.waitFor();
  assert.deepEqual(await paint(p.locator('#kErnUse')),await paint(g.locator('[data-l4-panel="device-renew"] .bq-actions button').first()),'normal shared suggestion control');assert.equal(await p.locator('#kErnAnother').evaluate(e=>!e.classList.contains('small')&&!e.classList.contains('bq-button--small')),true);
  assert.deepEqual(await paint(form.locator('xpath=preceding-sibling::p[1]')),await paint(g.locator('[data-l4-panel="device-renew"] > p').first()),'plain renewal explanation');
  assert.equal(await p.locator('#kErnAlt').getAttribute('autocomplete'),'current-password');assert.equal(await p.locator('#kErnNeu1').getAttribute('autocomplete'),'new-password');await p.locator('#kErnAlt').fill(f.parentPassword);await p.locator('#kErnNeu1').fill('Synthetic-Private-Renewal-4271');await p.locator('#kErnNeu2').fill('Synthetic-Private-Different-4271');await p.locator('#kErnGo').click();assert.equal(await p.locator('#kMsg').evaluate(e=>e.classList.contains('bq-error-text')&&!!e.textContent),true,'real mismatch is a shared error');assert.equal(await p.locator('#recCode').count(),0,'mismatch never rotates credentials');assert.equal(await grantState(p),before,'mismatch writes no events/grants');await p.locator('#kBack').click();
 }
 await elternSeite(p,'family');await p.locator('#kKindAnlegen').click();await p.locator('#kKindName').fill('Synthetic Private');await p.locator('#kKindLogin').fill('synthetic-private');await p.locator('#kKindGo').click();await p.locator('#kQr svg').waitFor();
 assert.equal(await p.locator('[data-child-device-panels].bq-form-grid > .bq-inset--panel').count(),2,'prescribed canonical grid/insets retained');


 const qrMeasurements=[];for(const width of[390,530,820]){
  await p.setViewportSize({width,height:1100});const proof=await p.evaluate(()=>window.__part3Private.qr());qrMeasurements.push({viewport:width,...proof});assert.equal(proof.contained,true,'actual graphic stays inside its padded inset at '+width);assert.equal(proof.decodedMatchesActualLink,true,'actual client-size raster decodes to the actual live link at '+width);assert.equal(proof.actualSvgUnchanged,true,'resizing never changes the original SVG/payload');assert.ok(proof.width>=200&&Math.abs(proof.width-proof.height)<.1,'actual contained square stays at least200px');await p.evaluate(()=>window.__part3Private.refresh());assert.equal((await p.evaluate(()=>window.__part3Private.qr())).actualSvgUnchanged,true,'actual status refresh retains value and graphic');
 }
 t.diagnostic('Private actual-client QR decoding (no values/pixels exported): '+JSON.stringify(qrMeasurements));
 assert.deepEqual(await paint(p.locator('#kQrStatus')),await paint(g.locator('[data-l2-step-key="7-5"] .bq-card > p.bq-muted').last()),'real waiting stays muted');assert.equal(await p.locator('.bq-qr-row > p').evaluate(e=>!e.classList.contains('bq-muted')&&!/Ohne Kamera|Without a camera/.test(e.textContent)),true,'child row uses plain help, not the following no-camera paragraph');assert.equal(await p.locator('#kCode').evaluate(e=>/Ohne Kamera|Without a camera/.test(e.parentElement.textContent)),true);assert.equal(await p.locator('#kKindHier').evaluate(e=>e.parentElement.classList.contains('bq-flow-nav')&&!e.parentElement.previousElementSibling.classList.contains('bq-muted')&&e.parentElement.previousElementSibling.textContent.includes('Synthetic Private')),true,'named same-device explanation and canonical action');

 // Finish the actual one-use admission on another isolated device; do not synthesize success.
 const {anmEinladungslink}=await import('../src/module/anmeldung.mjs'),{register}=await import('./paket3-schritt2-hilfen.mjs');const code=(await p.locator('#kCode').textContent()).trim(),sibling=await f.newDevice();await sibling.page.goto(anmEinladungslink(f.baseUrl,{zugang:'synthetic-local-p3-fix-access',anmeldename:'synthetic-private',code,fingerabdruck:f.parentFingerprint}));await register(sibling.page);await sibling.page.locator('#home:not([hidden])').waitFor();await sibling.page.evaluate(()=>window.__step2.kontoAbgleich());await p.evaluate(()=>window.__step2.kontoAbgleich());await p.waitForFunction(()=>document.querySelector('#kQrStatus')?.classList.contains('bq-notice--success'));assert.equal(await p.locator('#kQrStatus').evaluate(e=>!!e.textContent&&e.textContent.includes('Synthetic Private')),true,'genuine first login alone earns the success notice');assert.equal(await p.locator('#kQrWeg').count(),0);
 for(const lang of['de','en']){await elternMenueAktion(p,'[data-plang="'+lang+'"]');assert.equal(await p.locator('.bq-qr-row > p').textContent(),lang==='de'?'Auf dem Gerät Ihres Kindes die Kamera auf den Code richten oder in Big Quest „📷 QR-Code scannen“ tippen.':'On your child’s device, point the camera at the code or tap “📷 Scan QR code” in Big Quest.');assert.equal(await p.evaluate(de=>window.__part3Private.childCodeCopy(de),lang==='de'),true,'actual escaped login/code form the exact no-camera sentence; no values exported');assert.equal(await p.locator('[data-child-password-helper]').textContent(),lang==='de'?'Wählen Sie zusammen ein Passwort.':'Choose a password together.');}
 assert.deepEqual(f.errors,[]);
});

test('Teil3 parent story choices use the executed Guide text spans while retaining native values, selection and child labels',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs'),{expand}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page,g=await part2Guide(t,p.context().browser());await elternMenueAktion(p,'#pSettings');await expand(p,'[data-psec="extras"]');const selected=await p.locator('#storyCap').inputValue(),guide=g.locator('[data-bq-page="6"] .bq-radio-group');
 const original={de:['🌙 gemütlich','⭐ ein bisschen spannend','⚡ abenteuerlich'],en:['🌙 cozy','⭐ a bit exciting','⚡ adventurous']};
 for(const lang of['de','en']){await elternMenueAktion(p,'[data-plang="'+lang+'"]');assert.equal(await p.locator('.bq-radio-group > legend').textContent(),lang==='de'?await guide.locator('legend').textContent():'Stories may be at most:');const text=await p.locator('.bq-radio-option > input[name="storyCapChoice"] + span').allTextContents();assert.deepEqual(text,lang==='de'?await guide.locator('.bq-radio-option > span').allTextContents():['cozy','a bit exciting','adventurous']);assert.deepEqual(await p.locator('[name="storyCapChoice"]').evaluateAll(xs=>xs.map(e=>e.value)),['1','2','3']);assert.equal(await p.locator('[name="storyCapChoice"]:checked').inputValue(),selected);assert.equal(await p.locator('#storyCap').inputValue(),selected);assert.deepEqual(await p.locator('#storyCap option').allTextContents(),original[lang],'hidden native select retains original labels and semantics');}
 assert.ok(raw.includes("const EXCITE={1:'🌙 cozy', 2:'⭐ a bit exciting', 3:'⚡ adventurous'};"));assert.ok(raw.includes("const EXCITE_DE={1:'🌙 gemütlich', 2:'⭐ ein bisschen spannend', 3:'⚡ abenteuerlich'};"));assert.deepEqual(f.errors,[]);
});

test('Teil3 actual grant log has one canonical marker closed/open and folds never write grant data',async t=>{
 const {register}=await import('./paket3-schritt2-hilfen.mjs'),{part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 await p.goto(await f.roleLink('teacher','synthetic-p3-teacher'));await register(p);await p.locator('#recGo').click();await p.locator('#welcomeGo').click();await p.locator('#pMenu').waitFor();await p.evaluate(password=>window.__p3.loginAs('synthetic-parent',password),f.parentPassword);await p.locator('#pMenu').waitFor();await elternSeite(p,'grants');await p.locator('[data-grant-form]').click();await p.locator('#pGrantWho').fill('synthetic-p3-teacher');await p.locator('#pGrantForm button[type="submit"]').click();const log=p.locator('.pgrantlog');await log.waitFor();const g=await part2Guide(t,p.context().browser()),reference=g.locator('[data-l2-step-key="10-1"] .bq-plain-disclosure'),before=await grantState(p);
 const markers=loc=>loc.locator(':scope > summary').evaluate(e=>{const shown=p=>!['none','normal','""',"''"].includes(getComputedStyle(e,p).content),spans=[...e.querySelectorAll('span[aria-hidden="true"]')].filter(s=>s.textContent==='›');return{count:spans.length+Number(shown('::after'))+Number(shown('::before')),after:shown('::after'),before:shown('::before'),spanCount:spans.length,transform:spans[0]?getComputedStyle(spans[0]).transform:null};});
 for(const open of[false,true,false]){for(const d of[log,reference])if(await d.evaluate(e=>e.open)!==open)await d.locator(':scope > summary').click();const actual=await markers(log);assert.equal(actual.count,1,'exactly one actual marker in each real fold state');assert.deepEqual(actual,await markers(reference),'same executed Guide plain-disclosure marker recipe');assert.equal(await grantState(p),before,'real log fold writes no grant/event data');}
 await log.evaluate(e=>e.classList.add('bq-disclosure'));assert.equal((await markers(log)).count,2,'the old inherited generic recipe is a failing counterexample');await log.evaluate(e=>e.classList.remove('bq-disclosure'));assert.equal((await markers(log)).count,1);assert.deepEqual(f.errors,[]);
});


test('Teil3 real restore success precedes its original once-only Undo action',async t=>{
 const f=await styledFixture(t),p=f.page;await elternSeite(p,'backup');
 const file=await p.evaluate(async()=>{const data=window.__p3.backupData(),audio=[],body={format:'bq-sicherung-1',child:window.__step2.selectedId(),createdAt:'2026-12-01T12:00:00Z',data,audio};body.sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify({data,audio}))))).map(n=>n.toString(16).padStart(2,'0')).join('');return JSON.stringify(body);}),before=await grantState(p);
 await p.locator('#pRestoreFile').setInputFiles({name:'synthetic-part3-backup.json',mimeType:'application/json',buffer:Buffer.from(file)});await p.locator('#pRestoreGo').waitFor();assert.equal(await grantState(p),before,'validated preview remains read only');await p.locator('#pRestoreGo').click();await p.locator('[data-restoreundo]').waitFor();
 const order=()=>p.locator('#pBackupMsg').evaluate(e=>e.classList.contains('bq-notice--success')&&!!(e.compareDocumentPosition(document.querySelector('[data-restoreundo]'))&Node.DOCUMENT_POSITION_FOLLOWING));assert.equal(await order(),true,'actual success notice before Undo matches Guide11 step4');
 await p.locator('#pBackupMsg').evaluate(e=>e.parentElement.append(e));assert.equal(await order(),false,'the original reversed order is rejected');await p.locator('#pBackupMsg').evaluate(e=>document.querySelector('[data-restoreundo]').parentElement.before(e));assert.equal(await order(),true);
 await p.locator('[data-restoreundo]').click();await p.locator('[data-restoreundo]').waitFor({state:'detached'});assert.equal(await p.locator('#pBackupMsg.bq-notice--success').isVisible(),true);const undone=await grantState(p);await p.evaluate(()=>window.__p3.undoRestore());assert.equal(await grantState(p),undone,'spent Undo cannot write again');assert.deepEqual(f.errors,[]);
});
