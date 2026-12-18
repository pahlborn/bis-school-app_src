// N02 · node Altcode.mjs Checkout Ausgabe.json · alte Doppelnummer, zwei verschiedene Aufgaben
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const [dir,file]=process.argv.slice(2)
const hash=s=>createHash('sha256').update(s).digest('hex')
const git=(...args)=>execFileSync('git',['-C',dir,...args],{encoding:'utf8'}).trim()
const mod=path=>import(pathToFileURL(resolve(dir,path)).href)
const out={start:new Date().toISOString(),commit:git('rev-parse','HEAD'),html:hash(readFileSync(resolve(dir,'index.html'))),source:'synthetisch · lokaler Chromium · PIN-Profil',node:process.version}
assert.equal(git('diff','HEAD','--name-only','--','index.html','src'),'')
const {appServer,browserStarten,appOeffnen,elternOeffnen,elternAnsichtOeffnen,elternMenueAktion}=await mod('tests/app-hilfen.mjs')
const fixture=JSON.parse(readFileSync(resolve(dir,'tests/fixtures/ueh-r02.json')))
const day='2026-12-18'
const old=n=>day+'-'+(Date.parse(day+'T11:00Z')+n).toString(36)
const code1='s-1234abcd'+'0'.repeat(24),code2='s-1234abcd'+'f'.repeat(24),code3='s-9999abcf'+'f'.repeat(24)
const paper=(id,key,no=1)=>({id,no,day,writing:'en',items:['01.1','08.1'].map(id=>({q:fixture.find(x=>x.id===id)[key],res:null}))})
const pair=[paper(old(0),'q'),paper(old(1),'q2')]
out.tasks=pair.map(x=>x.items.map(({q})=>({prompt:q.prompt,options:q.options})))
assert(pair[0].items.every((x,i)=>x.q.prompt===pair[1].items[i].q.prompt))
const b=await browserStarten()
out.chromium=b.version()
try{
for(const bauart of ['live','test']){
 const server=await appServer({bauart})
 const examples=out[bauart]={}
 try{
  for(const [key,sheets] of Object.entries({legacy:pair,commonCode:[paper(code1,'q'),paper(code2,'q2')],distinct:[paper(code1,'q'),paper(code3,'q2')],mixed:[paper(old(0),'q'),paper(code3,'q2')]})){
    const {ctx,page:p,fehler}=await appOeffnen(b,server.url,{zeit:day+'T12:00Z',timezoneId:'UTC',viewport:{width:390,height:900}})
    p.setDefaultTimeout(7500)
    await p.evaluate(s=>localStorage.setItem('bq2_sheets',JSON.stringify(s)),sheets)
    await p.reload()
    await p.waitForSelector('#home h1')
    const buttons=await p.locator('#mySheets [data-mysheet]').allInnerTexts()
    const ax=buttons.length?await p.locator('#mySheets').ariaSnapshot():''
    await elternOeffnen(p)
    const lists={}
    for(const lang of ['en','de']){
      await elternMenueAktion(p,'[data-plang="'+lang+'"]')
      const note=await p.locator('.psheet-note').allInnerTexts()
      await elternAnsichtOeffnen(p,'practice')
      const heads=await p.locator('#pPracticeSheets details.psheet summary strong').allInnerTexts()
      const warning=await p.locator('#pPracticeSheets [data-sheet-conflict]').allInnerTexts()
      const discards=await p.locator('#pPracticeSheets [data-discard]').count()
      lists[lang]={note,heads,warning,discards}
      await elternAnsichtOeffnen(p,null)
    }
    if(out.commit==='6a1a20462814e1e2db6bd4ca51d77344257bd3f2'){
      const blocked=['legacy','commonCode'].includes(key)
      assert.equal(buttons.length,blocked?0:2)
      assert.equal(new Set(buttons).size,buttons.length)
      for(const row of Object.values(lists)){
        assert.equal(row.warning.length,blocked?1:0)
        assert.equal(row.discards,blocked?0:2)
        assert.equal(row.heads.length,buttons.length)
        assert.equal(row.note.length,blocked?0:1)
        assert.equal(new Set(row.heads).size,row.heads.length)
      }
    }
    examples[key]={buttons,ax,lists}
    console.log(bauart,key,buttons,lists.de.heads)
    assert.deepEqual(fehler,[])
    await ctx.close()
  }
 }finally{server.close()}
}
}finally{await b.close()}
out.end=new Date().toISOString()
writeFileSync(file,JSON.stringify(out)+'\n')
