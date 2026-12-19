// N02 S02 · echte Modulpfade im lokalen flüchtigen Testspeicher. Uhr ist simuliert.
import {assert,mod,base,vm,valid,key,derive,emit} from './basis.mjs';
import {createHash} from 'node:crypto';
const {geraetAbgleichen}=await mod('geraeteabgleich'),{newPersonKeys,publicKeysOf}=await mod('krypto');
const {currentSyncRejections,syncRejectionResolved}=await mod('ansichtszustand');
const {lokalerSpeicher}=await mod('speicher'),{newEvent}=await mod('ereignisse');
const {signEvent}=await mod('annahme'),{vormerken}=await mod('abgleich');
const sha=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const iso=ms=>new Date(base+ms).toISOString();
const area='kind:lern:p_kind',pre='bq2_p_kind__',name=pre+'events';
const people={version:2,users:[{id:'p_kind',user:'synthetic-k',kind:'child'},{id:'p_eltern',user:'synthetic-p',kind:'adult'}],guardians:[{child:'p_kind',adult:'p_eltern'}]};
const who={},verzeichnis={},kinder=[];
let clock=0;
const world=lokalerSpeicher({now:()=>base+clock});
async function device(seed){
 const t=vm('test',seed),sheet=t.g('buildSheet')(['numbers']),q=sheet.items[0].q;
 const answer=seed===476?'843':'346';
 assert.equal(q.options[q.answer],seed===476?'842':'347');
 await t.uhr.vor(seed===476?100:200);
 t.answer(q,answer); t.check([answer]);
 await t.uhr.vor(50);
 t.g('startSheetRound')(sheet.id);t.g('showWorked')();t.check([]);
 return t.events();
}
function endpoint(id,d){
 const m=new Map([['bq2_evDevice',JSON.stringify(d)]]);
 const ablage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v))};
 const read=k=>JSON.parse(m.get(k)||'[]'),log=()=>read(name),accepted=()=>read('bq_abgleich')[area].log.map(x=>x.event);
 const rejected=()=>currentSyncRejections(ablage,new Set([area]));
 async function sync(ms,hold=false,observe=null){
  clock=ms;
  const remote=world.geraet(d);
  let seen=0;
  const zugang={...remote,get:async (scope,k)=>{
   const pending=remote.get(scope,k);
   if(scope===area&&observe&&!seen++){observe();}
   return await pending;
  }};
  const r=await geraetAbgleichen({ablage,zugang,personen:{[id]:who[id]},kinder,verzeichnis,now:base+ms,heute:'2026-12-18',inDieApp:!hold});
  if(observe)assert(seen>0);
  const a=r.bereiche[area];assert(a.ok);
  emit('report',{actor:d,time:iso(ms),ok:a.ok,complete:a.vollstaendig,accepted:a.inDieApp||0,held:a.zurueckgehalten||0,sent:a.gesendet,rejected:r.verworfen.map(x=>[x.typ,x.grund,x.id])});
  return r;
 }
 return {m,log,read,sync,ablage,rejected,accepted,add:l=>m.set(name,JSON.stringify(l))};
}
function observe(phase,ep,expected,peers=[],checkLanguages=false){
 const ev=ep.log(),at=iso(clock),digest=sha(ev);
 const hashes=[...peers].map(q=>sha(q.log()));
 emit('sameData',{phase,at,expected:sha(expected),actual:digest,peerHashes:hashes});
 assert.equal(digest,sha(expected));assert(hashes.every(h=>h===digest));
 const state=derive(ev,{now:base+clock});
 const {sheets,attempts,due}=state;
 const rows=attempts.filter(x=>x.sheet);
 const bits=sheets.map(s=>[s.id,s.items[0].res,rows.filter(r=>r.sheet===s.id+':0').length,s.items[0].rec?.due===key(s.items[0].q),s.items[1]?.res??null]);
 const proof={phase,at,events:ev.length,projection:sha({sheets,attempts,due}),bits,slots:rows.length,due:due.length,history:ep.read('bq_abgleichVerworfen').length,current:ep.rejected().length};
 if(checkLanguages){
  const t=vm('test',478,clock,Object.fromEntries(ep.m),false,{anpassen:h=>h.replace('/*BQ_KONTEN*/null',JSON.stringify(people))});
  t.g('parentAccess=true;adultUser=accByRef({id:"p_eltern"});state.routeKidId="p_kind";syncViewUser();');
  assert(t.g('parentTaskAccess')('p_kind'));
  proof.languages=['en','de'].map(lang=>{
   assert.equal(sha(t.events()),digest);
   assert.equal(sha({sheets:t.get('sheets'),attempts:t.get('attempts'),due:t.get('due')}),proof.projection);
   const answer=t.first(lang);
   assert.equal(sha(t.events()),digest);
   return [lang,answer];
  });
 }
 emit('state',proof);
 if(ev.length===14){
  assert.equal(bits.length,2);assert.equal(due.length,2);assert.equal(rows.length,2);
  assert(bits.every(x=>x[1]==='no'&&x[2]===1&&x[3]&&x[4]===null));
  if(checkLanguages)assert(proof.languages.every(x=>x[1]==='-'));
 }
 return proof.projection;
}
async function run(){
 const x=await device(476),y=await device(477),all=valid([...x,...y]);assert.equal(all.length,14);
 for(const [id,role] of [['p_eltern','parent'],['p_kind','child']]){
  const keys=await newPersonKeys(),pub=await publicKeysOf(keys);
  who[id]={role,keys,pub};verzeichnis[id]={role,pub};
 }
 kinder.push({id:'p_kind',pre,anker:{person:'p_eltern',...verzeichnis.p_eltern}});
 const p=endpoint('p_eltern','d_Parent'),a=endpoint('p_kind',x[0].device),b=endpoint('p_kind',y[0].device);
 await p.sync(-60000);await a.sync(-50000);await b.sync(-40000);
 clock=500;a.add(x);b.add(y);
 observe('offline-A',a,x);observe('offline-B',b,y);observe('before',p,[]);
 await a.sync(1000);await b.sync(2000);
 const wait=await p.sync(3000,true,()=>observe('during-get',p,[]));
 assert.equal(wait.inDieApp,0);assert.equal(wait.zurueckgehalten,14);
 observe('held',p,[]);assert(all.every(x=>p.accepted().some(e=>e.id===x.id)));
 const ok=await p.sync(3200);assert.equal(ok.inDieApp,14);assert.equal(ok.verworfen.length,0);
 observe('confirmed',p,all,[],true);
 await a.sync(3400);await b.sync(3600);
 const initial=observe('equal',p,all,[a,b],true);
 const areaStand=p.read('bq_abgleich'),mark=newEvent({type:'device_removed',author:'p_eltern',device:'d_Parent',at:iso(4000),payload:{device:x[0].device}});
 vormerken(areaStand[area],await signEvent(mark,area,who.p_eltern.keys),{now:base+4000});
 p.m.set('bq_abgleich',JSON.stringify(areaStand));
 await p.sync(4200);await a.sync(4400);
 assert(p.accepted().some(e=>e.id===mark.id));
 const {sheet,day,items}=x.find(e=>e.type==='sheet_created').payload;
 const late=newEvent({type:'sheet_result',author:'p_kind',device:x[0].device,at:iso(4600),payload:{sheet,day,index:1,res:'no',qid:key(items[1].q)}});
 const local=valid([...all,late]);a.add(local);
 clock=4600;emit('attempt',{id:late.id,type:late.type,sheet,slot:1,at:late.at,removedAt:mark.at});
 observe('local-only',a,local);
 assert.equal(derive(local,{now:base+clock}).sheets.find(s=>s.id===sheet).items[1].res,'no');
 await a.sync(4800);
 assert.equal(observe('before-reject',p,all,[b]),initial);
 const bad=await p.sync(5000,false,()=>assert.equal(observe('during-reject-get',p,all,[b]),initial));
 assert.equal(bad.inDieApp,0);
 assert.deepEqual(bad.verworfen.map(e=>[e.id,e.grund]),[[late.id,'geraet-nicht-angemeldet']]);
 const entry=p.rejected()[0];assert.equal(entry.id,late.id);assert(!syncRejectionResolved(p.ablage,entry));
 assert(!p.accepted().some(e=>e.id===late.id));assert.equal(p.read('bq_abgleichVerworfen')[0].id,late.id);
 assert.equal(observe('rejected',p,all,[b],true),initial);
 const retry=await p.sync(5200);
 assert.equal(retry.inDieApp,0);assert.equal(retry.verworfen.length,0);
 assert.equal(observe('checked-again',p,all,[b],true),initial);
 emit('history',{sameId:p.read('bq_abgleichVerworfen')[0].id===late.id,resolved:syncRejectionResolved(p.ablage,entry),senderKeepsLocal:a.log().some(e=>e.id===late.id)});
 console.log('end',new Date().toISOString());
}
let timeout;
try{await Promise.race([run(),new Promise((_,fail)=>timeout=setTimeout(()=>fail(Error('Sync/Abschluss fehlt nach 45s')),45000))]);}
finally{clearTimeout(timeout);}
