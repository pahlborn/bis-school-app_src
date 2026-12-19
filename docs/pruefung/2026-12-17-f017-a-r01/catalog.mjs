// #467 · R02 checks against the real catalog and assessed results in an isolated browser.
import assert from 'node:assert/strict';
import {openFixture} from './f017-fixture.mjs';
const f=await openFixture(),p=f.page;
try{
  for(const [n,correct,mark] of [[8,6,'C'],[9,7,'C'],[10,8,'M']]){
    const scores=Array.from({length:n},(_,i)=>['2026-12-12',2,+(i!==0&&i!==1),i!==0&&i!==1]);
    await f.seed({ev:{...f.data.ev,wordprob:scores}});
    const marker=p.locator('[data-psubj=maths] i[title="Word Problems"]');
    assert.equal(await marker.innerText(),mark);
    assert.equal(await marker.evaluate(e=>e.classList.contains('school-base')),false);
    await p.locator('[data-psubj=maths]').click();
    assert.equal(await p.locator('#parent-quest-wordprob>summary .pmark').innerText(),mark);
    console.log('Word Problems',correct+'/'+n,mark,'OK');
    await p.locator('#pBack').click();await marker.waitFor();
  }
  for(const [key,expected] of [['events',['music']],['deutsch',['anleitung']],['learner',['finish','team','school']],['reading',[]]]){
    await p.locator('#pWhere [data-psubj='+key+']').click();
    await p.locator('#pBack').waitFor();
    assert.deepEqual(await p.locator('[data-parent-quest]').evaluateAll(es=>es.map(e=>e.dataset.parentQuest)),expected);
    assert.equal(await p.locator('[data-coming-quest=trip],[data-parent-quest^="studio:"]').count(),0);
    if(['events','learner'].includes(key))assert.doesNotMatch(await p.locator('.psubjtitle').innerText(),/freigegeben/);
    if(key==='reading')assert.equal(await p.locator('[data-coming-quest]').count(),2);
    console.log(key,expected.join(',')||'0/2','OK');
    await p.locator('#pBack').click();await p.locator('#pWhere').waitFor();
  }
  assert.deepEqual(f.errors,[]);
}finally{await f.close()}
