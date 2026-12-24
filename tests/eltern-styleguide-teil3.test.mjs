import {invertC20File} from './eltern-styleguide-c20-inversen.mjs';
import {invertDisplayNameFile} from './anzeigenamen-inversen.mjs';
import {assertC20ProtectedGuide,invertC20GuideFile,c20GuidePin} from './eltern-styleguide-c20-guide-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {confirmed,cardProperties} from './d-u01-bestaetigung.mjs';
import {styledFixture} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';
import {invertTeil3File,teil3Pin} from './eltern-styleguide-teil3-inversen.mjs';
import {invertLieferung6Source} from './lieferung6-hilfen.mjs';
const raw=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const grantState=p=>p.evaluate(async()=>{const state=JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k=>k.endsWith('__grants')||k.endsWith('__grantlog')||k.endsWith('__events')).sort().map(k=>[k,localStorage.getItem(k)])));return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(state)))).map(n=>n.toString(16).padStart(2,'0')).join('');});
const inventoryControl=loc=>loc.evaluate(e=>Object.fromEntries(['display','fontFamily','fontSize','fontWeight','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','gap','minHeight','borderRadius','borderTopWidth','borderTopStyle','backgroundColor','color'].map(k=>[k,getComputedStyle(e)[k]])));
const inventoryGroup=loc=>loc.evaluate(e=>Object.fromEntries(['display','flexWrap','alignItems','justifyContent','gap'].map(k=>[k,getComputedStyle(e)[k]])));
const inventoryCaption=loc=>loc.evaluate(e=>{const s=getComputedStyle(e.querySelector(':scope > strong')||e);return Object.fromEntries(['fontFamily','fontSize','fontWeight','lineHeight','color'].map(k=>[k,s[k]]));});
async function inventoryPlainCaption(actual,reference){assert.deepEqual(await inventoryCaption(actual),await inventoryCaption(reference),'actual plain caption matches original Guide16/normal');assert.equal(await actual.evaluate(e=>e.classList.contains('bq-field')&&!e.classList.contains('bq-dialog-field')&&!e.querySelector(':scope > strong')),true);await actual.evaluate(e=>{const n=document.createElement('strong');n.dataset.inventoryCaption='';for(const text of [...e.childNodes])if(text.nodeType===3)n.append(text);e.prepend(n);e.classList.add('bq-dialog-field');});assert.notDeepEqual(await inventoryCaption(actual),await inventoryCaption(reference),'old dialog-caption variant is rejected');await actual.evaluate(e=>{const n=e.querySelector('[data-inventory-caption]');n.replaceWith(...n.childNodes);e.classList.remove('bq-dialog-field');});assert.deepEqual(await inventoryCaption(actual),await inventoryCaption(reference));}
async function inventoryPlainAction(actual,reference){assert.deepEqual(await inventoryControl(actual),await inventoryControl(reference),'actual normal one-action control matches Guide');const a=actual.locator('xpath=..'),r=reference.locator('xpath=..');assert.equal(await a.evaluate(e=>e.tagName==='DIV'&&e.classList.length===0),true,'required plain div');assert.deepEqual(await inventoryGroup(a),await inventoryGroup(r));await a.evaluate(e=>e.classList.add('bq-actions'));assert.notDeepEqual(await inventoryGroup(a),await inventoryGroup(r),'old flex-action wrapper is rejected');await a.evaluate(e=>e.classList.remove('bq-actions'));}
// 030, 032 · The older Stand 6 scenes remain the reference for their
// unchanged neighbours. R07.31 uses two secondary buttons in .bq-actions
// and a single secondary removal button. Reproduce just those component
// recipes on the Guide page, without changing its original controls.
// 83d1a7b9b1f79a6d044041b428943847f72f8f6f, R07.31, lines 3504, 3877, 3892, 3911.
async function deviceActionsR0731(guide){
  await guide.evaluate(()=>{
    if(document.querySelector('[data-reference-r0731]'))return;
    const target=document.createElement('section');
    target.dataset.referenceR0731='';
    target.className='bq';
    const button=text=>'<button type="button" class="bq-button bq-button--secondary">'+text+'</button>';
    // The disabled demo cannot model activation. Compare enabled control
    // styles and test the app's original behaviour independently.
    target.innerHTML='<div class="bq-actions">'+button('QR-Code anzeigen')+button('Link kopieren')+'</div><div>'+button('Entfernen')+'</div>';
    document.body.append(target);
  });
  return guide.locator('[data-reference-r0731]');
}
async function checkPair(page,guide){
  const group=page.locator('.bq-actions:has(> #kVerbCopy)');
  const reference=(await deviceActionsR0731(guide)).locator('.bq-actions');
  assert.deepEqual(await group.locator(':scope > *').evaluateAll(xs=>xs.map(e=>e.id)),['kVerbShow','kVerbCopy']);
  assert.deepEqual(await inventoryGroup(group),await inventoryGroup(reference));
  for(const [i,id] of ['kVerbShow','kVerbCopy'].entries()){
    const actual=page.locator('#'+id);
    assert.ok(await actual.isVisible()&&await actual.isEnabled());
    assert.ok(await actual.evaluate(e=>e.matches('button[type="button"].bq-button.bq-button--secondary:not(.bq-button--primary)')));
    assert.deepEqual(await inventoryControl(actual),await inventoryControl(reference.locator('button').nth(i)));
  }
  const wrapper=page.locator('#kVerbCopy').locator('xpath=..');
  await wrapper.evaluate(e=>e.classList.remove('bq-actions'));
  assert.notDeepEqual(await inventoryGroup(wrapper),await inventoryGroup(reference),'single plain wrapper rejected');
  await wrapper.evaluate(e=>e.classList.add('bq-actions'));
  assert.deepEqual(await inventoryGroup(wrapper),await inventoryGroup(reference));
}
// The frozen Part 3 fixture executes the shared card and control recipes.
// E3 (#451, 7d7666847e64fd4f66c3a56de94ac0d3755602b4) replaces disclosure
// ancestry and compact local Back controls with named pages and full-width rows.
const backReference=g=>g.locator('[data-l2-step-key="11-4"] > .bq-card > .bq-flow-nav > button');
const e3Back=(p,dialog=false)=>p.locator('.e8 > .bq-flow-nav > '+(dialog?'#kBack':'#pSetBack'));
async function checkRows(p,keys){
 const actual=await p.locator('.e8 .e8row').evaluateAll(rows=>rows.map(e=>{
  const style=getComputedStyle(e),arrow=getComputedStyle(e,'::after'),card=e.closest('.bq-card'),host=getComputedStyle(card);
  const width=card.clientWidth-parseFloat(host.paddingLeft)-parseFloat(host.paddingRight);
  return [e.dataset.e8,Math.abs(e.getBoundingClientRect().width-width)<1,style.display,style.gap,style.padding,style.minHeight,
   style.fontWeight,style.borderRadius,style.borderBottomWidth,arrow.width,arrow.height,arrow.borderTopWidth,arrow.borderRightWidth,arrow.marginRight,arrow.flexShrink];
 }));
 const expected=keys.map((group)=>group.map((key,i)=>[key,true,'flex','12px','13px 5px','48px','650','0px',
  i===group.length-1?'0px':'1px','7px','7px','2px','2px','7px','0'])).flat();
 assert.deepEqual(actual,expected,'E3 rows fill the card with aligned arrows and full separators except on the last row');
}
test('Teil3 real overview → grant form → Cancel/Back never writes grant or event data',async t=>{
 const f=await styledFixture(t),p=f.page;const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs'),g=await part2Guide(t,p.context().browser()),backPaint=loc=>loc.evaluate(e=>Object.fromEntries(['display','fontFamily','fontSize','fontWeight','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','gap','minHeight','borderRadius','borderTopWidth','borderTopStyle','backgroundColor','color'].map(k=>[k,getComputedStyle(e)[k]])));
 await elternSeite(p,'grants');
 for(const lang of ['en','de']){
  await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  assert.equal(await p.locator('#pGrantForm').count(),0,'overview has no grant form');
  const before=await grantState(p);
  await p.locator('[data-grant-form]').click();await p.locator('#pGrantForm').waitFor();
  assert.equal(await p.locator('[data-grant-form]').count(),0,'form has no overview action');
  const topBack=e3Back(p),referenceBack=backReference(g);
  assert.equal(await topBack.count(),1);
  assert.equal(await p.locator('[data-grant-cancel]').count(),1,'only the bottom Cancel remains inside the card');
  for(const width of[390,530,820])for(const mode of['light','dark']){
   await p.setViewportSize({width,height:1100});await g.setViewportSize({width,height:1100});
   await p.emulateMedia({colorScheme:mode});await g.emulateMedia({colorScheme:mode});
   await Promise.all([p,g].map(page=>page.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode)));
   assert.deepEqual(await backPaint(topBack),await backPaint(referenceBack),'E3 Back uses the normal secondary action recipe');
  }
  assert.equal(await p.locator('#pGrantForm [data-grant-cancel]').evaluate(e=>e.classList.contains('bq-button--small')),false,'bottom Cancel remains normal');
  await topBack.evaluate(e=>e.classList.add('bq-button--small'));
  assert.notDeepEqual(await backPaint(topBack),await backPaint(referenceBack),'superseded compact Back is rejected');
  await topBack.evaluate(e=>e.classList.remove('bq-button--small'));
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
  await topBack.click();await p.locator('[data-grant-form]').waitFor();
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
 const part3Raw=invertC20File('index.html',raw);
 for(const edit of teil3Pin.edits){const mutant=part3Raw.replace(edit.after,()=>edit.after+'/* unauthorized */');assert.notEqual(mutant,part3Raw);assert.throws(()=>invertLieferung6Source(mutant),assert.AssertionError,edit.name);}
 for(const point of ["parentRoute()?.detail!=='grant'",'function grantLog','function parentKidAccess','function applyRestore','function recordAnswer','function kontoAbgleich']){assert.ok(raw.includes(point));assert.throws(()=>invertLieferung6Source(raw.replace(point,point+'FORBIDDEN')),assert.AssertionError,point);}
 assertC20ProtectedGuide(new URL('../',import.meta.url),teil3Pin.baseline);
 const root=new URL('../',import.meta.url);
 const displayModules=['src/module/ableitung.mjs','src/module/anmeldung.mjs','src/module/ansichtszustand.mjs','src/module/einladung.mjs','src/module/ereignisse.mjs','src/module/geraeteabgleich.mjs','src/module/github.mjs','src/module/inhaltsfeedback.mjs','src/module/kinddaten.mjs','src/module/konto.mjs','src/module/lesen.mjs','src/module/parent-loading.mjs','src/module/tagesinhalte.mjs'];assert.deepEqual(execFileSync('git',['diff',teil3Pin.baseline,'--name-only','--','src/module/'],{cwd:root,encoding:'utf8'}).trim().split('\n').filter(Boolean),displayModules,'only the exactly pinned I04, N02, display-name, feedback, sync and daily-content modules');for(const file of displayModules)assert.equal(invertDisplayNameFile(file,readFileSync(new URL(file,root),'utf8')),execFileSync('git',['show',teil3Pin.baseline+':'+file],{cwd:root,encoding:'utf8'}),'every original module byte after only the exact authorized inverse');
 for(const [file,pin]of Object.entries(c20GuidePin.guideFiles)){
  const old=execFileSync('git',['show',teil3Pin.baseline+':'+file],{cwd:new URL('../',import.meta.url),encoding:'utf8'});assert.equal(invertC20GuideFile(file,old),old,'unchanged old Guide remains valid');let approved=old;
  for(const edit of pin.edits){assert.equal(approved.split(edit.before).length,2,'one exact original guide hunk');approved=approved.replace(edit.before,()=>edit.after);}
  assert.equal(invertC20GuideFile(file,approved),old,'only exact approved C20 Guide restores all old bytes');
  for(const edit of pin.edits){const mutant=approved.replace(edit.after,()=>edit.after+'/* unauthorized */');assert.ok(mutant!==approved);assert.throws(()=>invertC20GuideFile(file,mutant),assert.AssertionError,'unauthorized approved hunk rejected: '+file);}
  assert.throws(()=>invertC20GuideFile(file,approved+'/* unauthorized neighbor */'),assert.AssertionError,'unrelated guide neighbor rejected: '+file);
 }

});

