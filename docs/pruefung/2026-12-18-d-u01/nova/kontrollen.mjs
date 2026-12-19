import {setup,prepare,proof,cleanup,page,fs,htmlhash,app,actualRejection} from './basis.mjs'
import {nav,inspect} from './nav.mjs'
import {targets} from './pixels5.mjs'
const name=process.argv[2]
fs.mkdirSync(name)
try{
const f=await setup(),p=f.page
const save=x=>fs.appendFileSync(name+'/lauf.jsonl',JSON.stringify({utc:new Date().toISOString(),...x})+'\n')
save({app,htmlhash,browser:p.context().browser().version(),synthetic:true,digest:f.digest,idHash:f.idhash})
for(const lang of ['en','de'])for(const theme of ['light','dark'])for(const route of ['retry','stay']){
 const o={lang,theme,width:390,font:16,route,read:route==='stay'}
 const id=[lang,theme,o.width,o.font,route].join('-')
 const output=x=>save({id,...x})
 output({stage:'Start',data:await prepare(f,o)})
 await nav(f,o,output)
 await page(p,'extras')
 output({stage:'Extras',data:await proof(f)})
 const x=await targets(p,'abgleich',o,name+'/'+id,true)
 output({stage:'abgleich',...x})
 console.log(id,x.m.hits,x.data.visible,x.data.misses,x.data.maskDiff.length,x.actions.filter(a=>!a.correct).map(a=>a.key))
}
const before=await proof(f)
const {report}=await actualRejection(f)
const after=await proof(f)
save({before,after,rejected:report?.verworfen?.length,view:await inspect(p),details:await p.locator('[data-sync-details]').isVisible(),errors:f.errors})
}finally{await cleanup()}
