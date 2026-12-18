import {resolve,join} from 'node:path';
import {writeFileSync,mkdirSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]),out=resolve(process.argv[3]);
mkdirSync(out,{recursive:true});
const {appServer,browserStarten,appOeffnen}=await import(join(root,'tests/app-hilfen.mjs'));
const {appSandbox,stellbareUhr}=await import(join(root,'tests/app-sandbox.mjs'));
const date='2026-12-18T12:00Z',sheets=[476,477].map(seed=>appSandbox({bauart:'test',seed,uhr:stellbareUhr(Date.parse(date))}).holen('buildSheet')(['numbers']));
sheets[1].id='s-dbd2bdbb'+'c'.repeat(24);
const server=await appServer({bauart:'test',anpassen:s=>s.replace('function renderMySheets(){','window.xx={renderMySheets}; function renderMySheets(){')});
const browser=await browserStarten(),results=[];
const sha=createHash('sha256').update(readFileSync(join(root,'index.html'))).digest('hex');
assert.equal(sha,'cf501ea6ccd63ef16e130b5a1c2d98cde5c20c3da15f90c1ec782ed95a279780');
const css='@media(max-width:500px){#play .topbar:has(> #worldChip[data-sheet-code]){flex-wrap:wrap}#worldChip[data-sheet-code]{max-width:100%;order:1;flex:1 0 100%;text-align:center}}';
try{const {page:p,fehler}=await appOeffnen(browser,server.url,{viewport:{width:320,height:900},hasTouch:true,zeit:date});
p.setDefaultTimeout(7500);
await p.evaluate(ss=>{localStorage.setItem('bq2_sheets',JSON.stringify(ss)); xx.renderMySheets();},sheets);
await p.locator('[data-mysheet]').first().click();
for(const probe of [false,true]){
 if(probe)await p.addStyleTag({content:css});
 for(const width of [320,390,500,501,820]){
  await p.setViewportSize({width,height:900});
  for(const size of [100,150]){
   const bar=p.locator('#play .topbar');
   await bar.evaluate((bar,size)=>{const all=[bar,...bar.querySelectorAll('*')];all.forEach(e=>e.style.removeProperty('font-size'));if(size===150){const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));all.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*1.5+'px','important'));}},size);
   const v=await p.locator('#worldChip').evaluate(e=>{
    const r=document.createRange(),s=e.firstChild,t=s.textContent;
    r.setStart(s,t.length-8);r.setEnd(s,t.length);
    return {text:t,labelWidth:e.clientWidth,height:e.clientHeight,bar:e.parentNode.clientHeight,over:Math.max(e.scrollWidth-e.clientWidth,e.parentNode.scrollWidth-e.parentNode.clientWidth),codeLines:r.getClientRects().length};
   });
   results.push({probe,width,size,...v});
   if(width===320)await bar.screenshot({path:join(out,(probe?'Probe':'App')+'-'+size+'.png')});
  }
 }
}
assert.deepEqual(fehler,[]);
console.table(results);writeFileSync(join(out,'chip.json'),JSON.stringify({sha,css,chromium:browser.version(),utc:new Date().toISOString(),results},null,2)+'\n');
}finally{await browser.close();server.close()}
