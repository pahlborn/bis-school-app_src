// SG-CR-007. Instrument the in-browser product only in the synthetic test build.
// No production debug API, real parent accounts, downloads or native requests.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {appServer,browserStarten} from './app-hilfen.mjs';
import {modern} from './paket3-schritt2-hilfen.mjs';

function instrument(html){
  return html.replace(/\}\)\(\);\s*<\/script>/,()=>`
    window.presentation={
      activity:bqActivity, restore:backupActivity, status:kontoStatus, reason:parentSyncReason,
      notice:()=>{parentAccess=true;parentLoadNotice={state:'error'};return parentLoadingHTML();},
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
        try{logAttempt({day:dayKey(),skill:'round',level:2,attempt:1,ok:true,qid:'synthetic-answer',response:'7'});}
        finally{Storage.prototype.setItem=original;}
        const btn=$('#feedback').nextElementSibling?.querySelector('button');
        const count=()=>[evRaw(pre+'events'),evRaw(evPendingKey(pre))].flat().filter(e=>e?.payload?.qid==='synthetic-answer').length;
        const before=count(),retry=/Noch mal speichern|Try saving again/.test(btn?.textContent);
        btn?.click();btn?.click();
        return [before,retry,count()];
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
  const page=await browserFixture(t);
  const result=await page.evaluate(()=>{
    const p=presentation,s=p.status;
    const pair=()=>[p.reason(true),p.reason(false)].join(' ');
    const rows=['frist','dienst','zugang','offline','unvollstaendig'].map(x=>{s.fehler=x;return pair();});
    s.wartenBis=Date.now()+60000;rows.push(pair());
    const html=p.notice(),summary=document.createElement('div');summary.innerHTML=html;
    return {rows,action:!!summary.querySelector('button'),code:summary.firstElementChild.dataset.syncError,visible:summary.textContent};
  });
  for(const [i,re] of [/zu lange.*too long/,/Dienst.*service/,/Zugriff.*Access/,/Keine Verbindung.*No connection/,/fehlt noch.*still missing/,/ab \d\d:\d\d.*after \d\d:\d\d/].entries())assert.match(result.rows[i],re);
  assert.equal(result.action,false);
  assert.equal(result.code,'BQ-3001');assert.doesNotMatch(result.visible,/BQ-\d{4}/);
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
  assert.deepEqual(await K.page.evaluate(()=>presentation.answer()),[0,true,1]);
  assert.deepEqual(await page.evaluate(()=>presentation.deletion()),[0,false]);
  assert.deepEqual(await page.evaluate(()=>presentation.withdrawal()),[1,1,1,true]);
  assert.deepEqual(await page.evaluate(()=>presentation.invitation()),[0,1,5,true,false]);
});
