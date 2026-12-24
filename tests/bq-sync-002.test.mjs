// SG-CR-007. Instrument the in-browser product only in the synthetic test build.
// No production debug API, real parent accounts, downloads or native requests.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {setTimeout as wait} from 'node:timers/promises';
import {appServer,browserStarten,elternMenueAktion} from './app-hilfen.mjs';
import {modern} from './paket3-schritt2-hilfen.mjs';
import {retainedActualSync} from './lieferung6-e1-hilfen.mjs';

function instrument(html){
  return html.replace(/\}\)\(\);\s*<\/script>/,()=>`
    window.presentation={
      activity:bqActivity, restore:backupActivity, status:kontoStatus, reason:parentSyncReason,
      stopMic:recStop, mic:recToggle, studio:()=>state.screen='studio',
      async deletion(){
        const previous=kontoLauf, gate=Promise.withResolvers(), epoch=parentEpoch;
        let writes=0;
        kontoLauf=gate.promise;
        try{
          const op={current:()=>epoch===parentEpoch};
          const delayed=kontoLoeschenLauf(op,()=>writes++);
          await kontoLoeschenLauf(op,()=>writes++);
          parentEpoch++;
          gate.resolve();await delayed;
          return [writes,kontoLoeschtGerade];
        }finally{kontoLauf=previous;parentEpoch=epoch;}
      },
      async withdrawal(){
        const previous=kontoBlatt,oldWithdraw=einladungZurueckziehen,original=kontoAbgleich,left=kontoStatus.stand;
        const id='synthetic-withdrawal',gate=Promise.withResolvers(),root=document.createElement('div');
        let writes=0,checks=0;
        root.innerHTML='<button id="kQrWeg"></button><button data-kzurueck="synthetic-withdrawal"></button><p id="kMsg"></p>';
        $('#aboutBody').append(root);
        try{
          einladungZurueckziehen=async()=>{writes++;await gate.promise;throw Object.assign(Error('unknown'),{code:'offline'});};
          kontoAbgleich=async()=>{checks++;kontoStatus.stand='teilweise';return null;};
          kontoBlatt={art:'qr',id};kontoBinden(root);
          root.querySelector('#kQrWeg').click();kontoBlatt=null;
          const other=root.querySelector('[data-kzurueck]');
          kontoBinden(root);
          other.click();
          const inFlight=writes;
          gate.resolve();await new Promise(r=>setTimeout(r,0));
          other.click();await new Promise(r=>setTimeout(r,0));
          return [inFlight,writes,checks,!!root.querySelector('#kMsg button')];
        }finally{
          root.remove();kontoBlatt=previous;kontoAbgleich=original;einladungZurueckziehen=oldWithdraw;kontoStatus.stand=left;
        }
      },
      async invitation(){
        const original=kontoAbgleich, left=kontoStatus.stand;
        const m=document.createElement('span'),btn=document.createElement('button');
        m.id='kMsg';$('#aboutBody').append(m,btn);
        let writes=0,reads=0,partial=1;
        const run=()=>kontoSchritt(btn,op=>kontoEinladen(op,async()=>{
          writes++;return {id:'synthetic-unseen'};
        },{}),null,'invite','synthetic-unseen');
        kontoAbgleich=async()=>{kontoStatus.stand=++reads===partial?'teilweise':'bestaetigt';return {};};
        try{
          await run();
          const before=writes;
          partial=3;
          await run();
          const check=!!m.querySelector('button');
          await run();await run();
          return [before,writes,reads,check,!!$('#kQr')];
        }finally{kontoAbgleich=original;kontoStatus.stand=left;m.remove();btn.remove();}
      },
      answer(){
        const original=Storage.prototype.setItem, pre=evPre();
        Storage.prototype.setItem=function(key,value){
          if([pre+'events',evPendingKey(pre)].includes(key))throw new Error('test quota');
          return original.call(this,key,value);
        };
        const row=n=>({day:dayKey(),skill:'round',level:2,attempt:1,ok:true,qid:'synthetic-answer-'+n,response:'7'});
        const failedIds=()=>evKindZielLog(pre).liste().filter(e=>e.payload?.qid?.startsWith('synthetic-answer-')).map(e=>e.id);
        try{logAttempt(row(1));logAttempt(row(2));}
        finally{Storage.prototype.setItem=original;}
        const btn=$('#feedback').nextElementSibling?.querySelector('button');
        const saved=()=>[evRaw(pre+'events'),evRaw(evPendingKey(pre))].flat().filter(e=>e?.payload?.qid?.startsWith('synthetic-answer-')).map(e=>e.id);
        const before=saved().length,retry=/Noch mal speichern|Try saving again/.test(btn?.textContent);
        const originals=failedIds(),regions=document.querySelectorAll('[data-answer-retry]').length;
        // A second child on the same device must not replace the first child's retry.
        const actor=eventWho,ns=childNs;
        let other,isolated=false;
        try{
          eventWho=()=>({person:'synthetic-other',role:'child'});
          childNs=()=>'synthetic-other';
          answerRetry({id:'synthetic-unwritten'});
          other=$('[data-answer-retry]')?.nextElementSibling;
          btn?.click();
          isolated=!!other&&other!==btn&&!btn.isConnected&&document.querySelectorAll('[data-answer-retry]').length===1;
        }finally{eventWho=actor;childNs=ns;refreshAnswerNotices();}
        other?.click();
        isolated=isolated&&btn.isConnected&&!other?.isConnected&&!saved().length;
        btn?.click();btn?.click();
        const ids=saved();
        return [before,retry,regions,isolated,new Set(originals).size,ids.length,originals.every(id=>ids.includes(id)),!!$('[data-answer-retry]')];
      }
    };
  })();</script>`);
}
async function browserFixture(t){
  const server=await appServer({bauart:'test',anpassen:instrument});
  t.after(()=>server.close());
  const browser=await browserStarten();t.after(()=>browser.close());
  const page=await browser.newPage({viewport:{width:390,height:844}});
  await page.route('**/*',r=>r.request().url().startsWith(server.url)?r.continue():r.abort());
  await page.goto(server.url);
  await page.clock.install({time:new Date('2026-12-12T10:00:00Z')});
  await page.clock.pauseAt(new Date('2026-12-12T10:00:02Z'));
  return page;
}

