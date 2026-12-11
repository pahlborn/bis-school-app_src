import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {styledFixture} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';
import {invertTeil3File,teil3Pin} from './eltern-styleguide-teil3-inversen.mjs';
import {invertLieferung6Source} from './lieferung6-hilfen.mjs';
const raw=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const grantState=p=>p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k=>k.endsWith('__grants')||k.endsWith('__grantlog')||k.endsWith('__events')).sort().map(k=>[k,localStorage.getItem(k)]))));
test('Teil3 real overview → grant form → Cancel/Back never writes grant or event data',async t=>{
 const f=await styledFixture(t),p=f.page;
 await elternSeite(p,'grants');
 for(const lang of ['en','de']){
  await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  assert.equal(await p.locator('#pGrantForm').count(),0,'overview has no grant form');
  const before=await grantState(p);
  await p.locator('[data-grant-form]').click();await p.locator('#pGrantForm').waitFor();
  assert.equal(await p.locator('[data-grant-form]').count(),0,'form has no overview action');
  assert.equal(await p.locator('[data-native-check="pGrantLearn"]').isDisabled(),true);
  assert.equal(await p.locator('[data-native-check="pGrantLearn"]').getAttribute('aria-checked'),'true');
  assert.doesNotMatch(await p.locator('#pGrantForm').innerText(),/Nur Lehrkräfte|Only teachers/);
  await p.locator('#pGrantWho').fill('synthetic-unavailable');await p.locator('#pGrantDays').fill('90');
  await p.locator('[data-native-check="pGrantSchool"]').check();
  await p.locator('#pGrantForm button[type="submit"]').click();
  assert.match(await p.locator('#pGrantMsg').innerText(),lang==='en'?/not available/:/nicht für eine Freigabe verfügbar/);
  assert.equal(await grantState(p),before,'unavailable recipient writes nothing');
  await p.locator('#pGrantForm [data-grant-cancel]').click();await p.locator('[data-grant-form]').waitFor();
  assert.equal(await p.locator('#pGrantForm').count(),0);assert.equal(await grantState(p),before,'Cancel writes nothing');
  await p.locator('[data-grant-form]').click();await p.locator('#pGrantWho').fill('synthetic-discarded');
  await p.locator('[data-grant-cancel]').first().click();await p.locator('[data-grant-form]').waitFor();
  assert.equal(await grantState(p),before,'Back writes nothing');
  await p.locator('[data-grant-form]').click();assert.equal(await p.locator('#pGrantWho').inputValue(),'','discarded form is fresh');
  await p.goBack();await p.locator('[data-grant-form]').waitFor();assert.equal(await grantState(p),before,'browser Back writes nothing');
 }
 assert.deepEqual(f.errors,[]);
});
test('Teil3 exact additive inverse restores baseline and rejects old combined structure, changed permission sinks and protected neighbors',()=>{
 const base=execFileSync('git',['show',teil3Pin.baseline+':index.html'],{cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6});
 assert.equal(invertTeil3File('index.html',raw),base);assert.doesNotThrow(()=>invertLieferung6Source(raw));
 for(const edit of teil3Pin.edits){const mutant=raw.replace(edit.after,()=>edit.after+'/* unauthorized */');assert.notEqual(mutant,raw);assert.throws(()=>invertLieferung6Source(mutant),assert.AssertionError,edit.name);}
 for(const point of ["parentRoute()?.detail!=='grant'",'function grantLog','function parentKidAccess','function applyRestore','function recordAnswer','function kontoAbgleich']){assert.ok(raw.includes(point));assert.throws(()=>invertLieferung6Source(raw.replace(point,point+'FORBIDDEN')),assert.AssertionError,point);}
 for(const folder of ['src/module/','styleguide/','docs/styleguide/'])assert.equal(execFileSync('git',['diff',teil3Pin.baseline,'--',folder],{cwd:new URL('../',import.meta.url),encoding:'utf8'}),'');
});
