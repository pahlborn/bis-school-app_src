// Original browser captures of actual product states, synthetic local accounts only.
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {noticeFixture,reportTopic,practiceForBackup,infoSubject,noticePaint,root,beforeRoot} from './lieferung6-hinweisfarben-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';
const subjectOnly=process.env.BQ_INFO_SCENES==='subject';
const out=process.env.BQ_INFO_EVIDENCE;if(!out)throw Error('Explicit BQ_INFO_EVIDENCE required');
await mkdir(out,{recursive:true});const clean=[],t={after:f=>clean.push(f),diagnostic:()=>{}},sha=x=>createHash('sha256').update(x).digest('hex');
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const files=['index.html','styleguide/bausteine.css','package.json','src/module/ansichtszustand.mjs','src/module/tagesinhalte.mjs','tests/lieferung6-hinweisfarben-hilfen.mjs','tests/lieferung6-hinweisfarben-nachweis.mjs','tests/paket-s-teil3-schritt1-hilfen.mjs','tests/paket3-schritt2-hilfen.mjs','tests/app-hilfen.mjs','tests/testbau-leser.mjs','werkzeug/bauen.mjs','werkzeug/module.mjs','werkzeug/version.mjs','werkzeug/releases.mjs'];
const metadata={synthetic:true,physicalDevice:false,credentials:'No credential-bearing states captured; no raw storage, HTML or HAR retained.',captureCommit:git('rev-parse','HEAD'),captureTree:git('rev-parse','HEAD^{tree}'),beforeCommit:'9d60ca3c5dcd1cbe04ec6d1fc9005f0526f72294',canonicalMain:'6bad1bc1bf2ac7bdf72c4543c5db57720d61a6a5',captureScope:subjectOnly?'subject supplement only; actual question generator seeded16608; crypto unchanged':'six initial scenes',startedUTC:new Date().toISOString(),sourceFiles:{},pairs:[]};
for(const file of files){const b=await readFile(root+file);metadata.sourceFiles[file]={sha256:sha(b),bytes:b.length};}
metadata.beforeSourceFiles={};for(const file of['index.html','styleguide/bausteine.css']){const b=await readFile(beforeRoot+file);metadata.beforeSourceFiles[file]={sha256:sha(b),bytes:b.length};}
async function snapshot(p){return p.evaluate(()=>{
 const vis=e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&e.getClientRects().length;
 const path=e=>e.id?'#'+e.id:(e.parentElement?path(e.parentElement)+'>':'')+e.tagName.toLowerCase()+':nth-child('+([...e.parentElement?.children||[]].indexOf(e)+1)+')';
 const rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}};
 const elements=[...document.querySelectorAll('body *')].filter(e=>vis(e)&&!e.closest('script,style,svg,[aria-hidden="true"]')&&!e.matches('option')).map(e=>{const s=getComputedStyle(e);return{path:path(e),tag:e.tagName,text:[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(''),...rect(e),color:s.color,background:s.backgroundColor,fontFamily:s.fontFamily,fontSize:s.fontSize,fontWeight:s.fontWeight,lineHeight:s.lineHeight,padding:s.padding,borderWidth:s.borderWidth,borderRadius:s.borderRadius};});
 return {elements,viewport:{width:innerWidth,height:innerHeight},theme:document.documentElement.dataset.theme,palette:document.documentElement.dataset.palette,devicePixelRatio,scrollX,scrollY,scrollWidth:document.documentElement.scrollWidth,pointerCoarse:matchMedia('(pointer:coarse)').matches,hoverNone:matchMedia('(hover:none)').matches,touchPoints:navigator.maxTouchPoints};
 });}