test('SG-CR-007 · 299/300 ms, 5/15 s, no duplicate status, no artificial delay or stale timer',async t=>{
  const page=await browserFixture(t);
  await page.evaluate(()=>{
    document.body.innerHTML='<button id="trigger">Go</button><span id="feedback"></span>';
    window.begin=(kind,options={})=>window.job=presentation.activity.start(kind,feedback,{busy:trigger,de:false,...options});
    begin('parent').finish();begin('retry');
  });
  const status=page.getByRole('status',{name:'Activity'}),spin=page.locator('[data-bq-spin]');
  assert.equal(await status.count(),1);
  assert.equal(await status.getAttribute('aria-live'),'polite');
  assert.equal(await status.getAttribute('lang'),'en-US');
  assert.equal(await page.locator('#trigger').getAttribute('aria-busy'),'true');
  await page.clock.runFor(299);
  assert.equal(await spin.count(),0);
  await page.clock.runFor(1);
  assert.equal(await spin.count(),1);
  assert.equal(await status.textContent(),'Checking progress again…');
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await spin.evaluate(e=>getComputedStyle(e,'::before').display),'none');
  await page.clock.runFor(4700);
  assert.match(await status.textContent(),/try again later/);
  await page.clock.runFor(10000);
  assert.equal(await spin.count(),0);
  assert.equal(await page.locator('#trigger').getAttribute('aria-busy'),null);
  await page.evaluate(()=>{begin('access',{write:true});});
  await page.clock.runFor(15000);
  assert.match(await status.textContent(),/Check result/);
  await page.evaluate(()=>{begin('login');job.finish();feedback.textContent='Done';});
  await page.clock.runFor(16000);
  assert.equal(await status.textContent(),'Done');
  assert.equal(await spin.count(),0);
});

test('SG-CR-007 · account language arrives during startup without restarting the 300 ms or 5 s timers',async t=>{
  const page=await browserFixture(t);
  await page.evaluate(()=>{
    document.body.innerHTML='<span id="feedback"></span>';
    window.job=presentation.activity.start('parent',feedback,{de:true,deadline:false});
  });
  const status=page.locator('#feedback');
  await page.clock.runFor(280);
  await page.evaluate(()=>job.localize(false,'You can sign out and come back later.'));
  assert.equal(await status.getAttribute('lang'),'en-US');
  assert.match(await status.textContent(),/^Checking your children/);
  await page.clock.runFor(20);
  assert.equal(await status.getAttribute('data-bq-spin'),'parent');
  await page.clock.runFor(4700);
  assert.match(await status.textContent(),/sign out/);
  await page.evaluate(()=>job.localize(true,'Sie können sich abmelden und später zurückkehren.'));
  assert.equal(await status.getAttribute('lang'),'de');
  assert.match(await status.textContent(),/^Wir prüfen.*abmelden/);
  assert.equal(await page.locator('[role=status]').count(),1);
  await page.evaluate(()=>job.finish());
  assert.equal(await status.textContent(),'');
});

