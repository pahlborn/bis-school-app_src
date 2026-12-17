// Referenz-Regression US02 S03. Die ältere Detailkarte bleibt eine eigenständige Guide-Ansicht.
import {chromium} from 'playwright';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const [r2,r5,r10,out]=process.argv.slice(2);
const pins=['d359759254f789220e7c543daefd2a3eb869a5c5c4d7bf684b550e9305d1cca2','165a87b52edecb0f4ff7431236874e68bca50dc8534a1a4dbd6f6c2517332aed','fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b'];
const sha=x=>createHash('sha256').update(x).digest('hex');
const browser=await chromium.launch();
const result=[['Stand','Breite','Sprache','Modus','Wahl','Titel','Verlaufstext SHA-256','Überstand (px)']];
mkdirSync(out,{recursive:true});
try{
 for(const [rev,file] of [r2,r5,r10].entries()){
   const version=['R07.2','R07.5','R07.10'][rev];
   assert.equal(sha(readFileSync(file)),pins[rev]);
   for(const width of [390,1280]){
    const en=width===1280;
    const page=await browser.newPage({viewport:{width,height:1400}});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    page.setDefaultTimeout(7500);
    await page.goto(pathToFileURL(file).href+'#quest');
    const card=page.frameLocator('[data-quest-seven] iframe');
    await card.locator('#switcher').waitFor();
    if(en){
      await page.locator('#sg-controls-toggle').click();
      await page.locator('select[name=theme]').selectOption('dark',{force:true});
      await page.locator('#sg-controls-toggle').click();
      await card.locator('#lang').click();
    }
    for(let i=0;i<11;i++){
      await card.locator('#caseGroup').selectOption(i<5?'0':i<8?'1':'2');
      await card.locator('[data-i="'+i+'"]').click();
      const label=await card.locator('#switcher [aria-pressed=true]').innerText();
      const data=await card.locator('#cards').evaluate(async c=>{
        await document.fonts.ready;
        return {title:c.querySelector('h2')?.innerText,text:c.querySelector('.history')?.innerText.replace(/\s+/g,' '),overflow:c.scrollWidth-c.clientWidth,
          lang:c.ownerDocument.documentElement.lang,theme:c.ownerDocument.documentElement.dataset.theme};
      });
      console.log(version,width,label,data);
      if(i===0&&width===390)await card.locator('#cards').screenshot({path:resolve(out,version+'.png')});
      result.push([version,width,data.lang,data.theme,label,data.title,sha(data.text||''),data.overflow]);
      assert.equal(data.title,'Time & Numbers');
      assert(data.text);
    }
    assert.deepEqual(errors,[]);
    await page.close();
   }
 }
}finally{await browser.close();writeFileSync(resolve(out,'Quest.tsv'),result.map(r=>r.join('\t')).join('\n')+'\n')}
