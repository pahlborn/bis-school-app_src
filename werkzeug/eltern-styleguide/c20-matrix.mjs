// Narrow C20 matrix only: real four criteria states, original Guide, native viewport.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {part2Fixture,part2Guide,elternSeite,elternMenueAktion,fillManual,sourceStub,seedRemap,schoolEvents} from '../../tests/eltern-styleguide-teil2-hilfen.mjs';
import {evaluationsListeNachBestaetigung} from '../../tests/app-hilfen.mjs';
import {assertC20Criterion} from '../../tests/eltern-styleguide-c20-hilfen.mjs';
import {nativeViewport} from './viewport.mjs';
const root=new URL('../../',import.meta.url),out=path.resolve(process.argv[2]||'/tmp/bq-c20-matrix'),sha=x=>createHash('sha256').update(x).digest('hex');
assert.ok(!out.startsWith(root.pathname));await fs.mkdir(out,{recursive:true});
const tracked=execFileSync('git',['ls-files','-co','--exclude-standard','--','index.html','package.json','src','tests','werkzeug','styleguide'],{cwd:root,encoding:'utf8'}).trim().split('\n');
const hashes=async()=>Object.fromEntries(await Promise.all(tracked.map(async f=>[f,sha(await fs.readFile(new URL(f,root)))])));
const manifest={schema:1,task:'CODEX-BQ-C20-20261211-01',attempt:1,synthetic:true,physicalDevice:false,started_at:new Date().toISOString(),commit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),filesSHA256:await hashes(),states:['page9-3-extracted','page9-6-manual','page9-8-correction','page5-5-remap'],pairs:[],captures:[],notes:'Actual criteria portion of each state, native viewport1100 high, JPEG80/fullPage:false; original Guide DE; App max560. Original source counts, values and host widths are retained; fieldset/legend recipe is asserted against executed Guide, not universal pixel conformity.'};
async function capture(p,loc,state,side,width,lang,theme){
 const file=`${state}-${width}-${lang}-${theme}-${side}.jpg`,prior=manifest.captures.find(x=>x.file===file);if(prior)return file;
 await p.evaluate(()=>document.fonts.ready);await loc.scrollIntoViewIfNeeded();await loc.evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await p.evaluate(()=>new Promise(requestAnimationFrame));
 assert.equal(await loc.count(),1);assert.equal(await loc.isVisible(),true);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'natural no horizontal overflow');
 const paint=await nativeViewport(p,loc,path.join(out,file));const bytes=await fs.readFile(path.join(out,file));assert.equal(bytes.readUInt16BE(0),0xffd8);manifest.captures.push({file,state,side,width,lang,theme,sha256:sha(bytes),bytes:bytes.length,paint,observed_at:new Date().toISOString()});return file;
}
try{
 for(const width of[390,530,820]){
  const cleanup=[],t={after:f=>cleanup.push(f),diagnostic:()=>{}};
  try{
   const f=await part2Fixture(t,{contextOptions:{viewport:{width,height:1100},hasTouch:true,isMobile:true,locale:'de-DE'}}),p=f.page,g=await part2Guide(t,p.context().browser());await g.setViewportSize({width,height:1100});
   await elternSeite(p,'school');await seedRemap(p);await g.locator('[data-bq-page="5"] [data-l4-open="eval-remap-preview"]').first().click();await g.locator('[data-bq-page="5"] [data-l4-open="eval-correction"]').first().click();
   const gp=n=>g.locator('[data-bq-page="9"] [data-l2-step-key="9-'+n+'"] [data-manual-criterion]').first(),remapGuide=g.locator('[data-bq-page="5"] [data-l4-panel="eval-correction"] > fieldset');
   for(const lang of['de','en'])for(const theme of['light','dark']){
    await p.emulateMedia({colorScheme:theme});await g.emulateMedia({colorScheme:theme});await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await elternSeite(p,'school');
    const pair=async(state,reference,note)=>{const actual=p.locator('.pseval-fields > fieldset').first();await assertC20Criterion(actual,reference);assert.equal(await p.locator('#app').evaluate(e=>getComputedStyle(e).maxWidth),'560px');const app=await capture(p,actual,state,'app',width,lang,theme),guide=await capture(g,reference,state,'guide',width,'de',theme);manifest.pairs.push({state,width,lang,theme,app,guide,note});};
    const before=await schoolEvents(p);await sourceStub(p);await p.locator('[data-eval-action="open"]').click();await p.locator('[name="source"]').fill('Synthetic original place-value criteria and source evidence.');await p.locator('[data-eval-action="review"]').click();await p.locator('[data-eval-action="ai"]').click();await p.locator('[data-doc-criterion]').waitFor();await pair('page9-3-extracted',gp(3),'Actual local synthetic source transport through existing one-evaluation consent; Guide has three static criteria, App one actual parsed criterion. No external provider call.');assert.deepEqual(await schoolEvents(p),before);await p.locator('[data-eval-action="cancel"]').click();
    await p.locator('[data-eval-action="open"]').click();const title=`Synthetic C20 ${width} ${lang} ${theme}`;await fillManual(p,{title});await pair('page9-6-manual',gp(6),'Actual manual criterion. Original inner canonical stack remains12px; outer fieldset gap8px/legend800 are the published shared recipe.');assert.deepEqual(await schoolEvents(p),before);await p.locator('#pSchoolEvaluation button[type="submit"]').click();await p.locator('#pSchoolEvaluation button[type="submit"]').click();await evaluationsListeNachBestaetigung(p);
    const row=p.locator('.psrow').filter({hasText:title});const detail=row.locator('details').first();if(!await detail.evaluate(e=>e.open))await detail.locator(':scope > summary').click();await row.locator('[data-pseval-op="correct"]').click();const corrected=await schoolEvents(p);await pair('page9-8-correction',gp(8),'Actual correction of the explicitly confirmed synthetic manual evaluation. Original correction action and data preserved.');assert.deepEqual(await schoolEvents(p),corrected);await p.locator('[data-eval-action="cancel"]').click();
    await p.locator('[data-eval-action="remap"]').click();await p.locator('[data-eval-action="edit"]').click();await pair('page5-5-remap',remapGuide,'Actual remap editor retains two original criteria and existing evidence; original Guide static example has one criterion. Same shared fieldset without card.');assert.deepEqual(await schoolEvents(p),corrected);await p.locator('[data-eval-action="cancel"]').click();
   }
   assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);console.log(JSON.stringify({width,result:'PASS',pairs:manifest.pairs.length}));
  }finally{for(const f of cleanup.reverse())await f();}
 }
 assert.equal(manifest.pairs.length,48);assert.equal(manifest.captures.length,72);assert.deepEqual(await hashes(),manifest.filesSHA256,'unchanged source during entire matrix');manifest.finished_at=new Date().toISOString();manifest.result='PASS';
}catch(error){manifest.result='FAIL';manifest.error={name:error.name,message:error.message};process.exitCode=1;console.log(JSON.stringify(manifest.error));}
finally{await fs.writeFile(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');await fs.writeFile(path.join(out,'README.md'),'# C20 actual criteria matrix\n\n'+manifest.notes+'\n\n|State|Width|Language|Theme|App|Original Guide|Observed scope|\n|---|---:|---|---|---|---|---|\n'+manifest.pairs.map(p=>`|${p.state}|${p.width}|${p.lang}|${p.theme}|[App](${p.app})|[Guide](${p.guide})|${p.note}|`).join('\n')+'\n');}
