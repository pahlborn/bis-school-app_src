import fs from 'node:fs';
import {join,dirname} from 'node:path';
import assert from 'node:assert/strict';
import {test,pre,parent,a,cwd,sha} from './qa.mjs';
await test(async({page,el,seed,route,id,login,language,cdp,record,step})=>{
 const q=JSON.parse(fs.readFileSync(join(cwd,'tests/fixtures/ueh-r02.json'))).find(x=>x.id==='01.1').q;
 const check=async(sel,stage,lang)=>{
   const svg=el(sel);await svg.waitFor();await svg.scrollIntoViewIfNeeded();
   const first=await svg.screenshot({animations:'disabled'});
   if(stage==='parent'){
     const before=await svg.ariaSnapshot();
     assert.ok(before.includes('1 2 3 4 5 6 7 8 9 10 11 12'));
     const n=await svg.evaluate(x=>{const labels=x.querySelectorAll('text');labels.forEach(t=>t.setAttribute('aria-hidden','true'));return labels.length;});
     assert.equal(n,12);
     const after=await svg.ariaSnapshot();assert.ok(!after.includes('1 2 3 4 5 6 7 8 9 10 11 12'));
     record({isolatedLocalDOM:true,lang,before,after,labels:n});
   }
   const png=await svg.screenshot({animations:'disabled'});
   assert.equal(sha(first),sha(png),'visible glyphs changed');

   const {nodes}=await cdp.send('Accessibility.getFullAXTree');
   const images=nodes.filter(n=>!n.ignored&&n.role.value==='image'&&/Analogue clock|Analog clock|Analoge Uhr/.test(n.name?.value||''));
   assert.equal(images.length,1);
   const name=images[0].name.value;
   const exact=nodes.filter(n=>!n.ignored&&n.name?.value===name);
   assert.equal(exact.length,1);
   const idx=new Map(nodes.map(n=>[n.nodeId,n]));
   const descendants=node=>(node.childIds||[]).flatMap(id=>idx.has(id)?[idx.get(id),...descendants(idx.get(id))]:[]);
   const children=descendants(images[0]).filter(n=>!n.ignored&&n.name?.value).map(x=>[x.role.value,x.name.value]);
   if(stage==='child'||pre)assert.equal(name,'Analogue clock');
   else{
     assert.equal(children.length,0);
     assert.equal(name,lang==='de'?'Analoge Uhr. Der lange Zeiger zeigt auf die 1. Der kurze Zeiger steht knapp nach der 10.':'Analog clock. The long hand points to 1. The short hand is just past 10.');
   }
   record({stage,lang,name,axCount:exact.length,children,pixels:sha(png),size:await svg.evaluate(x=>[x.clientWidth,x.clientHeight]),drawing:sha(await svg.innerHTML())});
 };
 step('child');
 await seed(a,{bridgeNext:[q]});
 await el('#subjects button.subject').filter({hasText:'Maths'}).first().click();await el('#subjectBody [data-item=numbers]').click();
 assert.equal(await el('#qPrompt').innerText(),'What time does the clock show?');
 assert.deepEqual(await el('#qAnswers .opt').allInnerTexts(),q.options);
 await check('#qVisual svg','child','en');
 await el('#qAnswers .opt').filter({hasText:'10:55'}).click();
 const saved=()=>page.evaluate(k=>['ev','attempts','due'].map(name=>JSON.parse(localStorage.getItem(k+name)||'null')),'bq2_'+id(a)+'__');
 const data=await saved();assert.equal(data[2].length,1);assert.equal(data[1][0].response,'10:55');assert.equal(data[2][0].q.visual,q.visual);
 await el('#quitBtn').click();await el('#subjectBack').click();await login(parent);
 for(const lang of ['en','de']){
   step(lang);
   await language(lang);await route('#eltern/fach/maths/numbers?kind='+encodeURIComponent(id(a)));
   const card=el('#parent-quest-numbers[open]');
   for(const area of [card.locator('[data-part=data]'),card.locator('.phelpq')]){
     await area.waitFor();if(!await area.evaluate(x=>x.open))await area.locator('summary').first().press('Enter');
   }
   assert.equal(await card.locator('[data-ueh-first] span').innerText(),'10:55');
   assert.equal(await card.locator('[data-ueh-answer] span').innerText(),'10:05');
   await check('#parent-quest-numbers [data-ueh-visual] svg','parent',lang);
   assert.deepEqual(await saved(),data);
 }
});