test('SG-CR-007 · file progress has a byte denominator, resets on progress and disappears on cancel',async t=>{
  const page=await browserFixture(t);
  await page.evaluate(()=>{
    document.body.innerHTML='<input id="pRestoreFile" type="file"><p id="pBackupMsg"></p>';
    window.job=presentation.restore('file',pRestoreFile,1000);
  });
  await page.clock.runFor(299);
  assert.equal(await page.locator('progress').count(),0);
  await page.clock.runFor(1);
  const bar=page.getByRole('progressbar');
  assert.equal(await bar.count(),1);
  await page.clock.runFor(9000);
  await page.evaluate(()=>{job.progress(640);job.progress(1300);job.progress(50);});
  await page.clock.runFor(6000);
  assert.deepEqual(await bar.evaluate(n=>[n.value,n.max]),[640,1000]);
  assert.equal(await page.locator('[data-bq-spin]').count(),0);
  await page.locator('button').evaluate(n=>n.click());
  assert.equal(await page.locator('#pRestoreFile').isEnabled(),true);
  assert.equal(await bar.count(),0);
  assert.equal(await page.locator('#pBackupMsg').textContent(),'');
});

test('SG-CR-007 · DE/EN-US distinguish reasons and rate limit hides the retry control',async t=>{
  const {page,storage,errors}=await modern(t,{raw:true,decorate:instrument});
  const rows=await page.evaluate(()=>{
    const p=presentation,s=p.status,old={fehler:s.fehler,wartenBis:s.wartenBis};
    const pair=()=>[p.reason(true),p.reason(false)].join(' ');
    try{
      const rows=['frist','dienst','zugang','offline','unvollstaendig'].map(reason=>{s.fehler=reason;return pair();});
      s.wartenBis=Date.now()+60000;rows.push(pair());return rows;
    }finally{Object.assign(s,old);}
  });
  for(const [i,re] of [/zu lange.*too long/,/Dienst.*service/,/Zugriff.*Access/,/Keine Verbindung.*No connection/,/fehlt noch.*still missing/,/ab \d\d:\d\d.*after \d\d:\d\d/].entries())assert.match(rows[i],re);
  await retainedActualSync(page);
  let requests=0;
  await page.route(storage.basis+'/**',route=>{
    requests++;
    return route.fulfill({status:429,json:{},headers:{'Access-Control-Allow-Origin':'*','Access-Control-Expose-Headers':'Retry-After','Retry-After':'60'}});
  });
  await retainedActualSync(page);
  const notice=page.locator('.phdr [data-sync-error="BQ-3001"]');
  await notice.waitFor();
  assert.ok(requests>0);
  assert.equal(await page.evaluate(()=>presentation.status.fehler),'limit');
  assert.equal(await notice.locator('[data-parent-load-retry]').count(),0);
  assert.ok(await notice.locator('[data-parent-load-help]').isVisible());
  assert.match(await notice.locator('[data-sync-reason]').innerText(),/ab \d\d:\d\d erneut|after \d\d:\d\d/);
  assert.deepEqual((await notice.innerText()).match(/BQ-\d{4}/g),['BQ-3001']);assert.match(await notice.locator('[role=status]').innerText(),/^BQ-3001 · \S/);
  assert.deepEqual(errors,[]);
});

test('SG-CR-007 · canceled microphone request releases late stream and leaves recorder usable',async t=>{
  const page=await browserFixture(t);
  const result=await page.evaluate(async()=>{
    document.body.innerHTML='<button id="recBtn"></button><span id="recMsg"></span>';
    presentation.studio();
    let stopped=0;
    const gate=Promise.withResolvers();
    navigator.mediaDevices.getUserMedia=()=>gate.promise;
    const pending=presentation.mic();
    const before=recBtn.disabled;
    presentation.stopMic();
    gate.resolve({getTracks:()=>[{stop(){stopped++;}}]});
    await pending;
    return [before,stopped,recBtn.disabled,recMsg.textContent];
  });
  assert.deepEqual(result,[true,1,false,'']);
});

test('SG-CR-007 · original answer survives quota error, no cross-context deletion or invitation replay',async t=>{
  const {page,K}=await modern(t,{decorate:instrument});
  assert.deepEqual(await K.page.evaluate(()=>presentation.answer()),[0,true,1,true,2,2,true,false]);
  assert.deepEqual(await page.evaluate(()=>presentation.deletion()),[0,false]);
  assert.deepEqual(await page.evaluate(()=>presentation.withdrawal()),[1,1,1,true]);
  assert.deepEqual(await page.evaluate(()=>presentation.invitation()),[0,1,5,true,false]);
});

