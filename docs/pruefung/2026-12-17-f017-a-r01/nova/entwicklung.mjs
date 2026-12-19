// Entwurfsstände der Storys vor F01. Keine Kundenansichten.
import {chromium} from 'playwright';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const [r2,r5,r10,out]=process.argv.slice(2);
const browser=await chromium.launch();
const result=[];
mkdirSync(out,{recursive:true});
try{
 for(const [rev,file] of [r2,r5,r10].entries()){
   const version=['R07.2','R07.5','R07.10'][rev],sha=createHash('sha256').update(readFileSync(file)).digest('hex');
   const p=await browser.newPage({viewport:{width:390,height:1200}});
   p.setDefaultTimeout(7500);
   await p.goto(pathToFileURL(file).href);
   const tile=p.locator('button[data-subject-name="Maths"]');
   await tile.waitFor();
   const panel=tile.locator('../..');
   const item={version,sha,cards:await panel.locator('[data-subject-name]').allInnerTexts()};
   await panel.screenshot({path:resolve(out,version+'-overview.png')});
   await tile.press('Enter');
   const frame=p.frameLocator('[data-quest-seven] iframe');
   const button=p.locator('[data-time17]');
   if(rev>0){
     await button.waitFor();
     await p.locator('.f17index').screenshot({path:resolve(out,version+'-maths.png')});
     item.closed=await button.getAttribute('aria-expanded');
     await button.press('Enter');
     item.open=await button.getAttribute('aria-expanded');
   }
   await frame.locator('#cards').waitFor();
   item.focus=await p.evaluate(()=>document.activeElement?.tagName==='IFRAME'?document.activeElement.contentDocument.activeElement?.id:document.activeElement?.tagName);
   item.first=await frame.locator('#cards').innerText().then(s=>s.slice(0,320));
   item.titleInCard=await frame.locator('#cards h2:visible').count();
   if(rev===2){assert.equal(item.closed,'false');assert.equal(item.open,'true');await button.press('Space')}
   const back=p.locator('[data-bq-page="2"] a[href^="#seite-1"]').filter({hasText:'Übersicht'}).first();
   await back.click();await tile.waitFor();
   item.returnText=await tile.innerText();
   result.push(item);
   await p.close();
 }
}finally{await browser.close();writeFileSync(resolve(out,'Stufen.json'),JSON.stringify(result,null,2)+'\n')}
