import assert from'node:assert/strict';
import fs from'node:fs/promises';
import{createHash}from'node:crypto';
import{execFileSync}from'node:child_process';
import{styledFixture}from'./candidate-ed11719/tests/paket-s-teil3-schritt1-hilfen.mjs';
import{elternMenueAktion}from'./candidate-ed11719/tests/app-hilfen.mjs';
const root=new URL('./candidate-ed11719/',import.meta.url).pathname,head='ed11719a0d4f1811eba01f9526268df843de8a33',sha=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();assert.equal(git('rev-parse','HEAD'),head);assert.equal(git('status','--porcelain'),'');
const out=new URL('./help-lower-ed11719/',import.meta.url);await fs.mkdir(out,{recursive:true});
const cleanup=[],t={after:f=>cleanup.push(f),diagnostic:()=>{}};
const result={sourceCommit:head,indexSHA256:sha(await fs.readFile(root+'index.html')),canonicalCSSSHA256:sha(await fs.readFile(root+'styleguide/bausteine.css')),harnessSHA256:sha(await fs.readFile(new URL(import.meta.url))),startedAt:new Date().toISOString(),synthetic:true,physicalDevice:false,scope:'Four additional actual lower Help fixed-viewport originals only; default disclosure states untouched.',captures:[],errors:[]};
async function observe(p){return p.evaluate(()=>({viewport:{width:innerWidth,height:innerHeight},theme:document.documentElement.dataset.theme,hoverNone:matchMedia('(hover:none)').matches,pointerCoarse:matchMedia('(pointer:coarse)').matches,scrollY,documentHeight:document.documentElement.scrollHeight,route:location.hash,sections:[...document.querySelectorAll('#pFirstSteps,#pQuickAnswers,#pMessages,#pLearnMore')].map(e=>({id:e.id,open:e.open,title:e.querySelector(':scope > summary').textContent,y:e.getBoundingClientRect().y,bottom:e.getBoundingClientRect().bottom})),principlesCard:[...document.querySelectorAll('#aboutBody h2')].some(e=>/Leitgedanken|Principles/.test(e.textContent))}));}
try{
 for(const width of[390,1280]){
  const mobile=width===390,f=await styledFixture(t,{contextOptions:{viewport:{width,height:900},isMobile:mobile,hasTouch:mobile}}),p=f.page,cdp=await p.context().newCDPSession(p);
  await elternMenueAktion(p,'#pHelp');await p.locator('#pFirstSteps').waitFor();
  const defaults=await observe(p);assert.deepEqual(defaults.sections.map(e=>({id:e.id,open:e.open,title:e.title})),[{id:'pFirstSteps',open:true,title:'👋 Erste Schritte'},{id:'pQuickAnswers',open:false,title:'Kurz beantwortet'},{id:'pMessages',open:false,title:'🛠️ Meldungen und Lösungen'},{id:'pLearnMore',open:false,title:'Mehr erfahren'}]);assert.equal(defaults.principlesCard,false);
  for(const mode of['light','dark']){
   await p.emulateMedia({colorScheme:mode});await p.waitForFunction(x=>document.documentElement.dataset.theme===x,mode);
   await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight-innerHeight));
   if(mobile)await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
   await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const before=await observe(p);assert.equal(before.theme,mode);assert.equal(before.hoverNone,mobile);assert.equal(before.pointerCoarse,mobile);assert.ok(before.scrollY>0);assert.equal(before.principlesCard,false);
   assert.deepEqual(before.sections.map(({id,open,title})=>({id,open,title})),defaults.sections.map(({id,open,title})=>({id,open,title})));
   for(const e of before.sections.slice(1)){assert.ok(e.y>=0&&e.bottom<=900,'the full lower section summaries must be visible');}
   const shot=await cdp.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,fromSurface:true}),bytes=Buffer.from(shot.data,'base64'),file=`synthetic-help-lower-${mode}-${width}.png`;await fs.writeFile(new URL(file,out),bytes);
   const after=await observe(p);assert.deepEqual(after,before);result.captures.push({appCase:'help-lower-defaults',canonicalPage:3,width,mode,file,sha256:sha(bytes),sourceIndexSHA256:result.indexSHA256,before,after});
  }
  assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
 }
}catch(error){result.errors.push(String(error.stack||error));}
finally{for(const fn of cleanup.reverse())await fn();result.finishedAt=new Date().toISOString();result.trackedStatusAfter=git('status','--porcelain');await fs.writeFile(new URL('manifest.json',out),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({sourceCommit:head,captures:result.captures.length,errors:result.errors,trackedClean:!result.trackedStatusAfter}));}
