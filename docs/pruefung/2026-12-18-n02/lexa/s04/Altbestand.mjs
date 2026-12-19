// N02 S04 · node Altbestand.mjs <Checkout mit S04-Modulen> <Ausgabe.json>
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const [dir,file]=process.argv.slice(2)
const old='7f35de65d8d64ca7f614283eef71fc69f88b3221',end='ae4821068a2dbf5d3fbf6886173398e76c2f954c'
const git=(...args)=>execFileSync('git',['-C',dir,...args],{encoding:'utf8',maxBuffer:4000000})
const at=(rev,name)=>git('show',rev+':'+name)
assert.equal(git('diff','--name-only',end,'--','index.html','src','tests/app-sandbox.mjs','werkzeug/module.mjs','tests/fixtures/ueh-r02.json'),'')
assert.deepEqual(git('diff','--name-only',old,end,'--','index.html','src','tests/app-sandbox.mjs','werkzeug/module.mjs','tests/fixtures/ueh-r02.json').trim().split('\n'),['src/module/ableitung.mjs'])
const mod=name=>import(pathToFileURL(resolve(dir,name)).href)
const {appSandbox,text,stellbareUhr}=await mod('tests/app-sandbox.mjs')
const {modulUmwandeln,moduleEinsetzen}=await mod('werkzeug/module.mjs')
const {newEvent,checkEvent}=await mod('src/module/ereignisse.mjs')
const hash=s=>createHash('sha256').update(typeof s==='string'?s:JSON.stringify(s)).digest('hex')
const clock=()=>new Date().toISOString()
const day='2026-12-18',base=Date.parse(day+'T11:00:00Z'),time=base+30000
const out={start:clock(),node:process.version,source:'Nur lokale synthetische V1-Ereignisse · Testbau · appSandbox',time:new Date(time).toISOString(),revisions:{},cases:[]}
const data=JSON.parse(at(end,'tests/fixtures/ueh-r02.json'))
const A=data.find(x=>x.id==='08.1').q,B=data.find(x=>x.id==='04.1').q
const {holen:read}=appSandbox({bauart:'test',seed:991,uhr:stellbareUhr(time)})
const id=read('qId')(A),level=read('levelOf')(A)
const key=day+'-'+base.toString(36)
function build(rev){
 const source=at(rev,'index.html')
 let html=moduleEinsetzen(source,{bauart:'test'})
 const meta=out.revisions[rev]={html:hash(source)}
 for(const name of ['ableitung','lesen']){
  const path='src/module/'+name+'.mjs',before=modulUmwandeln(name,at(end,path)),after=modulUmwandeln(name,at(rev,path))
  meta[name]=hash(at(rev,path))
  assert.equal(html.split(before).length,2)
  html=html.replace(before,()=>after)
 }
 meta.test=hash(html)
 return html
}
const sources=[build(old),build(end)]
function event(type,payload,i,device='d_lexa2'){
 const e=newEvent({type,payload,author:type==='sheet_discarded'?'p_eltern':'p_kind',device,at:new Date(base+i).toISOString()},{rand:n=>new Uint8Array(n).fill(i+1)})
 assert.deepEqual(checkEvent(e),[])
 return e
}
const sheet=(q,i,k=key,no=i+1)=>event('sheet_created',{sheet:k,day,no,items:[{q,res:null}],writing:'en'},i,i===0?'d_lexa1':'d_lexa2')
const discard=i=>event('sheet_discarded',{sheet:key},i,'d_lexa1')
const answer=(i,response)=>event('answer',{day,skill:A.world,level,attempt:1,ok:false,qid:id,response,family:A.coach?.family||A.label},i)
const due=i=>event('review',{day,qid:id,box:0,dueAt:day,question:{...A,dueId:id}},i)
const fail=event('sheet_result',{sheet:key,index:0,res:'no',day,qid:id},18,'d_lexa1')
const init=[{id:key,day,no:1,writing:'en',items:[{q:A,res:null}]}]
out.baseSHA=hash(init)
const probe=(events,stage,rev)=>{
 const {holen:g}=appSandbox({bauart:'test',seed:991,uhr:stellbareUhr(time),speicher:{bq2_events:JSON.stringify(events),bq2_sheets:JSON.stringify(init)},anpassen:()=>sources[rev]})
 const state=()=>JSON.parse(JSON.stringify(['sheets','due','attempts'].map(k=>g('store').get(k,[]))))
 const log=()=>JSON.parse(JSON.stringify(g('evKindZielLog(evPre()).liste()')))
 const initial=state()
 assert.equal(hash(g('evRaw')('bq2_sheets')),out.baseSHA);assert.deepEqual(log(),events)
 assert.equal(g('dayKey')(),day)
 const row={time:clock(),events:hash(events),data:hash(initial),retained:initial[0].filter(x=>x.id===key).map(x=>x.no),attempts:initial[2].length}
 for(const lang of ['en','de']){
   g('setLang')(lang)
   assert.equal(g('PL')(),lang)
   assert.equal(hash(g('evRaw')('bq2_sheets')),out.baseSHA);assert.deepEqual(log(),events)
   assert.deepEqual(state(),initial)
   const de=lang==='de'
   const ui=g('sheetsPageHTML')(),h=g('helpHTML')({k:'numbers',level:'c'})
   const warning=ui.match(/<p class="phow" data-sheet-conflict>(.*?)<\/p>/)?.[1]||''
   if(warning)assert.equal(warning,de?'Einige Blätter sind ausgeblendet, weil Big Quest sie nicht eindeutig unterscheiden kann. Sie können ein neues Übungsblatt erstellen.':'Some sheets are hidden because Big Quest can’t tell them apart. You can create a new practice sheet.')
   const first=Array.from(h.matchAll(/<p data-ueh-first>.*?<span[^>]*>(.*?)<\/span>/g),m=>text(m[1]))
   const general=h.includes('phpart home')
   assert.equal(general,first.length===0)
   assert.ok(h.includes(de?'In Entwicklung':'In development'))
   if(general)assert.doesNotMatch(text(h),/\b89\b|\b87\b|Erste Antwort|First answer|Solution:|Lösung:/)
   row[lang]={warning:!!warning,first,general,help:hash(h),sheet:hash(ui)}
   if(warning)(out.notice??={})[lang]=warning
   assert.equal(hash(g('evRaw')('bq2_sheets')),out.baseSHA);assert.deepEqual(log(),events)
   assert.deepEqual(state(),initial)
 }
 row.parent=uiHasId(g('sheetsPageHTML')(),key)
 row.child=g('waitingSheets')().filter(x=>x.id===key).length
 return row
}
function uiHasId(markup,id){return markup.includes('data-sheetid="'+id+'"')}
let test
try{
for(const mode of ['discard','evicted','distinct'])for(const same of [false,true]){
 const extra=mode==='evicted'?Array.from({length:8},(_,i)=>sheet(A,1+i,'other'+i)):[discard(1)]
 const second=sheet(same?A:B,10,mode==='distinct'?'different':key,same?1:11)
 const pair=[event('tree_record',{baseline:true,discovered:[],extending:[],legacy:0,secure:[],tokens:[]},-1),event('rank_seen',{policy:'legacy.v1',rank:'Explorer'},-2),...extra,second]
 pair.sort((a,b)=>a.at.localeCompare(b.at))
 const known=[...pair,answer(13,'89'),due(14)]
 for(const [stage,events] of [['created',pair],['late-discard',[...pair,discard(16)]],['known',known],['late-result',[...known,fail,due(19)]],['fresh',[...known,fail,due(19),answer(20,'87'),due(21)]]]){
   test={mode,same,stage}
   const [interim,final]=[0,1].map(i=>probe(events,stage,i))
   assert.equal(interim.events,final.events)
   out.cases.push({...test,interim,final})
   console.log(mode,same,stage,JSON.stringify([interim.en.first,final.en.first]),interim.parent,final.parent,interim.en.warning,final.en.warning)
   const conflict=mode!=='distinct'
   for(const lang of ['en','de']){
     assert.equal(final[lang].warning,conflict)
     assert.equal(interim[lang].warning,conflict&&!same)
     const expected=stage==='known'?['89']:stage==='fresh'?['87']:[]
     assert.deepEqual(final[lang].first,expected)
     assert.equal(final[lang].help,interim[lang].help)
   }
   if(conflict){
     assert.deepEqual(final.retained,[same?1:11])
     assert.equal(final.child,0)
     assert.equal(final.parent,false)
     if(stage==='late-discard')assert.deepEqual(interim.retained,same?[]:[11])
     if(stage==='created')assert.equal(interim.parent,same)
   }else{
     assert.equal(final.data,interim.data)
     assert.equal(final.en.sheet,interim.en.sheet)
     assert.equal(final.de.sheet,interim.de.sheet)
   }
 }
}
}catch(err){out.failure={test,at:clock(),message:err.message};throw err}
finally{out.end=clock();writeFileSync(file,JSON.stringify(out)+'\n')}