test('Teil3 full settings and focused frames use the executed Peter Guide card/body/summary recipes in all12 configurations',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');
 const {inspectPresentation,failures}=await import('./paket-s-teil3-schritt1-hilfen.mjs');
 const f=await styledFixture(t),p=f.page,g=await part2Guide(t,p.context().browser());let frames=0;
 const properties=cardProperties;
 // Resolve and read the current card in one browser task. A detached handle
 // has an empty computed style, even if its replacement is rendered correctly.
 const css=loc=>loc.evaluate((e,keys)=>{
  if(!e.isConnected)throw Error('detached reference card');
  const style=getComputedStyle(e);
  return Object.fromEntries(keys.map(k=>[k,style[k]]));
 },properties);
 const actualCard=index=>p.evaluate(({keys,index})=>{
  const q=index===null?'[data-focused-setting]':'[data-settings-page="child"] > .bq-card';
  const e=document.querySelectorAll(q)[index??0],revision=window.__step2.syncRevision();
  if(!e?.isConnected||revision.state!=='bestaetigt'||revision.busy||revision.pending||
     document.querySelector('[data-sync-error],[data-sync-details]'))throw Error('unexpected settings frame '+JSON.stringify(revision));
  const style=getComputedStyle(e);
  return Object.fromEntries(keys.map(k=>[k,style[k]]));
 },{keys:properties,index});
 for(const width of[390,530,820])for(const lang of['de','en'])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:1100});await g.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await g.emulateMedia({colorScheme:theme});
  await g.locator('[name="theme"]').evaluate(e=>{e.value='system';e.dispatchEvent(new Event('input',{bubbles:true}));});
  await elternMenueAktion(p,'[data-plang="'+lang+'"]');await p.waitForFunction(theme=>document.documentElement.dataset.theme===theme,theme);await g.waitForFunction(theme=>document.documentElement.dataset.theme===theme,theme);
  await confirmed(p);
  for(const [scene,n]of[['settings',8],['family',7],['grants',10],['backup',11]]){
   await elternSeite(p,scene);const card=p.locator('[data-focused-setting]'),reference=g.locator('[data-bq-page="'+n+'"] [data-l2-step-key="'+n+'-1"] > .bq-card');
   const titles={settings:['Profil und Schule','Profile and school'],family:['Meine Familie','My family'],grants:['Zugriff und Freigaben','Access and grants'],backup:['Sicherung erstellen oder wiederherstellen','Create or restore a backup']};
   const title=p.locator('#aboutBody > .e8 > h1.e8head');
   assert.equal(await title.evaluate(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim()),titles[scene][lang==='de'?0:1],'E3 title');
   assert.equal(await title.evaluate(e=>e.nextElementSibling.matches('section.bq-card')),true,'no extra scope line');
   assert.equal(await e3Back(p).count(),1);
   const childTitle=lang==='de'?'Einstellungen für Synthetic Childs Bereich':'Settings for Synthetic Child';
   const destination=scene==='family'?(lang==='de'?'Übersicht':'Overview'):scene==='backup'?(lang==='de'?'Sicherung und Daten':'Backup and data'):childTitle;
   assert.equal(await e3Back(p).textContent(),'‹ '+destination,'explicit return destination');
   if(scene==='grants')assert.equal(await card.locator(':scope > p + .bq-flow-nav:has([data-grant-form]) + p.bq-muted').count(),1,'status, grant action, then explanation');
   if(scene==='family')await checkRows(p,[['mitglieder','hinzu','einladen','offen']]);
   assert.equal(await card.count(),1);
   assert.equal(await card.evaluate(e=>e.matches('section.bq-card')&&e.parentElement.matches('#aboutBody > .e8.bq-stack')),true,'ordinary full-frame canonical card');
   assert.equal(await card.locator(':scope > details > summary[hidden],:scope > .psec-body').count(),0,'no old hidden-summary/body composition');
   assert.deepEqual(await actualCard(null),await css(reference),scene+' card includes actual padding/borders/typography/shadow');
   assert.deepEqual(failures(await inspectPresentation(p)),{targets:[],inline:[],text:[],closed:[],overflow:false,canvas:false},scene+' actual complete visible frame');frames++;
  }
  await elternMenueAktion(p,'#pSettings');
  assert.equal(await p.locator('#pSettingsChildGroup,#pSettingsFamilyGroup,[data-focus-setting]').count(),0);
  const groups=[['kind','extras','kalender','passwort','freigaben','sicherung'],['kindweg']];
  await checkRows(p,groups);
  const cards=p.locator('[data-settings-page="child"] > .bq-card');
  assert.equal(await cards.count(),2);
  assert.equal(await cards.last().locator(':scope > .e8del[data-kloesch]:only-child').count(),1,'deletion is in its own card');
  for(let i=0;i<2;i++)assert.deepEqual(await actualCard(i),await css(g.locator('[data-bq-page="6"] > .bq-card:first-of-type')),'canonical card');
  if(width===390&&lang==='de'&&theme==='light'){
   const narrow=p.locator('[data-e8="extras"]');
   await narrow.evaluate(e=>e.style.justifySelf='start');
   await assert.rejects(checkRows(p,groups),assert.AssertionError,'reject content-width rows and displaced arrows');
   await narrow.evaluate(e=>e.style.removeProperty('justify-self'));
   await checkRows(p,groups);
  }
  await elternSeite(p,'extras');
  assert.equal(await p.locator('[data-extra-description]').count(),5,'all five switch descriptors');
  await e3Back(p).click();await p.locator('[data-e8="kalender"]').click();
  assert.equal(await p.locator('#reminderForm fieldset > .bq-actions > .bq-check').count(),7,'seven native backed day controls grouped as Guide');frames++;
 }
 t.diagnostic('Actual safe full-frame comparisons: '+frames+'; 390/530/820, DE/EN, Honey/light and dark; natural App max560 retained.');assert.deepEqual(f.errors,[]);
});

