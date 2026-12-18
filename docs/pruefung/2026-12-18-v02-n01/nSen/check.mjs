import {family,start,browserStarten,before,integrity} from './fixture.mjs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const browser=await browserStarten(), log=x=>console.log(JSON.stringify(x))
log({before,node:process.version,browser:browser.version(),pw:createRequire(import.meta.url)('playwright/package.json').version,time:new Date()})
async function run(lang){
 const f=await family(lang,'menu'),meta={lang}
 let t
 try{
 t=await start(browser,f,{width:390,height:844,font:16,theme:'light'},meta)
 const {p,screen,gate,release,wake,idle,confirm}=t
 const a='[data-parent-load-help]',b='[data-sync-details]',back='#pHelpBack',retry='[data-parent-load-retry]'
 await p.evaluate(id=>{window.__qaId=id;window.acts=[];for(let ev of ['click','hashchange','focusin'])addEventListener(ev,e=>acts.push([performance.now()|0,ev,e.target.id||e.target.tagName,location.hash.split('?')[0]]),true)},f.ids[0])
 async function snap(tag){
 await screen()
 const v=await p.evaluate(({a,b,back,retry,children,id,ids})=>{
 const q=s=>document.querySelector(s),box=e=>e&&({text:e.innerText,top:e.getBoundingClientRect().top,height:e.getBoundingClientRect().height,ring:e.matches(':focus-visible'),outline:getComputedStyle(e).outlineStyle,fragments:[...e.getClientRects()].map(r=>[r.width,r.height])})
 const {selected,...state}=qa(),o=JSON.parse(localStorage.bq_abgleichBeobachtung)
 return {time:Date.now(),historyN:JSON.parse(localStorage.bq_abgleichVerworfen||'[]').length,marker:q('[data-sync-error]')?.dataset.syncError,working:!!q('[data-parent-work]'),route:location.hash.split('?')[0],child:children.indexOf(selected),same:JSON.stringify(JSON.parse(localStorage.getItem('bq2_'+id+'__events')).filter(e=>e.type==='answer').map(e=>e.id).sort())===JSON.stringify(ids),state,seq:o.folge,current:o.aktuell.length,stamp:q('#kSync')?.innerText,warning:q('[data-parent-load-notice]')?.innerText,a:box(q(a)),b:box(q(b)),retry:box(q(retry)),back:box(q(back)),open:q('[data-issue][open]')?.dataset.issue,items:document.querySelectorAll('[data-sync-current]').length,focus:document.activeElement.id||document.activeElement.tagName,events:acts.splice(0)}
 },{a,b,back,retry,children:f.children,id:f.ids[0],ids:f.events})
 log({lang,tag,...v});return v
 }
 async function go(s){
 if(lang==='en')return p.locator(s).tap()
 for(let i=0;i<80;i++){
 if(await p.locator(s).evaluate(e=>e===document.activeElement)){await snap('tab '+s);await p.keyboard.press('Enter');return}
 await p.keyboard.press('Tab')
 }
 throw Error('no tab '+s)
 }
 async function hold(tag){
 const g=gate();await wake();await Promise.race([g.arrived.promise,new Promise((r,j)=>setTimeout(()=>j(Error('no request')),6000).unref())]);await snap(tag)
 }
 async function path(s,code){
 await go(s);await p.locator('[data-issue="'+code+'"][open]').waitFor();await snap(code);await go(back);await p.locator('#pMenu').waitFor();await snap('return '+code)
 }
 let z=await snap('Z0');assert.ok(!z.a&&!z.b&&z.same)
 await hold('pending1');release('offline');await idle();z=await snap('Z1');assert.ok(z.a&&!z.b)
 release();await path(a,'BQ-3001')
 await p.locator(retry).click();await confirm();await snap('resolved1')
 await f.reject();await hold('pending2');release();await idle();z=await snap('Z2');assert.ok(z.b&&z.current===1)

 await path(a,'BQ-3001');await path(b,'BQ-3002')
 const g=gate();await go(retry);await Promise.race([g.arrived.promise,new Promise((r,j)=>setTimeout(()=>j(Error('no request')),6000).unref())])
 z=await snap('only2');if(z.b)await path(b,'BQ-3002')
 release();await idle();z=await snap('success2')
 await f.reject(2);await hold('pending3');release();await idle();z=await snap('bothAgain')
 await go(b);await p.locator('[data-sync-ack]').click();await snap('hidden');await p.locator(back).click();await snap('hiddenBack')
 await go(retry);await confirm();await snap('final')
 await f.reject(3);await hold('pre3');release();await idle();await snap('bothThird');await hold('pending4');release('limit');await idle();await snap('limit')
 }catch(e){log({lang,error:e.message.slice(0,200),line:e.stack.split('\n').filter(l=>l.includes('probe.mjs')).slice(-3)});process.exitCode=1}
 finally{log(meta);await t?.close();await f.close()}
}
await Promise.all(process.argv.slice(2).map(run));await browser.close();log({after:integrity(),time:new Date()})
