// #446 · Two synthetic children, the real parent view and local encrypted sync.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {styledFixture} from '../paket-s-teil3-schritt1-hilfen.mjs';
import {register} from '../paket3-schritt2-hilfen.mjs';
import {elternKindWaehlen,elternSeite} from '../app-hilfen.mjs';
import {retainedActualSync as sync} from '../lieferung6-e1-hilfen.mjs';
import {anmEinladungslink} from '../../src/module/anmeldung.mjs';

async function addSibling(f){
  const p=f.page;
  await elternSeite(p,'family');
  await p.locator('#kKindAnlegen').click();
  await p.locator('#kKindName').fill('Synthetic Sibling');
  await p.locator('#kKindLogin').fill('synthetic-sibling');
  await p.locator('#kKindGo').click();
  await p.locator('#kQr svg').waitFor();
  const code=(await p.locator('#kCode').textContent()).trim();
  const sibling=await f.newDevice();
  await sibling.page.goto(anmEinladungslink(f.baseUrl,{zugang:'synthetic-local-p3-fix-access',
    anmeldename:'synthetic-sibling',code,fingerabdruck:f.parentFingerprint}));
  await register(sibling.page);
  await sibling.page.waitForSelector('#home:not([hidden])');
  await p.waitForFunction(()=>/signed in|is logged in|ist angemeldet/.test(document.querySelector('#kQrStatus')?.textContent||''));
  await p.locator('#kQrFertig').click();
  await elternSeite(p,'home');
}

test('#446 · confirmed sync refreshes the current child’s forecast in place after a quick switch',async t=>{
  const f=await styledFixture(t,{contextOptions:{timezoneId:'UTC'}}),p=f.page,child=f.K.page;
  const first=await p.evaluate(()=>window.__step2.selectedId());
  const schoolDay=new Date(Date.now()-86400000).toISOString().slice(0,10);
  await p.evaluate(day=>window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[
    {day,area:'math',title:'Synthetic numbers',std:{'M-N1':'C'},quests:['numbers']}
  ]}}),schoolDay);
  await sync(p);await sync(child);
  await child.evaluate(()=>{
    const day=new Date().toISOString().slice(0,10);
    for(let i=0;i<4;i++)window.__step2.eventHook('answer',{day,skill:'numbers',level:2,qid:'synthetic-'+i,
      attempt:1,ok:true,help:false,example:false});
  });
  await sync(child);await sync(p);
  await addSibling(f);
  // Start one fresh visit on the first child, then create the sibling's visit event.
  await p.evaluate(id=>location.hash='#eltern?kind='+id,first);
  await p.waitForFunction(()=>document.querySelector('#pKidTrigger')?.dataset.selectedChild==='synthetic-child');
  const card=p.locator('#pGlance'),activity=card.locator('.gl6date');
  const forecast=/next two grade-level questions|nächsten beiden Aufgaben/;
  const visits=()=>p.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('bq2_personEvents'))).flat()
    .filter(e=>e.type==='glance_set').map(e=>e.id).sort());
  async function switchBack(){
    await p.reload();
    await card.waitFor();await sync(p);
    assert.match(await card.innerText(),forecast);
    const before=await visits();
    await elternKindWaehlen(p,'synthetic-sibling');
    assert.doesNotMatch(await card.innerText(),forecast);
    await elternKindWaehlen(p,'synthetic-child');
    const pending=await visits();
    assert.equal(pending.length,before.length+1);
    assert.match(await activity.innerText(),/at least 1|mindestens ein/);
    assert.doesNotMatch(await card.innerText(),forecast);
    return pending;
  }
  const pending=await switchBack();
  const tip=await card.locator('.gl6row').last().innerText(),url=p.url();
  const links=card.locator('[data-pquest="numbers"]');
  // #457: four answers cannot establish a second, secure-topic link.
  assert.equal(await links.count(),1);
  assert.match(tip,/💡/);
  await links.last().focus();
  const otherCard=await p.locator('#pWhere').elementHandle();
  await sync(p);
  assert.match(await card.innerText(),forecast);
  assert.match(await activity.innerText(),/Practiced on 1 of|An einem der/);
  assert.equal(p.url(),url);
  assert.equal(await otherCard.evaluate(el=>el.isConnected),true);
  assert.equal(await card.locator('.gl6row').last().innerText(),tip);
  assert.equal(await links.last().evaluate(a=>document.activeElement===a),true);
  assert.equal(new URLSearchParams((await links.last().getAttribute('href')).split('?')[1]).get('kind'),first);
  const confirmed=await card.elementHandle();
  await sync(p);
  assert.equal(await confirmed.evaluate(el=>el.isConnected),true,'no redraw on subsequent polls');
  assert.deepEqual(await visits(),pending);
  await p.keyboard.press('Enter');
  await p.locator('[data-parent-quest="numbers"]').waitFor();
  assert.equal(await p.evaluate(()=>window.__step2.selectedId()),first);

  // A foreground retry clears the load notice after the sync-status update.
  await p.goBack();await card.waitFor();
  const retryVisits=await switchBack();
  const transport=f.storage.basis+'/**';
  await p.route(transport,r=>r.abort());
  await sync(p);
  const retry=p.locator('[data-sync-error="BQ-3001"] [data-parent-load-retry]');
  await retry.waitFor();
  assert.doesNotMatch(await card.innerText(),forecast);
  await p.unroute(transport);
  await retry.click();
  await p.locator('[data-parent-load-notice]').waitFor({state:'detached'});
  assert.match(await card.innerText(),forecast);
  assert.match(await activity.innerText(),/Practiced on 1 of|An einem der/);
  assert.deepEqual(await visits(),retryVisits);
  // #453 · once M is reached but still awaiting confirmation the same topic
  // is linked from both the secure list and the goal. Keep the second focus.
  await child.evaluate(()=>{
    const day=new Date().toISOString().slice(0,10);
    for(let i=4;i<6;i++)window.__step2.eventHook('answer',{day,skill:'numbers',level:2,qid:'synthetic-'+i,
      attempt:1,ok:true,help:false,example:false});
  });
  await sync(child);await sync(p);
  await p.reload();await card.waitFor();await sync(p);
  assert.equal(await links.count(),2);
  assert.doesNotMatch(await card.innerText(),forecast);
  await elternKindWaehlen(p,'synthetic-sibling');
  await elternKindWaehlen(p,'synthetic-child');
  assert.equal(await links.count(),2);
  await links.last().focus();
  const prior=await card.elementHandle();
  await sync(p);
  assert.equal(await prior.evaluate(el=>el.isConnected),false);
  assert.equal(await links.count(),2);
  assert.equal(await links.last().evaluate(a=>document.activeElement===a),true);
  assert.equal(new URLSearchParams((await links.last().getAttribute('href')).split('?')[1]).get('kind'),first);
  assert.deepEqual(f.errors,[]);
});
