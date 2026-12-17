import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {addendumFixture,withoutContainers,fields,geometry,geometryFailures,firstSteps,profileForms,subject,seedEvaluation,nativePaint,queryState,root} from './lieferung6-nachtrag-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';
import {expand} from './paket-s-teil3-schritt1-hilfen.mjs';
import {invertLieferung6Source,invertLieferung6CanonicalCSS} from './lieferung6-hilfen.mjs';

test('L6 addendum exact approved inverses and no-container transforms retain fault sensitivity',async()=>{
 const css=await readFile(root+'styleguide/bausteine.css','utf8'),source=await readFile(root+'index.html','utf8'),m=withoutContainers(css);
 assert.equal(m.containers,6);assert.equal(m.fallbacks,5);assert.doesNotMatch(m.css,/^@container /m);assert.doesNotMatch(m.css,/@supports not \(container-type: inline-size\)/);
 invertLieferung6Source(source);invertLieferung6CanonicalCSS(css);
 for(const mutant of[css.replace('#927d4b','#dccb98'),css.replace('@supports not (container-type: inline-size)','@supports (display: block)'),css.replace('gap: 5px 8px','gap: 1px 8px')])assert.throws(()=>invertLieferung6CanonicalCSS(mutant),assert.AssertionError);
 assert.throws(()=>invertLieferung6Source(source.replace('.bq .info-btn{line-height:1}', '.bq .info-btn{line-height:2}')),assert.AssertionError);
 assert.throws(()=>invertLieferung6Source(source.replace('content:attr(data-bq-table-label)','content:none')),assert.AssertionError);
 assert.throws(()=>withoutContainers(css.replace('@supports not (container-type: inline-size)','@supports (display: block)')),assert.AssertionError);
});

test('L6 addendum visible parent/child/login fields and actual unchecked native paint pass3:1; low border mutant fails',async t=>{
 const f=await addendumFixture(t),p=f.page,k=f.K.page;
 for(const theme of['light','dark']){
  for(const page of[p,k]){await page.emulateMedia({colorScheme:theme});await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);}
  await profileForms(p);const parent=await fields(p,'#ppLast,#ppMonth');assert.equal(parent.length,2);
  await elternSeite(p,'reminder');const checks=await fields(p,'[data-native-check="reminderDay-MO"] .bq-check__box');assert.equal(checks.length,1);
  await k.locator('#profileBtn').click();const child=await fields(k,'#pfLast,#pfMonth');assert.equal(child.length,2);await k.locator('#pfClose').click();
  for(const row of[...parent,...checks,...child]){assert.ok(parseFloat(row.borderWidth)>0);assert.ok(row.outerRatio>=3&&row.innerRatio>=3,JSON.stringify(row));}
  await elternSeite(p,'school');await p.evaluate(()=>window.__l6Addendum.openLegacy());const native=await nativePaint(p,'[name="exerciseFocus"]');assert.ok(native.measurement.outerRatio>=3&&native.measurement.innerRatio>=3);
  const check=p.locator('[name="exerciseFocus"]');await check.focus();await p.keyboard.press('Space');assert.equal(await p.evaluate(()=>window.__l6Addendum.focus()),true);await p.locator('[name="exerciseFocus"]').focus();await p.keyboard.press('Space');assert.equal(await p.evaluate(()=>window.__l6Addendum.focus()),false);
  await p.locator('[data-eval-action="cancel"]').click();
 }
 await p.emulateMedia({colorScheme:'light'});await p.waitForFunction(()=>document.documentElement.dataset.theme==='light');await profileForms(p);const fault=await p.addStyleTag({content:'#ppLast{border-color:var(--bq-button-line)!important}'});assert.ok((await fields(p,'#ppLast'))[0].outerRatio<3);await fault.evaluate(e=>e.remove());assert.ok((await fields(p,'#ppLast'))[0].outerRatio>=3);
 await elternMenueAktion(p,'#parentClose');await p.locator('#roleStudent').click();for(const theme of['light','dark']){await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);const login=await fields(p,'#loginUser,#loginPw');assert.equal(login.length,2);assert.ok(login.every(x=>x.outerRatio>=3&&x.innerRatio>=3));assert.deepEqual(await p.locator('#login :is(.bq-select,.bq-check__box):visible').count(),0);}
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});

