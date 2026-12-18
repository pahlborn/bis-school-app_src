// N01 · node browser.mjs <App> <Ausgabe.json> · nur synthetische Daten
import {createHash,randomBytes} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const [dir,file]=process.argv.slice(2)
const before='3b911a6b56adae6a566331e56f6b4e3c76630be4',after='202c2f69c7a6bb92ba9a35cec6a79ea0178b5375'
const hash=s=>createHash('sha256').update(s).digest('hex')
const git=(...args)=>execFileSync('git',['-C',dir,...args],{encoding:'utf8',maxBuffer:3000000})
const mod=path=>import(pathToFileURL(resolve(dir,path)).href)
assert.equal(git('diff','--name-only',before,after,'--','src','styleguide/bausteine.css','werkzeug','tests/fixtures/ueh-r02.json'),'')
const {appSandbox}=await mod('tests/app-sandbox.mjs')
const {moduleEinsetzen}=await mod('werkzeug/module.mjs')
const {browserStarten,elternMenueAktion,elternKindWaehlen,elternAnsichtOeffnen,detailsOeffnen}=await mod('tests/app-hilfen.mjs')
const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await mod('tests/konten-hilfen.mjs')
const {ausV1,kontenEinsetzen}=await mod('werkzeug/konten.mjs')
const {schuleEinsetzen}=await mod('werkzeug/schule.mjs')
const tasks=JSON.parse(readFileSync(resolve(dir,'tests/fixtures/ueh-r02.json')))
const fetchQ=(id,field='q')=>tasks.find(x=>x.id===id)[field]
const {holen:get}=appSandbox({bauart:'live',seed:71474,anpassen:()=>moduleEinsetzen(git('show',before+':index.html'))})
function mock(q,name,drop){
 const id=get('qId')(q),level=get('levelOf')(q),day='2026-12-17'
 const response=q.kind==='mc'?q.options[(q.answer+1)%q.options.length]:String(Number(q.answer)+1)
 return {name,unlocked:['numbers','elapsed'],due:[{q:{...q,dueId:id,...drop?{visual:''}:{}},id,box:0,at:'2026-12-18'}],
   attempts:[{day,level,skill:q.world,attempt:1,qid:id,ok:false,response,family:q.coach?.family||q.label}],
   ev:{[q.world]:[[day,level,0,false]]}}
}
const codes={parent:randomBytes(10).toString('hex'),teacher:randomBytes(10).toString('hex')}
const kidA='demo-a',kidB='demo-b',kids=[kidA,kidB]
const users=await Promise.all([...kids,...Object.keys(codes)].map(user=>konto(user,codes[user]?user:'student',codes[user]||randomBytes(12).toString('hex'),user==='parent'?{kinder:kids}:{})))
const accounts=ausV1({users}),id=u=>accounts.users.find(x=>x.user===u).id
const start=()=>new Date().toISOString()
const b=await browserStarten()
const data={start:start(),node:process.version,browser:b.version(),app:'local live, synthetic',before,after,clocks:{},help:{},evidence:[]}
const clean=s=>s.replace(/\?kind=[^"\s]+/g,'')
const norm=s=>s.replace(/\s+/g,' ').trim()
async function ax(cdp,selector){
 const {root}=await cdp.send('DOM.getDocument')
 const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector})
 const {nodes:[t]}=await cdp.send('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:false})
 assert.equal(t.ignored,false)
 return {role:t.role.value,name:t.name.value,...Object.fromEntries(t.properties.filter(x=>['focusable','expanded'].includes(x.name)).map(x=>[x.name,x.value.value]))}
}
async function axClock(cdp,selector){
 const {root}=await cdp.send('DOM.getDocument')
 const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector})
 const {nodes:[t]}=await cdp.send('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:false})
 const {nodes}=await cdp.send('Accessibility.getFullAXTree')
 const byId=new Map(nodes.map(n=>[n.nodeId,n])),texts=[]
 function collect(id){
   const el=byId.get(id)
   if(!el)return
   if(!el.ignored&&el.role.value==='StaticText')texts.push(el.name.value)
   for(const c of el.childIds||[])collect(c)
 }
 assert.ok(byId.get(t.nodeId))
 collect(t.nodeId)
 return texts
}
const probes=[
 [kidA,'Demo','01.1','q',false,10,5],
 [kidB,'','01.2','q',false,10,45],
 [kidA,'  A & <B>  ','33.1','q2',false,6,0],
 [kidB,'  ','33.2','q',false,3,55],
 [kidA,'Demo','01.1','q2',false,2,30],
 [kidA,'Demo','01.1','q',true]
]
const baseline={}
try{
for(const [stage,sha] of [['vor',before],['nach',after]]){
 const html=git('show',sha+':index.html')
 assert.equal(hash(html),stage==='vor'?'4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2':'b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206')
 const server=await kontenServer(accounts,{bauart:'live',anpassen:()=>schuleEinsetzen(kontenEinsetzen(moduleEinsetzen(html),accounts),null,accounts).toString('utf8')})
 try{
 for(const role of ['parent','teacher']){
 const viewport={width:role==='parent'?820:390,height:970}
 const {ctx,page:p,fehler}=await oeffnen(b,server,{viewport,timezoneId:'UTC'})
 p.setDefaultTimeout(5000)
 await p.clock.setFixedTime(new Date('2026-12-18T12:00Z'))
 const cdp=await p.context().newCDPSession(p)
 await cdp.send('Accessibility.enable')
 const set=(kid,values)=>p.evaluate(({pre,values})=>{
    for(const [k,v] of Object.entries(values))localStorage.setItem(pre+k,JSON.stringify(v))
 },{pre:'bq2_'+id(kid)+'__',values})
 for(const kid of kids)await set(kid,{name:'',unlocked:['numbers','elapsed'],grants:[{id:'lexa'+kid,scope:['learning'],from:'2026-12-01',until:'2026-12-31',by:id('parent'),grantee:id('teacher')}]})
 await anmelden(p,'adult',role,codes[role])
 await passwortSetzen(p,randomBytes(20).toString('hex'))
 await p.locator('#pMenu').waitFor()
 for(const lang of ['en','de']){
   const de=lang==='de'
   await elternMenueAktion(p,'[data-plang="'+lang+'"]')
   for(const [i,[kid,name,key,slot,drop,h,m]] of probes.entries()){
     const test=role+'/'+lang+'/'+i, q=fetchQ(key,slot), world=q.world
     const nm=name.trim(), title=de?'So können Sie '+(nm||'Ihrem Kind')+' helfen':'How you can help '+(nm||'your child')
     const label=title+(de?' In Entwicklung':' In development')
     const expected=de?'Tipps zum Thema finden Sie in der Quest unter „'+title+'“.':'In each quest, look under “'+title+'” for tips on that topic.'
     await set(kid,mock(q,name,drop))
     if(i!==5)await elternKindWaehlen(p,kid)
     await p.locator('[data-psubj=maths]').click()
     const card='#parent-quest-'+world,help=card+' .phelpq',trigger=help+' > summary'
     await detailsOeffnen(p,card)
     const elem=p.locator(trigger)
     if(await p.locator(help).evaluate(e=>e.open))await elem.press('Enter')
     const closed=await ax(cdp,trigger)
     assert.equal(norm(await elem.innerText()),label,test)
     assert.deepEqual(closed,{role:'DisclosureTriangle',name:label,expanded:false,focusable:true},test)
     await elem.press('Enter')
     const opened=await ax(cdp,trigger)
     assert.deepEqual(opened,{...closed,expanded:true},test)
     const selector=help+' [data-ueh-visual] svg',svg=p.locator(selector)
     assert.equal(await svg.count(),drop?0:1,test)
     const visible=await p.locator(help).innerText(),snap=await p.locator(help).ariaSnapshot()
     const record={test,key,slot,drop,name,stage,width:viewport.width,title}
     if(!drop){
       const meta=await ax(cdp,selector),clockKey=lang+'/'+h+':'+String(m).padStart(2,'0')
       const metrics=await svg.evaluate(x=>({width:x.getBoundingClientRect().width,lang:x.closest('[lang]')?.lang||x.closest('[lang]')?.getAttribute('lang'),label:x.getAttribute('aria-label')}))
       const digits=await axClock(cdp,selector)
       const printed=await svg.locator('text').allTextContents()
       assert.deepEqual(printed,Array.from({length:12},(_,i)=>String(i+1)))
       if(stage==='nach')assert.deepEqual(digits,[])
       if(i===0)console.log(stage,test,digits)
       assert.equal(meta.role,'image')
       assert.equal(meta.name,metrics.label)
       assert.equal(metrics.width,184,test)
       assert.ok(snap.includes(meta.name))
       if(stage==='vor')assert.equal(meta.name,'Analogue clock')
       else{
          assert.equal(metrics.lang,de?'de':'en-US')
          assert.ok(meta.name.startsWith(de?'Analoge Uhr. Der lange Zeiger zeigt auf die '+(m/5||12)+'.':'Analog clock. The long hand points to '+(m/5||12)+'.'))
          assert.doesNotMatch(meta.name,/\d:\d|\d+ Uhr|quarter to|half past/)
       }
       record.clock=stage+'/'+clockKey
       data.clocks[record.clock]={...meta,digits,width:metrics.width,lang:metrics.lang}
     }else assert.doesNotMatch(snap,/Analogue clock|Analog clock|Analoge Uhr|First answer:|Erste Antwort:/)
     const invariant={opened,closed,visible}
     await p.locator('#pBack').click()
     if(i<4){
       await elternAnsichtOeffnen(p,'help')
       const faq='[data-faq=support]'
       if(role==='parent'){
         await p.locator('#pTopic-control').click()
         const man=p.locator('[data-manual-chapter="practice-focus"]')
         await man.waitFor()
         invariant.manual=[await man.innerText(),clean(await man.ariaSnapshot())]
         await p.locator('[href^="#eltern/hilfe/unterstuetzen"]').click()
         await p.locator(faq+'[open]').waitFor()
       }else await detailsOeffnen(p,faq)
       const sec=p.locator(faq),fifth=sec.locator('li:last-child')
       assert.equal(await sec.locator('li').count(),5)
       assert.equal(await sec.locator('[data-pgoto=kalender]').count(),role==='parent'?1:0)
       const text=norm(await fifth.innerText()),faqAX=norm(await fifth.ariaSnapshot())
       invariant.support=clean(await sec.evaluate(x=>{const a=x.cloneNode(true);a.querySelector('li:last-child').remove();return a.outerHTML}))
       invariant.summary=await ax(cdp,faq+' > summary')
       const hasTrigger=await p.locator('.info-btn[data-help=guidance]').count()
       if(hasTrigger)await p.locator('.info-btn[data-help=guidance]').first().click()
       else await p.evaluate(()=>{const t=document.createElement('button');t.className='info-btn';t.dataset.help='guidance';document.body.appendChild(t);t.click();t.remove()})
       const dialog=await p.locator('#helpDlg #helpText').innerText(),dax=await p.locator('#helpDlg #helpText').ariaSnapshot()
       invariant.guidance=await ax(cdp,'#helpDlg')
       await p.locator('#helpClose').click()
       if(stage==='vor')assert.match(text,/💡 (So helfen Sie|How you can help)/)
       else{
         assert.equal(text,expected)
         for(const s of [dialog,faqAX,dax])assert.ok(s.includes(title),test+' '+s)
         assert.ok(dialog.includes(expected))
         assert.doesNotMatch(dialog+text,/💡|demo-a|demo-b/)
       }
       record.route=stage+'/'+lang+'/'+i
       const content={text,faqAX,dialog,dax,hasTrigger}
       if(data.help[record.route])assert.deepEqual(content,data.help[record.route])
       data.help[record.route]=content
       await p.locator('#pHelpBack').click()
     }
     if(stage==='vor')baseline[test]=invariant
     else assert.deepEqual(invariant,baseline[test],test)
     record.invariantSHA=hash(JSON.stringify(invariant))
     data.evidence.push(record)
   }
   console.log(stage,role,lang,'ok')
 }
 assert.deepEqual(fehler,[])
 await ctx.close()
 }
 }finally{server.close()}
}
}finally{await b.close()}
data.end=start()
writeFileSync(file,JSON.stringify(data)+'\n')
