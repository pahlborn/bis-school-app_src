// Separate comparison with a purely local family.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {mkdirSync} from 'node:fs';
import {setTimeout as wait} from 'node:timers/promises';
const dir=resolve(process.env.OUT);
mkdirSync(dir,{recursive:true});
const {modern}=await import(pathToFileURL(resolve('tests/paket3-schritt2-hilfen.mjs')));
const {elternMenueAktion}=await import(pathToFileURL(resolve('tests/app-hilfen.mjs')));
for(const lang of ['de','en'])test('SG-CR-007 startup '+lang,async t=>{
 const de=lang==='de';
 const f=await modern(t,{contextOptions:{viewport:{width:390,height:844},reducedMotion:'reduce',locale:'de-DE'}});
 const p=f.page;
 p.setDefaultTimeout(27000);
 if(!de)await elternMenueAktion(p,'.phdr [data-plang="en"]');
 let held=Promise.withResolvers(),mode='timeout',n=0;
 t.after(()=>held.resolve());
 await p.route(f.storage.basis+'/**',async r=>{
  const q=r.request(),path=decodeURIComponent(new URL(q.url()).pathname);
  if(q.method()==='GET'&&path.includes('/contents/keys/schule:')){
   const current=mode;n++;
   if(current==='timeout'||current==='logout')await held.promise;
   if(current==='partial')return r.fulfill({status:200,json:{},headers:{'access-control-allow-origin':'*'}});
   if(current==='offline')return r.abort('internetdisconnected');
   if(current==='access')return r.fulfill({status:403,json:{message:'Access unavailable'},headers:{'access-control-allow-origin':'*'}});
  }
  return r.continue();
 });
 const start=p.locator('#parentLoadProgress'),notice=p.locator('[data-parent-load-notice]'),retry=p.locator('[data-parent-load-retry]');
 const screenshot=async(loc,label)=>loc.screenshot({path:join(dir,lang+'-'+label+'.png'),animations:'disabled',timeout:6000});
 const reload=()=>p.reload({waitUntil:'domcontentloaded'});
 await reload();await start.waitFor();await wait(600);
 for(const label of ['work','later']){
  if(label==='later') await wait(4700);
  const text=await start.innerText();console.log(lang,label,text);
  assert.doesNotMatch(text,/\d+ *[\/]|von \d+|of \d+/i);
  assert.equal(await p.locator('[data-bq-spin]:visible').count(),1);
  assert.equal(await start.evaluate(e=>getComputedStyle(e,'::before').display),'none');
  if(label==='later')assert.match(text,/später zurückkehren|come back later/);
  await screenshot(p.locator('#loginBody'),label);
 }
 await notice.waitFor();assert.ok(n>0);await p.locator('#pMenu').waitFor();
 console.log(lang,'timeout',await notice.innerText());
 assert.match(await notice.innerText(),/zu lange|too long/);
 await screenshot(notice,'timeout');held.resolve();
 mode='normal';
 if(await retry.isVisible()){await retry.focus();await p.keyboard.press('Enter');}
 await notice.waitFor({state:'detached'});
 for(const stage of ['partial','offline','access']){
  mode=stage;await reload();await notice.waitFor();
  console.log(lang,stage,await notice.innerText());
  assert.match(await notice.innerText(),{partial:/Ein Teil des Lernstands|Some progress is still missing/,access:/Der Zugriff fehlt|Access is unavailable/,offline:/Keine Verbindung|No connection/}[stage]);
  assert.equal(await p.locator('#pMenu').count(),1);
  assert.equal(await notice.count(),1);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await screenshot(notice,stage);mode='normal';
  if(await retry.isVisible()){await retry.focus();await p.keyboard.press('Enter');}else await reload();
  await notice.waitFor({state:'detached'}); await p.locator('#pMenu').waitFor();
  await p.locator('#pMenu:focus').waitFor();
  console.log(lang,stage,'recovered',await p.evaluate(()=>document.activeElement?.id));
 }
 mode='logout';held=Promise.withResolvers();
 await reload();await start.waitFor();await wait(650);
 const exit=p.locator('#parentLoadExit');await exit.focus();await p.keyboard.press('Enter');held.resolve();
 await exit.waitFor({state:'detached'});await wait(900);assert.equal(await p.locator('#pMenu:visible,[data-parent-load-notice]:visible,[data-bq-spin]:visible').count(),0);
 console.log(lang,'logout clean',n,f.errors);
 assert.deepEqual(f.errors,[]);
});