test('L6 addendum real five scenes without container support at390/820 light/dark; real content/overflow/button counterexamples',async t=>{
 const f=await addendumFixture(t,{noContainer:true}),p=f.page,k=f.K.page;await seedEvaluation(p);
 const queries=await queryState(p);assert.equal(queries.disabledContainers.length,6);assert.ok(queries.disabledContainers.every(x=>!x.matches));assert.equal(queries.canonicalFallbacks.length,5);assert.ok(queries.canonicalFallbacks.every(x=>x.matches));assert.equal(queries.appFallbacks.length,1);assert.ok(queries.appFallbacks.every(x=>x.matches));
 for(const width of[390,820])for(const theme of['light','dark']){
  for(const page of[p,k]){await page.setViewportSize({width,height:1100});await page.emulateMedia({colorScheme:theme});await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);}
  for(const scene of['first-steps','subject','forms','locked','child-practice']){
   if(scene==='first-steps')await firstSteps(p);if(scene==='subject')await subject(p);if(scene==='forms')await profileForms(p);if(scene==='locked'){await subject(p);await expand(p,'.ppreview');}
   if(scene==='forms'){await expand(p,'.pschool-edit');const school=await geometry(p,'forms');assert.ok(school.columns.length>0,'separate actual school form columns');assert.deepEqual(geometryFailures(school),{columns:[],buttons:[],overflow:false},'separate school form');await expand(p,'.pprofile-edit');}const page=scene==='child-practice'?k:p,g=await geometry(page,scene);assert.ok(g.columns.length>0,scene);assert.deepEqual(geometryFailures(g),{columns:[],buttons:[],overflow:false},scene+' '+width+' '+theme);
   if(scene==='subject'){
    const round=p.locator('#parent-quest-round');
    const track=round.locator(':scope > .pquest-body > [data-part=proof][open] .pjourney-mini');
    assert.equal(await track.locator(':scope > span:visible').count(),4);
    assert.equal(await round.locator(':scope > .pquest-body > [data-part=school][open] [data-pevaluation]:visible').count(),1);
    // L6 disables queries in bausteine.css. The inline 19rem query now uses
    // the outer Quest. At 390px that container is 324px wide, at 320px only 254px.
    const layout=()=>track.evaluate(e=>{
     const panel=e.closest('.pquest'),rem=parseFloat(getComputedStyle(document.documentElement).fontSize);
     return {container:getComputedStyle(panel).containerType,narrow:panel.clientWidth<=19*rem,
      columns:getComputedStyle(e).gridTemplateColumns.split(' ').length,fits:e.scrollWidth<=e.clientWidth+1};
    });
    assert.deepEqual(await layout(),{container:'inline-size',narrow:false,columns:2,fits:true});
    if(width===390){
     await p.setViewportSize({width:320,height:1100});
     assert.deepEqual(await layout(),{container:'inline-size',narrow:true,columns:1,fits:true});
     await p.setViewportSize({width,height:1100});
    }
    assert.equal(await p.locator('#pSchool').count(),0,'Teil1 removes the duplicate school table after migration; actual Evaluation reachability is tested separately');
    await p.locator('[data-ppreview="round"]').click();await p.locator('#play:not([hidden])').waitFor();
    const preview=await geometry(p,'subject-preview');assert.ok(preview.columns.length===2);assert.deepEqual(geometryFailures(preview),{columns:[],buttons:[],overflow:false});
    await p.locator('#quitBtn').click();await p.locator('#parent-quest-round').waitFor();
   }
  }
 }
 await firstSteps(p);const fault=await p.addStyleTag({content:'#pFirstSteps .bq-step-row{grid-template-columns:22px 100px!important}#pFirstSteps .bq-step-row>a{width:44px!important;height:90px!important}body{min-width:1000px!important}'});const bad=geometryFailures(await geometry(p,'first-steps'));assert.ok(bad.columns.length>0);assert.ok(bad.buttons.length>0);assert.equal(bad.overflow,true);await fault.evaluate(e=>e.remove());assert.deepEqual(geometryFailures(await geometry(p,'first-steps')),{columns:[],buttons:[],overflow:false});
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});

// Teil1 expressly removes this duplicate. Preserve the historical fallback regression on its frozen source,
// while the current-source scene above exercises the new Quest and actual Evaluation destination tests.
test('historical L6 school-table fallback still detects original narrow-table fault with unchanged semantics',async t=>{
 const f=await addendumFixture(t,{noContainer:true,historical:true}),p=f.page;await seedEvaluation(p,{historical:true});await subject(p);
 const table=p.locator('#pSchool table'),headers=await table.locator('th').allTextContents();assert.equal(headers.length,3);assert.equal(await table.locator('td').count(),3);
 assert.deepEqual(await table.locator('td').evaluateAll(es=>es.map(e=>e.dataset.bqTableLabel)),headers);assert.ok((await table.locator('td').evaluateAll(es=>es.map(e=>getComputedStyle(e,'::before').content))).every(x=>x!=='none'));
 const unchangedTable=await table.ariaSnapshot(),fault=await p.addStyleTag({content:'.bq .pschool .dt{display:table!important}.bq .pschool .dt thead{display:table-header-group!important}.bq .pschool .dt tbody{display:table-row-group!important}.bq .pschool .dt tr{display:table-row!important}.bq .pschool .dt th,.bq .pschool .dt td{display:table-cell!important}'});assert.ok(geometryFailures(await geometry(p,'subject')).columns.some(x=>x.selector.startsWith('#pSchool .dt')),'the original narrow substantive table is detected');assert.equal(await table.ariaSnapshot(),unchangedTable,'table/row/cell semantics remain unchanged');await fault.evaluate(e=>e.remove());assert.deepEqual(geometryFailures(await geometry(p,'subject')),{columns:[],buttons:[],overflow:false});
 assert.deepEqual(f.errors,[]);
});
