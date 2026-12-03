import {test} from 'node:test';import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';import {execFileSync} from 'node:child_process';
import {styledFixture,surfaces,inspectPresentation,failures,root,completedWorksheet,decorativeOrdinals,presentationRoles,switchLabels,helpRecipePaint,helpRecipeSlots,expand} from './paket-s-teil3-schritt1-hilfen.mjs';
const clean=m=>assert.deepEqual(failures(m),{targets:[],inline:[],text:[],closed:[],overflow:false,canvas:false});

test('STEP1 real assembled app: canonical bytes/fonts, live system paint, retained data and meaningful fault counterchecks',async t=>{
 const f=await styledFixture(t),p=f.page;
 const css=await readFile(root+'styleguide/bausteine.css','utf8');assert.equal(await p.locator('style[data-bq-styleguide]').textContent(),'\n'+css);
 assert.equal(await p.locator('link[data-bq-styleguide]').count(),0,'standalone output contains its complete canonical stylesheet');
 const fonts=await p.evaluate(async()=>{await document.fonts.ready;return [...document.fonts].map(x=>[x.family,x.status]);});assert.deepEqual(fonts,[['Fredoka','loaded'],['Nunito','loaded']]);
 for(const [page,palette]of[[p,['rgb(238, 242, 251)','rgb(15, 22, 38)']],[f.K.page,['rgb(255, 249, 239)','rgb(15, 22, 38)']]]){
  const before=await page.evaluate(()=>({text:document.querySelector('#app').innerText,data:window.__step2.read('attempts',[]),selected:window.__step2.activeChild()}));
  for(const mode of['light','dark','light']){await page.emulateMedia({colorScheme:mode});await page.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor),palette[mode==='dark'?1:0]);}
  assert.deepEqual(await page.evaluate(()=>({text:document.querySelector('#app').innerText,data:window.__step2.read('attempts',[]),selected:window.__step2.activeChild()})),before,'OS changes preserve real visible content and stored child state');
 }
 clean(await inspectPresentation(p));
 // The real invitation password reveal stays hittable above its input, including a stacking fault countercheck.
 const fresh=await f.newDevice();await fresh.page.goto(f.otherLink);await fresh.page.waitForSelector('#kontoNeuPw');
 const reveal=fresh.page.locator('[data-pw-toggle="kontoNeuPw"]'),password=fresh.page.locator('#kontoNeuPw');await password.fill('Synthetic-Reveal-Fixture-1');await reveal.scrollIntoViewIfNeeded();
 const revealHit=()=>reveal.evaluate(e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return{size:r.width>=44&&r.height>=44,hit:e===hit||e.contains(hit)};});
 assert.deepEqual(await revealHit(),{size:true,hit:true});
 const stackingFault=await fresh.page.addStyleTag({content:'.pw-wrap input{position:relative!important;z-index:2!important}'});assert.equal((await revealHit()).hit,false,'countercheck catches the input covering the real reveal target');await stackingFault.evaluate(e=>e.remove());
 await reveal.click();assert.equal(await password.getAttribute('type'),'text');await reveal.click();assert.equal(await password.getAttribute('type'),'password');assert.equal(await password.inputValue(),'Synthetic-Reveal-Fixture-1');assert.deepEqual(fresh.errors,[]);
 const subjectLabel=()=>p.locator('.psubject .pname').first().evaluate(e=>{const title=e.querySelector('strong'),count=e.querySelector('small'),r=title.getBoundingClientRect(),c=count.getBoundingClientRect();return{sameFont:getComputedStyle(title).fontFamily===getComputedStyle(e.closest('.bq-subject-row')).fontFamily,separate:c.top>=r.bottom-.5};});
 assert.deepEqual(await subjectLabel(),{sameFont:true,separate:true},'canonical subject labels inherit body font and keep counts on the following line');
 const fontFault=await p.addStyleTag({content:'.pname{font-family:Fredoka!important}'});assert.equal((await subjectLabel()).sameFont,false);await fontFault.evaluate(e=>e.remove());
 const labelFault=await p.addStyleTag({content:'.pname strong{display:inline!important}'});assert.equal((await subjectLabel()).separate,false);await labelFault.evaluate(e=>e.remove());
 // Actual product control geometry is measured, not inferred from CSS declarations.
 const sizeFault=await p.addStyleTag({content:'#pSettings{width:20px!important;min-width:0!important;max-width:20px!important;height:20px!important;min-height:0!important;padding:0!important;overflow:hidden!important}'});
 assert.ok((await inspectPresentation(p)).targets.some(x=>x.id==='#pSettings'&&!x.valid));await sizeFault.evaluate(e=>e.remove());
 const inkFault=await p.addStyleTag({content:'.pglance-head h2{color:#c0c0c0!important;background:white!important}'});
 assert.ok((await inspectPresentation(p)).text.some(x=>!x.valid&&x.sample.includes('Synthetic')));await inkFault.evaluate(e=>e.remove());
 const inline=p.locator('a.bq-inline-link').first();assert.ok(await inline.count(),'real overview prose includes the inline exception');
 const inlineFault=await p.addStyleTag({content:'.bq .bq-inline-link{display:inline-block!important;min-height:44px!important;padding-top:10px!important}'});
 assert.ok((await inspectPresentation(p)).inline.some(x=>!x.valid));await inlineFault.evaluate(e=>e.remove());
 const dialogFault=await p.addStyleTag({content:'body.bq dialog:not([open]){display:grid!important}'});
 assert.ok((await inspectPresentation(p)).closed.some(x=>!x.valid),'countercheck catches canonical grid exposing a closed native dialog');await dialogFault.evaluate(e=>e.remove());
 const canvasFault=await p.addStyleTag({content:'body.bq{height:900px!important;min-height:0!important}'});assert.equal((await inspectPresentation(p)).canvasCovered,false,'countercheck catches canonical body paint ending before the scrolled document');await canvasFault.evaluate(e=>e.remove());
 clean(await inspectPresentation(p));assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});

