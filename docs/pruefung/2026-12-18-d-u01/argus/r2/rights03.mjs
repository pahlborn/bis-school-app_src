import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const app=process.env.APP || '/workspace/work/u01/app';
const out=(o)=>console.log(JSON.stringify(o));
const sum=s=>createHash('sha256').update(s).digest('hex');
const read=f=>readFile(app+'/'+f,'utf8');
const use=f=>import(app+'/tests/'+f+'.mjs');
const {styledFixture}=await use('paket-s-teil3-schritt1-hilfen');
const {register}=await use('paket3-schritt2-hilfen');
const {elternKindWaehlen,elternSeite,elternMenueAktion}=await use('app-hilfen');
const {retainedActualSync:sync}=await use('lieferung6-e1-hilfen');
const {anmEinladungslink}=await import(app+'/src/module/anmeldung.mjs');
const reference=await read('tests/module/glance-sync.test.mjs');
const addSibling=Function('elternSeite','anmEinladungslink','register','return '+reference.slice(reference.indexOf('async function addSibling'),reference.indexOf("test('#446")))(elternSeite,anmEinladungslink,register);
const candidate=process.env.CANDIDATE||'c6ba679a74db216abf49995e364c0a8866ac8b61';
const git=args=>execFileSync('git',args,{cwd:'/workspace/work/du01/app',encoding:'utf8',maxBuffer:24e6}).toString().trimEnd();
const html=execFileSync('git',['show',candidate+':index.html'],{cwd:'/workspace/work/du01/app',encoding:'utf8',maxBuffer:24e6});
assert.equal(git(['diff','--name-only','0950d3b49ab1875939fa012a6770863e1f69c7dc',candidate,'--','src','styleguide','werkzeug']), '');

