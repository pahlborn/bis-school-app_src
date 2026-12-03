// Opt-in original product screenshots; synthetic isolated account transport only.
import {styledFixture,surfaces,inspectPresentation,failures,root,completedWorksheet,presentationRoles,decorativeOrdinals} from './paket-s-teil3-schritt1-hilfen.mjs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';import path from 'node:path';import assert from 'node:assert/strict';
const out=process.env.BQ_S1_EVIDENCE||path.join(root,'docs/qa/paket-s-teil3-schritt1'),images=path.join(out,'images');await mkdir(images,{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex'),cleanup=[],t={after:f=>cleanup.push(f),diagnostic:console.log};
const primary={1:'overview',2:'subject-expanded',3:'help-expanded',4:'practice',5:'evaluations-populated',6:'settings',7:'family',8:'profile-school',9:'evaluation-confirmation',10:'grants',11:'backup-preview',12:'child-badges',13:'child-home',14:'practice-manual',15:'child-coming-up'};
const focused={2:['.pquest[open]','.phelpq','.ppreview','#aboutBody details.pcard:not(.ppreview)'],3:['#pMessages','#pFirstSteps li:first-child'],4:['.pfmode'],5:['.psrow'],9:['#pSchoolEvaluation button[type=submit]'],11:['#pRestorePreview'],12:['#badges'],14:['#pAllUnlocks','#pAllUnlocks .ppractice-group'],15:['.child-coming > h2']};
const extra=new Set(['family-name','family-username','evaluation-source','evaluation-form','child-confirmation','child-requested','worksheet-completed','settings-extras']);
const manifest={synthetic:true,physicalDevice:false,environment:'Desktop Chromium 141:390px mobile/touch emulation and1280px native desktop hover; original CSS pixels, no screenshot scaling/editing/stitching',sourceCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),sourceIndexSHA256:hash(await readFile(root+'index.html')),canonicalCSSSHA256:hash(await readFile(root+'styleguide/bausteine.css')),captureHarnessSHA256:hash(await readFile(new URL(import.meta.url))),createdAt:new Date().toISOString(),captures:[],checks:[]};
try{
 for(const width of[390,1280]){
  const mobile=width===390,f=await styledFixture(t,{contextOptions:{viewport:{width,height:900},hasTouch:mobile,isMobile:mobile}});manifest.browser=f.page.context().browser().version();
  const visit=async(n,state,p,other={})=>{for(const mode of['light','dark']){
   await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);await p.evaluate(()=>document.fonts.ready);
   const checks=failures(await inspectPresentation(p));const roles=state==='worksheet-completed'?[]:await presentationRoles(n,state,p);assert.deepEqual(roles.filter(x=>!x.valid),[]);assert.deepEqual((await decorativeOrdinals(p)).filter(x=>!x.valid),[]);assert.deepEqual(checks,{targets:[],inline:[],text:[],closed:[],overflow:false,canvas:false},state+' '+mode+' '+width);manifest.checks.push({page:n,state,width,mode,checks,roles,...other});
   if(primary[n]!==state&&!extra.has(state))continue;
   const cdp=await p.context().newCDPSession(p);
   async function capture(kind,selector,y=0){
    // Do not call touch-disable for native desktop: Chromium changes hover on that call.
    if(mobile)await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
    if(selector)await p.locator(selector).first().scrollIntoViewIfNeeded();else await p.evaluate(y=>scrollTo(0,y),y);
    const geometry=await p.evaluate(()=>({viewport:{width:innerWidth,height:innerHeight},scrollY,documentHeight:document.documentElement.scrollHeight,hoverNone:matchMedia('(hover:none)').matches,pointerCoarse:matchMedia('(pointer:coarse)').matches,theme:document.documentElement.dataset.theme,route:location.hash.includes('zugang')?'[synthetic setup route]':location.hash}));
    assert.equal(geometry.hoverNone,mobile);assert.equal(geometry.pointerCoarse,mobile);assert.equal(geometry.theme,mode);assert.equal(geometry.viewport.width,width);
    const file='synthetic-p'+String(n).padStart(2,'0')+'-'+state+'-'+mode+'-'+width+'-'+kind+'.png';
    const png=await cdp.send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});const bytes=Buffer.from(png.data,'base64');await writeFile(path.join(images,file),bytes);
    const after=await p.evaluate(()=>({hoverNone:matchMedia('(hover:none)').matches,pointerCoarse:matchMedia('(pointer:coarse)').matches,width:innerWidth,theme:document.documentElement.dataset.theme}));
    assert.deepEqual(after,{hoverNone:mobile,pointerCoarse:mobile,width,theme:mode},'capture preserves actual width/theme/pointer media');
    manifest.captures.push({page:n,state,mode,width,file:'images/'+file,kind,selector:selector||null,sha256:hash(bytes),synthetic:true,deviceEmulated:mobile?'mobile/touch':'native desktop',...geometry,after,reference:'references-fixed/reference-fixed-p'+String(n).padStart(2,'0')+'-'+mode+'-'+width+'.png',fullContextReference:'references/reference-p'+String(n).padStart(2,'0')+'-'+mode+'-'+width+'.png'});
   }
   if(primary[n]===state){
    await capture('top');
    const extent=await p.evaluate(()=>({maxScroll:Math.max(0,document.documentElement.scrollHeight-innerHeight),sticky:Math.ceil(Math.max(0,...[...document.querySelectorAll('.phdr,.pseval-child')].filter(e=>getComputedStyle(e).position==='sticky'&&e.checkVisibility()).map(e=>e.getBoundingClientRect().height)))}));
    const step=Math.max(200,900-extent.sticky-60);let i=0;for(let y=step;y<extent.maxScroll;y+=step)await capture('scroll-'+String(++i).padStart(2,'0'),null,y);if(extent.maxScroll>0)await capture('bottom',null,extent.maxScroll);
    for(const [i,selector]of (focused[n]||[]).entries())if(await p.locator(selector).count())await capture(i?'viewport-'+i:'viewport',selector);
   }else if(state==='worksheet-completed'){await capture('viewport','.psheet');await capture('status-help','.sres.help');await capture('status-end','.sheetrow:last-child');}else await capture('viewport',state==='child-confirmation'?'dialog[open]':state==='settings-extras'?'[data-extra]':null);
   await cdp.detach();
  }};
  await surfaces(f,visit);const worksheet=await completedWorksheet(t,{viewport:{width,height:900},hasTouch:mobile,isMobile:mobile});await worksheet.page.setViewportSize({width,height:900});await visit(4,'worksheet-completed',worksheet.page);assert.deepEqual(worksheet.errors,[]);
  assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
 }
 await writeFile(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2));
 const table=manifest.captures.filter(x=>x.kind==='top').sort((a,b)=>a.page-b.page||a.width-b.width||a.mode.localeCompare(b.mode)).map(x=>'| '+x.page+' | '+x.state+' | '+x.width+' '+x.mode+' | [synthetic app original]('+x.file+') | [Peter reference]('+x.reference+') |').join('\n');
 const details=manifest.captures.filter(x=>x.kind!=='top').map(x=>'- Synthetic '+x.deviceEmulated+' · page '+x.page+' · '+x.state+' · '+x.width+' '+x.mode+' · scroll '+x.scrollY+': [original viewport]('+x.file+')').join('\n');
 await writeFile(path.join(out,'gallery.md'),'# Synthetic product screenshots\n\nIsolated synthetic accounts in desktop Chromium: mobile/touch emulation at 390 px and native desktop hover at 1280 px. Original CSS-pixel viewport captures; no scaling, stitching or physical-device claim. See [manifest](manifest.json) for exact source/image hashes, routes, actual viewport/scroll and before/after width/theme/pointer media.\n\n| Reference page | Actual existing state | Width / mode | App original | Canonical Peter reference |\n| --- | --- | --- | --- | --- |\n'+table+'\n\n## Overlapping originals and focused states\n\n'+details+'\n');
 console.log(JSON.stringify({captures:manifest.captures.length,contexts:manifest.checks.length,index:manifest.sourceIndexSHA256,css:manifest.canonicalCSSSHA256}));
}finally{for(const f of cleanup.reverse())await f();}
