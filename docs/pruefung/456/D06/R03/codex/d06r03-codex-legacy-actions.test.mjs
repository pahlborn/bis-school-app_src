import { test } from 'node:test';
import assert from 'node:assert/strict';
const base=process.env.BQ_BASELINE==='1'?'/workspace/work/d06r02/app':'/workspace/work/d06r03/work';
const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await import(base+'/tests/konten-hilfen.mjs');
const {browserStarten,elternMenueAktion}=await import(base+'/tests/app-hilfen.mjs');
const fixture={
 fresh:{code:'FRESHSTART',pw:'Pebble-Cloud-Paper-4127'},
 absent:{code:'ABSENTSTART',pw:'Raven-Glass-Book-1232'},
 learner:{code:'LEARNERSTART',pw:'Leaf-Anchor-Bell-7643'},
 home:{code:'HOMESTART',pw:'Harbor-Leaves-Garden-5123'},
 teacher:{code:'TEACHERSTART',pw:'Silver-Quill-Lamp-6634'}
};
const fixedTime='2026-12-19T13:00:00Z';
async function setup(t){
 const users=await Promise.all(Object.entries(fixture).map(([name,{code}])=>konto(name,name==='home'?'parent':name==='teacher'?'teacher':'student',code,name==='home'?{kinder:['fresh','absent','learner']}:{})));
 const srv=await kontenServer({users},{bauart:'live'});t.after(()=>srv.close());
 const browser=await browserStarten();t.after(()=>browser.close());
 const {ctx,page,fehler}=await oeffnen(browser,srv,{zeit:fixedTime});t.after(()=>ctx.close());
 await page.clock.setFixedTime(new Date(fixedTime));
 page.setDefaultTimeout(5000);
 const id=name=>srv.konten.users.find(u=>u.user===name).id;
 const login=async(name,role)=>{
  if(role==='adult')await page.locator('#adultBtn').click();
  await anmelden(page,role,name,fixture[name].code);
  await passwortSetzen(page,fixture[name].pw);
  await page.locator(role==='student'?'#home:not([hidden])':'#pMenu').waitFor();
 };
 return {id,login,page,fehler};
}
const selectRoute=async(page,hash)=>page.evaluate(h=>location.hash=h,hash);
const learned={day:'2026-12-18',skill:'round',level:2,attempt:1,ok:false,qid:'synthetic-round',response:'50',help:false};
const practice=(page,child)=>page.evaluate(([child,learned])=>localStorage.setItem('bq2_'+child+'__attempts',JSON.stringify([learned])),[child,learned]);
test('legacy owner opens the first practice route, while BQ-2004 alternatives require a learning record',async t=>{
 const {id,login,page,fehler}=await setup(t);
 await login('fresh','student');
 await practice(page,id('learner'));
 await login('home','adult');
 await page.locator('[data-psubj="maths"]').click();
 await page.locator('#pBack').waitFor();
 assert.match(new URL(page.url()).hash,new RegExp('kind='+id('fresh')+'$'));
 assert.equal(await page.locator('#pRouteNoContent').count(),0);
 await selectRoute(page,'#eltern/fach/maths?kind='+id('absent'));
 await page.locator('#pRouteNoContent').waitFor();
 assert.deepEqual(await page.locator('[data-d06-child]').evaluateAll(items=>items.map(x=>x.dataset.d06Child)),[id('learner')]);
 await selectRoute(page,'#eltern/fach/maths?kind='+id('fresh'));
 const quest=page.locator('#parent-quest-numbers');
 await quest.locator('> summary').click();
 await quest.locator('[data-ppreview="numbers"]').click();
 await page.locator('[data-parent-task-preview] #qPrompt').waitFor();
 await page.locator('#quitBtn').click();
 await quest.locator('[data-ppreview="numbers"]').waitFor();
 const progress=await page.evaluate(id=>JSON.parse(localStorage.getItem('bq2_'+id+'__attempts')||'[]'),id('fresh'));
 assert.deepEqual(progress,[],'no attempt is written by Preview');
 await quest.locator('[data-psheetq="numbers"]').click();
 await page.locator('#sheetDlg[open][data-parent-sheet]').waitFor();
 assert.ok(await page.locator('#sheetPdf').isEnabled());
 await page.locator('#sheetClose').click();
 const sheets=await page.evaluate(id=>JSON.parse(localStorage.getItem('bq2_'+id+'__sheets')||'[]'),id('fresh'));
 assert.equal(sheets.length,1);
 await selectRoute(page,'#eltern/fach/maths?kind='+id('absent'));
 await page.locator('#pRouteNoContent').waitFor();
 assert.deepEqual(await page.locator('[data-d06-child]').evaluateAll(items=>items.map(x=>x.dataset.d06Child).sort()),[id('learner'),id('fresh')].sort());
 await practice(page,id('absent'));
 await page.locator('#pRouteRetry').click();
 await page.locator('#pBack').waitFor();
 assert.equal(await page.locator('#pRouteNoContent').count(),0);
 assert.deepEqual(fehler,[]);
});
test('legacy teacher with current learning grant can browse local first practice, while revocation closes the route',async t=>{
 const {id,login,page,fehler}=await setup(t);
 await login('fresh','student');
 const grant={id:'synthetic-learn',by:id('home'),grantee:id('teacher'),scope:['learning'],from:'2026-12-18',until:'2026-12-24'};
 const storeGrant=(child,grant)=>page.evaluate(([child,grant])=>localStorage.setItem('bq2_'+child+'__grants',JSON.stringify([grant])),[child,grant]);
 await storeGrant(id('fresh'),grant);
 await storeGrant(id('absent'),{...grant,id:'synthetic-absent'});
 await login('teacher','adult');
 await page.locator('[data-psubj="maths"]').click();
 await page.locator('#pBack').waitFor();
 assert.equal(await page.locator('[data-psheetq]').count(),0);
 assert.equal(await page.locator('#pSchool, .pqschool').count(),0);
 await selectRoute(page,'#eltern/fach/maths?kind='+id('absent'));
 await page.locator('#pRouteNoContent').waitFor();
 assert.equal(await page.locator('[data-d06-child]').count(),0);
 await storeGrant(id('fresh'),{...grant,revokedAt:'2026-12-19T12:00:00Z'});
 await selectRoute(page,'#eltern/fach/maths?kind='+id('fresh'));
 assert.match(await page.locator('#pRouteUnavailable').innerText(),/BQ-2003/);
 assert.equal(await page.locator('#pBack').count(),0);
 assert.deepEqual(fehler,[]);
});
