import {test} from 'node:test';
import assert from 'node:assert/strict';
import {styledFixture} from './paket-s-teil3-schritt1-hilfen.mjs';

test('SG-CR-002 · subject navigation stays on the right, only a disclosure turns',async t=>{
  const {page:p,errors}=await styledFixture(t);
  const subject=p.locator('#pWhere [data-psubj=maths]');
  await subject.locator('strong > span').evaluate(el=>el.textContent='Mathematics · Numbers, time and measurement');
  for(const width of [390,820,1280])for(const font of [16,24]){
    await p.setViewportSize({width,height:950});
    await p.addStyleTag({content:':root {font-size:'+font+'px !important;--bq-font-size:'+font+'px !important}'});
    await p.evaluate(()=>document.fonts.ready);
    const m=await subject.evaluate(e=>{
      const arrow=e.querySelector('.pnav-arrow'),r=e.getBoundingClientRect(),a=arrow.getBoundingClientRect(),title=e.querySelector('strong').getBoundingClientRect();
      return {right:r.right-a.right<30,centred:Math.abs(a.top+a.height/2-title.top-title.height/2)<1,
        clear:e.querySelector('strong span').getBoundingClientRect().right<=a.left&&e.querySelector('.pdots').getBoundingClientRect().top>=a.bottom,
        fits:e.scrollWidth<=e.clientWidth&&document.documentElement.scrollWidth<=innerWidth,
        static:getComputedStyle(arrow).transform==='none',target:r.height>=44&&r.width>=44};
    });
    assert.ok(Object.values(m).every(Boolean),JSON.stringify({width,font,m}));
  }
  await subject.focus();await p.keyboard.press('Enter');
  const card=p.locator('#parent-quest-numbers'),head=card.locator(':scope > summary');
  await head.waitFor();
  const turn=()=>head.evaluate(el=>{
    if(getComputedStyle(el,'::after').content!=='none'||el.querySelectorAll('svg').length!==1)throw Error('duplicate topic arrow');
    return getComputedStyle(el.querySelector('svg')).transform;
  });
  const closed=await turn();
  await head.focus();await p.keyboard.press('Space');
  assert.equal(await card.evaluate(e=>e.open),true);
  assert.notEqual(await turn(),closed);
  await head.click({position:{x:8,y:16}});
  assert.equal(await card.evaluate(e=>e.open),false);
  assert.equal(await turn(),closed);
  assert.deepEqual(errors,[]);
});
