// Externer Argus-Vergleich für BQ-UI-007, nur synthetische Eingaben, keinerlei Dateiänderungen im Repository.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const [repo,sha,label] = process.argv.slice(2);
assert.match(label,/^(before|repeat|after[\w-]*)$/);
const base='e0ada473d5e42cc9a87c2b423b99da4683074f63', folder=dirname(fileURLToPath(import.meta.url));
process.chdir(resolve(repo)); process.env.TZ='UTC';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const pinned=()=>{assert.equal(git('rev-parse','HEAD'),sha);assert.equal(git('status','--porcelain'),'')};
pinned();
if(label==='before')assert.equal(sha,base);
const load=p=>import(pathToFileURL(resolve(p)));
const {appSandbox,stellbareUhr}=await load('tests/app-sandbox.mjs');
const {newEvent}=await load('src/module/ereignisse.mjs');
const {appLesen}=await load('werkzeug/module.mjs'),{ausV1,kontenEinsetzen}=await load('werkzeug/konten.mjs'),{schuleEinsetzen}=await load('werkzeug/schule.mjs');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const seed=440007, day='2026-10-10', epoch=Date.parse('2026-10-18T12:00:00Z');
const accounts=ausV1({users:[{user:'demo',role:'student',start:{salt:Array(16).fill(1),hash:'00'.repeat(32)}},{user:'guardian',role:'parent',kinder:['demo'],start:{salt:Array(16).fill(2),hash:'11'.repeat(32)}}]});
const task={day,area:'math',title:'Synthetic assessment',std:{'M-N1':'C'},quests:['numbers'],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}};
const data={version:1,kinder:{demo:{asOf:day,tasks:[task]}}};
function run(bauart){
  const html=schuleEinsetzen(kontenEinsetzen(appLesen('utf8',{bauart}),accounts),data,accounts).toString('utf8');
  let offset=0,i=0;
  const uhr=stellbareUhr(epoch); uhr.jetzt=()=>epoch+offset*86400000;
  const S=appSandbox({bauart,seed,uhr,anpassen:()=>html});
  const h=S.holen,store=h('store'),state=h('state'), k='numbers',std='M-N1';
  store.set('session',{user:'demo',id:accounts.users.find(x=>x.user==='demo').id});
  if(bauart==='test')S.setzen(h('storeKey')('events'),[newEvent({type:'school_import',payload:{asOf:day,data:data.kinder.demo},author:'p_parent',device:'d_parent',at:new Date(epoch-86400000).toISOString()},{rand:n=>new Uint8Array(n).fill(1)})]);
  assert.equal(h('schoolStandFor')(k)?.st,'C'); assert.equal(h('standOf')('area'),'NA');
  const get=(name,init=[])=>store.get(name,init);
  function reply(q,ok,hinted=false){
    Object.assign(state,{sheet:null,attempts:0,evidenceRecorded:false,firstResponse:null,hinted,exampled:false});
    h('observeAttempt')(q,ok,ok?String(q.answer):'0');
  }
  function help(q,key,attempt){
    h('logAttempt')({day:h('dayKey')(),skill:k,level:q.level,attempt,ok:false,help:true,[key]:true,qid:q.dueId||h('qId')(q)});
  }
  function answers(seq,level=2){for(const x of seq){
    const q=h('missingPartQuestion')(k,level,{total:200+10*(i++),parts:[30]});
    if(x===2)help(q,'hintShown',0);
    reply(q,x!==0,x===2);
    if(i===12){help(q,'exampleShown',1);help(q,'solutionShown',1);}
  }}
  const raw=()=>digest([get('attempts'),get('ev',{}),get('due'),h('gapData')(),h('focusTopics')()]);
  const rows=[];
  function point(name,expect,held){
    const open=h('openGaps')().map(g=>g.s),g=h('gapData')(),v=g.journey?.[std]?.quests?.[k];
    const st=h('standOf')(k), confirmed=h('gapIsHeld')(v)&&!v?.uncertain,closed=g.closed?.[std];
    assert.equal(st,expect,name); assert.equal(confirmed,held,name); assert.equal(!!closed,held,name);
    const saved=raw(),a=h('assessQuest')(k);
    assert.equal(a.level,st.toLowerCase(),name);
    assert.equal(a.old,name==='pause22',name);
    if(name.startsWith('pause'))assert.equal(a.age,Number(name.slice(-2)));
    if(name==='confirmed'){assert.equal(v.checks.length,6);assert.equal(v.checks.filter(x=>x.independent).length,5);}
    if(name==='support')assert.equal(h('yearLevelEv')(k).length,20);
    assert.match(h('parentSubjectHTML')('maths'),/data-parent-quest="numbers"/);
    assert.equal(raw(),saved,'Anzeige änderte Daten: '+name);
    const due=h('dueToday')(),today=h('buildToday')(),sheet=h('buildSheet')();
    assert.equal(today.length,8); assert.equal(sheet.items.length,6);
    rows.push({name,day:h('dayKey')(),st,open,checks:v?.checks?.length||0,independent:v?.checks?.filter(x=>x.independent).length||0,
      reached:v?.reached?.day||null,confirmed,held:v?.held?.day||null,closed:closed||null,
      log:get('attempts').length,last:a.last,age:a.age,old:a.old,schoolBase:a.schoolBase,years:h('yearLevelEv')(k).length,evidence:digest(get('ev',{})),answers:digest(get('attempts')),journey:digest(g),
      review:get('due').map(d=>[d.box,d.at]),ready:due.length,repeats:digest(due),pool:digest(get('due')),focus:digest(h('focusTopics')()),
      today:digest(today),sheet:digest(sheet.items),adapted:digest(h('adaptRound')(k,h('WORLDS')[k].build()))});
  }
  point('school','C',false);
  answers([1,1,1,1,1,1]);point('reached','M',false);
  offset=1;answers([1,1,1,1,1]);point('pending','M',false);
  answers([0]);point('confirmed','M',true);
  const review=(at,box)=>{offset=at;const [q]=h('dueToday')();assert.ok(q);assert.equal(get('due')[0].box,box);reply(q,true);h('advanceDue')(q);};
  offset=2;point('firstDue','M',true);review(2,0);point('threeDays','M',true);
  review(5,1);point('sevenDays','M',true);review(12,2);point('done','M',true);assert.equal(get('due').length,0);
  answers([1,1,1,0],3);point('extended','E',true);
  answers([0,0,0]);point('lower','C',true);
  answers([2,2,2]);point('assisted','C',true);
  offset=33;point('pause21','C',true);offset=34;point('pause22','C',true);
  answers(Array(20).fill(0));point('support','RS',true);
  assert.deepEqual([...h('eventErrors')],[]);
  return rows;
}
const results=JSON.parse(JSON.stringify({live:run('live'),test:run('test')}));
pinned();
writeFileSync(join(folder,label+'.json'),JSON.stringify({sha,seed,results},null,2)+'\n');
for(const [mode,rows] of Object.entries(results))console.log(mode,rows.length,digest(rows),rows.map(r=>r.st).join(','));
if(label!=='before'){
  const prior=JSON.parse(readFileSync(join(folder,'before.json')));
  assert.equal(prior.sha,base);assert.equal(prior.seed,seed);
  const changes=[];
  for(const [mode,rows] of Object.entries(results))rows.forEach((r,i)=>{
    const b=prior.results[mode][i];
    for(const key of Object.keys({...b,...r}))if(digest(r[key])!==digest(b[key]))changes.push([mode,r.name,key]);
  });
  assert.deepEqual(changes,[]);assert.deepEqual(results,prior.results);console.log('IDENTISCH',base,sha);
}
