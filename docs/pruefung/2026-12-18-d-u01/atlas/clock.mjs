// QA-T02, deliberately advance one synthetic event with the displayed list open.
import test from 'node:test';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const load=p=>import(process.cwd()+'/tests/'+p+'.mjs');
const {styledFixture,root}=await load('paket-s-teil3-schritt1-hilfen');
const {historicalModuleRoot}=await load('ui-korrektur-erhalt-hilfen');
const {elternMenueAktion}=await load('app-hilfen');
const {actualSync}=await load('lieferung6-e1-hilfen');
test('QA-T02 deliberately compare different device revisions',async t=>{
  const rev='e0ada47',moduleRoot=await historicalModuleRoot(t,rev,root);
  const source=execFileSync('git',['show',rev+':index.html'],{encoding:'utf8',maxBuffer:12e6}).replace(/\}\)\(\);\s*<\/script>/,()=>`window.__times=()=>({now:Date.now(),state:kontoStatus.stand,busy:!!kontoLauf,
    expected:kontoZeit(anmGeraete({ablage:localStorage,person:kontoIch().kennung,now:Date.now()})[0].zuletzt),
    dom:document.querySelector('[data-device-time]').textContent});})();</script>`);
  const f=await styledFixture(t,{source,moduleRoot,contextOptions:{timezoneId:'UTC'}}),p=f.page;
  await actualSync(p);
  const time=new Date(Date.now()+120000);
  await p.clock.setFixedTime(time);
  await elternMenueAktion(p,'#pSettings');
  const take=async phase=>{const out=await p.evaluate(()=>__times());console.log(phase,out);return out};
  const before=await take('before');
  const hold=Promise.withResolvers(),pattern=f.storage.basis+'/**';
  const keep=async r=>{await hold.promise;await r.fallback()};
  await p.route(pattern,keep);
  try{
    await p.evaluate(()=>__step2.eventHook('person_set',{field:'parentLang',value:'de'}));
    const pending=p.waitForRequest(pattern),flight=actualSync(p);
    await pending;await take('held');hold.resolve();
    await flight;
    const after=await take('confirmed');
    await p.evaluate(()=>__step2.renderSheets());
    const rebuilt=await take('rebuilt');
    assert.ok(before.dom.includes(before.expected)&&after.dom===before.dom);
    assert.ok(after.expected!==before.expected&&!after.dom.includes(after.expected));
    assert.ok(after.expected===rebuilt.expected&&rebuilt.dom.includes(rebuilt.expected));
  }finally{hold.resolve();await p.unroute(pattern,keep);}
});
