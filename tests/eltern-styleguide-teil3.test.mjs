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
  assert.equal(await p.locator('[data-native-check="pGrantLearn"]').getAttribute('aria-checked'),'true');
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
 assert.equal(await p.locator('#kQr').locator('..').evaluate(e=>/Works once|Gilt einmal/.test(e.innerText)),true);
 // No screenshot or DOM export: this actual product frame always shows the QR and code.
 await p.locator('#kQrFertig').click();assert.deepEqual(f.errors,[]);
});

test('Teil3 Page8 summary → separate profile/school editing cards → local Back discards inputs in all12 configurations',async t=>{
 const {profilBearbeiten}=await import('./app-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 for(const width of[390,530,820])for(const lang of['de','en'])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await elternSeite(p,'settings');await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  const card=p.locator('[data-focused-setting="settings"]');assert.equal(await card.locator(':scope > .bq-table-row').count(),2);assert.equal(await card.locator('#pProfileForm,#pSchoolForm,.pprofile-edit,.pschool-edit').count(),0,'summary contains rows and Change controls, no old inline editing arrangement');
  const before=await grantState(p);
  await profilBearbeiten(p,'profile');assert.equal(await card.locator(':scope > #pProfileForm').count(),1);assert.equal(await card.locator('#pSchoolForm').count(),0);assert.equal(await p.locator('#ppYear').count(),0);assert.equal(await p.locator('#ppDay').count(),1);assert.equal(await p.locator('#ppMonth').count(),1);assert.equal(await card.locator(':scope > .bq-flow-nav > [data-profile-back]').count(),1);
  if(width===390&&lang==='de'&&theme==='light')await p.locator('#pProfileForm').evaluate(e=>window.__part3OldProfile=e.cloneNode(true));
  await p.locator('#ppFirst').fill('Synthetic discarded profile');await p.locator('[data-profile-back]').click();await p.locator('[data-profile-edit="profile"]').waitFor();assert.equal(await grantState(p),before,'profile Back saves nothing');
  await profilBearbeiten(p,'school');assert.equal(await card.locator(':scope > #pSchoolForm').count(),1);assert.equal(await card.locator('#pProfileForm').count(),0);if(width===390&&lang==='de'&&theme==='light')await p.locator('#pSchoolForm').evaluate(e=>window.__part3OldSchool=e.cloneNode(true));await p.locator('#psClass').fill('Synthetic discarded class');await p.locator('[data-profile-back]').click();await p.locator('[data-profile-edit="school"]').waitFor();assert.equal(await grantState(p),before,'school Back saves nothing');if(width===390&&lang==='de'&&theme==='light'){await card.evaluate(e=>{window.__part3OldProfile.dataset.counterexample='';window.__part3OldSchool.dataset.counterexample='';e.append(window.__part3OldProfile,window.__part3OldSchool);});assert.notEqual(await card.locator('#pProfileForm,#pSchoolForm').count(),0,'the original combined form composition fails the summary predicate');await card.locator('[data-counterexample]').evaluateAll(xs=>xs.forEach(e=>e.remove()));assert.equal(await card.locator('#pProfileForm,#pSchoolForm').count(),0);}
  await profilBearbeiten(p,'profile');assert.notEqual(await p.locator('#ppFirst').inputValue(),'Synthetic discarded profile');await p.locator('[data-profile-back]').click();await profilBearbeiten(p,'school');assert.notEqual(await p.locator('#psClass').inputValue(),'Synthetic discarded class');await p.locator('[data-profile-back]').click();
 }
 assert.deepEqual(f.errors,[]);
});
