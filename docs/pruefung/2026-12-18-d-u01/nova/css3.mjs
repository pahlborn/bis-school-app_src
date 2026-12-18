import {setup,prepare,proof,cleanup,page,sync,tabb,fs,htmlhash,app,menu} from './basis.mjs'
import {pixels,bbox} from './pixels3.mjs'
const name=process.argv[2]
fs.mkdirSync(name)
const sel='#aboutBody .bq-setting-toggle .info-btn[data-help="storycap"]'
const rule=sel+'{position:relative}'+sel+'::before{content:"";position:absolute;inset:0}'
const zone=rule.replace('inset:0','inset:-1px')
const candidates={
 original:'/* original */',
 equal:zone,
 more:zone+sel+':focus-visible{outline-offset:-5px}',
 left:zone.replace('inset:-1px','inset:-1px 1px -1px -3px;pointer-events:auto')+sel+'{pointer-events:none}'+sel+':focus-visible{outline-offset:-5px}',
 }
const save=x=>fs.appendFileSync(name+'/lauf.jsonl',JSON.stringify({utc:new Date().toISOString(),...x})+'\n')
try{
 const f=await setup(),p=f.page
 save({app,htmlhash,browser:p.context().browser().version(),synthetic:true,digest:f.digest,idHash:f.idhash,candidates})
 for(const lang of ['en','de']){
 const start=await prepare(f,{width:390,font:32,lang,theme:'light'})
 await page(p,'extras')
 save({lang,start,extras:await proof(f)})
 const el=p.locator(sel)
 await tabb(p,sel)
 for(const width of [390,820,1280])for(const font of [32,24,16]){
 await p.setViewportSize({width,height:({390:844,820:1180,1280:900})[width]})
 await p.addStyleTag({content:':root {--bq-font-size:'+font+'px !important}'})
 const y=await el.evaluate(e=>e.getBoundingClientRect().y)
 if(y<8||y>690){
 await p.mouse.wheel(0,y-330)
 await p.waitForFunction(s=>{const b=document.querySelector(s).getBoundingClientRect();return b.top>=5&&b.bottom+5<innerHeight},sel)
 }
 const id=[lang,width,font].join('-')
 const records={}
 for(const [key,css] of Object.entries(candidates)){
 const style=await p.addStyleTag({content:css})
 const m=await el.evaluate(bbox)
 if(!m.focus||!m.inview)throw Error('focus '+id)
 const data=await pixels(p,sel,m,name+'/'+id+'-'+key,width===390&&font===32)
 records[key]={m,data}
 console.log(id,key,m.hits,m.corners,m.samples.join("/"),data.touching,data.cross,data.misses,data.textHits,data.visible,records.original.data.hashIdle===data.hashIdle)
 await style.evaluate(e=>e.remove())
 }
 save({id,records})
 }
 }
}finally{await cleanup()}
