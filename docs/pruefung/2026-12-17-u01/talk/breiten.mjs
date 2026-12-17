import {appServer,appOeffnen,browserStarten,elternOeffnen,elternMenueAktion} from '../../f016/tests/app-hilfen.mjs';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const out=dirname(fileURLToPath(import.meta.url));
const server=await appServer({bauart:'live'}),browser=await browserStarten(),rows=[];
try{
 for(const lang of ['en','de']){
  const {ctx,page:p,fehler}=await appOeffnen(browser,server.url,{zeit:'2026-11-27T10:00:00Z',viewport:{width:390,height:900},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  try{
   await p.evaluate(lang=>{localStorage.setItem('bq2_kidLang',JSON.stringify(lang));localStorage.setItem('bq2_name','"Max"')},lang);
   await p.reload();await p.waitForSelector('#home h1');
   async function series(sel,name){
    const c=p.locator(sel);await c.waitFor();
    for(const theme of ['light','dark']){
     await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
     await p.evaluate(()=>document.fonts.ready);
     for(const pct of [100,150]){
      await p.evaluate(pct=>{
       const style=document.documentElement.style;
       style.setProperty('--bq-font-size',16*pct/100+'px');
       style.setProperty('--bq-h2-size',20*pct/100+'px');
      },pct);
      for(const width of [320,390,530,554,556,558,820,1280]){
       await p.setViewportSize({width,height:900});
       const data=await c.evaluate(e=>{
        const nodes=[e,...e.querySelectorAll('p,h2,summary,strong,.daily-explain-status,a')].filter(n=>n.getBoundingClientRect().height>0);
        const r=e.getBoundingClientRect(),outside=nodes.filter(n=>n.getBoundingClientRect().right>r.right+1||n.getBoundingClientRect().left<r.left-1||n.clientWidth&&n.scrollWidth>n.clientWidth+1).map(n=>n.tagName+'.'+n.className);
        return {inner:innerWidth,viewport:document.documentElement.clientWidth,doc:document.documentElement.scrollWidth,text:getComputedStyle(e).fontSize,h2:getComputedStyle(e.querySelector('h2')).fontSize,card:r.width,left:r.left,right:r.right,outside};
       });
       rows.push({lang,theme,pct,width,name,...data});
       if(width===320&&pct===150&&theme==='dark'||width===820&&pct===100&&theme==='light')await c.screenshot({path:out+'/breite-'+name+'-'+lang+'-'+width+'-'+theme+'-'+pct+'.png'});
      }
     }
    }
    await p.evaluate(()=>{const s=document.documentElement.style;s.removeProperty('--bq-font-size');s.removeProperty('--bq-h2-size');});
   }
   await p.locator('#dailyExplain summary').tap();
   await series('#dailyExplain','kind');
   await elternOeffnen(p);await elternMenueAktion(p,'[data-plang="'+lang+'"]');
   await series('#pDailyExplain','eltern');
   await p.locator('#pHelp').tap();await p.locator('#pExplainHelp summary').tap();
   await series('#pExplainHelp','hilfe');
   await p.locator('#pExplainManual').tap();
   await series('[data-manual-chapter=entdecken]','handbuch');
   assert.deepEqual(fehler,[]);
  }finally{await ctx.close();}
 }
}finally{server.close();await browser.close();writeFileSync(out+'/breiten.json',JSON.stringify(rows,null,2));}
const violations=rows.filter(r=>r.outside.length||r.left<0||r.right>r.width+1||r.doc>r.width+1);
console.log('Anzahl',rows.length,'Überstände',violations.length,JSON.stringify(violations.slice(0,5)));
