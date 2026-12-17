// #467 · PI03-E02 · US01 R02 / US02 R01. Only synthetic profiles.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ausV1,kontenEinsetzen} from '../../werkzeug/konten.mjs';
import {appLesen} from '../../werkzeug/module.mjs';
import {appSandbox,stellbareUhr} from '../app-sandbox.mjs';
import {evidenceFixture} from '../eltern-styleguide-teil1-hilfen.mjs';

test('F-017 · a school-only grant exposes neither cached topics nor the subject request shortcut',()=>{
  const accounts=ausV1({users:['child','owner','reader'].map((user,i)=>({
    user,role:['student','parent','teacher'][i],start:{salt:Array(16).fill(i+1),hash:'11'.repeat(32)},
    ...i===1?{kinder:['child']}:{}
  }))});
  const id=name=>accounts.users.find(u=>u.user===name).id;
  const html=kontenEinsetzen(appLesen('utf8'),accounts).toString('utf8');
  const app=appSandbox({bauart:'live',uhr:stellbareUhr(Date.parse('2026-12-13T12:00Z')),anpassen:()=>html});
  const set=(k,v)=>app.setzen('bq2_'+id('child')+'__'+k,v);
  set('locked',['times']);
  set('topicRequests',{times:{day:'2026-12-10'}});
  set('ev',{numbers:Array.from({length:6},()=>['2026-12-12',2,1,true])});
  const view=user=>{
    app.holen(`parentAccess=true;adultUser=accByRef({user:'${user}'});state.routeKidId='${id('child')}';syncViewUser()`);
    return app.holen('parentHomeHTML')();
  };
  assert.match(view('owner'),/data-child-request-notice/);
  const grant=scope=>set('grants',[{id:'g-one',scope,grantee:id('reader'),from:'2026-12-01',until:'2027-01-08',by:id('owner')}]);
  grant(['school']);
  assert.doesNotMatch(view('reader'),/data-child-request-notice|data-psubj|pWhere|data-pquest/);
  assert.doesNotMatch(app.holen('parentSubjectHTML')('maths'),/parent-quest-|data-punlock/);
  grant(['learning']);
  assert.match(view('reader'),/id="pWhere"/);
  assert.match(app.holen('parentSubjectHTML')('maths'),/id="parent-quest-numbers"/);
});

test('F-017 · same five counts, topic order and sources from first scores to the sixth scored entry',async t=>{
  const day='2026-12-12';
  const {page:p,gapsKey,errors}=await evidenceFixture(t,390,{tasks:[
    {day,area:'math',std:{'M-N1':'M'},title:'Synthetic school rating',quests:['numbers']}
  ],anpassen:html=>html.replace('function assessQuest(k){','window.__redraw=renderSheets;function assessQuest(k){')});
  await p.clock.setFixedTime(new Date('2026-12-13T12:00:00Z'));
  const scores=(bits,level=2)=>[...bits].map(b=>[day,level,+b,b==='1']);
  const ev={round:[...scores('111111'),...scores('1111',3)],combos:scores('110000'),wordprob:scores('11111100'),detective:scores('110')};
  const maths=p.locator('#pWhere [data-psubj=maths]'),card=p.locator('#parent-quest-numbers'),row=card.locator(':scope > summary');
  for(const [bits,mark,source] of [['11110','M','Schule'],['111100','C','Big Quest']]){
    ev.numbers=scores(bits);
    const data={ev,locked:['library','poetry','times','fractions','area','elapsed','mass']};
    await p.evaluate(({prefix,data})=>{
      for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v));
      window.__redraw();
    },{prefix:gapsKey.slice(0,-4),data});
    assert.deepEqual(await p.locator('#pWhere .psubject .bq-muted').allTextContents(),
      ['5 von 10 Quests','3 von 3 Quests','4 von 4 Quests','1 von 1 Quest','0 von 2 Quests'].map(s=>s+' zum Üben freigegeben'));
    assert.equal(await p.locator('[data-psubj=reading] .pdots').count(),0);
    const marks=maths.locator('.pdots i');
    const read=items=>items.evaluateAll(es=>es.map(e=>[e.textContent,e.getAttribute('aria-label'),e.classList.contains('school-base')]));
    const before=await read(marks);
    assert.deepEqual(before.map(x=>x[0]),[mark,'E','RS','C','–']);
    assert.equal(before[0][2],bits.length===5);
    assert.ok(before[0][1].includes('Time & Numbers · '+source));
    assert.match(before.at(-1)[1],/Data Detective · Noch keine Einstufung/);
    await maths.focus();await p.keyboard.press('Enter');await row.waitFor();
    assert.deepEqual(await read(p.locator('.pquests .pquest > summary .pmark')),before);
    await row.focus();
    for(const [key,open] of [['Enter',true],['Space',false]]){
      await p.keyboard.press(key);
      assert.equal(await card.evaluate(e=>e.open),open);
      assert.equal(await row.evaluate(e=>document.activeElement===e),true);
      assert.equal(await card.locator(':scope > .pquest-body').isVisible(),open);
    }
    await p.locator('#pBack').click();await maths.waitFor();
    assert.equal(await maths.evaluate(e=>document.activeElement===e),true);
    assert.deepEqual(await read(marks),before);
  }
  assert.deepEqual(errors,[]);
});
