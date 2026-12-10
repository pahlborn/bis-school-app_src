import {test} from 'node:test';
import assert from 'node:assert/strict';
import {observeSyncRejections,beginSyncRejectionObservation,finishSyncRejectionObservation,forgetSyncRejectionAreas,currentSyncRejections,syncRejectionResolved,syncRejectionDetails,unreadSyncRejections,acknowledgeSyncRejections} from '../../src/module/ansichtszustand.mjs';
import {ANNAHME_GRUENDE} from '../../src/module/annahme.mjs';
const storage=()=>{const m=new Map();return{getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v)}};
const area='person:synthetic',other='person:other',allowed=new Set([area]);
const rejected={bereich:area,grund:'format',id:'synthetic-record'};
const report=(records,results={[area]:{ok:true,vollstaendig:true,verworfen:records}})=>({bereiche:results,verworfen:records});

test('E1 latest actual observation is distinct from retained legacy history; no date heuristic',()=>{
 const s=storage(),history=Array.from({length:12},(_,i)=>({...rejected,grund:i%2?'unknown':'unterschrift',am:i%2?'2026-11-23T10:00:00Z':'2026-11-25T10:00:00Z'}));s.setItem('bq_abgleichVerworfen',JSON.stringify(history));const original=s.getItem('bq_abgleichVerworfen');
 assert.deepEqual(currentSyncRejections(s,allowed),[]);observeSyncRejections(s,report([rejected]),1);assert.equal(currentSyncRejections(s,allowed).length,1);assert.deepEqual(JSON.parse(s.getItem('bq_abgleichVerworfen')).slice(0,12),history);
 const current=currentSyncRejections(s,allowed)[0];assert.equal(current.am,'1970-01-01T00:00:00.001Z','actual supplied observation time, no Nov/age cutoff');assert.equal(syncRejectionResolved(s,current),false);
 observeSyncRejections(s,report([]),2);assert.equal(syncRejectionResolved(s,current),true);assert.deepEqual(currentSyncRejections(s,allowed),[]);assert.equal(JSON.parse(s.getItem('bq_abgleichVerworfen')).length,13);assert.notEqual(s.getItem('bq_abgleichVerworfen'),original);assert.equal(syncRejectionResolved(s,history[0]),false,'legacy ordering stays unknown');
});

test('E1 unrelated, failed, offline, skipped or incomplete reports never resolve the prior area',()=>{
 const failures=[{[other]:{ok:true,vollstaendig:true,verworfen:[]}},{[area]:{ok:false,fehler:'offline',vollstaendig:false,verworfen:[]}},{[area]:{ok:false,fehler:'limit',ausgelassen:true,verworfen:[]}},{[area]:{ok:true,verworfen:[]}},{[area]:{ok:true,vollstaendig:false,verworfen:[]}}];
 for(const outcome of failures){const s=storage();observeSyncRejections(s,report([rejected]),1);const record=currentSyncRejections(s,allowed)[0];observeSyncRejections(s,report([],outcome),2);assert.equal(syncRejectionResolved(s,record),false);assert.equal(currentSyncRejections(s,allowed).length,0,'latest global report does not imply per-area resolution');observeSyncRejections(s,report([]),3);assert.equal(syncRejectionResolved(s,record),true);}
 const s=storage();observeSyncRejections(s,report([rejected]),1);assert.equal(observeSyncRejections(s,null,2),null);assert.equal(currentSyncRejections(s,allowed).length,1,'no observed report is not a fabricated success');
});

test('E1 concrete producer reasons remain readable; a missing reason is a truthful diagnostic',()=>{
 const s=storage(),reasons=[...ANNAHME_GRUENDE,'stand-alt','eintrag-passt-nicht','entschluesseln','nach-entfernung'];for(const grund of reasons){observeSyncRejections(s,report([{...rejected,grund}]),1);const row=currentSyncRejections(s,allowed)[0];assert.equal(row.grund,grund);assert.equal(syncRejectionDetails(s,allowed,[row])[0].reason,grund);}
 observeSyncRejections(s,report([{bereich:area}]),2);assert.equal(currentSyncRejections(s,allowed)[0].grund,'grund-fehlt');assert.match(syncRejectionDetails(s,allowed,currentSyncRejections(s,allowed))[0].explanation[1],/ohne Grund/);
});

test('E1 Done preserves history and applies to exactly one observation, including the same event/time again',()=>{
 const s=storage();observeSyncRejections(s,report([rejected]),1);const first=currentSyncRejections(s,allowed),saved=s.getItem('bq_abgleichVerworfen');assert.equal(acknowledgeSyncRejections(s,'parent',first),true);assert.equal(unreadSyncRejections(s,'parent',first).length,0);assert.equal(unreadSyncRejections(s,'other',first).length,1);assert.equal(s.getItem('bq_abgleichVerworfen'),saved);
 observeSyncRejections(s,report([rejected]),1);assert.equal(unreadSyncRejections(s,'parent',currentSyncRejections(s,allowed)).length,1,'new observed attempt has its own identity');assert.deepEqual(currentSyncRejections(s,new Set()),[]);
});

