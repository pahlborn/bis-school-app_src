// Joint integration only. Run at the local composition's root.
import {openFixture,input} from './n01-fixture.mjs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const hash=createHash('sha256').update(readFileSync('index.html')).digest('hex');
assert.equal(hash,'4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d');
console.log(hash);
for(const id of ['A1','A2','A3']){
  const f=await openFixture({id}),p=f.page;
  try{
    const tile=p.locator('#pWhere [data-psubj=maths]'),card=p.locator('#parent-quest-numbers');
    const row=card.locator(':scope>summary'),day=input(id).data.ev.numbers[0][0];
    for(const lang of ['de','en'])for(const width of [390,1280]){
      await f.show({lang,viewport:{width,height:920}});
      await p.locator('#pBack').click();
      await tile.waitFor();
      const mark=tile.locator('.pdots i').first();
      assert.equal(await mark.innerText(),'M');
      assert.equal(await mark.evaluate(e=>e.classList.contains('school-base')),false);
      await tile.focus();
      await p.keyboard.press('Enter');
      await row.waitFor();
      assert.equal(await row.locator('.bq-quest-mark').innerText(),'M');
      assert.equal(await row.locator('.bq-quest-mark--outline').count(),0);
      await row.focus();
      await p.keyboard.press('Space');
      await card.locator('.qh-before').waitFor();
      assert.equal(await card.locator('.pqn').count(),1);
      const stations=await card.locator('.qh-history li').evaluateAll(nodes=>nodes.map(el=>[
        el.dataset.milestone,el.querySelector('time')?.dateTime,el.querySelector('.qh-level span').innerText,
        getComputedStyle(el,'::after').content==='none'||getComputedStyle(el,'::after').display==='none']));
      assert.deepEqual(stations,[[id==='A3'?'last':'prior',day,'Meeting expectations (M)',true],
        ['school','2026-12-12','Consolidating (C)',true]]);
      assert.equal(await card.locator('[data-moon=moon]').count(),Number(id==='A3'));
      assert.equal(await card.locator('details[open]').count(),0);
      assert.match(await card.locator('[data-grade-score]').innerText(),lang==='de'?/^Vor der Evaluation hat Mia alle 6/:/^Before the evaluation, Mia answered all 6/);
      await p.keyboard.press('Enter');
      assert.equal(await card.evaluate(e=>e.open),false);
      await p.locator('#pBack').click();
      await tile.waitFor();
      assert.ok(await tile.evaluate(e=>document.activeElement===e));
      assert.equal(await mark.innerText(),'M');
      assert.deepEqual(f.errors,[]);
      console.log('PASS',id,lang,width,day,'M / M / M → C / M',id==='A3'?'moon':'dot');
      await p.keyboard.press('Enter');
      await row.waitFor();
    }
  }finally{await f.close()}
}
