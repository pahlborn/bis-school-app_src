import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {styledFixture,expand,root} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite} from './app-hilfen.mjs';
import {SCHOOL_STANDARD_CATALOG} from '../src/module/standardkatalog.mjs';

const css=await readFile(root+'styleguide/bausteine.css','utf8');
const raw=await readFile(root+'index.html','utf8');
const source=raw.replace(/\}\)\(\);\s*<\/script>/,'window.__v4Present=bqPresent;})();</script>');
const properties=['fontSize','fontWeight','backgroundColor','borderRadius','boxShadow','paddingTop','paddingBottom','minHeight'];
const paint=(locator,props=properties)=>locator.evaluate((e,props)=>Object.fromEntries(props.map(k=>[k,getComputedStyle(e)[k]])),props);
async function reference(f,theme,markup){
 const p=await f.ctx.newPage();
 await p.setContent(`<html data-preset="peter" data-shadow="subtle" data-button="shadow" data-theme="${theme}"><head><style>${css}</style></head><body class="bq">${markup}</body></html>`);
 return p;
}
const evidence=process.env.BQ_V4_EVIDENCE;
const captures=[];
async function capture(p,name){
 if(!evidence)return;
 await mkdir(evidence,{recursive:true});
 for(const width of[390,768,864,1280])for(const colorScheme of['light','dark']){
  await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme});
  await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,colorScheme);
  await p.evaluate(()=>document.fonts.ready);
  const file=`${name}-${width}-${colorScheme}.png`;
  await p.screenshot({path:evidence+'/'+file,fullPage:true});
  captures.push({file,state:name,width,colorScheme,url:p.url(),overflow:await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});
 }
}

