import {browserStarten,family,start,elternKindWaehlen,elternSeite,before,digest,integrity} from './fixture4.mjs';
import {writeFileSync,readFileSync,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const [out,kind,mode,...only]=process.argv.slice(2);mkdirSync(out);
const begin=Date.now(),utc=()=>new Date().toISOString();
const browser=await browserStarten(),driver=digest(readFileSync(process.argv[1]));
const report={begin:utc(),synthetic:true,utcDay:utc().slice(0,10),driver,fixture:digest(readFileSync(new URL('./fixture4.mjs',import.meta.url))),kind,mode,before,browser:browser.version(),node:process.version,playwright:createRequire(import.meta.url)('playwright/package.json').version,groups:[],rows:[]};
const save=()=>writeFileSync(out+'/runs.json.gz',gzipSync(JSON.stringify(report)));
async function actions(t,f,run){
 const {p,screen,gate,release,wake,idle,confirm,close}=t;
 const press=k=>p.keyboard.press(k);
 const fail=(k,ok)=>{if(!ok)run.fail.push(k)};
 const arrived=async g=>{let timer;try{await Promise.race([g.arrived.promise,new Promise((_,no)=>timer=setTimeout(()=>no(Error('no request')),mode==='timer'?36000:5000))])}finally{clearTimeout(timer)}};
 await p.evaluate(({children,id,ids})=>{
 const q=s=>document.querySelector(s),nodes=new WeakMap();let uid=0;
 const num=a=>Math.round(a*100)/100;
 const label=e=>e===document.body?'BODY':e?.id||(e?.hasAttribute('data-parent-load-retry')?'retry':e?.hasAttribute('data-parent-work')?'work':e?.hasAttribute('data-parent-load-help')?'help':e?.dataset?.help||e?.tagName);
 const box=e=>{
  if(!e)return null;if(!nodes.has(e))nodes.set(e,++uid);
  const c=getComputedStyle(e),b=e.getBoundingClientRect(),r=[...e.getClientRects()].filter(r=>r.height>0&&r.width>0);
  const hit=r.map(b=>e.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)));
  const gap=c.outlineStyle==='none'?0:parseFloat(c.outlineWidth)+parseFloat(c.outlineOffset);
  const inside=r.length>0&&r.every(b=>b.left-gap>=0&&b.right+gap<=innerWidth&&b.top-gap>=0&&b.bottom+gap<=innerHeight);
  return {id:label(e),node:nodes.get(e),x:num(b.left),y:num(b.top),right:num(b.right),bottom:num(b.bottom),font:c.fontSize,visible:inside&&hit.every(Boolean),hit,ring:e.matches(':focus-visible')&&gap>0&&inside&&hit.every(Boolean),css:[c.outlineStyle,c.outlineColor,c.outlineWidth,c.outlineOffset]};
 };
 const short=()=>location.hash.split('?')[0];
 window.__qaId=id;window.events=[];window.historyId=()=>history.state?.bqReading;
 for(const ev of ['keydown','keyup','pointerdown','pointerup','click','touchstart','touchend','focusin','hashchange'])addEventListener(ev,e=>{if(events.length<100)events.push([Math.round(performance.now()),ev,e.key||e.pointerType,label(e.target),short(),scrollY])},true);
 window.frames=[];window.watch=false;
 const frame=()=>{if(window.watch&&frames.length<240){
   const b=q('#pSettings')?.getBoundingClientRect();const v=[q('#pMenuPopup')?.hidden,label(document.activeElement),scrollY,b?.x,b?.y,b?.height,short()];
   if(JSON.stringify(frames.at(-1)?.slice(1))!==JSON.stringify(v))frames.push([Math.round(performance.now()),...v])}requestAnimationFrame(frame)};requestAnimationFrame(frame);
 window.capture=tag=>{
  const active=box(document.activeElement),o=JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')||'{}');
  const log=JSON.parse(localStorage.getItem('bq2_'+id+'__events')||'[]').filter(e=>e.type==='answer'),status=qa(),gl=q('#pGlance');
  const data={n:log.length,base:ids.every(x=>log.filter(e=>e.id===x).length===1),delta:log.filter(e=>e.payload.qid==='synthetic-delta').length,school:JSON.parse(localStorage.getItem('bq2_'+id+'__events')||'[]').filter(e=>e.type==='school_import').length,seq:o.folge,reject:o.aktuell?.length};
  const text=s=>q(s)?.innerText||'';
  return {tag,kidInURL:new URLSearchParams(location.hash.split('?')[1]).get('kind')===id,unavailable:text('#pRouteUnavailable'),profile:text('#kMeinProfil'),glanceHeading:document.activeElement?.matches('#pGlance > h2')?document.activeElement.innerText.trim():null,ms:Math.round(performance.now()),now:Date.now(),route:short(),history:history.length,child:children.indexOf(status.selected),role:status.role,owner:status.owner,accessA:status.accessA,linkA:status.linkA,areas:status.areas,stand:status.stand,busy:status.busy,last:status.last,loaded:status.loaded,error:status.error,reported:status.reported,data,scroll:scrollY,active,topics:[...(gl?.querySelectorAll('[data-pquest]')||[])].map(box),topic:box(gl?.querySelector('[data-pquest]')),open:q('#pMenuPopup')?.hidden===false,menu:box(q('#pSettings')),forecast:/nächsten beiden Aufgaben|next two grade-level questions/.test(gl?.innerText),pending:!!q('[data-glance-pending]'),activity:text('#pGlance .gl6date')||text('#pGlance .pglance-activity'),line:text('#kSync'),notice:text('[data-parent-load-notice]'),retry:text('[data-parent-load-retry]'),work:text('[data-parent-work]'),help1:!!q('[data-parent-load-help]'),help2:!!q('[data-sync-details]'),error1:!!q('[data-sync-error="BQ-3001"]')};
 };
 },{children:f.children,id:f.ids[0],ids:f.events});
 const snap=async(tag,image=false)=>{await screen();const v=await p.evaluate(tag=>capture(tag),tag);run.states.push(v);
 if(image&&run.pics){const file=run.id+'-'+tag+'.png';await p.screenshot({path:out+'/'+file});v.photo=file;assert.equal(await p.evaluate(()=>scrollY),v.scroll)}
 return v};
 const checkpoint=async()=>Object.assign(run,await p.evaluate(()=>({events,frames})));
 const base=await snap('confirmed0');assert.ok(base.owner&&base.child===0&&base.data.base&&base.data.n===f.n&&base.data.school===1&&base.data.reject===0&&base.stand==='bestaetigt'&&!base.error&&base.last>0);
 if(['qa','pairQA'].includes(mode))await qaTest({t,f,p,run,press,fail,arrived,snap});else if(f.kind==='focus'){
  assert.ok(base.forecast,'expected forecast');
  const g=gate();
  for(const child of [1,0]){await elternKindWaehlen(p,f.children[child]);const v=await snap('choose'+child);assert.equal(v.child,child)}
  for(let i=0;i<(run.path==='removed-topic'?5:4);i++){await press('Tab');await snap('tab'+(i+1))}
  if(mode!=='timer')await wake();await arrived(g);const held=await snap('held',true);
  assert.ok(held.active.id.startsWith('pGlance-')&&held.data.base&&held.data.n===34&&held.pending&&!held.forecast&&held.busy&&held.stand==='laeuft'&&held.last===base.last);
  fail('held-focus',held.active.ring);
  if(run.path==='retry'||run.path==='limit'||run.path==='automatic'){
   release(run.path==='limit'?'limit':'offline');await idle();
   const error=await snap('error',true);fail('error-focus',error.active.id===held.active.id&&error.active.ring);
   fail('error-state',error.data.base&&error.error1&&error.help1&&!error.help2&&!error.forecast&&error.pending&&error.last===base.last&&(run.path==='limit'?!error.retry:!!error.retry));
   if(run.path==='retry'){
    for(let i=0;i<4;i++){await press('Shift+Tab');await snap('reverse'+(i+1))}
    const retry=run.states.at(-1);assert.equal(retry.active.id,'retry');
    const g2=gate();await press('Enter');await arrived(g2);const working=await snap('retry',true);
    fail('work-focus',working.active.id==='work'&&working.active.ring);fail('work-state',working.busy&&!working.forecast&&!working.retry&&!!working.work&&working.last===base.last);
   }else if(run.path==='automatic'){
    const g2=gate();await wake();await arrived(g2);await snap('auto-held');
   }else{
    const g2=gate();await arrived(g2);await snap('auto-held');
   }
  }else if(run.path==='scroll'){
   await p.mouse.wheel(0,950);await p.waitForFunction(y=>scrollY!==y,held.scroll);await snap('user-scroll');
  }else if(run.path==='navigate'){
   await press('Enter');await p.waitForFunction(()=>location.hash.startsWith('#eltern/fach/'));await snap('user-nav');
  }else if(run.path==='child'){
   await elternKindWaehlen(p,f.children[1]);await snap('user-child');
  }else if(run.path==='rights'||run.path==='role'){
   if(run.path==='rights')await f.revoke();
   if(run.path==='role')await p.locator('#parentClose').click();
   release();await idle();const current=await snap('new-access');
   if(run.path==='role'){
    fail('old-role',!current.role&&!current.accessA&&!current.linkA&&!current.open&&!current.topic);
    await p.locator('#roleStudent').click();await p.locator('#loginUser').fill(f.children[1]);await p.locator('#loginPw').fill(f.password);await p.locator('#loginGo').click();
    await p.locator('#home:not([hidden])').waitFor();
    const student=await snap('student');fail('role-student',!student.open&&!student.linkA&&!student.owner&&!student.accessA&&!student.role&&!student.topic);
   }else{
    fail('rights',!current.accessA&&!current.linkA&&current.data.n===0&&current.active.id!==held.active.id);
   }
   await checkpoint();fail('errors',!run.stats.external&&!run.stats.errors.length);return;
  }else if(['delta','removed-topic'].includes(run.path))f.apply();
  release();await confirm();const result=await snap('confirmed',true);
  const last=run.states.at(-2);
  fail('final-data',result.data.base&&result.data.n===(['delta','removed-topic'].includes(run.path)?35:34)&&result.data.seq>base.data.seq&&result.last>base.last&&!result.error&&!result.data.reject&&!result.error1&&!result.help2&&!result.pending);
  if(run.path==='navigate')fail('no-return',result.route===last.route&&result.route.startsWith('#eltern/fach/')&&result.active.id!==held.active.id);
  else if(run.path==='scroll')fail('no-return',last.scroll>held.scroll&&result.scroll>held.scroll&&result.topic?.bottom<0&&!result.active.visible);
  else if(run.path==='child')fail('new-child',result.child===1&&!result.forecast&&result.active.id!==held.active.id);
  else{
   fail('same-context',result.forecast&&result.child===0&&result.owner&&result.route===base.route);
   if(run.path==='removed-topic'){
    assert.ok(!result.topics.some(e=>e.id===held.active.id),'precondition: topic still present');
    const expected=f.lang==='de'?'1 · Auf einen Blick · Mia':'1 · At a glance · Mia';
    fail('visible-chapter-heading',result.active.id==='H2'&&result.glanceHeading===expected&&result.active.ring&&result.data.delta===1&&result.topics[0].id==='pGlance-words-0');
   }else fail('final-focus',result.active.ring&&(run.path==='retry'? !['BODY','pMenu'].includes(result.active.id):result.active.id===held.active.id));
  }
  await press('Tab');const next=await snap('next');
  if(run.path==='removed-topic')fail('visible-first-topic',next.active.id===result.topics[0].id&&next.active.ring&&next.route===result.route&&next.child===result.child&&next.last===result.last);
 }else await menu({t,f,p,run,press,fail,arrived,snap});
 await checkpoint();fail('errors',!run.stats.external&&!run.stats.errors.length);
}
async function menu({t,f,p,run,press,fail,arrived,snap}){
 const {screen,wake,gate,release,confirm,idle}=t;
 const [phase,input,change]=run.path.split('-');
 const grants=mode==='body'?'#eltern':'#eltern/einstellungen/freigaben',settings='#eltern/einstellungen';
 if(mode!=='body')await elternSeite(p,'grants');await wake();await confirm();
 const base=await snap('grants');assert.ok(base.route===grants&&base.data.base&&base.data.n===4&&base.stand==='bestaetigt'&&!base.open&&base.owner);
 const to=async (id,key)=>{for(let n=0;n<16;n++){if(await p.evaluate(id=>document.activeElement.id===id,id))return;await press(key)}throw Error('tab target '+id)};
 const g=gate();
 if(change==='delta')f.apply();
 if(change==='reject')await f.reject();
 const cdp=await p.context().newCDPSession(p);
 let link;
 const begin=async()=>{
  await p.evaluate(()=>{window.events=[];window.frames=[]});
  if(input==='keyboard'){await to('pMenu',mode==='body'?'Tab':'Shift+Tab');await press('Enter')}
  else if(input==='touch')await p.locator('#pMenu').tap();
  else await p.locator('#pMenu').click();
  if(input==='keyboard'){await press('Tab');await press('Tab')}
  link=await snap('opened');assert.ok(link.open&&link.menu?.visible&&link.route===grants,'open precondition');
  const {x,y,right,bottom}=link.menu,cx=(x+right)/2,cy=(y+bottom)/2;
  await p.evaluate(()=>{window.watch=true});
  if(input==='mouse'){await p.mouse.move(cx,cy);await p.mouse.down()}
  if(input==='touch')await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:cx,y:cy,id:1}]});
  if(input==='keyboard')assert.equal(link.active.id,'pSettings');
  const v=await snap('started',true);fail('premature',v.route===grants&&v.open);
 };
 if(phase==='before')await begin();
 await wake();await arrived(g);const held=await snap('held');
 fail('held-data',held.busy&&held.data.n===4&&held.data.delta===0&&held.last===base.last&&held.stand==='laeuft'&&!held.error1&&!held.help2);
 if(phase==='during')await begin();
 if(change==='child'){await to('pKidTrigger','Tab');await press('Enter');await press('Tab');await press('Enter');await snap('changed')}
 else if(change==='role'){await to('parentClose','Shift+Tab');await press('Enter');await snap('changed')}
 else if(change==='rights'){await f.revoke()}
 release();
 if(['reject','role','rights'].includes(change))await idle();else await confirm();
 const result=await snap('arrived',phase!=='after');
 if(phase==='after')await begin();
 await p.evaluate(()=>{window.watch=false});
 const pre=await snap('precommit');const old=['child','role','rights'].includes(change);
 fail('premature',result.route!==settings&&pre.route!==settings);
 if(!old){
  fail('held-menu',phase!=='before'||held.open);
  if(change==='reject'){
   fail('visible-rejection',!result.busy&&result.data.reject===1&&result.help1&&result.help2&&result.error1&&!!result.retry&&result.last===base.last&&result.error==='unvollstaendig');
  }else fail('data',result.data.base&&result.data.delta===(change==='delta'?1:0)&&result.data.n===(change==='delta'?5:4)&&result.data.seq>base.data.seq&&result.stand==='bestaetigt'&&result.last>base.last&&!result.error1&&!result.help2&&result.owner&&!result.data.reject);
  if(mode==='body'&&change==='delta')fail('content',!!base.activity&&result.activity!==base.activity);
  const own=await p.evaluate(()=>frames);
  fail('menu',pre.open&&pre.menu?.visible&&pre.menu.node===link.menu.node&&pre.menu.y===run.states.find(s=>s.tag==='started').menu.y&&pre.menu.x===run.states.find(s=>s.tag==='started').menu.x&&own.every(r=>!r[1]));
  if(input==='keyboard')fail('focus',pre.active.id==='pSettings'&&pre.active.ring);
 }else fail('discard',!pre.open);
 if(input==='mouse')await p.mouse.up();
 if(input==='touch')await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 if(input==='keyboard')await press('Enter');
 const after=await snap('done');
 const clicks=await p.evaluate(()=>events.filter(e=>e[1]==='click'&&e[3]==='pSettings').length);
 run.clicks=clicks;
 if(old){
  fail('obsolete',!clicks&&after.route!==settings&&!after.open);
  if(change==='child')fail('child',after.child===1);
  if(change==='role'){
   fail('role',!after.role);
   await p.locator('#roleStudent').click();await p.locator('#loginUser').fill(f.children[1]);await p.locator('#loginPw').fill(f.password);await p.locator('#loginGo').click();
   await p.locator('#home:not([hidden])').waitFor();
   const student=await snap('student');fail('role-student',!student.open&&!student.linkA&&!student.owner&&!student.accessA&&!student.role&&student.route!==settings);
  }
  if(change==='rights'){
    fail('rights',!after.accessA&&!after.linkA&&after.data.n===0);
    if(base.kidInURL){
      fail('blocked-route',after.unavailable&&after.active.id==='pRouteUnavailable'&&!after.topic);
      const n=await p.locator('#pRouteUnavailable').isVisible();fail('warning',n);
    }
    await p.locator('#pMenu').click();
    const profile=await snap('new-permission',true);fail('profile-menu',profile.open&&!profile.linkA&&!profile.accessA&&profile.active.id==='kMeinProfil'&&!!profile.profile);
    await press('Enter');const target=await snap('new-profile',true);
    fail('profile',target.route===settings+'/profil'&&!target.kidInURL&&!target.unavailable&&!target.accessA&&!target.open&&await p.locator('h1.e8head').isVisible());
  }
 }else if(input==='none')fail('no-input',!clicks&&after.route===grants&&after.history===base.history);
 else fail('once',clicks===1&&after.route===settings&&after.history===base.history+1&&!after.open&&after.owner&&after.child===0&&await p.locator('[data-settings-page="child"]').isVisible());
}
async function qaTest({t,f,p,run,press,fail,arrived,snap}){
 const {screen,wake,gate,release,confirm,idle}=t;
 const {path}=run;const offline=path==='offline';
 if(mode!=='body')await elternSeite(p,'grants');await wake();await confirm();
 const base=await snap('grants');assert.ok(base.data.base&&base.data.n===4&&base.stand==='bestaetigt'&&!base.open&&base.owner);
 const g=gate();
 if(!offline)await f.reject();
 await wake();await arrived(g);const held=await snap('held',true);
 fail('before',!base.help1&&!base.help2&&!!base.line&&!base.error1&&!base.retry);
 fail('during',held.busy&&held.data.n===4&&held.data.base&&held.last===base.last&&held.stand==='laeuft'&&!held.error1&&!held.help2&&/Syncing data|Daten werden synchronisiert/.test(held.line));
 release(offline?'offline':undefined);await idle();const error=await snap('error',true);
 fail('failed',!error.busy&&error.data.n===4&&error.data.base&&error.last===base.last&&error.data.seq>base.data.seq&&error.stand==='teilweise'&&error.error1&&error.help1&&/Synchronisierung fehlgeschlagen|Sync failed/.test(error.line));
 if(offline)fail('offline',error.data.reject===0&&!error.help2&&error.error==='offline'&&/Erneut versuchen|Try again/.test(error.retry));
 else fail('rejection',error.data.reject===1&&error.reported?.length>0&&error.help2&&error.error==='unvollstaendig'&&/Erneut prüfen|Check again/.test(error.retry)&&/1 aktuelle Zurückweisung|1 current rejection/.test(error.line));
 if(path==='help1'||path==='help2'){
  const code=path==='help1'?'BQ-3001':'BQ-3002';
  await p.locator(path==='help1'?'[data-parent-load-help]':'[data-sync-details]').click();
  const help=await snap('help');
  const current=p.locator('[data-issue="'+code+'"]');
  run.help={exists:await current.count(),visible:await current.isVisible(),open:await current.evaluate(e=>e.open)};
  fail('help',help.route.endsWith('/'+code)&&run.help.visible&&run.help.open);
 }else{
  if(path==='removed')f.restore();
  const retry=gate();
  await p.locator('[data-parent-load-retry]').click();
  await arrived(retry);const working=await snap('retry');
  fail('working',working.busy&&!working.retry&&!!working.work&&working.last===base.last);
  release();await idle();const done=await snap('done',true);
  if(path==='removed'){
   fail('sequence',done.data.base&&done.last===base.last&&done.stand==='teilweise'&&done.error1&&done.error==='unvollstaendig'&&done.areas?.some(a=>a.area==='person'&&a.error==='ungueltig'));
  }else fail('recovery',done.data.base&&done.data.n===4&&done.data.seq>error.data.seq&&done.last>base.last&&done.stand==='bestaetigt'&&!done.busy&&!done.error1&&!done.help2&&!done.data.reject&&!done.retry);
 }
}

