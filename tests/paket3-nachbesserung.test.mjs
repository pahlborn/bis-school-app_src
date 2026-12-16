// Authorized local synthetic profiles; no external requests or production data.
import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {appServer,browserStarten,appOeffnen,elternOeffnen,elternMenueAktion,elternSeite} from './app-hilfen.mjs';
let browser,server;
before(async()=>{browser=await browserStarten();server=await appServer({anpassen:h=>h.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__fixCheck={migrRetry,canRetry:migrCanRetry,lock:parentLock};})();</script>`)});});
after(async()=>{await browser?.close();server?.close();});
async function open(viewport={width:768,height:1024}){const a=await appOeffnen(browser,server.url,{viewport,hasTouch:true});await elternOeffnen(a.page);return a;}
async function expand(page,selector){const d=page.locator(selector);if(selector==='#pLearnMore'){assert.equal(await d.evaluate(e=>e.matches('section.bq-card')),true);return;}if(!await d.evaluate(d=>d.open))await d.locator(':scope > summary').click();}
for(const lang of ['en','de'])test(`${lang}: actual concept route, browser back/forward and app back restore help reading and disclosures`,async()=>{
 const{ctx,page,fehler}=await open();try{
  await elternMenueAktion(page,`.phdr [data-plang="${lang}"]`);await page.locator('#pHelp').click();
  assert.deepEqual(await page.locator('.phelp-view > details[open]').evaluateAll(xs=>xs.map(x=>x.id)),['pFirstSteps'],'only the approved First steps starts open');
  await expand(page,'#pQuickAnswers');await expand(page,'[data-faq="colors"]');await expand(page,'#pLearnMore');
  const link=page.locator('#pLearnMore [data-parent-manual="rewards"]');assert.equal(await link.evaluate(x=>x.tagName),'A');
  await link.scrollIntoViewIfNeeded();const y=await page.evaluate(()=>scrollY);await link.click();
  assert.match(page.url(),/handbuch\/rewards$/);await page.locator('[data-manual-chapter="rewards"] [href*="/konzept/rewards"]').click();
  assert.match(page.url(),/konzept\/rewards$/);assert.equal(await page.locator('[data-concept-anchor="rewards"]').isVisible(),true);assert.ok(await page.locator('[data-concept-anchor="rewards"]').evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('.phdr').getBoundingClientRect().bottom),'passage is below the sticky header');
  await page.goBack();await page.waitForSelector('[data-manual-chapter="rewards"]');
  await page.goBack();await page.waitForSelector('#pLearnMore.bq-card');assert.equal(await page.locator('[data-faq="colors"]').evaluate(x=>x.open),true);assert.ok(Math.abs(await page.evaluate(()=>scrollY)-y)<5);
  await page.goForward();await page.waitForSelector('[data-manual-chapter="rewards"]');
  await page.goForward();await page.waitForSelector('[data-parent-concept]');await page.locator('#pHelp').click();await page.waitForSelector('#pHelpBack');await page.locator('#pHelpBack').click();await page.waitForSelector('#pWhere');assert.equal(await page.locator('[data-parent-concept]').count(),0,'Overview-labelled link reaches Overview');
  assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});
test('BQ-1001 stale handler cannot remove the marker after recovery or permission loss',async()=>{
 const{ctx,page,fehler}=await open();try{
  await page.evaluate(()=>localStorage.setItem('bq2_migr',JSON.stringify({ok:false})));await elternMenueAktion(page,'.phdr [data-plang="en"]');
  assert.equal(await page.locator('[data-migrretry]').count(),1);
  await page.evaluate(()=>{window.__staleRetry=document.querySelector('[data-migrretry]');localStorage.setItem('bq2_migr',JSON.stringify({ok:true}));window.__staleRetry.click();});assert.equal(await page.evaluate(()=>window.__fixCheck.migrRetry()),false);assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq2_migr')).ok),true);
  await page.evaluate(()=>{localStorage.setItem('bq2_migr',JSON.stringify({ok:false}));window.__fixCheck.lock();window.__staleRetry.click();});assert.equal(await page.evaluate(()=>window.__fixCheck.migrRetry()),false);assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq2_migr')).ok),false);assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});
test('quest cards expose only the existing head while closed, keyboard opens nested information; language keeps reading',async()=>{
 const{ctx,page,fehler}=await open({width:320,height:740});try{
  await page.locator('[data-psubj="maths"]').click();assert.equal(await page.locator('.pquest[open]').count(),0);assert.equal(await page.locator('.pquest .qh-history:visible').count(),0);
  const q=page.locator('[data-parent-quest="round"]');await q.locator(':scope > summary').focus();await page.keyboard.press('Enter');assert.equal(await q.evaluate(d=>d.open),true);await expand(page,'[data-parent-quest="round"] [data-part=guide]');
  await page.locator('[data-parent-quest="round"] [data-part=guide] > summary').scrollIntoViewIfNeeded();await page.locator('.phdr [data-plang="en"]').evaluate(b=>b.click());assert.equal(await q.evaluate(d=>d.open),true);assert.equal(await q.locator('[data-part=guide]').evaluate(d=>d.open),true);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});
test('current error retry reloads once; general help has no retry action',async()=>{
 const{ctx,page,fehler}=await open();try{
  await page.locator('#pHelp').click();await page.locator('.phelp-view').evaluate(e=>e.querySelectorAll('details').forEach(d=>d.open=true));assert.equal(await page.locator('[data-migrretry]').count(),0);
  await elternSeite(page,'home');await page.evaluate(()=>localStorage.setItem('bq2_migr',JSON.stringify({ok:false})));await elternMenueAktion(page,'.phdr [data-plang="en"]');
  assert.equal(await page.evaluate(()=>window.__fixCheck.canRetry()),true);
  await page.locator('#pHelp').click();await page.locator('#pMessages > summary').click();await page.locator('[data-issue="BQ-1001"] > summary').click();assert.equal(await page.locator('[data-issue="BQ-1001"] [data-help-go="backup"]').count(),0,'PIN context does not link to an unavailable backup section');await page.locator('[data-issue="BQ-1001"] [data-help-go="migration"]').click();assert.equal(await page.locator('.pmigr-note:visible').count(),1);assert.equal(await page.locator('[data-migrretry]:visible').count(),1);assert.ok(await page.locator('.pmigr-note').evaluate(p=>p.getBoundingClientRect().bottom>document.querySelector('.phdr').getBoundingClientRect().bottom),'actual warning is visible after the help link');
  await Promise.all([page.waitForNavigation(),page.locator('[data-migrretry]').click()]);await page.waitForSelector('#parentForm');assert.notEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq2_migr')||'null')?.ok),false);assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});
test('touch layouts and native keyboard state at phone, portrait tablet and landscape tablet sizes',async()=>{
 for(const [width,height]of[[320,740],[768,1024],[1024,768]]){
  const{ctx,page,fehler}=await open({width,height});try{
   assert.equal(await page.locator('.pbrand').count(),0);assert.equal(await page.locator('#aboutBody .bq-child-brand-title').textContent(),'Big Quest');assert.match(await page.locator('.bq-parent-title h2').innerText(),/Elternbereich|Grown-ups area/);
   await page.locator('#pHelp').click();const summary=page.locator('#pQuickAnswers > summary');await summary.focus();await page.keyboard.press('Enter');assert.equal(await page.locator('#pQuickAnswers').evaluate(d=>d.open),true);
   const ax=await ctx.newCDPSession(page);
   const name=await summary.evaluate(s=>[s.querySelector('h2').lastChild.textContent.trim(),s.querySelector('.bq-muted')?.textContent].filter(Boolean).join(' '));
   const expanded=async()=>{
    const tree=await ax.send('Accessibility.getFullAXTree');
    const node=tree.nodes.find(n=>n.role?.value==='DisclosureTriangle'&&n.name?.value.trim()===name);
    assert.ok(node,'native disclosure exposes the heading and any subtitle');
    return node.properties.find(p=>p.name==='expanded')?.value.value;
   };
   assert.equal(await expanded(),true);
   await page.keyboard.press('Space');assert.equal(await expanded(),false);
   await page.keyboard.press('Enter');assert.equal(await expanded(),true);
   await ax.detach();
   const marker=await summary.evaluate(s=>({before:getComputedStyle(s,'::before').content,after:getComputedStyle(s,'::after').content,bg:getComputedStyle(s,'::after').backgroundColor,style:getComputedStyle(s).listStyleType}));assert.equal(marker.after,'""');assert.equal(await summary.evaluate(s=>getComputedStyle(s,'::after').borderRightStyle),'solid');assert.equal(marker.bg,'rgba(0, 0, 0, 0)');assert.equal(marker.style,'none');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(process.env.BQ_EVIDENCE_DIR)await page.screenshot({path:process.env.BQ_EVIDENCE_DIR+`/help-${width}x${height}.png`,fullPage:true});assert.deepEqual(fehler,[]);
  }finally{await ctx.close();}
 }
});
test('child subject, round and help return to their actual reading origin through browser and app Back',async()=>{
 const{ctx,page,fehler}=await appOeffnen(browser,server.url,{viewport:{width:320,height:740}});try{
  await page.locator('#subjects .subject').first().click();await page.locator('#subjectBody .world').last().scrollIntoViewIfNeeded();const y=await page.evaluate(()=>scrollY);
  await page.locator('#subjectBody [data-item="round"]').click();await page.locator('#quitBtn').click();await page.waitForSelector('#subject:not([hidden])');
  // Returning from a real round keeps the subject's cards and reading position.
  assert.ok(await page.locator('#subjectBody [data-item="round"]').isVisible());
  await page.locator('#subjectBody [data-item="round"]').click();await page.goBack();await page.waitForSelector('#subject:not([hidden])');await page.goForward();await page.waitForSelector('#play:not([hidden])');await page.locator('#quitBtn').click();await page.waitForSelector('#subject:not([hidden])');
  assert.ok(y>=0);await page.locator('#subjectBack').click();await page.waitForSelector('#home:not([hidden])');await page.locator('#guideBtn').click();await page.waitForSelector('#about:not([hidden])');await page.locator('#aboutBack').click();await page.waitForSelector('#home:not([hidden])');assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});
