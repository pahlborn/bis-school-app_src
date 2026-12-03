// Opt-in original product screenshots; synthetic isolated account transport only.
import {styledFixture,surfaces,inspectPresentation,failures,root} from './paket-s-teil3-schritt1-hilfen.mjs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';import path from 'node:path';import assert from 'node:assert/strict';
const out=process.env.BQ_S1_EVIDENCE||path.join(root,'docs/qa/paket-s-teil3-schritt1'),images=path.join(out,'images');await mkdir(images,{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex'),cleanup=[],t={after:f=>cleanup.push(f),diagnostic:console.log};
const primary={1:'overview',2:'subject-expanded',3:'help-expanded',4:'practice',5:'evaluations-populated',6:'settings',7:'family',8:'profile-school',9:'evaluation-confirmation',10:'grants',11:'backup-preview',12:'child-badges',13:'child-home',14:'practice-manual',15:'child-coming-up'};
const focused={2:['.pquest[open]'],3:['#pMessages'],4:['.pfmode'],12:['#badges'],14:['#pAllUnlocks']};
const extra=new Set(['family-name','family-username','evaluation-source','evaluation-form','child-confirmation','child-requested']);
const manifest={synthetic:true,physicalDevice:false,environment:'Desktop Chromium141, touch emulation; original CSS pixels, no screenshot scaling or image editing',sourceCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),sourceIndexSHA256:hash(await readFile(root+'index.html')),canonicalCSSSHA256:hash(await readFile(root+'styleguide/bausteine.css')),createdAt:new Date().toISOString(),captures:[],checks:[]};
try{const f=await styledFixture(t);manifest.browser=f.page.context().browser().version();
 await surfaces(f,async(n,state,p,other={})=>{for(const width of[390,1280])for(const mode of['light','dark']){
  await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);await p.evaluate(()=>document.fonts.ready);
  const checks=failures(await inspectPresentation(p));assert.deepEqual(checks,{targets:[],inline:[],text:[],closed:[],overflow:false},state+' '+mode+' '+width);manifest.checks.push({page:n,state,width,mode,checks,...other});
  if(primary[n]!==state&&!extra.has(state))continue;
  const cdp=await p.context().newCDPSession(p);
  async function capture(kind,selector){
   if(selector)await p.locator(selector).first().scrollIntoViewIfNeeded();else await p.evaluate(()=>scrollTo(0,0));
   const geometry=await p.evaluate(()=>({viewport:{width:innerWidth,height:innerHeight},scrollY,documentHeight:document.documentElement.scrollHeight,hoverNone:matchMedia('(hover:none)').matches,route:location.hash.includes('zugang')?'[synthetic setup route]':location.hash}));
   assert.equal(geometry.hoverNone,true);const file='synthetic-p'+String(n).padStart(2,'0')+'-'+state+'-'+mode+'-'+width+'-'+kind+'.png';
   const png=await cdp.send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:kind==='full',...(kind==='full'?{clip:{x:0,y:0,width,height:geometry.documentHeight,scale:1}}:{})});const bytes=Buffer.from(png.data,'base64');await writeFile(path.join(images,file),bytes);
   manifest.captures.push({page:n,state,mode,width,file:'images/'+file,kind,selector:selector||null,sha256:hash(bytes),synthetic:true,...geometry,reference:'reference-p'+String(n).padStart(2,'0')+'-'+mode+'-'+width+'.png'});
  }
  if(primary[n]===state){await capture('full');for(const selector of focused[n]||[])if(await p.locator(selector).count())await capture('viewport',selector);}
  else await capture('viewport',state==='child-confirmation'?'dialog[open]':null);
  await cdp.detach();
 }});
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);await writeFile(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2));
 const table=Object.entries(primary).map(([n,state])=>{const links=manifest.captures.filter(x=>x.page===Number(n)&&x.state===state&&x.kind==='full').map(x=>'['+x.width+' '+x.mode+']('+x.file+')').join(' · ');return'| '+n+' | '+state+' | '+links+' |';}).join('\n');
 const focusedLinks=manifest.captures.filter(x=>x.kind==='viewport').map(x=>'- Synthetic desktop emulation · page '+x.page+' · '+x.state+' · '+x.width+' '+x.mode+' · scroll '+x.scrollY+': [original viewport]('+x.file+')').join('\n');
 await writeFile(path.join(out,'gallery.md'),'# Synthetic product screenshots\n\nEvery image uses isolated synthetic accounts in desktop Chromium with touch emulation. These are original CSS-pixel captures, not physical-device evidence. See [manifest](manifest.json) for exact source/image hashes, routes, viewport and scroll positions.\n\n| Reference page | Actual existing state | Synthetic original images |\n| --- | --- | --- |\n'+table+'\n\n## Original viewport details\n\n'+focusedLinks+'\n');
 console.log(JSON.stringify({captures:manifest.captures.length,contexts:manifest.checks.length,index:manifest.sourceIndexSHA256,css:manifest.canonicalCSSSHA256}));
}finally{for(const f of cleanup.reverse())await f();}
