import {focusOeffnen,focusModus,focusQuest,elternMenueAktion,elternSeite,browserStarten,zustand,frageBeantworten,klick,appServer,appOeffnen,elternOeffnen,detailsOeffnen,elternKindWaehlen} from './app-hilfen.mjs';
// Actual browser acceptance for Paket 3, step 1. Authorized synthetic family.
import {test,before,after} from 'node:test';import assert from 'node:assert/strict';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './konten-hilfen.mjs';

const code={mia:'MIAA-2345',lia:'LIAA-2345',papa:'PAPA-2345'},pw={mia:'Tiger-Lamp-River-4271',papa:'Moon-Glass-Paper-8812'};
const hook=h=>h.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__parentRead={data:()=>Object.fromEntries(['ev','attempts','due','bridgeNext','tried','badges','total','gaps','treeLedger','starLedger','focusMode','focusManual'].map(k=>[k,JSON.parse(JSON.stringify(store.get(k,null)))])),errors:()=>eventErrors};})();</script>`);
let browser,accounts;const servers=[];
before(async()=>{browser=await browserStarten();accounts={users:[await konto('mia','student',code.mia),await konto('lia','student',code.lia),await konto('papa','parent',code.papa,{kinder:['mia','lia']})]};});
after(async()=>{await browser?.close();servers.forEach(s=>s.close());});
async function setup(bauart){const server=await kontenServer(accounts,{bauart,anpassen:hook});servers.push(server);const a=await oeffnen(browser,server,{viewport:{width:768,height:1024},reducedMotion:'reduce'});await a.page.clock.setFixedTime(new Date('2026-11-30T12:00:00Z'));const ids=['mia','lia'].map(n=>server.konten.users.find(u=>u.user===n).id);await a.page.evaluate(ids=>{for(const [i,id]of ids.entries())for(const[k,v]of Object.entries({name:i?'Lia':'Mia',total:i?23:11,bridgeNext:[{world:'numbers',level:1,kind:'mc',prompt:'What is 2 + 3?',options:['4','5','6','8'],answer:1,explain:'2 + 3 = 5.'}]}))localStorage.setItem('bq2_'+id+'__'+k,JSON.stringify(v));},ids);await anmelden(a.page,'student','mia',code.mia);await passwortSetzen(a.page,pw.mia);await a.page.waitForSelector('#home:not([hidden])');if(await a.page.locator('#greetDlg[open]').count())await a.page.locator('#greetSkip').click();await a.page.locator('#adultBtn').click();await anmelden(a.page,'adult','papa',code.papa);await passwortSetzen(a.page,pw.papa);await a.page.waitForSelector('#pMenu');await elternKindWaehlen(a.page,'lia');await a.page.locator('[data-psubj="maths"]').first().click();return{...a,ids};}
const raw=(page,ids)=>page.evaluate(ids=>Object.fromEntries(Object.keys(localStorage).filter(k=>ids.some(id=>k.startsWith('bq2_'+id+'__'))).sort().map(k=>[k,Storage.prototype.getItem.call(localStorage,k)])),ids);
async function previewAnswer(page,q){if(q.kind==='mc')await klick(page,'#qAnswers [data-preview-answer="mc"][data-i="'+q.answer+'"]');else if(q.kind==='type'){const old=await page.locator('#typedOut').innerText();for(const z of old==='—'?'':old)await klick(page,'#qAnswers [aria-label="Delete"]');for(const z of q.answer)await klick(page,'#qAnswers [aria-label="'+z+'"]');await klick(page,'#qAnswers [aria-label="Check"]');}else{for(const i of q.correct)await klick(page,'#qAnswers [data-preview-answer="order"][data-i="'+i+'"]');await klick(page,'#checkOrder');}}
async function wrong(page,q){if(q.kind==='mc')await klick(page,`#qAnswers [data-preview-answer="mc"][data-i="${(q.answer+1)%q.options.length}"]`);else if(q.kind==='type'){for(const z of '99999')await klick(page,`#qAnswers [data-preview-answer="type"][aria-label="${z}"]`);await klick(page,'#qAnswers [data-preview-answer="type"][aria-label="Check"]');}else{for(const i of [...q.correct].reverse())await klick(page,`#qAnswers [data-preview-answer="order"][data-i="${i}"]`);await klick(page,'#checkOrder');}}
for(const bauart of ['live','test'])test(`${bauart}: preview never writes either child at start, help, answers, completion, abort or reload; child counterprobe does write`,async()=>{
 const{ctx,page,fehler,ids}=await setup(bauart);try{
  const before=await raw(page,ids),derived=await page.evaluate(()=>window.__parentRead.data());
  const unchanged=async phase=>{assert.deepEqual(await raw(page,ids),before,phase+' raw child keys');assert.deepEqual(await page.evaluate(()=>window.__parentRead.data()),derived,phase+' derived values');};
  await detailsOeffnen(page,'[data-parent-quest="round"]');await page.locator('[data-ppreview="round"]').click();await unchanged('entry including bridge consumption/first badge');assert.equal(await page.locator('#parentPreviewNote').innerText(),'So sieht Lia diese Aufgaben. Ihre Antworten werden nicht gespeichert.');assert.equal(await page.locator('#parentPreviewNote').count(),1);
  let s=await zustand(page);await previewAnswer(page,s.round[s.idx]);await unchanged('first correct');await klick(page,'#nextBtn');
  s=await zustand(page);await wrong(page,s.round[s.idx]);await unchanged('first error');assert.ok(await page.locator('#feedback').isVisible(),'real hint feedback after an error');if(await page.locator('#helpBtn:visible:not([disabled])').count()){await klick(page,'#helpBtn');assert.match(await page.locator('#feedback').innerText(),/An (easier )?example/,'real worked example');}await unchanged('hint/example');await klick(page,'#answerBtn');await unchanged('solution');await klick(page,'#nextBtn');
  for(let n=0;n<15;n++){s=await zustand(page);if(s.screen!=='play')break;await previewAnswer(page,s.round[s.idx]);await klick(page,'#nextBtn');}
  await page.waitForSelector('#pBack');await unchanged('complete and return');
  await detailsOeffnen(page,'[data-parent-quest="round"]');await page.locator('[data-ppreview="round"]').click();await klick(page,'#quitBtn');await unchanged('abort');
  await detailsOeffnen(page,'[data-parent-quest="round"]');await page.locator('[data-ppreview="round"]').click();await page.reload();await page.waitForSelector('#pMenu');await elternKindWaehlen(page,'lia');await page.locator('[data-psubj="maths"]').first().click();await unchanged('reload');
  await elternMenueAktion(page,'.phdr [data-plang="en"]');await detailsOeffnen(page,'[data-parent-quest="round"]');await page.locator('[data-ppreview="round"]').click();assert.equal(await page.locator('#parentPreviewNote').innerText(),'This is how Lia sees these tasks. Your answers are not saved.');await klick(page,'#quitBtn');await unchanged('English abort');
  await detailsOeffnen(page,'[data-parent-quest="round"]');await page.locator('[data-ppreview="round"]').click();
  await page.evaluate(()=>location.hash='#eltern/hilfe');await page.waitForSelector('#pFirstSteps');await unchanged('route exit');
  await page.locator('#pHelpBack').click();await page.locator('[data-psubj="maths"]').click();
  await focusModus(page,'manual');assert.equal(await page.locator('[data-fmode="manual"]').getAttribute('aria-pressed'),'true','normal parent write works after route exit');
  await page.reload();await page.waitForSelector('#pMenu');await elternKindWaehlen(page,'lia');await focusOeffnen(page);assert.equal(await page.locator('[data-fmode="manual"]').getAttribute('aria-pressed'),'true','normal parent change persists through reload');
  await elternMenueAktion(page,'#parentClose');await page.waitForSelector('#home:not([hidden])');if(await page.locator('#greetDlg[open]').count())await page.locator('#greetSkip').click();const ordinaryBefore=await raw(page,ids);await page.locator('#subjects .subject').first().click();await page.locator('[data-item="round"]').click();s=await zustand(page);await frageBeantworten(page,s.round[s.idx]);const ordinaryAfter=await raw(page,ids);assert.notDeepEqual(ordinaryAfter,ordinaryBefore,'same raw comparator detects a real child round');assert.ok(Object.keys(ordinaryAfter).some(k=>k.startsWith('bq2_'+ids[0]+'__')&&/attempts|events/.test(k)),'normal answers persist again');assert.deepEqual(fehler,[]);assert.deepEqual(await page.evaluate(()=>window.__parentRead.errors()),[]);
 }finally{await ctx.close();}
});
test('parent overview, fixed quest order, unlock/undo, focus transition and available concept destinations',async()=>{
 const{ctx,page,fehler}=await setup('live');try{
  assert.deepEqual(await page.locator('[data-parent-quest]').evaluateAll(xs=>xs.map(x=>x.dataset.parentQuest)),['numbers','round','combos','wordprob','detective']);assert.equal(await page.locator('.pquest [data-pfocus]').count(),0);assert.equal(await page.locator('.pquest[open]').count(),0);assert.equal(await page.locator('.pquest .pbasis:visible').count(),0,'H01 whole card hides practice details');await detailsOeffnen(page,'.ppreview');
  await page.locator('.ppreview [data-punlock="times"]').click();assert.equal(await page.locator('[data-parent-quest="times"]').count(),1);await page.locator('[data-punlock-undo="times"]').click();assert.equal(await page.locator('[data-parent-quest="times"]').count(),0);await page.locator('[data-all-unlocks]').click();assert.equal(await page.locator('#pAllUnlocks').evaluate(d=>d.open),true);
  await focusModus(page,'manual');await focusOeffnen(page);await focusQuest(page,'round');assert.equal(await page.locator('[data-fmode="manual"]').getAttribute('aria-pressed'),'true');await focusModus(page,'auto');assert.equal(await page.locator('[data-fmode="auto"]').getAttribute('aria-pressed'),'true');
  await elternSeite(page,'home');assert.match(await page.locator('#pWhere [data-psubj="maths"]').innerText(),/5 von 10/);assert.equal(await page.locator('#pGlance [data-pmore]').count(),0);await page.locator('#pHelp').click();await page.waitForSelector('#pFirstSteps');assert.equal(await page.locator('#pFirstSteps li').count(),7);assert.equal(await page.locator('[data-faq]').count(),12,'native-only question hidden in browser');assert.equal(await page.locator('[data-support-mail]').count(),0);assert.equal(await page.locator('.pissues').evaluate(d=>d.open),false);for(const lang of['en','de']){await elternMenueAktion(page,'.phdr [data-plang="'+lang+'"]');
    const messages=await page.locator('[data-issue]').evaluateAll(items=>items.map(item=>{
      const code=item.dataset.issue,title=item.querySelector(':scope > summary')?.textContent;
      return title?.startsWith(code+' · ')&&title.slice(code.length+3).trim()?code:title;
    }));
    assert.deepEqual(messages.sort(),[1001,2001,2002,2003,2004,2005,2006,2007,3001,3002,5001,5002,5003].map(id=>'BQ-'+id),lang);
    assert.equal(await page.locator('#pLearnMore h2').innerText(),lang==='de'?'📖 Anwenderhandbuch':'📖 User manual');assert.ok((await page.locator('#pLearnMore a').evaluateAll(xs=>xs.map(e=>e.getAttribute('href')))).every(h=>h.startsWith('#eltern/handbuch/')),'manual topics link directly to chapters');}assert.equal(await page.locator('#pLearnMore a[data-parent-manual="data"]').count(),1);assert.match(await page.locator('#pLearnMore a[data-parent-manual="data"]').getAttribute('href'),/#eltern\/handbuch\/data/);
  await detailsOeffnen(page,'#pQuickAnswers');await detailsOeffnen(page,'[data-faq="colors"]');await page.locator('[data-faq="colors"] [data-phelp-concept]').click();assert.equal(await page.locator('[data-parent-concept]').count(),1);assert.equal(await page.locator('[data-parent-concept] details.about-sec').filter({has:page.locator(':scope > summary',{hasText:'Wie Big Quest einstuft'})}).evaluate(d=>d.open),true,'exact requested Concept chapter opens while existing first chapter may remain open');assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});

test('native-only help question and Toddle clause appear only with the actual wrapper capability',async()=>{
 const server=await appServer({anpassen:h=>h.replace("'use strict';","'use strict';window.bigQuestNativeImport={};")});servers.push(server);
 const{ctx,page,fehler}=await appOeffnen(browser,server.url);try{
  await elternOeffnen(page);await elternMenueAktion(page,'.phdr [data-plang="en"]');await page.locator('#pHelp').click();await page.waitForSelector('#pFirstSteps');assert.equal(await page.locator('[data-faq]').count(),13);
  await detailsOeffnen(page,'#pQuickAnswers');await page.locator('[data-faq="ipad"] > summary').click();assert.match(await page.locator('[data-faq="ipad"]').innerText(),/After an update, reconnect the iPad once/);
  await page.locator('[data-faq="evaluation"] > summary').click();assert.match(await page.locator('[data-faq="evaluation"]').innerText(),/From Toddle/);assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});

// F-019 applies to the header only. A legitimate Extending (E) in the history must survive.
async function assertTopicHeader(topic,width){
 const header=topic.locator('.phead'),subtitle=header.locator('.small');
 const title=await subtitle.innerText();
 assert.ok(title.trim());
 assert.equal(await header.textContent(),title);
 assert.equal(await header.locator(':scope > *').count(),1);
 assert.equal(await header.locator('.pqchips,.pqmilestone,.focus,[aria-label],[title]').count(),0);
 assert.doesNotMatch(await header.ariaSnapshot(),/🍎|🍃|🌱|🆕|🎯|Extending|sicher|secure|Neuland|wächst|growing/i);
 const box=await header.boundingBox(),history=await topic.locator('.qh-history').boundingBox();
 assert.ok(box.x>=0&&box.x+box.width<=width);
 assert.ok(Math.abs(history.y-box.y-box.height-22)<1,'22 px from subtitle to history');
}

test('F-019 · retained E stays in storage, with no extra line at 320/768 px in DE/US',async()=>{
 const server=await appServer();servers.push(server);
 const ledger={version:1,secure:['round','combos'],extending:['round','combos'],
  secureSince:{round:'2026-11-29'},extendingSince:{round:'2026-11-30'}};
 for(const width of[320,768]){const{ctx,page,fehler}=await appOeffnen(browser,server.url,{viewport:{width,height:900}});try{
  await page.evaluate(data=>localStorage.setItem('bq2_treeLedger',JSON.stringify(data)),ledger);
  await elternOeffnen(page);
  for(const lang of['de','en']){
   await elternMenueAktion(page,'.phdr [data-plang="'+lang+'"]');
   await page.locator('[data-psubj="maths"]').click();
   for(const key of ['round','combos']){
    const topic=page.locator('#parent-quest-'+key),toggle=topic.locator(':scope > summary');
    assert.equal(await topic.locator('.pqmilestone').count(),0);
    await toggle.press('Enter');
    await assertTopicHeader(topic,width);
    const geometry=await page.evaluate(()=>({document:document.documentElement.scrollWidth,inner:innerWidth}));
    assert.ok(geometry.document<=width,lang+' retained E within '+width+': '+JSON.stringify(geometry));
    await toggle.press('Enter');
   }
   await page.locator('#pBack').click();
  }
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq2_treeLedger'))),ledger);
  assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}}
});
test('BQ-2001 is reachable in the real logged-out Help, with the actual modern or legacy recovery route',async()=>{
 for(const modern of[false,true]){const server=modern?await appServer({bauart:'test',anpassen:h=>h.replace('/*BQ_SPEICHER*/null',()=>JSON.stringify({art:'github',repo:'synthetic/bq-local-test',basis:'http://127.0.0.1:1'}))}):await kontenServer(accounts);servers.push(server);const{ctx,page,fehler}=await oeffnen(browser,server);try{
  assert.equal(await page.locator('#parentClose').count(),0,'no parent login needed');await page.locator('.login-help > summary').click();const text=await page.locator('[data-login-issue="BQ-2001"]').innerText();assert.match(text,/Lost access/);assert.match(text,/Your child can keep practicing/);assert.match(text,/admin/);assert.match(text,modern?/recovery code in your password manager or files/:/Try your start code/);assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}}
});
test('F-019 · history remains accessible with retained M, missing date or no evidence',async()=>{
 const server=await appServer();servers.push(server);
 const {ctx,page,fehler}=await appOeffnen(browser,server.url,{viewport:{width:320,height:900}});
 try{
  await page.evaluate(()=>localStorage.setItem('bq2_treeLedger',JSON.stringify({
   version:1,secure:['round','combos'],extending:[],secureSince:{round:'2026-11-29'}
  })));
  await elternOeffnen(page);
  for(const lang of ['de','en']){
   await elternMenueAktion(page,'.phdr [data-plang="'+lang+'"]');
   await page.locator('[data-psubj="maths"]').click();
   for(const key of ['round','combos','numbers']){
    const topic=page.locator('[data-parent-quest="'+key+'"]');
    const toggle=topic.locator(':scope > summary');
    assert.equal(await topic.locator('.pqmilestone:visible').count(),0);
    await toggle.press('Enter');
    const history=topic.locator('.qh-history');
    assert.ok(await history.isVisible());
    await assertTopicHeader(topic,320);
    await toggle.press('Enter');
    assert.equal(await history.isVisible(),false);
   }
   await page.locator('#pBack').click();
  }
  assert.deepEqual(fehler,[]);
 }finally{await ctx.close();}
});
