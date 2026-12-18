// K01 · synthetische Eingaben. node rubriken.mjs vor|worker|nach appPfad workerPfad R02.md ausgabe.json
import {createHash,randomBytes} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const [stand,dir,worker,reference,output]=process.argv.slice(2)
assert.ok(['vor','worker','nach'].includes(stand))
const clock=()=>new Date().toISOString(),sha=data=>createHash('sha256').update(data).digest('hex')
const git=(...args)=>execFileSync('git',['-C',dir,...args],{encoding:'utf8'}).trim()
const commit=git('rev-parse','HEAD'),digest=sha(readFileSync(resolve(dir,'index.html')))
assert.equal(git('status','--porcelain','--','index.html','src','tests','werkzeug','styleguide'),'')
if(stand==='vor')assert.equal(commit,'282e0082fd0ab9bcaf782610d32a7aa04af31bcb')
if(stand==='worker')assert.equal(commit,'4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f')
const mod=(folder,path)=>import(pathToFileURL(resolve(folder,path)).href)
const out={stand,start:clock(),commit,sha256:digest,app:'synthetisch · lokal · bauart live',cases:[],samples:{},help:[]}
const source=readFileSync(reference,'utf8')
assert.equal(sha(source),'a74e3941e1b45724c458666332bd7634c5bfda2739f7bb2e533426b38b2a9ff6')
const ref={}
for(const row of source.split('\n').filter(x=>/^\| \d\d /.test(x))){
 const [,key,,,de,en]=row.split('|').map(x=>x.trim())
 de.split('<br><br>').forEach((v,i)=>ref[key+'.'+(i+1)]={de:v,en:en.split('<br><br>')[i]})
}
assert.equal(Object.keys(ref).length,112)
const {appSandbox}=await mod(worker,'tests/app-sandbox.mjs')
const {holen:get}=appSandbox({bauart:'live',seed:71474})
const cases=JSON.parse(readFileSync(resolve(worker,'tests/fixtures/ueh-r02.json')))
const q=(key,slot='q')=>cases.find(x=>x.id===key)[slot]
const parity=q('08.1'),second=q('08.1','q2'),place=q('04.1')
const day='2026-12-17',worlds=['numbers','wordprob','combos']
function entry(task,key,response){
 const id=get('qId')(task),correct=task.options[task.answer],level=task.level||2
 const first=response??task.options[(task.answer+1)%task.options.length]
 assert.ok(first!==correct&&task.options.includes(first))
 return {key,task,correct,first,due:{id,q:{...task,dueId:id},box:0,at:'2026-12-18'},
 row:{skill:task.world,qid:id,attempt:1,ok:false,response:first,day,level,family:task.coach?.family||task.label}}
}
const A=entry(parity,'08.1','89'),B=entry(second,'08.1'),C=entry(place,'04.1','30'),D=entry(q('01.1'),'01.1')
const old=A.row,visualized={...old,attempt:0,solutionShown:true,beforeTry:true,response:undefined}
const trace=(key,due,want,rows=due.map(x=>x.row),name='Demo')=>({key,due,want,rows,name})
const probes=[
 trace('null',[],[],[old],''),
 trace('eins',[A],[A]),trace('zwei',[C,A],[C,A]),trace('drei',[B,A,C],[A,C]),
 trace('fehlenderBeleg',[A],[],[]),trace('fremdeAntwort',[A],[],[{...old,response:'SYNTHETIC_UNLINKED'}]),
 trace('vorVersuch',[A],[],[old,visualized]),
 trace('nachVersuch',[A],[A],[old,{...visualized,beforeTry:false,attempt:1}]),
 trace('neueErstwahl',[A],[entry(parity,'08.1','87')],[old,visualized,{...old,response:'87'},{...old,response:'90',attempt:2,ok:true}]),
 trace('spaeterRichtig',[A],[],[old,{...old,response:'90',ok:true}]),
 trace('nachruecken',[B,C,A],[B,C],[B.row,C.row,old,visualized]),
 trace('alteBlattspur',[A],[],[old,{sheet:'synthetic-expired:0',skill:'numbers',attempt:1,level:2,ok:false,day}]),
 trace('ohneName',[C],[C],[C.row],''),
 trace('uhr',[D],[D]),
 trace('ohneBild',[{...D,due:{...D.due,q:{...D.due.q,visual:''}}}],[],[D.row]),
 trace('ohneGegenstand',[entry(q('22.4'),'22.4')],[])
]
const generated=new Map()
for(let i=0;i<200&&generated.size<12;i++){
 const task=get('ampm')()
 generated.set(task.prompt,task)
}
assert.equal(generated.size,12)
for(const [i,t] of [...generated.values()].entries()){
 const a=entry(t,'02.1'), bad=/wakes up|goes to bed|School starts|school bus/.test(t.prompt)
 probes.push(trace('zeit'+(i+1),[a],bad?[]:[a]))
}
for(const [i,t] of [q('16.2'),q('16.2','q2')].entries()){
 const a=entry(t,'16.1')
 probes.push(trace(i?'summe600':'summe1000',[a],[a]))
}
let nine
for(let i=0;i<80&&!nine;i++){
 const task=get('retag')([get('anotherWayQ')()],get('COM'))[0]
 if(task.prompt.includes('900 km'))nine=task
}
const bank=get('STK_MC'), nineFive=get('bankMC')(bank,get('WPR'))(bank.find(([p])=>p.startsWith('You made 905')))
for(const [key,t] of [['summe900',nine],['summe905',nineFive]]){
 const a=entry(t,'16.1')
 probes.push(trace(key,[a],[a]))
}
const {browserStarten,elternMenueAktion,elternAnsichtOeffnen,detailsOeffnen}=await mod(dir,'tests/app-hilfen.mjs')
const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await mod(dir,'tests/konten-hilfen.mjs')
const roles=['student','parent','teacher'], codes=Object.fromEntries(roles.map(r=>[r,randomBytes(8).toString('hex')]))
const users=await Promise.all(roles.map(r=>konto('synthetic-'+r, r, codes[r],r==='parent'?{kinder:['synthetic-student']}:{})))
const server=await kontenServer({users},{bauart:'live'}), b=await browserStarten()
out.chromium=b.version()
async function axTrigger(cdp,selector){
 const {root}=await cdp.send('DOM.getDocument')
 const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector})
 const {nodes:[t]}=await cdp.send('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:false})
 assert.equal(t.ignored,false)
 return {role:t.role.value,name:t.name.value,...Object.fromEntries(t.properties.filter(x=>['focusable','expanded'].includes(x.name)).map(x=>[x.name,x.value.value]))}
}
const setData=(p,pre,data)=>p.evaluate(({pre,data})=>{
 for(const [k,v] of Object.entries(data))localStorage.setItem(pre+k,JSON.stringify(v))
},{pre,data})
const clean=s=>s.replace(/\?kind=[^"\s]+/g,'')
const hm=s=>sha(JSON.stringify(s)), norm=s=>s.replace(/\s+/g,' ').trim()
try{
for(const role of ['parent','teacher']){
 const id=r=>server.konten.users.find(u=>u.user==='synthetic-'+r).id
 const pre='bq2_'+id('student')+'__'
 const {ctx,page:p,fehler}=await oeffnen(b,server,{viewport:{width:role==='parent'?820:390,height:970},timezoneId:'UTC'})
 p.setDefaultTimeout(7500)
 await p.clock.setFixedTime(new Date('2026-12-18T12:00Z'))
 const cdp=await p.context().newCDPSession(p)
 await cdp.send('Accessibility.enable')
 await setData(p,pre,{name:'Demo',unlocked:worlds,grants:[{id:'lexa',scope:['learning'],from:'2026-12-01',until:'2026-12-31',by:id('parent'),grantee:id('teacher')}]})
 await anmelden(p,'adult','synthetic-'+role,codes[role])
 await passwortSetzen(p,randomBytes(20).toString('hex'))
 await p.locator('#pMenu').waitFor()
 for(const lang of ['en','de']){
   const de=lang==='de',fmt=x=>de?x.replace(/(\d),(?=\d{3}\b)/g,'$1.'):x
   const status=de?'In Entwicklung':'In development'
   await elternMenueAktion(p,'[data-plang="'+lang+'"]')
   for(const probe of probes){
     const {key,due,rows,want,name}=probe
     if(role==='teacher'&&!['null','eins','drei','summe1000','fehlenderBeleg','uhr','ohneGegenstand'].includes(key))continue
     const test=role+'/'+lang+'/'+key
     const world=due[0]?.task.world||'numbers'
     await setData(p,pre,{name,due:due.map(x=>x.due),attempts:rows,ev:{[world]:rows.filter(x=>x.attempt===1&&!x.solutionShown).map(x=>[day,x.level,+x.ok,!!x.ok])}})
     await p.locator('[data-psubj=maths]').click()
     const card='#parent-quest-'+world,details=card+' .pbasis',help=card+' .phelpq'
     await detailsOeffnen(p,card)
     const d=p.locator(details),h=p.locator(help)
     assert.equal(await d.count(),1,test)
     assert.equal(await h.count(),1,test)
     const labels={}
     for(const [which,sel] of [['details',details],['help',help]]){
       const trigger=sel+' > summary',elem=p.locator(trigger)
       if(await p.locator(sel).evaluate(e=>e.open))await elem.press('Enter')
       const title=norm(await elem.innerText())
       const closed=await axTrigger(cdp,trigger)
       assert.deepEqual(closed,{role:'DisclosureTriangle',name:title,expanded:false,focusable:true},test)
       await elem.press('Enter')
       const opened=await axTrigger(cdp,trigger)
       assert.deepEqual(opened,{...closed,expanded:true},test)
       labels[which]=title
     }
     assert.ok(await d.evaluate(e=>e.open)&&await h.evaluate(e=>e.open))
     const dt=await d.innerText(),da=await d.ariaSnapshot(),ht=await h.innerText(),ha=await h.ariaSnapshot()
     const n=due.length
     let counted=null
     if(stand!=='worker'){
       const row=de?'Wiederholungen · '+n+' Wiederholung'+(n===1?'':'en')+' offen':'Reviews · '+n+' review'+(n===1?'':'s')+' open'
       for(const txt of [dt,da]){
         assert.equal(txt.split(row).length-1,n?1:0,test)
         if(!n)assert.doesNotMatch(txt,/Reviews ·|Wiederholungen ·/)
         assert.doesNotMatch(txt,/Erste Antwort:|First answer:|Lösung:|Solution:|Example for review|Beispiel zur Wiederholung|SYNTHETIC_UNLINKED/)
       }
       if(n)counted=row
       assert.equal(await d.locator('.pstuck, [data-ueh-example]').count(),0)
     }
     const record={test,labels,n,counted,detailHash:hm([dt,da]),helpHash:hm([ht,ha])}
     if(stand!=='vor'){
       const expectedTitle=de?'So können Sie '+(name||'Ihrem Kind')+' helfen':'How you can help '+(name||'your child')
       assert.equal(labels.help,expectedTitle+' '+status,test)
       assert.equal((await h.locator('[data-ueh-status]').innerText()).trim(),status)
       assert.equal(ht.split(status).length,2)
       assert.ok(ha.includes(status))
       assert.doesNotMatch(ht+ha,/SYNTHETIC_UNLINKED|Gegenprobe|Show me how|undefined|NaN/)
       const examples=h.locator('[data-ueh-example]')
       assert.equal(await examples.count(),want.length,test)
       record.examples=[]
       if(!want.length){
         assert.equal(await h.locator('[data-ueh-intro],[data-ueh-first],[data-ueh-text],[data-ueh-answer]').count(),0)
         assert.doesNotMatch(ht+ha,/First answer:|Erste Antwort:|Solution:|Lösung:|305 (stickers|cm|grams|minutes)|6:50/)
       }else{
         const intro=h.locator('[data-ueh-intro]')
         const t=want.length===1?(de?'Ein Beispiel zum gemeinsamen Üben':'A question to try together'):(de?'Zwei Beispiele zum gemeinsamen Üben':'Two questions to try together')
         assert.equal(await intro.locator('strong').innerText(),t)
         assert.ok(ha.includes(t))
         assert.match(await intro.innerText(),de?/zuletzt zur Wiederholung vorgemerkten Aufgaben/:/most recently marked for review/)
         for(const [index,e] of want.entries()){
           const item=examples.nth(index), first=fmt(e.first), right=fmt(e.correct)
           const task=await item.locator('[data-ueh-task]').innerText()
           const copy=ref[e.key][lang]
           assert.equal(await item.locator('[data-ueh-text]').innerText(),copy,test)
           assert.equal(await item.locator('[data-ueh-first] span').innerText(),first,test)
           assert.equal(await item.locator('[data-ueh-answer] span').innerText(),right,test)
           const options=e.task.options.map(fmt).join(' · ')
           const ax=await item.ariaSnapshot()
           for(const str of [options,task,first,right,copy.slice(0,copy.indexOf('?')+1),copy.slice(copy.indexOf('?')+2).trim()]){
             assert.ok((await item.innerText()).includes(str),test+' visible '+str)
             assert.ok(ax.includes(str),test+' AX '+str+'\n'+ax)
           }
           if(key.startsWith('summe')){
             assert.ok(task.toLowerCase().includes(de?'andere':'another'),task)
             const initial=e.task.prompt.match(/(?:into|as) ([0-9 +]+)\./)[1]
             const sum=v=>v.split(' + ').reduce((s,c)=>s+Number(c),0)
             assert.ok(task.includes(initial))
             assert.equal(sum(initial),sum(right))
             assert.equal(task.includes('km'),key!=='summe905')
             assert.deepEqual([...e.task.options].filter(x=>x!==initial&&sum(x)===sum(initial)),[right])
           }
           record.examples.push({task,first,right,id:e.key})
         }
       }
       if(role==='parent'&&['uhr','eins','summe1000','fehlenderBeleg'].includes(key))out.samples[lang+'/'+key]={visible:ht,ax:ha}
     }
     out.cases.push(record)
     await p.locator('#pBack').click()
   }
   await elternAnsichtOeffnen(p,'help')
   const parts={},supports='[data-faq=support]'
   async function save(sel){
       const loc=p.locator(sel)
       await loc.waitFor({state:'visible'})
       parts[sel]=[await loc.innerText(),clean(await loc.ariaSnapshot())]
   }
   if(role==='parent'){
     for(const key of ['colors','selection']){
       const sel='[data-faq='+key+']'
       await detailsOeffnen(p,sel)
       await save(sel)
     }
     await p.locator('#pTopic-control').click()
     await save('[data-manual-chapter="practice-focus"]')
     await p.locator('[href^="#eltern/hilfe/unterstuetzen"]').click()
     await p.locator('[data-faq=support][open]').waitFor()
   }else await detailsOeffnen(p,supports)
   await save(supports)
   const link=await p.locator(supports+' li:last-child').innerText()
   if(role==='parent'){
     await p.locator('#pTopic-rewardTopic').click()
     await save('[data-manual-chapter="rewards"]')
     await p.locator('#pManualBack').click()
     if(await p.locator('#pManualBack').isVisible())await p.locator('#pManualBack').click()
   }
   assert.doesNotMatch(JSON.stringify(parts),/Example for review|Beispiel zur Wiederholung|Details zum Übungsstand|Practice details/)
   out.help.push({test:role+'/'+lang,link,sections:Object.keys(parts),sha256:hm(parts)})
   await p.locator('#pHelpBack').click()
   console.log(stand,role,lang,'OK',out.cases.length)
 }
 assert.deepEqual(fehler,[])
 await ctx.close()
}
}finally{await b.close();server.close()}
out.end=clock()
writeFileSync(output,JSON.stringify(out)+'\n')