test('Teil3 direct reset asks before changing anything; Later/Back cancel without writes and real Yes retains one-use QR semantics',async t=>{
 const f=await styledFixture(t),p=f.page;await elternMenueAktion(p,'#pSettings');await p.locator('[data-e8="passwort"]').click();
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
  await profilBearbeiten(p,'profile');assert.equal(await card.locator(':scope > #pProfileForm').count(),1);assert.equal(await card.locator('#pSchoolForm').count(),0);assert.equal(await p.locator('#ppYear').count(),0);assert.equal(await p.locator('#ppDay').count(),1);assert.equal(await p.locator('#ppMonth').count(),1);assert.equal(await e3Back(p).count(),1);assert.equal(await card.locator('[data-profile-back],#pSetBack').count(),0);
  if(width===390&&lang==='de'&&theme==='light')await p.locator('#pProfileForm').evaluate(e=>window.__part3OldProfile=e.cloneNode(true));
  await p.locator('#ppFirst').fill('Synthetic discarded profile');await e3Back(p).click();await p.locator('[data-profile-edit="profile"]').waitFor();await p.locator('[data-profile-edit="profile"]').waitFor();assert.equal(await grantState(p),before,'profile Back saves nothing');
  await profilBearbeiten(p,'school');assert.equal(await card.locator(':scope > #pSchoolForm').count(),1);assert.equal(await card.locator('#pProfileForm').count(),0);if(width===390&&lang==='de'&&theme==='light')await p.locator('#pSchoolForm').evaluate(e=>window.__part3OldSchool=e.cloneNode(true));await p.locator('#psClass').fill('Synthetic discarded class');await e3Back(p).click();await p.locator('[data-profile-edit="profile"]').waitFor();await p.locator('[data-profile-edit="school"]').waitFor();assert.equal(await grantState(p),before,'school Back saves nothing');if(width===390&&lang==='de'&&theme==='light'){await card.evaluate(e=>{window.__part3OldProfile.dataset.counterexample='';window.__part3OldSchool.dataset.counterexample='';e.append(window.__part3OldProfile,window.__part3OldSchool);});assert.notEqual(await card.locator('#pProfileForm,#pSchoolForm').count(),0,'the original combined form composition fails the summary predicate');await card.locator('[data-counterexample]').evaluateAll(xs=>xs.forEach(e=>e.remove()));assert.equal(await card.locator('#pProfileForm,#pSchoolForm').count(),0);}
  await profilBearbeiten(p,'profile');assert.notEqual(await p.locator('#ppFirst').inputValue(),'Synthetic discarded profile');await e3Back(p).click();await p.locator('[data-profile-edit="profile"]').waitFor();await profilBearbeiten(p,'school');assert.notEqual(await p.locator('#psClass').inputValue(),'Synthetic discarded class');await e3Back(p).click();await p.locator('[data-profile-edit="profile"]').waitFor();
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

test('Teil3 E3 family and child substeps retain their page shell, one Back above the title, shared action groups and original real QR graphic',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');const f=await styledFixture(t),p=f.page,g=await part2Guide(t,p.context().browser());let frames=0;
 const properties=['display','gap','paddingTop','paddingRight','paddingBottom','paddingLeft','borderTopWidth','borderTopColor','borderRadius','backgroundColor','fontFamily','fontSize','color'];const paint=loc=>loc.evaluate((e,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(e)[k]])),properties);
 for(const width of[390,530,820])for(const lang of['de','en'])for(const theme of['light','dark']){
  await p.setViewportSize({width,height:1100});await g.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:theme});await g.emulateMedia({colorScheme:theme});await elternSeite(p,'family');await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  for(const [trigger,state,step]of[['#kKindAnlegen','kind1',2],['#kElternEinladen','eltern',4],['[data-kexport]','export',8],['[data-kloesch]','loeschkind',9],['[data-kneu]','frageneu',6]]){
   let deletionBefore=null;
   const de=lang==='de';
   if(step<=4)await elternSeite(p,'family');
   else{
    await elternMenueAktion(p,'#pSettings');
    if(step===8)await p.locator('[data-e8="sicherung"]').click();
    if(step===6)await p.locator('[data-e8="passwort"]').click();
   }
   await p.locator(trigger).click();
   const card=p.locator('[data-account-panel="'+state+'"]');await card.waitFor();
   const titles={kind1:['Kind hinzufügen','Add a child'],eltern:['Zweiten Elternteil einladen','Invite a second parent'],
    export:['📄 Daten von Synthetic Child','📄 Data for Synthetic Child'],loeschkind:['Synthetic Childs Konto löschen?','Delete Synthetic Child’s account?'],
    frageneu:['Jetzt neues Passwort für Synthetic Child?','New password for Synthetic Child now?']};
   const target=step<=4?['Meine Familie','My family']:step===8?['Sicherung und Daten','Backup and data']:step===6?['Passwort ändern','Change password']:['Einstellungen für Synthetic Childs Bereich','Settings for Synthetic Child'];
   assert.equal(await p.locator('#aboutBody > .e8 > h1.e8head[data-account-title]').textContent(),titles[state][de?0:1]);
   assert.equal(await p.locator('[data-account-scope],h1.psubjtitle,.bq-card #kBack').count(),0);
   const back=e3Back(p,true),reference=backReference(g);
   assert.equal(await back.textContent(),'‹ '+target[de?0:1]);
   assert.deepEqual(await paint(back),await paint(reference),'E3 normal secondary Back');
   if(width===390&&de&&theme==='light'&&state==='kind1'){
    await back.evaluate(e=>e.classList.add('bq-button--small'));
    assert.notDeepEqual(await paint(back),await paint(reference),'compact Back fails the E3 recipe');
    await back.evaluate(e=>e.classList.remove('bq-button--small'));
   }
   assert.equal(await card.evaluate(e=>e.previousElementSibling.matches('h1.e8head')&&!e.querySelector(':scope > h2')),true);
   assert.deepEqual(await paint(card),await paint(g.locator('[data-bq-page="7"] [data-l2-step-key="7-'+step+'"] > .bq-card')),'complete real family card recipe');
   if(state==='loeschkind'){const before=deletionBefore=await grantState(p),field=p.locator('#kLoeschName'),go=p.locator('#kLoeschGo');assert.equal(await go.isDisabled(),true,'empty Delete starts disabled');await field.fill('wrong-child');assert.equal(await go.isDisabled(),true,'wrong Delete remains disabled');await p.locator('#kLoeschForm').evaluate(e=>e.requestSubmit());assert.equal(await p.locator('#kMsg').evaluate(e=>!!e.textContent),true,'original nonempty-wrong submit validator still runs');await field.fill(' SYNTHETIC-CHILD ');assert.equal(await go.isEnabled(),true,'existing normalization enables only the accepted user name');await field.fill('wrong-child');assert.equal(await go.isDisabled(),true,'changing away disables again');assert.equal(await grantState(p),before,'all invalid input/submits write no events/grants');}
   if(state==='frageneu')assert.equal(await card.locator(':scope > .bq-actions > #kNeuJa + #kNeuSpaeter').count(),1,'one actual Yes/Later group');await back.click();await p.locator(trigger).waitFor();if(deletionBefore!==null)assert.equal(await grantState(p),deletionBefore,'actual Delete Back writes no events/grants');frames++;
  }
 }
 await elternSeite(p,'family');await p.locator('#kElternEinladen').click();await p.locator('#kElternLogin').fill('synthetic-second');await p.locator('#kElternGo').click();await p.locator('#kQr svg').waitFor();const qrCard=p.locator('[data-account-panel="qr"]');assert.equal(await qrCard.evaluate(e=>e.previousElementSibling.matches('h1.e8head[data-account-title]')),true);assert.equal(await qrCard.locator('.bq-qr-row > #kQr > svg').count(),1,'original actual scannable SVG, never a placeholder');assert.equal(await qrCard.locator('.bq-qr-placeholder').count(),0);assert.deepEqual(await qrCard.locator(':scope > .bq-actions > button').evaluateAll(xs=>xs.map(e=>e.id)),['kQrMail','kQrWeg','kQrFertig']);assert.equal(await p.locator('#kCode').evaluate(e=>e.textContent.trim().length>0),true,'private actual value only; no screenshot or value export');const codeStyle=loc=>loc.evaluate(e=>Object.fromEntries(['fontFamily','fontSize','letterSpacing','overflowWrap','backgroundColor','paddingTop','paddingRight','paddingBottom','paddingLeft'].map(k=>[k,getComputedStyle(e)[k]])));assert.deepEqual(await codeStyle(p.locator('#kCode')),await codeStyle(g.locator('[data-bq-page="7"] [data-l2-step-key="7-5"] .bq-masked-code')),'actual start code shares the original Guide recipe without masking the real value');assert.equal(await p.locator('#kQr svg').evaluate(e=>e.getBoundingClientRect().width>=260),true,'existing readable functional graphic size retained');await p.locator('#kQrFertig').click();assert.equal(frames,60);assert.deepEqual(f.errors,[]);
});

