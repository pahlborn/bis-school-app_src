// N02 · T04/T05 · ältere V1-Ereignisse, gespeicherte Werte, Sicherungen und Kindwechsel.
import {assert,mod,oldMod,base,now,baseline,a,b,r,vm,valid,key,event,derive,emit} from './basis.mjs';
const {restoreStateValid,backupRestoreStates}=await mod('sicherung'),old=await oldMod('sicherung');
const {evProtokoll}=await mod('lesen'),{stateFrom,makeSnapshot}=await mod('schnappschuss');
const day='2026-12-18',id='2026-12-18-mxsxrpc0',slot=id+':0';
const item=q=>({q,res:null}),sheet=(q,no)=>({id,no,day,writing:'en',items:[item(q)]});
const wrong=(q,no,ref=key(q))=>({...sheet(q,no),items:[{q,res:'no',rec:{due:ref,key:slot,ev:[day,2,0,false]}}]});
const response=(q,v)=>({skill:q.world,day,attempt:1,level:2,qid:key(q),ok:false,response:v});
const review=q=>({id:key(q),box:0,at:'2026-12-19',q});
const row={skill:'numbers',day,attempt:1,level:2,ok:false,sheet:slot};
const legacy=(sheets,attempts=[response(a,'89'),row])=>({sheets,attempts,due:[review(a),review(b)],sheetNo:2});
const store=state=>Object.fromEntries(Object.entries(state).map(([k,v])=>['bq2_'+k,JSON.stringify(v)]));
let failed=0;
function observe(id,data,expected){if(!expected)failed++;emit(id,{...data,ok:expected});}
for(const [kind,state,expected] of [
 ['matching',legacy([wrong(a,1)]),'-'],['other',legacy([wrong(b,1)]),'89'],
 ['unknown',legacy([]),'-'],['mismatch',legacy([wrong(a,1,key(b))]),'-'],
 ['duplicate',legacy([wrong(a,1),wrong(b,2)]),'-'],
 ['duplicateOpposite',legacy([wrong(b,2),wrong(a,1)]),'-'],
 ['ambiguousOpen',legacy([sheet(a,1),wrong(b,2)]),'-'],
 ['newer',legacy([wrong(a,1),wrong(b,2)],[response(a,'89'),row,response(a,'87')]),'87'],
 ['orphanNewer',legacy([],[response(a,'89'),row,response(a,'87')]),'87'],
 ['otherTopic',legacy([],[response(a,'89'),{...row,skill:'round'}]),'89']]){
 const stored=store(state),backup=Object.fromEntries(Object.entries(stored).map(([k,v])=>[k.substring(4),v]));
 const {learning}=backupRestoreStates(backup);
 assert(restoreStateValid('learning',learning)&&old.restoreStateValid('learning',learning));
 assert.deepEqual(learning,state);
 const e=event('restore_state',{field:'learning',state:learning});
 valid([e]);
 for(const [path,t] of [['live',vm('live',474,0,stored)],['base',vm('test',474,0,stored)],['restore',vm('test',474,5,{bq2_events:JSON.stringify([e])})]]){
  const before=JSON.stringify([t.get('attempts'),t.get('sheets'),t.get('due')]);
  const en=t.first('en'),de=t.first('de');
  assert.equal(JSON.stringify([t.get('attempts'),t.get('sheets'),t.get('due')]),before);
  observe('provenance',{kind,path,expected,en,de},en===expected&&de===expected);
 }
}
// Same ID on two separate children is not a collision within a single child's records.
const people={version:2,users:[{id:'p_a',user:'synthetic-a',kind:'child'},{id:'p_b',user:'synthetic-b',kind:'child'},
 {id:'p_p',user:'synthetic-p',kind:'adult'}],guardians:[{child:'p_a',adult:'p_p'},{child:'p_b',adult:'p_p'}]};
const other={anpassen:h=>h.replace('/*BQ_KONTEN*/null',JSON.stringify(people))};
const put=(kid,vs)=>Object.fromEntries(Object.entries(vs).map(([k,v])=>['bq2_p_'+kid+'__'+k,JSON.stringify(v)]));
for(const bauart of ['live','test']){
 const t=vm(bauart,474,0,{...put('a',legacy([wrong(a,1),wrong(b,2)])),
  ...put('b',legacy([wrong(b,1)],[response(a,'87'),row]))},false,other);
 const seen=[];
 for(const kid of ['a','b','a']){
  t.g('parentAccess=true;adultUser=accByRef({id:"p_p"});state.routeKidId="p_'+kid+'";syncViewUser();');
  assert.equal(t.g('childNs()'),'p_'+kid);
  assert.equal(t.g('parentTaskAccess')('p_'+kid),true);
  seen.push(t.first('en'));assert.equal(t.first('de'),seen.at(-1));
 }
 observe('switch',{bauart,seen},seen.join(',')==='-,87,-');
 // Forced session switch while a stale round remains in memory. Not a real UI sequence.
 const u=vm(bauart,474,0,{bq2_session:JSON.stringify({id:'p_a',user:'synthetic-a'}),...put('a',{sheets:[sheet(a,1)]}),...put('b',{sheets:[sheet(r,1)]})},false,other);
 assert.equal(u.g('childNs()'),'p_a');u.g('startSheetRound')(id);assert.equal(u.g('state').round[0].world,'numbers');
 u.app.setzen('bq2_session',{id:'p_b',user:'synthetic-b'});assert.equal(u.g('childNs()'),'p_b');
 u.g('sheetDecide')(false);
 const changed=u.get('attempts').length;
 emit('forcedSessionSwitch',{bauart,changed,world:u.get('attempts').at(-1)?.skill,actualUI:false});
}
console.log('end',new Date().toISOString(),'observed deviations',failed);
if(!baseline&&failed)process.exitCode=1;
