// Phase 1. Observe the actual controller, including storage writes, without adding an app debug API.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {modern,register} from './paket3-schritt2-hilfen.mjs';

function instrument(html){
  return html.replace('kontoStatus.timer=setTimeout(()=>{','kontoStatus.timer=setTimeout(window.syncTest.tick=()=>{')
    .replace('function kontoAbgleich(', `
    window.syncTest = {
      status:()=>({...kontoStatus}), idle:()=>!kontoLauf,
      start:()=>kontoAbgleich(), changed:kontoNeuEintrag,
      passes:0, inject:null, hold:null, late:null,
      dropCurrent:()=>kontoOffen.delete(kontoIch().kennung),
      triggerTimer:()=>{clearTimeout(kontoStatus.timer);syncTest.tick();}
    };
    const syncOriginal=anmAbgleich;
    anmAbgleich=async options=>{
      const test=window.syncTest;
      test.passes++;
      const result=await syncOriginal(options);
      if(test.inject)test.inject(result);
      if(test.hold){
        const delay=test.hold;test.hold=null;
        await delay();
        try {options.ablage.setItem('test-late','1');test.late=true;}catch{test.late=false;}
      }
      return result;
    };
    function kontoAbgleich(`);
}
const fixture=t=>modern(t,{decorate:instrument});

test('SYNC-001 · time requires the current complete report, including empty family and all child areas',async t=>{
  const {page}=await modern(t,{decorate:instrument,onParentReady:async({page})=>{
    assert.equal(await page.evaluate(()=>__step2.profiles().length===0&&syncTest.status().letzter>0),true);
  }});
  const changes=await page.evaluate(async()=>{
    const result={};
    for(const fault of ['missing','withheld','oldKey','pending','skipped','rejected','unknown','empty']){
      const before=syncTest.status().letzter;
      syncTest.inject=r=>{
        const areas=r.bericht.bereiche;
        const key=Object.keys(areas).find(k=>k.startsWith('schule:'));
        const b=areas[key];
        if(fault==='missing')delete areas[key];
        if(fault==='withheld')b.zurueckgehalten=1;
        if(fault==='oldKey')b.veraltet=true;
        if(fault==='pending')b.vollstaendig=false;
        if(fault==='skipped')b.ausgelassen=true;
        if(fault==='rejected')r.bericht.verworfen.push({bereich:key,grund:'unterschrift',kennung:'synthetic/1',id:'synthetic'});
        if(fault==='unknown')b.ohneSchluessel=1;
        if(fault==='empty'&&!b.leer)throw Error('expected authenticated empty school area');
      };
      await syncTest.start();
      result[fault]=syncTest.status().letzter>before;
    }
    syncTest.inject=null;
    return result;
  });
  assert.deepEqual(changes,{missing:false,withheld:false,oldKey:false,pending:false,skipped:false,rejected:false,unknown:false,empty:true});
});

test('SYNC-001 · overlapping wakeups share a pass, new work gets exactly one follow-up',async t=>{
  const {page}=await fixture(t);
  const runs=await page.evaluate(async()=>{
    const counts=[];
    for(const dirty of [false,true]){
      const n=syncTest.passes;
      syncTest.triggerTimer();
      if(dirty)syncTest.changed();
      document.dispatchEvent(new Event('visibilitychange'));
      document.dispatchEvent(new Event('visibilitychange'));
      await syncTest.start();
      counts.push(syncTest.passes-n);
    }
    return counts;
  });
  assert.deepEqual(runs,[1,2]);
});