const source=html.replace(/\}\)\(\);\s*<\/script>/,()=>`
 window.__argusRefresh=kontoKopfAuffrischen;
 window.__argusStatus=()=>({busy:!!kontoLauf,stand:kontoStatus.stand,err:kontoStatus.fehler,last:kontoStatus.letzter,local:kontoStatus.neu,epoch:parentEpoch,
 role:kontoIch()?.art,teacher:isTeacher(),owner:parentKidAccess(parentLinkKid())?.owner||false,grant:parentKidAccess(parentLinkKid())?.grant?.scope||null});
})();</script>`);
const handles=[];
const t={after:f=>handles.unshift(f),diagnostic:s=>out({diagnostic:s})};
const prog=process.argv[2]||'first';
let p,f,phase='source',scenario='setup',marker;
const meta=()=>({utc:new Date().toISOString(),candidate:git(['rev-parse',candidate]),app,fixtureBase:execFileSync('git',['rev-parse','HEAD'],{cwd:app,encoding:'utf8'}).trim(),node:process.version,program:prog,html:sum(html),probeHtml:sum(source),glanceHelper:sum(reference)});
function monitor(){
 const q=s=>document.querySelector(s),target='#pGlance [data-pquest="numbers"]';
 const node=new WeakMap();let uid=0;const key=e=>{if(!e)return null;if(!node.has(e))node.set(e,++uid);return node.get(e);};
 const rect=e=>{if(!e)return null;const r=e.getBoundingClientRect();return [key(e),r.top,r.bottom,scrollY+r.top,r.height]};
 const label=e=>e?.id||e?.dataset?.pquest||e?.tagName;
 const time=()=>Math.round(performance.now());
 const trace=window.__argusTrace=[];
 const mark=(ev,extra={})=>trace.push({t:time(),ev,y:scrollY,a:label(document.activeElement),...extra});
 for(const type of ['scroll','wheel','visibilitychange','keydown','focusin','focusout','pointerdown','pointerup'])document.addEventListener(type,e=>mark(type,{key:e.key,dy:e.deltaY,to:label(e.target),trusted:e.isTrusted}),true);
 for(const [obj,name] of [[window,'scrollTo'],[window,'scrollBy'],[HTMLElement.prototype,'focus'],[Element.prototype,'scrollIntoView']]){
  const original=obj[name];obj[name]=function(...args){
    mark(name,{to:label(this),arg:args[1]??args[0]?.preventScroll,site:new Error().stack.split('\n')[2]?.trim().split('(')[0]});
    return original.apply(this,args);
  };
 }
 window.__argusRead=()=>{
  const read=k=>JSON.parse(localStorage.getItem(k)||'null');
  const obs=read('bq_abgleichBeobachtung'),id=window.__step2.selectedId(),events=read('bq2_'+id+'__events')||[];
  const card=q('#pGlance'),topic=q(target),a=document.activeElement,root=document.documentElement;
  return {t:time(),clock:new Date().toISOString(),route:location.hash.split('?')[0],selected:window.__step2.selected(),
   ctx:window.__argusStatus(),seq:obs?.folge,rejects:obs?.aktuell?.map(e=>e.grund),ids:events.filter(e=>['school_import','answer'].includes(e.type)).map(e=>e.id).sort(),answers:events.filter(e=>e.type==='answer').length,
   lang:q('#aboutBody').lang,theme:root.dataset.theme,vw:innerWidth,vh:innerHeight,font:topic&&getComputedStyle(topic).fontSize,
   sync:q('[data-sync-line]')?.innerText,anchorCSS:getComputedStyle(root).overflowAnchor,cardText:card?.innerText,status:rect(q('#kSync')),notice:rect(q('[data-parent-load-notice]')),retry:!!q('[data-parent-load-retry]'),details:!!q('[data-sync-details]'),forecast:/next two grade-level questions|nächsten beiden Aufgaben/.test(card?.innerText||''),
   menu:!q('#pMenuPopup')?.hidden,active:label(a),focus:rect(a),outline:a.matches(':focus-visible'),topic:rect(topic),card:rect(card),where:rect(q('#pWhere')),
   y:scrollY,max:document.scrollingElement.scrollHeight-innerHeight,trace:trace.splice(0)};
 };
}
const stable=async()=>p.evaluate(async()=>{
 await document.fonts.ready;
 let prior='',n=0;
 for(let i=0;i<60;i++){
  await new Promise(requestAnimationFrame);
  const state=[scrollY,document.scrollingElement.scrollHeight,document.querySelector('#pGlance')?.getBoundingClientRect().top,document.querySelector('#kSync')?.offsetHeight].join('/');
  if(prior===state){if(++n===3)return;}else {n=0;prior=state;}
 }
 throw Error('unstable layout, 60 frames');
});
async function sample(label){
 phase=label;
 await stable();
 const r=await p.evaluate(()=>window.__argusRead());
 r.revision=sum(r.ids.join('/'));delete r.ids;r.cardText=r.cardText&&sum(r.cardText);
 out({scenario,phase,...r});if(marker&&r.selected==='synthetic-child')assert.equal(r.revision,marker,'same confirmed school and answers');return r;
}
async function style(width,font,theme){
 await p.setViewportSize({width,height:({390:844,820:1180,1280:900})[width]});
 await p.evaluate(({font,theme})=>{document.documentElement.style.setProperty('--bq-font-size',font+'px','important');document.documentElement.dataset.theme=theme;},{font,theme});
}
async function wheel(dy){
 const y=await p.evaluate(()=>scrollY);
 if(!dy)return;
 await p.mouse.move(2,200);await p.mouse.wheel(0,dy);
 await p.waitForFunction(y=>scrollY!==y,y,{timeout:2500});
 await stable();
}
try{
 out(meta());phase='fixture';
 f=await styledFixture(t,{source,contextOptions:{viewport:{width:390,height:844},timezoneId:'UTC'}});
 p=f.page;out({browser:p.context().browser().version()});
 await sync(f.K.page);await sync(p);
 const first=await p.evaluate(()=>window.__step2.selectedId());
 await p.clock.setFixedTime(new Date('2026-12-18T19:16:00.000Z'));
 await p.evaluate(monitor);await sync(p);
 for(const mode of ['valid','unavailable','valid-after']){
   scenario=mode;
   await p.evaluate(({first,mode})=>{location.hash=mode==='unavailable'?'#eltern/einstellungen/sicherung/backup?kind=synthetic-unavailable':'#eltern?kind='+first;},{first,mode});
   await p.locator(mode==='unavailable'?'#pRouteUnavailable:focus':'#pGlance').waitFor();
   await sample('before-menu');
   await p.locator('#pMenu').click();await p.locator('#kMeinProfil').waitFor();
   const opened=await sample('profile-visible');assert.ok(opened.menu);
   const target=await p.locator('#kMeinProfil').evaluate(el=>({path:el.getAttribute('href').split('?')[0],first:document.activeElement===el,visible:el.getBoundingClientRect().height>0,access:!el.matches(':disabled,[aria-disabled=true]')}));
   out({scenario,target});
   await p.keyboard.press('Enter');const after=await sample('after-Enter');
   out({scenario,profile:after.route===target.path,menu:after.menu,active:after.active,denied:await p.locator('#pRouteUnavailable').count(),sensitiveUI:await p.locator('#pRestoreFile,[data-kexport],[data-kloesch]').count()});
 }
 const child=f.K.page;
 for(const [idx,field,value] of [[0,'emoji','🌟'],[1,'name','Synthetic Changed'],[2,'name','Syn'],[3,'name','WWWWWWWWWWWWWWWWWW'],[4,'name','Syn'],[5,'name','S<b>XX']]){
   scenario='pending-'+field+'-'+idx;
   await p.evaluate(id=>location.hash='#eltern?kind='+id,first);await p.locator('#pGlance').waitFor();
   await sync(p);await sync(child);
   const initial=await sample('confirmed');assert.equal(initial.ctx.stand,'bestaetigt');
   const event=await child.evaluate(({field,value})=>window.__step2.eventHook('profile_set',{field,value})?.id,{field,value});assert.ok(event);
   await sync(child);
   const pattern=f.storage.basis+'/**',gate=Promise.withResolvers();
   const route=async r=>{await gate.promise;return r.continue();};
   await p.route(pattern,route);
   try{
    const w=p.waitForRequest(pattern,{timeout:6000});await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await w;
    await p.locator('#pMenu').click();const link=p.locator(idx===2?'#kMeinProfil':idx===3?'#pAbout':'#pSettings');
    const beforeHistory=await p.evaluate(()=>history.length);
    const beforeHeight=await p.locator('#pSettings').evaluate(e=>e.getBoundingClientRect().height);
    const expected=await link.evaluate(e=>e.getAttribute('href').split('?')[0]);
    const before=await link.elementHandle(),box=await link.boundingBox(),name0=await p.locator('#pSettings').textContent();
    if(idx!==4){await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();}
    const pending=await sample('held-mouse');assert.ok(pending.ctx.busy&&pending.menu);
    const beforeData=await p.evaluate(({first,event})=>(JSON.parse(localStorage.getItem('bq2_'+first+'__events'))||[]).some(e=>e.id===event),{first,event});
    gate.resolve();await p.waitForFunction(()=>!window.__argusStatus().busy,null,{timeout:18000});
    const after=await sample('accepted-mouse');
    const data=await p.evaluate(({first,event})=>({sameChild:window.__step2.selectedId()===first,received:(JSON.parse(localStorage.getItem('bq2_'+first+'__events'))||[]).some(e=>e.id===event)}),{first,event});
    const connected=await before.evaluate(el=>el.isConnected),name1=await p.locator('#pSettings').textContent();
    const afterBox=await link.boundingBox(),shownName=await p.locator('[data-selected-child]').textContent();
    if(idx===4)await p.keyboard.press('Escape');else await p.mouse.up();
    const released=await sample(idx===4?'escape':'released-mouse');
    const afterHistory=await p.evaluate(()=>history.length);
    const finalName=await p.locator('#pSettings').textContent();
    let nextHeight=null;
    if(idx===4){await p.locator('#pMenu').click();await p.locator('#pSettings').waitFor();
      nextHeight=await p.locator('#pSettings').evaluate(e=>e.getBoundingClientRect().height);await p.keyboard.press('Escape');}
    out({scenario,box,afterBox,shownName,finalName,beforeHeight,nextHeight,expected:idx===4?'#eltern':expected,actual:released.route,historyDelta:afterHistory-beforeHistory,active:released.active,markup:await p.locator('#pSettings b').count()});
    out({scenario,beforeData,...data,eventHash:sum(event),connected,name0,name1,menuOpen:after.menu,sameCtx:initial.ctx.epoch===after.ctx.epoch&&initial.ctx.owner===after.ctx.owner&&initial.ctx.role===after.ctx.role,afterRoute:released.route});
   }finally{gate.resolve();await p.unroute(pattern,route);}
 }
 scenario='different-authorization';
 await p.evaluate(id=>location.hash='#eltern?kind='+id,first);await p.locator('#pGlance').waitFor();
 await sync(p);await p.locator('#pMenu').click();const allowed=p.locator('#pSettings');
 const old=await allowed.elementHandle(),area=await allowed.boundingBox();await p.mouse.move(area.x+area.width/2,area.y+area.height/2);await p.mouse.down();
 await sample('authorized-down');
 await p.evaluate(()=>{location.hash='#eltern/einstellungen/sicherung/backup?kind=synthetic-unavailable';});await p.locator('#pRouteUnavailable:focus').waitFor();
 await p.mouse.up();const denied=await sample('unavailable-up');
 out({scenario,oldRemoved:await old.evaluate(el=>!el.isConnected),closed:!denied.menu,noChildControls:await p.locator('#pRestoreFile,[data-kexport],[data-kloesch]').count()===0,stays:await p.locator('#pRouteUnavailable').count()===1});
 scenario='top-edge-rounding';
 await p.evaluate(id=>location.hash='#eltern?kind='+id,first);await p.locator('#pGlance').waitFor();
 await elternMenueAktion(p,'[data-plang="de"]');await sync(p);await style(390,32,'dark');await p.mouse.click(2,195);await stable();
 await wheel(await p.evaluate(()=>Math.round(document.querySelector('#pGlance').getBoundingClientRect().top)-36));
 const origin=await sample('confirmed');assert.equal(origin.active,'BODY');
 for(let i=0;i<5;i++){
   await p.evaluate(()=>{window.__step2.eventHook('person_set',{field:'parentLang',value:'de'});window.__argusRefresh();});
   const local=await sample('local-'+i);
   const pattern=f.storage.basis+'/**',gate=Promise.withResolvers();
   const route=async r=>{await gate.promise;return r.continue();};
   await p.route(pattern,route);
   try{
    const w=p.waitForRequest(pattern,{timeout:6000});await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await w;
    const pending=await sample('pending-'+i);assert.ok(pending.ctx.busy);
    gate.resolve();await p.waitForFunction(()=>!window.__argusStatus().busy,null,{timeout:18000});
    const after=await sample('settled-'+i);
    out({scenario,cycle:i+1,same:origin.cardText===after.cardText&&origin.sync===after.sync&&origin.revision===after.revision,sh:[origin.status,local.status,pending.status,after.status].map(r=>r[4]),dy:after.y-origin.y,cardShift:after.card[1]-origin.card[1]});
   }finally{gate.resolve();await p.unroute(pattern,route);}
 }
 assert.deepEqual(f.errors,[]);out({end:new Date().toISOString(),errors:f.errors.length});
}catch(e){
 out({scenario,phase,failure:e.message.split('\n').slice(0,5).map(x=>x.replace(/https?:\S+/g,'[local]')),location:e.stack.split('\n').filter(x=>x.includes('.mjs:'))});process.exitCode=1;
}finally{for(const close of handles)await close();}
