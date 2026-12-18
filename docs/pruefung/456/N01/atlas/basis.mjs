import fs from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {PNG} from '/workspace/work/node_modules/playwright-core/lib/utilsBundle.js'
export {PNG,assert,fs}
export const app=process.env.APP||'/workspace/work/u01/app'
const imp=path=>import(app+'/'+path+'.mjs')
const {styledFixture}=await imp('tests/paket-s-teil3-schritt1-hilfen')
const {register}=await imp('tests/paket3-schritt2-hilfen')
export const {elternKindWaehlen:kid,elternSeite:page,elternMenueAktion:menu}=await imp('tests/app-hilfen')
export const {retainedActualSync:sync,actualRejection}=await imp('tests/lieferung6-e1-hilfen')
const {anmEinladungslink}=await imp('src/module/anmeldung')
export const hash=s=>createHash('sha256').update(s).digest('hex')
export const htmlhash=hash(fs.readFileSync(app+'/index.html'))
export const clock='2026-12-18T22:00:00.000Z'
export const cleanups=[]
const A='synthetic-child',B='synthetic-sibling'
export async function setup() {
 const f=await styledFixture({after:fn=>cleanups.unshift(fn),diagnostic:x=>console.log('fixture',x)},{contextOptions:{timezoneId:'UTC',locale:'de-DE'}})
 const p=f.page,c=f.K.page
 p.setDefaultTimeout(9000)
 await p.clock.setFixedTime(new Date(clock))
 await c.clock.setFixedTime(new Date(clock))
 const day='2026-12-15'
 await p.evaluate(day=>window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[{day,area:'math',title:'Synthetic numbers',std:{'M-N1':'C'},quests:['numbers']}]}}),day)
 await sync(p);await sync(c)
 await c.evaluate(()=>{for(let i=0;i<34;i++)window.__step2.eventHook('answer',{day:'2026-12-'+(16+Math.floor(i/12)),skill:i<30?'round':'numbers',level:2,qid:'synthetic-'+i,attempt:1,ok:true,help:false,example:false})})
 await sync(c);await sync(p)
 const first=await p.evaluate(()=>__step2.selectedId())
 const answers=await log(c,first)
 assert.equal(answers.filter(x=>x.type==='answer').length,34)
 assert.deepEqual(await log(p,first),answers)
 await page(p,'family')
 await p.locator('#kKindAnlegen').click()
 await p.locator('#kKindName').fill('Synthetic Sibling')
 await p.locator('#kKindLogin').fill(B)
 await p.locator('#kKindGo').click()
 await p.locator('#kQr svg').waitFor()
 const code=(await p.locator('#kCode').textContent()).trim()
 const sibling=await f.newDevice()
 await sibling.page.goto(anmEinladungslink(f.baseUrl,{zugang:new URLSearchParams(new URL(f.otherLink).hash.slice(1)).get('zugang'),anmeldename:B,code,fingerabdruck:f.parentFingerprint}))
 await register(sibling.page)
 await sibling.page.waitForSelector('#home:not([hidden])')
 await p.waitForFunction(()=>/signed in|is logged in|ist angemeldet/.test(document.querySelector('#kQrStatus')?.textContent||''))
 await p.locator('#kQrFertig').click()
 await page(p,'home')
 await p.evaluate(id=>location.hash='#eltern?kind='+id,first)
 await selected(p,A)
 await sync(p)
 await c.close();await sibling.page.close()
 assert.deepEqual([...f.errors,...f.K.errors,...sibling.errors],[])
 f.first=first
 f.data=answers
 f.digest=hash(JSON.stringify(answers.map(x=>x.payload)))
 f.idhash=hash(JSON.stringify(answers))
 return f
}
const selected=(p,n)=>p.waitForFunction(n=>document.querySelector('#pKidTrigger')?.dataset.selectedChild===n,n)
const log=(p,id)=>p.evaluate(id=>JSON.parse(localStorage.getItem('bq2_'+id+'__events')||'[]').filter(x=>['answer','school_import'].includes(x.type)).map(({id,type,payload})=>({id,type,payload})).sort((a,b)=>(a.payload.qid||'').localeCompare(b.payload.qid||'')),id)
export async function proof(f) {
 const events=await log(f.page,f.first)
 assert.deepEqual(events,f.data)
 return f.page.evaluate(({id,ids})=>{
 const obs=JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')||'{}'),s=JSON.parse(localStorage.getItem('bq_abgleich')||'{}')
 const areas=['kind:lern','schule'].map(a=>a+':'+id)
 const stored=areas.flatMap(a=>s[a]?.log?.map(x=>x.event.id)||[])
 return {stored:ids.filter(i=>stored.filter(k=>k===i).length===1).length,done:areas.filter(a=>obs.bereiche[a]?.erledigt===obs.folge).length,seq:obs.folge,rejected:obs.aktuell.length,now:new Date().toISOString(),title:document.querySelector('#kSync')?.innerText,child:__step2.selectedId()===id?'A':'B',forecast:/next two grade-level questions|nächsten beiden Aufgaben/.test(document.querySelector('#pGlance')?.innerText)}
 },{id:f.first,ids:f.data.map(x=>x.id)})
}
export async function cleanup(){for(const fn of cleanups)await fn()}
export async function prepare(f,{width,font,lang,theme}) {
 const p=f.page
 await page(p,'home')
 await p.setViewportSize({width,height:({390:844,820:1180,1280:900})[width]})
 await p.emulateMedia({colorScheme:theme})
 await menu(p,'[data-plang="'+lang+'"]')
 await sync(p)
 await p.reload({waitUntil:'domcontentloaded'})
 await p.locator('#pGlance').waitFor()
 await p.addStyleTag({content:':root {--bq-font-size:'+font+'px !important}'})
 await p.evaluate(()=>document.fonts.ready)
 await sync(p)
 await selected(p,A)
 const before=await proof(f)
 assert.equal(before.stored,35);assert.equal(before.done,2);assert.equal(before.rejected,0)
 assert.equal(before.forecast,true)
 assert.equal(await p.evaluate(()=>document.documentElement.dataset.theme),theme)
 return before
}
export async function pair(f){await kid(f.page,B);await selected(f.page,B);await kid(f.page,A);await selected(f.page,A)}
export async function tabb(p,sel,reverse=false){
 for(let i=0;i<=30;i++){
 if(await p.evaluate(s=>document.activeElement?.matches(s),sel))return i
 if(i<30)await p.keyboard.press(reverse?'Shift+Tab':'Tab')
 }
 throw Error('Tab target '+sel+' unavailable')
}
