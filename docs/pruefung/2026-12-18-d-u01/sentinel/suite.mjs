import {browserStarten,family,start,elternKindWaehlen,elternSeite,before,digest,integrity} from './fixture.mjs';
import {writeFileSync,readFileSync,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const [out,kind,mode]=process.argv.slice(2);mkdirSync(out);
const begin=Date.now(),utc=()=>new Date().toISOString();
const browser=await browserStarten(),driver=digest(readFileSync(process.argv[1]));
const report={begin:utc(),synthetic:true,utcDay:utc().slice(0,10),driver,fixture:digest(readFileSync(new URL('./fixture.mjs',import.meta.url))),kind,mode,before,browser:browser.version(),node:process.version,playwright:createRequire(import.meta.url)('playwright/package.json').version,groups:[],rows:[]};
const save=()=>writeFileSync(out+'/runs.json.gz',gzipSync(JSON.stringify(report)));
async function actions(t,f,run){
 const {p,screen,gate,release,wake,idle,confirm,close}=t;
 const press=k=>p.keyboard.press(k);
 const fail=(k,ok)=>{if(!ok)run.fail.push(k)};
 const arrived=async g=>{let timer;try{await Promise.race([g.arrived.promise,new Promise((_,no)=>timer=setTimeout(()=>no(Error('no request')),5000))])}finally{clearTimeout(timer)}};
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
 window.events=[];window.historyId=()=>history.state?.bqReading;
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
  return {tag,ms:Math.round(performance.now()),now:Date.now(),route:short(),history:history.length,child:children.indexOf(status.selected),role:status.role,owner:status.owner,stand:status.stand,busy:status.busy,last:status.last,loaded:status.loaded,error:status.error,reported:status.reported,data,scroll:scrollY,active,topic:box(gl?.querySelector('[data-pquest]')),open:q('#pMenuPopup')?.hidden===false,menu:box(q('#pSettings')),forecast:/nächsten beiden Aufgaben|next two grade-level questions/.test(gl?.innerText),pending:!!q('[data-glance-pending]'),line:text('#kSync'),notice:text('[data-parent-load-notice]'),retry:text('[data-parent-load-retry]'),work:text('[data-parent-work]'),help1:!!q('[data-parent-load-help]'),help2:!!q('[data-sync-details]'),error1:!!q('[data-sync-error="BQ-3001"]')};
 };
 },{children:f.children,id:f.ids[0],ids:f.events});
 const snap=async(tag,image=false)=>{await screen();const v=await p.evaluate(tag=>capture(tag),tag);run.states.push(v);
 if(image&&run.pics){const file=run.id+'-'+tag+'.png';await p.screenshot({path:out+'/'+file});v.photo=file;assert.equal(await p.evaluate(()=>scrollY),v.scroll)}
 return v};
 const checkpoint=async()=>Object.assign(run,await p.evaluate(()=>({events,frames})));
 const base=await snap('confirmed0');assert.ok(base.owner&&base.child===0&&base.data.base&&base.data.n===f.n&&base.data.school===1&&base.data.reject===0&&base.stand==='bestaetigt'&&!base.error&&base.last>0);
 if(f.kind==='focus'){
  assert.ok(base.forecast,'expected forecast');
  const g=gate();
  for(const child of [1,0]){await elternKindWaehlen(p,f.children[child]);const v=await snap('choose'+child);assert.equal(v.child,child)}
  for(let i=0;i<4;i++){await press('Tab');await snap('tab'+(i+1))}
  await wake();await arrived(g);const held=await snap('held',true);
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
  }else if(run.path==='delta')f.apply();
  release();await confirm();const result=await snap('confirmed',true);
  const last=run.states.at(-2);
  fail('final-data',result.data.base&&result.data.n===(run.path==='delta'?35:34)&&result.data.seq>base.data.seq&&result.last>base.last&&!result.error&&!result.data.reject&&!result.error1&&!result.help2&&!result.pending);
  if(run.path==='navigate')fail('no-return',result.route===last.route&&result.route.startsWith('#eltern/fach/')&&result.active.id!==held.active.id);
  else if(run.path==='scroll')fail('no-return',Math.abs(result.scroll-last.scroll)<500&&!result.active.visible);
  else if(run.path==='child')fail('new-child',result.child===1&&!result.forecast&&result.active.id!==held.active.id);
  else{
   fail('same-context',result.forecast&&result.child===0&&result.owner&&result.route===base.route);
   fail('final-focus',result.active.ring&&(run.path==='retry'? !['BODY','pMenu'].includes(result.active.id):result.active.id===held.active.id));
  }
  await press('Tab');await snap('next');
 }else await menu({t,f,p,run,press,fail,arrived,snap});
 await checkpoint();fail('errors',!run.stats.external&&!run.stats.errors.length);
}
async function menu({t,f,p,run,press,fail,arrived,snap}){throw Error('menu pending')}
function config(width,font,theme,path){return {width,font,theme,path,height:width===390?844:width===820?1180:900}}
function cases(){
 if(mode==='probe')return [config(390,32,'light','retry')];
 const rows=[];
 if(mode==='extra'){for(const path of ['limit','automatic','navigate','scroll','child','delta'])rows.push(config(390,32,'light',path));return rows}
 for(const width of [390,820,1280])for(const font of [32,16,24])for(const theme of ['light','dark'])for(const path of ['retry','success'])rows.push(config(width,font,theme,path));
 return rows;
}
try{for(const lang of mode==='probe'?['de']:['de','en']){
 const f=await family(lang,kind);
 report.groups.push({lang,answers:f.n,events:digest(f.events.join(',')),day:f.current,groups:f.groups});
 try{for(const opts of cases()){
 const id=[lang,opts.width,opts.font,opts.theme,opts.path].join('-');
 const run={id,opts,path:opts.path,pics:lang==='de'&&opts.width===390&&opts.font===32&&opts.theme==='light'&&mode!=='extra',start:utc(),states:[],fail:[]};report.rows.push(run);
 let t;
 try{t=await start(browser,f,opts,run);await actions(t,f,run);run.status=run.fail.length?'failed':'passed'}
 catch(e){run.issue=e.message.split('\n')[0].slice(0,140);run.status='invalid';run.at=e.stack.split('\n').filter(l=>l.includes('.mjs:')).slice(-3)}
 finally{await t?.close();run.end=utc();console.log(id,run.status,run.issue||run.fail.join(','),run.end);save()}
 if(report.rows.filter(r=>r.issue).length>=2)throw Error('stop after two invalid cases');
 }}finally{await f.close()}
}}catch(e){report.stop=e.message.split('\n')[0]}
finally{await browser.close();report.end=utc();report.after=integrity();report.duration=Date.now()-begin;report.exit=report.stop||report.rows.some(r=>r.issue)?2:report.rows.some(r=>r.fail.length)?1:0;process.exitCode=report.exit;save()}
