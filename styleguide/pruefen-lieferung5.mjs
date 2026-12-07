/* Lieferung 5: isolated candidate and pinned delivery-4 read-only baseline.
 * Run at repo root: CHROMIUM_PATH=/usr/bin/chromium node styleguide/pruefen-lieferung5.mjs [--bilder]
 * Images are limited to the six requested individual (not gallery) frame views.
 */
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,dirname,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

const repo=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const baseCommit=execFileSync('git',['rev-parse','7d5c07a^{commit}'],{cwd:repo,encoding:'utf8'}).trim();
const gitShow=path=>execFileSync('git',['show',baseCommit+':'+path],{cwd:repo,maxBuffer:32*1024*1024});
const oldFiles=['index.html','bausteine.css','styleguide.js','lieferung2-23.js','lieferung2-5614.js','lieferung2-711.js','lieferung2-1213.js','lieferung2-15.js','lieferung4-global.js','lieferung4-admin.js'];
const previous=new Map(oldFiles.map(f=>['styleguide/'+f,gitShow('styleguide/'+f)]));
const stand='Styleguide Stand 5 · 07.12.2026 · Grundlage App 0.165.2';
const planned='Geplant · noch nicht vollständig in der App',unmatched='Noch nicht mit der App abgeglichen';
const childPages=[12,13,15],normalPages=Array.from({length:17},(_,i)=>i+1),allPages=[...normalPages,18];
const wantedStatus=n=>childPages.includes(Number(n))?unmatched:planned;
const photos=process.argv.includes('--bilder'),out=resolve(repo,'docs/styleguide/lieferung5-bilder');
if(photos)await mkdir(out,{recursive:true});
const errors=[],results=[],proofs=[],checks={individual:0,gallery:0,home:0,previewEqual:0,roleGate:0,panelEqual:0,betweenViews:0};
function check(cond,label){assert.ok(cond,label);}
function same(a,b,label){assert.equal(a,b,label);}
// Static regression: CSS and every existing content module are byte identical.
for(const p of oldFiles.filter(f=>!['index.html','styleguide.js'].includes(f))){
 const candidate=await readFile(resolve(repo,'styleguide',p));
 check(candidate.equals(previous.get('styleguide/'+p)),'unchanged '+p);
}
const newIndex=await readFile(resolve(repo,'styleguide/index.html'),'utf8');
const oldIndex=previous.get('styleguide/index.html').toString('utf8');
same(newIndex.replace(/^\s*<script\s+src=["']stand\.js["'](?:\s+defer)?\s*><\/script>\s*\n/m,'').replace('<footer class="sg-footer">Gestaltung zum Ausprobieren','<footer class="sg-footer">Lieferungen 1–4 · Gestaltung zum Ausprobieren'),oldIndex,'index differs only by stand.js script tag and redundant footer label');
const source=await readFile(resolve(repo,'styleguide/stand.js'),'utf8'),rootSource=await readFile(resolve(repo,'styleguide/styleguide.js'),'utf8');
check(source.length>0&&rootSource.includes('window.bqStyleguideStand'),'stand.js single source wired to frame');
for(const label of [planned,unmatched,'In der App umgesetzt','07.12.2026'])check(source.includes(label)&&!rootSource.includes(label),'metadata literal only in stand.js '+label);
check(source.includes("page.state==='implemented'")&&source.includes('page.version'),'implemented status supported only with explicit version');
check(!execFileSync('git',['diff','--name-only',baseCommit,'--','docs/styleguide/bilder'],{cwd:repo,encoding:'utf8'}).trim(),'reference photos unchanged');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg'};
const server=createServer(async(req,res)=>{
 try{
  const raw=decodeURIComponent(new URL(req.url,'http://localhost').pathname),baseline=raw.startsWith('/baseline/');
  const path=baseline?raw.slice('/baseline'.length):raw,relative=path==='/styleguide/'?'styleguide/index.html':path.slice(1);
  const image=/^docs\/styleguide\/bilder\/soll-(?:0[1-9]|1[0-5])-voll\.jpg$/.test(relative);
  if(!(previous.has(relative)||(!baseline&&relative==='styleguide/stand.js')||image)){res.writeHead(404);res.end();return;}
  const bytes=baseline&&previous.has(relative)?previous.get(relative):await readFile(resolve(repo,relative));
  res.writeHead(200,{'Content-Type':mime[extname(relative)],'Cache-Control':'no-store'});res.end(bytes);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const website='http://127.0.0.1:'+server.address().port,base=website+'/styleguide/',oldBase=website+'/baseline/styleguide/';
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
async function measure(page,selector="body"){
 return page.evaluate(selector=>{
  const scope=document.querySelector(selector)||document.body;
  const visible=e=>e.checkVisibility()&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
  const controls=[...scope.querySelectorAll('button,a[href],select,input,textarea,summary,[contenteditable="true"]')].filter(visible);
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
async function go(page,r,url=base){
 await page.goto(url+'#'+r);await page.locator('#sg-main h1').first().waitFor();
 if(r==='home')await page.locator('.sg-home').waitFor({state:'attached'});
 else if(r==='alle')await page.locator('.sg-gallery').waitFor({state:'attached'});
 else if(r==='katalog')await page.locator('.sg-catalog-grid').waitFor({state:'attached'});
 else if(r.startsWith('seite-')){
  const n=r.slice(6).split('?')[0],role=await page.locator('html').getAttribute('data-viewer-role');
  if(n==='18'&&role!=='admin')await page.locator('.sg-home').waitFor({state:'attached'});
  else await page.locator('.sg-compare [data-bq-page="'+n+'"]').waitFor({state:'attached'});
 }
 await page.evaluate(()=>document.fonts.ready);
}
async function showPanel(page){if(!await page.locator('#sg-controls').isVisible())await page.locator('#sg-controls-toggle').click();}
async function setting(page,name,value){
 await showPanel(page);await page.locator('#sg-form [name="'+name+'"]').selectOption(value);await page.locator('#sg-controls-close').click();
}
async function settings(page,preset,theme,width){
 await setting(page,'preset',preset);if(preset==='dummy')await setting(page,'theme',theme);
 else same(await page.locator('html').getAttribute('data-theme'),theme,'Peter system theme');
 await setting(page,'device',width===390?'phone':'desktop');
}
async function equalPanel(page,old){
 const a=await page.locator('#sg-form').evaluate(e=>({html:e.innerHTML.replace(/ style=""/g,''),values:[...e.querySelectorAll('select,input')].map(x=>[x.name,x.type,x.value])}));
 const b=await old.locator('#sg-form').evaluate(e=>({html:e.innerHTML.replace(/ style=""/g,''),values:[...e.querySelectorAll('select,input')].map(x=>[x.name,x.type,x.value])}));
 assert.deepEqual(a,b,'unchanged control panel and resolved preset values');checks.panelEqual++;
}
async function metrics(page,width,preset,theme,route){
 const m=await measure(page);results.push({width,preset,theme,route,...m});
 check(m.overflow<=1&&!m.small.length&&!m.inlineErrors.length&&!m.contrast.length&&!m.warning,'accessibility '+route+' '+JSON.stringify(m));
}
async function photo(page,name){
 if(!photos)return;
 await page.evaluate(()=>window.scrollTo(0,0));const file=name+'.jpg';
 await page.screenshot({path:resolve(out,file),type:'jpeg',quality:85,fullPage:true});proofs.push(file);
}
async function markerContent(root,role,num){
 const markers=root.locator('[data-sg-page-status]'),stands=root.locator('[data-sg-stand]');
 same(await markers.count(),1,'one marker '+role+' '+num);same(await stands.count(),1,'one stand '+role+' '+num);
 same(await markers.getAttribute('data-sg-page-status'),String(num),'marker page '+num);
 same((await markers.textContent()).trim(),wantedStatus(num),'exact status '+num);
 same((await stands.textContent()).trim(),stand,'exact stand '+num);
 check(await markers.isVisible()&&await stands.isVisible(),'visible frame stand and status '+num);
}
async function noPreviewMarkers(page,label){
 same(await page.locator('.sg-preview [data-sg-page-status],.sg-preview [data-sg-stand]').count(),0,'frame metadata never in preview '+label);
 // The "implemented" status is deliberately not used before Claude's per-page confirmation.
 check(!(await page.locator('[data-sg-page-status]').allTextContents()).some(t=>t.includes('In der App umgesetzt')),'no premature implemented status '+label);
}
async function homeCheck(page,role){
 const expected=role==='admin'?allPages:normalPages,root=page.locator('#sg-main');
 const stands=root.locator('[data-sg-stand]');same(await stands.count(),1,'single home stand '+role);
 same((await stands.textContent()).trim(),stand,'home exact stand');check(await stands.isVisible(),'visible home stand');
 const links=await root.locator('.sg-home-list a[href^="#seite-"]').evaluateAll(es=>es.map(e=>Number(e.getAttribute('href').slice(7))));
 assert.deepEqual(links,expected,'home route role '+role);
 const badges=root.locator('[data-sg-page-status]'),count=await badges.count();
 // Home badges are optional, but if supplied they must all be correct.
 check(count===0||count===expected.length,'home badges complete '+role);
 if(count)for(const n of expected){const b=root.locator('[data-sg-page-status="'+n+'"]');same(await b.count(),1,'home marker '+n);same((await b.textContent()).trim(),wantedStatus(n),'home status '+n);}
 await noPreviewMarkers(page,'home');checks.home++;
}
async function compareCheck(page,old,n,role){
 await go(page,'seite-'+n);await go(old,'seite-'+n,oldBase);
 const frame=page.locator('#sg-main'),preview=page.locator('.sg-compare .sg-preview[data-bq-page="'+n+'"]');
 await markerContent(frame,role,n);await markerContent(frame.locator('[data-sg-page-frame]'),role,n);await noPreviewMarkers(page,'S'+n);
 // Compare actual BQ markup in the same state, independent of outer frame.
 const original=old.locator('.sg-compare .sg-preview[data-bq-page="'+n+'"]');
 same(await preview.evaluate(e=>e.outerHTML),await original.evaluate(e=>e.outerHTML),'unchanged BQ preview S'+n+' '+role);checks.previewEqual++;
 await page.locator('[data-compare-view="both"]').click();const ref=page.locator(n<16?'.sg-reference':'.sg-reference-missing');
 if(n<16){await ref.evaluate(e=>e.decode());same(await ref.evaluate(e=>e.naturalWidth),820,'source image width '+n);}
 check(Math.abs((await ref.boundingBox()).width-820)<1&&Math.abs((await preview.boundingBox()).width-820)<1,'equal 820 scale '+n);
 await page.locator('[data-compare-view="dummy"]').click();check(!await preview.isVisible(),'dummy only '+n);
 await markerContent(frame,role,n);
 await page.locator('[data-compare-view="bq"]').click();check(await preview.isVisible()&&!await ref.isVisible(),'BQ only '+n);
 await old.locator('[data-compare-view="bq"]').click();
 await markerContent(frame,role,n);await noPreviewMarkers(page,'S'+n+' BQ only');
 checks.individual++;checks.betweenViews+=2;
}
async function galleryCheck(page,old,role){
 await go(page,'alle');await go(old,'alle',oldBase);
 const expected=role==='admin'?allPages:normalPages,root=page.locator('#sg-main');
 const markers=root.locator('[data-sg-page-status]'),stands=root.locator('[data-sg-stand]');
 same(await markers.count(),expected.length,'gallery total markers '+role);
 same(await stands.count(),expected.length,'gallery total stands '+role);
 for(const n of expected){
  const marker=root.locator('[data-sg-page-status="'+n+'"]');
  same(await marker.count(),1,'one gallery marker '+n);same((await marker.textContent()).trim(),wantedStatus(n),'gallery marker text '+n);
  check(await marker.isVisible(),'visible gallery marker '+n);
  const preview=page.locator('.sg-gallery .sg-preview[data-bq-page="'+n+'"]'),original=old.locator('.sg-gallery .sg-preview[data-bq-page="'+n+'"]');
  same(await preview.evaluate(e=>e.outerHTML),await original.evaluate(e=>e.outerHTML),'unchanged gallery BQ preview '+n+' '+role);checks.previewEqual++;
  // The page header is an adjacent sibling preceding exactly its own preview,
  // not an unrelated global block or content inside the BQ preview.
  const header=root.locator('[data-sg-page-frame="'+n+'"]');await markerContent(header,'gallery-'+role,n);
  const adjacent=await preview.evaluate((e,n)=>e.previousElementSibling?.getAttribute('data-sg-page-frame')===String(n),n);
  check(adjacent,'gallery correct adjacent header '+n);
 }
 await noPreviewMarkers(page,'gallery '+role);checks.gallery++;
}
function watch(page){page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url());});}
try{
 for(const width of [390,1280])for(const theme of ['light','dark']){
  const config={viewport:{width,height:900},colorScheme:theme};
  const ctx=await browser.newContext(config),oldCtx=await browser.newContext(config);
  const page=await ctx.newPage(),old=await oldCtx.newPage();watch(page);watch(old);
  await go(page,'home');await go(old,'home',oldBase);
  same(await page.locator('html').getAttribute('data-preset'),'dummy','fresh preset');
  const meta=await page.evaluate(()=>{const m=window.bqStyleguideStand;return {delivery:m.delivery,date:m.date,appVersion:m.appVersion,line:m.line,pages:Object.keys(m.pages).map(Number),labels:Object.keys(m.pages).map(n=>m.pageStatus(Number(n)).label),states:Object.values(m.pages).map(x=>x.state),types:Object.keys(m.types)};});
  assert.deepEqual(meta,{delivery:5,date:'07.12.2026',appVersion:'0.165.2',line:stand,pages:allPages,labels:allPages.map(wantedStatus),states:allPages.map(n=>childPages.includes(n)?'unreviewed':'planned'),types:['planned','unreviewed','implemented']},'central metadata exact all 18 pages');
  for(const preset of ['dummy','peter']){
   await settings(page,preset,theme,width);await settings(old,preset,theme,width);await equalPanel(page,old);
   await go(page,'home');await go(old,'home',oldBase);await homeCheck(page,'parent');await metrics(page,width,preset,theme,'home-parent');
   if(preset==='peter'&&theme==='light')await photo(page,'hauptseite-peter-'+width+'-light');
   for(const n of normalPages){
    await compareCheck(page,old,n,'parent');await metrics(page,width,preset,theme,'seite-'+n);
    if(preset==='peter'&&theme==='light'&&[1,12].includes(n))await photo(page,'seite-'+n+'-peter-'+width+'-light');
   }
   await galleryCheck(page,old,'parent');await metrics(page,width,preset,theme,'alle-parent');
   await go(page,'seite-18');await homeCheck(page,'parent');
   same(await page.locator('.sg-preview[data-bq-page="18"]').count(),0,'parent direct admin route denied');checks.roleGate++;
   // The teacher role also cannot reach S18.
   await setting(page,'viewerRole','teacher');await go(page,'seite-18');
   await homeCheck(page,'teacher');same(await page.locator('.sg-preview[data-bq-page="18"]').count(),0,'teacher direct admin route denied');checks.roleGate++;
   await setting(page,'viewerRole','admin');await setting(old,'viewerRole','admin');await equalPanel(page,old);
   await go(page,'home');await homeCheck(page,'admin');await metrics(page,width,preset,theme,'home-admin');
   await compareCheck(page,old,18,'admin');await metrics(page,width,preset,theme,'seite-18-admin');checks.roleGate++;
   await galleryCheck(page,old,'admin');await metrics(page,width,preset,theme,'alle-admin');
   await setting(page,'viewerRole','parent');await setting(old,'viewerRole','parent');
   await go(page,'katalog');await metrics(page,width,preset,theme,'katalog');await noPreviewMarkers(page,'catalog');
  }
  await ctx.close();await oldCtx.close();
 }
 check(!errors.length,'browser errors '+errors.join('; '));
 check(!photos||proofs.length===6,'exact six screenshot proofs');
 console.log(JSON.stringify({result:'PASS',baseCommit,cases:results.length,controlsMeasured:results.reduce((n,x)=>n+x.controls,0),inlineMeasured:results.reduce((n,x)=>n+x.inline,0),checks,screenshots:proofs.length,proofs,errors},null,2));
}catch(e){console.error(e);console.error(JSON.stringify({last:results.at(-1),checks,proofs,errors},null,2));process.exitCode=1;}
finally{await browser.close();await new Promise(r=>server.close(r));}
