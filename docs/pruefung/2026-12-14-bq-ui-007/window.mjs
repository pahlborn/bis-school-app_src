// Argus #440 C1/C2 independent observation. Synthetic only, 2026-12-14 UTC.
import {strict as assert} from 'node:assert';
import {resolve,dirname,join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
const sha=process.argv[2],fsbase=dirname(fileURLToPath(import.meta.url));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trimEnd();
const pinned=()=>{assert.equal(git('rev-parse','HEAD'),sha);assert.equal(git('status','--porcelain'),'')};
pinned();
const load=p=>import(pathToFileURL(resolve(p)));
const {appSandbox,stellbareUhr}=await load('tests/app-sandbox.mjs');
const {newEvent,checkEvent}=await load('src/module/ereignisse.mjs');
const {derive,DERIVE_LIMITS}=await load('src/module/ableitung.mjs');
const {gapIsHeld}=await load('src/module/lueckenverlauf.mjs');
const {appLesen}=await load('werkzeug/module.mjs'),{ausV1,kontenEinsetzen}=await load('werkzeug/konten.mjs'),{schuleEinsetzen}=await load('werkzeug/schule.mjs');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const seed=440108,day='2026-11-11',now=Date.parse('2026-12-14T12:00:00Z'),old='2026-11-18',fresh='2026-12-02',back='2026-12-14';
const accounts=ausV1({users:[{user:'demo',role:'student',start:{salt:Array(16).fill(1),hash:'00'.repeat(32)}},{user:'guardian',role:'parent',kinder:['demo'],start:{salt:Array(16).fill(2),hash:'11'.repeat(32)}}]});
const task={day,area:'math',title:'Synthetic assessment',std:{'M-N1':'C'},quests:['numbers'],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}};
const source={version:1,kinder:{demo:{asOf:day,tasks:[task]}}};
const event=(type,payload,i,at=payload.day)=>{
 const stamp=Date.parse(at+'T09:00:00Z')+i*100;
 const e=newEvent({type,payload,author:type==='school_import'?'p_parent':'p_demo',device:'d_synthetic',at:new Date(stamp).toISOString()},{rand:n=>new Uint8Array(createHash('sha256').update(String(i)).digest().subarray(0,n))});
 assert.deepEqual(checkEvent(e),[]);
 return e;
};
const school=event('school_import',{asOf:day,data:source.kinder.demo},0,day);
const answer=(i,d,k='numbers',p={})=>event('answer',{day:d,skill:k,level:2,attempt:1,ok:true,help:false,qid:'same-id-'+k,...p},i);
const twelve=(d=old,held=true)=>Array.from({length:12},(_,i)=>answer(i+1,d,'numbers',{ok:i<(held?11:9)}));
const other=n=>Array.from({length:n},(_,i)=>answer(i+13,fresh,'fractions'));
const TL=(d,id=300)=>[answer(id,d,'numbers',{ok:false,help:true,attempt:0,hintShown:true}),answer(id+1,d,'numbers',{ok:false,help:true,attempt:0,solutionShown:true,beforeTry:true})];
const hint=d=>answer(300,d,'numbers',{ok:false,help:true,attempt:0,hintShown:true});
const nowOf=d=>Date.parse(d+'T09:00:00Z');
const cases=[];
for(const held of [true,false]){
 for(const d of [old,'2026-11-22','2026-11-23']){
  for(const n of [0,188,189,199,200,201]){
   const tag=(held?'held':'open')+'-'+Math.round((now-nowOf(d))/86400000)+'-'+n;
   cases.push([tag,[school,...twelve(d,held),...other(n)]]);
  }
 }
}
cases.push(['returned',[school,...twelve(),...other(200),answer(300,back)]],
 ['returned-level-3',[school,...twelve(),...other(200),answer(300,back,'numbers',{level:3})]],
 ['onlyTL',[school,...TL(old)]],
 ['oldTL-evicted',[school,...TL(old),...other(200)]],
 ['freshTL-evicted',[school,...twelve(),...other(200),...TL(back)]],
 ['fresh-hint-evicted',[school,...twelve(),...other(200),hint(back)]],
 ['new-old-school-only',[school]]);
