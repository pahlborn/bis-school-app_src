/* Isolated browser acceptance test for styleguide only. Run: node styleguide/pruefen.mjs [--bilder] */
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile, mkdir} from 'node:fs/promises';
import {resolve, dirname, extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const repo=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const photos=process.argv.includes('--bilder');
const out=resolve(repo,'docs/styleguide/lieferung2-a-bilder');
if(photos)await mkdir(out,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg'};
const server=createServer(async(req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const relative=path==='/styleguide/'?'styleguide/index.html':path.slice(1);
    if(!(/^styleguide\/(index\.html|bausteine\.css|styleguide\.js|stand\.js|lieferung2-(?:23|5614|711|1213|15)\.js|lieferung4-(?:admin|global|concept)\.js|lieferung6-meldungen\.js)$/.test(relative)||/^docs\/styleguide\/bilder\/soll-(?:0[1-9]|1[0-5])-voll\.jpg$/.test(relative))) {res.writeHead(404);res.end();return;}
    const bytes=await readFile(resolve(repo,relative));res.writeHead(200,{'Content-Type':mime[extname(relative)]});res.end(bytes);
  }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port+'/styleguide/';
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const results=[],errors=[];
function check(cond,label){assert.ok(cond,label);}
async function measure(page,selector="body"){
 return page.evaluate(selector=>{
  const scope=document.querySelector(selector)||document.body;
  const visible=e=>e.checkVisibility()&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
  const controls=[...scope.querySelectorAll('button,a[href],select,input,textarea,summary')].filter(visible);
  // WCAG 2.2 2.5.8 inline exception: only explicit, valid prose anchors.
  // Keep their contrast and count; all other targets retain the 44px check.
  const inline=controls.filter(e=>e.matches('a.bq-inline-link'));
  const inlineErrors=inline.flatMap(e=>{
   const c=getComputedStyle(e), prose=e.closest('p,.bq-evaluation-impact'), reasons=[];
   if(!prose||!prose.textContent.replace(e.textContent,'').trim())reasons.push('no prose context');
   if(c.display!=='inline'||c.textDecorationLine!=='underline')reasons.push('not inline underlined');
   if(['paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft'].some(k=>parseFloat(c[k])!==0))reasons.push('artificial spacing');
   if(c.lineHeight!==getComputedStyle(e.parentElement).lineHeight)reasons.push('line height');
   const next=e.nextSibling;if(next?.nodeType===3&&/^\s+[,.;:!?]/.test(next.textContent))reasons.push('whitespace before punctuation');
   if(next?.nodeType===3&&/^[,.;:!?]/.test(next.textContent)){
    const r=document.createRange();r.selectNodeContents(e);const rects=[...r.getClientRects()],last=rects.at(-1);
    r.setStart(next,0);r.setEnd(next,1);const punct=r.getBoundingClientRect();
    if(last&&Math.abs(last.top-punct.top)<2&&punct.left-last.right>1.5)reasons.push('gap before punctuation');
   }
   return reasons.length?[{label:e.textContent,reasons}]:[];
  });
  const small=controls.filter(e=>!e.matches('a.bq-inline-link')).map(e=>({label:(e.getAttribute('aria-label')||e.textContent||e.id).trim().slice(0,60),w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})).filter(x=>x.w<43.99||x.h<43.99);
  const rgb=v=>v.match(/[\d.]+/g)?.map(Number)||[0,0,0,0];
  const L=a=>a.slice(0,3).map(x=>x/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  const blend=(f,b)=>{const a=f[3]??1;return f.slice(0,3).map((v,i)=>v*a+b[i]*(1-a));};
  const background=e=>{let layers=[];for(let n=e;n;n=n.parentElement){let c=rgb(getComputedStyle(n).backgroundColor);if((c[3]??1)!==0)layers.push(c);}return layers.reverse().reduce((b,f)=>blend(f,b),[255,255,255]);};
  const contrast=[];for(const e of [...scope.querySelectorAll('*')].filter(visible)){
    if(!([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())||e.matches('input:not([type="color"],[type="range"]),select,textarea')))continue;
    if(e.matches('script,style,option'))continue;const bg=background(e),fg=blend(rgb(getComputedStyle(e).color),bg);const [x,y]=[L(bg),L(fg)].sort((a,b)=>b-a);
    const ratio=(x+.05)/(y+.05);if(ratio<4.5-0.00001)contrast.push({element:e.tagName,cls:e.className?.toString().slice(0,80),text:e.textContent.trim().slice(0,50),ratio:+ratio.toFixed(3)});
  }
  return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,controls:controls.length,inline: inline.length,inlineErrors,small,contrast,warning:document.querySelectorAll('#contrast-warnings li').length};
 },selector);
}
async function select(page,name,value){await page.locator('#sg-form [name="'+name+'"]').selectOption(value);}
async function showPanel(page){if(!await page.locator('#sg-controls').isVisible())await page.locator('#sg-controls-toggle').click();}
async function go(page,r){await page.goto(base+'#'+r);await page.locator('#sg-main h1').first().waitFor();await page.evaluate(()=>document.fonts.ready);}

const pages=[2,3,5,6,7,8,9,10,11,14];
try{
 for(const width of [390,1280]){
  for(const theme of ['light','dark']){
   const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme});
   const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url());});
   await go(page,'home');check(await page.locator('html').getAttribute('data-preset')==='dummy','fresh default');
   for(const preset of ['dummy','peter']){
    await showPanel(page);await select(page,'preset',preset);
    if(preset==='dummy')await select(page,'theme',theme);
    else{
     check(await page.locator('html').getAttribute('data-theme-choice')==='system','device color mode');
     for(const [k,v] of Object.entries({shadow:'subtle',button:'shadow',subjects:'tiles',parentHead:'child',theme}))check(await page.locator('html').getAttribute('data-'+k.replace(/[A-Z]/g,x=>'-'+x.toLowerCase()))===v,'Peter '+k);
    }
    await select(page,'device',width===390?'phone':'desktop');
    await page.locator('#sg-controls-close').click();
    for(const n of pages){
     const route='seite-'+n;
     await go(page,route);await page.locator('[data-compare-view="both"]').click();
     const ref=page.locator('.sg-reference'),preview=page.locator('.sg-pane--bq .sg-preview');
     await ref.evaluate(e=>e.decode());
     check(await ref.evaluate(e=>e.naturalWidth===820&&e.naturalHeight>0),'reference image '+n);
     check(Math.abs((await ref.boundingBox()).width-820)<1&&Math.abs((await preview.boundingBox()).width-820)<1,'same 820 width '+n);
     await page.locator('[data-compare-view="dummy"]').click();check(!await preview.isVisible(),'dummy only');
     await page.locator('[data-compare-view="bq"]').click();check(await preview.isVisible()&&!await ref.isVisible(),'BQ only');
     if(width===390)await go(page,'alle');
     const actual=width===390?page.locator('.sg-gallery [data-bq-page="'+n+'"]'):preview;
     check(await actual.isVisible(),'page visible '+n);
     const m=await measure(page,width===390?'.sg-gallery [data-bq-page="'+n+'"]':'.sg-pane--bq');results.push({width,preset,theme,route,...m});
     check(m.overflow<=1,route+' horizontal overflow '+m.overflow);
     check(!m.small.length,route+' small controls '+JSON.stringify(m.small));check(!m.inlineErrors.length,route+' inline links '+JSON.stringify(m.inlineErrors));
     check(!m.contrast.length,route+' contrast '+JSON.stringify(m.contrast));check(!m.warning,route+' warning');
     if(photos&&preset==='peter'){
      if(width===390)await actual.screenshot({path:resolve(out,'seite-'+n+'-peter-'+width+'-'+theme+'.jpg'),type:'jpeg',quality:80});
      else{await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve(out,'seite-'+n+'-peter-'+width+'-'+theme+'.jpg'),type:'jpeg',quality:80,fullPage:true});}
     }
    }
   }
   if(width===1280&&theme==='light'){
    await go(page,'seite-2');await page.locator('[data-compare-view="bq"]').click();
    const unlock=page.locator('[data-l2-unlock]').first();
    const closedCards=page.locator('details.bq-quest-disclosure');check(await closedCards.count()>0&&await closedCards.evaluateAll(es=>es.every(e=>!e.open)),'quest cards closed by default');
    await closedCards.first().locator('summary').first().click();check(await closedCards.first().evaluate(e=>e.open),'quest card opens');await closedCards.first().locator('summary').first().click();check(!await closedCards.first().evaluate(e=>e.open),'quest card closes');await unlock.click();check(await unlock.getAttribute('aria-pressed')==='true','local quest demo');
    await page.locator('[data-l2-unlock-undo]').click();check(await unlock.getAttribute('aria-pressed')==='false','undo demo');
    await go(page,'seite-3');await page.locator('summary').filter({hasText:'Kurz beantwortet'}).click();const faq=page.locator('.bq-inline-disclosure > summary').nth(1);await faq.click();check(await faq.evaluate(e=>e.parentElement.open),'FAQ opens');
    await go(page,'seite-5');await page.locator('[data-eval-filter="subject"]').selectOption('maths');check(await page.locator('[data-eval-subject="science"]').first().evaluate(e=>e.hidden),'evaluation filter');
    await go(page,'seite-6');const closed=page.locator('summary').filter({hasText:'Kalender-Erinnerung'}).first();await closed.click();check(await closed.evaluate(e=>e.parentElement.open),'settings details');
    for(const n of [7,8,9,10,11]){
     await go(page,'seite-'+n);
     const next=page.locator('[data-l2-step]').first();const target=await next.getAttribute('data-l2-step');await next.focus();await next.press('Enter');
     check(await page.evaluate(key=>document.activeElement?.closest('[data-l2-step-key]')?.dataset.l2StepKey===key,target),'dialog step keyboard focus '+n);
    }
    await go(page,'seite-14');await page.locator('[data-state14-box="first"] [data-state14-request="manual"]').click();await page.locator('[data-state14-confirm="manual"]').click();
    check(await page.locator('[data-state14-box="first"]').getAttribute('data-state14-current')==='manual','focus confirmation');
   }
   await go(page,'katalog');const c=await measure(page);check(!c.small.length&&!c.inlineErrors.length&&!c.contrast.length&&c.overflow<=1,'catalog '+JSON.stringify(c));
   // Device theme changes live, without touching the preset.
   await page.emulateMedia({colorScheme:theme==='dark'?'light':'dark'});
   await page.waitForFunction(expected=>document.documentElement.dataset.theme===expected,theme==='dark'?'light':'dark');
   await ctx.close();
  }
 }
 if(photos){
  const ctx=await browser.newContext({viewport:{width:1720,height:900},colorScheme:'light'}),page=await ctx.newPage();
  for(const n of pages){
   await go(page,'seite-'+n);await page.locator('[data-compare-view="both"]').click();await page.locator('.sg-reference').evaluate(e=>e.decode());
   await page.screenshot({path:resolve(out,'seite-'+n+'-dummy-beide-1720.jpg'),type:'jpeg',quality:85,fullPage:true});
  }
  await ctx.close();
 }
 check(!errors.length,'browser errors '+errors.join('; '));
 console.log(JSON.stringify({result:'PASS',cases:results.length,controlsMeasured:results.reduce((n,x)=>n+x.controls,0),screenshots:photos?50:0,errors},null,2));
}catch(e){console.error(e);console.error(JSON.stringify({last:results.at(-1),errors},null,2));process.exitCode=1;}
finally{await browser.close();await new Promise(r=>server.close(r));}