test('V4 actual adapter preserves authored variants, independent checks and native details across rerenders',async t=>{
 const f=await styledFixture(t,{source}),p=f.page;
 await p.evaluate(()=>{const day=new Date().toISOString().slice(0,10);window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[{day,area:'math',title:'Synthetic V4 checked source',std:{'M-N1':'C','M-N3':'RS'},quests:['numbers','round']},{day,area:'deutsch',title:'Synthetic pending evaluation',pending:true}]}});});
 await p.evaluate(()=>window.__step2.kontoAbgleich());await elternSeite(p,'sheets');
 assert.equal(await p.locator('.pfmode [data-journey]').count(),0,'proved weak-goal history is not duplicated inside the compact row');
 const action=p.locator('[data-gapact=close]').first();
 for(const theme of['light','dark']){
  await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
  const canonical=await reference(f,theme,'<button class="bq-button bq-button--secondary bq-button--small">Stop extra practice</button>');
  assert.deepEqual(await paint(action),await paint(canonical.locator('button')),'compact action uses isolated canonical styles');
  await canonical.close();
 }
 await action.evaluate(e=>e.classList.remove('bq-button--secondary','bq-button--small'));
 assert.deepEqual(await paint(action,['fontSize','fontWeight']),{fontSize:'16px',fontWeight:'800'},'counterexample recreates the actual lost authored variant');
 await action.evaluate(e=>e.classList.add('bq-button--secondary','bq-button--small'));await p.evaluate(()=>{window.__v4Present(document.body);window.__v4Present(document.body);});
 assert.deepEqual(await paint(action,['fontSize','fontWeight']),{fontSize:'14px',fontWeight:'700'},'repeated adapter calls retain the source-authored variant');
 await capture(p,'p4-weak-goals-compact');
 await expand(p,'#pManualFocus');await expand(p,'#pManualFocus .ppractice-subject >> nth=0');await expand(p,'#pManualFocus .ppractice-group >> nth=0');
 const check=p.locator('#pManualFocus .bq-check').first(),checked=await check.getAttribute('aria-checked');
 const canonical=await reference(f,'dark','<button class="bq-check" role="checkbox" aria-checked="false"><span class="bq-check__box"></span>Quest</button>');
 assert.deepEqual(await paint(check),await paint(canonical.locator('button')),'enabled check has the isolated checkbox recipe');await canonical.close();
 await check.evaluate(e=>e.classList.add('bq-button'));assert.notEqual((await paint(check)).boxShadow,'none','counterexample detects cross-role button shadow');await check.evaluate(e=>e.classList.remove('bq-button'));
 await check.focus();await check.press('Space');await p.locator('[data-focus-question]').waitFor();await p.locator('[data-focus-cancel]').click();
 assert.equal(await p.locator('#pManualFocus .bq-check').first().getAttribute('aria-checked'),checked,'cancel restores the backing selection');
 assert.equal(await p.locator('#pManualFocus .bq-check').first().evaluate(e=>e===document.activeElement),true,'cancel restores the original check focus');
 await capture(p,'p14-manual-selection-open');
 await elternSeite(p,'home');assert.equal(await p.locator('#pGlance h2').evaluate(e=>getComputedStyle(e).fontSize),'22px');
 assert.equal(await p.locator('#pGlance h2').evaluate(e=>/^\d+\s*·/.test(e.textContent)),false);
 assert.equal(await p.locator('#pWhere > .psubjects > .psubject').first().evaluate(e=>e.tagName),'BUTTON','exact source subject navigation remains a button');
 assert.equal(await p.locator('#pWhere > .psubjects > .psubject > .psubject-status').count(),0);
 await capture(p,'p1-overview');
 await p.locator('[data-psubj=maths]').first().click();
 for(const standard of['M-N1','M-N3'])assert.ok(await p.locator('#pSchool [data-journey="'+standard+'"]').isVisible(),'retained actual existing subject history '+standard);
 await expand(p,'#parent-quest-numbers');
 assert.equal(await p.locator('#parent-quest-numbers > .passessment > *').count(),2);
 assert.equal(await p.locator('#parent-quest-numbers > .passessment > .bq-detail-content > .bq-row .bq-rating-outline').count(),1);
 assert.equal(await p.locator('#parent-quest-numbers .pstatus-row > *').count(),2);
 assert.equal(await p.locator('[data-ppreview=numbers]').evaluate(e=>getComputedStyle(e).fontSize),'16px');
 await capture(p,'p2-quest-source-open');
 await elternSeite(p,'school');const summary=p.locator('[data-psdet]').first();
 assert.equal(await summary.evaluate(e=>e.tagName),'SUMMARY');await summary.focus();await summary.press('Enter');
 await p.locator('[data-psdetrow]').first().waitFor();
 await p.locator('select[data-psf=area]').selectOption('maths');
 assert.equal(await p.locator('[data-psdet]').first().evaluate(e=>e.parentElement.open),true,'native state survives filter rerender');
 assert.equal(await p.locator('[data-psdet]').first().getAttribute('aria-expanded'),'true');
 assert.ok(await p.locator('.pspend').evaluate(e=>e.classList.contains('bq-card--dashed')));
 assert.ok(await p.locator('.pspend').evaluate(e=>!!(document.querySelector('#pSchoolAll').compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)));
 await capture(p,'p5-native-evaluation-open-pending');
 await p.locator('#pEvaluations [data-help-go=catalog]').click();
 const catalog=p.locator('#pQuickAnswers [data-faq=evaluation] > #pStandardCatalog');assert.ok(await catalog.isVisible());assert.equal(await catalog.evaluate(e=>e.open),true);
 assert.deepEqual((await catalog.locator('[data-standard-code]').evaluateAll(es=>es.map(e=>e.dataset.standardCode))).sort(),Object.keys(SCHOOL_STANDARD_CATALOG).sort());
 const helpCard=p.locator('#pQuickAnswers');
 for(const theme of['light','dark']){await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);const canonical=await reference(f,theme,'<details class="bq-card bq-card-disclosure" open><summary><h2>Quick answers</h2></summary><div>Content</div></details>');assert.deepEqual(await paint(helpCard,['paddingTop','paddingBottom','borderRadius','boxShadow']),await paint(canonical.locator('details'),['paddingTop','paddingBottom','borderRadius','boxShadow']));assert.deepEqual(await paint(helpCard.locator(':scope > summary'),['paddingTop','paddingBottom']),{paddingTop:'0px',paddingBottom:'0px'});await canonical.close();}
 await capture(p,'p3-mapping-open');
 assert.equal(await p.locator('#pLearnMore').evaluate(e=>e.tagName),'SECTION');assert.equal(await p.locator('#pLearnMore .bq-guide-tile').count(),4);await capture(p,'p3-more-topics');
 await elternSeite(p,'grants');const required=p.locator('[data-native-check=pGrantLearn]');assert.equal(await required.isDisabled(),true);assert.equal(await required.getAttribute('aria-checked'),'true');assert.equal((await paint(required)).boxShadow,'none');await capture(p,'p10-grants-disabled-check');
 await elternSeite(p,'family');assert.equal(await p.locator('#pFamilyChildren .bq-table-row > .bq-actions [data-kneu]').count(),1);await capture(p,'p7-family');
 await elternSeite(p,'school');await p.evaluate(()=>{window.bigQuestNativeImport={evaluationProtocol:'consent.v1',label:{en:'From Toddle',de:'Aus Toddle'}};window.webkit={messageHandlers:{bigQuestEvaluation:{postMessage(message){(window.__v4NativeCalls ||= []).push(message.action);if(message.action!=='cancel')throw Error('test must not send');return Promise.resolve();}}}};});await p.locator('[data-eval-action=open]').click();
 const paste=p.locator('[data-eval-source] textarea[name=source]');assert.equal(await paste.evaluate(e=>getComputedStyle(e).minBlockSize),'88px');await paste.fill('Synthetic Child has made progress.');await capture(p,'p9-source');
 await p.locator('[data-eval-action=review]').click();await p.locator('[data-source-review]').waitFor();assert.equal(await p.locator('[data-eval-consent] > .bq-actions > [data-eval-action=cancel]').count(),1);assert.equal(await p.locator('[data-eval-consent] > .bq-actions > [data-eval-action=ai]').count(),1);assert.equal(await p.locator('[data-eval-consent] [data-eval-action=source-back]').evaluate(e=>e.closest('.bq-actions')!==document.querySelector('[data-eval-consent] [data-eval-action=ai]').closest('.bq-actions')),true);await capture(p,'p9-review-adjacent-cancel');await p.locator('[data-eval-action=cancel]').click();assert.equal(await p.evaluate(()=>window.__step2.consent()),false);assert.deepEqual(await p.evaluate(()=>window.__v4NativeCalls),['cancel']);
 const child=f.K.page;assert.equal(await child.locator('#todayBtn .name').textContent(),'Practise Today');assert.equal(await child.locator('#todayBtn .bq-practice-icon svg').count(),1);await capture(child,'p13-child-practice');
 await child.evaluate(()=>{const day=new Date().toISOString().slice(0,10);window.__step2.eventHook('badge',{day,badge:'balanced'});window.__step2.eventHook('badge',{day,badge:'balanced'});});await child.reload();await child.locator('#home:not([hidden])').waitFor();assert.equal(await child.locator('#badges .bq-achievement-count').textContent(),'×2');await capture(child,'p12-existing-badges');
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
 if(evidence){assert.equal(captures.filter(x=>x.overflow).length,0);await writeFile(evidence+'/manifest.json',JSON.stringify({synthetic:true,captures},null,2));}
});
