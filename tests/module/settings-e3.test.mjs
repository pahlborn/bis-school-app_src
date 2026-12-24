import {compactHelp,openHelpSection} from '../bq-417-hilfe.mjs';
// #451 · Actual managed accounts and isolated storage. No real GitHub request.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {styledFixture} from '../paket-s-teil3-schritt1-hilfen.mjs';
import {register} from '../paket3-schritt2-hilfen.mjs';
import {elternKindWaehlen,elternSeite,elternMenueAktion,profilBearbeiten} from '../app-hilfen.mjs';
import {retainedActualSync as sync} from '../lieferung6-e1-hilfen.mjs';
import {anmEinladungslink} from '../../src/module/anmeldung.mjs';

const rows=p=>p.locator('.e8 [data-e8]').evaluateAll(list=>list.map(e=>e.dataset.e8));
const active=p=>p.evaluate(()=>document.activeElement?.id);
const id=p=>p.evaluate(()=>window.__step2.selectedId());
const urlChild=p=>new URLSearchParams(new URL(p.url()).hash.split('?')[1]).get('kind');

async function addMax(f){
  const p=f.page;
  await elternSeite(p,'family');
  await p.locator('#kKindAnlegen').click();
  await p.locator('#kKindName').fill('Max');
  await p.locator('#kKindLogin').fill('synthetic-max');
  await p.locator('#kKindGo').click();
  await p.locator('#kQr svg').waitFor();
  const code=(await p.locator('#kCode').textContent()).trim();
  const sibling=await f.newDevice();
  await sibling.page.goto(anmEinladungslink(f.baseUrl,{zugang:'synthetic-local-p3-fix-access',
    anmeldename:'synthetic-max',code,fingerabdruck:f.parentFingerprint}));
  await register(sibling.page);
  await sibling.page.waitForSelector('#home:not([hidden])');
  await p.waitForFunction(()=>/signed in|is logged in|ist angemeldet/.test(document.querySelector('#kQrStatus')?.textContent||''));
  await p.locator('#kQrFertig').click();
  await p.locator('#kKindAnlegen').waitFor();
  return sibling;
}

test('#451 · E3 profile, family, devices and direct help paths in DE and EN-US',async t=>{
  const f=await styledFixture(t),p=f.page,kid=await id(p);
  for(const de of [true,false]){
    await elternMenueAktion(p,de?'[data-plang="de"]':'[data-plang="en"]');
    await p.locator('#pHelp').click();
    await compactHelp(p);await openHelpSection(p,'pFirstSteps');
    await p.locator('#pFirstSteps [data-help-go="family"]').click();
    await p.locator('#kKindName').waitFor();
    assert.equal(urlChild(p),kid);
    await p.locator('#kBack').click();
    await p.locator('#kKindAnlegen').waitFor();
    assert.deepEqual(await rows(p),['mitglieder','hinzu','einladen','offen']);
    assert.equal(await p.locator('#kVerbindenQr,[data-kweg],[data-kloesch],#kKontoLoeschen').count(),0);
    await p.locator('#pMenu').press('Enter');
    assert.equal(await active(p),'kMeinProfil');
    assert.deepEqual(await p.locator('#pMenuPopup [data-e8-menu]').allTextContents(),
      de?['Mein Profil','Meine Familie','Einstellungen für Synthetic Childs Bereich']:['My profile','My family','Settings for Synthetic Child']);
    await p.keyboard.press('Enter');
    await p.locator('#kPersonal').waitFor();
    assert.deepEqual(await rows(p),['angaben','sicherheit','kontoweg']);
    assert.equal(await p.locator('#kPersonal small').textContent(),'synthetic-parent');
    await p.locator('#kPersonal').press('Enter');
    assert.equal(await p.locator('#kDisplayName').inputValue(),'');
    await p.locator('#kBack').press('Enter');
    await p.locator('#kPersonal:focus').waitFor();
    await p.locator('#kKontoLoeschen').click();
    assert.match(await p.locator('[data-account-panel]').innerText(),de?/einzige Elternteil/:/only parent/);
    assert.equal(await p.locator('#kKlPw').getAttribute('type'),'password');
    await p.locator('#kBack').click();
    await p.locator('[data-e8="sicherheit"]').click();
    assert.deepEqual(await rows(p),['erneuern','geraete']);
    const list=de?'(Nur für die Entwicklung mit GitHub erforderlich. In der App-Store-Version entfällt diese Geräteverwaltung.)':
      '(Required only during development with GitHub. These device controls won’t be needed in the App Store version.)';
    const step=de?list.replace('diese Geräteverwaltung','dieser Schritt'):list.replace('These device controls','This step');
    assert.equal(await p.locator('[data-e8="geraete"] small').textContent(),list);
    assert.doesNotMatch(await p.locator('#kErneuern').innerText(),/GitHub/);
    await p.locator('[data-e8="geraete"]').click();
    assert.equal(await p.locator('[data-device-group]').count(),2);
    assert.equal(await p.locator('#kVerbindenQr small').textContent(),step);
    assert.match(await p.locator('[data-device-time]').first().textContent(),de?/Letzte erfasste Aktivität/:/Last recorded activity/);
    await elternSeite(p,'home');
  }
  await p.evaluate(()=>location.hash='#eltern/einstellungen/sicherung/backup?kind=synthetic-unavailable');
  await p.locator('#pRouteUnavailable:focus').waitFor();
  assert.equal(await p.locator('#pRestoreFile,[data-kexport],[data-kloesch]').count(),0);
  assert.deepEqual(f.errors,[]);
});

