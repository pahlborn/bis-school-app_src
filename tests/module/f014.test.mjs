import {compactHelp,openHelpSection} from '../bq-417-hilfe.mjs';
// PI 08 · BQ-PI08-E01 · F-014-US01 R04, R07.5 / R07.18.
// Real controller and local encrypted storage with synthetic accounts only.
// The test reads the session clock and sync state, never assigns to them.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {styledFixture} from '../paket-s-teil3-schritt1-hilfen.mjs';
import {elternMenueAktion} from '../app-hilfen.mjs';
import {retainedActualSync as sync} from '../lieferung6-e1-hilfen.mjs';

const labels={
  de:{last:'Zuletzt synchronisiert',running:'Daten werden synchronisiert …',failed:'Synchronisierung fehlgeschlagen',
    neutral:'Abgleich',incompleteHelp:'Kann Big Quest einen Abgleich nicht abschließen',offline:'Keine Verbindung.',retry:'Erneut versuchen',timeout:'Die Synchronisierung hat zu lange gedauert.',
    example:'Zuletzt synchronisiert um 14:25 Uhr',session:'in dieser Sitzung',practice:'geübt'},
  en:{last:'Last synced',running:'Syncing data…',failed:'Sync failed',
    neutral:'Sync',incompleteHelp:'If Big Quest cannot complete a sync',offline:'No connection.',retry:'Try again',timeout:'The sync took too long.',
    example:'Last synced at 2:25 PM',session:'in this session',practice:'practiced'}
};
const state=p=>p.evaluate(()=>window.__f014());
const line=p=>p.locator('#kSync [data-sync-line]').innerText();
const time=(h,m,s=0)=>{
  const d=new Date();
  d.setUTCDate(d.getUTCDate()+1);
  d.setUTCHours(h,m,s,0);
  return d;
};
async function setup(t,lang){
  const source=(await readFile(new URL('../../index.html',import.meta.url),'utf8'))
    .replace(/\}\)\(\);\s*<\/script>/,()=>`
      window.__f014=()=>({last:kontoStatus.letzter,attempt:kontoStatus.versuch,wait:kontoStatus.wartenBis,
        error:kontoStatus.fehler,busy:!!kontoLauf,next:kontoStatus.timerAt,failedStart:kontoStatus.fehlversuch?.started});
    })();</script>`);
  const f=await styledFixture(t,{source,contextOptions:{viewport:{width:390,height:844},timezoneId:'UTC',hasTouch:true}});
  await elternMenueAktion(f.page,'[data-plang="'+lang+'"]');
  await sync(f.page);
  return f;
}

