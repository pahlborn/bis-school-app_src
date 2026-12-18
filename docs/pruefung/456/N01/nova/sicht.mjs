import fs from 'node:fs'
export async function visible(p,folder,id,stage,view) {
 const result=await p.evaluate(()=>{
   const root=document.querySelector('#aboutBody')
   const header=root.querySelector('.phdr'),card=root.querySelector('#pGlance')
   const rect=e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height]}
   const anchor=[...root.querySelectorAll('h1,h2,h3,h4,summary,p,li,[data-pquest],[data-reading],.e8row')].filter(e=>{
     if(e.closest('.bq-parent-head,[data-parent-load-notice]'))return false
     const b=e.getBoundingClientRect()
     return e.checkVisibility()&&b.width>0&&b.height>0&&b.bottom>0&&b.top<innerHeight
   }).map(e=>({tag:e.id||e.dataset.pquest||e.tagName,rect:rect(e),text:e.innerText.trim().replace(/\s+/gu,' ').slice(0,55)}))
   return {scrollY,header:rect(header),headerPosition:getComputedStyle(header).position,cardStart:rect(card),width:innerWidth,height:innerHeight,font:getComputedStyle(card).fontSize,lang:root.lang,theme:document.documentElement.dataset.theme,active:document.activeElement.id||document.activeElement.tagName,anchor}
 })
 fs.appendFileSync(folder+'/sicht.jsonl',JSON.stringify({id,stage,stable:result.scrollY===view.y,...result})+'\n')
}