test('#451 · Mia and Max have distinct controls, guarded deletion, export, history and device context',async t=>{
  const f=await styledFixture(t),p=f.page,mia=await id(p);
  await elternSeite(p,'settings');
  await profilBearbeiten(p);
  await p.locator('#ppFirst').fill('Mia');
  await p.locator('#pProfileForm button[type=submit]').click();
  await sync(p);
  const sibling=await addMax(f);
  await sync(sibling.page);await sync(p);
  await elternKindWaehlen(p,'synthetic-child');
  await elternMenueAktion(p,'#pSettings');
  assert.equal(await p.locator('.e8head').textContent(),'Einstellungen für Mias Bereich');
  assert.deepEqual(await rows(p),['kind','extras','kalender','passwort','freigaben','sicherung','kindweg']);
  assert.equal(await p.locator('.e8 > section:last-child > .e8del').textContent(),'Mias Konto löschen');
  await p.locator('[data-kloesch]').click();
  await p.locator('#kLoeschName').fill('synthetic-child');
  assert.ok(await p.locator('#kLoeschGo').isEnabled());
  const old=await p.locator('#kLoeschForm').elementHandle();
  await elternKindWaehlen(p,'synthetic-max');
  const max=await id(p);
  assert.notEqual(mia,max);
  assert.equal(urlChild(p),max);
  assert.equal(await p.locator('.e8head').textContent(),'Einstellungen für Max');
  assert.equal(await p.locator('[data-kloesch]').getAttribute('data-kloesch'),max);
  await old.evaluate(form=>form.dispatchEvent(new Event('submit',{cancelable:true})));
  assert.equal(await p.locator('#kLoeschForm').count(),0);
  await p.locator('[data-kloesch]').click();
  assert.ok(await p.locator('#kLoeschGo').isDisabled());
  await p.locator('[data-kexport]').click();
  await p.locator('#kExHtml').waitFor();
  assert.match(await p.locator('.e8head').innerText(),/Daten von Max/);
  await p.locator('#kBack').click();
  await p.locator('#kLoeschForm').waitFor();
  assert.equal(urlChild(p),max);
  assert.ok(await p.locator('#kLoeschGo').isDisabled());
  await elternSeite(p,'backup');
  await elternKindWaehlen(p,'synthetic-child');
  assert.equal(await p.locator('[data-kexport]').getAttribute('data-kexport'),mia);
  await p.locator('#pSetBack').click();
  await p.locator('#pDataExport').waitFor();
  assert.equal(urlChild(p),mia);
  await elternSeite(p,'devices');
  const device=await sibling.page.evaluate(()=>window.__step2.read('evDevice'));
  const remove=p.locator('[data-kweg="'+max+'|'+device+'"]');
  assert.equal(await remove.count(),1);
  await remove.focus();
  await remove.press('Enter');
  await p.locator('#kWegJa').waitFor();
  assert.equal(urlChild(p),max);
  assert.match(await p.locator('.e8').innerText(),/Max/);
  await p.locator('#kBack').click();
  await p.locator('[data-device-group]').first().waitFor();
  assert.equal(urlChild(p),mia);
  assert.equal(await id(p),mia);
  assert.equal(await p.evaluate(()=>window.__step2.verb().kinder.length),2);
  assert.deepEqual(f.errors,[]);
});