// Sentinel's two round trips through a malformed required listing. Observe
// effective language, live-region mutations and focus without a screen reader.
for(const de of [true,false])test('SG-CR-007 · '+(de?'DE default':'EN-US')+' · partial result, keyboard retry, single announcement',async t=>{
 const f=await modern(t,{contextOptions:{viewport:{width:390,height:844},reducedMotion:'reduce',locale:'de-DE'}});
 const p=f.page;
 if(!de)await elternMenueAktion(p,'.phdr [data-plang="en"]');
 await p.addInitScript(()=>{
   const timeline=window.sentinelLog={pulses:[],frames:[0,0],stale:[0,0],attempt:-1,done:false};
   document.addEventListener('click',e=>{if(e.target.closest('[data-parent-load-retry]'))timeline.attempt++;},true);
   new MutationObserver(list=>{
    for(const entry of list)if(entry.target.id==='parentConfirmed'){
      for(const node of entry.addedNodes)if(node.textContent.trim())timeline.pulses.push({lang:entry.target.lang,role:entry.target.getAttribute('role'),text:node.textContent});
    }
   }).observe(document,{subtree:true,childList:true});
   const sample=()=>{
     const i=timeline.attempt;
     if(i>=0&&document.querySelector('[data-parent-work]')){
       timeline.frames[i]++;
       if(/Ein Teil des Lernstands fehlt noch|Some progress is still missing/.test(document.querySelector('#aboutBody').innerText))timeline.stale[i]++;
     }
     if(!timeline.done)requestAnimationFrame(sample);
   }; requestAnimationFrame(sample);
 });
 const records=[];
 let stage='start',held=Promise.withResolvers(),malformed=0;
 const gate=()=>held.resolve();t.after(gate);
 await p.route(f.storage.basis+'/**',async r=>{
  const q=r.request(),path=decodeURIComponent(new URL(q.url()).pathname);
  if(q.method()==='GET'&&path.includes('/contents/keys/schule:')){
    const current=stage;
    await held.promise;
    if(current==='start'||current==='retry-invalid'){
      malformed++;
      return r.fulfill({status:200,json:{},headers:{'access-control-allow-origin':'*'}});
    }
  }
  return r.continue();
 });
 async function record(phase){
  const out=await p.evaluate(()=>{
   const q=s=>document.querySelector(s),visible=e=>e&&e.getClientRects().length>0;
   const notice=q('[data-parent-load-notice]'),work=q('[data-parent-work]'),focus=document.activeElement,header=q('#kSync');
   const region=[...document.querySelectorAll('[role=status],[aria-live=polite]')].filter(e=>visible(e)&&e.textContent.trim());
   return {timeline:window.sentinelLog,hero:q('#login .hero h1')?.innerText?.slice(0,32),heroLang:q('#login .hero h1')?.closest('[lang]')?.lang,
    exitLang:q('#parentLoadExit')?.closest('[lang]')?.lang,confirmed:q('#parentConfirmed')?.innerText,langConfirmed:q('#parentConfirmed')?.lang,parentPref:window.__step2?.read('parentLang',null),activeLanguage:document.querySelector('[data-plang]')?.dataset.plang==='en'?'de':'en',focus:focus===document.body?'body':focus.id||[...focus.attributes].find(a=>a.name.startsWith('data-parent-'))?.name||focus.tagName,
    headerTxt:header?.innerText.slice(0,40),headerLive:header?.closest('[role=status],[aria-live]')?.getAttribute('role'),
    noticeStatus:notice?.querySelector('[role=status]')?.innerText,noticeReason:notice?.querySelector('[data-sync-reason]')?.innerText, live:region.map(e=>({area:e.id||e.getAttribute('aria-label'),explicitLang:e.lang,lang:e.closest('[lang]')?.lang,busyParent:!!e.closest('[aria-busy=true]'),text:e.innerText.slice(0,108)})),
    noticeLang:notice?.closest('[lang]')?.lang,
    spinner:[...document.querySelectorAll('[data-bq-spin]')].filter(visible).map(e=>getComputedStyle(e,'::before').display),
    clipped:document.documentElement.scrollWidth>innerWidth,codes:document.body.innerText.match(/BQ-\d{4}/g)||[],code:notice?.dataset.syncError,
    syncBusy:header?.getAttribute('aria-busy')};
  });
  records.push([phase,out]);
 }
 await p.reload({waitUntil:'domcontentloaded'});
 await p.locator('#parentLoadProgress').waitFor({state:'attached'});
 await wait(555);
 await record('start');gate();
 const retry=p.locator('[data-parent-load-retry]');
 await retry.waitFor();await wait(100);await record('invalid');
 for(let i=0;i<20&&!await retry.evaluate(e=>document.activeElement===e);i++)await p.keyboard.press('Tab');
 assert.ok(await retry.evaluate(e=>document.activeElement===e));
 await record('before-enter');
 for(const next of ['retry-invalid','retry-ok']){
  stage=next;held=Promise.withResolvers();
  await p.keyboard.press('Enter');
  await p.locator('[data-parent-work]').waitFor();await wait(420);await record(stage);gate();
  if(next==='retry-invalid')await retry.waitFor();
  else await p.locator('[data-parent-load-notice]').waitFor({state:'detached'});
  await wait(100);await record('after-'+stage);
 }
 await p.evaluate(async()=>{window.sentinelLog.done=true;await window.__step2.kontoAbgleich();});
 await wait(300);await record('after-background');
 const final=records.at(-1)[1];
 assert.ok(malformed>=2);
 assert.equal(final.timeline.pulses.length,1);
 assert.ok(final.timeline.frames.every(n=>n>0));
 assert.ok(final.timeline.stale.every(n=>n===0));
 const messages=records.map(([_,x])=>x);
 assert.ok(messages.every(x=>x.live.every(e=>e.lang===(de?'de':'en-US'))));
 assert.ok(messages.every(x=>x.live.length<=1));
 if(de)assert.equal(messages[0].parentPref,null);
 assert.equal(messages[0].hero,de?'Willkommen bei Big Quest':'Welcome to Big Quest');
 assert.ok(messages[0].live[0].text.includes(de?'Wir prüfen':'Checking'));
  assert.equal(messages[1].noticeReason,de?'Ein Teil des Lernstands fehlt noch.':'Some progress is still missing.');
  assert.match(messages[1].noticeStatus,de?/konnte nicht abgeschlossen werden/:/could not be completed/);
 assert.ok(final.headerTxt.includes(final.timeline.pulses[0].text));
 assert.equal(messages[3].focus,'data-parent-work');
 assert.equal(messages[4].focus,'data-parent-load-retry');
 assert.equal(messages[6].focus,'kSync','D-01-T02 stays in the sync chapter');
 assert.equal(messages[0].exitLang,de?'de':'en-US');
 for(const [phase,x] of records){
   const failed=['invalid','before-enter','after-retry-invalid'].includes(phase);
   const context=(de?'de':'en-US')+' · synthetic parent · '+phase;
   assert.equal(x.clipped,false,context+' · horizontal overflow');
   assert.deepEqual(x.codes,failed?['BQ-3001']:[],context+' · visible errors');
   assert.equal(x.code,failed?'BQ-3001':undefined,context+' · error attribute');
   if(failed)assert.match(x.noticeStatus,/^BQ-3001 · \S/,context);
 }
 assert.ok(messages.every(x=>x.live.every(e=>!e.busyParent)));
 assert.equal(f.errors.length,0);
});