test('E1 exact inverse rejects role/count/completion counterfaults; admission and validation sources stay byte-identical',async()=>{
 const {readFile}=await import('node:fs/promises');const {execFileSync}=await import('node:child_process');const {invertE1File}=await import('../lieferung6-e1-inversen.mjs');const root=new URL('../../',import.meta.url).pathname;
 const index=await readFile(root+'index.html','utf8'),bridge=await readFile(root+'src/module/geraeteabgleich.mjs','utf8');for(const file of['index.html','src/module/ansichtszustand.mjs','src/module/geraeteabgleich.mjs','src/module/einladung.mjs','src/module/kinddaten.mjs'])assert.equal(invertE1File(file,await readFile(root+file,'utf8')),execFileSync('git',['show','d3c0703:'+file],{cwd:root,encoding:'utf8'}),file+' every prior byte after exact inverse');
 for(const source of[index.replace("kontoIch()?.art==='admin'",'true'),index.replace('return scopedSyncRejections().length','return 0')])assert.throws(()=>invertE1File('index.html',source),assert.AssertionError);
 assert.throws(()=>invertE1File('src/module/geraeteabgleich.mjs',bridge.replace('gelesen&&!wartend','true')),assert.AssertionError);
 for(const file of['annahme','zulassung','abgleich','krypto'])assert.equal(await readFile(root+'src/module/'+file+'.mjs','utf8'),execFileSync('git',['show','d3c0703:src/module/'+file+'.mjs'],{cwd:root,encoding:'utf8'}),file+' unchanged');
});


test('E1 authorized area removal prunes only matching current rows/status, preserving unrelated observations and history',()=>{
 const s=storage(),keep={bereich:other,grund:'format',id:'synthetic-remaining'},records=[rejected,keep];observeSyncRejections(s,report(records,{[area]:{ok:true,verworfen:[rejected]},[other]:{ok:true,verworfen:[keep]}}),1);
 const before=JSON.parse(s.getItem('bq_abgleichBeobachtung')),history=s.getItem('bq_abgleichVerworfen');assert.equal(forgetSyncRejectionAreas(s,[area]),true);const after=JSON.parse(s.getItem('bq_abgleichBeobachtung'));
 assert.deepEqual(after.aktuell,[before.aktuell[1]]);assert.deepEqual(after.bereiche,{[other]:before.bereiche[other]});assert.equal(after.folge,before.folge);assert.equal(currentSyncRejections(s,new Set([other])).length,1);assert.equal(s.getItem('bq_abgleichVerworfen'),history,'history retention belongs to the existing deletion caller');assert.equal(forgetSyncRejectionAreas(s,[area]),false,'idempotent');
});

test('E1 a later explicit deleted-area report cannot recreate pruned metadata; unrelated current warning remains',()=>{
 const s=storage(),keep={bereich:other,grund:'format',id:'synthetic-remaining'};observeSyncRejections(s,report([rejected,keep],{[area]:{ok:true,verworfen:[rejected]},[other]:{ok:true,verworfen:[keep]}}),1);forgetSyncRejectionAreas(s,[area]);
 for(const now of[2,3]){observeSyncRejections(s,report([keep],{[area]:{ok:false,fehler:'geloescht',verworfen:[]},[other]:{ok:true,verworfen:[keep]}}),now);const state=JSON.parse(s.getItem('bq_abgleichBeobachtung'));assert.equal(Object.hasOwn(state.bereiche,area),false,'terminal deletion signal must not recreate area metadata');assert.equal(currentSyncRejections(s,new Set([other])).length,1);assert.deepEqual(Object.keys(state.bereiche),[other]);}
});

test('E1 outer observation retains an actual rejection across internal clean reads; only the next separate complete operation resolves it',()=>{
 const s=storage(),batch=beginSyncRejectionObservation(s);assert.throws(()=>beginSyncRejectionObservation(s),/already running/);
 observeSyncRejections(s,report([rejected]),1);observeSyncRejections(s,report([rejected]),1);observeSyncRejections(s,report([]),1);assert.equal(s.getItem('bq_abgleichBeobachtung'),null,'no intermediate observation is published');
 const completed=finishSyncRejectionObservation(s,batch,1);assert.deepEqual(completed.verworfen,[rejected],'same actual identity repeated internally counts once');const current=currentSyncRejections(s,allowed);assert.equal(current.length,1);assert.equal(JSON.parse(s.getItem('bq_abgleichBeobachtung')).folge,1);assert.equal(syncRejectionResolved(s,current[0]),false);const history=s.getItem('bq_abgleichVerworfen');
 const next=beginSyncRejectionObservation(s);observeSyncRejections(s,report([]),2);finishSyncRejectionObservation(s,next,2);assert.equal(currentSyncRejections(s,allowed).length,0);assert.equal(syncRejectionResolved(s,current[0]),true);assert.equal(s.getItem('bq_abgleichVerworfen'),history);
 const direct=storage();observeSyncRejections(direct,report([rejected]),1);assert.equal(currentSyncRejections(direct,allowed).length,1,'outside a batch the direct producer boundary is unchanged');
});

