import {setup,prepare,proof,cleanup,page,sync,tabb,fs,htmlhash,app,assert} from './basis.mjs'
import {nav} from './s02-nav.mjs'
import {bbox,pixels,targets,toggles} from './s02-pixel.mjs'
const [name,lang,filter='']=process.argv.slice(2)
fs.mkdirSync(name)
const save=x=>fs.appendFileSync(name+'/lauf.jsonl',JSON.stringify({utc:new Date().toISOString(),...x})+'\n')
const previous=fs.readFileSync('s02-'+lang+'/lauf.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l))
assert.equal(htmlhash,'9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5')
assert.equal(previous[0].htmlhash,'19358a4717ea38a6b76e00b5a8c0f323fb474e369a4f3782edbc34d534214d25')
try{
 const f=await setup(),p=f.page
 assert.equal(f.digest,previous[0].digest)
 save({app,htmlhash,browser:p.context().browser().version(),lang,synthetic:true,digest:f.digest,idHash:f.idhash})
 for(const width of [390,820,1280])for(const font of [32,24,16])for(const theme of ['light','dark'])for(const route of ['retry','stay']){
  const o={lang,theme,width,font,route}
  const id=[lang,theme,width,font,route].join('-')
  if(filter&&!new RegExp(filter).test(id))continue
  try{
   const output=x=>save({id,...x})
   const checkClicks=width===390&&font===32
   const ref=previous.find(r=>r.id===id&&r.stage==='storycap')
   output({stage:'Start',data:await prepare(f,o)})
   await nav(f,o,async ({stage,data,view})=>output({stage,data,active:view.a,y:view.y,height:view.height}))
   await page(p,'extras')
   output({stage:'Extras',data:await proof(f)})
   await tabb(p,'[data-help="abgleich"]',true)
   const steps=await tabb(p,'[data-help="storycap"]')
   const sel='[data-help="storycap"]'
   let x
   if(checkClicks)x=await targets(p,'storycap',o,'',false)
   else{
    const m=await p.locator(sel).evaluate(bbox)
    assert.ok(m.focus&&m.inview)
    const data=await pixels(p,sel,m,'',false)
    x={m,data}
   }
   const compare={geometry:JSON.stringify(x.m)===JSON.stringify(ref.m),pixels:JSON.stringify(x.data)===JSON.stringify(ref.data),clicks:checkClicks?JSON.stringify(x.actions)===JSON.stringify(ref.actions):null}
   output({stage:'storycap',steps,...x,compare})
   if(checkClicks)output({stage:'switch',result:await toggles(p)})
   if(checkClicks)await sync(p)
   const end=await proof(f)
   output({stage:'end',data:end,errors:f.errors})
   console.log(id,compare.geometry,compare.pixels,compare.clicks,x.m.hits,x.data.visible,x.data.misses,x.data.cross,x.data.touching,x.data.textHits,(x.actions||[]).filter(a=>!a.correct||!a.back).map(a=>a.key))
  }catch(error){save({id,error:error.message.split('\n')[0]});console.log(id,error.message.split('\n')[0]);throw error}
 }
}finally{await cleanup()}
