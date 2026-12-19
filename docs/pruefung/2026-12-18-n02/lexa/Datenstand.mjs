// N02 R01 · Nur lokale synthetische Altbestände, ohne Konten und ohne Abgleich.
// S02 · node Datenstand.mjs Checkout Ausgang|Nachher.json [Ausgang.json]
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const [dir,file,baseFile]=process.argv.slice(2)
const hash=s=>createHash('sha256').update(s).digest('hex')
const git=(...args)=>execFileSync('git',['-C',dir,...args],{encoding:'utf8'}).trim()
const mod=path=>import(pathToFileURL(resolve(dir,path)).href)
const out={start:new Date().toISOString(),commit:git('rev-parse','HEAD'),html:hash(readFileSync(resolve(dir,'index.html'))),source:'synthetisch · lokaler Chromium · PIN-Profil',node:process.version,proof:{}}
assert.equal(git('diff','HEAD','--name-only','--','index.html','src','tests/fixtures/ueh-r02.json'),'')
const {appServer,browserStarten,appOeffnen,elternOeffnen,elternAnsichtOeffnen,elternMenueAktion,detailsOeffnen}=await mod('tests/app-hilfen.mjs')
const {appSandbox}=await mod('tests/app-sandbox.mjs')
const {holen:g}=appSandbox({bauart:'live',seed:47702})
const fixture=readFileSync(resolve(dir,'tests/fixtures/ueh-r02.json'))
assert.equal(hash(fixture),'ea8cf932e476ca704bd78be6b9cd9125f737c13ff0e8e688092ed02ab6a48f52')
const tasks=JSON.parse(fixture),a=tasks.find(x=>x.id==='08.1').q,c=tasks.find(x=>x.id==='04.1').q
const A=g('qId')(a),C=g('qId')(c)
const day='2026-12-18'
const old=day+'-'+Date.parse(day+'T11:00Z').toString(36)
const other=day+'-'+Date.parse(day+'T11:00:00.001Z').toString(36)
const item=(q,answered,id)=>answered?{q,res:'no',rec:{key:id+':0',due:g('qId')(q),ev:[day,2,0,false]}}:{q,res:null}
function sheet(id,no,q,answered=false){
 return {id,no,day,writing:'en',items:[item(q,answered,id),item((q===a?c:a),false,id)]}
}
const oldResponse={day,skill:'numbers',level:g('levelOf')(a),qid:A,attempt:1,ok:false,response:'89',family:a.coach?.family||a.label}
const ambiguousAttempt={day,skill:'numbers',level:g('levelOf')(a),sheet:old+':0',attempt:1,ok:false}
const due=(q,id)=>({id,at:day,box:0,q:{...q,dueId:id}})
const scenarios={
  general:{sheets:[],attempts:[],due:[]},
  clear:{sheets:[sheet(old,1,a),sheet(other,2,c)],attempts:[oldResponse],due:[due(a,A)]},
  openCollision:{sheets:[sheet(old,1,a),sheet(old,2,c)],attempts:[],due:[]},
  stale:{sheets:[sheet(old,1,a,true),sheet(old,2,c,true),sheet(other,3,a)],attempts:[oldResponse,ambiguousAttempt],due:[due(a,A),due(c,C)]},
  reverse:{sheets:[sheet(old,2,c,true),sheet(old,1,a,true),sheet(other,3,a)],attempts:[oldResponse,ambiguousAttempt],due:[due(a,A),due(c,C)]},
  fresh:{sheets:[sheet(old,1,a,true),sheet(old,2,c,true)],attempts:[oldResponse,ambiguousAttempt,{...oldResponse,response:'87'}],due:[due(a,A),due(c,C)]}
}
const prior=baseFile?JSON.parse(readFileSync(baseFile)):null
const source='0950d3b49ab1875939fa012a6770863e1f69c7dc'
const target='9e87bf941ae062e52b125d6fff3aebe2728bb8ae'
assert.equal(out.commit,prior?target:source)
if(prior)assert.equal(prior.commit,source)
out.ableitung=hash(readFileSync(resolve(dir,'src/module/ableitung.mjs')))
out.uhr=day+'T12:00:00.000Z'
out.kennung=old
out.plus1ms=other
const b=await browserStarten()
out.chromium=b.version()
try{
for(const bauart of ['live','test']){
 const server=await appServer({bauart})
 try{
  for(const key of ['stale','reverse','fresh','clear']){
   const {ctx,page:p,fehler}=await appOeffnen(b,server.url,{zeit:out.uhr,timezoneId:'UTC',viewport:{width:390,height:900}})
   p.setDefaultTimeout(15000)
   const obj={...scenarios[key],name:'Demo',unlocked:['numbers'],ev:{numbers:[[day,2,0,false]]}}
   const record=out.proof[bauart+'/'+key]={expected:hash(JSON.stringify(obj)),phases:{}}
   if(prior)assert.equal(prior.proof[bauart+'/'+key].expected,record.expected)
   const check=async phase=>{
     const measured=await p.evaluate(keys=>[new Date().toISOString(),Object.fromEntries(keys.map(k=>[k,JSON.parse(localStorage.getItem('bq2_'+k))]))],Object.keys(obj))
     record.phases[phase]={at:new Date().toISOString(),digest:hash(JSON.stringify(measured[1]))}
     assert.equal(measured[0],out.uhr)
     assert.deepEqual(measured[1],obj,'state mismatch '+phase)
     assert.equal(record.phases[phase].digest,record.expected,'digest '+phase)
   }
   await p.evaluate(obj=>{for(const [k,v] of Object.entries(obj))localStorage.setItem('bq2_'+k,JSON.stringify(v))},obj)
   await p.reload()
   await p.waitForSelector('#home h1')
   await check('child')
   const child=await p.locator('#mySheets [data-mysheet]').allInnerTexts()
   await elternOeffnen(p)
   const cdp=await p.context().newCDPSession(p)
   await cdp.send('Accessibility.enable')
   for(const lang of ['en','de']){
     const de=lang==='de'
     await elternMenueAktion(p,'[data-plang="'+lang+'"]')
     await p.locator('#aboutBody[lang="'+(de?'de':'en-US')+'"]').waitFor()
     await check(lang+'/overview')
     const note=await p.locator('.psheet-note').allInnerTexts()
     await p.locator('[data-psubj=maths]').click()
     const card='#parent-quest-numbers'
     await detailsOeffnen(p,card+' .phelpq')
     await p.locator(card+' .phelpq[open]').waitFor()
     await check(lang+'/help')
     const first=await p.locator(card+' [data-ueh-first] span').allInnerTexts()
     const general=await p.locator(card+' .phelpq .phpart.home').count()
     const want=key==='clear'||!prior&&key==='stale'?['89']:key==='fresh'?['87']:[]
     assert.deepEqual(first,want)
     assert.equal(general,Number(!want.length))
     await p.locator('#pBack').click()
     await elternAnsichtOeffnen(p,'practice')
     await p.locator('#pPracticeSheets').waitFor()
     await check(lang+'/list')
     const conflict=await p.locator('[data-sheet-conflict]').allInnerTexts()
     const rows=await p.locator('#pPracticeSheets details.psheet summary strong').allInnerTexts()
     const btn=p.locator('#pPracticeSheets [data-discard]')
     const expectedRows=prior?(key==='clear'?2:key==='fresh'?0:1):obj.sheets.length
     assert.equal(child.length,expectedRows)
     assert.equal(rows.length,expectedRows)
     assert.equal(note.length,Number(!!expectedRows))
     assert.equal(conflict.length,Number(!!prior&&key!=='clear'))
     const result=record[lang]={first,general,conflict,rows,child}
     if(prior&&key==='stale'){
      assert.equal(rows.length,1)
      assert.ok(rows[0].includes(de?'Blatt 3':'Sheet 3'))
      await btn.click()
      const sel='#discardSheetDlg',dialog=p.locator(sel)
      await dialog.waitFor()
      await check(lang+'/confirm')
      const {root}=await cdp.send('DOM.getDocument')
      const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:sel})
      const {nodes:[t]}=await cdp.send('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:false})
      result.dialog={lang:await dialog.getAttribute('lang'),name:t.name.value,description:t.description?.value,focus:await p.evaluate(()=>document.activeElement.innerText)}
      assert.deepEqual(result.dialog,{lang:de?'de':'en-US',name:de?'Dieses Blatt verwerfen?':'Discard this sheet?',description:rows[0]+(de?' Es zählt dann einfach nicht.':' It simply won’t count.'),focus:de?'Abbrechen':'Cancel'})
      await dialog.locator('[data-cancel-discard]').click()
      await dialog.waitFor({state:'detached'})
      await check(lang+'/abort')
      assert.equal(await p.locator('#pPracticeSheets details.psheet summary strong').innerText(),rows[0])
     }
     await elternAnsichtOeffnen(p,null)
   }
   assert.deepEqual(fehler,[])
   console.log(bauart,key,record.en.first,record.de.first,record.expected)
   await ctx.close()
  }
 }finally{server.close()}
}
assert.equal(git('diff',out.commit,'--name-only','--','index.html','src','tests/app-hilfen.mjs','tests/fixtures/ueh-r02.json'),'')
}catch(err){
 out.failure={at:new Date().toISOString(),name:err.name,message:err.message}
 throw err
}finally{await b.close();out.end=new Date().toISOString();writeFileSync(file,JSON.stringify(out)+'\n')}
