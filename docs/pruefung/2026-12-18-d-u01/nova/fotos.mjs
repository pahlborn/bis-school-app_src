import {setup,prepare,proof,cleanup,page,sync,tabb,fs,htmlhash,app,assert,actualRejection} from './basis.mjs'
import {nav} from './s02-nav.mjs'
import {targets,toggles} from './pixels2.mjs'
import {targets as other} from './pixels11.mjs'
const [name,lang,filter='']=process.argv.slice(2)
fs.mkdirSync(name)
const save=x=>fs.appendFileSync(name+'/lauf.jsonl',JSON.stringify({utc:new Date().toISOString(),...x})+'\n')
try{
const f=await setup(),p=f.page
save({app,htmlhash,browser:p.context().browser().version(),lang,synthetic:true,digest:f.digest,idHash:f.idhash})
for(const lang of ["de","en"])for(const width of [390,820,1280])for(const font of [32,24,16])for(const theme of ['light','dark'])for(const route of ['retry','stay']){
 const o={lang,theme,width,font,route}
 const id=[lang,theme,width,font,route].join('-')
 if(filter&&!new RegExp(filter).test(id))continue
 try{
 const output=x=>save({id,...x})
 const samples=width===390&&font===32&&route==='retry'
 async function photo(stage){
 if(!samples)return
 const y=await p.evaluate(()=>scrollY)
 await p.screenshot({path:name+'/'+id+'-'+stage+'.png'})
 assert.equal(await p.evaluate(()=>scrollY),y)
 }
 output({stage:'Start',data:await prepare(f,o)})
 await nav(f,o,async x=>{
 output(x)
 if(['ausstehend','BQ-3001','wiederholen','bestätigt'].includes(x.stage))await photo(x.stage)
 })
 await page(p,'extras')
 output({stage:'Extras',data:await proof(f)})
 const a=await other(p,'abgleich',o,name+'/'+id,samples)
 output({stage:'abgleich',...a})
 await tabb(p,'[data-help="storycap"]')
 await photo('Pisolala')
 const x=await targets(p,'storycap',o,name+'/'+id,samples)
 output({stage:'storycap',...x})
 console.log(id,a.data.misses,x.m.hits,x.data.visible,x.data.misses,x.data.cross,x.data.textHits,x.actions.filter(a=>!a.correct||!a.back).map(a=>a.key))
 output({stage:'switch',result:await toggles(p)})
 await sync(p)
 output({stage:'end',data:await proof(f),errors:f.errors})
 }catch(error){save({id,error:error.message.split('\n')[0]});console.log(id,error.message.split('\n')[0]);throw error}
}
const before=await proof(f)
await actualRejection(f)
const after=await proof(f)
save({before,after,details:await p.locator('[data-sync-details]').isVisible(),notice:await p.locator('[data-sync-error="BQ-3001"]').isVisible(),errors:f.errors})
}finally{await cleanup()}
