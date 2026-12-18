// #456 · D-06 R02 · synthetic family in a test build, real renderer, local CSS and event projection.
// Only account membership and the entry point are supplied by the fixture. No remote storage.
import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {newEvent,checkEvent} from '../../src/module/ereignisse.mjs';
import {appServer,browserStarten} from '../app-hilfen.mjs';

const setup=`
if(bootLine){bqActivity.finish(bootLine.querySelector('span'));bootLine.hidden=true;}
const kids=['p_alt0','p_alt1','p_missing'].map(id=>({id,user:'Test'+id,role:'student'}));
const me={id:'p_demo',user:'TestParent',role:'parent',kinder:kids.map(a=>a.user)};
APP_ACCOUNTS.users.splice(0,APP_ACCOUNTS.users.length,me,...kids);
kontoIch=()=>adultUser?{art:'parent',kennung:me.id,anmeldename:me.user}:null;
kontoVerb=()=>({kinder:kids.filter(a=>me.kinder.includes(a.user)).map(a=>({id:a.id,name:a.user})),
  eltern:[me.id],offen:[],familie:'f',verzeichnis:{}});
ID_STORAGE=true;parentAccess=true;adultUser=me;
state.aboutTab='sheets';aboutChrome();show('about');
window.d06={
  start(lang,hash,adminOnly,answers){
    if(adminOnly) localStorage.setItem('bq2_p_missing__grants','[]');
    localStorage.setItem('bq2_parentLang',JSON.stringify(lang));
    for(const c of kids.slice(0,2))localStorage.setItem('bq2_'+c.id+'__events',JSON.stringify([answers[c.id]]));
    evLogs.clear();
    history.replaceState(null,'',hash);applyParentRoute();
    return kids.map(c=>kidRead(c,'attempts',[]).map(r=>r.ok));
  },
  block(id){me.kinder=kids.filter(a=>a.id!==id).map(a=>a.user)},
  draft(){return [schoolEvaluationDraft?.child,schoolEvaluationDraft?.title]},
  route(){return parentRoute()},
  link(h){return parentHref(h,'p_alt0')},
  answer(event){localStorage.setItem('bq2_p_missing__events',JSON.stringify([event]));evLogs.clear()},
  redraw(){kontoNeuZeichnen(1)},
  legacy(events){
    localStorage.setItem('bq2_p_missing__name',JSON.stringify('Synthetic'));
    localStorage.setItem('bq2_p_missing__events',JSON.stringify(events));
    evLogs.clear();
  },
  errors:eventErrors
};return;
`;
const answers=Object.fromEntries(['p_alt0','p_alt1','p_missing'].map((id,i)=>{
  const e=newEvent({type:'answer',payload:{day:'2026-12-17',skill:'round',level:2,attempt:1,ok:false,qid:'synthetic-round',response:'50',help:false},author:id,device:'d_test1',at:'2026-12-17T10:00:00Z'},{rand:n=>new Uint8Array(n).fill(i+1)});
  assert.deepEqual(checkEvent(e),[]);
  return [id,e];
}));
let server,browser;
before(async()=>{
  server=await appServer({bauart:'test',anpassen:s=>s
    .replace('/*BQ_SPEICHER*/null','{"art":"github","repo":"demo/demo","wurzel":"","basis":"http://127.0.0.1:10001/"}')
    .replace(/^const hot=window[.]claude&&window[.]claude[.]hot;/m,()=>setup+'const hot=window.claude&&window.claude.hot;')});
  browser=await browserStarten();
});
after(async()=>{await browser?.close();server?.close()});
async function page(t,lang,hash,adminOnly=false){
  const p=await browser.newPage({viewport:{width:320,height:650},colorScheme:lang==='de'?'light':'dark',timezoneId:'UTC'});
  const errors=[];
  t.after(async()=>{await p.close();assert.deepEqual(errors,[])});
  p.on('pageerror',e=>errors.push(e.stack));
  p.setDefaultTimeout(5000);
  await p.clock.setFixedTime(new Date('2026-12-18T12:00:00Z'));
  await p.route('**/*',r=>r.request().url().startsWith(server.url)?r.continue():r.abort());
  await p.goto(server.url);
  assert.deepEqual(errors,[]);
  assert.deepEqual(await p.evaluate(args=>d06.start(...args),[lang,hash,adminOnly,answers]),[[false],[false],[]]);
  assert.deepEqual(await p.evaluate(()=>d06.errors),[]);
  return p;
}
async function draft(t,lang){
  const p=await page(t,lang,'#eltern/evaluations?kind=p_alt0');
  await p.locator('[data-eval-action="open"]').click();
  await p.locator('[name=title]').fill('Synthetic draft');
  return p;
}
const current=p=>p.evaluate(()=>[location.hash,document.activeElement.id,d06.draft()]);
const issue='[data-issue="BQ-2004"][open]';
for(const lang of ['de','en']){
  test('D-06 A01-01 '+lang+' · recovery, cancel and confirm header Help',async t=>{
    const p=await draft(t,lang);
    const before=(await current(p))[2];assert.deepEqual(before,['p_alt0','Synthetic draft']);
    await p.evaluate(()=>{d06.block('p_alt0');location.hash='#eltern?kind=p_alt0'});
    await p.locator('#pRouteUnavailable').waitFor();
    assert.doesNotMatch(await p.locator('#aboutBody').innerText(),/Testp_alt0|Synthetic draft/);
    await p.evaluate(()=>d06.block(null));
    await p.locator('#pRouteRetry').click();
    await p.locator('[data-selected-child="Testp_alt0"]').waitFor();
    const dialogs=[];
    p.on('dialog',async d=>{dialogs.push(d.type());await (dialogs.length===1?d.dismiss():d.accept())});
    await p.locator('#pHelp').press('Enter');
    assert.deepEqual(dialogs,['confirm']);
    assert.deepEqual(await current(p),['#eltern?kind=p_alt0','pHelp',before]);
    await p.evaluate(()=>location.hash='#eltern/evaluations?kind=p_alt0');
    assert.equal(await p.locator('[name=title]').inputValue(),'Synthetic draft');
    await p.locator('#pHelp').press('Enter');
    assert.deepEqual(dialogs,['confirm','confirm']);
    assert.equal((await current(p))[2][0],undefined);
  });
  test('D-06 A01-02 '+lang+' · all query values survive, inaccessible target retains the draft',async t=>{
    const p=await draft(t,lang);
    const before=(await current(p))[2];assert.deepEqual(before,['p_alt0','Synthetic draft']);
    await p.evaluate(()=>location.hash='#eltern?x=?&kind=dead');
    await p.waitForFunction(()=>document.querySelector('#pRouteUnavailable')||!d06.draft()[0]);
    assert.equal(await p.evaluate(()=>d06.route().kid),'dead');
    assert.deepEqual((await current(p))[2],before);
    assert.equal(await p.locator('[data-selected-child]').count(),0);
    assert.match(await p.locator('#pRouteUnavailable').innerText(),/BQ-2007/);
    for(const h of ['#eltern?x=?&kind=dead','#eltern?x=&kind=dead','#eltern?x=%3F&kind=dead']){
      const link=new URL(await p.evaluate(h=>d06.link(h),h),server.url);
      assert.deepEqual(new URLSearchParams(link.hash.slice(8)).getAll('kind'),['dead']);
    }
    await p.evaluate(()=>location.hash='#eltern?kind=p_alt0&x=?&kind=p_alt1');
    await p.waitForFunction(()=>document.querySelector('#pRouteUnavailable')?.innerText.includes('BQ-2002'));
    assert.deepEqual((await current(p))[2],before);
    await p.evaluate(()=>location.hash='#eltern?x=?&kind=p_alt0');
    await p.locator('[data-selected-child="Testp_alt0"]').waitFor();
  });
  test('D-06 A01-03 '+lang+' · grants alone are not progress, one actual unsuccessful answer is',async t=>{
    const p=await page(t,lang,'#eltern?kind=p_missing',true);
    assert.equal(await p.locator('#pRouteNoContent').count(),1);
    assert.equal(await p.locator('[data-d06-child]').count(),2);
    await p.evaluate(e=>d06.answer(e),answers.p_missing);
    await p.locator('#pRouteRetry').click();
    assert.equal(await p.locator('#pRouteNoContent').count(),0);
    assert.equal(await p.locator('[data-selected-child="Testp_missing"]').count(),1);
  });
  test('D-06 R02 '+lang+' · legacy evaluation URL also closes immediately after removal',async t=>{
    const p=await page(t,lang,'#eltern/evaluations');
    await p.locator('[data-eval-action="open"]').click();
    await p.locator('[name=title]').fill('Synthetic draft');
    assert.deepEqual((await current(p))[2],['p_alt0','Synthetic draft']);
    await p.evaluate(()=>{d06.block('p_alt0');d06.redraw()});
    assert.equal(await p.locator('[name=title]').count(),0);
    assert.doesNotMatch(await p.locator('#aboutBody').innerText(),/Testp_alt0|Synthetic draft/);
    assert.match(await p.locator('#pRouteUnavailable').innerText(),/BQ-2007/);
    assert.deepEqual(await current(p),['#eltern/evaluations?kind=p_alt0','pRouteUnavailable',['p_alt0','Synthetic draft']]);
  });
  test('D-06 R02 '+lang+' · distinguish a valid initialization from cached or invalid names',async t=>{
    const p=await page(t,lang,'#eltern?kind=p_missing');
    assert.equal(await p.locator('#pRouteNoContent').count(),1);
    const profile=newEvent({type:'profile_set',payload:{field:'name',value:'Synthetic'},author:'p_demo',device:'d_test1',
      at:'2026-12-17T10:00:00Z'},{rand:n=>new Uint8Array(n).fill(5)});
    assert.deepEqual(checkEvent(profile),[]);
    for(const events of [[],[{...profile,v:999}],[{...profile,payload:{field:'emoji',value:'🦊'}}]]){
      await p.evaluate(events=>d06.legacy(events),events);
      await p.locator('#pRouteRetry').click();
      assert.equal(await p.locator('#pRouteNoContent').count(),1);
    }
    await p.evaluate(e=>d06.legacy([e]),profile);
    await p.locator('#pRouteRetry').click();
    assert.equal(await p.locator('[data-selected-child="Testp_missing"]').count(),1);
  });
  test('D-06 A01-04 '+lang+' · 320 × 650 keyboard ring including offset',async t=>{
    const p=await page(t,lang,'#eltern?kind=p_missing');
    assert.equal(await p.locator('[data-d06-child]').count(),2);
    await p.keyboard.press('Tab');
    assert.equal((await current(p))[1],'pRouteHelp');
    await p.keyboard.press('Enter');
    const measure=await p.locator(issue+' > summary').evaluate(e=>{
      const r=e.getBoundingClientRect(),s=getComputedStyle(e),pad=parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset);
      return {keyboard:e===document.activeElement&&e.matches(':focus-visible'),pad,
        space:Math.min(r.top,r.left,innerHeight-r.bottom,innerWidth-r.right)};
    });
    t.diagnostic(JSON.stringify(measure));
    assert.ok(measure.keyboard&&measure.pad>0&&measure.space>=measure.pad);
  });
  test('D-06 A01-05 '+lang+' · instructions match actual Back and retry controls',async t=>{
    const p=await page(t,lang,'#eltern?kind=p_missing');
    const retry=await p.locator('#pRouteRetry').innerText();
    await p.locator('#pRouteHelp').click();
    const back=await p.locator('#pHelpBack').innerText();
    const text=await p.locator(issue).innerText();
    const first=text.indexOf(back.replace(/^‹\s*/,''));
    assert.ok(first>=0&&text.indexOf(retry)>first,text);
    assert.equal(await p.locator('#pRouteRetry').count(),0);
    await p.locator('#pHelpBack').click();
    await p.locator('#pRouteRetry').click();
    assert.match(await p.locator('#pRouteNoContent').innerText(),lang==='de'?/Erneut geprüft/:/Checked again/);
  });
}
