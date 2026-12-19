import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
const base='bab4dd58e0b95371cc9b6c62252e0dc566e3abb7';
const guide='docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.30.html';
const pi='docs/konzept/entscheidungen/459/PI-07-Ziel-Z01.md';
const text=read(guide,'utf8'), doc=read(pi,'utf8');
const before=execFileSync('git',['show',base+':'+guide],{encoding:'utf8',maxBuffer:10e6});
const entries=s=>JSON.parse(s.match(/^const data=(.*?);$/m)[1]);
assert.deepEqual(entries(text),entries(before),'original initiative and Epic records');
const z=JSON.parse(text.match(/^const z01=({[\s\S]+?\n});$/m)[1]);
assert.equal(z.stories.length,5);
const testIDs=z.stories.flatMap(a=>a.tests);assert.equal(new Set(testIDs).size,18);
assert.ok(doc.includes('> '+z.goal+'\n')&&doc.includes(z.les));
for(const a of z.stories){
 assert.ok(doc.includes('### '+a.id+'\n'));
 for(const t of a.tests){
  const row=doc.split('\n').find(l=>l.includes('<a name="'+t.toLowerCase()+'">'));
  assert.ok(row?.includes('['+a.id+'](#'+a.id.toLowerCase()+')'),t);
  assert.ok(doc.includes('['+t+'](#'+t.toLowerCase()+')'),t);
 }
}
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.Z01_PLAYWRIGHT||'playwright');
const browser=await chromium.launch({executablePath:process.env.BQ_CHROMIUM});
console.log(JSON.stringify({version:browser.version(),sha:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()}));
try{
 for(const width of [390,1280]){
  const p=await browser.newPage({viewport:{width,height:900}});
  p.setDefaultTimeout(4500);
  const errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  await p.route(/^https?:/,r=>r.abort());
  await p.goto(pathToFileURL(resolve(guide)).href+'#seite-1');
  await p.locator('#piOpen').click();
  const search=p.locator('#piQuery');
  await search.fill(z.goal);
  assert.equal(await p.locator('#piRows [data-entry="BQ-PI07"]').count(),1);
  assert.equal(await p.locator('#piRows [data-entry="BQ-PI07-E01"]').count(),1);
  await p.locator('#piRows [data-entry="BQ-PI07"]').click();
  const detail=p.locator('#piDetail');
  assert.equal(await detail.locator('[data-z01-goal]').innerText(),z.goal);
  await detail.locator('button[data-entry="BQ-PI07-E01"]').first().press('Enter');
  assert.equal(await detail.locator('[data-z01-goal]').innerText(),z.goal);
  for(const a of z.stories){
   for(const t of a.tests){
    const from=detail.locator('[data-z01-id="'+a.id+'"]');
    const on=detail.locator('[data-z01-id="'+t+'"]');
    const forward=from.locator('..').locator('[data-z01-target="'+t+'"]');
    const list=detail.getByText('User Stories · 5',{exact:true});
    if(!await list.evaluate(e=>e.parentElement.open))await list.press('Enter');
    await forward.press('Enter');
    assert.equal(await on.evaluate(e=>e===document.activeElement&&e.checkVisibility()),true,t);
    await on.locator('..').locator('[data-z01-target="'+a.id+'"]').press('Enter');
    assert.equal(await from.evaluate(e=>e===document.activeElement&&e.checkVisibility()),true,a.id);
   }
  }
  await detail.locator('button[data-entry="BQ-PI07"]').press('Enter');
  assert.equal(await detail.locator('#piTitle').innerText(),'Orientierung und Hilfe');
  if(width===390)await p.locator('#piBack').click();
  for(const id of [...z.stories.map(a=>a.id),...testIDs]){
   await search.fill(id);
   assert.equal(await p.locator('#piRows [data-entry="BQ-PI07-E01"]').count(),1,id);
  }
  await p.locator('#piClose').focus();
  await p.keyboard.press('Escape');
  await p.waitForFunction(()=>document.activeElement?.id==='piOpen');
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({width,stories:5,tests:18,directions:36,search:23,goals:2,focusReturn:true}));
  await p.close();
 }
}finally{await browser.close()}