test('Teil3 retained admin invitation keeps its ordinary card, original fields and authorization context outside Family',async t=>{
 const {register}=await import('./paket3-schritt2-hilfen.mjs');const f=await styledFixture(t),admin=await f.newDevice(),a=admin.page;await a.goto(await f.roleLink('admin','synthetic-p3-admin'));await register(a);await a.locator('#recGo').click();await a.locator('#welcomeGo').click();await a.locator('#pMenu').waitFor();await elternMenueAktion(a,'#pAdmin');const d=a.locator('[data-admin="invite-parent"]');if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click();await a.locator('#kAdminElternEinladen').click();await a.locator('#kAdminForm').waitFor();
 assert.equal(await a.locator('[data-account-panel="adminEltern"]').evaluate(e=>e.matches('section.bq-card')&&e.querySelector(':scope > #kAdminForm')!==null),true,'original admin extra retains a complete ordinary card');assert.equal(await a.locator('[data-account-page="family"],[data-account-title]').count(),0,'no false Family ownership or context');assert.deepEqual(await a.locator('#kAdminForm input,#kAdminForm select').evaluateAll(xs=>xs.map(e=>e.id)),['kAdminLogin','kAdminDisplay','kAdminLang']);assert.equal(await a.locator('#kAdminForm select:not(#kAdminLang)').count(),0,'fixed parent role is not turned into a role selector');assert.equal(await a.locator('#kQr,#kCode').count(),0);assert.equal(await a.locator('#kBack').evaluate(e=>e.classList.contains('bq-button--small')),false,'retained admin Back stays normal');await a.locator('#kBack').click();await a.locator('#kAdminElternEinladen').waitFor();assert.equal(await a.locator('#kQr,#kCode').count(),0,'Back issues no invitation');assert.deepEqual(admin.errors,[]);
});

