// Z06 · Nur Nachprüfung von Name, Sprach- und Beschreibungszuordnung des Dialogs.
import {resolve,join} from 'node:path';
import {writeFileSync as write,readFileSync as read,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]),out=resolve(process.argv[3]);
mkdirSync(out,{recursive:true});
const {appServer,browserStarten,appOeffnen,elternAnsichtOeffnen,elternOeffnen,elternMenueAktion}=await import(join(root,'tests/app-hilfen.mjs'));
const {appSandbox,stellbareUhr}=await import(join(root,'tests/app-sandbox.mjs'));
const hash=b=>createHash('sha256').update(b).digest('hex');
const check=()=>assert.equal(hash(read(join(root,'index.html'))),'9b48a0e215a3d645e0dc1dcfa2f12b1b300fa41b51dda3d47a896a155d4555ce');
check();
const now=()=>new Date().toISOString();
const data={start:now(),script:hash(read(process.argv[1])),sha:'89899af0eae9b2ad0a4b28cc75f337e0e8116b89',checks:[]};
const at=Date.parse('2026-12-18T12:00Z');
const ids=['s-a20fbc65'+'476'.repeat(8),'s-dbd2bdbb'+'477'.repeat(8)];
const ss=ids.map((id,i)=>({...structuredClone(appSandbox({bauart:'live',seed:i+476,uhr:stellbareUhr(at)}).holen('buildSheet')(['numbers'])),id}));
const browser=await browserStarten(),server=await appServer({bauart:'live'});data.chromium=browser.version();
try{
 const {page:p,ctx,fehler}=await appOeffnen(browser,server.url,{viewport:{width:390,height:700},hasTouch:true,zeit:at});
 p.setDefaultTimeout(7500);
 await p.evaluate(ss=>{localStorage.setItem('bq2_name','"Mia"');localStorage.setItem('bq2_sheets',JSON.stringify(ss))},ss);
 await elternOeffnen(p);await elternAnsichtOeffnen(p,'practice');
 const cdp=await ctx.newCDPSession(p);
 await cdp.send('Accessibility.enable');
 for(const lang of ['de','en']){
  await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
  await p.locator('[data-discard]').first().press('Enter');
  const box=p.locator('#discardSheetDlg');
  await box.waitFor();
  const actual=await box.evaluate(d=>({lang:d.lang,name:document.getElementById(d.getAttribute('aria-labelledby')).innerText,description:d.getAttribute('aria-describedby').split(' ').map(id=>document.getElementById(id).innerText).join(' ')}));
  const {nodes}=await cdp.send('Accessibility.getFullAXTree');
  const dialog=nodes.find(x=>x.role.value==='dialog'&&!x.ignored);
  assert(dialog);
  assert.equal(actual.lang,lang==='de'?'de':'en-US');
  assert.equal(dialog.name.value,actual.name);
  assert.equal(dialog.description.value,actual.description);
  assert(actual.description.includes('DBD2BDBB'));
  const png=hash(await box.screenshot({animations:'disabled',path:join(out,lang+'-sprache.png')}));
  const earlier=hash(read(join(out,lang+'-390-100-light.png')));
  data.checks.push({...actual,axName:dialog.name.value,axDescription:dialog.description.value,png,earlier});
  await p.keyboard.press('Escape');
 }
 assert.deepEqual(fehler,[]);check();data.complete=true;
}finally{
 data.end=now();write(join(out,'sprache.json'),JSON.stringify(data,null,2)+'\n');
 console.log(data.checks);
 await browser.close();server.close();
}
