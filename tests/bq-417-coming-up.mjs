import assert from 'node:assert/strict';

// VIS-068 D02/D03 · local modern() child after the confirmed request.
// The practice settings panel keeps its own, separate resolution controls.
export async function comingUpRequest(page){
  const row=page.locator('[data-coming-quest="times"]');
  assert.equal(await row.count(),1);
  const notice=row.locator('.bq-locked-copy > .bq-badge--secure');
  const day=await page.evaluate(()=>window.__step2.read('topicRequests',{}).times.day);
  const [,month,date]=day.split('-');
  assert.equal(await notice.isVisible(),true);
  assert.equal(await notice.innerText(),`Synthetic Child: „We did this at school!“ · ${date}.${month}.`);
  const actions=row.locator('button');
  assert.deepEqual(await actions.evaluateAll(xs=>xs.map(x=>[
    x.textContent,x.getAttribute('aria-label'),x.dataset.punlock??null,x.dataset.requestResolve??null,
    x.matches('.bq-locked-copy > .bq-actions > button'),x.checkVisibility(),x.disabled,
  ])),[
    ['Freigeben','Freigeben: Times Tables','times',null,true,true,false],
    ['Nicht jetzt',null,null,'times',true,true,false],
  ]);
  assert.equal(await row.locator('[data-request-enable]').count(),0);
  return row.getByRole('button',{name:'Freigeben: Times Tables',exact:true});
}
