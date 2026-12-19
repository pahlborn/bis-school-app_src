import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const [base,name]=process.argv.slice(2);
const sha=data=>createHash('sha256').update(Buffer.isBuffer(data)?data:JSON.stringify(data)).digest('hex');
const load=path=>import(pathToFileURL(resolve(base,path)));
const {appServer,browserStarten}=await load('tests/app-hilfen.mjs');
const {anmEinladungslink}=await load('src/module/anmeldung.mjs');
const {githubSpeicher}=await load('src/module/github.mjs');
const {family,repo,inspect,complete}=await load('tests/bq-sync-001-hilfen.mjs');
const file=fs.openSync(name+'.jsonl','wx'),time=()=>new Date().toISOString();
const log=row=>fs.writeSync(file,JSON.stringify({at:time(),...row})+'\n');
const started=Date.now(),pin=fs.readFileSync(join(base,'commit'),'utf8').trim();
const frozen=()=>{
 execFileSync('sha256sum',['--check','--quiet','paths.sha256'],{cwd:base});
 return sha(fs.readFileSync(join(base,'paths.sha256')));
};
const start=frozen();
assert.equal(pin,'b189a8e51f0d7e352d37032bd6920dbaf105e973');
assert.equal(start,'f9809eeaefaa45bb973a2e7f44622513b249536464bc3d7a9048df884841f432');
let app,browser,local,gate,phase='setup',errors=0;
try{
 log({pin,start,node:process.version,script:sha(fs.readFileSync(fileURLToPath(import.meta.url))),synthetic:true});
 const data=await family(),created=await data.makeServer();local=created.local;
 created.apply(data.base);
 const cfg=JSON.stringify({art:'github',repo,wurzel:'',basis:local.basis});
 app=await appServer({bauart:'test',anpassen:html=>html.replace('/*BQ_SPEICHER*/null',()=>cfg)
   .replace('if(r.ok && KONTO_UI) kontoNeuEintrag();',()=> 'if(r.ok && KONTO_UI){window.qaChanges.push([type,payload?.field,kontoStatus.stand]);kontoNeuEintrag();}')
   .replace('function kontoAbgleich(',()=> 'window.qaChanges=[];window.bqFrames=()=>({});window.bqStatus=()=>({last:kontoStatus.letzter,error:kontoStatus.fehler,busy:!!kontoLauf,state:kontoStatus.stand,changes:window.qaChanges,new:kontoStatus.neu});function kontoAbgleich(')});
 browser=await browserStarten();
 const ctx=await browser.newContext({locale:'en-US',timezoneId:'UTC',serviceWorkers:'block',viewport:{width:820,height:1100}});
 const page=await ctx.newPage();page.setDefaultTimeout(16000);
 const loc=s=>page.locator(s);
 const clock=Date.now();
 await page.clock.setFixedTime(new Date(clock));
 const responses={};
 let held=0;
 page.on('pageerror',()=>errors++);
 page.on('response',x=>{if(new URL(x.url()).origin===local.basis&&x.request().method()==='GET')responses[x.status()]=(responses[x.status()]||0)+1;});
 await ctx.route('**/*',async r=>{
  const u=new URL(r.request().url());
  if(u.origin===new URL(app.url).origin)return r.continue();
  if(u.origin!==local.basis)return r.abort();
  if(r.request().method()==='OPTIONS')return r.continue();
  const parked=gate;
  if(parked&&r.request().method()==='GET'){held++;await parked.promise;}
  if(phase==='unauthorized'){
    const headers=r.request().headers();delete headers.authorization;
    return r.continue({headers});
  }
  return r.continue();
 });
 const snap=async (label,expected)=>{
  const checked=await inspect(page,data,expected);
  const state=await page.evaluate(kids=>{
    const visible=s=>!!document.querySelector(s)?.getClientRects().length;
    const values=kids.map(k=>JSON.parse(Storage.prototype.getItem.call(localStorage,'bq2_'+k+'__events')||'[]').map(e=>e.id).sort());
    return {ui:document.querySelector('#kSync')?.innerText||'',menu:visible('#pMenu'),reconnect:visible('#kTokenNeu'),
      retry:visible('[data-parent-load-retry]'),link:visible('[data-sync-details]'),details:document.querySelectorAll('[data-sync-current]').length,
      clock:Date.now(),status:window.bqStatus(),archive:JSON.parse(localStorage.getItem('bq_abgleichVerworfen')||'[]').map(v=>v.grund),values};
  },data.kids);
  const {values,...rest}=state;
  const ids=sha(values);
  log({phase,label,held,errors,responses,ids,wanted:sha(expected.known.flat().map(x=>x.id)),...rest,...checked});
  assert.equal(errors,0);
  return {...rest,...checked,ids};
 };
 const done=()=>page.waitForFunction(()=>window.bqStatus().busy===false);
 const trigger=async()=>{
  for(const key of Object.keys(responses))delete responses[key];
  await page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
 };
 const release=()=>{gate.resolve();gate=null;};
 const pause=async(expected,previous)=>{
   held=0;gate=Promise.withResolvers();
   await Promise.all([page.waitForRequest(r=>new URL(r.url()).origin===local.basis&&r.method()==='GET',{timeout:5000}),trigger()]);
   await page.waitForFunction(()=>window.bqStatus().busy&&document.querySelector('#kSync')?.textContent.includes('Syncing data'));
   const state=await snap('pending',expected);
   assert.ok(held>0&&state.menu&&!state.displayed&&!state.reconnect&&!state.link);
   assert.equal(state.ids,previous.ids);assert.equal(state.seq,previous.seq);
   assert.equal(state.status.last,previous.status.last);
   return state;
 };
 log({browser:browser.version(),clock,expectedBase:sha(data.base.known),expectedFresh:sha(data.fresh.known)});
 await page.goto(anmEinladungslink(app.url,{zugang:data.token})).catch(()=>{throw Error('Local navigation failed');});
 await loc('#roleAdult').click();await loc('#loginUser').fill(data.login);await loc('#loginPw').fill(data.password);await loc('#loginGo').click();
 await loc('#pMenu').waitFor();
 await page.waitForFunction(()=>window.bqStatus().last&&!window.bqStatus().busy&&!document.querySelector('[data-parent-load-notice]'));
 const init=await snap('initial',data.base);complete(init);
 phase='verify';
 await trigger();await done();
 const baseline=await snap('base',data.base);complete(baseline);
 assert.equal(baseline.status.state,'bestaetigt');assert.equal(baseline.ids,init.ids);assert.ok(baseline.seq>init.seq);
 created.apply(data.fresh,data.base);
 phase='unauthorized';
 await page.clock.setFixedTime(new Date(clock+60000));
 await pause(data.base,baseline);release();await done();
 const rejected=await snap('401',data.base);
 assert.ok(responses[401]>0&&rejected.error==='zugang'&&rejected.reconnect&&rejected.ui.includes('Sync failed'));
 assert.equal(rejected.ids,baseline.ids);assert.equal(rejected.status.last,baseline.status.last);
 phase='valid';
 await page.clock.setFixedTime(new Date(clock+120000));
 await pause(data.base,rejected);release();await done();
 const fresh=await snap('accepted',data.fresh);complete(fresh);
 assert.equal(fresh.status.state,'bestaetigt');assert.ok(fresh.status.last>baseline.status.last&&fresh.seq>baseline.seq&&fresh.ids!==baseline.ids&&responses[200]>0);
 phase='bad-packet';
 const d='d_SyntheticCurrentReport',sender=githubSpeicher({repo,token:data.token,basis:local.basis}).geraet(d);
 await sender.put('kind:lern:'+data.kids[0],d,{nr:1,inhalt:{v:0}});
 await page.clock.setFixedTime(new Date(clock+180000));
 await pause(data.fresh,fresh);release();await done();
 const refused=await snap('rejected-event',data.fresh);
 assert.equal(refused.ids,fresh.ids);assert.equal(refused.rejected,1);
 assert.ok(refused.link&&refused.ui.includes('1 current rejection')&&refused.archive.length===1);
 await loc('[data-sync-details]').click();await loc('[data-sync-current]').waitFor();
 const help=await snap('details',data.fresh);
 assert.equal(help.details,1);assert.equal(help.ids,fresh.ids);assert.equal(help.seq,refused.seq);
 phase='clean';
 await page.clock.setFixedTime(new Date(clock+240000));await trigger();
 await page.waitForFunction(seq=>!window.bqStatus().busy&&JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')).folge>seq,help.seq);
 const clean=await snap('history',data.fresh);
 assert.equal(clean.status.state,'bestaetigt');assert.equal(clean.ids,fresh.ids);assert.equal(clean.details,0);assert.equal(clean.rejected,0);assert.deepEqual(clean.archive,help.archive);
 await ctx.close();
 assert.equal(frozen(),start);
 log({exit:0,elapsedMs:Date.now()-started});
}catch(e){
 log({phase,exit:2,elapsedMs:Date.now()-started,error:e.message.slice(0,320),where:e.stack.split('\n').filter(x=>x.includes('.mjs')).slice(-2).map(x=>x.split('/').at(-1))});process.exitCode=2;
}finally{gate?.resolve();await browser?.close();app?.close();await local?.schliessen();}