test('SG-CR-007 · visible operations keep a single local indicator, stop at 15 s and accept no late timer',async t=>{
  const page=await browserFixture(t);
  const kinds=['boot','login','sync','child','inviteCheck','setup','invite','withdraw','access','remove',
    'export','backup','file','restore','text','draft','sheet','mic','recording','update'];
  await page.evaluate(()=>{
    document.body.innerHTML='<button id="action">Go</button><span id="task"></span>';
  });
  for(const kind of kinds){
    const write=['setup','invite','withdraw','access','remove','restore','recording'].includes(kind);
    const labels=await page.evaluate(({kind,write})=>{
      const task=document.querySelector('#task'),busy=document.querySelector('#action');
      const quick=presentation.activity.start(kind,task,{de:true,busy,write});
      const german=task.textContent;quick.finish();
      const cleared=task.textContent===''&&!task.hasAttribute('data-bq-spin');
      window.activityUnderTest=presentation.activity.start(kind,task,{de:false,busy,write});
      return [german,task.textContent,cleared];
    },{kind,write});
    assert.ok(labels[0]&&labels[1]&&labels[0]!==labels[1]&&labels[2],kind);
    await page.clock.runFor(301);
    assert.equal(await page.locator('[data-bq-spin]').count(),1,kind);
    await page.clock.runFor(14699);
    assert.equal(await page.locator('[data-bq-spin]').count(),0,kind);
    assert.match(await page.locator('#task').textContent(),write?/Check result/:/Go back/,kind);
    await page.evaluate(()=>activityUnderTest.stop());
  }
});