test('SYNC-001 · a rate limit suppresses retries, one automatic wakeup at expiry',async t=>{
  const {page,storage}=await fixture(t);
  let requests=0;
  await page.route(storage.basis+'/**',route=>{
    if(++requests===1)return route.fulfill({status:429,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Expose-Headers':'Retry-After','Retry-After':'2'},json:{}});
    return route.continue();
  });
  const result=await page.evaluate(async()=>{
    await syncTest.start();
    const before=syncTest.passes;
    await syncTest.start();
    document.dispatchEvent(new Event('visibilitychange'));
    return [syncTest.status().fehler,before];
  });
  assert.deepEqual([result[0],requests],['limit',1]);
  await page.waitForFunction(n=>syncTest.passes>n&&syncTest.idle(),result[1],{timeout:6000});
  assert.deepEqual(await page.evaluate(()=>[syncTest.passes,syncTest.status().fehler]),[result[1]+1,null]);
});

test('SYNC-001 · logout revokes even a late background producer’s write capability',async t=>{
  const {page}=await fixture(t);
  await page.evaluate(()=>{
    syncTest.hold=()=>new Promise(resolve=>syncTest.release=resolve);
    syncTest.task=syncTest.start();
  });
  await page.waitForFunction(()=>!!syncTest.release);
  const result=await page.evaluate(async()=>{
    await __step2.parentAbmelden();
    syncTest.release();
    await syncTest.task;
    return [localStorage.getItem('test-late'),!!__step2.notice(),__p3.parent()];
  });
  assert.deepEqual(result,[null,false,false]);
});

test('SYNC-001 · an inaccessible repository cannot remove a known account, its family or keys',async t=>{
  const {page,storage}=await fixture(t);
  const snapshot=()=>page.evaluate(()=>[__p3.openKeys().length,__p3.parent(),__step2.profiles().length,syncTest.status().letzter]);
  const before=await snapshot();
  await page.route(storage.basis+'/**',r=>r.fulfill({status:404,json:{}}));
  await page.evaluate(()=>syncTest.start());
  assert.deepEqual(await snapshot(),before);
});

test('SYNC-001 · an active retry blocks a second click, expiry allows a new attempt and denies the late writer',async t=>{
  const {page}=await fixture(t);
  await page.evaluate(async()=>{
    syncTest.inject=r=>{r.bericht.bereiche[Object.keys(r.bericht.bereiche)[0]].fehler='ungueltig';};
    await __step2.loading().start();
    syncTest.inject=null;
  });
  const button=page.locator('[data-parent-load-retry]');
  await button.waitFor();
  const now=await page.evaluate(()=>Date.now());
  await page.clock.install({time:new Date(now)});
  await page.clock.pauseAt(new Date(now+100));
  const baseline=await page.evaluate(()=>{
    const test=syncTest;
    test.first=document.querySelector('[data-parent-load-retry]');
    test.arrived=new Promise(resolve=>{
      test.hold=()=>new Promise(release=>{test.release=release;resolve();});
    });
    test.startTime=Date.now();
    return {passes:test.passes,time:test.status().letzter};
  });
  const state=()=>page.evaluate(()=>{
    const test=syncTest,notice=__step2.notice();
    return {elapsed:Date.now()-test.startTime,passes:test.passes,loading:__step2.loading().state.state,
      notice:notice?.state,reason:notice?.reason,active:!!document.querySelector('[data-parent-work]'),
      retry:!!document.querySelector('[data-parent-load-retry]'),stand:test.status().stand,
      time:test.status().letzter,late:test.late};
  });
  // Never ask Playwright to wait for a new button while testing the first one.
  await button.evaluate(b=>b.click());
  await page.evaluate(()=>syncTest.arrived);
  const running=await state();
  assert.deepEqual(running,{elapsed:0,passes:baseline.passes+1,loading:'loading',notice:'loading',
    reason:undefined,active:true,retry:false,stand:'laeuft',time:baseline.time,late:null});
  assert.equal(await page.evaluate(()=>syncTest.first.isConnected),false);
  await page.evaluate(()=>syncTest.first.click());
  await page.clock.fastForward(14999);
  assert.deepEqual(await state(),{...running,elapsed:14999});
  await page.clock.fastForward(1);
  const expired=await state();
  assert.deepEqual(expired,{...running,elapsed:15000,loading:'error',notice:'error',reason:'frist',
    active:false,retry:true,stand:'teilweise'});
  await button.evaluate(b=>b.click());
  await page.waitForFunction(()=>syncTest.idle()&&__step2.notice()===null);
  const success=await state();
  assert.ok(success.time>baseline.time);
  assert.deepEqual(success,{...expired,passes:running.passes+1,loading:'ready',notice:undefined,
    reason:undefined,retry:false,stand:'bestaetigt',time:success.time});
  const visible=()=>page.evaluate(()=>[document.querySelector('#kSync').innerText,
    document.querySelector('#parentConfirmed').textContent,!!document.querySelector('[data-parent-load-notice]')]);
  const header=await visible();
  await page.evaluate(()=>syncTest.release());
  await page.waitForFunction(()=>syncTest.late!==null);
  assert.deepEqual(await state(),{...success,late:false});
  assert.equal(await page.evaluate(()=>localStorage.getItem('test-late')),null);
  assert.deepEqual(await visible(),header);
});

test('SYNC-001 · another parent owns the screen and timestamp after account switch',async t=>{
  const f=await fixture(t),{page}=f,other=await f.newDevice();
  await other.page.goto(f.otherLink);
  const password=await register(other.page);
  await other.page.locator('#recGo').click();
  await other.page.locator('#welcomeGo').click();
  await other.page.waitForSelector('#pMenu,#parentClose');
  await page.evaluate(()=>{
    syncTest.hold=()=>new Promise(resolve=>syncTest.release=resolve);
    syncTest.task=syncTest.start();
  });
  await page.waitForFunction(()=>!!syncTest.release);
  await page.evaluate(async pw=>{await __p3.loginAs('other-parent',pw);},password);
  await page.waitForFunction(()=>__p3.account()?.user==='other-parent'&&syncTest.idle()&&syncTest.status().stand==='bestaetigt');
  const success=await page.evaluate(()=>{const n=syncTest.status().letzter;syncTest.release();return n;});
  await page.waitForFunction(()=>syncTest.late!==null);
  assert.deepEqual(await page.evaluate(()=>[syncTest.late,syncTest.status().letzter,!!__step2.notice(),__step2.profiles().length]),[false,success,false,0]);
  const scope=await page.evaluate(async()=>{
    const previous=syncTest.status().letzter;
    syncTest.inject=r=>{r.bericht.bereiche['schule:foreign']={ok:false,fehler:'ungueltig'};};
    await syncTest.start();
    const before=syncTest.status().letzter;
    syncTest.dropCurrent();
    await syncTest.start();
    return [before>previous,syncTest.status().letzter===before,syncTest.status().fehler,!!__step2.notice()];
  });
  assert.deepEqual(scope,[true,true,'zugang',true]);
});
