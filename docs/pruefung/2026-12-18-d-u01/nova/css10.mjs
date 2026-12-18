import {setup,prepare,proof,cleanup,page,sync,tabb,fs,htmlhash,app,menu} from './basis.mjs'
import {pixels,bbox} from './pixels6.mjs'
const name=process.argv[2]
fs.mkdirSync(name)
const sel='#aboutBody .bq-setting-toggle .info-btn[data-help="storycap"]'
const rule=sel+'{position:relative}'+sel+'::before{content:"";position:absolute;inset:0}'
const zone=rule.replace('inset:0','inset:-1px')
const left=zone.replace('inset:-1px','inset:-1px 1px -1px -3px;pointer-events:auto')+sel+'{pointer-events:none}'
function trial(dx,attached=false,full=false){
 const box='content:"";position:absolute;left:-'+(dx+1)+'px;width:44px;'+(full?'inset-block:-1px;':'height:44px;top:50%;transform:translateY(-50%);')
 return sel+'{position:relative;pointer-events:none;--nova-delta:'+dx+'}'+sel+'::before{'+box+'pointer-events:auto;}'+sel+':focus-visible{outline:none;}'+sel+':focus-visible::'+(attached?'before':'after')+'{'+box+'border-radius:inherit;outline:3px solid var(--bq-focus);outline-offset:2px;'+(attached?'':'pointer-events:none;')+'}'
}
function symbol(width,height,guard){
 return sel+'{position:relative;pointer-events:none;--nova-delta:2}'+sel+'::before{content:"";position:absolute;left:-3px;width:44px;height:46px;top:50%;transform:translateY(-50%);pointer-events:auto;}'+sel+':focus-visible{outline:none;}'+sel+':focus-visible::after{content:"";position:absolute;left:50%;top:50%;width:'+width+';height:'+height+';transform:translate(-50%,-50%);border-radius:inherit;outline:3px solid var(--bq-focus);outline-offset:2px;pointer-events:none;}'+(guard?sel+':active::before{margin-top:-2px}':'')
}
const candidates={
 original:'/* original */',
 symbol:symbol('calc(1em + 6px)','calc(1em + 6px)',true),
 small:symbol('calc(1em + 4px)','calc(1em + 4px)',true),
 }
const save=x=>fs.appendFileSync(name+'/lauf.jsonl',JSON.stringify({utc:new Date().toISOString(),...x})+'\n')
try{
 const f=await setup(),p=f.page
 save({app,htmlhash,browser:p.context().browser().version(),synthetic:true,digest:f.digest,idHash:f.idhash,candidates})
 for(const lang of ['en','de']){
 const start=await prepare(f,{width:390,font:32,lang,theme:process.argv[3]||'dark'})
 await page(p,'extras')
 save({lang,start,extras:await proof(f)})
 const el=p.locator(sel)
 await tabb(p,sel)
 for(const width of [390,820,1280])for(const font of [32,24,16]){
 await p.setViewportSize({width,height:({390:844,820:1180,1280:900})[width]})
 await p.addStyleTag({content:':root {--bq-font-size:'+font+'px !important}'})
 const y=await el.evaluate(e=>e.getBoundingClientRect().y)
 if(!await el.evaluate(e=>{const b=e.getBoundingClientRect();return b.top>=5&&b.bottom+5<innerHeight})){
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
 const points=[]
 if(key==='symbol'){
 for(const [x,y] of [[m.cx,m.cy],...data.edge,...[-21.5,21.5].flatMap(a=>[-21.5,21.5].map(b=>[m.cx-2+a,m.cy+b]))]){
 const actual=await el.evaluate((e,[x,y])=>e.contains(document.elementFromPoint(x,y)),[x,y])
 await p.mouse.move(x,y)
 const snap=()=>el.evaluate((e,[x,y])=>{const b=e.getBoundingClientRect(),s=getComputedStyle(e,'::before');return {y:b.y,target:document.elementFromPoint(x,y)?.dataset?.help||document.elementFromPoint(x,y)?.tagName,transform:getComputedStyle(e).transform,margin:s.marginTop}},[x,y])
 const before=await snap()
 await p.mouse.down()
 const down=await snap()
 await p.mouse.up()
 const ok=await p.locator('#helpDlg').isVisible()&&/Pisolala/.test(await p.locator('#helpTitle').innerText())
 if(ok)await p.keyboard.press('Escape')
 points.push({x,y,before,down,actual,ok,back:await el.evaluate(e=>document.activeElement===e)})
 }
 if(!await el.evaluate(e=>e.matches(':focus-visible'))){
 await p.keyboard.press('Tab')
 await p.keyboard.press('Shift+Tab')
 }
 }
 records[key]={m,data,points}
 console.log(id,key,m.hits,m.corners,data.touching,data.cross,data.misses,data.textHits,data.visible,records.original.data.hashIdle===data.hashIdle)
 await style.evaluate(e=>e.remove())
 }
 save({id,records})
 }
 }
}finally{await cleanup()}
