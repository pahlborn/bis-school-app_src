// Fresh source-bound originals for the authorized addendum, no external transport.
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {addendumFixture,fields,geometry,geometryFailures,firstSteps,profileForms,subject,seedEvaluation,nativePaint,pngPixels,queryState,sha,root} from './lieferung6-nachtrag-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';
import {expand} from './paket-s-teil3-schritt1-hilfen.mjs';
const out=process.env.BQ_L6_ADDENDUM_EVIDENCE;if(!out)throw Error('Explicit BQ_L6_ADDENDUM_EVIDENCE directory required');await mkdir(out,{recursive:true});
const head=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
const files=['index.html','package.json','styleguide/bausteine.css','tests/lieferung6-nachtrag-hilfen.mjs','tests/lieferung6-nachtrag.test.mjs','tests/lieferung6-nachtrag-nachweis.mjs','tests/paket-s-teil3-schritt1-hilfen.mjs','tests/paket3-schritt2-hilfen.mjs','tests/app-hilfen.mjs','tests/testbau-leser.mjs','werkzeug/bauen.mjs','werkzeug/gestaltung.mjs','werkzeug/module.mjs','werkzeug/version.mjs','werkzeug/releases.mjs'];
const report={createdUTC:new Date().toISOString(),captureCommit:head,synthetic:true,physicalDevice:false,model:'Desktop Chromium with touch/no-hover emulation. Test copy models absence of container queries only, not all older-browser CSS support.',normalization:{pageClock:'2026-12-08T06:00:00.000Z after fixture setup',build:'Both source fixtures assembled with the same current build/version metadata; this is a source comparison, not a claim of an old released build.',previewRandom:'same seeded Math.random sequence before the actual View tasks action'},files:Object.fromEntries(await Promise.all(files.map(async f=>[f,sha(await readFile(root+f))]))),runs:[],captures:[],contrast:[],native:[],modernComparisons:[]};
const buffers=new Map();
async function media(p){return p.evaluate(()=>({innerWidth,innerHeight,scrollY,dpr:devicePixelRatio,palette:document.documentElement.dataset.palette,theme:document.documentElement.dataset.theme,pointerCoarse:matchMedia('(pointer:coarse)').matches,hoverNone:matchMedia('(hover:none)').matches,touchPoints:navigator.maxTouchPoints}));}
async function capture(p,mode,scene,width,theme,target){
 await p.evaluate(selector=>{document.activeElement?.blur();const e=document.querySelector(selector);if(!e)throw Error('missing capture target');e.scrollIntoView({block:'start'});},target);await p.evaluate(()=>document.fonts.ready);
 assert.equal(await p.locator('#recCode:visible,#kCode:visible,#kQr:visible,#kontoNeuPw:visible,#pwSuggestion:visible').count(),0);
 assert.equal(await p.locator('#login input:visible').evaluateAll(es=>es.some(e=>!!e.value)),false,'credential fields must be blank in captured login states');
 const fieldRects=await p.locator('.bq-input,.bq-select,.bq-check__box').evaluateAll(es=>es.filter(e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {x:r.x,y:r.y,width:r.width,height:r.height,borderColor:s.borderTopColor,style:Object.fromEntries(['borderTopWidth','borderRadius','fontFamily','fontSize','fontWeight','lineHeight','padding','backgroundColor','color'].map(k=>[k,s[k]]))};}));
 const png=await p.screenshot(),file=mode+'-'+scene+'-'+width+'-'+theme+'.png';await writeFile(out+'/'+file,png);buffers.set(file,png);
 const measure=geometry instanceof Function&&['first-steps','subject','forms','locked','child-practice','subject-preview'].includes(scene)?await geometry(p,scene):null;
 if(mode==='no-container'&&measure)assert.deepEqual(geometryFailures(measure),{columns:[],buttons:[],overflow:false},scene);
 const row={mode,scene,width,theme,target,file,sha256:sha(png),bytes:png.length,capturedUTC:new Date().toISOString(),media:await media(p),fieldRects,geometry:measure};report.captures.push(row);return row;
}
try{
 for(const mode of['modern-before','modern-after','no-container']){
  const cleanup=[],t={after:f=>cleanup.push(f),diagnostic:()=>{}};
  try{
   const f=await addendumFixture(t,{before:mode==='modern-before',noContainer:mode==='no-container'}),p=f.page,k=f.K.page;
   for(const page of[p,k])await page.clock.install({time:new Date(report.normalization.pageClock.split(' after')[0])});
   report.runs.push({mode,sourceCommit:mode==='modern-before'?'00c006cc5dcf0b2f7b4fce7a5ea65b8a47527e06':head,indexSHA256:f.sourceSHA256,canonicalCSSSHA256:f.cssSHA256,transform:f.transform?Object.fromEntries(Object.entries(f.transform).filter(([key])=>key!=='css')):null,browser:p.context().browser().version(),servedFixtureSHA256:sha(await (await p.request.get(f.baseUrl)).body()),servedCanonicalStyleSHA256:sha(await p.locator('style[data-bq-styleguide]').textContent())});
   if(mode==='no-container')report.runs.at(-1).queryState=await queryState(p);
   await seedEvaluation(p);
   for(const width of[390,820])for(const theme of['light','dark']){
    for(const page of[p,k]){await page.setViewportSize({width,height:1100});await page.emulateMedia({colorScheme:theme});await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);}
    await firstSteps(p);await capture(p,mode,'first-steps',width,theme,'#pFirstSteps');
    await subject(p);assert.equal(await p.locator('#parent-quest-round .pjourney-mini > span:visible').count(),4);await capture(p,mode,'subject',width,theme,'#parent-quest-round');
    await p.evaluate(()=>{let value=396;Math.random=()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;};});
    await p.locator('[data-ppreview="round"]').click();await p.locator('#play:not([hidden])').waitFor();await capture(p,mode,'subject-preview',width,theme,'#play');await p.locator('#quitBtn').click();await p.locator('#parent-quest-round').waitFor();
    await profileForms(p);await capture(p,mode,'forms',width,theme,'#pProfileForm');
    if(mode==='modern-after')report.contrast.push({context:'parent',theme,width,controls:await fields(p,'#ppFirst,#ppLast,#ppMonth,#psClass,#psSchool,#psGrade')});
    await subject(p);await expand(p,'.ppreview');await capture(p,mode,'locked',width,theme,'.ppreview');
    await capture(k,mode,'child-practice',width,theme,'#todayBtn');
    if(width===390&&mode!=='no-container'){
     await k.locator('#profileBtn').click();await capture(k,mode,'child-profile',width,theme,'#profileDlg');if(mode==='modern-after')report.contrast.push({context:'child',theme,width,controls:await fields(k,'#pfName,#pfLast,#pfDay,#pfMonth'),checkbox:'N/A: actual My profile dialog contains no checkbox'});await k.locator('#pfClose').click();
    }
    if(width===390&&mode==='modern-after'){
     await elternSeite(p,'reminder');report.contrast.push({context:'parent-checkbox',theme,width,controls:await fields(p,'[data-native-check="reminderDay-MO"] .bq-check__box')});
     await elternSeite(p,'school');await p.evaluate(()=>window.__l6Addendum.openLegacy());const native=await nativePaint(p,'[name="exerciseFocus"]');await writeFile(out+'/native-'+theme+'-control.png',native.png);await p.locator('[name="exerciseFocus"]').scrollIntoViewIfNeeded();const viewport=await p.screenshot(),file='native-'+theme+'-viewport.png';await writeFile(out+'/'+file,viewport);report.native.push({...native.measurement,file:'native-'+theme+'-control.png',viewport:{file,sha256:sha(viewport),bytes:viewport.length,media:await media(p)},capturedUTC:new Date().toISOString()});await p.locator('[data-eval-action="cancel"]').click();
    }
   }
   if(mode!=='no-container'){
    await elternMenueAktion(p,'#parentClose');await p.locator('#roleStudent').click();
    for(const theme of['light','dark']){await p.setViewportSize({width:390,height:1100});await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);await capture(p,mode,'login',390,theme,'#loginBody');if(mode==='modern-after')report.contrast.push({context:'login',theme,width:390,controls:await fields(p,'#loginUser,#loginPw'),select:'N/A: actual login form contains no select',checkbox:'N/A: actual login form contains no checkbox'});}
   }
   assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
  }finally{for(const f of cleanup.reverse())await f();}
 }
 for(const before of report.captures.filter(x=>x.mode==='modern-before')){
  const after=report.captures.find(x=>x.mode==='modern-after'&&x.scene===before.scene&&x.width===before.width&&x.theme===before.theme);assert.ok(after);
  assert.deepEqual(before.fieldRects.map(({borderColor,...x})=>x),after.fieldRects.map(({borderColor,...x})=>x),'modern geometry and computed field paint, except authorized border color');
  const a=pngPixels(buffers.get(before.file)),b=pngPixels(buffers.get(after.file));assert.equal(a.width,b.width);assert.equal(a.height,b.height);
  let changed=0,outside=0,minX=a.width,minY=a.height,maxX=-1,maxY=-1;
  for(let y=0;y<a.height;y++)for(let x=0;x<a.width;x++){const aa=a.rgb(x,y),bb=b.rgb(x,y);if(aa.some((v,i)=>v!==bb[i])){changed++;minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);if(!after.fieldRects.some(r=>x>=Math.floor(r.x)&&x<Math.ceil(r.x+r.width)&&y>=Math.floor(r.y)&&y<Math.ceil(r.y+r.height)))outside++;}}
  report.modernComparisons.push({scene:before.scene,width:before.width,theme:before.theme,before:before.file,after:after.file,changedPixels:changed,changedOutsideFieldRects:outside,bounds:changed?{minX,minY,maxX,maxY}:null,fieldStylesEqualExceptBorderColor:true});
 }
 await writeFile(out+'/metadata.json',JSON.stringify(report,null,2)+'\n');
 assert.ok(report.modernComparisons.every(x=>x.changedOutsideFieldRects===0),'all actual modern differences must be confined to authorized field borders');
 assert.ok(report.contrast.flatMap(x=>x.controls).every(x=>x.outerRatio>=3&&x.innerRatio>=3));assert.ok(report.native.every(x=>x.outerRatio>=3&&x.innerRatio>=3));
 console.log(JSON.stringify({captures:report.captures.length,native:report.native.length,pairs:report.modernComparisons.length,changedOutsideFieldRects:report.modernComparisons.reduce((n,x)=>n+x.changedOutsideFieldRects,0)}));
}catch(error){await writeFile(out+'/failure-status.json',JSON.stringify({UTC:new Date().toISOString(),name:error.name,message:error.message,stack:String(error.stack).split('\n').slice(0,4)},null,2)+'\n');throw error;}
