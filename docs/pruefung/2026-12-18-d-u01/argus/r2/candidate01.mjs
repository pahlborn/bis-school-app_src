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
async function start(lang,width,font,theme){
 phase='start';
 await elternMenueAktion(p,'[data-plang="'+lang+'"]');await sync(p);
 await p.reload();await p.locator('#pGlance').waitFor();
 await sync(p);await style(width,font,theme);
 await p.evaluate(monitor);await stable();
 const r=await sample('confirmed-A');assert.equal(r.answers,4);assert.equal(r.ctx.stand,'bestaetigt');assert.ok(r.forecast);marker=r.revision;
 await elternKindWaehlen(p,'synthetic-sibling');await sample('select-B');
 await elternKindWaehlen(p,'synthetic-child');const a=await sample('return-A');assert.equal(a.forecast,false);
}
async function held(action='ok',movement=0){
 phase='hold';
 const pattern=f.storage.basis+'/**';
 const gate=Promise.withResolvers();let requests=0;
 const route=async r=>{requests++;await gate.promise;return action==='offline'?r.abort():r.continue();};
 await p.route(pattern,route);
 try{
 const w=p.waitForRequest(pattern,{timeout:6000});
 if(action==='retry')await p.keyboard.press('Enter');else await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
 await w;
 const pending=await sample('pending-'+action);assert.ok(pending.ctx.busy);assert.equal(pending.ctx.stand,'laeuft');
 if(action==='switch'){
   await elternKindWaehlen(p,'synthetic-sibling');await sample('switch-pending');
 }else if(action==='navigate'){
   await p.locator('#pHelp').click();await p.locator('#pHelpBack').waitFor();await sample('navigate-pending');
 }else if(movement){await wheel(movement);await sample('moved-'+action);}
 gate.resolve();
 await p.waitForFunction(()=>!window.__argusStatus().busy,null,{timeout:18000});
 if(action==='retry')await p.locator('[data-parent-load-notice]').waitFor({state:'detached'});
 const after=await sample('settled-'+action);
 if(action==='switch'){assert.equal(after.selected,'synthetic-sibling');assert.ok(!after.menu);return;}
 if(action==='navigate'){assert.equal(after.route,'#eltern/hilfe');return;}
 if(action==='reject'){assert.ok(after.rejects.includes('format'));assert.ok(after.details);assert.equal(after.ctx.stand,'teilweise');}
 if(action==='retry'){assert.equal(after.ctx.stand,'bestaetigt');assert.ok(after.forecast);}
 out({scenario,action,requests,dy:after.y-pending.y,dtopic:after.topic[1]-pending.topic[1],dDoc:after.topic[3]-pending.topic[3]});
 if(action==='ok'){assert.equal(after.ctx.stand,'bestaetigt');assert.ok(after.forecast);}
 if(action==='offline'){assert.equal(after.ctx.stand,'teilweise');assert.ok(after.retry);}
 }finally{gate.resolve();await p.unroute(pattern,route);}
}
async function trial(mode,width=1280,font=16,lang='en',theme='light'){
 scenario=[mode,width,font,lang,theme].join('-');await start(lang,width,font,theme);
 if(mode.startsWith('keys')){
  let i=0;while(i++<16&&!await p.evaluate(()=>document.activeElement?.dataset.pquest==='numbers'))await p.keyboard.press('Tab');
  assert.ok(i<=16,'topic via Tab');
  if(mode==='keys-back'){await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');}
 }else await p.mouse.click(2,195);
 const a=await sample('initial');
 if(mode.startsWith('offset')||mode.startsWith('keys-offset'))await wheel(512-a.y);
 if(mode==='middle'||mode==='moving')await wheel(Math.round(a.card[3])-a.y);
 if(mode.startsWith('bottom'))await wheel(a.max-a.y);
 if(mode.endsWith('-oaOff'))await p.addStyleTag({content:':root {overflow-anchor:none!important}'});
 const b=await sample('position');
 await held('ok',mode==='moving'?121:mode==='bottom-up'?-123:0);
}
try{
 out(meta());phase='fixture';
 f=await styledFixture(t,{source,contextOptions:{viewport:{width:1280,height:900},timezoneId:'UTC'}});
 p=f.page;const child=f.K.page;out({browser:p.context().browser().version()});
 phase='synthetic';
 const first=await p.evaluate(()=>window.__step2.selectedId());
 const schoolDay=new Date(Date.now()-86400000).toISOString().slice(0,10);
 await p.evaluate(day=>window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[
    {day,area:'math',title:'Synthetic numbers',std:{'M-N1':'C'},quests:['numbers']}
  ]}}),schoolDay);
 await sync(p);await sync(child);
 await child.evaluate(()=>{
    const day=new Date().toISOString().slice(0,10);
    for(let i=0;i<4;i++)window.__step2.eventHook('answer',{day,skill:'numbers',level:2,qid:'synthetic-'+i,
      attempt:1,ok:true,help:false,example:false});
 });
 await sync(child);await sync(p);phase='sibling';await addSibling(f);
 await p.evaluate(id=>location.hash='#eltern?kind='+id,first);
 await p.waitForFunction(()=>document.querySelector('#pKidTrigger')?.dataset.selectedChild==='synthetic-child');
 await sync(p);await child.close();phase='clock';
 await p.clock.setFixedTime(new Date(Date.now()+10000));
 for(const page of p.context().browser().contexts().flatMap(c=>c.pages()))if(page!==p)await page.close();
 if(prog==='line'){
   await p.evaluate(monitor);
   for(const [w,z,l,m] of [[390,16,'de','light'],[820,24,'en','dark'],[1280,16,'en','light'],[390,32,'de','dark']]){
     await elternMenueAktion(p,'[data-plang="'+l+'"]');await sync(p);await style(w,z,m);
     for(const pos of ['top','top-down','mid','mid-up','end','end-up']){
      scenario=['line',pos,w,z,l,m].join('-');
      await p.mouse.click(2,195);await stable();
      const bounds=await p.evaluate(()=>({y:scrollY,max:document.scrollingElement.scrollHeight-innerHeight,card:document.querySelector('#pGlance').getBoundingClientRect().top+scrollY}));
      const dest=pos.startsWith('top')?0:pos.startsWith('mid')?Math.round(bounds.card)-36:bounds.max;
      await wheel(dest-bounds.y);
      const before=await sample('confirmed');if(!marker)marker=before.revision;
      assert.equal(before.answers,4);assert.ok(before.forecast);assert.equal(before.ctx.stand,'bestaetigt');assert.equal(before.active,'BODY');
      await p.evaluate(lang=>{window.__step2.eventHook('person_set',{field:'parentLang',value:lang});window.__argusRefresh();},l);
      const local=await sample('line-add');assert.ok(local.ctx.local);assert.ok(local.sync.includes(l==='de'?'Auf diesem Gerät gespeichert':'Saved on this device'));
      assert.equal(local.cardText,before.cardText);await held('ok',pos.endsWith('down')?97:pos.endsWith('up')?-97:0);
      const end=await sample('line-check');assert.equal(end.cardText,before.cardText);assert.equal(end.sync,before.sync);
     }
   }
 }
 if(prog==='variants'){
 for(const action of ['switch','navigate','offline','reject']){
    scenario='DE-390-16-'+action;
    if(action!=='switch'){
      await p.evaluate(id=>{location.hash='#eltern?kind='+id;},first);
      await p.waitForFunction(()=>window.__step2.selected()==='synthetic-child'&&document.querySelector('#pGlance'));await sync(p);
    }
    await start('de',390,16,'light');
    await p.mouse.click(2,195);await wheel(518);
    if(action==='reject'){
      const id=await p.evaluate(()=>window.__step2.kontoIch().kennung);
      await f.access.put('person:'+id,'d_SyntheticFixTool',{nr:1,inhalt:{v:0}});
    }
    await sample('position');await held(action);
    if(action==='offline'){
     let i=0;
     while(i++<18&&!await p.evaluate(()=>document.activeElement?.hasAttribute('data-parent-load-retry')))await p.keyboard.press('Shift+Tab');
     assert.ok(i<=18,'reach real retry via keyboard');await sample('retry-key');await held('retry');
    }
 }
 }
 if(prog==='candidate'){
  for(const s of ['keys-back','keys-offset','offset','offset'])await trial(s);
  for(const [w,z,l,m] of [[390,16,'de','light'],[820,24,'en','dark'],[1280,16,'en','light']])for(const s of ['top','middle','moving','bottom','bottom-up'])await trial(s,w,z,l,m);
 }
 if(prog==='control')for(const s of ['keys-offset','keys-offset-oaOff','offset','offset-oaOff','keys-offset','keys-offset-oaOff'])await trial(s);
 if(prog==='first')for(const s of ['keys','keys-back','offset','keys-offset'])await trial(s);
 if(prog==='les')for(const [w,z,l,m] of [[390,16,'de','light'],[820,24,'en','dark'],[1280,16,'en','light']])for(const s of ['top','middle','moving','bottom','bottom-up'])await trial(s,w,z,l,m);
 assert.deepEqual(f.errors,[]);out({end:new Date().toISOString(),errors:f.errors.length});
}catch(e){
 out({scenario,phase,failure:e.message.split('\n').slice(0,5).map(x=>x.replace(/https?:\S+/g,'[local]')),location:e.stack.split('\n').filter(x=>x.includes('probe0'))});process.exitCode=1;
}finally{for(const close of handles)await close();}
