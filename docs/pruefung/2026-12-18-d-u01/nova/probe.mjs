import {setup,prepare,pair,proof,cleanup,page,sync,tabb} from './basis.mjs'
try{
 const f=await setup(),p=f.page
 console.log(await prepare(f,{width:390,font:32,lang:'en',theme:'light'}))
 await pair(f)
 console.log(await proof(f))
 for(let i=0;i<4;i++){await p.keyboard.press('Tab');console.log(await p.evaluate(()=>[document.activeElement.outerHTML.slice(0,98).split('href')[0],scrollY,getComputedStyle(document.activeElement).fontSize]))}
 await sync(p)
 console.log(await proof(f))
 await page(p,'extras')
 for(const topic of ['abgleich','storycap']){
 const sel='[data-help="'+topic+'"]'
 console.log('tabs',await tabb(p,sel,topic==='abgleich'),await p.locator(sel).evaluate(e=>[scrollY,e.getBoundingClientRect().toJSON(),getComputedStyle(e).fontSize,getComputedStyle(e).outline,getComputedStyle(e).outlineOffset]))
 }
}finally{await cleanup()}