const builds={};
for(const bauart of ['live','test'])builds[bauart]=schuleEinsetzen(kontenEinsetzen(appLesen('utf8',{bauart}),accounts),source,accounts).toString('utf8');
const inspect=(bauart,events,st)=>{
 const S=appSandbox({bauart,seed,uhr:stellbareUhr(now),anpassen:()=>builds[bauart]});
 const h=S.holen,store=h('store');
 store.set('session',{user:'demo',id:accounts.users.find(x=>x.user==='demo').id});
 if(bauart==='test'&&events) S.setzen(h('storeKey')('events'),events);
 else for(const key of ['ev','attempts','gaps'])S.setzen(h('storeKey')(key),st[key]);
 assert.equal(h('dayKey')(),back);
 assert.deepEqual(JSON.parse(JSON.stringify(store.get('ev',{}).numbers||[])),st.ev.numbers||[]);
 assert.equal(store.get('attempts',[]).length,st.attempts.length);
 const a=h('assessQuest')('numbers'),proof=h('parentGoalProof')('numbers');
 const render={};
 const raw=()=>digest([store.get('attempts',[]),store.get('ev',{}),store.get('due',[]),h('gapData')()]);
 for(const lang of ['de','en']){
  S.setzen(h('storeKey')(h('langKey')()),JSON.stringify(lang));assert.equal(h('PL')(),lang);
  const bytes=raw(),status=h('parentPracticeStatus')(a,proof),detail=h('basisHTML')(a);
  assert.equal(bytes,raw());
  const text=s=>s?.replaceAll(/<[^>]*>/g,' ').replaceAll(/\s+/g,' ').trim();
  const cell=key=>text(detail.match(new RegExp('data-practice-count="'+key+'"[\\s\\S]*?<td>([\\s\\S]*?)</td>'))?.[1])??null;
  render[lang]={
   status:text(status),
   moon:status.match(/data-moon="([^"]+)"/)?.[1]||null,
   answered:cell('answered'),firstRight:cell('firstRight'),
   gradeRight:cell('right'),gradeWrong:cell('wrong'),hint:cell('hint'),solution:cell('solution'),
   detail:text(detail),expanded:/<details [^>]*class="pbasis"[^>]*\bopen\b/.test(detail)};
 }
 return {level:a.level,held:proof?.held,n:a.n,last:a.last,old:a.old,age:a.age,evidence:a.evidenceN,seen:a.seen,render};
};
const results=[];
for(const [id,events] of cases){
 assert.equal(new Set(events.map(e=>e.id)).size,events.length);
 const st=derive(events,{now}),log=st.attempts.filter(x=>x.skill==='numbers');
 const ev=st.ev.numbers||[],trace=st.gaps?.journey?.['M-N1']?.quests?.numbers;
 const db={rows:st.attempts.length,numbersRows:log.length,numbersEv:ev.length,evLast:ev.at(-1)?.[0]||null,held:!!gapIsHeld(trace),score:ev.filter(x=>x[1]===2).reduce((a,r)=>a+r[2],0),hash:digest([st.attempts,st.ev,st.due,st.gaps])};
 const live=inspect('live',events,st),test=inspect('test',events,st);assert.deepEqual(live,test,id);
 if(id.startsWith('held-')||id.startsWith('open-')){
  const [goal,age,n]=id.split('-');
  assert.equal(db.numbersRows,Math.max(0,Math.min(12,200-Number(n))));
  assert.equal(db.numbersEv,12);assert.equal(db.held,goal==='held');
  assert.equal(live.level,goal==='held'?'m':'c');
  assert.equal(!!live.held,db.held);
 }
 results.push({id,db,app:live});
}
for(const [id,stamp] of [['noDate',null],['invalidDate','2026-11-31'],['futureDate','2027-01-03']]){
 const s=derive([school,...twelve(),...other(200)],{now});
 s.ev.numbers.forEach(e=>e[0]=stamp);
 s.gaps={closed:{},hold:{},active:null,journey:{}};
 const live=inspect('live',null,s),test=inspect('test',null,s);
 assert.deepEqual(live,test,id);
 results.push({id,app:live});
}
pinned();
const output={sha,now:new Date(now).toISOString(),seed,limits:DERIVE_LIMITS,synthetic:true,builds:['live','test'],cases:results};
writeFileSync(join(fsbase,'window-'+sha.slice(0,7)+'.json'),JSON.stringify(output,null,2)+'\n');
console.log(sha,results.length,'cases x 2 builds x 2 languages');
for(const r of results.filter(x=>x.id.startsWith('held-26-')||!(x.id.startsWith('held-')||x.id.startsWith('open-')))){
 const {app:a,id}=r;
 console.log(id,r.db?.numbersRows,a.evidence,a.last,a.age,a.level,a.render.de.moon,a.render.de.answered);
}
