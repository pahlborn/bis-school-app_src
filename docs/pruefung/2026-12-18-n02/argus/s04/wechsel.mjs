// N02 S04. Ueber den Verlust der ersten Bindung im Acht-Blatt-Speicher hinweg.
import {assert,mod,base,now,valid,key,a,b,emit} from '../abgabe/basis.mjs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=resolve(process.argv[2]),before='8ceb8e0747b58b23d9ce3e508ae632ff5c196e34';
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'});
const sha=s=>createHash('sha256').update(JSON.stringify(s)).digest('hex');
assert.equal(git('diff','--name-only',before,'HEAD','--','src/module','werkzeug','tests/app-sandbox.mjs','tests/fixtures/ueh-r02.json').trim(),'src/module/ableitung.mjs\nsrc/module/lesen.mjs');
function history(name,prev){
 const body=git('show',before+':src/module/'+name+'.mjs');
 const rebased=body.replace(/from (['"])\.\/([a-z0-9-]+)\.mjs\1/g,(text,quote,peer)=>'from '+quote+
  (peer==='ableitung'?prev:pathToFileURL(resolve(root,'src/module/'+peer+'.mjs')).href)+quote);
 return 'data:text/javascript;base64,'+Buffer.from(rebased).toString('base64');
}
const oldD=history('ableitung'),oldL=history('lesen',oldD);
const former={...await import(oldD),...await import(oldL)},today={...await mod('ableitung'),...await mod('lesen')};
const {newEvent}=await mod('ereignisse');
const day='2026-12-18',id='2026-12-18-mxsxrpc0';
const at=ms=>new Date(base+ms).toISOString();
const ev=(type,payload,ms,d)=>newEvent({type,payload,author:type==='sheet_discarded'?'p_eltern':'p_kind',device:'d_'+d,at:at(ms)});
const sheet=(q,identity=id,no=1)=>({id:identity,no,day,writing:'en',items:[{q,res:null}]});
const make=(q,ms,d='A',identity=id,no=1)=>ev('sheet_created',{sheet:identity,no,day,writing:'en',items:[{q,res:null}]},ms,d);
const discard=(ms,d)=>ev('sheet_discarded',{sheet:id},ms,d);
const mark=(ms,q=a,d='A')=>ev('sheet_result',{sheet:id,index:0,res:'no',day,qid:key(q)},ms,d);
const view=s=>({targets:s.sheets.filter(x=>x.id===id).map(x=>[x.items[0].q.prompt===a.prompt?'a':'b',x.items[0].res||'-'].join('')),slots:s.attempts.filter(x=>x.sheet===id+':0').length});
function compare(lib,input,initial){
 const basis=()=>initial.length?lib.altStand({sheets:initial}):null;
 const opts=initial.length?{now,base:{upTo:'1970-01-01T00:00:00.000Z',state:basis()}}:{now};
 const full=view(lib.derive(input,opts));
 const pre=view(lib.derive(input.slice(0,-1),opts));
 const reader=lib.evProtokoll({laden:()=>[],speichern:()=>{},basis,now:()=>now});reader.stand();
 for(const x of input){reader.schreiben([...reader.liste(),x]);reader.stand();}
 const step=view(reader.stand());
 const replay=view(lib.derive([...input].reverse().concat(input),opts));
 reader.schreiben([...reader.liste(),...input]);const repeat=view(reader.stand());
 let calls=0;
 const {blocked}=lib.leSheetEvents(input,now,()=>{calls++;return initial});
 return {pre,full,blocked:blocked.has(id),calls,step:sha(step)===sha(full),replay:sha(replay)===sha(full),repeat:sha(repeat)===sha(full)};
}
let count=0;
for(const kind of ['discard','eviction'])for(const origin of ['log','initial'])for(const other of ['different','identical'])for(const action of ['discard','old-result','new-result']){
 const q=other==='different'?b:a;
 const initial=origin==='initial'?[sheet(a)]:[],creation=origin==='log'?[make(a,0)]:[];
 const remove=kind==='discard'?[discard(1,'E')]:Array.from({length:8},(_,i)=>make(a,i+1,'C','n-'+i,i+2));
 const late=action==='discard'?discard(15,'F'):action==='old-result'?mark(15):mark(15,q,'B');
 const list=valid([...creation,...remove,make(q,12,'B'),late]);
 const digest=sha([initial,list]);
 const left=compare(former,list,initial),right=compare(today,list,initial);
 assert.equal(sha([initial,list]),digest);
 const safe=sha(right.pre)===sha(right.full)&&right.blocked&&right.step&&right.replay&&right.repeat;
 if(!safe)count++;
 emit('reuse',{kind,origin,other,action,digest,old:left.full,oldBlocked:left.blocked,prior:right.pre,current:right.full,blocked:right.blocked,basisCalls:right.calls,step:right.step,replay:right.replay,repeat:right.repeat,safe});
}
const one=make(a,0);
for(const [kind,input,expected] of [
 ['same-event',[one,one,mark(15)],['ano']],
 ['same-event-again',[one,one,discard(15,'E')],[]],
 ['different-id',[make(a,0,'A','other'),make(b,12,'B'),mark(15,b,'B')],['bno']],
 ['two-present',[one,make(b,12,'B'),discard(15,'E')],['a-','b-']],
 ['repeated-after-discard',[one,discard(10,'E'),one],[]]
]){
 valid(input);const control=compare(today,input,[]);
 emit('control',{kind,...control});
 assert.deepEqual(control.full.targets,expected);assert(control.step&&control.replay&&control.repeat);
}
emit('summary',{count:24,unclear:count});
console.log('end',new Date().toISOString());
