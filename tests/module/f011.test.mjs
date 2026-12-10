import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createParentLoading,createParentLoadOperation,parentLoadAwait,PARENT_LOAD_TIMEOUT_MS} from '../../src/module/parent-loading.mjs';
import {githubSpeicher} from '../../src/module/github.mjs';
import {anmKindDatenGeladen} from '../../src/module/anmeldung.mjs';
const flush=()=>new Promise(resolve=>setImmediate(resolve));

test('F011 the named total deadline aborts an uncooperative sync and retry owns fresh work; stale callbacks cannot open',async()=>{
 let tick;const clock={setTimeout(fn,ms){assert.equal(ms,PARENT_LOAD_TIMEOUT_MS);tick=fn;return fn;},clearTimeout(){}};const attempts=[],states=[];
 const loading=createParentLoading({clock,sync:({signal})=>new Promise(resolve=>attempts.push({signal,resolve})),children:()=>[],ready:async()=>true,isCurrent:()=>true,progress(){},open(){},status:s=>states.push(s)});
 const old=loading.start();tick();await old;assert.equal(loading.state.code,'BQ-3001');assert.equal(attempts[0].signal.aborted,true);
 const next=loading.start();assert.equal(attempts.length,2);attempts[0].resolve();await flush();assert.equal(loading.state.state,'loading');attempts[1].resolve();await next;assert.equal(loading.state.state,'ready');loading.cancel();
});

test('F011 signal wait settles never-ending work and ignores late success; pre-aborted work never starts',async()=>{
 const controller=new AbortController();let resolve,started=0;const work=parentLoadAwait(()=>{started++;return new Promise(r=>resolve=r);},controller.signal);await flush();controller.abort();await assert.rejects(work,e=>e.name==='AbortError');resolve('late');await flush();assert.equal(started,1);await assert.rejects(parentLoadAwait(()=>{started++;},controller.signal));assert.equal(started,1);await assert.rejects(parentLoadAwait(Promise.reject(new Error('already rejected actual work')),controller.signal));await flush();
 let deadline;const scope=createParentLoadOperation({clock:{setTimeout(fn,ms){assert.equal(ms,15000);deadline=fn;return 1;},clearTimeout(){}}});const hung=scope.wait(new Promise(()=>{}));deadline();await assert.rejects(hung);scope.close();
});

for(const phase of ['headers','body'])test('F011 GitHub '+phase+' cancellation settles and a fresh scoped access keeps shared ETag caches',async()=>{
 const controller=new AbortController();let release,entered=false,first=true,conditional=false;
 const storage=githubSpeicher({repo:'example/synthetic-fixture',token:'synthetic-fixture-access',fetch:async(url,options)=>{
  if(first){first=false;entered=true;const response={status:200,headers:new Headers({etag:'synthetic-etag'}),json:async()=>[]};if(phase==='headers')return new Promise(r=>release=()=>r(response));response.json=()=>new Promise(r=>release=()=>r([]));return response;}
  conditional=options.headers['If-None-Match']==='synthetic-etag';return{status:conditional?304:200,headers:new Headers({etag:'synthetic-etag'}),json:async()=>[]};
 }}),base=storage.geraet('synthetic-device');const hung=base.mitSignal(controller.signal).list('synthetic-area');await flush();assert.equal(entered,true);controller.abort();await assert.rejects(hung,e=>e.code==='offline');release();await flush();
 await base.mitSignal(new AbortController().signal).list('synthetic-area');await base.mitSignal(new AbortController().signal).list('synthetic-area');assert.equal(conditional,true,'fresh operation retains successful shared conditional-read cache');assert.equal(storage.anfragen().gesamt,3,'scoped requests remain counted by the original storage instance');
});

