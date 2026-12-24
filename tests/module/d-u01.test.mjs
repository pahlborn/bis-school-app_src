// PI 07 · BQ-PI07-E01 · D-U01, real application and local transport only.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {appSandbox} from '../app-sandbox.mjs';
import {styledFixture,inspectPresentation,failures} from '../paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite} from '../app-hilfen.mjs';
import {actualSync,actualRejection} from '../lieferung6-e1-hilfen.mjs';
import {confirmed,cardProperties} from '../d-u01-bestaetigung.mjs';
import {invertDU01Functions,withoutDU01,reviewedN01} from '../d-u01-inversen.mjs';
import {withoutD06,invertD06Functions} from '../d06-inversen.mjs';
import {projectI02} from '../i02-inversen.mjs';
import {moduleEinsetzen} from '../../werkzeug/module.mjs';
import pin from '../fixtures/d-u01-allowance.json' with {type:'json'};

test('#456 · D-U01 exact N01 inverse, including negative controls',()=>{
  const branch=projectI02('index.html',readFileSync(new URL('../../index.html',import.meta.url),'utf8'),499);
  const text=withoutD06('index.html',branch);
  const hash=s=>createHash('sha256').update(s).digest('hex');
  assert.equal(hash(text),pin.after);
  assert.equal(hash(withoutDU01('index.html',text)),pin.before);
  assert.equal(hash(withoutDU01('other',text)),pin.after);
  for(const name of ['kontoAbgleichLauf','parentUpdateKey','paintParentSheets','glanceHTML','assessQuest','standOf']){
    const changed=text.replace('function '+name+'(','function '+name+' (');
    assert.ok(changed!==text&&withoutDU01('index.html',changed)===changed,name);
  }
  const {holen}=appSandbox({anpassen:()=>moduleEinsetzen(branch)});
  for(const [name,{after,range}] of Object.entries(pin.functions)){
    const actual=invertD06Functions({[name]:holen(name+'.toString()')})[name];
    assert.equal(hash(actual),after,name);
    assert.equal(invertDU01Functions({[name]:actual})[name],range?reviewedN01().slice(...range):null,name);
    assert.equal(invertDU01Functions({[name]:actual+' '})[name],actual+' ',name);
  }
});

test('#456 · MENÜ-T01/02 QA-T03/04 · one held selection and actual replacement card',async t=>{
  const f=await styledFixture(t),p=f.page,k=f.K.page;
  await elternSeite(p,'grants');
  await confirmed(p);
  const card=p.locator('[data-focused-setting]');
  const frame=()=>card.evaluate((e,keys)=>{
    const style=getComputedStyle(e),rect=e.getBoundingClientRect();
    if(!e.isConnected||!e.checkVisibility()||!rect.height||!rect.width)throw Error('missing current card');
    return Object.fromEntries(keys.map(k=>[k,style[k]]));
  },cardProperties);
  const old=await card.elementHandle(),expected=await frame();
  const id=await p.evaluate(()=>window.__step2.selectedId());
  const answers=()=>p.evaluate(id=>JSON.parse(localStorage.getItem('bq2_'+id+'__events')||'[]')
    .filter(e=>e.type==='answer').length,id);
  const before=await answers();
  await k.evaluate(()=>window.__step2.eventHook('answer',{day:new Date().toISOString().slice(0,10),
    skill:'numbers',level:2,qid:'synthetic-d-u01',attempt:1,ok:true,help:false,example:false}));
  await actualSync(k);
  const gate=Promise.withResolvers(),pattern=f.storage.basis+'/**';
  const hold=async route=>{await gate.promise;await route.fallback();};
  await p.route(pattern,hold);
  const pending=p.waitForRequest(pattern),exchange=actualSync(p);
  try{
    await pending;
    assert.equal((await p.evaluate(()=>window.__step2.syncRevision())).state,'laeuft');
    assert.equal(await answers(),before);
    await p.locator('#pMenu').click();
    await p.keyboard.press('Tab');await p.keyboard.press('Tab');
    const chosen=await p.locator('#pSettings:focus').elementHandle();
    const history=await p.evaluate(()=>window.history.length);
    gate.resolve();
    await exchange;
    assert.equal((await p.evaluate(()=>window.__step2.syncRevision())).state,'bestaetigt');
    assert.equal(await answers(),before+1);
    assert.equal(await old.evaluate(e=>e.isConnected),false);
    assert.deepEqual(await frame(),expected,'same 21 card properties after replacement');
    assert.equal(await chosen.evaluate(e=>e.isConnected&&document.activeElement===e&&!e.closest('nav').hidden),true);
    assert.equal(await p.evaluate(()=>window.history.length),history);
    await p.keyboard.press('Enter');
    await p.locator('[data-settings-page="child"]').waitFor();
    assert.equal(await p.evaluate(()=>window.history.length),history+1);
  }finally{gate.resolve();await p.unroute(pattern,hold);await old.dispose();}
});

