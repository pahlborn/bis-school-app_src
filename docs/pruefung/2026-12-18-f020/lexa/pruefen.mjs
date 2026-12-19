/** F-020 Z01, synthetische Eingaben. Korrekte Quellbäume gemäß Bericht vorgeben. */
import assert from 'node:assert/strict'
import {createHash,randomBytes} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const stamp=()=>new Date().toISOString(), sha=data=>createHash('sha256').update(data).digest('hex')
const [before,after,output]=process.argv.slice(2)
const versions=[
 ['vor',before,'a124646f0365ec9583cce97c939cec94d606fab6','482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7'],
 ['nach',after,'6df312dbe9647e3386e82bf0e23d77c9850cd862','fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8']
]
const out={auftrag:'BQ:477:F020:TEXT:01',daten:'synthetisch · lokal · bauart live',start:stamp(),node:process.version,versionen:[],proben:[],hilfe:[],auszuege:{}}
const days=['2026-12-17','2026-12-18'],marker=/8[,.]1[45]\d|7[,.]12\d|6[,.]36\d|Example for review|Beispiel zur Wiederholung|Which number is|The question asked|Gesucht war/
const cases=[
 ['leer',0],['nullMitProtokoll',0],['eins',1],['zwei',2],['drei',3],
 ['ohneAntwort',1],['falscheZuordnung',1],['ohneProtokoll',1],['gemischt',3],['pause',1]
]
function sample(k,n){
 const day=k==='pause'?'2026-11-25':days[0]
 const data={name:'Demo',due:[{q:{world:'round'},id:'other',box:0,at:days[0]}],attempts:[],ev:{}}
 const pairs=[['8,150','8,149'],['7,124','7,123'],['6,362','6,361']]
 for(const [i,options] of pairs.slice(0,n).entries()){
   const prompt='Which number is <b>odd</b>?',q={world:'numbers',kind:'mc',prompt,options,answer:1}
   const qid=[prompt,'',[...options].sort().join('/'),'',options[1]].join('|')
   assert.equal(Number(options[0].replace(',',''))%2,0)
   assert.equal(Number(options[1].replace(',',''))%2,1)
   data.due.push({q,id:k==='falscheZuordnung'?'other-id':qid,box:0,at:i===1?'2026-12-21':days[1]})
   if(k!=='ohneProtokoll')data.attempts.push({day,skill:'numbers',attempt:1,level:2,qid,ok:false,help:false,
      ...(k==='ohneAntwort'||k==='gemischt'&&i!==1?{}:{response:options[0]})})
 }
 if(k==='nullMitProtokoll'||k==='pause'){
   for(let i=0;i<6;i++)data.attempts.push({day,skill:'numbers',attempt:1,level:2,qid:'other-'+i,ok:true,help:false})
   data.attempts.push({...data.attempts.at(-1),hintShown:true,help:true})
 }
 data.ev.numbers=data.attempts.filter(x=>!x.hintShown).map(x=>[day,2,+x.ok,x.ok])
 return data
}
const counts={en:['','Reviews · 1 review open','Reviews · 2 reviews open','Reviews · 3 reviews open'],
              de:['','Wiederholungen · 1 Wiederholung offen','Wiederholungen · 2 Wiederholungen offen','Wiederholungen · 3 Wiederholungen offen']}