test('STEP1 all matching real surfaces: 390/1280, both modes, composite text contrast, targets, prose and collapsed cards',async t=>{
 const f=await styledFixture(t),rows=[];let targets=0,texts=0,inline=0,minContrast=Infinity;
 await surfaces(f,async(n,name,p)=>{for(const width of[390,1280])for(const mode of['light','dark']){
  await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);await p.evaluate(()=>document.fonts.ready);
  const m=await inspectPresentation(p),bad=failures(m),roles=await presentationRoles(n,name,p);rows.push({page:n,state:name,width,mode,bad,roles});assert.deepEqual(roles.filter(x=>!x.valid),[],name+' canonical roles');assert.deepEqual((await decorativeOrdinals(p)).filter(x=>!x.valid),[],name+' exact decorative ordinals');
  if(width===390&&mode==='light'&&name==='subject'){const fault=await p.addStyleTag({content:'#aboutBody h1{font-size:20px!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>!x.valid),'countercheck catches a page title retaining the h2 size');await fault.evaluate(e=>e.remove());
   const weightFault=await p.addStyleTag({content:'#pBack{font-weight:800!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>x.role==='canonical-secondary-typography'&&!x.valid),'countercheck catches the base800 weight overriding canonical secondary700');await weightFault.evaluate(e=>e.remove());
   const compactFault=await p.addStyleTag({content:'details.pcard{padding-bottom:40px!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>x.role==='compact-closed-disclosure'&&!x.valid),'countercheck catches empty space retained in a closed disclosure');await compactFault.evaluate(e=>e.remove());
  }
  if(width===390&&mode==='light'&&name==='practice'){const fault=await p.addStyleTag({content:'[data-evaluation-new]{width:100%!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>x.role==='intrinsic-primary-action'&&!x.valid),'countercheck catches a stretched primary action');await fault.evaluate(e=>e.remove());}
  if(width===390&&mode==='light'&&name==='help-expanded'){const ordinal=p.locator('[data-bq-ordinal]').first(),old=await ordinal.textContent();await ordinal.evaluate(e=>e.textContent='99');assert.ok((await decorativeOrdinals(p)).some(x=>!x.valid),'countercheck rejects arbitrary numeric content in an ordinal slot');await ordinal.evaluate((e,v)=>e.textContent=v,old);}
  if(width===390&&mode==='light'&&name==='child-coming-up'){const fault=await p.addStyleTag({content:'.bq-child-quest--time .bq-child-quest__symbol{background:var(--bq-quest-data)!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>!x.valid),'countercheck catches the wrong quest tint in actual symbol paint');await fault.evaluate(e=>e.remove());}

  assert.deepEqual(bad,{targets:[],inline:[],text:[],closed:[],overflow:false,canvas:false},name+' '+width+' '+mode);
  targets+=m.targets.length;texts+=m.text.length;inline+=m.inline.length;minContrast=Math.min(minContrast,...m.text.map(x=>x.ratio));
  const compact=await p.locator('details.bq-card-disclosure:not([open])').evaluateAll(xs=>xs.map(e=>({card:e.getBoundingClientRect().height,summary:e.querySelector('summary').getBoundingClientRect().height,border:parseFloat(getComputedStyle(e).borderTopWidth)+parseFloat(getComputedStyle(e).borderBottomWidth)})));
  assert.ok(compact.every(x=>x.card<=x.summary+x.border+1),'closed cards end directly after their summary');
 }});
 assert.equal(new Set(rows.map(x=>x.page)).size,15);assert.ok(inline>0);assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
 t.diagnostic(JSON.stringify({contexts:rows.length,targets,texts,inline,minContrast,synthetic:true,browser:'Chromium '+f.page.context().browser().version()}));
 if(process.env.BQ_S1_RESULTS){await mkdir(process.env.BQ_S1_RESULTS,{recursive:true});await writeFile(process.env.BQ_S1_RESULTS+'/computed.json',JSON.stringify({rows,targets,texts,inline,minContrast},null,2));}
});

test('STEP1 visited text and form labels exactly match the prechange real app; baseline paint fails the canonical requirement',async t=>{
 const source=execFileSync('git',['show','72b2eb46b467f696767042b2b73acb035662e153:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024});
 const before=await styledFixture(t,{source}),after=await styledFixture(t),a=[],b=[];
 const collect=rows=>async(n,name,p)=>{assert.deepEqual((await decorativeOrdinals(p)).filter(x=>!x.valid),[]);rows.push({n,name,text:await p.evaluate(()=>{const a=[],steps=new Set(),w=document.createTreeWalker(document.querySelector('#app'),NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,e=n.parentElement;if(!n.textContent.trim()||!e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})||e.closest('script,style,option,.sr,.sr-only,.pslabels,.pstab > thead,[data-bq-ordinal]'))continue;const bulk=e.closest('button[data-quest-bulk]');if(bulk?.parentElement.matches('.bq-switch-group'))continue;const r=document.createRange();r.selectNodeContents(n);if([...r.getClientRects()].some(r=>r.width&&r.height)){const step=e.closest('ol.steps.bq-step-list.bq-step-cards > li.bq-step-card');if(step){if(!steps.has(step)){const copy=step.cloneNode(true);copy.querySelectorAll('[data-bq-ordinal]').forEach(e=>e.remove());a.push(copy.textContent.trim());steps.add(step);}}else{a.push(n.textContent.trim());if(e.matches('summary')&&e.parentElement.parentElement?.matches('.bq-switch-group')){const bulk=e.parentElement.parentElement.querySelector(':scope > button[data-quest-bulk]');if(bulk)a.push(bulk.textContent.trim());}}}}return a;}),captions:await p.locator('.pstab .pslabels > span,.pstab > thead th').allTextContents(),fields:await p.locator('#app input,#app select,#app textarea').evaluateAll(xs=>xs.filter(e=>e.checkVisibility()).map(e=>({id:e.id,name:e.name,type:e.type,placeholder:e.getAttribute('placeholder'),labels:[...e.labels||[]].map(l=>l.textContent)})))});};
 await surfaces(before,collect(a));await surfaces(after,collect(b));assert.deepEqual(b,a,'presentation changes retain actual visited product text/form labels and existing steps');
 await before.page.emulateMedia({colorScheme:'light'});assert.notEqual(await before.page.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(238, 242, 251)','prechange real product fails the canonical Peter paint check');
});


test('STEP1 actual completed worksheet: canonical success/warning paint, both modes, retained six results and color countercheck',async t=>{
 const f=await completedWorksheet(t),p=f.page;assert.equal(await p.locator('.sheetrow').count(),6);assert.ok(await p.locator('.sres.ok').count());assert.equal(await p.locator('.sres.help').count(),1);
 const content=await p.locator('.psheet').innerText();
 const compact=()=>p.locator('.sheetrow').evaluateAll(xs=>xs.map(e=>{const q=e.querySelector('.q'),status=e.querySelector('.sres'),r=document.createRange();r.selectNodeContents(q);const gap=status.getBoundingClientRect().top-r.getBoundingClientRect().bottom;return{gap,valid:gap>=0&&gap<=12};}));

 const paint=()=>p.locator('.sres.ok,.sres.help').evaluateAll(xs=>xs.map(e=>{const s=getComputedStyle(e),probe=document.createElement('span');probe.style.color=e.classList.contains('ok')?'var(--bq-success)':'var(--bq-warning)';document.body.append(probe);const expected=getComputedStyle(probe).color;probe.remove();return{color:s.color,expected,valid:s.color===expected};}));
 for(const width of[390,1280])for(const mode of['light','dark']){await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);assert.deepEqual((await paint()).filter(x=>!x.valid),[]);assert.deepEqual((await compact()).filter(x=>!x.valid),[],'completed question text and status stay adjacent');const pills=await p.locator('.sheetrow .sres').evaluateAll(xs=>xs.map(e=>{const s=getComputedStyle(e);return[s.paddingTop,s.paddingBottom,s.fontSize,s.lineHeight,e.getBoundingClientRect().height];}));assert.equal(new Set(pills.map(x=>JSON.stringify(x))).size,1,'success and help use one canonical status-size family');clean(await inspectPresentation(p));assert.equal(await p.locator('.psheet').innerText(),content);}
 const spacingFault=await p.addStyleTag({content:'.sheetrow .q{min-height:180px!important}'});assert.ok((await compact()).some(x=>!x.valid),'countercheck catches invented empty space between question text and result');await spacingFault.evaluate(e=>e.remove());
 const fault=await p.addStyleTag({content:'.sheetrow .sres.help{color:#8A4B00!important}'});assert.ok((await paint()).some(x=>!x.valid));assert.ok((await inspectPresentation(p)).text.some(x=>x.id.includes('sres')&&!x.valid));await fault.evaluate(e=>e.remove());clean(await inspectPresentation(p));assert.deepEqual(f.errors,[]);
});


test('STEP1 switch labels retain real words, one line, independent disclosure hit areas, keyboard and persisted state at390',async t=>{
 const f=await styledFixture(t),p=f.page;await p.setViewportSize({width:390,height:900});
 const open=async()=>{await p.locator('#pPractice').click();await p.locator('#pAllUnlocks > summary').click();await p.locator('#pAllUnlocks .ppractice-subject').first().locator(':scope > summary').click();await p.locator('#pAllUnlocks .ppractice-group').first().locator(':scope > summary').click();};
 for(const lang of['de','en']){await p.locator('.phdr [data-plang="'+lang+'"]').click();await open();const bulk=p.locator('[data-quest-bulk="maths"]');assert.equal(await bulk.getAttribute('aria-checked'),'mixed');
  for(const mode of['light','dark']){await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);assert.deepEqual((await switchLabels(p,lang)).filter(x=>!x.valid),[],lang+' '+mode);}
  for(const [key,state]of[['Space','true'],['Enter','false']]){const wasOpen=await p.locator('#pAllUnlocks .ppractice-subject').first().evaluate(e=>e.open);await bulk.focus();await bulk.press(key);assert.equal(await bulk.getAttribute('aria-checked'),state);assert.equal(await p.locator('#pAllUnlocks .ppractice-subject').first().evaluate(e=>e.open),wasOpen,'switch activation does not activate the disclosure');assert.deepEqual((await switchLabels(p,lang)).filter(x=>!x.valid),[]);}
  const saved=await p.evaluate(()=>window.__step2.isLocked('round'));assert.equal(saved,true);await p.reload();await p.waitForSelector('#pAllUnlocks');if(!await p.locator('#pAllUnlocks').evaluate(e=>e.open))await p.locator('#pAllUnlocks > summary').click();assert.equal(await p.locator('[data-quest-bulk="maths"]').getAttribute('aria-checked'),'false');await p.locator('[data-quest-bulk="maths"]').focus();await p.keyboard.press('Space');
  // Restore a genuinely mixed state through an actual child-quest switch.
  const subject=p.locator('#pAllUnlocks .ppractice-subject').first();if(!await subject.evaluate(e=>e.open))await subject.locator(':scope > summary').click();const group=p.locator('#pAllUnlocks .ppractice-group').first();if(!await group.evaluate(e=>e.open))await group.locator(':scope > summary').click();const one=p.locator('[data-quest-available="round"]');await one.click();assert.equal(await bulk.getAttribute('aria-checked'),'mixed');
  const before=await one.getAttribute('aria-checked');await one.evaluate(e=>e.disabled=true);await one.evaluate(e=>e.click());assert.equal(await one.getAttribute('aria-checked'),before,'native disabled state cannot activate');assert.deepEqual((await switchLabels(p,lang)).filter(x=>!x.valid),[]);await one.evaluate(e=>e.disabled=false);
  const missing=await bulk.locator('.bq-switch__label').getAttribute('class');await bulk.locator('.bq-switch__label').evaluate(e=>e.className='');assert.ok((await switchLabels(p,lang)).some(x=>!x.valid));await bulk.locator('span').evaluate((e,c)=>e.className=c,missing);
  const fault=await p.addStyleTag({content:'.bq-switch__label{width:3px!important;min-width:0!important;max-width:3px!important;overflow-wrap:anywhere!important}'});assert.ok((await switchLabels(p,lang)).some(x=>x.lines>1&&!x.valid),'countercheck catches vertical letters');await fault.evaluate(e=>e.remove());
  await p.locator('#pSettings').click();await p.evaluate(()=>location.hash='#eltern/einstellungen/extras');await p.waitForSelector('[data-extra]');const extra=p.locator('[data-extra="word"]');const initial=await extra.getAttribute('aria-checked');await extra.focus();await extra.press('Space');assert.notEqual(await extra.getAttribute('aria-checked'),initial);assert.deepEqual((await switchLabels(p,lang)).filter(x=>!x.valid),[]);await extra.press('Enter');assert.equal(await extra.getAttribute('aria-checked'),initial);
 }
 assert.deepEqual(f.errors,[]);
});


test('STEP1 real quest help preserves surface backdrop and distinct soft tiles with original text, targets and disclosure state',async t=>{
 const f=await styledFixture(t),p=f.page;await p.locator('.psubject').first().click();await expand(p,'.pquest >> nth=0');const help=p.locator('.phelpq').first();await help.locator(':scope > summary').click({position:{x:12,y:12}});const original=await help.textContent();const rows=[];
 const oldSource=execFileSync('git',['show','8b26c9ea4cc98b80ceee9f0cc24b2dbed129b78d:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024}),before=await styledFixture(t,{source:oldSource});await before.page.locator('.psubject').first().click();await expand(before.page,'.pquest >> nth=0');const oldHelp=before.page.locator('.phelpq').first();await oldHelp.locator(':scope > summary').click({position:{x:12,y:12}});assert.equal(original,await oldHelp.textContent(),'the actual source-specific help words equal8b26 exactly');assert.ok((await helpRecipePaint(before.page)).some(x=>!x.valid),'the exact old source fails the canonical surface/soft separation');assert.equal((await helpRecipeSlots(before.page)).valid,false,'the actual old source also fails canonical help slot spacing');
 for(const width of[390,1280])for(const mode of['light','dark']){await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);await p.evaluate(()=>document.fonts.ready);const paint=await helpRecipePaint(p);assert.ok(paint.length>0);assert.deepEqual(paint.filter(x=>!x.valid),[]);const slots=await helpRecipeSlots(p);assert.deepEqual(slots.differences,[]);assert.ok(slots.valid);assert.ok(slots.rows.every(r=>r.actualVerticalTileGap===r.canonicalVerticalTileGap));rows.push({width,mode,paint,slots});clean(await inspectPresentation(p));assert.equal(await help.textContent(),original);assert.equal(await help.evaluate(e=>e.open),true);}
 const fault=await p.addStyleTag({content:'.phelpq{background:var(--bq-soft)!important}'});assert.ok((await helpRecipePaint(p)).some(x=>!x.valid),'countercheck catches the wrong actual composed backdrop');await fault.evaluate(e=>e.remove());assert.deepEqual((await helpRecipePaint(p)).filter(x=>!x.valid),[]);for(const content of['.phpart{margin:8px 0!important}', '.phpart > strong{font-family:serif!important}']){const fault=await p.addStyleTag({content});assert.equal((await helpRecipeSlots(p)).valid,false,'actual old spacing or wrong label font must fail');await fault.evaluate(e=>e.remove());assert.equal((await helpRecipeSlots(p)).valid,true);}
 await help.locator(':scope > summary').focus();await p.keyboard.press('Enter');assert.equal(await help.evaluate(e=>e.open),false);const compact=await help.evaluate(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.height<=e.querySelector('summary').getBoundingClientRect().height+parseFloat(s.borderTopWidth)+parseFloat(s.borderBottomWidth)+1;});assert.equal(compact,true);await p.keyboard.press('Space');assert.equal(await help.evaluate(e=>e.open),true);assert.equal(await help.textContent(),original);assert.deepEqual(f.errors,[]);
 if(process.env.BQ_S1_RESULTS){await mkdir(process.env.BQ_S1_RESULTS,{recursive:true});await writeFile(process.env.BQ_S1_RESULTS+'/help-paint.json',JSON.stringify({rows},null,2));}
});
