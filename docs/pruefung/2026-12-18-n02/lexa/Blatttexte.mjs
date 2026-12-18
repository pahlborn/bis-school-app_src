// N02 R01 · Nur lokale synthetische Altbestände, ohne Konten und ohne Abgleich.
// node Blatttexte.mjs Checkout Ausgabe.json [Vorher.json]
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
const out={start:new Date().toISOString(),commit:git('rev-parse','HEAD'),html:hash(readFileSync(resolve(dir,'index.html'))),source:'synthetisch · lokaler Chromium · PIN-Profil',node:process.version,proof:{},samples:{}}
const final=out.commit==='6a1a20462814e1e2db6bd4ca51d77344257bd3f2'
const base=baseFile?JSON.parse(readFileSync(baseFile)):out
assert.equal(base.commit,'0950d3b49ab1875939fa012a6770863e1f69c7dc')
assert.equal(base.html,'b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206')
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
const normalize=t=>t.replace(/\s+/g,' ').trim()
const b=await browserStarten()
out.chromium=b.version()
try{
for(const bauart of ['live','test']){
 const server=await appServer({bauart})
 try{
 for(const [key,fixture] of Object.entries(scenarios)){
   const {ctx,page:p,fehler}=await appOeffnen(b,server.url,{zeit:day+'T12:00Z',timezoneId:'UTC',viewport:{width:390,height:900}})
   p.setDefaultTimeout(5000)
   await p.evaluate(obj=>{for(const [k,v] of Object.entries(obj))localStorage.setItem('bq2_'+k,JSON.stringify(v))},{...fixture,name:'Demo',unlocked:['numbers'],ev:{numbers:[[day,2,0,false]]}})
   await p.reload()
   await p.waitForSelector('#home h1')
   const child=await p.locator('#mySheets [data-mysheet]').allInnerTexts()
   const childAX=child.length?await p.locator('#mySheets').ariaSnapshot():''
   await elternOeffnen(p)
   const check=async(sel)=>{
     const x=p.locator(sel)
     return [normalize(await x.innerText()),await x.ariaSnapshot()]
   }
   for(const lang of ['en','de']){
    await elternMenueAktion(p,'[data-plang="'+lang+'"]')
    const de=lang==='de',id=bauart+'/'+key+'/'+lang
    const note=await p.locator('.psheet-note').allInnerTexts()
    await p.locator('[data-psubj=maths]').click()
    const card='#parent-quest-numbers'
    await detailsOeffnen(p,card+' .pbasis')
    await detailsOeffnen(p,card+' .phelpq')
    const help=await check(card+' .phelpq')
    const first=await p.locator(card+' [data-ueh-first] span').allInnerTexts()
    const isGeneral=await p.locator(card+' .phelpq .phpart.home').count()===1
    assert.deepEqual(first,key==='clear'||!baseFile&&key==='stale'?['89']:key==='fresh'?['87']:[],id)
    assert.equal(isGeneral,first.length===0,id)
    for(const text of help){
       assert.ok(text.includes(de?'So können Sie Demo helfen':'How you can help Demo'))
       assert.ok(text.includes(de?'In Entwicklung':'In development'))
       if(isGeneral)assert.doesNotMatch(text,/First answer|Erste Antwort|Solution:|Lösung:|\b89\b|\b87\b|\b346\b/)
    }
    const helpHash=hash(JSON.stringify(help))
    await p.locator('#pBack').click()
    await elternAnsichtOeffnen(p,'practice')
    const sheetList=await check('#pPracticeSheets')
    const discards=await p.locator('#pPracticeSheets [data-discard]').count()
    const rows=await p.locator('#pPracticeSheets details.psheet').count()
    const info=p.locator('#pPracticeSheets [data-help=sheets]')
    await info.click()
    const dialog=await check('#helpDlg #helpText')
    await p.locator('#helpClose').click()
    await elternAnsichtOeffnen(p,null)
    const result={first,isGeneral,helpHash,note,child,discards,rows,viewSHA:hash(JSON.stringify(sheetList)),infoSHA:hash(JSON.stringify(dialog))}
    if(isGeneral&&key!=='general')assert.equal(helpHash,out.proof[bauart+'/general/'+lang].helpHash,id)
    if(baseFile){
      const prior=base.proof[id]
      if(final){
        const warning=de?'Einige Blätter sind ausgeblendet, weil Big Quest sie nicht eindeutig unterscheiden kann. Sie können ein neues Übungsblatt erstellen.':'Some sheets are hidden because Big Quest can’t tell them apart. You can create a new practice sheet.'
        const expected=['clear','general'].includes(key)?0:1
        for(const str of sheetList)assert.equal(str.split(warning).length-1,expected,id)
        for(const str of dialog)assert.ok(str.includes(de?'Hat das Blatt einen Code, vergleichen Sie ihn mit dem Code in der Liste.':'If the sheet has a code, check that it matches the one in the list. Big Quest checks the answers as usual'),id)
        if(expected)for(const str of sheetList)assert.doesNotMatch(str,/(?:Sheet|Blatt) [12] ·/)
      }
      if(key!=='stale')assert.equal(helpHash,prior.helpHash,id)
      if(['clear','general'].includes(key)){
        assert.deepEqual(child,prior.child)
        assert.deepEqual(note,prior.note)
        assert.equal(discards,prior.discards)
        assert.equal(rows,prior.rows)
      }else{
        const safe=['stale','reverse'].includes(key)?1:0
        assert.equal(child.length,safe,id)
        assert.equal(note.length,safe,id)
        assert.equal(discards,safe,id)
        assert.equal(rows,safe,id)
        if(safe){assert.ok(child[0].includes('Sheet 3'));assert.ok(note[0].includes(de?'Blatt 3':'Sheet 3'))}
      }
    }
    if(key==='stale'||key==='openCollision')out.samples[id]={sheetList,childAX}
    if(key==='general'){
      await elternAnsichtOeffnen(p,'help')
      await p.locator('#pTopic-control').click()
      const manual=await check('[data-manual-chapter="practice-focus"]')
      await p.locator('[href^="#eltern/hilfe/unterstuetzen"]').click()
      await p.locator('[data-faq=support][open]').waitFor()
      const faq=await check('[data-faq=support]')
      await p.locator('#pHelpBack').click()
      assert.ok(faq[0].includes(de?'„So können Sie Demo helfen“':'“How you can help Demo”'))
      result.faqSHA=hash(JSON.stringify(faq));result.manualSHA=hash(JSON.stringify(manual))
      if(baseFile){assert.equal(result.faqSHA,base.proof[id].faqSHA);assert.equal(result.manualSHA,base.proof[id].manualSHA)}
      if(bauart==='live')out.samples[id]={general:help[0],dialog:dialog[0],reference:faq[0].slice(-150),manual:manual[0].slice(0,115)}
    }
    out.proof[id]=result
    console.log(id,first,child.length,note.length,discards,rows)
   }
   assert.deepEqual(fehler,[])
   await ctx.close()
 }
 }finally{server.close()}
}
}finally{await b.close()}
out.end=new Date().toISOString()
writeFileSync(file,JSON.stringify(out)+'\n')