const card='#parent-quest-numbers',detail=card+' .pbasis',trigger=detail+' > summary'
const axTrigger=async(cdp,selector)=>{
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
const hm=s=>sha(JSON.stringify(s))
const expected=new Map(), beforeHelp=new Map()
for(const [stand,dir,commit,digest] of versions){
 const app=readFileSync(resolve(dir,'index.html'))
 assert.equal(sha(app),digest)
 const mod=path=>import(pathToFileURL(resolve(dir,path)).href)
 const {browserStarten,elternMenueAktion,elternAnsichtOeffnen,detailsOeffnen}=await mod('tests/app-hilfen.mjs')
 const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await mod('tests/konten-hilfen.mjs')
 const roles=['student','parent','teacher'], codes=Object.fromEntries(roles.map(r=>[r,randomBytes(8).toString('hex')]))
 const users=await Promise.all(roles.map(r=>konto('synthetic-'+r, r, codes[r],r==='parent'?{kinder:['synthetic-student']}:{})))
 const server=await kontenServer({users},{bauart:'live'}), b=await browserStarten()
 const rec={stand,commit,sha256:digest,chromium:b.version(),start:stamp()}
 out.versionen.push(rec)
 try{
 for(const role of ['parent','teacher']){
   const id=r=>server.konten.users.find(u=>u.user==='synthetic-'+r).id
   const pre='bq2_'+id('student')+'__'
   const {ctx,page:p,fehler}=await oeffnen(b,server,{viewport:{width:820,height:970},timezoneId:'UTC'})
   p.setDefaultTimeout(10000)
   await p.clock.setFixedTime(new Date('2026-12-18T12:00Z'))
   const cdp=await p.context().newCDPSession(p)
   await cdp.send('Accessibility.enable')
   await setData(p,pre,{name:'Demo',grants:[{id:'lexa',scope:['learning'],from:'2026-12-01',until:'2026-12-31',by:id('parent'),grantee:id('teacher')}]})
   await anmelden(p,'adult','synthetic-'+role,codes[role])
   await passwortSetzen(p,randomBytes(20).toString('hex'))
   await p.locator('#pMenu').waitFor()
   for(const lang of ['en','de']){
     const de=lang==='de'
     await elternMenueAktion(p,'[data-plang="'+lang+'"]')
     for(const [key,n] of cases){
       const test=[role,lang,key].join('/'), data=sample(key,n), r={stand,test,n}
       await setData(p,pre,data)
       await p.locator('[data-psubj=maths]').click()
       await detailsOeffnen(p,card)
       assert.equal(await p.locator(card).getAttribute('lang'),de?'de':'en-US')
       assert.equal(await p.locator('#pWorksheet-numbers').isVisible(),role==='parent')
       const title=p.locator(trigger), d=p.locator(detail)
       if(key==='leer'){
         assert.equal(await d.count(),0)
         assert.doesNotMatch(await p.locator(card).ariaSnapshot(),/Reviews ·|Wiederholungen ·|Practice details|Details zum Übungsstand/)
         r.details=false
       }else{
         assert.equal(await d.count(),1,test)
         if(await d.evaluate(x=>x.open))await title.press('Enter')
         const text=await title.innerText()
         assert.equal(text,key==='pause'?(de?'Details zum letzten Übungsstand':'Last recorded practice details'):(de?'Details zum Übungsstand':'Practice details'))
         const closed=await axTrigger(cdp,trigger)
         assert.deepEqual(closed,{role:'DisclosureTriangle',name:text,focusable:true,expanded:false})
         assert.doesNotMatch(await d.ariaSnapshot(),/Reviews ·|Wiederholungen ·|Example for review|Beispiel zur Wiederholung/)
         await title.press('Enter')
         const opened=await axTrigger(cdp,trigger)
         assert.deepEqual(opened,{...closed,expanded:true})
         const visible=(await d.innerText()).trim(), ax=(await d.ariaSnapshot()).trim()
         const row=counts[lang][n]
         const countVis=visible.split('\n').filter(l=>/Reviews ·|Wiederholungen ·/.test(l))
         const countAX=ax.split('\n').map(l=>l.trim()).filter(l=>/Reviews ·|Wiederholungen ·/.test(l))
         assert.deepEqual(countVis,n?[row]:[],test)
         assert.deepEqual(countAX,n?['- paragraph: '+row]:[],test)
         const oldCount=stand==='vor'?({eins:1,zwei:2,drei:2,gemischt:1,pause:1}[key]||0):0
         assert.equal(await d.locator('.pstuck li').count(),oldCount,test)
         const heading=de?'Beispiel zur Wiederholung':'Example for review'
         let retained=[visible,ax]
         if(oldCount){
           assert.ok(visible.includes(heading)&&ax.includes(heading))
           assert.equal(ax.split('- listitem:').length-1,oldCount)
           const which=(key==='drei'?[1,2]:key==='gemischt'?[1]:[...Array(oldCount).keys()])
           for(const i of which)for(const number of data.due[i+1].q.options){
             const local=de?number.replace(',','.'):number
             assert.ok(visible.includes(local)&&ax.includes(local),local)
           }
           retained=[visible.split('\n'+heading+'\n')[0].trim(),ax.split('\n  - heading "'+heading+'" [level=3]')[0].trim()]
           assert.notEqual(retained[0],visible)
           assert.notEqual(retained[1],ax)
         }else{
           assert.doesNotMatch(visible,marker)
           assert.doesNotMatch(ax,marker)
           assert.doesNotMatch(await d.textContent(),marker)
         }
         if(stand==='vor')expected.set(test,retained)
         else assert.deepEqual(retained,expected.get(test),test)
         const helpSelector=card+' .phelpq > summary'
         const helpText=await p.locator(helpSelector).innerText()
         assert.equal(helpText,de?'So können Sie Demo helfen':'How you can help Demo')
         assert.equal((await axTrigger(cdp,helpSelector)).name,helpText)
         Object.assign(r,{titel:text,ax:[closed.expanded,opened.expanded],sichtbar:countVis[0]??null,aria:countAX[0]??null,beispiele:oldCount,restSHA256:hm(retained)})
         if(role==='parent'&&['eins','ohneProtokoll'].includes(key)&&(key==='eins'||stand==='nach')){
           out.auszuege[stand+'/'+lang+'/'+key]={closed,opened,visible,ax,helpText}
         }
       }
       out.proben.push(r)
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
     const hKey=role+'/'+lang
     assert.doesNotMatch(JSON.stringify(parts),/Example for review|Beispiel zur Wiederholung|Details zum Übungsstand|Practice details/)
     if(stand==='vor')beforeHelp.set(hKey,parts)
     else assert.deepEqual(parts,beforeHelp.get(hKey),hKey)
     out.hilfe.push({stand,test:hKey,link,teile:Object.keys(parts),sha256:hm(parts)})
     await p.locator('#pHelpBack').click()
     console.log(stand,role,lang,'OK',cases.length)
   }
   assert.deepEqual(fehler,[])
   await ctx.close()
 }
 }finally{await b.close();server.close()}
 rec.ende=stamp()
}
out.ende=stamp()
writeFileSync(output,JSON.stringify(out,null,1)+'\n')
