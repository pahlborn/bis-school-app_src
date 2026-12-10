/* Isolated browser acceptance test for styleguide only. Run: node styleguide/pruefen.mjs [--bilder] */
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile, mkdir} from 'node:fs/promises';
import {resolve, dirname, extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const repo=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const photos=process.argv.includes('--bilder');
const out=resolve(repo,'docs/styleguide/lieferung2-b-bilder');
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
const results=[],proseResults=[],errors=[];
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

const pages=[12,13,15];
try{
 for(const width of [390,1280]){
  for(const theme of ['light','dark']){
   const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme});
   const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url());});
   await go(page,'home');check(await page.locator('.sg-home-list a[href^="#seite-"]').count()===19,'all 19 normal links');check(await page.locator('html').getAttribute('data-preset')==='dummy','fresh default');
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
   // Local, non-product state demonstrations on the child pages.
   if(width===1280&&theme==='light'){
    await go(page,'seite-12');await page.locator('[data-compare-view="bq"]').click();
    const chip=page.locator('[data-l2-badge="curiosity-champion"]');await chip.click();
    check(await chip.getAttribute('aria-pressed')==='true'&&await page.locator('[data-l2-badge-detail="curiosity-champion"]').evaluate(e=>e.classList.contains('bq-achievement-detail--selected')),'badge detail selection');
    await chip.click();check(await chip.getAttribute('aria-pressed')==='false','badge selection reversible');
    {const reasons=await page.locator('.sg-pane--bq [data-l2-badge-reason]').evaluateAll(es=>es.map(e=>[e.dataset.l2BadgeReason,e.innerText.replace(/\s+/g,' ').trim()]));
     check(reasons.length===8&&new Set(reasons.map(r=>r[0])).size===8,'all eight badge reasons ('+reasons.length+')');
     check(reasons.find(r=>r[0]==='problem-solver')[1].includes('You solved one of the hardest questions.'),'Problem Solver reason (Peter 08.12.)');
     check(!(await page.locator('.sg-pane--bq').innerText()).includes('You solved a challenge question.'),'old Problem Solver text gone');}
    await go(page,'seite-15');const first=page.locator('[data-school-report]').first();await first.click();
    const note=page.locator('[data-school-confirmation]');check(await note.isVisible()&&(await note.locator('[data-school-name]').textContent()).includes('Times Tables'),'local report and confirmation');
    check(await page.locator('[data-school-row]').first().getByText('✓ Asked').isVisible(),'asked state');
    await note.locator('[data-school-ok]').click();check(!await note.isVisible(),'OK dismisses demo');
   }
   // Inline links are deliberately exempt only in prose, at both real widths.
   await showPanel(page);await select(page,'preset','dummy');await select(page,'theme',theme);await page.locator('#sg-controls-close').click();
   for(const n of [1,5,6,9]){
    await go(page,'seite-'+n);await page.locator('[data-compare-view="bq"]').click();
    if(width===390)await go(page,'alle');
    const pageSelector=width===390?'.sg-gallery [data-bq-page="'+n+'"]':'.sg-pane--bq';
    const actual=page.locator(pageSelector);const m=await measure(page,pageSelector);proseResults.push(m);
    check((n===6||m.inline>0)&&!m.inlineErrors.length&&!m.small.length&&!m.contrast.length&&m.overflow<=1,'inline regression '+n+' '+JSON.stringify(m));
    if(n===6){
     const backup=actual.locator('summary').filter({hasText:'Sicherung & Daten'}).first();
     await backup.click();const expanded=await measure(page,pageSelector);proseResults.push(expanded);check(expanded.inline>m.inline&&!expanded.inlineErrors.length&&!expanded.small.length&&!expanded.contrast.length,'inline links in expanded backup');
    }
    if(photos){
     if(width===390)await actual.screenshot({path:resolve(out,'textlinks-'+n+'-'+width+'-'+theme+'.jpg'),type:'jpeg',quality:85});
     else{await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve(out,'textlinks-'+n+'-'+width+'-'+theme+'.jpg'),type:'jpeg',quality:85,fullPage:true});}
    }
   }
   await go(page,'home');await showPanel(page);await select(page,'preset','peter');await page.locator('#sg-controls-close').click();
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
 console.log(JSON.stringify({result:'PASS',cases:results.length,controlsMeasured:results.reduce((n,x)=>n+x.controls,0),proseCases:proseResults.length,inlineMeasured:proseResults.reduce((n,x)=>n+x.inline,0),screenshots:photos?31:0,errors},null,2));
}catch(e){console.error(e);console.error(JSON.stringify({last:results.at(-1),errors},null,2));process.exitCode=1;}
finally{await browser.close();await new Promise(r=>server.close(r));}
