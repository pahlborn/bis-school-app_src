import {assert,proof,pair,tabb,fs} from './basis.mjs'
export async function inspect(p) {
 return p.evaluate(async()=>{
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 const q=s=>document.querySelector(s)
 window.novaIds??=new Map()
 function info(e){
 if(!e)return null
 if(!novaIds.has(e))novaIds.set(e,novaIds.size+1)
 const b=e.getBoundingClientRect(),s=getComputedStyle(e),v=e.matches(':focus-visible'),off=v?parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset):0
 return {id:novaIds.get(e),tag:e.id||e.dataset.pquest||e.dataset.help||e.tagName,top:b.top,bottom:b.bottom,docY:b.top+scrollY,focus:v,whole:b.top>=off&&b.bottom+off<=innerHeight&&b.x>=off&&b.right+off<=innerWidth,outline:s.outline,offset:s.outlineOffset}
 }
 return {at:Math.round(performance.now()),route:location.hash.split('?')[0],height:innerHeight,y:scrollY,max:document.documentElement.scrollHeight-innerHeight,menu:q('#pMenu')?.getAttribute('aria-expanded'),a:info(document.activeElement),card:info(q('#pGlance')),status:info(q('#kSync')),first:info(q('#pGlance [data-pquest]')),last:info([...document.querySelectorAll('#pGlance [data-pquest]')].at(-1)),notice:q('[data-sync-error]')?.dataset.syncError,retry:!!q('[data-parent-load-retry]'),work:!!q('[data-parent-work]')}
 })
}
export async function nav(f,o,save){
 const p=f.page,scope=f.storage.basis+'/**'
 const note=async stage=>{const data=await proof(f),view=await inspect(p);await save({stage,data,view});return data}
 await pair(f)
 const initial=await note('A-B-A')
 assert.equal(initial.forecast,false)
 let gate=Promise.withResolvers(),waiting=0
 const block=async r=>{
 waiting++
 const outcome=await gate.promise
 if(outcome==='abort')await r.abort('failed')
 else await r.continue()
 }
 await p.route(scope,block)
 try{
 await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))
 await p.waitForFunction(()=>/Syncing data|Daten werden synchronisiert/.test(document.querySelector('#kSync')?.innerText))
 for(let i=0;i<4;i++)await p.keyboard.press('Tab')
 save({stage:'tab-4',view:await inspect(p)})
 if(o.read){
 await p.mouse.click(2,2)
 await p.mouse.wheel(0,200)
 await p.waitForFunction(()=>!document.activeElement.matches(':focus-visible')&&scrollY>0)
 }
 await note('ausstehend')
 assert.ok(waiting>0)
 if(o.route==='retry'){
 gate.resolve('abort')
 await p.locator('[data-sync-error="BQ-3001"] [data-parent-load-retry]').waitFor()
 await note('BQ-3001')
 const count=await tabb(p,'[data-parent-load-retry]',true)
 save({stage:'retry',shiftTab:count,view:await inspect(p)})
 waiting=0;gate=Promise.withResolvers()
 await p.keyboard.press('Enter')
 await p.locator('[data-parent-work]').waitFor()
 await note('wiederholen')
 }
 gate.resolve('continue')
 await p.waitForFunction(seq=>JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')).folge>seq&&!document.querySelector('[data-parent-load-notice]')&&/^(Last synced|Zuletzt synchronisiert)/.test(document.querySelector('#kSync')?.innerText),initial.seq)
 const after=await note('bestätigt')
 assert.equal(after.forecast,true)
 assert.equal(after.stored,35);assert.equal(after.done,2);assert.equal(after.rejected,0)
 }finally{
 gate.resolve('continue')
 await p.unroute(scope,block)
 }
}
