// Externe Sentinel-Probe. Synthetische Zwei-Kind-Familie nach #456 tests/bq-sync-001 und D-01.
import {randomBytes,createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
export const root=resolve(process.env.APP||'/workspace/work/u01/app'),head=process.env.HEAD_QA||'0950d3b49ab1875939fa012a6770863e1f69c7dc';
export const digest=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>execFileSync('git',['--no-optional-locks','-C',root,...args],{encoding:'utf8'}).trim();
export const integrity=()=>{const v={head:git('rev-parse','HEAD'),status:git('status','--porcelain','--untracked-files=no'),html:digest(readFileSync(root+'/index.html')),branch:git('branch','--show-current')};
assert.equal(v.head,head);assert.equal(v.status,'');assert.equal(v.html,process.env.HTML_QA||'b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206');return v};
export const before=integrity();
const load=p=>import(resolve(root,p)),storageRepo='example/synthetic-du01';
const {githubNachbau}=await load('tests/module/github-nachbau.mjs');
const {githubSpeicher}=await load('src/module/github.mjs');
const {startcodeAusstellen,ersteAnmeldung}=await load('src/module/konto.mjs');
const {kindAnlegen,abgleichMitVerbindungen,verbindungen}=await load('src/module/einladung.mjs');
const {newEvent,checkEvent}=await load('src/module/ereignisse.mjs');
const {appServer,browserStarten,elternKindWaehlen,elternSeite}=await load('tests/app-hilfen.mjs');
const {appLesen}=await load('werkzeug/module.mjs'),{appZusammensetzen}=await load('werkzeug/bauen.mjs'),{versionErmitteln}=await load('werkzeug/version.mjs');
const {anmEinladungslink}=await load('src/module/anmeldung.mjs');
export {browserStarten,elternKindWaehlen,elternSeite};
const current=new Date().toISOString().slice(0,10);
const day=ago=>new Date(Date.parse(current+'T12:00Z')-86400000*ago).toISOString().slice(0,10);
const groups=[['words',6,6],['units',6,6],['round',6,4],['combos',6,4],['numbers',4,1],['forces',6,1]];
export async function family(lang,kind) {
 const token=''+randomBytes(26).toString('hex'),password=randomBytes(22).toString('hex')+'!Dc4';
 const login='example.adult',children=['example.pupil.0','example.pupil.1'];
 const server=await githubNachbau({token,repos:[storageRepo]});
 try{
  assert.equal(new URL(server.basis).hostname,'127.0.0.1');
  const db=githubSpeicher({repo:storageRepo,token,basis:server.basis}),tool=db.geraet('d_SyntheticRegister');
  let t=Date.now()-70*86400000,seq=0,currentClock=false;
  const now=()=>currentClock?Date.now():t+=2500;
  const redeem=invite=>ersteAnmeldung({zugang:tool,code:invite.code,passwort:password,now:now()});
  function device(account){
   const mem=new Map(),id='d_Device'+(++seq),zugang=db.geraet(id);
   const ablage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,String(v))};
   const save=(k,v)=>ablage.setItem(k,JSON.stringify(v));
   save('bq2_evDevice',id);
   const childLog=pid=>JSON.parse(ablage.getItem('bq2_'+pid+'__events')||'[]');
   function write(type,payload,pid,at=now()){
    const e=newEvent({type,payload,author:account.kennung,device:id,at:new Date(at).toISOString()});
    assert.deepEqual(checkEvent(e),[]);
    if(type==='person_set'){
     const all=JSON.parse(ablage.getItem('bq2_personEvents')||'{}');
     all[account.kennung]=(all[account.kennung]||[]).concat(e);
     save('bq2_personEvents',all);
    }else save('bq2_'+pid+'__events',childLog(pid).concat(e));
   }
   async function sync(){
    const r=await abgleichMitVerbindungen({ablage,zugang,konten:[account],now:now(),heute:current});
    assert.ok(Object.values(r.bericht.bereiche).every(b=>!b.fehler&&!b.verworfen.length));
   }
   return {zugang,ablage,childLog,write,sync};
  }
  const admin=await redeem(await startcodeAusstellen({zugang:tool,anmeldename:'example.admin',art:'admin',now:now()}));
  const parent=await redeem(await startcodeAusstellen({zugang:tool,aussteller:admin,anmeldename:login,art:'parent',now:now()})),p=device(parent);
  await p.sync();p.write('person_set',{field:'parentLang',value:lang});await p.sync();
  const ids=[],devices=[];
  for(const [i,name] of ['Pupil One','Pupil Two'].entries()){
   const account=await redeem(await kindAnlegen({zugang:p.zugang,ablage:p.ablage,konto:parent,anmeldename:children[i],anzeigename:name,now:now()}));
   const kid=device(account);
   ids.push(account.kennung);devices.push(kid);
   await kid.sync();await p.sync();await kid.sync();
  }
  await p.sync();
  assert.equal(verbindungen({ablage:p.ablage,konto:parent,now:now()}).kinder.length,2);
  // The account directory orders children by their generated IDs. Associate the
  // detailed fixture with the first child so that the initial view needs no selection.
  const sorted=verbindungen({ablage:p.ablage,konto:parent,now:now()}).kinder;
  if(sorted[0].id!==ids[0]){ids.reverse();devices.reverse();children.reverse();}
  assert.deepEqual(sorted.map(c=>c.id),ids);
  currentClock=true;
  for(const [i,value] of ['Mia','Max'].entries())p.write('profile_set',{field:'name',value},ids[i],Date.parse(day(49)+'T09:00Z'));
  const aid=ids[0],kid=devices[0],school=day(20);
  const task={day:school,area:'math',title:'Time & Numbers',std:{'M-N1':'C'},quests:['numbers'],focusNext:['numbers'],next:{de:'Den Stellenwert bestimmen.',en:'Identify the place value.'},good:{de:'',en:''}};
  p.write('school_import',{asOf:school,data:{asOf:school,tasks:[task]}},aid,Date.parse(school+'T09:00Z'));
  await p.sync();await kid.sync();
  kid.write('profile_set',{field:'kidLang',value:lang},aid,Date.parse(day(50)+'T09:00Z'));
  kid.write('rank_seen',{rank:'Professor',policy:'legacy.v1'},aid,Date.parse(day(22)+'T09:00Z'));
  for(const [skill,n,ago] of (kind==='menu'?[['numbers',4,1]]:groups))for(let i=0;i<n;i++){
   const d=day(ago);
   kid.write('answer',{day:d,skill,level:2,qid:'synthetic-'+skill+'-'+i,attempt:1,ok:true,help:false,example:false},aid,Date.parse(d+'T09:00Z')+(++seq)*8000);
  }
  await kid.sync();await p.sync();
  const base=new Map(server.dateien());
  kid.write('answer',{day:current,skill:'words',level:2,qid:'synthetic-delta',attempt:1,ok:true,help:false,example:false},aid,Date.now()-1);await kid.sync();
  const fresh=new Map(server.dateien());
  const reset=()=>{server.dateien().clear();for(const [k,v] of base)server.dateien().set(k,v)};
  const apply=()=>{for(const [k,v] of fresh)if(v!==base.get(k))server.dateien().set(k,v)};
  const reject=async(n=1)=>{const dev='d_SyntheticRejection'+n;await db.geraet(dev).put('person:'+parent.kennung,dev,{nr:1,inhalt:{v:1,kv:1,eintraege:[{id:'e_bad',iv:'AAAA',ct:'AAAA'}]}})};
  const config=JSON.stringify({art:'github',repo:storageRepo,wurzel:'',basis:server.basis});
  const revoke=async()=>{assert.equal(new URL(server.basis).hostname,'127.0.0.1');const {kindDatenLoeschen}=await load('src/module/kinddaten.mjs');await kindDatenLoeschen({ablage:p.ablage,zugang:p.zugang,konto:parent,kind:aid,now:Date.now(),heute:current})};
  const restore=()=>{for(const k of server.dateien().keys())if(k.includes('d_SyntheticRejection'))server.dateien().delete(k)};
  const app=await appServer({bauart:'live',anpassen:()=>String(appZusammensetzen(appLesen('utf8',{bauart:'test'}),versionErmitteln(root),null,null))
  .replace('/*BQ_SPEICHER*/null',()=>config)
  .replace(/\}\)\(\);\s*<\/script>/,()=>`window.qa=()=>({busy:!!kontoLauf,stand:kontoStatus.stand,error:kontoStatus.fehler,last:kontoStatus.letzter,attempt:kontoStatus.versuch,role:kontoIch()?.art,owner:!!parentKidAccess(parentLinkKid())?.owner,selected:viewedKid(),reported:kontoBericht?.bericht?.verworfen?.map(v=>v.grund),loaded:kontoBericht?.inDieApp,areas:Object.entries(kontoBericht?.bericht?.bereiche||{}).filter(([,v])=>!v.vollstaendig||v.fehler||v.verworfen?.length).map(([k,v])=>({area:k.split(':')[0],full:v.vollstaendig,error:v.fehler,rejected:v.verworfen?.length})),accessA:!!parentKidAccess(window.__qaId),linkA:!!document.querySelector('#pSettings[href*="'+window.__qaId+'"]')});})();</script>`)});
  const close=async()=>{await new Promise(r=>app.close(r));await server.schliessen()};
  return {server,token,password,login,children,ids,reset,apply,reject,revoke,restore,app,close,lang,kind,current,groups,
   n:kind==='menu'?4:34,events:p.childLog(aid).filter(e=>e.type==='answer').map(e=>e.id).sort()};
 }catch(e){await server.schliessen();throw e;}
}
export async function start(browser,f,{width,height,font,theme},run){
 const {lang}=f;f.reset();const ctx=await browser.newContext({locale:lang==='de'?'de-DE':'en-US',timezoneId:'UTC',viewport:{width,height},colorScheme:theme,hasTouch:true,serviceWorkers:'block'});
 const p=await ctx.newPage();p.setDefaultTimeout(7500);let block=null;
 const stats={held:0,offline:0,external:0,errors:[]};run.stats=stats;
 p.on('pageerror',e=>stats.errors.push(e.name));
 await ctx.route('**/*',async r=>{
  const u=new URL(r.request().url());if(u.origin!==f.server.basis&&u.origin!==new URL(f.app.url).origin){stats.external++;return r.abort()}
  if(u.origin===f.server.basis&&r.request().method()!=='OPTIONS'&&block){
    const b=block;stats.held++;b.arrived.resolve();await b.release.promise;
    if(b.mode==='offline'){stats.offline++;return r.abort('internetdisconnected')}
    if(b.mode==='limit'){return r.fulfill({status:429,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Expose-Headers':'Retry-After','Retry-After':'1'},json:{}})}
  }
  return r.fulfill({response:await r.fetch()});
 });
 const screen=()=>p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
 const gate=()=>{block={release:Promise.withResolvers(),arrived:Promise.withResolvers()};return block};
 const release=mode=>{const b=block;b.mode=mode;if(!mode)block=null;b.release.resolve()};
 const wake=()=>p.evaluate(()=>{document.dispatchEvent(new Event('visibilitychange'))});
 const idle=()=>p.waitForFunction(()=>window.qa&&!qa().busy);
 const confirm=()=>p.waitForFunction(()=>window.qa&&!qa().busy&&qa().stand==='bestaetigt'&&!document.querySelector('[data-parent-load-notice]'));
 const close=async()=>{if(block)release();await ctx.close()};
 try{
  await p.goto(anmEinladungslink(f.app.url,{zugang:f.token})).catch(()=>{throw Error('lokale Anmeldung')});
  await p.locator('#roleAdult').click();await p.locator('#loginUser').fill(f.login);await p.locator('#loginPw').fill(f.password);await p.locator('#loginGo').click();
  await p.locator('#pMenu').waitFor();await idle();await wake();await confirm();
  await p.addStyleTag({content:':root {--bq-font-size:'+font+'px !important;font-size:'+font+'px !important}'});
  await screen();
  const actual=await p.evaluate(({id,children})=>({events:JSON.parse(localStorage.getItem('bq2_'+id+'__events')||'[]').filter(e=>e.type==='answer').map(e=>e.id).sort(),selected:children.indexOf(qa().selected),width:innerWidth,height:innerHeight,font:parseFloat(getComputedStyle(document.documentElement).fontSize),theme:document.documentElement.dataset.theme,language:document.querySelector('#aboutBody').lang}),{id:f.ids[0],children:f.children});
  run.eventMatch=JSON.stringify(actual.events)===JSON.stringify(f.events);delete actual.events;run.env=actual;assert.ok(run.eventMatch);assert.deepEqual(actual,{width,height,font,theme,language:lang==='de'?'de':'en-US',selected:0});
  return {p,screen,gate,release,wake,idle,confirm,close};
 }catch(e){await close();throw e}
}