test('E1 outer observation keeps distinct identities and occurrence counts, storage isolation and exact per-area completion facts',()=>{
 const s=storage(),separate=storage(),otherRecord={...rejected,bereich:other,id:'synthetic-other'};observeSyncRejections(s,report([rejected]),1);const original=currentSyncRejections(s,allowed)[0];
 for(const result of[{ok:false,fehler:'offline'},{ok:false,fehler:'zugang'},{ok:false,ausgelassen:true},{ok:true,vollstaendig:false}]){const batch=beginSyncRejectionObservation(s);observeSyncRejections(s,report([],{[area]:{...result,verworfen:[]},[other]:{ok:true,vollstaendig:true,verworfen:[]}}),2);observeSyncRejections(separate,report([rejected]),2);assert.equal(currentSyncRejections(separate,allowed).length,1);finishSyncRejectionObservation(s,batch,2);assert.equal(syncRejectionResolved(s,original),false,'wrong area or incomplete/failed own area cannot resolve');}
 const batch=beginSyncRejectionObservation(s);observeSyncRejections(s,report([rejected,rejected,otherRecord]),3);observeSyncRejections(s,report([rejected,otherRecord]),3);const completed=finishSyncRejectionObservation(s,batch,3);assert.deepEqual(completed.verworfen,[rejected,rejected,otherRecord],'real multiplicity within a producer report remains; internal repetition adds no duplicates');assert.equal(currentSyncRejections(s,new Set([area,other])).length,3);
});

test('E1 explicit removal excludes buffered and delayed rows/status; terminal reports and stale batch tokens cannot recreate removed areas',()=>{
 const s=storage(),keep={bereich:other,grund:'format',id:'synthetic-kept'},both=report([rejected,keep],{[area]:{ok:true,vollstaendig:true,verworfen:[rejected]},[other]:{ok:true,vollstaendig:true,verworfen:[keep]}});observeSyncRejections(s,both,1);const oldHistory=s.getItem('bq_abgleichVerworfen'),batch=beginSyncRejectionObservation(s);
 observeSyncRejections(s,both,2);forgetSyncRejectionAreas(s,[area]);observeSyncRejections(s,both,2);finishSyncRejectionObservation(s,batch,2);let state=JSON.parse(s.getItem('bq_abgleichBeobachtung'));assert.equal(Object.hasOwn(state.bereiche,area),false);assert.deepEqual(currentSyncRejections(s,new Set([area,other])).map(v=>v.bereich),[other]);assert.deepEqual(JSON.parse(s.getItem('bq_abgleichVerworfen')).slice(JSON.parse(oldHistory).length).map(v=>v.bereich),[other],'no delayed removed-area history is added');
 const next=beginSyncRejectionObservation(s);assert.throws(()=>finishSyncRejectionObservation(s,batch,3),/stale/);observeSyncRejections(s,report([keep],{[area]:{ok:false,fehler:'geloescht',verworfen:[]},[other]:{ok:true,vollstaendig:true,verworfen:[keep]}}),3);finishSyncRejectionObservation(s,next,3);state=JSON.parse(s.getItem('bq_abgleichBeobachtung'));assert.equal(Object.hasOwn(state.bereiche,area),false);assert.equal(currentSyncRejections(s,new Set([other])).length,1);
 const terminal=beginSyncRejectionObservation(s);observeSyncRejections(s,report([],{[other]:{ok:false,fehler:'geloescht',verworfen:[]}}),4);finishSyncRejectionObservation(s,terminal,4);assert.deepEqual(JSON.parse(s.getItem('bq_abgleichBeobachtung')).bereiche,{},'terminal signal also removes pre-existing status without a separate prune call');
});

test('E1 an aborted outer operation cannot turn an earlier complete inner read into resolution; empty batches fabricate no report',()=>{
 const s=storage();observeSyncRejections(s,report([rejected]),1);const original=currentSyncRejections(s,allowed)[0],batch=beginSyncRejectionObservation(s);observeSyncRejections(s,report([]),2);finishSyncRejectionObservation(s,batch,2,false);assert.equal(syncRejectionResolved(s,original),false);
 const before=s.getItem('bq_abgleichBeobachtung'),empty=beginSyncRejectionObservation(s);assert.equal(finishSyncRejectionObservation(s,empty,3),null);assert.equal(s.getItem('bq_abgleichBeobachtung'),before);
});
