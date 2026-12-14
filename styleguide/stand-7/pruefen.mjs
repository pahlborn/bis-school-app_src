import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
const url=process.argv[2]?pathToFileURL(process.argv[2]):new URL('./index.html',import.meta.url);
const errors=[];
try {
 const p=await browser.newPage();
 p.setDefaultTimeout(4000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('requestfailed',r=>errors.push(r.url().slice(0,100)));
 await p.goto(url.href);
 const go=async(hash,selector)=>{
  await p.evaluate(h=>location.hash=h,hash);
  await p.locator(selector).first().waitFor({state:'attached'});
 };
 assert.equal(await p.evaluate(()=>window.bqStyleguideStand.delivery),7);
 await go('alle','.sg-gallery');
 assert.equal(await p.locator('.sg-gallery [data-bq-page]').count(),19);
 await go('seite-2','[data-sg-page-frame="2"]');
 await p.frameLocator('iframe[data-seven]').locator('#switcher').waitFor();
 await go('seite-3','[data-sg-page-frame="3"]');
 assert.equal(await p.locator('[data-bq-page="3"] > details').count(),5);
 for(const key of ['practice-focus','rewards','evaluations','data']){
  await go('seite-3?bereich=handbuch','#handbuch[open]');
  await p.locator('#handbuch a[href$="='+key+'"]').click();
  await p.locator('.s7 [aria-current="page"][href$="='+key+'"]').waitFor();
 }
 await go('warten','.s7 [data-wait] button');
 await p.locator('[data-wait] button').click();
 await p.locator('.s7-spin').waitFor();
 await go('quest','iframe[data-seven]');
 const f=p.frameLocator('iframe[data-seven]');
 await f.locator('#switcher').waitFor();
 for(const width of [390,820,1280]){
  await p.setViewportSize({width,height:900});
  for(const theme of ['light','dark']){
   await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   await f.locator('html[data-theme="'+theme+'"]').waitFor();
   for(const lang of ['de','en-US']){
    if(await f.locator('html').getAttribute('lang')!==lang)await f.locator('#lang').click();
    for(const i of [3,4,0,1,2]){
     await f.locator('[data-i="'+i+'"]').click();
     await f.locator('body').evaluate(body=>body.querySelectorAll('details[data-part]').forEach(x=>x.open=true));
     const values=await f.locator('body').evaluate(body=>({
      overflow:body.scrollWidth-body.clientWidth,
      moons:[...body.querySelectorAll('.past .rest')].map(e=>e.getBoundingClientRect().width),
      sizes:[...new Set([...body.querySelectorAll('.history .level')].map(e=>e.offsetWidth))],
      lang:body.ownerDocument.documentElement.lang
     }));
     assert.equal(values.overflow,0,JSON.stringify({width,theme,i,values}));
     assert.deepEqual(values.moons,i>=3?[16]:[]);
     assert.equal(values.sizes.length,1);
     assert.equal(values.lang,lang);
    }
   }
  }
 }
 await f.locator('#source').click();
 await f.locator('dialog[open] button').click();
 await go('aenderungen','.s7 table');
 assert.deepEqual(errors,[]);
 console.log('OK · 19 öffentliche Seiten, 4 Handbuchziele, Neuversuch, 60 Quest-Fälle, Evaluation und Änderungsprotokoll');
}finally{await browser.close()}
