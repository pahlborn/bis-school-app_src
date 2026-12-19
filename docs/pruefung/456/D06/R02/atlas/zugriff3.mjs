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
        resolve({inDieApp:1,erneuerungOffen:[],bestaetigt:[],warnungen:[],abgelaufen:[],erneuert:[],bericht})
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
  const kids=[0,1,2].map(n=>({id:prefix+'alt'+n,user:'Alias'+n,role:'student',data:{name:['SynthAlpha','SynthBravo','SynthCharlie'][n],total:12+n,tried:['numbers'],ev:{numbers:[['2026-12-15',1,1]]},attempts:[{day:'2026-12-15',skill:'numbers',level:1,attempt:1,ok:true,help:false,qid:'synthetic-'+n}]}}))
  const input={lang,kids,route:['S5','S7'].includes(id)?'#eltern/evaluations':ev.replace('=alt0','='+prefix+'alt0')}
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


for (const id of ['S5','S6','S7','S8']){
 register(id,async t=>{
  await t.syncStart()
  const b=await t.snap('sync pending')
  t.check('pending',b.stand==='laeuft'&&evalKept(b,t)&&b.focusVisible)
  await t.permit('alt0',false)
  await t.syncEnd('accept')
  const h=await t.snap('after access lost')
  t.check('no unauthorized data',!h.entryPresent&&!h.displayed[0][1]&&!h.selected)
  t.check('notice & focus',!!h.notice&&h.focusVisible&&!t.r.dialogs.length)
  if(id==='S7'||id==='S8'){
    await t.action('#pHelp')
    const f=await t.snap('help after loss')
    t.check('still no unauthorized data',!f.entryPresent&&!f.displayed[0][1]&&!f.selected)
  }
 })
}
try{for(const lang of ['de','en'])for(const [id,test] of Object.entries(matrix))await run(lang,id,test)}
finally{await browser.close()}
const after=check()
const code=cases.some(c=>c.status!=='passed')||JSON.stringify(after)!==JSON.stringify(before)?1:0
write({kind:'footer',stamp:stamp(),after,ms:Date.now()-start,exitCode:code});fs.closeSync(out)
process.exitCode=code
