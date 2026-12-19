/* Big Quest #456 D-06 R02, Sentinel QP01 R01. Offline Chromium, synthetic accounts only. */
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {createRequire} from 'node:module'
const source=path.resolve(process.argv[2]), expected=process.argv[3], label=process.argv[4]
const sha=s=>createHash('sha256').update(s).digest('hex')
const git=(...args)=>execFileSync('git',['--no-optional-locks','-C',source,...args],{encoding:'utf8'}).trim()
const check=()=>({head:git('rev-parse','HEAD'),status:git('status','--porcelain'),index:sha(fs.readFileSync(source+'/index.html'))})
const before=check()
if(before.status || before.head!==expected)throw Error('wrong baseline '+JSON.stringify(before))
const {appLesen}=await import(source+'/werkzeug/module.mjs')
const require=createRequire(import.meta.url)
const lib=process.env.QA_PLAYWRIGHT||'/workspace/work/src/node_modules/playwright'
const {chromium}=require(lib)
const origin='https://localhost/'
const base=appLesen('utf8',{bauart:'test'})
const css=fs.readFileSync(source+'/styleguide/bausteine.css')
const now='2026-12-18T12:05:00Z', title='SYNTHETIC-EVAL-456', ev='#eltern/evaluations?kind=alt0', home='#eltern?kind=alt0'
const out=fs.openSync(label+'.jsonl','wx')
const write=x=>fs.writeSync(out,JSON.stringify(x)+'\n')
const start=Date.now(), stamp=()=>new Date().toISOString()
const script=fs.readFileSync(import.meta.filename)
const snapshot=label+'.mjs'
if(!fs.existsSync(snapshot))fs.writeFileSync(snapshot,script,{flag:'wx'})
function setup(){
  localStorage.clear()
  const actor='p_synthparent'
  let stopSync,job
  window.seed=({lang,kids,route})=>{
    const names=kids.map(c=>c.user)
    parentAccess=true
    ID_STORAGE=true
    APP_ACCOUNTS.users.splice(0,APP_ACCOUNTS.users.length,{id:actor,user:'Synth Parent',role:'parent',kinder:names},...kids)
    adultUser=APP_ACCOUNTS.users[0]
    kontoOffen.set(actor,{art:'parent',anmeldename:'Synth Parent'})
    localStorage.setItem('bq2_parentLang',JSON.stringify(lang))
    for(const c of kids)for (const [k,v] of Object.entries(c.data))localStorage.setItem('bq2_'+c.id+'__'+k,JSON.stringify(v))
    // Synthetic account graph and in-memory transport. No navigation, rendering, draft or confirmation substitutes.
    verbindungen=()=>({kinder:kids.filter(c=>adultUser.kinder.includes(c.user)).map(c=>({id:c.id,name:c.user,pre:'bq2_'+c.id+'__'})),eltern:[actor],familie:'p_synthfamily',familien:[{id:'p_synthfamily'}],offen:[],verzeichnis:{}})
    kontoKontenAuffrischen=()=>{}
    window.permit=(id,yes)=>{const user=kids.find(c=>c.id===id).user;adultUser.kinder=names.filter(u=>u===user?yes:adultUser.kinder.includes(u))}
    kontoZugang=()=>({})
    anmAbgleich=({ablage})=>new Promise((resolve,reject)=>{
      stopSync=mode=>{
        if(mode==='offline'){reject(Object.assign(new Error('synthetic offline'),{code:'offline'}));return}
        const verworfen=mode==='rejection'?[{bereich:'person:'+actor,kennung:actor,id:'abc22123-4567-4879-9abc-123456789abc',grund:'rolle-darf-nicht',typ:'person_set'}]:[]
        const bereiche=Object.fromEntries([...anmPflichtbereiche({ablage,konto:kontoIch(),now:Date.now()})].map(name=>[name,{ok:true,vollstaendig:true,ohneSchluessel:0,leer:true,verworfen:verworfen.filter(v=>v.bereich===name)}]))
        const bericht={bereiche,verworfen,veraltet:[]}
        observeSyncRejections(ablage,bericht,Date.now())
        resolve({inDieApp:0,erneuerungOffen:[],bestaetigt:[],warnungen:[],abgelaufen:[],erneuert:[],bericht})
      }
    })
    window.beginSync=()=>{stopSync=null;job=kontoAbgleich()}
    window.waiting=()=>!!stopSync
    window.endSync=mode=>{stopSync(mode);return job.then(()=>{})}
    const nodes=new WeakMap();let idx=0
    const node=n=>n?(nodes.get(n)||nodes.set(n,++idx).get(n)):null
    const desc=n=>n?[n.id||n.name||n.getAttribute('data-parent-child')||n.getAttribute('data-d06-child')||n.getAttribute('data-eval-action')||n.tagName,node(n)]:null
    const trace=[]
    const compact=()=>({route:location.hash,view:state.pview,kid:viewedKid(),access:adultUser?.kinder?.join(',')||null,session:parentAccess,screen:state.screen,focus:desc(document.activeElement),draft:schoolEvaluationDraft?.title??null})
    for (const kind of ['focusin','pointerdown','pointerup','click','input','keydown','keyup','toggle','hashchange','popstate'])window.addEventListener(kind,e=>{
      if(e.target instanceof Element||e.target===window)trace.push([e.type,e.isTrusted,e.key||null,e.target===window?null:desc(e.target),compact()])
    },true)
    const nav=[]
    for(const key of ['pushState','replaceState']){
      const f=history[key]
      history[key]=function(...args){const prior=location.hash;const r=f.apply(this,args);if(key==='pushState'||prior!==location.hash)nav.push([key,prior,location.hash]);return r}
    }
    window.read=()=>{
      const root=document.querySelector('#aboutBody'), q=sel=>root.querySelector(sel)
      const active=document.activeElement,rect=active.getBoundingClientRect()
      const text=root.innerText,field=q('[name=title]'),d=schoolEvaluationDraft
      return {...compact(),date:new Date().toISOString(),routeKid:state.routeKidId,selected:q('[data-selected-child]')?.dataset.selectedChild||null,
        field:field?.value??null,fieldVisible:!!field?.getClientRects().length,draftChild:d?.child||null,draftId:d?.revision??null,lang:root.lang,
        focusVisible:active!==document.body&&rect.height>0&&rect.bottom>0&&rect.top<innerHeight&&rect.left<innerWidth&&rect.right>0,
        focusLabel:active!==document.body?active.innerText.slice(0,120):null,
        notice:q('#pRouteUnavailable,#pRouteNoContent')?.innerText||null,status:[...root.querySelectorAll('[role=status]')].filter(e=>e.getClientRects().length).map(e=>e.innerText.slice(0,230)).slice(0,5),
        selectedText:q('[data-selected-child]')?.innerText,children:[...root.querySelectorAll('[data-d06-child]')].map(e=>[e.dataset.d06Child,e.innerText,!!e.getClientRects().length,node(e)]),
        summary:q('[data-issue][open]')?.dataset.issue,menu:q('#pMenu')?.ariaExpanded,trigger:q('#pKidTrigger')?.ariaExpanded,
        sync:q('[data-sync-line]')?.innerText,stand:kontoStatus.stand,err:kontoStatus.fehler,count:scopedRejectionCount(),
        first:text.slice(0,370),displayed:kids.map(k=>[k.id,text.includes(k.data.name)||text.includes(k.user)]),
        entryPresent:text.includes('SYNTHETIC-EVAL-456')||[...root.querySelectorAll('input,textarea')].some(e=>e.value.includes('SYNTHETIC-EVAL-456')),
        nav:nav.splice(0),events:trace.splice(0),eventErrors:[...eventErrors]}
    }
    window.learning=()=>kids.map(c=>[c.id,kidRead(c,'attempts',[]),kidRead(c,'ev',{})])
    state.screen='about';state.aboutTab='sheets'
    document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')})
    aboutChrome()
    history.replaceState(null,'',route)
    applyParentRoute()
  }
}
const body=base.replace('/*BQ_SPEICHER*/null','{"art":"github","basis":"http://127.0.0.1:1/","repo":"synthetic/offline","wurzel":""}')
  .replace('const bootLine=$(\'#bqBoot\');',()=>`const bootLine=$('#bqBoot');bootLine.hidden=true;(${setup})();return;`)
