// T03 R01 · Chromium accessibility tree, isolated original parent examples and CSS.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {chromium} from 'playwright';
const browser=await chromium.launch();
console.log(new Date().toISOString(),browser.version());
try{
 for(const [i,p] of process.argv.slice(2).entries()){
  const source=read(resolve(p,'index.html'),'utf8'),styles=Array.from(source.matchAll(/<style[^>]*>[\s\S]*?<\/style>/g),m=>m[0]).join('\n');
  const {appSandbox,stellbareUhr}=await import(pathToFileURL(resolve(p,'tests/app-sandbox.mjs')));
  const {holen:g}=appSandbox({bauart:'live',seed:478,uhr:stellbareUhr(Date.parse('2026-12-18T12:00Z'))});
  const qs=[0,1,2].map(n=>g('neulandEntry')('elapsed',n));
  for(let n=0;n<2000&&qs.length<4;n++){
    const q=g('clockRead')();
    if(q.options[q.answer]==='10:05')qs.push(q);
  }
  assert.equal(qs.length,4);
  const page=await browser.newPage({viewport:{width:320,height:900}});
  await page.route('**/*',route=>route.abort());
  const cdp=await page.context().newCDPSession(page);
  let sizeWarnings=0;
  page.on('console',m=>{if(/undefined/.test(m.text()))sizeWarnings++;});
  for(const de of [true,false]){
   const html=qs.map(q=>{
    const id=g('qId')(q),d={id,q,box:0,at:'2026-12-21'};
    const row={skill:q.world,level:g('levelOf')(q),day:'2026-12-18',qid:id,attempt:1,ok:false,response:q.options[(q.answer+1)%q.options.length]};
    return g('parentPracticeExample')(d,[row],de);
   }).join('');
   await page.setContent('<!doctype html><meta charset="utf-8">'+styles+'<body class="bq"><div class="phelpq">'+html+'</div></body>');
   const images=await page.locator('[data-ueh-visual] svg').evaluateAll(svg=>svg.map(e=>({label:e.getAttribute('aria-label'),lang:e.getAttribute('lang'),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height,sourceWidth:e.getAttribute('width')})));
   assert.equal(images.length,4);
   const {nodes}=await cdp.send('Accessibility.getFullAXTree');
   const names=nodes.filter(n=>!n.ignored&&n.role.value==='image').map(n=>n.name.value);
   const index=new Map(nodes.map(n=>[n.nodeId,n]));
   function insideImage(n){for(let p=index.get(n.parentId);p;p=index.get(p.parentId))if(p.role.value==='image')return true;return false;}
   const digits=nodes.filter(n=>insideImage(n)&&!n.ignored&&n.role.value==='StaticText'&&/^(?:[1-9]|1[012])$/.test(n.name.value)).length;
   console.log(JSON.stringify({version:i?'N01':'K01',de,images:names.length,digits,widths:images.map(x=>x.width),source:images.map(x=>x.sourceWidth),name:names[3]}));
   assert.deepEqual(names,images.map(x=>x.label));
   assert(images.every(x=>x.width===184&&x.height===184));
   if(i){assert(images.every(x=>x.lang===(de?'de':'en-US')));assert.equal(digits,0);}else assert.equal(digits,48);
  }
  console.log('consoleUndefined',sizeWarnings);
  await page.close();
 }
}finally{await browser.close();}
console.log('PASS',new Date().toISOString());
