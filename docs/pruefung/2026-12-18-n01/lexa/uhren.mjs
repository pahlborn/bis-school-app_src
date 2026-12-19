// N01 · Nur lokale synthetische Eingaben. node uhren.mjs App-Verzeichnis Prüfcommit|vor Elterntexte-R02.md Ausgabe.json
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const [dir,after,r02,path]=process.argv.slice(2)
const before='3b911a6b56adae6a566331e56f6b4e3c76630be4'
const clock=()=>new Date().toISOString(),hash=x=>createHash('sha256').update(x).digest('hex')
const git=(...args)=>execFileSync('git',['-C',dir,...args],{encoding:'utf8',maxBuffer:3000000})
const {appSandbox}=await import(pathToFileURL(resolve(dir,'tests/app-sandbox.mjs')))
const {moduleEinsetzen}=await import(pathToFileURL(resolve(dir,'werkzeug/module.mjs')))
const out={input:'synthetisch · appSandbox, echte Generatoren · lokal',start:clock(),node:process.version,before,after,variants:{},negative:{},samples:[]}
const source=readFileSync(r02,'utf8')
assert.equal(hash(source),'a74e3941e1b45724c458666332bd7634c5bfda2739f7bb2e533426b38b2a9ff6')
const ref={}
for(const row of source.split('\n').filter(x=>/^\| \d\d /.test(x))){
 const [,key,,,de,en]=row.split('|').map(x=>x.trim())
 de.split('<br><br>').forEach((v,i)=>ref[key+'.'+(i+1)]={de:v,en:en.split('<br><br>')[i]})
}
function setup(commit){
 const template=git('show',commit+':index.html')
 out[commit]=hash(template)
 if(commit===before)assert.equal(hash(template),'4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2')
 const {holen:g}=appSandbox({bauart:'live',seed:47703,anpassen:()=>moduleEinsetzen(template)})
 return g
}
const pre=setup(before),post=after==='vor'?pre:setup(after)
const num=(h,m)=>h+':'+String(m).padStart(2,'0')
function geometry(svg){
 const hands=[...svg.matchAll(/<line x1="100" y1="100" x2="([^"]*)" y2="([^"]*)"/g)]
 assert.equal(hands.length,2)
 const pts=hands.map(([,x,y])=>[Math.hypot(+x-100,100-+y),(Math.atan2(+x-100,100-+y)/Math.PI/2+1)%1]).sort((a,b)=>a[0]-b[0])
 assert.ok(Math.abs(pts[0][0]-40)<.1&&Math.abs(pts[1][0]-62)<.1)
 const small=Math.round(pts[0][1]*720)%720,long=Math.round(pts[1][1]*60)%60
 assert.equal(small%60,long)
 assert.equal(long%5,0)
 return [Math.floor(small/60)||12,long]
}
function expected(h,m,de){
 const long=m/5||12,n=h%12+1
 const first=de?'Analoge Uhr. Der lange Zeiger zeigt auf die '+long+'. ':'Analog clock. The long hand points to '+long+'. '
 const second=de?'Der kurze Zeiger ':'The short hand '
 const last=m===0?(de?'zeigt auf die '+h:'points to '+h)
  :m===5?(de?'steht knapp nach der '+h:'is just past '+h)
  :m===55?(de?'steht knapp vor der '+n:'is just before '+n)
  :m===30?(de?'steht genau in der Mitte zwischen der '+h+' und der '+n:'is halfway between '+h+' and '+n)
  :de?'steht zwischen der '+h+' und der '+n+', näher an der '+(m<30?h:n):'is between '+h+' and '+n+', closer to '+(m<30?h:n)
 return first+second+last+'.'
}
function render(g,q,lang,mode='ok'){
 const id=g('qId')(q),d={q:{...q,dueId:id},id,at:'2026-12-17',box:0}
 const response=q.kind==='mc'?q.options[(q.answer+1)%q.options.length]:q.kind==='order'?q.correct.map(i=>q.items[i]).reverse():String(Number(q.answer)+1)
 const row={skill:q.world,family:q.coach?.family||q.label,level:g('levelOf')(q),qid:id,attempt:1,ok:false,response,day:'2026-12-16'}
 if(mode==='correct')row.ok=true
 if(mode==='missing')row.response=null
 if(mode==='unlinked')row.qid='other'
 return g('parentPracticeExample')(d,[row],lang==='de')
}
const group={
 numeric:new Map(),words:new Map(),base:new Map(),elapsed:new Map(),later:new Map(),discovery:new Map()
}
for(let i=0;i<7000&&(group.numeric.size<144||group.words.size<48);i++){
 const q=pre('clockRead')(),key=q.options[q.answer]
 const m=key.includes(':')?group.numeric:group.words
 m.set(key,q)
}
for(let h=1;h<=12;h++)for(const m of [0,30]){
 const q=pre('numbersBaseQ')(1,{draw:()=>h-1,variant:{minute:m}})
 group.base.set(num(h,m),q)
}
for(const [kind,generator,count] of [['elapsed','elapsedQ',330],['later','laterQ',720]]){
 for(let i=0;i<15000&&group[kind].size<count;i++){
   const q=pre(generator)()
   group[kind].set(q.prompt,q)
 }
}
for(let i=0;i<3;i++)group.discovery.set(i,pre('neulandEntry')('elapsed',i))
const record=new Map(),interim=setup("851b72a8c67bce8dcdc8adf9c70f14a2732132b9")
const all={before:[],interim:[],final:[]}
const names=[]
for(const [key,fixtures] of Object.entries(group)){
 const stats=out.variants[key]={cases:fixtures.size,labels:0,negative:0}
 for(const q of fixtures.values()){
   const [h,m]=geometry(q.visual),time=num(h,m)
   assert.ok(q.visual.includes('aria-label="Analogue clock"'))
   const original=JSON.stringify(q)
   for(const lang of ['en','de']){
     const prior=render(pre,q,lang),now=render(post,q,lang)
     assert.ok(prior&&now,key+' '+time+' '+q.prompt)
     const id=key==='later'?'33.2':key==='elapsed'||key==='discovery'?'33.1':m===45?'01.2':'01.1'
     const clean=markup=>markup.replace(/<[^>]*>/g,'').replaceAll('&#39;',"'").replaceAll('&amp;','&')
     assert.ok(clean(now).includes(ref[id][lang]),key+' '+id+' '+lang+' '+time)
     const priorClock=prior.match(/<svg.*?<\/svg>/s)[0],finalClock=now.match(/<svg.*?<\/svg>/s)[0]
     assert.deepEqual(geometry(finalClock),[h,m])
     if(after!=='vor'){
       assert.equal((finalClock.match(/<text aria-hidden="true"/g)||[]).length,12)
       assert.equal(finalClock.replaceAll(' aria-hidden="true"','').replace(/data-ueh-clock="" lang="(?:de|en-US)" aria-label="[^"]+"/,'aria-label="Analogue clock"'),priorClock)
     }
     const label=finalClock.match(/aria-label="([^"]+)"/)[1]
     const want=after==='vor'?'Analogue clock':expected(h,m,lang==='de')
     assert.equal(label,want,time+' '+key+' '+lang)
     assert.doesNotMatch(label,/\d:\d|o.clock|half past|quarter to|\d+ Uhr/)
     assert.equal(clean(prior.replace(priorClock,'')),clean(now.replace(finalClock,'')),key)
     stats.labels++
     if(key==='numeric'){
       record.set(lang+'/'+time,label)
       all.before.push(priorClock)
       all.interim.push(render(interim,q,lang).match(/<svg.*?<\/svg>/s)[0])
       all.final.push(finalClock)
       names.push(label)
       if([10,12].includes(h)&&[0,5,20,30,45,55].includes(m))out.samples.push({lang,time,label})
     }
     for(const change of ['empty','differentHands','broken','missing','unlinked','correct']){
       const alt=change==='empty'?{...q,visual:''}:change==='differentHands'?{...q,visual:pre('clockSVG')(h,(m+5)%60,Number(q.visual.match(/width="(\d+)"/)?.[1]))}:change==='broken'?{...q,visual:q.visual.replace('stroke-width="7"','stroke-width="8"')}:q
       assert.equal(render(post,alt,lang,change),'',key+' '+change+' '+time)
       out.negative[change]=(out.negative[change]||0)+1
       stats.negative++
     }
   }
   assert.equal(original,JSON.stringify(q))
 }
 console.log(key,stats)
}
assert.deepEqual(Object.values(group).map(a=>a.size),[144,48,24,330,720,3])
for(let i=0;i<8;i++){
 const q=pre('clockPick')()
 assert.ok(q.htmlOptions)
 for(const lang of ['en','de'])assert.equal(render(post,q,lang),'')
}
out.excludedPictureChoices=16
out.geometryPositions=record.size/2
out.labelSHA=hash(JSON.stringify([...record.entries()].sort()))
// Originale Matrix. Nur die beiden expliziten Datenmarken und der lokale Grafikname dürfen abweichen.
const raw=readFileSync(resolve(dir,'tests/fixtures/ueh-r02.json'))
assert.equal(hash(raw),'ea8cf932e476ca704bd78be6b9cd9125f737c13ff0e8e688092ed02ab6a48f52')
const matrix=JSON.parse(raw)
assert.equal(matrix.length,112)
out.matrix={}
for(const lang of ['en','de']){
 const t=out.matrix[lang]={verbatim:0,suppressed:0,clocks:0,table:0,other:0}
 const labels=[]
 for(const x of matrix)for(const slot of ['q','q2']){
   const q=x[slot]
   if(!q)continue
   const target=x.id==='16.2'?'16.1':x.id
   const before=render(pre,q,lang),now=render(post,q,lang)
   const marker=x.id+' '+slot+' '+lang
   const amended=(now.includes('data-ueh-clock')?now.replaceAll('<text aria-hidden="true" ','<text '):now).replace(' data-ueh-place','').replace(/data-ueh-clock="" lang="(?:de|en-US)" aria-label="[^"]+"/,'aria-label="Analogue clock"')
   assert.equal(amended,before,marker)
   if(x.id==='22.4'||x.id==='02.1'&&slot==='q'){
     assert.equal(now,'',marker)
     t.suppressed++
   }else{
     const literal=now.match(/<div data-ueh-text><p>(.*?)<\/p><\/div>/s)?.[1]?.replace(/<[^>]+>/g,'').replaceAll('&#39;',"'").replaceAll('&amp;','&')
     assert.equal(literal,ref[target][lang],marker)
     t.verbatim++
     if(now.includes('data-ueh-clock'))t.clocks++
     else if(now.includes('data-ueh-place'))t.table++
     else t.other++
     labels.push([marker,target,literal])
   }
 }
 assert.equal(t.suppressed+t.verbatim,208)
 t.sha=hash(JSON.stringify(labels))
}
if(after!=='vor'){
 // Nur die 144 gezeichneten Uhrzeiten je Sprache im isolierten Chromium-Dokument, ohne App-Rahmen.
 const {browserStarten}=await import(pathToFileURL(resolve(dir,'tests/app-hilfen.mjs')))
 const b=await browserStarten()
 out.ax={browser:b.version()}
 try{
  const p=await b.newPage()
  await p.route('**/*',r=>r.abort())
  const cdp=await p.context().newCDPSession(p)
  await cdp.send('Accessibility.enable')
  for(const [which,svgs] of Object.entries(all)){
   const records=[],texts=[]
   for(let i=0;i<svgs.length;i+=24){
     await p.setContent('<!doctype html><body>'+svgs.slice(i,i+24).join('')+'</body>')
     const {nodes}=await cdp.send('Accessibility.getFullAXTree')
     for(const n of nodes.filter(n=>!n.ignored)){
       if(n.role.value==='image')records.push(n.name.value)
       if(n.role.value==='StaticText')texts.push(n.name.value)
     }
   }
   assert.deepEqual(records,which==='before'?Array(288).fill('Analogue clock'):names)
   if(which==='final')assert.deepEqual(texts,[])
   else assert.deepEqual(texts,Array.from({length:288*12},(_,i)=>String(i%12+1)))
   out.ax[which]={images:records.length,namesSHA:hash(JSON.stringify(records)),digits:texts.length}
  }
 }finally{await b.close()}
}
out.end=clock()
writeFileSync(path,JSON.stringify(out,null,1)+'\n')
