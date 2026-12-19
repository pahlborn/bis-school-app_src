// N02 S03. Frühere Live-Quelle mit unveränderten Live-Modulen, US11.1 und direkter Vergleich der ausgelagerten Zeilen.
import {assert,mod,base,now,mergeLog,emit,vm,event,key,a,b} from './basis.mjs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=resolve(process.argv[2]),prev='9e87bf941ae062e52b125d6fff3aebe2728bb8ae';
const git=(...args)=>execFileSync('git',['-C',root,...args],{maxBuffer:24_000_000,encoding:'utf8'});
const sha=s=>createHash('sha256').update(s).digest('hex');
const {appLesen,moduleEinsetzen,modulListe}=await import(pathToFileURL(resolve(root,'werkzeug/module.mjs')));
const {leSheetEvents}=await mod('lesen'),{abSheetConflicts}=await mod('ableitung');
assert.equal(git('diff','--name-only',prev,'HEAD','--','src/module','werkzeug','tests/module/rahmen.test.mjs').trim(),'src/module/lesen.mjs');
assert(!modulListe('live').some(x=>x.name==='lesen'));
const prior=git('show',prev+':index.html');
const old=moduleEinsetzen(Buffer.from(prior),{bauart:'live'}).toString('utf8');
const live=appLesen('utf8'),test=appLesen('utf8',{bauart:'test'});
assert.equal(sha(prior),'9b48a0e215a3d645e0dc1dcfa2f12b1b300fa41b51dda3d47a896a155d4555ce');
for(const [kind,text] of [['priorLive',old],['live',live],['test',test]]){
 const proof={kind,html:sha(text),mergeLog:text.includes('mergeLog'),definition:text.includes('function leSheetEvents('),call:text.includes('=leSheetEvents(events,Date.now()'),abSheetConflicts:text.includes('abSheetConflicts')};
 emit('build',proof);
 assert.equal(proof.mergeLog,kind!=='live');assert.equal(proof.definition,kind==='test');
 assert.equal(proof.call,kind!=='priorLive');assert.equal(proof.abSheetConflicts,kind!=='live');
}
const l=vm('live');
assert.equal(l.g('typeof leSheetEvents'),'undefined');assert.equal(l.g('sheetHistory()'),null);
const original=prior.match(/    const ordered=mergeLog\(\[events\],Date\.now\(\)\)\.events;\r?\n    if\(ordered\.some\(e=>e\.type==='restore_state'&&e\.payload\.field==='learning'\)\)\r?\n      view\.blocked=abSheetConflicts\(ordered,evKindBasis\(evPre\(\)\)\?\.sheets\)\.blocked;/)?.[0];
assert(original);
const readBefore=Function('mergeLog','abSheetConflicts','events','evKindBasis','evPre','Date','const view={blocked:new Set()};'+original+';return {ordered,blocked:view.blocked}');
const id='2026-12-18-mxsxrpc0',day='2026-12-18';
const paper=q=>({id,day,no:1,writing:'en',items:[{q,res:null}]});
const make=(q,at)=>event('sheet_created',{sheet:id,day,no:1,writing:'en',items:[{q,res:null}]},at);
const restore=(q,at)=>event('restore_state',{field:'learning',state:{sheets:[paper(q)]}},at);
const result=event('sheet_result',{sheet:id,index:0,res:'no',day,qid:key(a)},3),one=make(a,1);
for(const [kind,source,initial,expected] of [
 ['empty',[],[],false],['reverse',[result,one],[],false],['same-ms',[make(b,1),one],[],false],['repeat',[result,one,one],[],false],
 ['restore-same',[result,restore(a,2),one],[],false],['restore-other',[result,restore(b,2),one],[],true],
 ['base-same',[restore(a,2)],[paper(a)],false],['base-other',[restore(b,2)],[paper(a)],true]]){
 let oldCalls=0,calls=0;
 const digest=sha(JSON.stringify([source,initial]));
 const before=readBefore(mergeLog,abSheetConflicts,source,()=>{oldCalls++;return {sheets:initial}},()=>'',{now:()=>now});
 const after=leSheetEvents(source,now,()=>{calls++;return initial});
 assert.equal(sha(JSON.stringify([source,initial])),digest);assert.deepEqual(after,before);
 assert.equal(calls,oldCalls);assert.equal(calls,Number(source.some(e=>e.type==='restore_state')));
 assert.equal(after.blocked.has(id),expected);
 emit('reader',{kind,time:new Date(now).toISOString(),input:digest,events:after.ordered.length,blocked:after.blocked.size,calls,identical:true});
}
console.log('end',new Date().toISOString());
