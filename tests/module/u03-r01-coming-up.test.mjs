import {comingUpRequest} from '../bq-417-coming-up.mjs';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {elternSeite,focusQuest} from '../app-hilfen.mjs';
import {confirmed} from '../d-u01-bestaetigung.mjs';
import {modern} from '../paket3-schritt2-hilfen.mjs';

const quest='times';
const beforeOrder=['numbers','round','combos','wordprob','detective'];
const afterOrder=[...beforeOrder,quest];

test('SP01 Nr. 9 · Coming up report, availability and separate focus on the same confirmed child', {timeout: 100000},async t=>{
  const {page,K,errors}=await modern(t);
  const kid=K.page;
  const selected=await page.evaluate(()=>window.__step2.selectedId());
  assert.ok(selected);
  assert.equal(await kid.evaluate(()=>window.__step2.activeChild()),selected);

  const read=p=>p.evaluate(({selected,quest})=>{
    const app=window.__step2;
    const events=JSON.parse(localStorage.getItem('bq2_'+selected+'__events')||'[]');
    const inScope=events.filter(e=>(e.payload?.quest===quest&&(e.type==='topic_requested'||e.type==='topic_resolved'))||e.type==='list_set'||e.type==='setting_set');
    return {locked:app.isLocked(quest),focus:app.focusTopics().includes(quest),manual:app.manualSelection(),
      events:inScope.map(e=>({id:e.id,type:e.type,payload:e.payload})).sort((a,b)=>a.id.localeCompare(b.id))};
  },{selected,quest});
  const pair=async (label,first)=>{
    const second=first===page?kid:page;
    const revisions=[await confirmed(first),await confirmed(second)];
    const parent=await read(page),child=await read(kid);
    assert.deepEqual(child,parent,label);
    t.diagnostic(JSON.stringify({checkpoint:label,confirmedAt:revisions.map(x=>x.at),locked:parent.locked,focus:parent.focus,
      events:parent.events.map(e=>[e.id,e.type])}));
    return parent;
  };
  const childMath=async()=>{
    if(await kid.locator('#subject:not([hidden])').count())await kid.locator('#subjectBack').click();
    await kid.locator('#subjects .subject').filter({has:kid.locator('.name',{hasText:'Maths'})}).click();
  };
  const parentMath=async()=>{
    await elternSeite(page,'home');
    await page.locator('[data-psubj="maths"]').click();
  };
  const childOrder=()=>kid.locator('#subjectBody > .worlds:first-child [data-item]').evaluateAll(xs=>xs.map(e=>e.dataset.item).filter(x=>x!=='mix_maths'));
  const parentOrder=()=>page.locator('[data-parent-quest]').evaluateAll(xs=>xs.map(e=>e.dataset.parentQuest));
  const childReport=async()=>{
    await childMath();
    await kid.locator(`[data-school-topic="${quest}"]`).click();
    const confirmation=kid.getByRole('dialog',{name:'Thanks for telling us'});
    await confirmation.getByRole('button').click();
    assert.match(await kid.locator(`[data-locked-quest="${quest}"]`).innerText(),/✓ Asked/);
    return pair('report from child',kid);
  };
  const openReport=async()=>{
    await elternSeite(page,'home');
    const notice=page.locator('[data-child-request-notice]');
    await notice.waitFor();
    assert.match(await notice.innerText(),/We did this at school!/);
    await notice.locator('[data-request-view]').click();
  };

  const before=await pair('before',page);
  assert.equal(before.locked,true);
  assert.equal(before.focus,false);
  await parentMath(); await childMath();
  assert.deepEqual(await parentOrder(),beforeOrder);
  assert.deepEqual(await childOrder(),beforeOrder);
  const reported=await childReport();
  assert.equal(reported.locked,true);
  assert.equal(reported.events.filter(e=>e.type==='topic_requested').length,1);
  await openReport();
  await (await comingUpRequest(page)).click();
  const immediateUndo=await page.locator(`[data-punlock-undo="${quest}"]`).isVisible();
  assert.equal(immediateUndo,true,'the release from the child report shows the same immediate Undo');
  assert.match(await page.locator('.punlock-confirm').innerText(),/ist freigegeben/);
  const received=await pair('permission after parent accepted',page);
  assert.equal(received.locked,false);
  assert.equal(received.focus,false,'turning on does not move the quest into focus');
  assert.deepEqual(received.events.filter(e=>e.type==='topic_resolved').map(e=>e.payload.decision),['enable']);
  await childMath();
  assert.deepEqual(await parentOrder(),afterOrder);
  assert.deepEqual(await childOrder(),afterOrder);
  await page.locator(`[data-punlock-undo="${quest}"]`).click();
  const undone=await pair('permission withdrawn',page);
  assert.equal(undone.locked,true);
  assert.equal(await page.locator(`[data-punlock-undo="${quest}"]`).count(),0);
  assert.equal(undone.focus,false);
  await childMath();
  assert.deepEqual(await childOrder(),beforeOrder);

  // Without a report, only the ordinary release is present. Then report again.
  await parentMath();
  const ordinary=page.locator(`[data-coming-quest="${quest}"]`);
  assert.equal(await ordinary.locator('button').count(),1);
  assert.equal(await ordinary.locator('[data-request-resolve],.bq-badge--secure').count(),0);
  assert.ok(await ordinary.getByRole('button',{name:'Freigeben: Times Tables',exact:true}).isVisible());
  await childReport();
  await openReport();
  await (await comingUpRequest(page)).click();
  assert.equal(await page.locator(`[data-punlock-undo="${quest}"]`).isVisible(),true,'Coming up standard enable exposes Undo');
  const acceptedAgain=await pair('standard Coming up enable',page);
  assert.equal(acceptedAgain.locked,false);
  assert.equal(acceptedAgain.focus,false);
  await focusQuest(page,quest);
  const prioritized=await pair('separate parent focus',page);
  assert.equal(prioritized.locked,false);
  assert.equal(prioritized.focus,true);
  assert.ok(prioritized.manual.includes(quest));
  await parentMath(); await childMath();
  assert.deepEqual(await parentOrder(),afterOrder);
  assert.deepEqual(await childOrder(),afterOrder);
  assert.equal(await kid.locator(`[data-item="${quest}"] .quest-marker[aria-label="Focus"]`).isVisible(),true);
  const parentMark=await page.locator(`[data-parent-quest="${quest}"]`).innerText();
  t.diagnostic(JSON.stringify({checkpoint:'fixed sorted display and separate focus indicator',order:await childOrder(),
    parentSubjectFocus:/\b(?:Im Fokus|In focus|Focus)\b/i.test(parentMark),childMarker:'Focus',immediateUndo}));
  assert.deepEqual(errors,[]);
  assert.deepEqual(K.errors,[]);
});