test('F-014-Z01/S01 · DE/US · confirmed times, passive status, Info and handbook',async t=>{
  const {page:p,K,errors}=await setup(t,'de');
  assert.equal(await K.page.locator('#kSync').count(),0);
  for(const [h,m,de,en] of [[0,7,'00:07','12:07 AM'],[12,4,'12:04','12:04 PM'],[14,25,'14:25','2:25 PM']]){
    const now=time(h,m);
    await p.clock.setFixedTime(now);
    await sync(p);
    assert.equal((await state(p)).last,now.valueOf());
    await elternMenueAktion(p,'[data-plang="de"]');
    await sync(p);
    assert.equal(await line(p),'Zuletzt synchronisiert um '+de+' Uhr');
    await elternMenueAktion(p,'[data-plang="en"]');
    assert.equal(await line(p),'Saved on this device. We’ll try again later. · Last synced at '+en);
    await sync(p);
    assert.equal(await line(p),'Last synced at '+en);
  }
  for(const [lang,copy] of Object.entries(labels)){
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    const header=p.locator('#kSync'),info=header.locator('button[data-help="abgleich"]');
    await sync(p);
    assert.equal(await line(p),copy.example);
    assert.equal(await header.locator('button,a,[role=button],[tabindex]').count(),1);
    assert.equal(await header.locator('[aria-live],[role=status]').count(),0);
    for(const width of [320,390,820,1280]){
      await p.setViewportSize({width,height:900});
      const zoom=await p.addStyleTag({content:':root {font-size:24px!important;--bq-font-size:24px!important}'});
      await p.evaluate(()=>document.fonts.ready);
      assert.ok(await header.evaluate(e=>{
        const text=e.querySelector('[data-sync-line]').getBoundingClientRect();
        const button=e.querySelector('button').getBoundingClientRect();
        return e.scrollWidth<=e.clientWidth&&button.width>=44&&button.height>=44&&button.left>=text.right;
      }),lang+' '+width+'px');
      await zoom.evaluate(e=>e.remove());
    }
    await p.setViewportSize({width:320,height:740});
    const zoom=await p.addStyleTag({content:':root {font-size:24px!important;--bq-font-size:24px!important}'});
    await info.tap();
    const dialog=p.locator('#helpDlg[open]');
    assert.equal(await dialog.evaluate(e=>e.scrollTop),0,'read from the beginning with large text');
    assert.equal(await dialog.evaluate(e=>document.activeElement.closest('[lang]').lang),lang==='de'?'de':'en-US');
    const help=await dialog.locator('#helpText').innerText();
    assert.ok(help.includes(copy.practice));
    await p.keyboard.press('Tab');
    assert.equal(await p.evaluate(()=>document.activeElement.id),'helpClose');
    await p.keyboard.press('Enter');
    assert.ok(await info.evaluate(e=>e===document.activeElement));
    await zoom.evaluate(e=>e.remove());
    await p.locator('#pHelp').tap();
    await compactHelp(p);await openHelpSection(p,'pLearnMore');
    await p.locator('#pTopic-data').tap();
    const manual=await p.locator('[data-manual-chapter="data"]').innerText();
    for(const text of [help,manual]){
      for(const value of [copy.last,copy.session,copy.running,copy.incompleteHelp])assert.ok(text.includes(value),value);
      assert.doesNotMatch(text,/Zuletzt geprüft|Last checked|14:25|2:25 PM/);
    }
    await p.locator('#pManualBack').click();
    await p.locator('#pTopic-data:focus').waitFor();
    await p.locator('#pHelpBack').click();
  }
  assert.deepEqual(errors,[]);
});

for(const [lang,copy] of Object.entries(labels))test('F-014-Z02/S02 · '+lang+' · failed first sync, keyboard retry, deadline and recovery',async t=>{
  const {page:p,storage,errors}=await setup(t,lang);
  const retry=p.locator('[data-parent-load-retry]'),notice=p.locator('[data-parent-load-notice]');
  const gate=Promise.withResolvers();
  let mode='offline';
  t.after(gate.resolve);
  await p.route(storage.basis+'/**',async route=>{
    if(mode==='offline')return route.abort();
    if(mode==='hold')await gate.promise;
    await route.continue().catch(()=>{});
  });
  await p.reload({waitUntil:'domcontentloaded'});
  await retry.waitFor();
  assert.equal((await state(p)).last,0);
  assert.equal(await line(p),copy.neutral);
  assert.ok((await notice.innerText()).includes(copy.offline));
  assert.equal(await retry.getAttribute('aria-label'),copy.retry);
  await notice.locator('[data-parent-load-help]').click();
  const help=await p.locator('[data-issue="BQ-3001"][open]').innerText();
  for(const key of ['failed','last','session','retry'])assert.ok(help.includes(copy[key]),copy[key]);
  assert.ok(help.includes(lang==='de'?'Der lokale Speicher kann ältere Daten enthalten.':'Local storage may contain older progress.'));
  await p.locator('#pHelpBack').click();
  const at=time(14,24,45);
  await p.clock.install({time:new Date(+at-1000)});
  await p.clock.pauseAt(at);
  mode='hold';
  await retry.focus();
  await p.keyboard.press('Enter');
  await p.waitForFunction(()=>window.__f014().busy);
  assert.equal(await line(p),copy.running);
  assert.equal(await retry.count(),0);
  assert.equal(await p.locator('[data-sync-error]').count(),0);
  assert.equal(await p.locator('[data-parent-work]').evaluate(e=>e===document.activeElement),true);
  assert.ok(!(await notice.innerText()).includes(copy.offline));
  await p.clock.fastForward(14999);
  assert.equal(await line(p),copy.running);
  await p.clock.fastForward(1);
  await retry.waitFor();
  assert.equal(await line(p),copy.neutral);
  assert.ok((await notice.innerText()).includes(copy.timeout));
  assert.equal((await state(p)).last,0);
  assert.equal(await retry.evaluate(e=>e===document.activeElement),true);
  mode='success';
  await p.keyboard.press('Enter');
  await notice.waitFor({state:'detached'});
  gate.resolve();
  assert.equal((await state(p)).last,+at+15000);
  assert.equal(await line(p),copy.example);
  assert.equal(await p.locator('#parentConfirmed').textContent(),copy.example);
  assert.equal(await p.evaluate(()=>document.activeElement.id),'kSync','D-01-T02 stays in the sync chapter');
  assert.deepEqual(errors,[]);
});

