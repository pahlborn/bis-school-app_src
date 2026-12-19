// Z05 · Nur synthetische Eingaben für Verwerfen. Keine Änderung der App im Checkout.
import {resolve,join} from 'node:path';
import {writeFileSync as write,readFileSync as read,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]),out=resolve(process.argv[3]);
mkdirSync(out,{recursive:true});
const {appServer,browserStarten,appOeffnen,elternAnsichtOeffnen,elternOeffnen,elternMenueAktion}=await import(join(root,'tests/app-hilfen.mjs'));
const {appSandbox,stellbareUhr}=await import(join(root,'tests/app-sandbox.mjs'));
const hash=b=>createHash('sha256').update(b).digest('hex');
const check=()=>assert.equal(hash(read(join(root,'index.html'))),'acb5ab9cb12e8907bc99bda196785f09fa0fcab62ac2d5a1854114b96ca6bb97');
check();
const now=()=>new Date().toISOString();
const data={start:now(),script:hash(read(process.argv[1])),sha:'153e918ff99ae3b8e1a2752ac1da6b0c8be80a8e',measure:[],actions:[],images:{}};
const at=Date.parse('2026-12-18T12:00Z');
const ids=['s-a20fbc65'+'476'.repeat(8),'s-dbd2bdbb'+'477'.repeat(8)];
const ss=ids.map((id,i)=>({...structuredClone(appSandbox({bauart:'live',seed:i+476,uhr:stellbareUhr(at)}).holen('buildSheet')(['numbers'])),id}));
const browser=await browserStarten(),server=await appServer({bauart:'live'});data.chromium=browser.version();
try{
 for(const lang of ['de','en']){
  const {page:p,ctx,fehler}=await appOeffnen(browser,server.url,{viewport:{width:820,height:1100},hasTouch:true,zeit:at});
  p.setDefaultTimeout(7500);
  await p.evaluate(ss=>{localStorage.setItem('bq2_name','"Mia"');localStorage.setItem('bq2_sheets',JSON.stringify(ss))},ss);
  await elternOeffnen(p);
  await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
  await elternAnsichtOeffnen(p,'practice');
  const box=p.locator('#discardSheetDlg'),open=p.locator('[data-discard]').first(),cancel=box.locator('[data-cancel-discard]'),yes=box.locator('[data-confirm-discard]');
  const checkSheets=async arr=>assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('bq2_sheets')).map(s=>s.id)),arr);
  const focus=()=>p.evaluate(()=>{const e=document.activeElement;return e.hasAttribute('data-cancel-discard')?'cancel':e.hasAttribute('data-confirm-discard')?'confirm':e.hasAttribute('data-discard')?'trigger':e.matches('#pPracticeSheets h2')?'heading':e.tagName});
  await open.press('Enter');await box.waitFor();
  const act={lang,first:await focus()};
  data.actions.push(act);
  assert.equal(act.first,'cancel');
  assert.equal(await p.getByRole('dialog',{name:lang==='de'?'Dieses Blatt verwerfen?':'Discard this sheet?'}).count(),1);
  assert((await box.innerText()).includes('DBD2BDBB'));
  for(const w of [820,390,320]){
   await p.setViewportSize({width:w,height:w===820?1100:700});
   for(const theme of ['light','dark']){
    await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
    for(const size of [100,150]){
     const row=await box.evaluate((d,size)=>{
      const all=[d,...d.querySelectorAll('*')];
      all.forEach(e=>e.style.removeProperty('font-size'));
      if(size===150){const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));all.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*1.5+'px','important'))}
      const box=e=>{const b=e.getBoundingClientRect();return ['x','y','width','height'].map(k=>Math.round(b[k]))};
      const controls=[...d.querySelectorAll('button')].map(e=>[e.innerText,box(e),getComputedStyle(e).fontSize]);
      const over=Math.max(0,...all.filter(e=>e.clientWidth>0).map(e=>e.scrollWidth-e.clientWidth));
      const b=d.getBoundingClientRect();
      const p=d.querySelector('p').firstChild,r=document.createRange(),i=p.nodeValue.indexOf('DBD2BDBB');
      r.setStart(p,i);r.setEnd(p,i+8);
      return {box:box(d),colors:[getComputedStyle(d).backgroundColor,getComputedStyle(d).color],controls,over,vertical:d.scrollHeight-d.clientHeight,inside:b.left>=0&&b.top>=0&&b.right<=innerWidth&&b.bottom<=innerHeight,codeLines:r.getClientRects().length,modal:d.matches(':modal')};
     },size);
     data.measure.push({lang,w,size,theme,...row});
     if(w===320&&size===150&&theme==='dark'||w===390&&size===100&&theme==='light'||w===820&&size===100&&theme==='light'&&lang==='de'){
      const file=[lang,w,size,theme].join('-')+'.png';
      data.images[file]=hash(await box.screenshot({path:join(out,file),animations:'disabled'}));
     }
    }
   }
  }
  await p.keyboard.press('Tab');act.tab=await focus();
  await p.keyboard.press('Shift+Tab');act.back=await focus();
  await p.keyboard.press('Escape');await box.waitFor({state:'detached'});act.escape=await focus();await checkSheets(ids);
  await open.tap();await cancel.tap();await checkSheets(ids);act.cancel=await focus();
  await open.tap();await yes.tap();await box.waitFor({state:'detached'});await checkSheets(ids.slice(0,1));act.confirm=await focus();
  assert.deepEqual(fehler,[]);
  await ctx.close();
 }
 check();data.complete=true;
}finally{
 data.end=now();write(join(out,'dialog.json'),JSON.stringify(data,null,2)+'\n');
 console.log(data.actions,data.measure.filter(r=>!r.inside||r.over||r.vertical||r.codeLines!==1||!r.modal));
 await browser.close();server.close();
}
