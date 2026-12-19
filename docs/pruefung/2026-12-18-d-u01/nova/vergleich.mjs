import {chromium} from 'playwright'
import {readFileSync as file} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const hash=x=>createHash('sha256').update(x).digest('hex')
const guide=file('../../ref/R07.30.html','utf8')
const patch=file('R07.30-D-U01-R01.diff','utf8').trimEnd().split('\n')
const links=Object.fromEntries(file('../../ref/Quellen.txt','utf8').trim().split('\n').map(l=>l.split(' ')))
function apply(source,reverse=false){
 const a=source.split('\n')
 let at=0,skip=0
 for(const x of patch.slice(2)){
 if(x.startsWith('@@')){
 const r=x.match(/@@ -(\d+),\d+ \+(\d+),\d+ @@/)
 at=Number(r[reverse?1:2])-1
 }else if(x.startsWith(reverse?'-':'+'))a.splice(at++,0,x.slice(1))
 else{assert.equal(a[at],x.slice(1));if(x[0]===' ')at++;else a.splice(at,1)}
 }
 return a.join('\n')
}
const next=apply(guide)
assert.equal(hash(guide),hash(apply(next,true)))
console.log(JSON.stringify({guide:hash(guide),proposal:hash(next),reverse:hash(apply(next,true)),at:new Date()}))
const browser=await chromium.launch()
try{
for(const [version,body] of [['R07.30',guide],['Vorschlag',next]]){
 const p=await browser.newPage()
 const errors=[]
 p.setDefaultTimeout(5000)
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:6783/')?r.fulfill({contentType:'text/html',body}):r.abort())
 await p.goto('http://127.0.0.1:6783/#seite-6?weg=extras')
 const ref='[data-ref20="BQ-PI07-E01"]'
 const detail='#piDetail '
 const snapshot=async name=>{
 const info=await p.locator('#piDetail').evaluate(el=>({title:el.querySelector('h2').innerText,status:el.querySelector('.piTag').innerText,goal:el.querySelector('.piGoal')?.innerText,tests:[...el.querySelectorAll('details summary')].map(e=>e.innerText),views:[...el.querySelectorAll('[data-jump]')].map(e=>e.dataset.jump),links:[...el.querySelectorAll('a[href]')].map(e=>[e.textContent,e.href])}))
 console.log(JSON.stringify({version,name,...info}))
 return info
 }
 await p.locator(ref).first().click()
 const chapter=await snapshot('BQ-PI07-E01')
 await p.locator(detail+'[data-entry="BQ-PI07"]').click()
 const initiative=await snapshot('BQ-PI07')
 await p.locator(detail+'[data-entry="BQ-PI07-E01"]').click()
 if(version==='Vorschlag'){
 assert.equal(initiative.goal,chapter.goal)
 assert.ok(chapter.goal)
 assert.equal(chapter.links.filter(x=>x[0].includes('-T0')).length,18)
 for(const i of [1,2,3,4,5]){
 assert.ok(chapter.links.some(x=>x[0].includes('D-US0'+i)&&x[1]===links['F01-'+i]))
 assert.ok(chapter.links.some(x=>x[0].includes('D-US0'+i)&&x[1]===links['D-U01']))
 }
 }else assert.ok(!chapter.goal&&!initiative.goal)
 for(const route of chapter.views){
 await p.locator(detail+'[data-jump="'+route+'"]').click()
 await p.waitForFunction(v=>location.hash==='#seite-'+v,route)
 await p.locator(ref).first().waitFor()
 const row=await p.locator('.bq-setting-toggle').first().evaluateAll(a=>a.map(e=>({label:e.querySelector('strong')?.innerText,buttons:e.querySelectorAll('button').length,info:e.querySelectorAll('[data-help],.bq-button--info,.info-btn').length})))
 console.log(JSON.stringify({version,route,row,returnLink:await p.locator(ref).count()}))
 await p.locator(ref).first().click()
 assert.equal(await p.locator('#piTitle').innerText(),'Navigation')
 }
 console.log(JSON.stringify({version,errors}))
 assert.deepEqual(errors,[])
 await p.close()
}
}finally{await browser.close()}
