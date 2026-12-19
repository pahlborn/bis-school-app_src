import {setup,prepare,proof,cleanup,page,sync,tabb,fs,htmlhash} from './basis.mjs'
import {nav} from './nav.mjs'
try{
 const f=await setup(),p=f.page
 const o={width:390,font:32,lang:'en',theme:'light',route:'retry'}
 const save=x=>console.log(JSON.stringify(x))
 save({htmlhash,o,data:await prepare(f,o)})
 await nav(f,o,save)
 await page(p,'extras')
 await tabb(p,'[data-help="storycap"]')
 const m=await p.evaluate(()=>{const e=document.activeElement,b=e.getBoundingClientRect(),x=b.x+38.5,y=b.y+b.height/2;return {x,y,hit:document.elementFromPoint(x,y).tagName,focus:e.dataset.help,scrollY,scan:Array.from({length:44},(_,i)=>document.elementFromPoint(b.x+i+.5,y)===e?1:0).reduce((a,b)=>a+b)}})
 save(m)
 await p.mouse.click(m.x,m.y)
 save({opened:await p.locator('#helpDlg').isVisible(),data:await proof(f)})
}finally{await cleanup()}
