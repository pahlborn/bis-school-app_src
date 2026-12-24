// #433. Local, encrypted synthetic accounts. Faults affect only the designated
// storage keys. Record identities in the browser, never in the test report.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {modern} from './paket3-schritt2-hilfen.mjs';
import {elternMenueAktion,frageBeantworten} from './app-hilfen.mjs';

const decorate=html=>html.replace(/\}\)\(\);\s*<\/script>/,()=>`
  window.correction={
    storedName:kontoEigenerName,
    status:()=>({...kontoStatus}), profileReady:kontoProfilSchreibbereit,
    change:()=>{pendingUpdate='synthetic';},home:()=>show('home'),
    pending:()=>pendingUpdate,
    switchChild(){
      const original=childNs,actor=eventWho;
      childNs=()=>'synthetic-other';
      eventWho=()=>({person:'synthetic-other',role:'child'});
      this.restore=()=>{childNs=original;eventWho=actor;show('home');};
      show('home');
    },
    block(kind){
      const pre=evPre(),person=eventWho().person,original=Storage.prototype.setItem;
      const profile=kind==='profile',keys=profile?['bq2_personEvents']:[pre+'events',evPendingKey(pre)];
      const events=raw=>profile?JSON.parse(raw||'{}')[person]||[]:JSON.parse(raw||'[]');
      const matches=e=>profile?e.type==='person_set'&&e.payload.field==='displayName'&&e.payload.value==='Synthetic change':e.type==='answer';
      const attempts=new Set();
      this.count=()=>keys.flatMap(k=>events(localStorage.getItem(k))).filter(matches).length;
      this.sample=()=>({attempts:attempts.size,count:this.count(),same:keys.flatMap(k=>events(localStorage.getItem(k))).filter(matches).every(e=>attempts.has(e.id))});
      this.release=()=>{Storage.prototype.setItem=original;};
      Storage.prototype.setItem=function(k,v){
        if(this===window.localStorage&&keys.includes(k)){
          for(const e of events(v))if(matches(e))attempts.add(e.id);
          throw new DOMException('Synthetic storage limit','QuotaExceededError');
        }
        return original.call(this,k,v);
      };
      this.verify=()=>{const ids=[...attempts];return {keys,person,ids};};
    }
  };
})();</script>`);

async function profile(p){
  await p.locator('#pMenu').click();
  await p.locator('#kMeinProfil').click();await p.locator('#kPersonal').click();
  await p.locator('#kDisplayName').waitFor();
  await p.waitForFunction(()=>correction.profileReady());
}

