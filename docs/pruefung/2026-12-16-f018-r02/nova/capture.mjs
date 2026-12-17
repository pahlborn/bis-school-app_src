import { chromium } from 'playwright';
import { resolve,join } from 'node:path';
import { mkdirSync,readFileSync,writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
import { openReference, cases, revision, sha256, signature } from './cards.mjs';
import { record, enlarge } from './measure.mjs';

// node capture.mjs guide OUTPUT GUIDE.html
// node capture.mjs before|after OUTPUT APP_ROOT FIXTURE.mjs
const [mode,output,source,fixtureFile]=process.argv.slice(2);
const reference=mode==='guide';
assert(['guide','before','after'].includes(mode));
const out=resolve(output),root=resolve(source);
const extra=reference?undefined:[338,752,820];
const widths=[390,820,1280];
mkdirSync(out,{recursive:true});
const browser=reference?await chromium.launch():null;
const openFixture=!reference&&(await import(pathToFileURL(resolve(fixtureFile)))).openFixture;
const manifest={mode,at:new Date().toISOString(),node:process.version,
  ...(reference?{revision,signature,browser:browser.version()}:
    {index:sha256(readFileSync(join(root,'index.html'))),fixture:sha256(readFileSync(fixtureFile))}),
  records:[]};
try{
  const sg=reference?await openReference(browser,root,{width:820,height:1280}):null;
  for(const id of cases.filter(id=>!process.env.IDS||process.env.IDS.split(',').includes(id))){
    const env=reference?sg:await openFixture({root,id});
    try{
      const cdp=mode==='after'?await env.page.context().newCDPSession(env.page):null;
      for(const width of widths){
        const viewport={width,height:1280};
        const desired=extra?.[widths.indexOf(width)];
        if(reference)await sg.page.setViewportSize(viewport);
        for(const lang of ['de','en'])for(const theme of ['light','dark'])for(const fontScale of [1,1.5]){
          const key=[id,lang,width,theme,fontScale*100].join('-');
          if(process.env.ONLY&&!key.includes(process.env.ONLY))continue;
          let card,natural,style;
          if(reference){
            await sg.configure(lang,theme);
            card=await sg.load(id);
            natural=(await card.boundingBox()).width;
            await enlarge(card,fontScale);
          }else{
            card=await env.show({lang,theme,viewport,fontScale:1});
            manifest.browser=env.page.context().browser().version();
            natural=(await card.boundingBox()).width;
            // Change only the two outer containers. The actual card CSS is untouched.
            style=await env.page.addStyleTag({content:
              (desired>natural?'#app {max-width:100% !important}':'')+
              '.pquests {width:'+desired+'px !important; margin-inline:auto !important}'});
            await enlarge(card,fontScale);
          }
          await card.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
          if(!reference){
            assert.equal(await env.page.evaluate(()=>visualViewport.offsetLeft),0,'crop '+key);
            assert.equal(await env.page.evaluate(()=>document.documentElement.clientWidth),width,'viewport '+key);
          }
          if(cdp)assert.equal(await card.getAttribute('lang'),lang==='de'?'de':'en-US');
          const result=await record(card,join(out,key),cdp);
          if(style)await style.evaluate(e=>e.remove());
          if(desired)assert(Math.abs(result.width-desired)<.02,key+' measured '+result.width+' expected '+desired);
          manifest.records.push({key,id,lang,theme,viewport,fontScale,natural,...result});
          writeFileSync(join(out,'manifest.json'),JSON.stringify(manifest,null,2));
        }
      }
      console.log(new Date().toISOString(),mode,id,manifest.records.length);
    }finally{if(!reference)await env.close()}
  }
}finally{await browser?.close()}
