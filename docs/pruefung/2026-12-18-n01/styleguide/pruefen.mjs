// Start with Node from the repository root. No external requests.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const file=new URL('./Big-Quest-Styleguide-8-Doku-R07.25-N01.html',import.meta.url);
const errors=[];
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:1280,height:960}});
 page.on('pageerror',err=>errors.push(err.message));
 await page.route(/^https?:/,r=>r.abort());
 page.setDefaultTimeout(5000);
 await page.goto(file.href+'#seite-1');
 await page.locator('#piOpen').click();
 const pane=page.locator('#piDetail');
 for(const [id,title,anchors] of [
   ['BQ-PI03','Lernentwicklung verstehen',[]],
   ['BQ-PI03-E03','Fach und Lernverlauf',['#t01','#t02','#t03','#t05']],
   ['BQ-PI07','Orientierung und Hilfe',['#ziel']],
   ['BQ-PI07-E02','Hilfe und Handbuch',['#t04']]
 ]){
   await page.locator('#piRows [data-entry="'+id+'"]').click();
   assert.equal(await pane.locator('h2').innerText(),title);
   const main=await pane.innerText();
   if(id==='BQ-PI07')assert.match(main,/R01 · Entwurf zur Freigabe[\s\S]*nächsten Schritt/);
   if(id==='BQ-PI07-E02')assert.match(main,/Learning Goals[\s\S]*ohne Vornamen/);
   const urls=await pane.locator('a').evaluateAll(as=>as.map(a=>a.href));
   for(const anchor of anchors)assert.ok(urls.some(u=>u.endsWith('/README.md'+anchor)),anchor);
   if(id.includes('-E'))assert.ok(urls.some(u=>u.endsWith('7838703668')));
   console.log(id,title,...anchors);
 }
 await page.locator('#piQuery').fill('N01');
 assert.equal(await page.locator('#piRows .piIndent').count(),2);
 // The dialog restores focus in its asynchronous close handler.
 await page.locator('#piDoc').evaluate(dialog=>{
   dialog.addEventListener('close',()=>{window.piClosed=true},{once:true});
 });
 await page.locator('#piClose').click();
 await page.waitForFunction(()=>window.piClosed===true);
 assert.equal(await page.evaluate(()=>document.activeElement.id),'piOpen');
 await page.locator('button.f17tile').press('Enter');
 await page.locator('[data-time17]').press('Enter');
 const f=page.frameLocator('#topic17 iframe');
 await f.locator('[data-i="1"]').evaluate(e=>e.click());
 const support=f.locator('#cards .card [data-part=support]');
 if(!await support.evaluate(e=>e.open))await support.locator(':scope > summary').press('Enter');
 const header=f.locator('.places079:not(:has(br)) small').first();
 await header.waitFor();
 assert.equal(await header.evaluate(el=>getComputedStyle(el).whiteSpace),'nowrap');
 assert.deepEqual(errors,[]);
 console.log('PI search, four views, references, goal status and numeric table in the corrected guide passed.');
}finally{await browser.close()}