test('#456 · QA-T04/05 D-01-T02 · combined sync notice opens both authorized help articles',async t=>{
  const f=await styledFixture(t),p=f.page;
  await elternSeite(p,'grants');
  await confirmed(p);
  const notice=p.locator('.phdr [data-sync-error="BQ-3001"]'),help=p.locator('#pSyncHelp');
  assert.equal(await help.count(),0);
  const {report}=await actualRejection(f,{format:true});
  assert.equal(report.bericht.verworfen.length,1);
  assert.equal((await p.evaluate(()=>window.__step2.syncRevision())).state,'teilweise');
  assert.equal(await notice.locator('.bq-sync-count').innerText(),'BQ-3002 · 1 Eintrag wurde zurückgewiesen.');
  assert.equal(await notice.locator('[data-parent-load-retry]:enabled').count(),1);
  assert.equal(await notice.locator('.bq-sync-actions > button').count(),2);
  assert.equal(await notice.locator('.bq-sync-actions > button[data-parent-load-retry]:has(svg[aria-hidden=true])').count(),1);
  assert.match(await notice.locator('[role=status]').innerText(),/^BQ-3001 · \S/);
  assert.equal(await notice.locator('a').count(),0,'the notice presents one help action');
  assert.equal(await help.and(p.getByRole('button',{name:'Details und Lösung ›',exact:true})).isVisible(),true);
  const frame=await inspectPresentation(p);
  assert.deepEqual(failures(frame),{targets:[],inline:[],text:[],closed:[],overflow:false,canvas:false});
  const choice=p.locator('[data-sync-help-panel]');
  await help.focus();await p.keyboard.press('Enter');
  assert.ok(await choice.isVisible());
  assert.equal(await p.locator('#pSyncHelpTitle:focus').count(),1);
  await p.keyboard.press('Escape');
  assert.equal(await choice.isVisible(),false);
  assert.equal(await p.locator('#pSyncHelp:focus').count(),1);
  await help.click();
  for(const code of ['BQ-3001','BQ-3002']){
    const option=choice.locator('[data-sync-help-code="'+code+'"]');
    const trigger=await option.getAttribute('id');
    await option.click();
    const issue=p.locator('[data-issue="'+code+'"][open]');
    await issue.waitFor();
    assert.equal(await issue.locator('summary:focus').count(),1);
    if(code==='BQ-3002')assert.match(await issue.locator('[data-sync-current]').innerText(),/Format/);
    await p.locator('#pHelpBack').click();
    await p.locator('#'+trigger+':focus').waitFor();
    assert.ok(await choice.isVisible());
  }
  await choice.locator('[data-sync-help-code="BQ-3002"]').click();
  const issue=p.locator('[data-issue="BQ-3002"][open]');
  await issue.locator('[data-sync-ack]').click();
  assert.equal(await issue.locator('summary:focus').count(),1);
  assert.equal(await choice.isVisible(),false);
  assert.equal(await p.locator('.bq-sync-count').count(),0);
  await confirmed(p);
  assert.equal(await issue.locator('summary:focus').count(),1);
  assert.equal(await help.count(),0);
  assert.deepEqual(f.errors,[]);
});
