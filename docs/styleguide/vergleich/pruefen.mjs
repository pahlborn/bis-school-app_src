import { chromium } from 'playwright';
import { strict as assert } from 'node:assert';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath,pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import { build } from './bauen.mjs';
const file=pathToFileURL(process.argv[2]||'Big-Quest-Styleguide-Vergleich-6-7.html');
assert.ok(readFileSync(file,'utf8')===build().viewer,'Vergleich bitte neu bauen');
const base='http://127.0.0.1:8765/';
const server=spawn(process.execPath,[fileURLToPath(new URL('starten.mjs',import.meta.url))],{stdio:['ignore','pipe','inherit']});
let browser;
try{
 await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Serverstart gescheitert')})]);
 const req=async (path,method='GET')=>(await fetch(base+path,{method})).status;
 assert.equal(await req('index.html'),404);
 assert.equal(await req('.git/config'),404);
 assert.equal(await req('','POST'),405);
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 const p=await browser.newPage();
 const errors=[];
 p.setDefaultTimeout(7500);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))errors.push(r.url().slice(0,100))});
 for(const version of [6,7]){
  await p.goto(base+'stand-'+version+'/');
  assert.equal(await p.evaluate(()=>window.bqStyleguideStand.delivery),version);
 }
 for(const url of [base,file.href]){
  await p.context().setOffline(url===file.href);
  for(const width of [1366,390]){
   await p.setViewportSize({width,height:850});
   await p.goto(url);
   await p.locator('[data-id="beide"]').click();
   const left=p.frameLocator('iframe[title="Stand 6"]'),right=p.frameLocator('iframe[title="Stand 7"]');
   await left.locator('[data-l4-quest][open]').first().waitFor();
   await right.frameLocator('iframe[data-seven]').locator('#switcher').waitFor();
   for(const id of ['6','7','beide']){
    await p.locator('[data-id="'+id+'"]').click();
    assert.equal(await p.locator('.pane:visible').count(),id==='beide'?2:1);
   }
   for(const topic of ['seite-1','seite-3','seite-4','seite-19','home','katalog','seite-2']){
    await p.selectOption('#topic',topic);
    for(const frame of [left,right]){
     await frame.locator(topic.startsWith('seite-')?'[data-sg-page-frame="'+topic.slice(6)+'"]':topic==='home'?'.sg-home':'.sg-catalog').first().waitFor({state:'attached'});
    }
    assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));
   }
   console.log('OK',width,url===base?'HTTP':'Offline');
  }
 }
 assert.deepEqual(errors,[]);
}finally{server.kill();await browser?.close()}
