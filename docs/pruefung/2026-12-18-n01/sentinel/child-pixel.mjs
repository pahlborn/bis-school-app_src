import fs from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {test,a,cwd,sha} from './qa.mjs';
await test(async({page,el,seed,record,step})=>{
 const q=JSON.parse(fs.readFileSync(join(cwd,'tests/fixtures/ueh-r02.json'))).find(x=>x.id==='01.1').q;
 await seed(a,{bridgeNext:[q]});
 await el('#subjects button.subject').filter({hasText:'Maths'}).first().click();await el('#subjectBody [data-item=numbers]').click();
 const svg=el('#qVisual svg');await svg.waitFor();await svg.scrollIntoViewIfNeeded();
 for(const ms of [0,500,500]){
  step(ms);
  if(ms)await page.waitForTimeout(ms);
  const info=await svg.evaluate(x=>({rect:x.getBoundingClientRect().toJSON(),draw:x.innerHTML,animations:document.getAnimations().map(a=>[a.animationName,a.playState])}));
  const png=await svg.screenshot({animations:'disabled'});
  record({ms,rect:info.rect,animations:info.animations,pixels:sha(png),drawing:sha(info.draw)});
 }
 assert.equal(await el('#qPrompt').innerText(),'What time does the clock show?');
 assert.deepEqual(await el('#qAnswers .opt').allInnerTexts(),q.options);
});