test('F011 late cancelled key-cache results cannot replace a retry cache; other areas and independent credentials have separate caches',async()=>{
 let release,call=0,conditional;const old=new AbortController();const make=token=>githubSpeicher({repo:'example/synthetic-fixture',token,fetch:async(url,options)=>{call++;conditional=options.headers['If-None-Match'];if(call===1)return{status:200,headers:new Headers({etag:'synthetic-old'}),json:()=>new Promise(resolve=>release=()=>resolve([]))};return{status:conditional==='synthetic-new'?304:200,headers:new Headers({etag:'synthetic-new'}),json:async()=>[]};}}).geraet('synthetic-device');
 const first=make('synthetic-fixture-access'),pending=first.mitSignal(old.signal).keys('synthetic-area');await flush();old.abort();await assert.rejects(pending);await first.mitSignal(new AbortController().signal).keys('synthetic-area');release();await flush();await first.mitSignal(new AbortController().signal).keys('synthetic-area');assert.equal(conditional,'synthetic-new','late body never overwrites the newer successful cache');
 await first.mitSignal(new AbortController().signal).keys('synthetic-other-area');assert.equal(conditional,undefined,'key cache remains area-scoped');const independent=make('synthetic-fixture-other-access');await independent.mitSignal(new AbortController().signal).keys('synthetic-area');assert.equal(conditional,undefined,'a new storage/credential instance cannot inherit the earlier cache');
});

test('F011 parent-only empty readiness requires the actual producer empty fact; normal privacy/admission readers stay strict',()=>{
 const kind='synthetic',types=['kind:lern','kind:privat','schule','eltern:allg'];let raw='{}';const areas=Object.fromEntries(types.map(type=>[type+':'+kind,{ok:true,leer:true,ohneSchluessel:0,vollstaendig:false}]));const read=(report=areas,allowEmpty=true)=>anmKindDatenGeladen({ablage:{getItem:()=>raw},kind,bericht:{bereiche:report},allowEmpty});
 assert.equal(read(),true);assert.equal(read(areas,false),false,'default cache/privacy path is unchanged');assert.ok(Object.values(areas).every(b=>b.vollstaendig===false),'empty readiness never upgrades producer completion');
 for(const result of [{ok:false,fehler:'offline'},{ok:false,fehler:'zugang'},{ok:true,leer:false,ohneSchluessel:1},{ok:true,neu:0,inDieApp:0,vollstaendig:true}]){const changed={...areas,[types[0]+':'+kind]:result};if(result.fehler)assert.throws(()=>read(changed),e=>e.code==='BQ-3001');else assert.equal(read(changed),false);}
 assert.equal(read({[types[0]+':'+kind]:areas[types[0]+':'+kind]}),false,'partial/wrong-area success is insufficient');
 raw='{broken';assert.throws(()=>read(),e=>e.code==='BQ-3001');raw=JSON.stringify({[types[0]+':'+kind]:{bereich:types[0]+':'+kind,log:null}});assert.throws(()=>read(),e=>e.code==='BQ-3001');
});

test('F011 exact inverse restores every original source byte and rejects deadline, write-authority and body-timeout counterfaults',async()=>{
 const{readFile}=await import('node:fs/promises'),{execFileSync}=await import('node:child_process'),{invertF011File}=await import('../f011-inversen.mjs');const root=new URL('../../',import.meta.url);
 for(const path of['index.html','src/module/anmeldung.mjs','src/module/geraeteabgleich.mjs','src/module/github.mjs','src/module/parent-loading.mjs'])assert.equal(invertF011File(path,await readFile(new URL(path,root),'utf8')),execFileSync('git',['show','dcb6b40:'+path],{cwd:root,encoding:'utf8'}),path+' exact prior source');
 for(const[path,before,after]of[['src/module/parent-loading.mjs','PARENT_LOAD_TIMEOUT_MS = 15000','PARENT_LOAD_TIMEOUT_MS = 150000'],['index.html','operation.closed||operation.signal.aborted','false&&operation.signal.aborted'],['src/module/github.mjs','request.wait(()=>r.json())','Promise.resolve(r.json())']]){const source=await readFile(new URL(path,root),'utf8');assert.equal(source.split(before).length,2);assert.throws(()=>invertF011File(path,source.replace(before,after)),assert.AssertionError);}
});
