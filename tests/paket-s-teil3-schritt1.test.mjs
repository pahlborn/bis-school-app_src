import {selectRoundingFocus} from './glance-focus.mjs';
import {historicalModuleRoot} from './ui-korrektur-erhalt-hilfen.mjs';
import{approvedStep2Projection}from'./paket-s-teil3-schritt2-hilfen.mjs';
import {elternMenueAktion} from './app-hilfen.mjs';
import {test} from 'node:test';import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';import {execFileSync} from 'node:child_process';
import {styledFixture,surfaces,inspectPresentation,failures,root,completedWorksheet,decorativeOrdinals,presentationRoles,switchLabels,helpRecipePaint,helpRecipeSlots,expand} from './paket-s-teil3-schritt1-hilfen.mjs';
const clean=m=>assert.deepEqual(failures(m),{targets:[],inline:[],text:[],closed:[],overflow:false,canvas:false});

test('STEP1 real assembled app: canonical bytes/fonts, live system paint, retained data and meaningful fault counterchecks',async t=>{
 const f=await styledFixture(t),p=f.page;
 const css=await readFile(root+'styleguide/bausteine.css','utf8');assert.equal(await p.locator('style[data-bq-styleguide]').textContent(),'\n'+css);
 assert.equal(await p.locator('link[data-bq-styleguide]').count(),0,'standalone output contains its complete canonical stylesheet');
 const fonts=await p.evaluate(async()=>{await document.fonts.ready;return [...document.fonts].map(x=>[x.family,x.status]);});assert.deepEqual(fonts,[['Fredoka','loaded'],['Nunito','loaded']]);
 for(const [page,palette]of[[p,['rgb(250, 241, 217)','rgb(15, 22, 38)']],[f.K.page,['rgb(250, 241, 217)','rgb(15, 22, 38)']]]){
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
 const subjectLabel=()=>p.locator('.psubject .pname').first().evaluate(e=>{const title=e.querySelector('strong'),count=e.querySelector('small,.bq-muted'),r=title.getBoundingClientRect(),c=count.getBoundingClientRect();return{sameFont:getComputedStyle(title).fontFamily===getComputedStyle(e.closest('.bq-subject-row')).fontFamily,separate:c.top>=r.bottom-.5};});
 assert.deepEqual(await subjectLabel(),{sameFont:true,separate:true},'canonical subject labels inherit body font and keep counts on the following line');
 const fontFault=await p.addStyleTag({content:'.pname{font-family:Fredoka!important}'});assert.equal((await subjectLabel()).sameFont,false);await fontFault.evaluate(e=>e.remove());
 const labelFault=await p.addStyleTag({content:'.pname strong{display:inline!important}'});assert.equal((await subjectLabel()).separate,false);await labelFault.evaluate(e=>e.remove());
 // Actual product control geometry is measured, not inferred from CSS declarations.
 await p.locator('#pMenu').click();const sizeFault=await p.addStyleTag({content:'#pSettings{width:20px!important;min-width:0!important;max-width:20px!important;height:20px!important;min-height:0!important;padding:0!important;overflow:hidden!important}'});
 assert.ok((await inspectPresentation(p)).targets.some(x=>x.id==='#pSettings'&&!x.valid));await sizeFault.evaluate(e=>e.remove());await p.keyboard.press('Escape');
 const inkFault=await p.addStyleTag({content:'#pGlance h2{color:#c0c0c0!important;background:white!important}'});
 assert.ok((await inspectPresentation(p)).text.some(x=>!x.valid&&x.sample.includes('Synthetic')));await inkFault.evaluate(e=>e.remove());
 await selectRoundingFocus(p);
 const inline=p.locator('a.bq-inline-link').first();assert.ok(await inline.count(),'real overview prose includes the inline exception');
 const inlineFault=await p.addStyleTag({content:'.bq .bq-inline-link{display:inline-block!important;min-height:44px!important;padding-top:10px!important}'});
 assert.ok((await inspectPresentation(p)).inline.some(x=>!x.valid));await inlineFault.evaluate(e=>e.remove());
 const dialogFault=await p.addStyleTag({content:'body.bq dialog:not([open]){display:grid!important}'});
 assert.ok((await inspectPresentation(p)).closed.some(x=>!x.valid),'countercheck catches canonical grid exposing a closed native dialog');await dialogFault.evaluate(e=>e.remove());
 const canvasFault=await p.addStyleTag({content:'body.bq{height:900px!important;min-height:0!important}'});assert.equal((await inspectPresentation(p)).canvasCovered,false,'countercheck catches canonical body paint ending before the scrolled document');await canvasFault.evaluate(e=>e.remove());
 clean(await inspectPresentation(p));assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});

test('STEP1 all matching real surfaces: 390/1280, both modes, composite text contrast, targets, prose and collapsed cards',async t=>{
 const f=await styledFixture(t),rows=[];let targets=0,texts=0,inline=0,minContrast=Infinity,familyBackCounter=false;
 await surfaces(f,async(n,name,p)=>{for(const width of[390,1280])for(const mode of['light','dark']){
  await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);await p.evaluate(()=>document.fonts.ready);
  const m=await inspectPresentation(p),bad=failures(m),roles=await presentationRoles(n,name,p);rows.push({page:n,state:name,width,mode,bad,roles});assert.deepEqual(roles.filter(x=>!x.valid),[],name+' canonical roles');assert.deepEqual((await decorativeOrdinals(p)).filter(x=>!x.valid),[],name+' exact decorative ordinals');
  if(width===390&&mode==='light'&&!familyBackCounter&&name==='family-name'){
   const back=p.locator('.e8 > .bq-flow-nav > #kBack');
   assert.equal(await back.count(),1);
   await back.evaluate(e=>e.classList.add('bq-button--small'));
   assert.ok((await presentationRoles(n,name,p)).some(x=>x.role==='normal-intrinsic-back'&&!x.valid),'E3 rejects the former small Back on the family page');
   await back.evaluate(e=>e.classList.remove('bq-button--small'));familyBackCounter=true;
  }
  if(width===390&&mode==='light'&&name==='subject'){const fault=await p.addStyleTag({content:'#aboutBody h1{font-size:20px!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>!x.valid),'countercheck catches a page title retaining the h2 size');await fault.evaluate(e=>e.remove());
   const weightFault=await p.addStyleTag({content:'#pBack{font-weight:800!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>x.role==='canonical-secondary-typography'&&!x.valid),'countercheck catches the base800 weight overriding canonical secondary700');await weightFault.evaluate(e=>e.remove());
   const compactFault=await p.addStyleTag({content:'details.pquest:not([open]){padding-bottom:40px!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>x.role==='compact-closed-disclosure'&&!x.valid),'countercheck catches empty space retained in a closed disclosure');await compactFault.evaluate(e=>e.remove());
  }
  if(width===390&&mode==='light'&&name==='practice'){const fault=await p.addStyleTag({content:'[data-evaluation-new]{width:100%!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>x.role==='intrinsic-primary-action'&&!x.valid),'countercheck catches a stretched primary action');await fault.evaluate(e=>e.remove());}
  if(width===390&&mode==='light'&&name==='help-expanded'){const ordinal=p.locator('[data-bq-ordinal]').first(),old=await ordinal.textContent();await ordinal.evaluate(e=>e.textContent='99');assert.ok((await decorativeOrdinals(p)).some(x=>!x.valid),'countercheck rejects arbitrary numeric content in an ordinal slot');await ordinal.evaluate((e,v)=>e.textContent=v,old);}
  if(width===390&&mode==='light'&&name==='child-coming-up'){const fault=await p.addStyleTag({content:'.bq-child-quest--time .bq-child-quest__symbol{background:var(--bq-quest-data)!important}'});assert.ok((await presentationRoles(n,name,p)).some(x=>!x.valid),'countercheck catches the wrong quest tint in actual symbol paint');await fault.evaluate(e=>e.remove());}

  assert.deepEqual(bad,{targets:[],inline:[],text:[],closed:[],overflow:false,canvas:false},name+' '+width+' '+mode);
  targets+=m.targets.length;texts+=m.text.length;inline+=m.inline.length;minContrast=Math.min(minContrast,...m.text.map(x=>x.ratio));
  const compact=await p.locator('details.bq-card-disclosure:not([open])').evaluateAll(xs=>xs.map(e=>({paddingTop:parseFloat(getComputedStyle(e).paddingTop),paddingBottom:parseFloat(getComputedStyle(e).paddingBottom),card:e.getBoundingClientRect().height,summary:e.querySelector('summary').getBoundingClientRect().height,border:parseFloat(getComputedStyle(e).borderTopWidth)+parseFloat(getComputedStyle(e).borderBottomWidth)})));
  assert.ok(compact.every(x=>x.paddingTop===(width<=460?14:18)&&x.paddingBottom===(width<=460?14:18)&&x.card<=x.summary+x.border+2*(width<=460?14:18)+1),'closed cards have only canonical padding and no surplus whitespace '+JSON.stringify({name,width,mode,compact}));
 }});
 assert.equal(familyBackCounter,true,'real Family Back role counterexample executed'); assert.equal(new Set(rows.map(x=>x.page)).size,15);assert.ok(inline>0);assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
 t.diagnostic(JSON.stringify({contexts:rows.length,targets,texts,inline,minContrast,synthetic:true,browser:'Chromium '+f.page.context().browser().version()}));
 if(process.env.BQ_S1_RESULTS){await mkdir(process.env.BQ_S1_RESULTS,{recursive:true});await writeFile(process.env.BQ_S1_RESULTS+'/computed.json',JSON.stringify({rows,targets,texts,inline,minContrast},null,2));}
});

test('HISTORICAL 0.164 to merged 0.165: retained words/numbers/fields outside fully checked STEP2 components; original paint counterproof remains',async t=>{
 const source=execFileSync('git',['show','a4e59f21b408839805c91a66ad90c0059ce2180e:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024});
 const mergedStep2=execFileSync('git',['show','0aa8c05:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024});
 const beforeModules=await historicalModuleRoot(t,'a4e59f21b408839805c91a66ad90c0059ce2180e',root),afterModules=await historicalModuleRoot(t,'0aa8c05',root);
 const before=await styledFixture(t,{source,moduleRoot:beforeModules}),after=await styledFixture(t,{source:mergedStep2,moduleRoot:afterModules}),a=[],b=[];
 const collect=(rows,legacy)=>async(n,name,p)=>{if(name==='help'){const first=p.locator('#pFirstSteps');assert.equal(await first.evaluate(e=>e.open),!legacy,'only the explicitly approved first-opening default changed');if(legacy)await first.locator(':scope > summary').click();}const projection=await approvedStep2Projection(p,{legacy,name,lieferung6:false});assert.deepEqual((await decorativeOrdinals(p)).filter(x=>!x.valid),[]);rows.push({n,name,componentIssues:projection.issues,text:await p.evaluate(projection=>{const a=[],steps=new Set(),w=document.createTreeWalker(document.querySelector('#app'),NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,e=n.parentElement;if(!n.textContent.trim()||!e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})||e.closest('script,style,option,.sr,.sr-only,.pslabels,.pstab > thead,[data-bq-ordinal]')||(projection.ignore.length&&e.closest(projection.ignore.join(','))))continue;const bulk=e.closest('button[data-quest-bulk]');if(bulk?.parentElement.matches('.bq-switch-group'))continue;const r=document.createRange();r.selectNodeContents(n);if([...r.getClientRects()].some(r=>r.width&&r.height)){const step=e.closest('ol.steps.bq-step-list.bq-step-cards > li.bq-step-card');if(step){if(!steps.has(step)){const copy=step.cloneNode(true);copy.querySelectorAll('[data-bq-ordinal]').forEach(e=>e.remove());a.push(copy.textContent.trim());steps.add(step);}}else{const raw=n.textContent.trim();a.push(raw===projection.profileText.old?projection.profileText.new:raw);if(e.matches('summary')&&e.parentElement.parentElement?.matches('.bq-switch-group')){const bulk=e.parentElement.parentElement.querySelector(':scope > button[data-quest-bulk]');if(bulk)a.push(bulk.textContent.trim());}}}}return a;},projection),headerExtras:projection.headerExtras,captions:await p.locator('.pstab .pslabels > span,.pstab > thead th').allTextContents(),fields:await p.locator('#app input,#app select,#app textarea').evaluateAll((xs,ignore)=>xs.filter(e=>e.checkVisibility()&&(!ignore.length||!e.closest(ignore.join(',')))).map(e=>({id:e.id,name:e.name,type:e.type,placeholder:e.getAttribute('placeholder'),labels:[...e.labels||[]].map(l=>l.textContent)})),projection.ignore)});};
 const comparisonTime=new Date();
 for(const device of [before,after,before.K,after.K])await device.page.clock.setFixedTime(comparisonTime);
 t.diagnostic('D-US05 QA-T01 UTC '+comparisonTime.toISOString());
 await surfaces(before,collect(a,true));await surfaces(after,collect(b,false));if(process.env.BQ_S2_RESULTS){await mkdir(process.env.BQ_S2_RESULTS,{recursive:true});await writeFile(process.env.BQ_S2_RESULTS+'/content-pairs.json',JSON.stringify({a,b},null,2));}assert.deepEqual([...a,...b].flatMap(r=>r.componentIssues.map(x=>({state:r.name,...x}))),[],'every replaced component is checked completely');assert.deepEqual(b,a,'outside the exact approved S2 changes all visited product words, numbers, fields and existing steps remain unchanged');
 const prechangeSource=execFileSync('git',['show','72b2eb46b467f696767042b2b73acb035662e153:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024}),original=await styledFixture(t,{source:prechangeSource});await original.page.emulateMedia({colorScheme:'light'});assert.notEqual(await original.page.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(238, 242, 251)','prechange real product fails the canonical Peter paint check');
});


test('STEP1 actual completed worksheet: Guide4.3 parent rows/badges, all six results, unchanged child markup/data and negative paint/spacing controls',async t=>{
 const f=await completedWorksheet(t),p=f.page,rows=p.locator('[data-parent-sheet-result-row]');assert.equal(await rows.count(),6);assert.ok(await p.locator('.sres.ok').count());assert.equal(await p.locator('.sres.help').count(),1);
 const content=await p.locator('.psheet').innerText(),saved=await p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.entries(localStorage).filter(([k])=>/__sheets$|__attempts$/.test(k))))),childMarkup=await p.locator('#sheetDlg').evaluate(e=>e.outerHTML);
 const recipe=()=>rows.evaluateAll(xs=>xs.map(e=>{const q=e.querySelector('[data-parent-sheet-question]'),status=e.querySelector('[data-parent-sheet-result]'),kind=status.classList.contains('ok')?'success':status.classList.contains('help')?'info':status.classList.contains('no')?'warning':'info',probe=document.createElement('div');probe.className='bq-table-row';probe.style.width=e.getBoundingClientRect().width+'px';const a=document.createElement('span'),b=document.createElement('span');a.textContent=q.textContent;b.textContent=status.textContent;b.className='bq-badge bq-badge--'+kind;probe.append(a,b);const holder=e.parentElement.cloneNode(false);holder.removeAttribute('data-sheetid');holder.open=true;holder.append(probe);if(!e.matches(':last-child'))holder.append(document.createElement('span'));e.parentElement.after(holder);const props=['fontSize','color','backgroundColor','paddingTop','paddingBottom','borderTopWidth','borderBottomWidth','gap','lineHeight'];const values=n=>{const s=getComputedStyle(n);return Object.fromEntries(props.map(k=>[k,s[k]]));},r=e.getBoundingClientRect(),pr=probe.getBoundingClientRect(),qr=q.getBoundingClientRect(),sr=status.getBoundingClientRect(),ar=a.getBoundingClientRect(),br=b.getBoundingClientRect(),out={valid:e.classList.contains('bq-table-row')&&JSON.stringify(values(e))===JSON.stringify(values(probe))&&JSON.stringify(values(q))===JSON.stringify(values(a))&&JSON.stringify(values(status))===JSON.stringify(values(b))&&Math.abs(qr.y-r.y-(ar.y-pr.y))<1&&Math.abs(sr.y-r.y-(br.y-pr.y))<1&&Math.abs(sr.x-r.x-(br.x-pr.x))<1};holder.remove();return out;}));
 for(const width of[390,530,820])for(const mode of['light','dark']){await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);assert.ok((await recipe()).every(x=>x.valid),'actual post-adapter rows and statuses match the unchanged shared Guide recipes');clean(await inspectPresentation(p));assert.equal(await p.locator('.psheet').innerText(),content);}
 const spacing=await p.addStyleTag({content:'[data-parent-sheet-question]{min-height:180px!important}'});assert.ok((await recipe()).some(x=>!x.valid),'countercheck rejects extra question/result spacing');await spacing.evaluate(e=>e.remove());const color=await p.addStyleTag({content:'[data-parent-sheet-result].help{color:#8A4B00!important}'});assert.ok((await recipe()).some(x=>!x.valid),'countercheck rejects the obsolete warm helper badge');await color.evaluate(e=>e.remove());assert.ok((await recipe()).every(x=>x.valid));assert.equal(await p.locator('#sheetDlg').evaluate(e=>e.outerHTML),childMarkup,'shared child sheet dialog markup unchanged');assert.equal(await p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.entries(localStorage).filter(([k])=>/__sheets$|__attempts$/.test(k))))),saved,'parent presentation never rewrites sheets or answers');assert.deepEqual(f.errors,[]);
});

test('STEP1 switch labels retain real words, one line, independent disclosure hit areas, keyboard and persisted state at390',async t=>{
 const f=await styledFixture(t),p=f.page;await p.setViewportSize({width:390,height:900});
 const open=async()=>{await elternMenueAktion(p,'#pPractice');for(const d of[p.locator('#pAllUnlocks'),p.locator('#pAllUnlocks .ppractice-subject').first(),p.locator('#pAllUnlocks .ppractice-group').first()])if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click();assert.equal(await p.locator('#pAllUnlocks').evaluate(e=>e.open),true,'Guide4 default-open unlock control is prepared without closing its children');};
 for(const lang of['de','en']){await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await open();const bulk=p.locator('[data-quest-bulk="maths"]');assert.equal(await bulk.getAttribute('aria-checked'),'mixed');
  for(const mode of['light','dark']){await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);assert.deepEqual((await switchLabels(p,lang)).filter(x=>!x.valid),[],lang+' '+mode);}
  for(const [key,state]of[['Space','true'],['Enter','false']]){const wasOpen=await p.locator('#pAllUnlocks .ppractice-subject').first().evaluate(e=>e.open);await bulk.focus();await bulk.press(key);assert.equal(await bulk.getAttribute('aria-checked'),state);assert.equal(await p.locator('#pAllUnlocks .ppractice-subject').first().evaluate(e=>e.open),wasOpen,'switch activation does not activate the disclosure');assert.deepEqual((await switchLabels(p,lang)).filter(x=>!x.valid),[]);}
  const saved=await p.evaluate(()=>window.__step2.isLocked('round'));assert.equal(saved,true);await p.reload();await p.waitForSelector('#pAllUnlocks');if(!await p.locator('#pAllUnlocks').evaluate(e=>e.open))await p.locator('#pAllUnlocks > summary').click();assert.equal(await p.locator('[data-quest-bulk="maths"]').getAttribute('aria-checked'),'false');await p.locator('[data-quest-bulk="maths"]').focus();await p.keyboard.press('Space');
  // Restore a genuinely mixed state through an actual child-quest switch.
  const subject=p.locator('#pAllUnlocks .ppractice-subject').first();if(!await subject.evaluate(e=>e.open))await subject.locator(':scope > summary').click();const group=p.locator('#pAllUnlocks .ppractice-group').first();if(!await group.evaluate(e=>e.open))await group.locator(':scope > summary').click();const one=p.locator('[data-quest-available="round"]');await one.click();assert.equal(await bulk.getAttribute('aria-checked'),'mixed');
  const before=await one.getAttribute('aria-checked');await one.evaluate(e=>e.disabled=true);await one.evaluate(e=>e.click());assert.equal(await one.getAttribute('aria-checked'),before,'native disabled state cannot activate');assert.deepEqual((await switchLabels(p,lang)).filter(x=>!x.valid),[]);await one.evaluate(e=>e.disabled=false);
  const missing=await bulk.locator('.bq-switch__label').getAttribute('class');await bulk.locator('.bq-switch__label').evaluate(e=>e.className='');assert.ok((await switchLabels(p,lang)).some(x=>!x.valid));await bulk.locator('span').evaluate((e,c)=>e.className=c,missing);
  const fault=await p.addStyleTag({content:'.bq-switch__label{width:3px!important;min-width:0!important;max-width:3px!important;overflow-wrap:anywhere!important}'});assert.ok((await switchLabels(p,lang)).some(x=>x.lines>1&&!x.valid),'countercheck catches vertical letters');await fault.evaluate(e=>e.remove());
  await elternMenueAktion(p,'#pSettings');await p.evaluate(()=>location.hash='#eltern/einstellungen/extras');await p.waitForSelector('[data-extra]');const extra=p.locator('[data-extra="word"]');const initial=await extra.getAttribute('aria-checked');await extra.focus();await extra.press('Space');assert.notEqual(await extra.getAttribute('aria-checked'),initial);assert.deepEqual((await switchLabels(p,lang)).filter(x=>!x.valid),[]);await extra.press('Enter');assert.equal(await extra.getAttribute('aria-checked'),initial);
 }
 assert.deepEqual(f.errors,[]);
});


test('STEP1 real quest help preserves surface backdrop and distinct soft tiles with original text, targets and disclosure state',async t=>{
 const f=await styledFixture(t),p=f.page;await p.locator('[data-psubj="science"]').click();await expand(p,'.pquest >> nth=0');const help=p.locator('.phelpq').first();if(!await help.evaluate(d=>d.open))await help.locator(':scope > summary').click({position:{x:12,y:12}});const original=await help.textContent();const rows=[];
 const oldSource=execFileSync('git',['show','8b26c9ea4cc98b80ceee9f0cc24b2dbed129b78d:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12*1024*1024}),before=await styledFixture(t,{source:oldSource});await before.page.locator('[data-psubj="science"]').click();await expand(before.page,'.pquest >> nth=0');const oldHelp=before.page.locator('.phelpq').first();await oldHelp.locator(':scope > summary').click({position:{x:12,y:12}});
 // #446 changes only the two shared Forces ideas in this help text.
 const {runInNewContext}=await import('node:vm');
 const ideas=source=>Array.from(runInNewContext('('+source.match(/const HELP_Q=(\{[\s\S]*?\n\});/)[1]+')').forces.de[2]);
 const currentIdeas=ideas(await readFile(root+'index.html','utf8')),priorIdeas=ideas(oldSource);
 assert.deepEqual(await help.locator('.phpart.home li').allTextContents(),currentIdeas);
 assert.deepEqual(await oldHelp.locator('.phpart.home li').allTextContents(),priorIdeas);
 assert.equal(currentIdeas.length,2);assert.equal(priorIdeas.length,2);
 // #474 R06 keeps source attribution in HELP_Q and adds the visible development status.
 assert.equal(await help.locator('[data-ueh-status]').textContent(),'In Entwicklung');
 assert.equal(await help.locator('.pfoot').count(),0);
 const src=runInNewContext('('+(await readFile(root+'index.html','utf8')).match(/const HELP_Q=(\{[\s\S]*?\n\});/)[1]+')').forces.de[4];
 const previous=original.replace(' In Entwicklung','').replace(currentIdeas.join(''),()=>priorIdeas.join(''))+'Grundlage: '+src;
 assert.equal(previous,await oldHelp.textContent(),'every other Science word still matches 8b26');
 assert.ok((await helpRecipePaint(before.page)).some(x=>!x.valid),'the exact old source fails the canonical surface/soft separation');assert.equal((await helpRecipeSlots(before.page)).valid,false,'the actual old source also fails canonical help slot spacing');
 for(const width of[390,1280])for(const mode of['light','dark']){await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:mode});await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);await p.evaluate(()=>document.fonts.ready);const paint=await helpRecipePaint(p);assert.ok(paint.length>0);assert.deepEqual(paint.filter(x=>!x.valid),[]);const slots=await helpRecipeSlots(p);assert.deepEqual(slots.differences,[]);assert.ok(slots.valid);assert.ok(slots.rows.every(r=>r.actualVerticalTileGap===r.canonicalVerticalTileGap));rows.push({width,mode,paint,slots});clean(await inspectPresentation(p));assert.equal(await help.textContent(),original);assert.equal(await help.evaluate(e=>e.open),true);}
 const fault=await p.addStyleTag({content:'.phelpq{background:var(--bq-soft)!important}'});assert.ok((await helpRecipePaint(p)).some(x=>!x.valid),'countercheck catches the wrong actual composed backdrop');await fault.evaluate(e=>e.remove());assert.deepEqual((await helpRecipePaint(p)).filter(x=>!x.valid),[]);for(const content of['.phpart{margin:8px 0!important}', '.phpart > strong{font-family:serif!important}']){const fault=await p.addStyleTag({content});assert.equal((await helpRecipeSlots(p)).valid,false,'actual old spacing or wrong label font must fail');await fault.evaluate(e=>e.remove());assert.equal((await helpRecipeSlots(p)).valid,true);}
 await help.locator(':scope > summary').focus();await p.keyboard.press('Enter');assert.equal(await help.evaluate(e=>e.open),false);const compact=await help.evaluate(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.height<=e.querySelector('summary').getBoundingClientRect().height+parseFloat(s.borderTopWidth)+parseFloat(s.borderBottomWidth)+1;});assert.equal(compact,true);await p.keyboard.press('Space');assert.equal(await help.evaluate(e=>e.open),true);assert.equal(await help.textContent(),original);assert.deepEqual(f.errors,[]);
 if(process.env.BQ_S1_RESULTS){await mkdir(process.env.BQ_S1_RESULTS,{recursive:true});await writeFile(process.env.BQ_S1_RESULTS+'/help-paint.json',JSON.stringify({rows},null,2));}
});
