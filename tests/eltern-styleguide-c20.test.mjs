import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {teil3Pin} from './eltern-styleguide-teil3-inversen.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {part2Fixture,part2Guide,elternSeite,seedRemap,schoolEvents,learningState} from './eltern-styleguide-teil2-hilfen.mjs';
import {assertC20Criterion} from './eltern-styleguide-c20-hilfen.mjs';
import {assertC20ProtectedGuide,c20Pin,c20GuidePin,invertC20GuideFile,invertC20File} from './eltern-styleguide-c20-inversen.mjs';
import {invertLieferung6Source,invertLieferung6CanonicalCSS} from './lieferung6-hilfen.mjs';
import {styledFixture,expand} from './paket-s-teil3-schritt1-hilfen.mjs';
const root=new URL('../',import.meta.url),raw=readFileSync(new URL('index.html',root),'utf8');
test('C20 exact source and guide bounds preserve prior guards and reject legacy fallback and unauthorized guide neighbors',()=>{
 assert.equal(invertC20File('index.html',raw),execFileSync('git',['show',c20Pin.baseline+':index.html'],{cwd:root,encoding:'utf8',maxBuffer:12e6}));invertLieferung6Source(raw);assertC20ProtectedGuide(root,c20Pin.baseline);
 const old=raw.replace('bq-fieldset"><legend>','bq-stack"><legend>');assert.notEqual(old,raw);assert.throws(()=>invertLieferung6Source(old),assert.AssertionError,'old criterion fallback cannot pass exact source chain');
 for(const edit of c20Pin.edits){const mutant=raw.replace(edit.after,()=>edit.after+'/* unauthorized */');assert.notEqual(mutant,raw);assert.throws(()=>invertLieferung6Source(mutant),assert.AssertionError,edit.name);}
 const css=readFileSync(new URL('styleguide/bausteine.css',root),'utf8');invertLieferung6CanonicalCSS(css);
 // The approved #419 commit is not an ancestor of a squash on main.
 // Pin its three original Git objects even in a fresh main-only checkout.
 const approvedBlobs={
  'styleguide/bausteine.css':'f7a064c2c314251627f6317f322c7b94b81ffeaf',
  'styleguide/lieferung2-5614.js':'9e4f99d12255b66a1dfc2b5271bde449fda77a50',
  'styleguide/lieferung2-711.js':'f2bb8b82263b4f054b8b39c418f027f00ad4d933'
 };
 assert.deepEqual(Object.keys(c20GuidePin.guideFiles).sort(),Object.keys(approvedBlobs).sort());
 const original=execFileSync('git',['rev-parse','--disambiguate='+c20GuidePin.approvedGuideCommit],{cwd:root,encoding:'utf8'}).trim();
 for(const [file,pin]of Object.entries(c20GuidePin.guideFiles)){
  const src=readFileSync(new URL(file,root),'utf8');
  if(original)assert.equal(execFileSync('git',['rev-parse',original+':'+file],{cwd:root,encoding:'utf8'}).trim(),approvedBlobs[file]);
  assert.equal(src,execFileSync('git',['cat-file','blob',approvedBlobs[file]],{cwd:root,encoding:'utf8'}),'exact original approved guide bytes');
  const oldGuide=execFileSync('git',['show',c20GuidePin.baseline+':'+file],{cwd:root,encoding:'utf8'});assert.equal(invertC20GuideFile(file,oldGuide),oldGuide,'old guide returns unchanged, for420 reuse');for(const edit of pin.edits){const mutant=src.replace(edit.after,()=>edit.after+'/* unauthorized */');assert.notEqual(mutant,src);assert.throws(()=>invertC20GuideFile(file,mutant),assert.AssertionError,file+' unauthorized C20 hunk');if(file.endsWith('.css'))assert.throws(()=>invertLieferung6CanonicalCSS(mutant),assert.AssertionError,'canonical guard also rejects same CSS mutation');}}
 assert.throws(()=>invertLieferung6CanonicalCSS(css.replace('gap: 8px; }\n.bq-fieldset','gap: 12px; }\n.bq-fieldset')),assert.AssertionError,'old incorrect C20 gap rejected');
});
test('C20 critical executed Guide criterion recipe covers both contexts, dynamic addition and a real legacy fallback counterexample',async t=>{
 const f=await part2Fixture(t),p=f.page,g=await part2Guide(t,p.context().browser());await p.emulateMedia({colorScheme:'light'});await g.emulateMedia({colorScheme:'light'});
 await elternSeite(p,'school');await p.locator('[data-eval-action="open"]').click();const fieldsets=()=>p.locator('.pseval-fields > fieldset'),ref=g.locator('[data-bq-page="9"] [data-l2-step-key="9-6"] [data-manual-criterion]').first();await assertC20Criterion(fieldsets().first(),ref);
 const before=await schoolEvents(p),learning=await learningState(p);await p.locator('[data-eval-action="add-criterion"]').click();assert.equal(await fieldsets().count(),2);await assertC20Criterion(fieldsets().nth(1),ref);assert.deepEqual(await fieldsets().locator(':scope > legend').allTextContents(),['Kriterium 1','Kriterium 2']);
 const old=await p.addStyleTag({content:'.about fieldset:not(.pseval-fields){border-radius:12px;margin:10px 0;padding:10px;gap:12px}.about legend{font-weight:700;padding:0 4px}'});await assert.rejects(()=>assertC20Criterion(fieldsets().first(),ref),assert.AssertionError,'actual old fieldset/legend fallback fails original Guide recipe');await old.evaluate(e=>e.remove());await assertC20Criterion(fieldsets().first(),ref);assert.deepEqual(await schoolEvents(p),before);assert.equal(await learningState(p),learning);
 await p.locator('[data-eval-action="cancel"]').click();await seedRemap(p);await p.locator('[data-eval-action="remap"]').click();await p.locator('[data-eval-action="edit"]').click();await g.locator('[data-bq-page="5"] [data-l4-open="eval-remap-preview"]').first().click();await g.locator('[data-bq-page="5"] [data-l4-open="eval-correction"]').first().click();const remapRef=g.locator('[data-bq-page="5"] [data-l4-panel="eval-correction"] > fieldset');await assertC20Criterion(fieldsets().first(),remapRef);const saved=await schoolEvents(p);await p.locator('[data-eval-action="add-criterion"]').click();assert.equal(await fieldsets().count(),3);await assertC20Criterion(fieldsets().nth(2),remapRef);assert.deepEqual(await schoolEvents(p),saved);assert.deepEqual(f.errors,[]);
});
// Keep the pre-Part3 fieldset comparison, then check the integrated controls too.
const appAt=commit=>execFileSync('git',['show',commit+':index.html'],{cwd:root,encoding:'utf8',maxBuffer:12e6});
async function controlStyles(f,part3){
 const p=f.page,rows=[];
 for(const [route,selector] of [
  ['settings',part3?'#pProfileForm > .bq-actions:has(#ppDay):has(#ppMonth)':'#pProfileForm fieldset'],
  ['extras','fieldset.bq-radio-group'],
  ['reminder','#reminderForm fieldset']
 ]){
  await elternSeite(p,route);
  if(route==='settings')await expand(p,'.pprofile-edit');
  const fields=p.locator(selector);
  assert.ok(await fields.count(),'actual remaining '+route+' group');
  if(route==='settings'&&part3){
   assert.equal(await fields.count(),1);
   assert.equal(await fields.locator('select').count(),2);
   assert.equal(await p.locator('#ppYear').count(),0);
  }
  rows.push(await fields.evaluateAll(es=>es.map(e=>{
   const props=['display','gap','margin','padding','borderWidth','borderStyle','borderColor','borderRadius','fontWeight'];
   const paint=node=>Object.fromEntries(props.map(k=>[k,getComputedStyle(node)[k]]));
   if(e.matches('fieldset'))return {fieldset:paint(e),legend:paint(e.querySelector(':scope > legend'))};
   return {group:paint(e),caption:paint(e.previousElementSibling),day:paint(e.querySelector('#ppDay')),month:paint(e.querySelector('#ppMonth'))};
  })));
 }
 assert.deepEqual(f.errors,[]);
 return rows;
}
test('C20 preserves the actual birthday, story and calendar fieldsets before and after the scoped legacy selector change',async t=>{
 const baseline=appAt(teil3Pin.baseline);
 let original=baseline;
 for(const edit of c20Pin.edits){
  assert.equal(original.split(edit.before).length,2,edit.name);
  original=original.replace(edit.before,()=>edit.after);
 }
 assert.equal(createHash('sha256').update(original).digest('hex'),'07871ea62c747e7556c1089d058efb8ee1354913eb73a0bb78bd0c613f6500eb','original #421 before integration');
 const before=await controlStyles(await styledFixture(t,{source:baseline}),false);
 const after=await controlStyles(await styledFixture(t,{source:original}),false);
 assert.deepEqual(after,before,'all measured native legacy fieldset and legend styles unchanged');
});
test('C20 leaves Part3 birthday controls, story and calendar fieldsets unchanged',async t=>{
 const before=await controlStyles(await styledFixture(t,{source:appAt(c20Pin.baseline)}),true);
 const after=await controlStyles(await part2Fixture(t),true);
 assert.deepEqual(after,before,'all measured Part3 controls unchanged');
});