test('F-014-Z03/S03 · background interval, rate limit, failed automatic retry and recovery',async t=>{
  const {page:p,storage,errors}=await setup(t,'de');
  const at=time(14,25),copy=labels.de;
  await p.clock.install({time:new Date(+at-1000)});
  await p.clock.pauseAt(at);
  await sync(p);
  assert.equal(await line(p),copy.example);
  const old=await state(p),notice=p.locator('[data-parent-load-notice]');
  assert.equal(old.last,+at);
  assert.equal(old.next,+at+30000);
  const held=Promise.withResolvers();
  let requests=0,mode='limit';
  t.after(held.resolve);
  await p.route(storage.basis+'/**',async route=>{
    requests++;
    if(mode==='limit')return route.fulfill({status:429,json:{},headers:{
      'Access-Control-Allow-Origin':'*','Access-Control-Expose-Headers':'Retry-After','Retry-After':'60'}});
    if(mode==='offline')return route.abort();
    await held.promise;
    await route.continue();
  });
  const waitForError=error=>p.waitForFunction(error=>{
    const s=window.__f014();
    return !s.busy&&s.error===error;
  },error);
  await p.clock.fastForward(29999);
  assert.equal(requests,0);
  await p.clock.fastForward(1);
  await waitForError('limit');
  const limit=await state(p);
  assert.equal(limit.wait,+at+90000);
  assert.equal(limit.next,limit.wait);
  assert.equal(limit.last,old.last);
  assert.equal(await line(p),'Zuletzt synchronisiert um 14:25:00 Uhr');
  assert.equal(limit.failedStart,+at+30000);
  assert.match(await notice.innerText(),/Die um 14:25:30 Uhr gestartete Datensynchronisierung/);
  assert.match(await notice.innerText(),/Wir versuchen es ab 14:26 erneut\./);
  assert.equal(await p.locator('[data-parent-load-retry]').count(),0);
  mode='offline';
  await p.clock.fastForward(59999);
  await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
  assert.equal(requests,1);
  await p.clock.fastForward(1);
  await waitForError('offline');
  assert.equal((await state(p)).last,old.last);
  assert.ok((await notice.innerText()).includes(copy.offline));
  assert.equal(await line(p),copy.example);
  assert.equal((await state(p)).failedStart,+at+90000);
  assert.match(await notice.innerText(),/Die um 14:26 Uhr gestartete Datensynchronisierung/);
  mode='recover';
  await p.clock.fastForward(30000);
  assert.equal((await state(p)).busy,true);
  assert.equal((await state(p)).last,old.last);
  assert.equal(await line(p),copy.running);
  assert.equal(await notice.count(),0);
  held.resolve();
  await p.waitForFunction(()=>!window.__f014().busy);
  const success=await state(p);
  assert.equal(success.last,+at+120000);
  assert.equal(success.next,+at+150000);
  assert.equal(success.error,null);
  assert.equal(success.failedStart,undefined);
  assert.equal(await line(p),'Zuletzt synchronisiert um 14:27 Uhr');
  assert.equal(await notice.count(),0);
  assert.deepEqual(errors,[]);
});