if(!body.includes('window.seed='))throw Error('No synthetic injection')
const browser=await chromium.launch({executablePath:process.env.BQ_CHROMIUM})
const cfg={timezoneId:'UTC',hasTouch:true,viewport:{width:820,height:844},serviceWorkers:'block',offline:true}
write({kind:'header',stamp:stamp(),repo:source,before,node:process.version,pw:require(lib+'/package.json').version,chromium:browser.version(),browserPath:process.env.BQ_CHROMIUM,cfg,now,shaHarness:sha(script),shaCSS:sha(css),shaBundle:sha(base),shaServed:sha(body),args:process.argv.slice(2)})
const cases=[]
async function run(lang,id,bodyFn){
  const prefix=id.startsWith('S')?'p_':''
  const kids=[1,0,2].map(n=>({id:prefix+'alt'+n,user:'Alias'+n,role:'student',data:{name:['SynthAlpha','SynthBravo','SynthCharlie'][n],total:12+n,tried:['numbers'],ev:{numbers:[['2026-12-15',1,1]]},attempts:[{day:'2026-12-15',skill:'numbers',level:1,attempt:1,ok:true,help:false,qid:'synthetic-'+n}]}}))
  const input={lang,kids,route:(id.startsWith('B')?home:ev).replace('=alt0','='+prefix+'alt0')}
  const p=await browser.newPage({...cfg,locale:lang==='de'?'de-DE':'en-US'})
  p.setDefaultTimeout(2500)
  const r={kind:'case',id,lang,stamp:stamp(),input,dataHash:sha(JSON.stringify(input)),checks:[],frames:[],dialogs:[],errors:[],denied:[]}
  const tick=Date.now()
  let answer=false
  p.on('dialog',async d=>{r.dialogs.push({type:d.type(),message:d.message(),answer});await (answer?d.accept():d.dismiss())})
  p.on('pageerror',e=>r.errors.push(e.stack?.slice(0,600)||e.message))
  await p.route('**/*',route=>{if(route.request().isNavigationRequest()&&route.request().url()===origin)return route.fulfill({body,contentType:'text/html; charset=utf-8'});if(route.request().url()===origin+'styleguide/bausteine.css')return route.fulfill({body:css,contentType:'text/css; charset=utf-8'});r.denied.push(route.request().url().slice(0,120));return route.abort()})
  await p.clock.setFixedTime(new Date(now))
  const snap=async label=>{const f=await p.evaluate(()=>read());r.frames.push({label,...f,dialogs:r.dialogs.length});return f}
  const check=(name,value)=>r.checks.push([name,!!value])
  const route=async dest=>{
    await p.evaluate(dest=>new Promise((resolve,reject)=>{
      if(location.hash===dest){resolve();return}
      const timeout=setTimeout(()=>reject(new Error('no hashchange: '+dest)),2500)
      window.addEventListener('hashchange',()=>{clearTimeout(timeout);resolve()},{once:true})
      location.hash=dest
    }),dest)
  }
  const action=sel=>p.locator(sel).click()
  const syncStart=async()=>{await p.evaluate(()=>beginSync());await p.waitForFunction(()=>waiting())}
  const syncEnd=mode=>p.evaluate(mode=>endSync(mode),mode)
  const permit=(id,yes)=>p.evaluate(([id,yes])=>permit(id,yes),[prefix+id,yes])
  const answerWith=a=>{answer=a}
  try{
    await p.goto(origin)
    await p.evaluate(x=>seed(x),input)
    r.css=await p.evaluate(async()=>{await document.fonts.ready;return [...document.styleSheets].filter(s=>s.href?.endsWith('/styleguide/bausteine.css')&&s.cssRules.length).map(s=>s.cssRules.length)})
    if(!r.css.length)throw Error('missing CSS')
    r.readback=await p.evaluate(()=>learning())
    if(JSON.stringify(r.readback)!==JSON.stringify(kids.map(c=>[c.id,c.data.attempts,c.data.ev])))throw Error('wrong learning data')
    await snap('seed')
    if(id.startsWith('B')){await route(ev);await snap('evaluation route')}
    await action('[data-eval-action=open]')
    const titleField=p.locator('#pSchoolEvaluation [name=title]')
    await titleField.fill(title)
    const initial=await snap('draft')
    if(initial.field!==title||initial.draft!==title||initial.kid!=='Alias0'||!initial.fieldVisible||!initial.lang.startsWith(lang))throw Error('wrong baseline')
    const kept=f=>f.draft===title&&f.draftId===initial.draftId&&f.draftChild===prefix+'alt0'
    const hidden=f=>!f.entryPresent&&!f.displayed[1][1]&&!f.selected
    await bodyFn({p,snap,check,action,route,permit,r,initial,kept,hidden,answerWith,syncStart,syncEnd})
    check('no JS errors',r.errors.length===0)
    r.status=r.checks.every(c=>c[1])?'passed':'failed'
  }catch(e){r.exception=String(e.stack||e).slice(0,1100);r.status='invalid';await snap('exception').catch(()=>{})}
  finally{await p.close();r.ms=Date.now()-tick;write(r);cases.push(r);console.log(lang,id,r.status,r.checks.filter(c=>!c[1]).map(c=>c[0]),r.errors,r.exception||'')}
}
const success=f=>f.status.some(t=>/wieder verfügbar|available again/i.test(t))
const allow0=f=>f.selected==='Alias0'&&f.kid==='Alias0'
const allow1=f=>f.selected==='Alias1'&&f.kid==='Alias1'
const matrix={}
const register=(id,fn)=>matrix[id]=fn
const onePrompt=r=>r.dialogs.length===1&&r.dialogs[0].type==='confirm'
const evalKept=(f,t)=>t.kept(f)&&allow0(f)&&f.fieldVisible&&f.field===title
const blocked=async(t,id='alt0')=>{
  await t.permit(id,false)
  await t.route('#eltern?kind='+id)
  const f=await t.snap('blocked')
  t.check('blocked',!!f.notice&&f.focus[0]==='pRouteUnavailable'&&f.focusVisible&&t.kept(f)&&!f.entryPresent&&!f.selected&&!f.displayed.find(c=>c[0]===id)[1])
}
const retry=async(t,id='alt0')=>{
  await blocked(t,id)
  await t.permit(id,true)
  await t.snap('regained')
  await t.action('#pRouteRetry')
  return t.snap('retry')
}
async function recoverCheck(t,f){
  t.check('retry retained',allow0(f)&&t.kept(f)&&!f.notice&&!t.r.dialogs.length)
  t.check('retry focus',success(f)&&f.focusVisible)
  return allow0(f)&&t.kept(f)&&!f.notice
}

