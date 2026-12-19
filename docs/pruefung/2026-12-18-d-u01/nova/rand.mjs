import {setup,prepare,pair,proof,cleanup,fs,htmlhash,app,assert} from './basis.mjs'
import {nav,inspect} from './s02-nav.mjs'
const name=process.argv[2]
fs.mkdirSync(name)
const save=x=>fs.appendFileSync(name+'/lauf.jsonl',JSON.stringify({utc:new Date().toISOString(),...x})+'\n')
try{
 const f=await setup(),p=f.page
 save({app,htmlhash,browser:p.context().browser().version(),synthetic:true,digest:f.digest,idHash:f.idhash})
 for(const route of ['retry','stay']){
  const o={lang:'de',width:1280,font:32,theme:'light',route}
  const id='de-light-1280-32-'+route
  save({id,stage:'start',data:await prepare(f,o)})
  await nav(f,o,async row=>{
   save({id,...row})
   if(!['ausstehend','BQ-3001','bestätigt'].includes(row.stage))return
   if(row.stage==='bestätigt'&&route==='retry')return
   await p.screenshot({path:name+'/'+route+'-'+row.stage+'.png'})
   assert.equal(await p.evaluate(()=>scrollY),row.view.y)
  })
 }
 const scope=f.storage.basis+'/**'
 for(const [lang,width,font,theme] of [['en',1280,16,'dark'],['de',390,32,'dark']])for(const mode of ['lesen']){
  const id=[lang,theme,width,font,mode].join('-')
  const note=async stage=>{
   const data=await proof(f),view=await inspect(p)
   const text=await p.locator('#pGlance [data-pquest]').first().innerText()
   save({stage,id,data,view,text})
   if(['vor','nach'].includes(stage)){
    await p.screenshot({path:name+'/'+id+'-'+stage+'.png'})
    assert.equal(await p.evaluate(()=>scrollY),view.y)
   }
   return {view,data}
  }
  save({id,stage:'start',data:await prepare(f,{lang,width,font,theme})})
  await pair(f)
  const {data:initial}=await note('A-B-A')
  const gate=Promise.withResolvers()
  let waiting=0
  const block=async r=>{waiting++;await gate.promise;await r.continue()}
  await p.route(scope,block)
  try{
   await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))
   await p.waitForFunction(()=>/Syncing data|Daten werden synchronisiert/.test(document.querySelector('#kSync')?.innerText))
   for(let i=0;i<4;i++)await p.keyboard.press('Tab')
   const {view:pending}=await note('tab-4')
   const wheel=async y=>{
    const v=await inspect(p)
    const goal=Math.min(Math.max(0,Math.round(y)),v.max)
    if(v.y!==goal){await p.mouse.wheel(0,goal-v.y);await p.waitForFunction(y=>scrollY===y,goal)}
   }
   if(mode!=='tab'){
    await p.mouse.click(2,2)
    if(mode==='anfang')await wheel(0)
    else if(mode==='ende')await wheel(pending.max)
    else {
     const target=width===1280?512:font===16?200:1000
     await wheel(target)
     if(mode==='wechsel'){await note('vor-wechsel');await wheel(target+150)}
    }
   }else if(width===1280){await wheel(512)}
   const {view:a}=await note('vor')
   assert.equal(a.a.focus,mode==='tab')
   assert.ok(waiting>0)
   gate.resolve()
   await p.waitForFunction(seq=>JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')).folge>seq&&!document.querySelector('[data-parent-load-notice]')&&/^(Last synced|Zuletzt synchronisiert)/.test(document.querySelector('#kSync')?.innerText),initial.seq)
   const {view:b,data}=await note('nach')
   assert.ok(data.forecast&&data.done===2&&data.stored===35&&data.rejected===0)
   console.log(id,a.a.tag,b.a.tag,'y',a.y,b.y,'max',a.max,b.max,'first',a.first.top,b.first.top,'delta',b.first.top-a.first.top)
  }finally{gate.resolve();await p.unroute(scope,block)}
 }
 save({errors:f.errors})
}finally{await cleanup()}
