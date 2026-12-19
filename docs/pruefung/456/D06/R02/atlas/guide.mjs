import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as file} from 'node:fs';
import {createHash} from 'node:crypto';
const [guide,app]=process.argv.slice(2);
const url=pathToFileURL(guide).href;
const sha=p=>createHash('sha256').update(file(p)).digest('hex');
const browser=await chromium.launch({executablePath:process.env.BQ_CHROMIUM});
console.log(JSON.stringify({version:browser.version(),app:sha(app),guide:sha(guide)}));
try{
for(const lang of ['de','en']){
 const p=await browser.newPage({viewport:{width:960,height:850},reducedMotion:'reduce'});
 p.setDefaultTimeout(3800);
 p.on('pageerror',e=>console.log('Error',e.message));
 await p.route(/^https?:/,r=>r.abort());
 await p.goto(url+'#seite-19?meldung=BQ-2004');
 if(lang==='en')await p.locator('main [data-language-toggle]').first().click();
 const codes=await p.locator('main [data-message]').evaluateAll(els=>els.map(e=>e.dataset.message).sort());
 console.log(lang,codes);
 assert.deepEqual(codes,[2,3,4,5,6,7].map(n=>'BQ-200'+n));
 for(const code of codes){
  const msg=p.locator('main [data-message="'+code+'"]');
  const retry=msg.locator('xpath=following-sibling::*[1]//button').first();
  assert.equal(await retry.innerText(),lang==='en'?'Check again':'Erneut prüfen');
  await msg.locator('a').click();
  const issue=p.locator('main [data-l4-issue="'+code+'"]');
  await issue.locator('summary').waitFor();
  await p.waitForFunction(c=>document.activeElement?.closest('[data-l4-issue]')?.dataset.l4Issue===c,code);
  assert.equal(await issue.evaluate(e=>e.open&&e.closest('#meldungen').open),true);
  const title=await issue.locator('summary').innerText();
  assert.ok(title.includes(code));
  const content=await issue.innerText();
  const back=p.locator('main .bq-flow-nav a[href="#seite-19?meldung='+code+'"]');
  assert.equal(await back.innerText(),lang==='en'?'‹ Back':'‹ Zurück');
  if(code==='BQ-2004'){
   const action=file(app,'utf8').split('\n').find(x=>x.includes(lang==='en'?'At the top of the page, select':'Wählen Sie oben auf der Seite')).trim().split("'")[1];
   assert.ok(content.includes(action));
  }
  await back.click();
  await msg.waitFor();
  await p.waitForFunction(c=>document.activeElement?.closest('[data-message]')?.dataset.message===c,code);
  await p.keyboard.press('Tab');
  assert.ok(await retry.evaluate(e=>e===document.activeElement));
  console.log(JSON.stringify({lang,code,title,help:true,return:true,retry:true}));
 }
 await p.close();
}
}finally{await browser.close()}