for(const accepted of [false,true]){
 register(accepted?'H2':'H1',async t=>{
  const f=await retry(t)
  if(!await recoverCheck(t,f))return
  t.answerWith(accepted)
  await t.action('#pHelp')
  const h=await t.snap('headerHelp')
  if(!accepted){
    t.check('cancel keeps draft and context',t.kept(h)&&allow0(h)&&(h.route===home||evalKept(h,t)))
    t.check('cancel focus',h.focusVisible)
    if(h.route!==ev)await t.route(ev)
    t.check('restored title in UI',evalKept(await t.snap('reopen'),t))
  }else{
    t.check('help opened',h.view==='help'&&allow0(h))
    t.check('no silent loss on help',t.kept(h)||(onePrompt(t.r)&&h.draft===null))
  }
 })
 register(accepted?'R2':'R1',async t=>{
  t.answerWith(accepted)
  const f=await retry(t,'alt1')
  t.check('one prompt',onePrompt(t.r))
  if(accepted)t.check('confirmed target',allow1(f)&&!f.draft&&success(f)&&!f.entryPresent&&f.focusVisible)
  else{
   t.check('cancelled keeps title & profile',t.kept(f)&&!allow1(f)&&(evalKept(f,t)||!!f.notice))
   t.check('no false success',!success(f))
   t.check('focus after cancel',f.focusVisible&&!success(f))
  }
 })
 register(accepted?'D2':'D1',async t=>{
  await blocked(t)
  await t.action('[data-d06-list] summary')
  const list=await t.snap('openList')
  t.check('list alternatives',list.children.length===2&&list.children.every(c=>c[2]))
  t.answerWith(accepted)
  await t.action('[data-d06-child=alt1]')
  const f=await t.snap('choose')
  t.check('one prompt',onePrompt(t.r))
  if(accepted)t.check('confirmed target',allow1(f)&&!f.draft&&!f.entryPresent&&f.route==='#eltern?kind=alt1'&&f.focusVisible)
  else t.check('cancelled',t.kept(f)&&t.hidden(f)&&!success(f)&&!!f.notice&&f.focusVisible&&f.focus[0]==='alt1')
 })
 register(accepted?'P2':'P1',async t=>{
  await t.action('#pKidTrigger')
  await t.snap('popup')
  t.answerWith(accepted)
  await t.action('[data-parent-child=Alias1]')
  const f=await t.snap('choose')
  t.check('one prompt',onePrompt(t.r))
  if(accepted)t.check('confirmed target',allow1(f)&&!f.draft&&!f.entryPresent&&f.route==='#eltern/evaluations?kind=alt1'&&f.focusVisible)
  else t.check('cancelled',evalKept(f,t)&&!success(f)&&f.focusVisible)
 })
}
for (const [id,target,code] of [
 ['U1','#eltern?x=?&kind=dead','BQ-2007'],
 ['U2','#eltern?x=&kind=dead','BQ-2007'],
 ['U3','#eltern?x=%3F&kind=dead','BQ-2007'],
 ['U4','#eltern?x=?&kind=','BQ-2002'],
 ['U5','#eltern?kind=alt1&x=?&kind=dead','BQ-2002'],
 ['U6','#eltern?kind=alt1&x=&kind=dead','BQ-2002'],
 ['U7','#eltern?kind=dead?kind=alt1','BQ-2007'],
 ['U8','#eltern?x=?&kind=dead','BQ-2007'],
 ['U9','#eltern?x=&kind=dead','BQ-2007']
]){
 register(id,async t=>{
   if(id==='U1'||id==='U2')await t.permit('alt0',false)
   await t.route(target)
   const f=await t.snap('target')
   t.check('no auto-selection',!f.selected&&!f.kid&&!f.entryPresent&&f.route===target)
   t.check('correct notice',f.notice?.includes(code)&&f.focus[0]==='pRouteUnavailable'&&f.focusVisible)
   t.check('draft & no prompt',t.kept(f)&&!t.r.dialogs.length)
   await t.permit('alt0',true)
   await t.route(ev)
   t.check('title in UI',evalKept(await t.snap('reopen'),t))
 })
}
register('L1',async t=>{
  await blocked(t)
  await t.p.keyboard.press('Tab')
  const b=await t.snap('tab')
  t.check('link reachable',b.focus[0]==='pRouteHelp'&&b.focusVisible)
  await t.p.keyboard.press('Enter')
  const h=await t.snap('issueHelp')
  t.check('issue help',h.summary==='BQ-2007'&&t.hidden(h)&&t.kept(h)&&h.focusVisible)
  await t.action('#pHelpBack')
  await t.p.waitForFunction(()=>!!document.querySelector('#pRouteUnavailable'))
  const a=await t.snap('return')
  t.check('return',a.route===home&&a.focus[0]==='pRouteUnavailable'&&a.focusVisible&&t.hidden(a)&&t.kept(a))
  await t.action('#pRouteRetry')
  const f=await t.snap('retry-denied')
  t.check('remains blocked',!!f.notice&&t.kept(f)&&t.hidden(f)&&!success(f)&&f.focusVisible)
})
register('L2',async t=>{
  await blocked(t)
  await t.p.evaluate(()=>{
    document.querySelector('[data-d06-list]').addEventListener('toggle',e=>{window.opened=e.target.open},{once:true})
  })
  await t.action('[data-d06-list] summary')
  await t.p.waitForFunction(()=>window.opened===true)
  await t.snap('openList')
  await t.permit('alt1',false)
  await t.action('[data-d06-child=alt1]')
  const f=await t.snap('accessLostBeforeCommit')
  t.check('lost access',t.kept(f)&&t.hidden(f)&&!f.displayed[0][1]&&!t.r.dialogs.length&&f.focusVisible&&!!f.notice&&f.children.length===1&&f.children[0][0]==='alt2')
})
for (const [id,sel] of [['E1','#pHelp'],['E2','#pPractice'],['E3','[data-eval-back]'],['E4','[data-plang]'],['E5','#pAbout']]){
 register(id,async t=>{
  if(sel==='#pPractice'||sel==='#pAbout')await t.action('#pMenu')
  await t.action(sel)
  const f=await t.snap('action:'+sel)
  t.check('focus after action',f.focusVisible)
  t.check('draft retained',t.kept(f)&&allow0(f))
  if(sel==='[data-plang]')t.check('language changed',f.lang!==t.initial.lang&&evalKept(f,t)&&f.focusVisible)
  if(f.route!==ev)await t.route(ev)
  t.check('title in UI',evalKept(await t.snap('reopen'),t))
 })
}
register('E6',async t=>{
  await t.route(home)
  const f=await t.snap('same-child-overview')
  t.check('draft retained',t.kept(f)&&allow0(f))
  t.check('focus',f.focusVisible)
  await t.route(ev)
  t.check('title in UI',evalKept(await t.snap('reopen'),t))
})
register('E7',async t=>{
  await t.action('#pKidTrigger')
  await t.action('[data-parent-child=Alias0]')
  const f=await t.snap('same-child-chooser')
  t.check('same child',evalKept(f,t)&&f.focusVisible&&!t.r.dialogs.length)
})
register('S1',async t=>{
  for(const mode of ['accept','rejection','offline','accept']){
    await t.syncStart()
    const f=await t.snap('pending '+mode)
    t.check('pending '+mode,f.stand==='laeuft'&&/Syncing|synchronisiert …/.test(f.sync)&&evalKept(f,t)&&f.focusVisible&&f.focus[1]===t.initial.focus[1])
    await t.syncEnd(mode)
    const h=await t.snap(mode)
    t.check('state '+mode,evalKept(h,t)&&h.focusVisible&&h.focus[1]===t.initial.focus[1])
    t.check('result '+mode,mode==='accept'?h.stand==='bestaetigt'&&!h.count&&/Last synced|Zuletzt synchronisiert/.test(h.sync):mode==='rejection'?h.count===1&&/Zurückweisung|rejection/.test(h.sync):h.err==='offline'&&/Sync failed|fehlgeschlagen/.test(h.sync))
  }
})
for (const [id,mode] of [['S2','same'],['S3','lost'],['S4','idle']]){
 register(id,async t=>{
  const p=t.p
  await t.action('#pMenu')
  const s=await t.snap('menu')
  if(mode!=='idle'){
    await p.locator('#pPractice').hover()
    if(!await p.locator('#pPractice').evaluate(el=>el.matches(':hover')))throw Error('real pointer did not land on pPractice')
    await p.mouse.down()
  }
  const b=await t.snap('before-sync')
  if(mode!=='idle'&&!b.events.some(e=>e[0]==='pointerdown'&&e[3][0]==='pPractice'))throw Error('pointerdown outside target')
  await t.syncStart()
  const f=await t.snap('pending')
  if(mode==='lost')await t.permit('alt0',false)
  await t.syncEnd('accept')
  const h=await t.snap('after-sync')
  t.check('sync states',f.stand==='laeuft'&&h.stand==='bestaetigt'&&f.menu==='true'&&t.kept(f))
  if(mode==='lost')t.check('closed & no old data',h.menu!=='true'&&t.hidden(h)&&!!h.notice&&h.focusVisible)
  else t.check('same menu & focus',s.menu==='true'&&h.menu==='true'&&t.kept(h)&&b.focus[1]===h.focus[1]&&h.focusVisible)
  t.answerWith(true)
  if(mode!=='idle')await p.mouse.up()
  const a=await t.snap('finish')
  const entries=a.nav.filter(n=>n[0]==='pushState').length
  if(mode==='same'){
    t.check('one selection',entries===1&&a.view==='practice')
    t.check('no silent loss on selection',t.kept(a)||onePrompt(t.r))
  }
  else t.check('no selection',entries===0&&!t.r.dialogs.length&&(mode==='lost'?t.hidden(a)&&!!a.notice:evalKept(a,t)))
 })
}
register('T1',async t=>{
  await t.p.locator('#pKidTrigger').tap()
  await t.snap('menu')
  await t.p.locator('[data-parent-child=Alias1]').tap()
  const f=await t.snap('tap-cancel')
  t.check('cancel touch',onePrompt(t.r)&&evalKept(f,t)&&f.focusVisible&&!success(f))
})
register('T2',async t=>{
  await blocked(t,'alt1')
  await t.permit('alt1',true)
  await t.p.keyboard.press('Tab')
  await t.p.keyboard.press('Tab')
  const k=await t.snap('keyboard-retry')
  t.check('retry reachable',k.focus[0]==='pRouteRetry'&&k.focusVisible)
  await t.p.keyboard.press('Enter')
  const f=await t.snap('keyboard-cancel')
  t.check('cancel via keyboard',onePrompt(t.r)&&t.kept(f)&&!allow1(f)&&!success(f)&&f.focusVisible)
})
register('E8',async t=>{
  await blocked(t)
  await t.p.locator('#pHelp').tap()
  const f=await t.snap('blocked-header-help')
  t.check('cancel from blocked',t.kept(f)&&t.hidden(f)&&!!f.notice&&f.focusVisible&&!success(f))
})
for (const yes of [false,true]){
 register(yes?'X2':'X1',async t=>{
  t.answerWith(yes)
  await t.action('#parentClose')
  const h=await t.snap('logout')
  t.check('voluntary protection',onePrompt(t.r))
  if(yes)t.check('confirmed logout',!h.session&&h.draft===null&&!h.entryPresent&&h.screen==='login')
  else t.check('cancelled logout',h.session&&evalKept(h,t)&&h.focusVisible)
 })
 register(yes?'B2':'B1',async t=>{
  t.answerWith(yes)
  await t.p.evaluate(()=>new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('missing hashchange')),2500)
    window.addEventListener('hashchange',()=>{clearTimeout(timer);resolve()},{once:true})
    history.back()
  }))
  const h=await t.snap('browser back')
  if(yes)t.check('deliberate leave',h.route===home&&(t.kept(h)||onePrompt(t.r))&&allow0(h))
  else t.check('cancelled back',t.kept(h)&&allow0(h)&&h.focusVisible)
 })
 register(yes?'V2':'V1',async t=>{
  t.answerWith(yes)
  const target='#eltern?x=?&kind=alt1'
  await t.route(target)
  const h=await t.snap('valid question mark query')
  t.check('explicit prompt',onePrompt(t.r))
  if(yes)t.check('confirmed switch',allow1(h)&&!h.entryPresent&&h.draft===null)
  else t.check('cancelled switch',evalKept(h,t)&&h.focusVisible&&!success(h))
 })
}
try{for(const lang of ['de','en'])for(const [id,test] of Object.entries(matrix))await run(lang,id,test)}
finally{await browser.close()}
const after=check()
const code=cases.some(c=>c.status!=='passed')||JSON.stringify(after)!==JSON.stringify(before)?1:0
write({kind:'footer',stamp:stamp(),after,ms:Date.now()-start,exitCode:code});fs.closeSync(out)
process.exitCode=code