test('Teil3 private device/renewal/real child QR recipes preserve actual payload, decoder readability and no-write validation',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');
 // Read-only instrumentation lives in the test fixture closure. Actual values/SVG/pixels
 // remain inside the browser; assertions and diagnostics receive booleans/dimensions only.
 const source=raw.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__part3Private={refresh:kontoQrStatus,deviceMatches(){
   const link=anmEinladungslink(location.href,{zugang:anmZugangscode(KONTO_SPEICHER,localStorage)});
   const ref=document.createElement('div');ref.innerHTML=anmQr(link,'');
   const path=document.querySelector('#kVerbQr svg path')?.getAttribute('d');
   return !!path&&document.querySelector('#kVerbLink').value===link&&path===ref.querySelector('svg path')?.getAttribute('d');
 },async qr(){
  const b=kontoBlatt,svg=document.querySelector('#kQr svg'),panel=svg.closest('.bq-inset--panel'),r=svg.getBoundingClientRect(),pr=panel.getBoundingClientRect(),css=getComputedStyle(panel),text=new XMLSerializer().serializeToString(svg),n=Math.round(r.width),h=Math.round(r.height),url=URL.createObjectURL(new Blob([text],{type:'image/svg+xml'}));
  let decoded;try{const image=new Image();image.src=url;await image.decode();const canvas=document.createElement('canvas');canvas.width=n;canvas.height=h;const c=canvas.getContext('2d');c.drawImage(image,0,0,n,h);decoded=anmQrLesen(c.getImageData(0,0,n,h).data,n,h);}finally{URL.revokeObjectURL(url);}
  const expected=anmEinladungslink(location.href,{zugang:anmZugangscode(KONTO_SPEICHER,localStorage),anmeldename:b.login,code:b.code,fingerabdruck:b.fp});
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))).join(',');window.__part3QrDigest??=digest;
  return{width:r.width,height:r.height,contained:r.left>=pr.left+parseFloat(css.paddingLeft)-.1&&r.right<=pr.right-parseFloat(css.paddingRight)+.1&&r.top>=pr.top&&r.bottom<=pr.bottom,decodedMatchesActualLink:!!decoded&&decoded===expected,actualSvgUnchanged:digest===window.__part3QrDigest};
 },childCodeCopy(de){const b=kontoBlatt,p=document.querySelector('#kCode').parentElement,nodes=[...p.childNodes],first=nodes.slice(0,nodes.findIndex(n=>n.nodeName==='BR')).map(n=>n.textContent).join('');return first===(de?'Ohne Kamera: Benutzername '+b.login+' und Startcode '+b.code+' eintippen.':'Without a camera: type the user name '+b.login+' and start code '+b.code+'.');}};})();</script>`);
 const f=await styledFixture(t,{source}),p=f.page,g=await part2Guide(t,p.context().browser());
 const backPaint=loc=>loc.evaluate(e=>Object.fromEntries(['display','fontFamily','fontSize','fontWeight','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','gap','minHeight','borderRadius','borderTopWidth','borderTopStyle','backgroundColor','color'].map(k=>[k,getComputedStyle(e)[k]]))),deviceBackProof=async panel=>{const section=g.locator('[data-l4-id="6.2"]');if(!await section.evaluate(e=>e.open))await section.locator(':scope > summary').click();await g.locator('[data-l4-open="'+panel+'"]').click();const reference=g.locator('[data-l4-panel="'+panel+'"] > div:first-child > button'),back=e3Back(p,true);
  assert.equal(await reference.isVisible(),true);
  const normal=backReference(g),nav=p.locator('#kBack').locator('xpath=..');
  assert.deepEqual(await backPaint(back),await backPaint(normal),'normal secondary Back');
  assert.deepEqual(await inventoryGroup(nav),await inventoryGroup(normal.locator('xpath=..')),'single E3 flow navigation group');
  await nav.evaluate(e=>e.classList.remove('bq-flow-nav'));
  assert.notDeepEqual(await inventoryGroup(nav),await inventoryGroup(normal.locator('xpath=..')),'superseded plain-div wrapper is rejected');
  await nav.evaluate(e=>e.classList.add('bq-flow-nav'));
  assert.deepEqual(await backPaint(back),await backPaint(normal));
  if(panel==='device-connect')await checkPair(p,g);else{for(const [i,id]of['kErnAlt','kErnNeu1','kErnNeu2'].entries()){await inventoryPlainCaption(p.locator('label[for="'+id+'"]'),g.locator('[data-l4-panel="device-renew"] > label.bq-field').nth(i));assert.equal(await p.locator('#'+id).getAttribute('type'),'password');assert.equal(await p.locator('#'+id).getAttribute('autocomplete'),i?'new-password':'current-password');assert.equal(await p.locator('#'+id).evaluate(e=>e.labels.length===1&&e.labels[0].htmlFor===e.id),true);}await inventoryPlainAction(p.locator('#kErnGo'),g.locator('[data-l4-panel="device-renew"] > div:last-child > button'));}await reference.click();};
 const props=['fontFamily','fontSize','fontWeight','lineHeight','color','display','gap','paddingTop','paddingRight','paddingBottom','paddingLeft'],paint=l=>l.evaluate((e,props)=>Object.fromEntries(props.map(k=>[k,getComputedStyle(e)[k]])),props);
 for(const lang of['de','en']){
  await elternSeite(p,'devices');await elternMenueAktion(p,'[data-plang="'+lang+'"]');const before=await grantState(p);
  await p.locator('#kVerbindenQr').click();await deviceBackProof('device-connect');assert.equal(await p.locator('#kBack').evaluate(e=>e.classList.contains('bq-button--small')),false,'Settings/device Back stays normal');assert.equal(await p.locator('#kVerbLink').isVisible(),false);
  assert.equal(await p.locator('#kVerbQr').isVisible(),false);
  assert.equal(await p.locator('#kVerbShow').innerText(),lang==='de'?'QR-Code anzeigen':'Show QR code');
  assert.equal(await p.locator('#kVerbCopy').innerText(),lang==='de'?'Link kopieren':'Copy link');
  const show=p.locator('#kVerbShow'),status=p.locator('#kVerbCopyStatus');
  assert.equal(await show.getAttribute('aria-expanded'),'false');
  assert.equal(await show.getAttribute('aria-controls'),'kVerbQr');
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
    writeText:async text=>{window.__copyMatches=!!text&&text===document.querySelector('#kVerbLink').value;}
  }}));
  await p.locator('#kVerbCopy').click();
  assert.equal(await status.innerText(),lang==='de'?'Link kopiert.':'Link copied.');
  assert.equal(await p.evaluate(()=>window.__copyMatches),true);
  assert.equal(await p.locator('#kVerbLink').isVisible(),false);
  assert.equal(await p.locator('#kVerbQr').isVisible(),false);
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}));
  await p.locator('#kVerbCopy').click();
  await p.locator('#kVerbLink').waitFor();
  assert.equal(await status.innerText(),lang==='de'?'Link ist markiert: Kopieren wählen.':'Link selected: choose Copy.');
  assert.ok(await p.locator('#kVerbLink').evaluate(e=>e===document.activeElement&&e.selectionStart===0&&e.selectionEnd===e.value.length));
  assert.equal(await p.locator('#kVerbQr').isVisible(),false);
  await p.locator('#kVerbShow').click();
  await p.locator('#kVerbQr svg').waitFor();
  assert.equal(await show.getAttribute('aria-expanded'),'true');
  assert.ok(await p.evaluate(()=>window.__part3Private.deviceMatches()));
  assert.deepEqual(await paint(p.locator('label[for="kVerbLink"]')),await paint(g.locator('[data-l4-panel="device-connect"] label.bq-field')),'ordinary canonical readonly-link caption');assert.equal(await p.locator('#kVerbLink').evaluate(e=>e.readOnly&&e.autocomplete==='off'),true);await p.locator('#kBack').click();assert.equal(await grantState(p),before,'connection Back writes no events/grants');
  await p.locator('[data-psec="devices"]').waitFor();
  assert.equal(await p.locator('#kErneuern').count(),0);
  await e3Back(p).click();await p.locator('#kErneuern').click();await deviceBackProof('device-renew');assert.equal(await p.locator('#kBack').evaluate(e=>e.classList.contains('bq-button--small')),false,'Settings/device Back stays normal');const form=p.locator('#kErnForm');await form.waitFor();
  assert.deepEqual(await paint(p.locator('#kErnUse')),await paint(g.locator('[data-l4-panel="device-renew"] .bq-actions button').first()),'normal shared suggestion control');assert.equal(await p.locator('#kErnAnother').evaluate(e=>!e.classList.contains('small')&&!e.classList.contains('bq-button--small')),true);
  assert.deepEqual(await paint(form.locator('xpath=preceding-sibling::p[1]')),await paint(g.locator('[data-l4-panel="device-renew"] > p').first()),'plain renewal explanation');
  assert.equal(await p.locator('#kErnAlt').getAttribute('autocomplete'),'current-password');assert.equal(await p.locator('#kErnNeu1').getAttribute('autocomplete'),'new-password');await p.locator('#kErnAlt').fill(f.parentPassword);await p.locator('#kErnNeu1').fill('Synthetic-Private-Renewal-4271');await p.locator('#kErnNeu2').fill('Synthetic-Private-Different-4271');await p.locator('#kErnGo').click();assert.equal(await p.locator('#kMsg').evaluate(e=>e.classList.contains('bq-error-text')&&!!e.textContent),true,'real mismatch is a shared error');assert.equal(await p.locator('#recCode').count(),0,'mismatch never rotates credentials');assert.equal(await grantState(p),before,'mismatch writes no events/grants');await p.locator('#kBack').click();
 }
 await elternSeite(p,'family');await p.locator('#kKindAnlegen').click();await p.locator('#kKindName').fill('Synthetic Private');await p.locator('#kKindLogin').fill('synthetic-private');await p.locator('#kKindGo').click();await p.locator('#kQr svg').waitFor();
 assert.equal(await p.locator('[data-child-device-panels].bq-form-grid > .bq-inset--panel').count(),2,'prescribed canonical grid/insets retained');


 const childActions=p.locator('#kQrFertig').locator('xpath=..'),guideChildActions=g.locator('[data-l2-step-key="7-3"] > .bq-card > .bq-flow-nav:last-child');assert.equal(await childActions.evaluate(e=>e.className==='bq-flow-nav'&&!!e.querySelector('#kQrWeg')&&!!e.querySelector('#kQrFertig')),true,'child-only group keeps both actual Withdraw and Done');assert.deepEqual(await inventoryGroup(childActions),await inventoryGroup(guideChildActions));await childActions.evaluate(e=>e.className='bq-actions');assert.notDeepEqual(await inventoryGroup(childActions),await inventoryGroup(guideChildActions),'old child action alias is rejected');await childActions.evaluate(e=>e.className='bq-flow-nav');
 const qrMeasurements=[];for(const width of[390,530,820]){
  await p.setViewportSize({width,height:1100});const proof=await p.evaluate(()=>window.__part3Private.qr());qrMeasurements.push({viewport:width,...proof});assert.equal(proof.contained,true,'actual graphic stays inside its padded inset at '+width);assert.equal(proof.decodedMatchesActualLink,true,'actual client-size raster decodes to the actual live link at '+width);assert.equal(proof.actualSvgUnchanged,true,'resizing never changes the original SVG/payload');assert.ok(proof.width>=200&&Math.abs(proof.width-proof.height)<.1,'actual contained square stays at least200px');await p.evaluate(()=>window.__part3Private.refresh());assert.equal((await p.evaluate(()=>window.__part3Private.qr())).actualSvgUnchanged,true,'actual status refresh retains value and graphic');
 }
 t.diagnostic('Private actual-client QR decoding (no values/pixels exported): '+JSON.stringify(qrMeasurements));
 assert.deepEqual(await paint(p.locator('#kQrStatus')),await paint(g.locator('[data-l2-step-key="7-5"] .bq-card > p.bq-muted').last()),'real waiting stays muted');assert.equal(await p.locator('.bq-qr-row > p').evaluate(e=>!e.classList.contains('bq-muted')&&!/Ohne Kamera|Without a camera/.test(e.textContent)),true,'child row uses plain help, not the following no-camera paragraph');assert.equal(await p.locator('#kCode').evaluate(e=>/Ohne Kamera|Without a camera/.test(e.parentElement.textContent)),true);assert.equal(await p.locator('#kKindHier').evaluate(e=>e.parentElement.classList.contains('bq-flow-nav')&&!e.parentElement.previousElementSibling.classList.contains('bq-muted')&&e.parentElement.previousElementSibling.textContent.includes('Synthetic Private')),true,'named same-device explanation and canonical action');

 // Finish the actual one-use admission on another isolated device; do not synthesize success.
 const {anmEinladungslink}=await import('../src/module/anmeldung.mjs'),{register}=await import('./paket3-schritt2-hilfen.mjs');const code=(await p.locator('#kCode').textContent()).trim(),sibling=await f.newDevice();await sibling.page.goto(anmEinladungslink(f.baseUrl,{zugang:'synthetic-local-p3-fix-access',anmeldename:'synthetic-private',code,fingerabdruck:f.parentFingerprint}));await register(sibling.page);await sibling.page.locator('#home:not([hidden])').waitFor();await sibling.page.evaluate(()=>window.__step2.kontoAbgleich());await p.evaluate(()=>window.__step2.kontoAbgleich());await p.waitForFunction(()=>document.querySelector('#kQrStatus')?.classList.contains('bq-notice--success'));assert.equal(await p.locator('#kQrStatus').evaluate(e=>!!e.textContent&&e.textContent.includes('Synthetic Private')),true,'genuine first login alone earns the success notice');assert.equal(await p.locator('#kQrWeg').count(),0);
 for(const lang of['de','en']){await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  assert.equal(await p.locator('h1.e8head[data-account-title]').innerText(),lang==='de'?'Startcode für Synthetic Private':'Start code for Synthetic Private');
  assert.equal(await p.locator('[data-account-panel="qr"] > p:first-child').innerText(),lang==='de'?'Jetzt meldet sich Ihr Kind zum ersten Mal an und wählt ein eigenes Passwort. Wählen Sie, wo Ihr Kind übt.':'Your child logs in for the first time and chooses a password. Choose where your child practices.');
  assert.equal(await p.locator('.bq-qr-row > p').textContent(),lang==='de'?'Auf dem Gerät Ihres Kindes die Kamera auf den Code richten oder in Big Quest „📷 QR-Code scannen“ tippen.':'On your child’s device, point the camera at the code or tap “📷 Scan QR code” in Big Quest.');assert.equal(await p.evaluate(de=>window.__part3Private.childCodeCopy(de),lang==='de'),true,'actual escaped login/code form the exact no-camera sentence; no values exported');assert.equal(await p.locator('[data-child-password-helper]').textContent(),lang==='de'?'Wählen Sie zusammen ein Passwort.':'Choose a password together.');}
 assert.deepEqual(f.errors,[]);
});

test('Teil3 parent story choices use the executed Guide text spans while retaining native values, selection and child labels',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');const f=await styledFixture(t),p=f.page,g=await part2Guide(t,p.context().browser());await elternSeite(p,'extras');const selected=await p.locator('#storyCap').inputValue(),guide=g.locator('[data-bq-page="6"] .bq-radio-group');
 const original={de:['🌙 gemütlich','⭐ ein bisschen spannend','⚡ abenteuerlich'],en:['🌙 cozy','⭐ a bit exciting','⚡ adventurous']};
 for(const lang of['de','en']){await elternMenueAktion(p,'[data-plang="'+lang+'"]');assert.equal(await p.locator('.bq-radio-group > legend').textContent(),lang==='de'?await guide.locator('legend').textContent():'Stories may be at most:');const text=await p.locator('.bq-radio-option > input[name="storyCapChoice"] + span').allTextContents();assert.deepEqual(text,lang==='de'?await guide.locator('.bq-radio-option > span').allTextContents():['cozy','a bit exciting','adventurous']);assert.deepEqual(await p.locator('[name="storyCapChoice"]').evaluateAll(xs=>xs.map(e=>e.value)),['1','2','3']);assert.equal(await p.locator('[name="storyCapChoice"]:checked').inputValue(),selected);assert.equal(await p.locator('#storyCap').inputValue(),selected);assert.deepEqual(await p.locator('#storyCap option').allTextContents(),original[lang],'hidden native select retains original labels and semantics');}
 assert.ok(raw.includes("const EXCITE={1:'🌙 cozy', 2:'⭐ a bit exciting', 3:'⚡ adventurous'};"));assert.ok(raw.includes("const EXCITE_DE={1:'🌙 gemütlich', 2:'⭐ ein bisschen spannend', 3:'⚡ abenteuerlich'};"));assert.deepEqual(f.errors,[]);
});

test('Teil3 actual grant log has one canonical marker closed/open and folds never write grant data',async t=>{
 const {register}=await import('./paket3-schritt2-hilfen.mjs'),{part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 await p.goto(await f.roleLink('teacher','synthetic-p3-teacher'));await register(p);await p.locator('#recGo').click();await p.locator('#welcomeGo').click();await p.locator('#pMenu').waitFor();await p.evaluate(password=>window.__p3.loginAs('synthetic-parent',password),f.parentPassword);await p.locator('#pMenu').waitFor();await elternSeite(p,'grants');await p.locator('[data-grant-form]').click();await p.locator('#pGrantWho').fill('synthetic-p3-teacher');await p.locator('#pGrantForm button[type="submit"]').click();const log=p.locator('.pgrantlog');await log.waitFor();const g=await part2Guide(t,p.context().browser()),reference=g.locator('[data-l2-step-key="10-1"] .bq-plain-disclosure'),before=await grantState(p);
 const markers=loc=>loc.locator(':scope > summary').evaluate(e=>{
  const shown=p=>{const s=getComputedStyle(e,p);return !['none','normal','""',"''"].includes(s.content)||s.content==='""'&&s.borderRightStyle==='solid'&&s.borderBottomStyle==='solid';};
  const spans=[...e.querySelectorAll('span[aria-hidden="true"]')].filter(s=>s.textContent==='›'&&s.checkVisibility());
  return {count:spans.length+Number(shown('::after'))+Number(shown('::before')),after:shown('::after'),before:shown('::before'),spanCount:spans.length,transform:getComputedStyle(e,'::after').transform};
 });
 for(const open of[false,true,false]){for(const d of[log,reference])if(await d.evaluate(e=>e.open)!==open)await d.locator(':scope > summary').click();const actual=await markers(log);assert.equal(actual.count,1,'exactly one actual marker in each real fold state');assert.deepEqual(actual,await markers(reference),'same executed Guide plain-disclosure marker recipe');assert.equal(await grantState(p),before,'real log fold writes no grant/event data');}
 const collision=await p.addStyleTag({content:'.pgrantlog>summary>span[aria-hidden=true]{display:inline-block!important}'});
 assert.equal((await markers(log)).count,2,'a visible legacy marker beside the Stand 7 arrow is rejected');await collision.evaluate(e=>e.remove());assert.equal((await markers(log)).count,1);assert.deepEqual(f.errors,[]);
});


test('Teil3 real restore success precedes its original once-only Undo action',async t=>{
 const f=await styledFixture(t),p=f.page;await elternSeite(p,'backup');
 const file=await p.evaluate(async()=>{const data=window.__p3.backupData(),audio=[],body={format:'bq-sicherung-1',child:window.__step2.selectedId(),createdAt:'2026-12-01T12:00:00Z',data,audio};body.sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify({data,audio}))))).map(n=>n.toString(16).padStart(2,'0')).join('');return JSON.stringify(body);}),before=await grantState(p);
 await p.locator('#pRestoreFile').setInputFiles({name:'synthetic-part3-backup.json',mimeType:'application/json',buffer:Buffer.from(file)});await p.locator('#pRestoreGo').waitFor();assert.equal(await grantState(p),before,'validated preview remains read only');await p.locator('#pRestoreGo').click();await p.locator('[data-restoreundo]').waitFor();
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs'),g=await part2Guide(t,p.context().browser()),reference=g.locator('[data-l2-step-key="11-4"] > .bq-card > .bq-flow-nav > button'),undo=p.locator('[data-restoreundo]'),properties=['display','fontFamily','fontSize','fontWeight','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','gap','minHeight','borderRadius','borderTopWidth','borderTopStyle','backgroundColor','color'],paint=loc=>loc.evaluate((e,keys)=>Object.fromEntries(keys.map(k=>[k,getComputedStyle(e)[k]])),properties);
 for(const width of[390,530,820])for(const mode of['light','dark']){await p.setViewportSize({width,height:1100});await g.setViewportSize({width,height:1100});await p.emulateMedia({colorScheme:mode});await g.emulateMedia({colorScheme:mode});await Promise.all([p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode),g.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode)]);assert.deepEqual(await paint(undo),await paint(reference),'actual normal Undo button matches executed Guide');assert.deepEqual(await paint(undo.locator('xpath=..')),await paint(reference.locator('xpath=..')),'actual flow navigation wrapper matches executed Guide');}
 await undo.evaluate(e=>e.classList.add('bq-button--small'));assert.notDeepEqual(await paint(undo),await paint(reference),'original small Undo recipe is rejected');await undo.evaluate(e=>e.classList.remove('bq-button--small'));await undo.evaluate(e=>{const wrapper=e.parentElement,old=document.createElement('p');wrapper.replaceWith(old);old.append(e);});assert.notDeepEqual(await paint(undo.locator('xpath=..')),await paint(reference.locator('xpath=..')),'original plain paragraph action group is rejected');await undo.evaluate(e=>{const old=e.parentElement,wrapper=document.createElement('div');wrapper.className='bq-flow-nav';old.replaceWith(wrapper);wrapper.append(e);});assert.deepEqual(await paint(undo),await paint(reference));assert.deepEqual(await paint(undo.locator('xpath=..')),await paint(reference.locator('xpath=..')));
 const order=()=>p.locator('#pBackupMsg').evaluate(e=>e.classList.contains('bq-notice--success')&&!!(e.compareDocumentPosition(document.querySelector('[data-restoreundo]'))&Node.DOCUMENT_POSITION_FOLLOWING));assert.equal(await order(),true,'actual success notice before Undo matches Guide11 step4');
 await p.locator('#pBackupMsg').evaluate(e=>e.parentElement.append(e));assert.equal(await order(),false,'the original reversed order is rejected');await p.locator('#pBackupMsg').evaluate(e=>document.querySelector('[data-restoreundo]').parentElement.before(e));assert.equal(await order(),true);
 await p.locator('[data-restoreundo]').click();await p.locator('[data-restoreundo]').waitFor({state:'detached'});assert.equal(await p.locator('#pBackupMsg.bq-notice--success').isVisible(),true);const undone=await grantState(p);await p.evaluate(()=>window.__p3.undoRestore());assert.equal(await grantState(p),undone,'spent Undo emits no new grant/event data');assert.deepEqual(f.errors,[]);
});


test('Teil3 complete primary control groups retain native fields and sinks while rejecting old field/group variants',async t=>{
 const {part2Guide}=await import('./eltern-styleguide-teil2-hilfen.mjs'),{profilBearbeiten}=await import('./app-hilfen.mjs'),{retainedActualSync}=await import('./lieferung6-e1-hilfen.mjs');const f=await styledFixture(t),p=f.page,g=await part2Guide(t,p.context().browser()),page6=g.locator('[data-bq-page="6"]'),step=(n,i)=>g.locator('[data-l2-step-key="'+n+'-'+i+'"] > .bq-card'),open=async d=>{if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click();};
 await p.emulateMedia({colorScheme:'light'});await g.emulateMedia({colorScheme:'light'});await Promise.all([p.waitForFunction(()=>document.documentElement.dataset.theme==='light'),g.waitForFunction(()=>document.documentElement.dataset.theme==='light')]);
 await elternSeite(p,'reminder');const cal=page6.locator('[data-l4-id="6.1"]');await open(cal);for(const [id,type]of[['reminderTime','time'],['reminderText','text']]){const field=p.locator('#'+id),caption=p.locator('#reminderForm > label[for="'+id+'"]');assert.equal(await field.getAttribute('type'),type);assert.equal(await field.evaluate(e=>e.labels.length===1&&e.labels[0].htmlFor===e.id),true);await inventoryPlainCaption(caption,cal.locator('input[type="'+type+'"]').locator('xpath=..'));}assert.equal(await p.locator('#reminderTime').getAttribute('required'),'');assert.equal(await p.locator('#reminderText').getAttribute('maxlength'),'100');
 await elternSeite(p,'settings');await profilBearbeiten(p,'profile');const emoji=p.locator('#pProfileForm > strong').filter({hasText:/^Emoji$/}),referenceEmoji=step(8,2).locator(':scope > strong').filter({hasText:/^Emoji$/});assert.equal(await emoji.count(),1);assert.equal(await p.locator('#pProfileForm > strong + .bq-language + #ppEmoji[hidden]').count(),1,'caption/picker direct siblings with unchanged hidden backing select');assert.deepEqual(await inventoryCaption(emoji),await inventoryCaption(referenceEmoji));const gap=loc=>loc.evaluate(e=>getComputedStyle(e.parentElement).gap);assert.equal(await gap(emoji),await gap(referenceEmoji));await emoji.evaluate(e=>{const box=document.createElement('div');box.className='field bq-field';box.dataset.inventoryEmoji='';e.before(box);const lang=e.nextElementSibling,select=lang.nextElementSibling;box.append(e,lang,select);});assert.notEqual(await gap(p.locator('[data-inventory-emoji] > strong')),await gap(referenceEmoji),'old extra field grid is rejected');await p.locator('[data-inventory-emoji]').evaluate(e=>{e.before(...e.childNodes);e.remove();});assert.equal(await emoji.count(),1);await e3Back(p).click();await p.locator('[data-profile-edit="profile"]').waitFor();
 await elternMenueAktion(p,'#pSettings');await p.locator('[data-e8="sicherung"]').click();
 await checkRows(p,[['sicherung/backup','daten']]);
 assert.equal(await p.locator('#pDataExport > [data-kexport]').count(),1);
 assert.equal(await p.locator('#pRestoreFile').count(),0,'file picker appears only on page 11');
 const direct=loc=>loc.evaluate(e=>e.classList.contains('bq-actions')&&!e.querySelector(':scope > .bq-actions')&&e.querySelectorAll(':scope > button,:scope > label[for]').length===2);
 await elternSeite(p,'backup');const actions=p.locator('[data-focused-setting="backup"] > .bq-actions');assert.equal(await direct(actions),true);assert.equal(await p.locator('#pRestoreFile').getAttribute('type'),'file');assert.equal(await p.locator('#pRestoreFile').isHidden(),true);assert.deepEqual(await inventoryGroup(actions),await inventoryGroup(step(11,1).locator('.bq-actions')));await actions.locator(':scope > button').evaluate(e=>{const inner=document.createElement('div');inner.className='bq-actions';e.before(inner);inner.append(e);});assert.equal(await direct(actions),false,'old per-control nested action wrapper is rejected');await actions.locator(':scope > .bq-actions').evaluate(e=>{e.before(...e.childNodes);e.remove();});assert.equal(await direct(actions),true);
 const file=await p.evaluate(async()=>{const data=window.__p3.backupData(),audio=[],body={format:'bq-sicherung-1',child:window.__step2.selectedId(),createdAt:'2026-12-01T12:00:00Z',data,audio};body.sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify({data,audio}))))).map(n=>n.toString(16).padStart(2,'0')).join('');return JSON.stringify(body);}),before=await grantState(p);await p.locator('#pRestoreFile').setInputFiles({name:'synthetic-group-proof.json',mimeType:'application/json',buffer:Buffer.from(file)});await p.locator('#pRestoreGo').waitFor();const preview=p.locator('#pRestorePreview .bq-actions');assert.equal(await direct(preview),true);assert.deepEqual(await inventoryGroup(preview),await inventoryGroup(step(11,3).locator('.bq-inset .bq-actions')));await p.locator('#pRestoreCancel').click();assert.equal(await grantState(p),before,'preview/cancel does not write grant/event data');
 const links=p.locator('[data-backup-data] > .bq-actions'),reference=step(11,1).locator('.bq-actions');
 assert.equal(await links.locator(':scope > button[data-kexport] + a[data-e8="profil"]').count(),1);
 assert.deepEqual(await inventoryGroup(links),await inventoryGroup(reference));
 const wrapper=p.locator('[data-backup-data] [data-kexport]').locator('xpath=..');
 await links.evaluate(e=>e.classList.remove('bq-actions'));
 assert.notDeepEqual(await inventoryGroup(wrapper),await inventoryGroup(reference),'plain wrapper is rejected');
 await wrapper.evaluate(e=>e.classList.add('bq-actions'));
 await retainedActualSync(f.K.page);await retainedActualSync(p);await elternSeite(p,'devices');const dev=page6.locator('[data-l4-id="6.2"]');await open(dev);const childId=await p.evaluate(()=>window.__step2.selectedId());
 assert.ok(childId);
 const remove=p.locator('[data-device-group] button[data-kweg^="'+childId+'|"]').first();
 const device=await remove.evaluate(e=>e.closest('.e8item').querySelector('strong').innerText);
 const groupTitle=await remove.evaluate(e=>e.closest('[data-device-group]').querySelector('h2').innerText);
 const child=groupTitle.match(/^(?:Geräte von (.+)|(.+)s Geräte)$/);
 assert.ok(device&&child);
 const name=child[1]||child[2];
 await dev.locator('[data-l4-open="device-child-remove"]').click();const ref=dev.locator('[data-l4-panel="device-child-remove"] [data-l4-open="device-child-removed"]');const secondary=(await deviceActionsR0731(g)).locator('div:last-child > button');
 for(const de of [true,false]){
  if(!de)await elternMenueAktion(p,'[data-plang="en"]');
  const unchanged=await grantState(p);
  await remove.click();
  const panel=p.locator('[data-account-panel="wegkind"]');
  assert.equal(await p.locator('h1[data-account-title]').innerText(),de?'Gerät entfernen':'Remove device');
  assert.deepEqual(await panel.locator(':scope > p:not(#kMsg)').allInnerTexts(),de?[
    `„${device}“ von ${name} entfernen? Nach dem Abgleich nimmt Big Quest in den betroffenen Bereichen keine neuen Einträge über diese Geräteverbindung mehr an.`,
    'Wer dieselbe Gerätekennung im betroffenen Bereich nutzt, muss sich möglicherweise ebenfalls neu anmelden. Bereits gespeicherte Daten werden auf dem Gerät nicht aus der Ferne gelöscht.',
    'Der Lernstand bleibt erhalten. Das entfernte Gerät kann weiterhin neue Daten lesen, bis mit einem neuen Startcode ein neues Passwort gewählt wurde und der Abgleich abgeschlossen ist. Wählen Sie bei einem verlorenen, verkauften oder unbekannten Gerät einen neuen Startcode und lassen Sie damit ein neues Passwort festlegen.'
  ]:[
    `Remove “${device}” from ${name}’s account? After the sync, Big Quest no longer accepts new entries from this connection in the affected areas.`,
    'Other people who use the same device ID in this area may also need to sign in again. Data already stored on the device is not erased remotely.',
    'Learning progress is kept. The removed device may still read new data until a new password has been set using a new start code and the sync has completed. If the device is lost, sold, or unfamiliar, choose a new start code and use it to set a new password.'
  ]);
  assert.equal(await panel.locator('button#kWegJa.bq-button--secondary:not(.bq-button--primary)').innerText(),de?'Entfernen':'Remove');
  assert.equal(await p.locator('#kWegJa').isEnabled(),true);
  await inventoryPlainAction(p.locator('#kWegJa'),secondary);
  assert.notDeepEqual(await inventoryControl(p.locator('#kWegJa')),await inventoryControl(ref),'former primary button rejected');
  assert.equal(await grantState(p),unchanged);
  await p.locator('#kBack').click();
  await remove.waitFor();
  assert.equal(await grantState(p),unchanged,'device confirmation Back invokes no removal');
 }
 assert.deepEqual(f.errors,[]);
});

test('Family invitations keep the optional label, distinct login and selected export language together',async t=>{
 const f=await styledFixture(t),p=f.page;
 await p.setViewportSize({width:390,height:844});
 // Inspect the language inside the browser. Never log the invitation or link.
 await p.evaluate(()=>{
  Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>true});
  Object.defineProperty(navigator,'share',{configurable:true,value:async({files})=>{
   const doc=new DOMParser().parseFromString(await files[0].text(),'text/html');
   window.__exportLanguage=doc.documentElement.lang;
  }});
 });
 for(const [ui,language,display] of [['de','en','Shared adult'],['en','de','']]){
  await elternSeite(p,'family');
  await elternMenueAktion(p,'[data-plang="'+ui+'"]');
  await p.locator('#kElternEinladen').click();
  const panel=p.locator('.e8 > [data-account-panel="eltern"]');
  const label=panel.locator('#kElternDisplay');
  assert.equal(await label.isVisible(),true);
  assert.equal(await label.evaluate(e=>!e.required && e.maxLength===40 && e.labels.length===1),true);
  assert.equal(await panel.locator('#kElternLang').inputValue(),ui);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  const login='fixture.second.'+ui;
  await panel.locator('#kElternLogin').fill(login);
  await label.fill(display);
  await panel.locator('#kElternLang').selectOption(language);
  await panel.locator('#kElternGo').click();
  await p.locator('#kQrMail').click();
  await p.locator('[data-parent-exit-continue]').click();
  await p.waitForFunction(lang=>window.__exportLanguage===lang,language);
  await p.locator('#kQrFertig').click();
  await p.locator('[data-e8="offen"]').click();
  const row=p.locator('.bq-table-row:has([data-kzurueck])');
  assert.equal(await row.evaluate((e,{login,display})=>e.textContent.includes(display?display+' ('+login+')':login),{login,display}),true);
  await row.locator('[data-kzurueck]').click();
  await row.waitFor({state:'detached'});await e3Back(p).click();
  await p.locator('#kElternEinladen').waitFor();
 }
 assert.deepEqual(f.errors,[]);
});
