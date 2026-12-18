import {setup,prepare,proof,cleanup,page,sync,tabb,fs,htmlhash,app} from './basis.mjs'
import {nav} from './nav.mjs'
import {targets,toggles} from './pixels.mjs'
const [name,lang,theme,filter='']=process.argv.slice(2)
fs.mkdirSync(name)
try{
const f=await setup(),p=f.page
const save=x=>fs.appendFileSync(name+'/lauf.jsonl',JSON.stringify({utc:new Date().toISOString(),...x})+'\n')
save({app,htmlhash,browser:p.context().browser().version(),lang,theme,synthetic:true,digest:f.digest,idHash:f.idhash})
for(const width of [390,820,1280])for(const font of [32,24,16])for(const route of ['retry','stay']){
 const o={lang,theme,width,font,route}
 const id=[lang,theme,width,font,route].join('-')
 if(filter&&!new RegExp(filter).test(id))continue
 try{
 const output=x=>save({id,...x})
 output({stage:'Start',data:await prepare(f,o)})
 await nav(f,o,output)
 await page(p,'extras')
 output({stage:'Extras',data:await proof(f)})
 const samples=width===390&&font===32&&route==='retry'
 for(const topic of ['abgleich','storycap']){
 const x=await targets(p,topic,o,name+'/'+id,samples)
 output({stage:topic,...x})
 console.log(id,topic,x.m.hits,x.data.visible,x.data.misses,x.data.cross,x.data.intersects,x.data.textHits,x.actions.filter(a=>!a.correct).map(a=>a.key))
 }
 output({stage:'switch',result:await toggles(p)})
 await sync(p)
 output({stage:'end',data:await proof(f),errors:f.errors})
 }catch(error){save({id,error:error.message.split('\n')[0]});console.log(id,error.message.split('\n')[0]);throw error}
}
}finally{await cleanup()}
