import { chromium } from 'playwright';
import { readFileSync,writeFileSync,mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve,join } from 'node:path';
import assert from 'node:assert/strict';
import { cases,sha256 } from './cards.mjs';
import { measure,enlarge } from './measure.mjs';

// Additional R01 cross-check of the five historical closed cards.
const [reference,out,stand7,r07]=process.argv.slice(2);
const sources=[
  ['SG7',stand7,'aa7ab2797905b49de72f97305238cb82a6090f2db56fe7ea17579e8a536f21a9'],
  ['R07',r07,'5b9a15a20dead85ff5103d2b84d93e17c08b349b10deff9c8c52ddb726c6ad2f']
];
const records=JSON.parse(readFileSync(join(reference,'manifest.json'))).records.filter(r=>cases.indexOf(r.id)<5);
assert.equal(records.length,120);
const browser=await chromium.launch();
const result=[];
mkdirSync(out,{recursive:true});
try{
  for(const [label,file,hash] of sources){
    assert.equal(sha256(readFileSync(file)),hash);
    const page=await browser.newPage({locale:'de-DE',timezoneId:'UTC'});
    await page.route(/^https?:/, req=>req.abort());
    await page.goto(pathToFileURL(resolve(file)).href+'#seite-2');
    const frame=await (await page.locator('iframe[data-seven]').elementHandle()).contentFrame();
    const card=frame.locator('#cards > article.card');
    await card.waitFor({state:'attached'});
    for(const {key,id,lang,theme,viewport,fontScale} of records){
      const target=JSON.parse(readFileSync(join(reference,key,'closed.json')));
      await page.setViewportSize(viewport);
      const frameEl=page.locator('iframe[data-seven]');
      await frameEl.evaluate(e=>{e.style.removeProperty('width');e.style.removeProperty('max-width')});
      const native=(await card.boundingBox()).width;
      if(label==='SG7')await frameEl.evaluate((e,w)=>{
        e.style.setProperty('max-width','none','important');
        e.style.setProperty('width',w+'px','important');
      },target.docWidth);
      await frame.evaluate(([l,t])=>window.updateCard(l,t),[lang,theme]);
      await frame.locator('#switcher button[data-i="'+cases.indexOf(id)+'"]').evaluate(e=>e.click());
      await enlarge(card,fontScale);
      await frame.evaluate(()=>document.fonts.ready);
      const old=await card.evaluate(measure);
      const fields=Object.keys(old).filter(k=>JSON.stringify(target[k])!==JSON.stringify(old[k]));
      result.push({label,key,native,actualWidth:old.card.box[2],different:fields});
      if(key.includes('-de-820-light-100'))await card.screenshot({path:join(out,label+'-'+id+'.png')});
    }
    await page.close();
  }
}finally{await browser.close()}
writeFileSync(join(out,'legacy.json'),JSON.stringify(result));
console.log(result.length,result.filter(x=>x.different.length).length,result.find(x=>x.different.length));