for(const de of [true,false])test('A1 · '+(de?'DE':'EN-US')+' · a storage failure survives sync, retry keeps the original event, reload shows the name',async t=>{
  const {page:p,errors}=await modern(t,{raw:true,decorate});
  if(!de)await elternMenueAktion(p,'.phdr [data-plang="en"]');
  await p.evaluate(()=>__step2.kontoAbgleich());
  await profile(p);
  const input=p.locator('#kDisplayName'),button=p.locator('#kMeinProfilForm [type="submit"]');
  const status=p.locator('#kDisplayStatus'),header=p.locator('#kSync');
  assert.equal(await p.locator('#kOwnName').count(),0);
  const name=await p.evaluate(()=>correction.storedName());
  assert.equal(await input.inputValue(),name);
  const previousStatus=await header.locator('[data-sync-line]').innerText();
  assert.match(previousStatus,de?/^Zuletzt synchronisiert um /:/^Last synced at /);
  const last=await p.evaluate(()=>{correction.block('profile');return correction.status().letzter;});
  assert.ok(last>0);
  await input.fill('Synthetic change');
  await button.click();
  const observe=async()=>({
    error: (de?/nicht speichern/:/couldn.t save/).test(await status.textContent()),
    warning:(de?/Anzeigenamen nicht gespeichert/:/Display name change not saved/).test(await header.textContent()),
    noSuccess:!/(Auf diesem Gerät gespeichert|Saved on this device|Zuletzt geprüft|Last checked)/.test(await header.textContent()),
    previousSuccess:(await header.locator('[data-sync-line]').innerText()).split(' · ').filter(part=>/^(Zuletzt synchronisiert|Last synced) /.test(part)).join('')===previousStatus,
    unchanged:(await p.evaluate(()=>correction.storedName()))===name&&await p.locator('#kOwnName').count()===0,
    value:(await input.inputValue())==='Synthetic change',
    time:(await p.evaluate(()=>correction.status().letzter))===last,
    ...await p.evaluate(()=>correction.sample())
  });
  const first=await observe();
  await p.evaluate(async()=>{correction.release();await __step2.kontoAbgleich();});
  const after=await observe();
  assert.equal(await p.evaluate(()=>correction.status().fehler),null,'complete transport');
  assert.equal(await p.locator('#parentConfirmed').textContent(),'');
  // Even a full foreground recovery must distinguish transport from the draft.
  await p.evaluate(()=>__step2.loading().start());
  assert.equal(await p.evaluate(()=>__step2.loading().state.state),'ready');
  assert.equal(await p.locator('#parentConfirmed').textContent(),'');
  assert.deepEqual(await observe(),after);
  await button.click();
  const stored=await p.evaluate(()=>correction.sample());
  const info=await p.evaluate(()=>correction.verify());
  const saved=await status.textContent();
  await p.evaluate(()=>__step2.kontoAbgleich());
  const renewed=await p.evaluate(()=>correction.status().letzter);
  await p.reload();
  await p.waitForSelector('#pMenu');
  if(!await input.isVisible())await profile(p);
  const persisted=await p.evaluate(({person,keys,ids})=>{
    const log=JSON.parse(localStorage.getItem(keys[0])||'{}')[person]||[];
    const edits=log.filter(e=>e.type==='person_set'&&e.payload.field==='displayName'&&e.payload.value==='Synthetic change');
    return [edits.length,edits.filter(e=>ids.includes(e.id)).length];
  },info);
  assert.equal(await p.evaluate(()=>correction.storedName()),'Synthetic change');
  assert.equal(await p.locator('#kOwnName').count(),0);
  const result={first,after,stored,persisted,recovered:renewed>last&&saved===(de?'Gespeichert.':'Saved.'),reload:await input.inputValue()==='Synthetic change'};
  t.diagnostic(JSON.stringify(result));
  const failed={error:true,warning:true,noSuccess:true,previousSuccess:true,unchanged:true,value:true,time:true,attempts:1,count:0,same:true};
  assert.deepEqual(result,{first:failed,after:failed,stored:{attempts:1,count:1,same:true},persisted:[1,1],recovered:true,reload:true});
  assert.deepEqual(errors,[]);
});

test('A2 · an unsaved answer holds the update through home and a child switch, then survives the real navigation exactly once',async t=>{
  const {K:{page:p,errors}}=await modern(t,{raw:true,decorate});
  if(await p.locator('#greetSkip').isVisible())await p.locator('#greetSkip').click();
  const q=await p.evaluate(()=>{
    __step2.startRound('numbers');
    const s=__step2.roundState();
    correction.block('answer');
    return s.round[s.idx];
  });
  await frageBeantworten(p,q);
  const retry=p.locator('[data-answer-retry] + button');
  await retry.waitFor();
  const info=await p.evaluate(()=>{
    correction.release();
    correction.change();
    const info=correction.verify();
    correction.home();
    return {...info,held:sessionStorage.getItem('bqUpdateTo')!=='synthetic'};
  });
  // sessionStorage records a navigation attempt synchronously, before replace().
  const guard=info.held;
  t.diagnostic(JSON.stringify({blocked:guard,answers:info.ids.length}));
  assert.equal(guard,true,'open answer must hold the update');
  assert.equal(info.ids.length,1);
  await retry.waitFor({state:'visible'});
  await p.evaluate(()=>correction.switchChild());
  assert.deepEqual(await p.evaluate(()=>[correction.pending(),!!document.querySelector('[data-answer-retry]'),sessionStorage.getItem('bqUpdateTo')]),['synthetic',false,null]);
  // The greeting records a day_flag. Close it in its own namespace so it
  // cannot flush the first child's answer as a side effect of returning.
  if(await p.locator('#greetSkip').isVisible())await p.locator('#greetSkip').click();
  await p.evaluate(()=>correction.restore());
  assert.equal(await retry.isVisible(),true);
  assert.equal(await p.evaluate(()=>correction.count()),0,'the retry must still have work to do');
  await Promise.all([p.waitForURL(/\?v=synthetic/),retry.click()]);
  await p.waitForSelector('#home:not([hidden])');
  const found=await p.evaluate(({keys,ids})=>{
    const a=keys.flatMap(k=>JSON.parse(localStorage.getItem(k)||'[]')).filter(e=>e.type==='answer');
    return [a.length,a.filter(e=>ids.includes(e.id)).length,!!document.querySelector('[data-answer-retry]')];
  },info);
  assert.deepEqual(found,[1,1,false]);
  assert.deepEqual(errors,[]);
});