function config(width,font,theme,path){return {width,font,theme,path,height:width===390?844:width===820?1180:900}}
function cases(){
 if(mode==='timer')return [config(390,32,'light','delta')];
 if(mode==='chapter')return [config(390,32,'light','removed-topic'),config(1280,32,'dark','removed-topic')];
 if(mode==='focus-extra')return ['limit','removed-topic','automatic','navigate','scroll','child','delta','role','rights'].map(path=>config(390,32,'light',path));
 if(mode==='body')return ['during-keyboard-delta','during-mouse-steady','during-mouse-delta','during-keyboard-reject'].map(path=>config(390,16,'light',path));
 if(mode==='pairQA')return ['kept','removed'].map(path=>config(390,16,'light',path));
 if(mode==='qa')return ['reject','offline','help1','help2'].map(path=>config(390,16,'light',path));
 if(mode==='recheck')return ['during-mouse-role','before-mouse-steady','during-mouse-steady','after-mouse-steady','after-mouse-delta'].map(path=>({...config(390,16,'light',path),height:path.endsWith('role')?844:1100}));
 if(mode==='contexts')return ['during-mouse-child','during-mouse-role','during-keyboard-rights'].map(path=>config(390,16,'light',path));
 if(kind==='menu'){
 const rows=[];
 if(mode==='probe'||mode==='extra'){
  for(const phase of ['during','before','after'])for(const input of ['keyboard','mouse','touch','none'])for(const change of ['delta','steady'])rows.push({...config(390,16,'light',[phase,input,change].join('-')),height:1100});
  return mode==='probe'?rows.slice(0,2):rows;
 }
 for(const width of [390,820,1280])for(const font of [32,16,24])for(const theme of ['light','dark'])rows.push(config(width,font,theme,'during-keyboard-delta'));
 return rows
 }
 if(mode==='probe')return [config(390,32,'light','retry')];
 const rows=[];
 if(mode==='extra'){for(const path of ['limit','automatic','navigate','scroll','child','delta'])rows.push(config(390,32,'light',path));return rows}
 for(const width of [390,820,1280])for(const font of [32,16,24])for(const theme of ['light','dark'])for(const path of ['retry','success'])rows.push(config(width,font,theme,path));
 return rows;
}
try{for(const lang of mode==='timer'||mode==='probe'||mode==='recheck'||mode==='contexts'||mode==='focus-extra'||mode==='body'||mode==='extra'&&kind==='menu'?['de']:['de','en']){
 if(only.length&&!only.some(id=>id.startsWith(lang+'-')))continue;
 const f=await family(lang,kind);
 report.groups.push({lang,answers:f.n,events:digest(f.events.join(',')),day:f.current,groups:f.groups});
 try{for(const opts of cases()){
 const id=[lang,opts.width,opts.font,opts.theme,opts.path].join('-');
 if(only.length&&!only.includes(id))continue;
 const run={id,opts,path:opts.path,pics:lang==='de'&&(mode==='contexts'&&opts.path.endsWith('rights')||mode==='timer'||mode==='chapter'&&opts.width===390||mode==='body'||mode==='focus-extra'&&['delta','removed-topic','limit'].includes(opts.path)||mode==='matrix'&&opts.width===390&&opts.font===32&&opts.theme==='light'||mode==='qa'&&opts.path==='reject'),start:utc(),states:[],fail:[]};report.rows.push(run);
 let t;
 try{t=await start(browser,f,opts,run);await actions(t,f,run);run.status=run.fail.length?'failed':'passed'}
 catch(e){run.issue=e.message.split('\n')[0].slice(0,140);run.status='invalid';run.at=e.stack.split('\n').filter(l=>l.includes('.mjs:')).slice(-3)}
 finally{await t?.close();run.end=utc();console.log(id,run.status,run.issue||run.fail.join(','),run.end);save()}
 if(report.rows.filter(r=>r.issue).length>=2)throw Error('stop after two invalid cases');
 }}finally{await f.close()}
}}catch(e){report.stop=e.message.split('\n')[0]}
finally{await browser.close();report.end=utc();report.after=integrity();report.duration=Date.now()-begin;report.exit=report.stop||report.rows.some(r=>r.issue)?2:report.rows.some(r=>r.fail.length)?1:0;process.exitCode=report.exit;save()}
