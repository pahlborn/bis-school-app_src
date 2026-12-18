// R2 Part A focused author readback in real Chromium. Mouse clicks only; no touch emulation.
import {chromium} from '/workspace/work/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';import assert from 'node:assert/strict';
const html=await fs.readFile(new URL('../lernlabor2.html',import.meta.url),'utf8');
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const errors=[];let graphViews=0,moneyViews=0,vennViews=0,copyCases=0,narrowViews=0;
try{
 for(const language of ['de','en'])for(const variant of [0,1]){
  const page=await browser.newPage({viewport:{width:1280,height:900},hasTouch:false,isMobile:false});
  page.on('pageerror',e=>errors.push(String(e)));await page.route('**/*',r=>r.abort());await page.setContent(html);await page.waitForFunction(()=>window.LERNLABOR2);
  assert.equal(await page.evaluate(()=>navigator.maxTouchPoints),0);
  await page.click(`[data-action="language"][data-language="${language}"]`);
  const select=async id=>{await page.evaluate(id=>window.LERNLABOR2.select(id),id);await page.selectOption('#example-choice',String(variant));};
  await select('G3-DATA-GRAPH-READ');
  for(const route of ['pictograph','bar-graph']){
   await page.click('#route-switch-'+route);await page.click('#show-hint');
   const tip=await page.locator('#support-panel>p').first().innerText();
   assert.equal(tip,language==='de'?(route==='pictograph'?'Schau in die Legende: Wie viele Pflanzen zeigt ein ganzes Bild?':'Schau an die Skala: Wie viel zählt ein Abstand?'):(route==='pictograph'?'Look at the key: How many plants does one whole picture show?':'Look at the scale: What is the value of one gap?'));
   for(const action of ['solution','parallel']){
    await page.click(action==='solution'?'#show-solution':'#show-parallel');const text=await page.locator('#support-panel').innerText();
    assert.equal(/Balkendiagramm|bar graph/.test(text),route==='bar-graph');graphViews++;
   }
  }
  await select('G3-DATA-VENN');await page.click('#show-hint');await page.click('#show-parallel');
  const venn=await page.locator('#support-panel .dlc-worked').innerText();assert(!/zweite Eigenschaft|second property/.test(venn));assert(language==='de'?venn.includes('durch 3 teilbar'):venn.includes('divisible by 3'));vennViews++;
  await select('G3-MONEY-CHANGE');await page.click('#show-hint');
  for(const action of ['solution','parallel']){
   await page.click(action==='solution'?'#show-solution':'#show-parallel');
   const expected=await page.evaluate(parallel=>{const r=window.LERNLABOR2.current(),t=parallel?window.LERNLABOR2.model.parallel(r.task):r.task;return{amount:t.seed.paid-t.seed.price,denoms:t.seed.denoms};},action==='parallel');
   const rows=await page.locator('#support-panel .nmg-worked .nmg-board').evaluateAll(els=>els.map(el=>[...el.querySelectorAll('.nmg-coin')].map(c=>Number(c.textContent))));
   assert.equal(rows.length,2);assert.notDeepEqual([...rows[0]].sort((a,b)=>a-b),[...rows[1]].sort((a,b)=>a-b));
   for(const row of rows){assert(row.every(n=>expected.denoms.includes(n)));assert.equal(row.reduce((a,b)=>a+b,0),expected.amount);}moneyViews++;
  }
  await select('G3-NUM-READ');await page.click('#show-hint');await page.click('#next-hint');
  assert.equal(await page.locator('#support-panel>p').first().innerText(),language==='de'?'Hörst du Zehner im Zahlwort?':'Do you hear any tens in the number word?');copyCases++;
  await select('G3-OPS-COMPENSATE');
  for(const route of ['jumps','equations']){
   await page.click('#route-switch-'+route);
   assert.equal(await page.locator(`[data-action="check"][data-route="${route}"]`).innerText(),language==='de'?'Meine Antwort prüfen':'Check my answer');
   assert(await page.locator(`[data-way="${route}"]`).getByRole('button',{name:language==='de'?'Diesen Weg neu beginnen':'Restart this way',exact:true}).isVisible());copyCases++;
  }
  await select('G3-TIME-SET');const minutes=await page.evaluate(()=>window.LERNLABOR2.current().task.seed.time);
  for(const [delta,count] of [[60,Math.floor(minutes/60)],[5,Math.floor(minutes%60/5)],[1,minutes%5]])for(let i=0;i<count;i++)await page.getByRole('button',{name:`+${delta} min`,exact:true}).click();
  await page.locator('[data-action="check"][data-route="clock-drag"]').click();
  assert.equal(await page.locator('#feedback-clock-drag').innerText(),language==='de'?'Deine Uhr zeigt die gesuchte Zeit.':'Your clock shows the requested time.');copyCases++;
  await page.setViewportSize({width:390,height:844});
  for(const id of ['G3-TIME-SET','G3-MONEY-CHANGE','G3-DATA-GRAPH-READ']){await page.evaluate(id=>window.LERNLABOR2.select(id),id);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));narrowViews++;}
  await page.close();
 }
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({status:'PASS',browser:browser.version(),graphViews,moneyViews,vennViews,copyCases,narrowViews,pageErrors:errors,limits:'Focused author mouse/text readback. No touch emulation, iPad, child, complete acceptance or pointer-drag proof.'},null,2));
}finally{await browser.close();}
