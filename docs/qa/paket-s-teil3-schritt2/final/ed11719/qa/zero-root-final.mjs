import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL, fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const qa = path.dirname(fileURLToPath(import.meta.url));
const source = path.resolve(process.env.BQ_QA_SOURCE || '');
const expected = process.env.BQ_QA_HEAD;
assert.ok(source.startsWith(qa + '/candidate-'), 'isolated own QA candidate required');
assert.match(expected || '', /^[a-f0-9]{40}$/);
const git = (...args) => execFileSync('git', ['-C', source, ...args], {encoding:'utf8'});
assert.equal(git('rev-parse', 'HEAD').trim(), expected);
assert.equal(git('status', '--porcelain', '--untracked-files=no'), '');
const sha = x => createHash('sha256').update(x).digest('hex');
const {styledFixture} = await import(pathToFileURL(source + '/tests/paket-s-teil3-schritt1-hilfen.mjs'));
const {elternSeite, elternMenueAktion} = await import(pathToFileURL(source + '/tests/app-hilfen.mjs'));
const cleanup = [], t = {after: fn => cleanup.push(fn), diagnostic:()=>{}};
const out = path.join(qa, 'zero-root-' + expected.slice(0,7));
await fs.mkdir(out, {recursive:true});
const result = {commit:expected, indexSHA256:sha(await fs.readFile(source+'/index.html')), harnessSHA256:sha(await fs.readFile(fileURLToPath(import.meta.url))), startedAt:new Date().toISOString(), synthetic:true, checks:[], rows:[], captures:[], errors:[]};
async function check(name, run) {
  try { await run(); result.checks.push({name,status:'passed'}); }
  catch(e) { result.checks.push({name,status:'failed',error:String(e.stack||e)}); }
}
async function state(p) {
  return p.evaluate(() => {
    const root = document.querySelector('#aboutBody');
    const card = root.querySelector('[data-psec="backup"]')?.closest('section.pcard');
    return {children:window.__step2.verb().kinder.length, viewed:window.__step2.selected(), role:window.__p3.account()?.role, canBackup:window.__p3.canBackup(), hash:location.hash,
      heading:[...card.querySelectorAll(':scope > h2')].map(e=>e.textContent), subtitle:[...card.querySelectorAll(':scope > p.small')].map(e=>e.textContent),
      familyHeading:root.querySelector('[data-psec="family"]')?.closest('section.pcard')?.querySelector('h2')?.textContent,
      infoActions:card.querySelectorAll('[data-focus-setting="backup"]').length,
      backupOperations:card.querySelectorAll('[data-backup],#pRestoreFile,[data-restoreundo]').length,
      visibleText:card.textContent,
      layout:{overflow:document.documentElement.scrollWidth>innerWidth, width:card.getBoundingClientRect().width},
      controls:[...card.querySelectorAll('button,a,summary')].filter(e=>e.checkVisibility()).map(e=>{const r=e.getBoundingClientRect(),at=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{text:e.textContent,width:r.width,height:r.height,center:!!at&&(e===at||e.contains(at))};})};
  });
}
function verify(row, hasChild, lang) {
  assert.equal(row.role, 'parent');
  assert.equal(row.children, hasChild ? 1 : 0);
  assert.equal(row.canBackup, hasChild);
  assert.deepEqual(row.heading, hasChild ? [lang==='de'?'Einstellungen für Synthetic Child':'Settings for Synthetic Child'] : []);
  assert.deepEqual(row.subtitle, hasChild ? [lang==='de'?'gilt nur für dieses Kind':'applies only to this child'] : []);
  assert.equal(row.familyHeading, lang==='de'?'Einstellungen für die Familie':'Family settings');
  assert.equal(row.layout.overflow, false);
  if (!hasChild) { assert.equal(row.infoActions,1); assert.equal(row.backupOperations,0); }
}
async function picture(p, cdp, name, mobile) {
  await p.evaluate(()=>scrollTo(0,0));
  if(mobile) await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const media=()=>p.evaluate(()=>({width:innerWidth,height:innerHeight,hoverNone:matchMedia('(hover:none)').matches,pointerCoarse:matchMedia('(pointer:coarse)').matches,theme:document.documentElement.dataset.theme,scrollY}));
  const before=await media(); assert.equal(before.hoverNone,mobile);assert.equal(before.pointerCoarse,mobile);
  const capture=await cdp.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,fromSurface:true});
  const bytes=Buffer.from(capture.data,'base64'); await fs.writeFile(path.join(out,name),bytes);
  const after=await media();assert.deepEqual(after,before);result.captures.push({file:name,sha256:sha(bytes),before,after});
}
try {
  for(const width of [390,1280]) {
    const mobile=width===390;
    const f=await styledFixture(t,{contextOptions:{viewport:{width,height:900},isMobile:mobile,hasTouch:mobile},onParentReady:async({page:p})=>{
      for(const lang of ['de','en']) {
        await elternMenueAktion(p,'[data-plang="'+lang+'"]');await elternMenueAktion(p,'#pSettings');await p.locator('[data-psec="backup"]').waitFor();
        for(const mode of ['light','dark'])await check(`${width} ${mode} ${lang} initial-zero-child root`,async()=>{
          await p.emulateMedia({colorScheme:mode});await p.waitForFunction(x=>document.documentElement.dataset.theme===x,mode);await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
          const row=await state(p);verify(row,false,lang);result.rows.push({width,mode,lang,hasChild:false,phase:'initial',...row});
        });
      }
      await elternMenueAktion(p,'[data-plang="de"]');
    }}),p=f.page;
    const cdp=await p.context().newCDPSession(p);
    for(const hasChild of [true,false]) {
      if(!hasChild) {
        await elternSeite(p,'family');await p.locator('[data-kloesch]').click();await p.locator('#kLoeschName').fill('synthetic-child');await p.locator('#kLoeschGo').click();
        await p.locator('#kLoeschForm').waitFor({state:'detached'});await p.waitForURL(/#eltern\/einstellungen\/familie(?:\?|$)/);await p.waitForFunction(()=>window.__step2.verb().kinder.length===0);
      }
      for(const lang of ['de','en']) {
        await elternMenueAktion(p,'[data-plang="'+lang+'"]');await elternMenueAktion(p,'#pSettings');await p.locator('[data-psec="backup"]').waitFor();
        for(const mode of ['light','dark']) {
          await check(`${width} ${mode} ${lang} ${hasChild?'with-child counterpart':'completed-zero-child root'}`,async()=>{
            await p.emulateMedia({colorScheme:mode});await p.waitForFunction(x=>document.documentElement.dataset.theme===x,mode);await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
            const row=await state(p);verify(row,hasChild,lang);result.rows.push({width,mode,lang,hasChild,...row});
            if(lang==='de')await picture(p,cdp,`${hasChild?'with-child':'zero-child'}-${width}-${mode}.png`,mobile);
          });
        }
      }
      await check(`${width} ${hasChild?'existing-child heading loss':'zero-child stale-heading'} counterfault rejected`,async()=>{
        const row=await state(p),fault=structuredClone(row);
        if(hasChild)fault.heading=[];else{fault.heading=['Settings for your child'];fault.subtitle=['applies only to this child'];}
        assert.throws(()=>verify(fault,hasChild,'en'),'the identical substantive oracle must reject the reported fault');
        // A temporary real DOM fault verifies that the state collector also sees the wrong presentation.
        const card=p.locator('[data-psec="backup"]').locator('xpath=ancestor::section[contains(@class,"pcard")]');
        if(hasChild) {
          const html=await card.locator(':scope > h2').evaluate(e=>e.outerHTML);await card.locator(':scope > h2').evaluate(e=>e.remove());const actualFault=await state(p);assert.throws(()=>verify(actualFault,true,'en'));
          await card.evaluate((e,html)=>e.insertAdjacentHTML('afterbegin',html),html);
        }else{
          await card.evaluate(e=>{const h=document.createElement('h2');h.dataset.qaFault='heading';h.textContent='Settings for your child';e.prepend(h);});
          const actualFault=await state(p);assert.throws(()=>verify(actualFault,false,'en'));await card.locator('[data-qa-fault]').evaluate(e=>e.remove());
        }
        verify(await state(p),hasChild,'en');
      });
    }
    assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
  }
}catch(e){result.errors.push(String(e.stack||e));}
finally {
  for(const fn of cleanup.reverse())await fn();
  result.finishedAt=new Date().toISOString();result.trackedStatusAfter=git('status','--porcelain','--untracked-files=no');
  await fs.writeFile(path.join(out,'results.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({commit:expected,checks:result.checks,errors:result.errors,photos:result.captures.length,trackedClean:!result.trackedStatusAfter}));
}