try{
 const fixtures={before:await noticeFixture(t,{before:true}),after:await noticeFixture(t)};
 metadata.browser=fixtures.after.page.context().browser().version();
 for(const [kind,f]of Object.entries(fixtures)){await reportTopic(f);await practiceForBackup(f);metadata[kind+'ServedSHA256']=sha(await(await f.page.request.get(f.baseUrl)).body());}
 async function pair(scene,width,theme,target=null,trigger=''){
  const record={scene,width,theme,target,trigger,originals:{}};
  for(const [kind,f]of Object.entries(fixtures)){
   const p=f.page;await p.evaluate(()=>document.fonts.ready);if(target)await p.locator(target).scrollIntoViewIfNeeded();else await p.evaluate(()=>scrollTo(0,0));
   assert.equal(await p.locator('#recCode,#kCode,#kQr,#kontoNeuPw,#pwSuggestion').count(),0,'no credential-bearing markup');
   const file=scene+'-'+width+'-'+theme+'-'+kind+'.png';await p.screenshot({path:out+'/'+file,fullPage:false,animations:'disabled'});
   const b=await readFile(out+'/'+file);record.originals[kind]={file,sha256:sha(b),bytes:b.length,capturedUTC:new Date().toISOString(),snapshot:await snapshot(p),paint:await noticePaint(p)};
  }
  metadata.pairs.push(record);
 }
 if(subjectOnly){for(const width of[390,820])for(const theme of['light','dark']){for(const f of Object.values(fixtures)){await f.page.setViewportSize({width,height:1100});await f.page.emulateMedia({colorScheme:theme});await f.page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);await infoSubject(f.page);}await pair('subject',width,theme,null,'Same actual generator and original 8-question child round, Math.random seed16608 only; actual subject tile and Rounding disclosure.');}}else{
 for(const width of[390,820])for(const theme of['light','dark']){
  for(const f of Object.values(fixtures)){await f.page.setViewportSize({width,height:1100});await f.page.emulateMedia({colorScheme:theme});await f.page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);await elternSeite(f.page,'home');}
  await pair('overview-single',width,theme,null,'Actual Times Tables school-report → confirmation → local encrypted sync. Neu hier? + request occupy the original two optional notice slots.');
 }
 for(const f of Object.values(fixtures)){await f.page.locator('[data-pfirststeps]').click();await f.page.locator('#pFirstSteps').waitFor();await elternSeite(f.page,'home');await f.page.locator('.pbackup-note').waitFor();}
 for(const width of[390,820])for(const theme of['light','dark']){
  for(const f of Object.values(fixtures)){await f.page.setViewportSize({width,height:1100});await f.page.emulateMedia({colorScheme:theme});await f.page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);await elternSeite(f.page,'home');}
  await pair('overview-backup',width,theme,null,'Actual Erste Schritte button marks New here as seen; return home reveals original eligible backup warning beside unchanged request.');
  await pair('overview-explain',width,theme,'#pDailyExplain','Actual overview Explain-it card, scrolled into view. Canonical ink exception pending.');
  for(const f of Object.values(fixtures))await infoSubject(f.page);
  await pair('subject',width,theme,null,'Actual first subject tile → original Rounding disclosure.');
  for(const f of Object.values(fixtures))await elternSeite(f.page,'grants');
  await pair('settings-info',width,theme,null,'Actual Einstellungen → Zugriff & Freigaben; unchanged empty user-name field and original Info notice.');
 }
 for(const f of Object.values(fixtures))await reportTopic(f,'fractions');
 for(const width of[390,820])for(const theme of['light','dark']){
  for(const f of Object.values(fixtures)){await f.page.setViewportSize({width,height:1100});await f.page.emulateMedia({colorScheme:theme});await f.page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);await elternSeite(f.page,'home');}
  await pair('overview-multiple',width,theme,null,'Second actual child school-report for Fractions → confirmation → local encrypted sync; both requests retained.');
 }
 }
 for(const f of Object.values(fixtures)){assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);}
 metadata.endedUTC=new Date().toISOString();await writeFile(out+'/metadata.json',JSON.stringify(metadata,null,2)+'\n');console.log(JSON.stringify({pairs:metadata.pairs.length,captureCommit:metadata.captureCommit,endedUTC:metadata.endedUTC}));
}finally{for(const f of clean.reverse())await f();}