test('#451 · a confirmed adult renewal survives a child switch while the response is pending',async t=>{
  const f=await styledFixture(t),p=f.page;
  await addMax(f);
  await elternKindWaehlen(p,'synthetic-child');
  await sync(p);
  await elternMenueAktion(p,'#kMeinProfil');
  await p.locator('[data-e8="sicherheit"]').click();
  await p.locator('#kErneuern').click();
  await p.locator('#kErnAlt').fill(f.parentPassword);
  await p.locator('#kErnUse').click();
  const next=await p.locator('#kErnNeu1').inputValue();
  const key=()=>p.evaluate(()=>window.__step2.kontoIch().pub);
  const old=await key(),written=Promise.withResolvers(),release=Promise.withResolvers();
  let delayed=false;
  assert.ok(['127.0.0.1','localhost'].includes(new URL(f.storage.basis).hostname));
  await p.route('**/*',async route=>{
    const req=route.request();
    if(delayed||req.method()!=='PUT'||!req.url().startsWith(f.storage.basis)||
       !/\/directory\/[^/]+-2\.json$/.test(new URL(req.url()).pathname))return route.fallback();
    delayed=true;
    const response=await route.fetch();
    written.resolve(response.ok());
    await release.promise;
    await route.fulfill({response});
  });
  let max;
  const deadline=setTimeout(()=>written.reject(Error('Missing local write')),30000);
  try{
    await p.locator('#kErnGo').click();
    assert.ok(await written.promise);
    await elternKindWaehlen(p,'synthetic-max');
    max=await id(p);
    await p.locator('[data-kloesch]').click();
    await p.locator('#kLoeschName').fill('partial');
  }finally{clearTimeout(deadline);release.resolve();}
  await p.locator('#kCodeHinweisBox #recCode').waitFor();
  assert.equal(await id(p),max);
  assert.equal(urlChild(p),max);
  assert.equal(await p.locator('#kLoeschName').inputValue(),'partial');
  assert.equal(await active(p),'kLoeschName');
  assert.ok(await p.locator('#kLoeschGo').isDisabled());
  const {anmelden}=await import('../../src/module/konto.mjs');
  const changed=await anmelden({zugang:f.access,anmeldename:'synthetic-parent',passwort:next});
  const current=await key();
  assert.notDeepEqual(current,old);
  assert.deepEqual(current,changed.pub);
  await p.locator('#kCodeHinweisBox #recGo').click();
  assert.equal(await p.locator('#kCodeHinweis').count(),0);
  assert.deepEqual(f.errors,[]);
});

test('#451 · a late renewal cannot restore the first parent’s key or code after a change of account',async t=>{
  const {modern}=await import('../paket3-schritt2-hilfen.mjs');
  // Observe completion of the original request, including the application's async handler.
  const decorate=html=>html.replace(/\}\)\(\);\s*<\/script>/,()=>`
    window.__renewing=()=>Array.from(kontoAuftraege).some(([key,op])=>op.running&&JSON.parse(key)[2]==='renew');
    })();</script>`);
  const f=await modern(t,{decorate}),p=f.page,other=await f.newDevice();
  await other.page.goto(f.otherLink);
  const pw=await register(other.page);
  await other.page.locator('#recGo').click();
  await other.page.locator('#welcomeGo').click();
  await other.page.locator('#pMenu').waitFor();
  await sync(p);
  const old=await p.evaluate(()=>window.__step2.kontoIch().kennung);
  await elternMenueAktion(p,'#kMeinProfil');
  await p.locator('[data-e8="sicherheit"]').click();
  await p.locator('#kErneuern').click();
  await p.locator('#kErnAlt').fill(f.parentPassword);
  await p.locator('#kErnUse').click();
  const next=await p.locator('#kErnNeu1').inputValue();
  const written=Promise.withResolvers(),release=Promise.withResolvers();
  assert.ok(['127.0.0.1','localhost'].includes(new URL(f.storage.basis).hostname));
  await p.route('**/*',async r=>{
    const req=r.request();
    if(req.method()!=='PUT'||!req.url().startsWith(f.storage.basis)||
       !/\/directory\/[^/]+-2\.json$/.test(new URL(req.url()).pathname))return r.fallback();
    const response=await r.fetch();
    written.resolve(response.ok());
    await release.promise;
    await r.fulfill({response});
  });
  const deadline=setTimeout(()=>written.reject(Error('Missing local renewal write')),30000);
  try{
    await p.locator('#kErnGo').click();
    assert.ok(await written.promise);
    await elternMenueAktion(p,'#parentClose');
    await p.evaluate(pw=>window.__p3.loginAs('other-parent',pw),pw);
    await p.waitForFunction(()=>window.__p3.account()?.user==='other-parent');
    assert.ok(await p.evaluate(()=>window.__renewing()));
  }finally{clearTimeout(deadline);release.resolve();}
  await p.waitForFunction(()=>!window.__renewing());
  const {anmelden}=await import('../../src/module/konto.mjs');
  assert.equal((await anmelden({zugang:f.access,anmeldename:'synthetic-parent',passwort:next})).kennung,old);
  await elternMenueAktion(p,'#kMeinProfil');
  await p.locator('#kPersonal').waitFor();
  assert.equal(await p.evaluate(()=>window.__step2.kontoIch().anmeldename),'other-parent');
  assert.equal(await p.evaluate(id=>window.__p3.openKeys().includes(id),old),false);
  assert.equal(await p.locator('#kCodeHinweis,#kCodeBox,#recCode').count(),0);
  assert.deepEqual([...f.errors,...other.errors],[]);
});
