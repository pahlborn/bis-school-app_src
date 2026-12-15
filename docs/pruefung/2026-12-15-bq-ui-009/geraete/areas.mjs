/* #451 · Argus. In-memory checks against unmodified application modules.
   Run in a checkout with node --test --test-concurrency=1 /absolute/path/areas.mjs.
   This probes the area engine, including a deliberately shared synthetic ID.
   An explicit learning grant is supplied to the engine. It does not assert that
   the app opens child, teacher and parent sessions at the same time. */
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const mod=n=>import(pathToFileURL(resolve('src/module/'+n+'.mjs')));
const {lokalerSpeicher}=await mod('speicher');
const {startcodeAusstellen,ersteAnmeldung,kontoPersonen,anmelden}=await mod('konto');
const {kindAnlegen,abgleichMitVerbindungen,verbindungen,kindPasswortNeu}=await mod('einladung');
const {geraetAbgleichen}=await mod('geraeteabgleich');
const {geraetEntfernen,meineGeraete}=await mod('geraete');
const {anmGeraetEntfernt}=await mod('anmeldung');
const {zulassungAus}=await mod('zulassung');
const {newEvent}=await mod('ereignisse');
const sha=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const day='2026-12-15', R=1000;
const pw=()=>randomBytes(20).toString('hex')+'!qD2';
function memory(id){
 const v=new Map([['bq2_evDevice',JSON.stringify(id)]]);
 return {getItem:k=>v.get(k)??null,setItem:(k,x)=>v.set(k,String(x)),read:(k,d)=>JSON.parse(v.get(k)??JSON.stringify(d)),save:(k,x)=>v.set(k,JSON.stringify(x))};
}
async function world(){
 let clock=Date.parse(day+'T08:00:00Z');
 const tick=()=>clock+=60000;
 const W=lokalerSpeicher({now:()=>clock});
 const device=id=>({id,ablage:memory(id),zugang:W.geraet(id)});
 const admin=device('d_A'),parent=device('d_P'),child=device('d_K'),teacher=device('d_T'),shared=device('d_Shared'),peer=device('d_Peer');
 const pass={A:pw(),P:pw(),K:pw(),T:pw()};
 const open=(d,qr,passwort)=>ersteAnmeldung({zugang:d.zugang,code:qr.code,passwort,fingerabdruck:qr.fingerabdruck,now:tick(),runden:R});
 const issue=(art,anmeldename,aussteller=null)=>startcodeAusstellen({zugang:admin.zugang,aussteller,anmeldename,art,now:tick()});
 const a=await open(admin,await issue('admin','synthetic-admin'),pass.A);
 const p=await open(parent,await issue('parent','synthetic-parent',a),pass.P);
 const t=await open(teacher,await issue('teacher','synthetic-teacher',a),pass.T);
 const sync=(d,...konten)=>abgleichMitVerbindungen({...d,konten,now:tick(),heute:day});
 await sync(parent,p);
 const create=await kindAnlegen({...parent,konto:p,anmeldename:'synthetic-kid',anzeigename:'Synthetic',now:tick()});
 const k=await open(child,create,pass.K);
 await sync(child,k);await sync(parent,p);await sync(child,k);await sync(parent,p);
 const pid=p.kennung,tid=t.kennung,kid=k.kennung,key='bq2_'+kid+'__events';
 const childLog=d=>d.ablage.read(key,[]);
 const add=(d,account,type,payload)=>{
  const e=newEvent({type,payload,author:account.kennung,device:d.id,at:new Date(tick()).toISOString()});
  d.ablage.save(key,[...childLog(d),e]);return e.id;
 };
 const answer=(d,account,qid)=>add(d,account,'answer',{day,skill:'numbers',level:2,qid,attempt:1,ok:true,help:false,example:false});
 const read=(d,e)=>childLog(d).some(x=>x.id===e);
 const grant='gS';
 add(parent,p,'grant_set',{grant,grantee:tid,scope:['learning'],from:day,until:day});
 const family=verbindungen({...parent,konto:p,now:tick()});
 const record=family.kinder.find(x=>x.id===kid),anchor=record.anker;
 const area='kind:lern:'+kid;
 const v={...family.verzeichnis,[tid]:{role:'teacher',pub:t.pub}};
 const exchange=(d,...accounts)=>geraetAbgleichen({...d,personen:kontoPersonen(...accounts),kinder:[{...record,freigaben:[grant]}],familien:accounts.some(x=>x.art==='parent')?family.familien:[],verzeichnis:v,now:tick(),heute:day,geraetName:'Same label'});
 const active=async (d,acc,id)=>{
  const state=d.ablage.read('bq_abgleich',{})[area];
  const z=await zulassungAus(state.log,{area,anker:anchor,now:tick()});
  const periods=z.members[acc.kennung]?.geraete?.[id];
  return periods?.at(-1)?.bis===null;
 };
 const list=(d,who)=>meineGeraete({...d,person:who.kennung,now:tick()});
 const remove=(d,konto,who,target,extra={})=>geraetEntfernen({...d,konto,person:who.kennung,geraet:target.id,now:tick(),runden:R,...extra});
 const login=(d,anmeldename,passwort)=>anmelden({zugang:d.zugang,anmeldename,passwort,runden:R});
 const mark=d=>anmGeraetEntfernt(d);
 const sent=answer(child,k,'first');
 await exchange(parent,p);await exchange(child,k);await exchange(teacher,t);
 // Read the active grant on the shared installation before the parent joins.
 await exchange(shared,t);await exchange(shared,k,t);await exchange(shared,p,k,t);await exchange(peer,k);await exchange(parent,p);
 await exchange(shared,p,k,t);await exchange(teacher,t);
 for(const d of [parent,shared,peer,teacher])assert.ok(read(d,sent),'positive control, learning area readable');
 for(const who of [p,k,t])assert.equal(await active(parent,who,shared.id),true,who.art+' present on shared ID');
 assert.equal(await active(parent,t,teacher.id),true);
 assert.equal(await active(parent,k,peer.id),true);
 return {p,t,k,pass,child,teacher,parent,peer,shared,key,sent,kid,tid,pid,list,active,remove,login,exchange,mark,tick,open,read,add,answer,childLog,area};
}
function scope(r,id){
 return Object.entries(r.bereiche).filter(([a,b])=>b.entfernt?.includes(id)).map(([a])=>a.slice(0,a.lastIndexOf(':'))).sort();
}
test('#451 · child removal on a shared device affects every active user of this ID in the area',async tt=>{
 const {p,t,k,child,teacher,parent,peer,shared,sent,kid,list,active,remove,exchange,mark,tick,open,read,answer}=await world();
 for(const [d,who,target] of [[teacher,t,k],[parent,p,t],[child,k,k],[teacher,t,p]])await assert.rejects(remove(d,who,target,shared),{code:'nicht-erlaubt'});
 await assert.rejects(remove(parent,p,p,parent),{code:'nicht-erlaubt'});
 const before=list(parent,k).find(g=>g.geraet===shared.id);
 const op=await remove(parent,p,k,shared);
 assert.equal(op.passwortNeu,true);
 assert.equal(list(parent,k).find(g=>g.geraet===shared.id).wartet,true);
 assert.equal(mark(shared),false);
 const r=await exchange(parent,p), areas=scope(r,shared.id);
 assert.deepEqual(areas,['kind:lern','kind:privat','schule']);
 assert.equal(mark(shared),false);
 assert.equal(read(shared,sent),true);
 for(const who of [p,k,t])assert.equal(await active(parent,who,shared.id),false);
 for(const [who,d] of [[p,parent],[t,teacher],[k,child],[k,peer]])assert.equal(await active(parent,who,d.id),true);
 assert.equal(before.zuletzt,list(parent,k).find(g=>g.geraet===shared.id).zuletzt);
 const later=answer(peer,k,'later');
 await exchange(peer,k);await exchange(parent,p);await exchange(teacher,t);
 assert.ok(read(parent,later)&&read(teacher,later));
 await exchange(shared,k);
 assert.ok(mark(shared));assert.ok(read(shared,sent));assert.ok(read(shared,later),'child still has current key before reset');
 const ignored=answer(shared,k,'local-only');
 await exchange(shared,k);await exchange(parent,p);
 assert.ok(read(shared,ignored));assert.ok(!read(parent,ignored));
 const reset=await kindPasswortNeu({...parent,konto:p,kind:kid,now:tick()});
 const renewed=await open(child,reset,pw());
 // Use the ordinary onboarding flow to finish the invitation and update the key.
 const sync=(d,acct)=>abgleichMitVerbindungen({...d,konten:[acct],now:tick(),heute:day});
 await sync(child,renewed);await sync(parent,p);await sync(child,renewed);
 const post=answer(child,renewed,'new-key');
 await sync(child,renewed);await sync(parent,p);await sync(shared,k);
 assert.ok(read(parent,post));assert.ok(!read(shared,post));
 assert.ok(read(shared,sent));assert.ok(read(shared,later));
 tt.diagnostic(JSON.stringify({sha,areas,sharedAdmissionsEnded:['parent','child','teacher'],otherActive:4,guardRefusals:5,retainedBeforeAndAfterSync:true,canReadUntilRenewal:true,sharedChildWriteAccepted:false,newChildAnswersAfterRenewalVisibleToOldChildKey:false}));
});
for(const role of ['teacher','parent'])test('#451 · shared ID selected for '+role+' removal',async tt=>{
 const {p,t,k,pass,child,teacher,parent,peer,shared,sent,list,active,remove,exchange,read,answer,login}=await world();
 const adult=role==='teacher'?t:p, d=role==='teacher'?teacher:parent,old=role==='teacher'?pass.T:pass.P,n=pw();
 const op=await remove(d,adult,adult,shared,{passwort:old,neuesPasswort:n});
 assert.equal(typeof op.wiederherstellungscode,'string');
 assert.equal(op.passwortNeu,false);
 assert.equal(list(d,adult).find(g=>g.geraet===shared.id).wartet,true);
 const r=await exchange(d,op.konto);
 const areas=scope(r,shared.id);
 assert.ok(areas.includes('person'));
 assert.equal(areas.includes('kind:lern'),role==='parent');
 for(const who of [p,k,t])assert.equal(await active(d,who,shared.id),role==='teacher');
 assert.ok(read(shared,sent));
 await assert.rejects(login(shared,adult.anmeldename,old),{code:'anmeldung'});
 const current=await login(peer,adult.anmeldename,n);
 assert.equal(current.kennung,adult.kennung);
 const more=answer(child,k,'another');
 await exchange(child,k);
 await exchange(shared,k);
 assert.ok(read(shared,sent));
 assert.ok(read(shared,more),'separate child credentials still permit reading');
 tt.diagnostic(JSON.stringify({sha,role,areas,sharedLearningAdmissionsRemain:role==='teacher',oldPasswordLogin:false,newPasswordLogin:true,independentChildRead:true}));
});
