// N02 · lokale UI und PDF-Textauszug. node Blattwahl.mjs Checkout Ausgabe.json
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const [dir,file]=process.argv.slice(2)
const hash=s=>createHash('sha256').update(s).digest('hex')
const git=(...args)=>execFileSync('git',['-C',dir,...args],{encoding:'utf8'}).trim()
const mod=path=>import(pathToFileURL(resolve(dir,path)).href)
const out={start:new Date().toISOString(),commit:git('rev-parse','HEAD'),html:hash(readFileSync(resolve(dir,'index.html'))),source:'synthetisch · lokaler Chromium · PIN-Profil',node:process.version}
const before=out.commit==='0950d3b49ab1875939fa012a6770863e1f69c7dc'
assert.equal(git('diff','HEAD','--name-only','--','index.html','src'),'')
const {appServer,browserStarten,appOeffnen,elternOeffnen,elternAnsichtOeffnen,elternMenueAktion,zurStart}=await mod('tests/app-hilfen.mjs')
const b=await browserStarten(),day='2026-12-18T12:00Z',norm=s=>s.replace(/\s+/g,' ').trim()
out.chromium=b.version()
try{
for(const bauart of ['live','test']){
 const server=await appServer({bauart})
 const examples=out[bauart]=[]
 try{
  for(const world of ['numbers','round']){
    const {ctx,page:p,fehler}=await appOeffnen(b,server.url,{zeit:day,timezoneId:'UTC',acceptDownloads:true,viewport:{width:390,height:900}})
    p.setDefaultTimeout(7500)
    await p.evaluate(k=>{
      Object.defineProperty(navigator,'share',{value:undefined,configurable:true})
      Object.defineProperty(navigator,'canShare',{value:undefined,configurable:true})
      for(const [key,value] of Object.entries({focusMode:'manual',unlocked:[k],focusManual:[k]}))localStorage.setItem('bq2_'+key,JSON.stringify(value))
    },world)
    await p.locator('#sheetBtn').click()
    const {id,no,first}=await p.evaluate(()=>{const [{id,no,items}]=JSON.parse(localStorage.getItem('bq2_sheets'));return {id,no,first:items[0].q.world}})
    assert.equal(no,1)
    assert.equal(first,world)
    const print=await p.locator('#printArea .meta').allTextContents()
    assert.equal(print.length,2)
    await p.locator('#sheetDlg [data-help=sheet]').click()
    const hint=norm(await p.locator('#helpDlg #helpText').innerText())
    await p.locator('#helpClose').click()
    const [download]=await Promise.all([p.waitForEvent('download'),p.locator('#sheetPdf').click()])
    const name=download.suggestedFilename()
    const text=execFileSync('pdftotext',['-layout',await download.path(),'-'],{encoding:'utf8'})
    const pdf=text.split(/\r?\n/).map(norm).filter(s=>/\bSheet 1\b/.test(s))
    assert.equal(pdf.length,2)
    await p.locator('#sheetClose').click()
    const button=p.locator('#mySheets [data-mysheet]')
    const title=norm(await button.innerText()),ax=await button.ariaSnapshot()
    await button.click()
    const active=norm(await p.locator('#worldChip').innerText())
    assert.ok(title.includes(active))
    await zurStart(p)
    await elternOeffnen(p)
    const lists={}
    for(const lang of ['en','de']){
      await elternMenueAktion(p,'[data-plang="'+lang+'"]')
      const note=norm(await p.locator('.psheet-note').innerText())
      await elternAnsichtOeffnen(p,'practice')
      const head=norm(await p.locator('#pPracticeSheets details.psheet summary strong').innerText())
      const summary=await p.locator('#pPracticeSheets details.psheet summary').ariaSnapshot()
      lists[lang]={note,head,summary}
      await elternAnsichtOeffnen(p,null)
    }
    if(!before){
      const code=id.match(/^s-([a-f0-9]{8})[a-f0-9]{24}$/)[1].toUpperCase()
      for(const t of [name,active,ax,title,...print,...pdf,...Object.values(lists).flatMap(l=>Object.values(l))])assert.ok(t.includes(code),t)
      const wording='Go to “My sheets.” If your paper has a code, look for the same code. Tap your sheet and enter your answers.'
      assert.ok(hint.includes(wording))
      assert.equal(readFileSync(resolve(dir,'index.html'),'utf8').split(wording).length-1,2)
    }
    const now={world,idHash:hash(id),hint,name,print,pdf,title,ax,active,lists}
    examples.push(now)
    console.log(bauart,world,name,active)
    assert.deepEqual(fehler,[])
    await ctx.close()
  }
  for(const key of ['idHash','name','active','title','ax','print','pdf','lists']){
    const [a,c]=examples.map(x=>JSON.stringify(x[key]))
    assert.equal(a===c,before,bauart+' '+key)
  }
 }finally{server.close()}
}
}finally{await b.close()}
out.end=new Date().toISOString()
writeFileSync(file,JSON.stringify(out)+'\n')