test('A2 · without a pending answer an update still opens at home',async t=>{
  const {K:{page:p}}=await modern(t,{raw:true,decorate});
  await Promise.all([p.waitForURL(/\?v=synthetic/),p.evaluate(()=>{
    __step2.startRound('numbers');correction.change();correction.home();
  })]);
  await p.waitForSelector('#home:not([hidden])');
  assert.equal(await p.evaluate(()=>sessionStorage.getItem('bqUpdateTo')),'synthetic');
});

for(const lang of ['de','en'])test('S1 · '+(lang==='de'?'DE':'EN-US')+' · private 503 help has a usable 44 × 44 target and a keyboard retry',async t=>{
  const {page:p,storage,errors}=await modern(t,{contextOptions:{locale:lang==='de'?'de-DE':'en-US',colorScheme:'dark'}});
  await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
  let denied=0,restored=0,block=true;
  await p.route(storage.basis+'/**',async route=>{
    const req=route.request();
    if(req.method()==='GET'&&decodeURIComponent(new URL(req.url()).pathname).includes('/contents/keys/kind:privat:')){
      if(block){
        denied++;
        return route.fulfill({status:503,json:{},headers:{'access-control-allow-origin':'*'}});
      }
      restored++;
    }
    await route.continue().catch(()=>{});
  });
  await p.reload({waitUntil:'domcontentloaded'});
  const notice=p.locator('[data-parent-load-notice]'),help=p.locator('[data-parent-load-help]'),retry=p.locator('[data-parent-load-retry]');
  await retry.waitFor();
  assert.ok(denied>0);
  assert.equal(await help.getAttribute('aria-label'),lang==='de'?'Hilfe zur Synchronisierung öffnen':'Open sync help');
  assert.equal(await help.locator('svg[aria-hidden=true]').count(),1);
  await retry.focus();
  await p.keyboard.press('Tab');
  for(const width of [390,820])for(const font of [16,24]){
    await p.setViewportSize({width,height:width===390?844:1180});
    await p.addStyleTag({content:':root {font-size:'+font+'px !important;--bq-font-size:'+font+'px !important}'});
    await p.evaluate(()=>document.fonts.ready);
    await help.scrollIntoViewIfNeeded();
    const m=await help.evaluate(link=>{
      const r=link.getBoundingClientRect(),box=link.closest('[data-parent-load-notice]');
      const cx=r.x+r.width/2,cy=r.y+r.height/2;
      const hit=(x,y)=>link.contains(document.elementFromPoint(cx+x,cy+y));
      let hits=0;
      for(let y=-21.5;y<=21.5;y++)for(let x=-21.5;x<=21.5;x++)if(hit(x,y))hits++;
      const icon=link.querySelector('svg').getBoundingClientRect();
      return {font:parseFloat(getComputedStyle(link).fontSize),focused:link.matches(':focus-visible'),
        fits:icon.left>=r.left&&icon.right<=r.right&&icon.top>=r.top&&icon.bottom<=r.bottom&&[box,document.documentElement].every(e=>e.scrollWidth<=e.clientWidth),
        size:r.width>=44&&r.height>=44,hits,corners:[-21.99,21.99].every(x=>[-21.99,21.99].every(y=>hit(x,y)))};
    });
    assert.deepEqual(m,{font,focused:true,fits:true,size:true,hits:44*44,corners:true},width+'px / '+font+'px');
  }
  await p.keyboard.press('Shift+Tab');
  assert.equal(await retry.evaluate(e=>e.matches(':focus-visible')),true);
  block=false;
  await p.keyboard.press('Enter');
  await notice.waitFor({state:'detached'});
  await p.waitForFunction(()=>!!document.querySelector('#parentConfirmed')?.innerText.trim());
  // D-01-T02 replaces the previous return to the menu after a successful retry.
  const goal=await p.evaluate(()=>{
    const e=document.activeElement,r=e.getBoundingClientRect(),s=getComputedStyle(e);
    const frame=parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset);
    return {id:e.id,keyboard:e.matches(':focus-visible'),visible:frame>0&&r.top>=frame&&r.bottom+frame<=innerHeight};
  });
  assert.deepEqual(goal,{id:'kSync',keyboard:true,visible:true});
  assert.ok(restored>0);
  assert.deepEqual(errors,[]);
});
