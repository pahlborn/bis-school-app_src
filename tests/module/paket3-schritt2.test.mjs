import {test} from 'node:test';
import assert from 'node:assert/strict';
import {practiceHierarchy,practiceSelectionCount,practiceFallback,practiceNotice} from '../../src/module/practice-settings.mjs';
import {createParentLoading,PARENT_LOAD_TIMEOUT_MS} from '../../src/module/parent-loading.mjs';
import {newEvent,checkEvent,mergeLog} from '../../src/module/ereignisse.mjs';
import {derive} from '../../src/module/ableitung.mjs';
import {roleMayWrite} from '../../src/module/annahme.mjs';
import {bereichVonEreignis} from '../../src/module/bereiche.mjs';
const flush=()=>new Promise(r=>setImmediate(r));
const subjects=[{key:'maths',items:['numbers','detective','times','elapsed']},{key:'learner',items:['finish','studio:grow']}];
const worlds=Object.fromEntries(['numbers','detective','times','elapsed','finish'].map(id=>[id,{name:id,build(){},preview:['times','elapsed'].includes(id)}]));
test('canonical hierarchy/counts preserve actual order, studio capability and present content grade',()=>{
 const h=practiceHierarchy(subjects,worlds,{grow:{name:'Synthetic studio'}});
 assert.deepEqual(h[0].items.map(i=>i.id),subjects[0].items);
 assert.equal(h[0].grade,3);assert.equal(h[1].items[1].kind,'studio');assert.equal(h[1].items[1].canFocus,false);assert.equal(h[1].items[0].alwaysFree,true);
 assert.deepEqual(practiceSelectionCount(h[0].items,k=>['numbers','times'].includes(k)),{on:2,total:4,studios:0,state:'mixed'});
 assert.equal(practiceSelectionCount(h[1].items,()=>true).studios,1);
 assert.equal(practiceNotice({requested:true,development:true,isNew:true}),'child');assert.equal(practiceNotice({development:true,isNew:true}),'development');
});
test('no fixed focus list: unlocked RS before C, otherwise entire data start package before answers',()=>{
 const items=practiceHierarchy(subjects,worlds,{grow:{name:'Synthetic studio'}}).flatMap(s=>s.items);
 const a={numbers:{level:'m',n:10},detective:{level:'c',n:6},times:{level:'rs',n:6},elapsed:{level:'rs',n:6}};
 assert.deepEqual(practiceFallback(items,k=>a[k],k=>k!=='elapsed'),['times','detective']);
 assert.deepEqual(practiceFallback(items,()=>({n:0}),()=>true),['numbers','detective','finish']);
 assert.deepEqual(practiceFallback(items,()=>({level:'rs',n:0}),()=>true),['numbers','detective','finish'],'a default RS label without answers is still the actual starter set');
 assert.deepEqual(practiceFallback(items,()=>({level:'m',n:10}),()=>true),[]);
});
function fixture(){let timer,active=true,done,fail;const opened=[],states=[],progress=[];
 const clock={setTimeout(fn,ms){assert.equal(ms,15000);timer=fn;return 1;},clearTimeout(){timer=null;}};
 const loading=createParentLoading({clock,sync:()=>new Promise((r,j)=>{done=r;fail=j;}),children:()=>['a','b','c'],ready:async id=>id!=='c',isCurrent:()=>active,progress:s=>progress.push(s),open:s=>opened.push(s),status:s=>states.push(s)});
 return{loading,opened,states,progress,tick:()=>timer?.(),resolve:()=>done(),reject:()=>fail(Error('synthetic offline')),cancel:()=>active=false};}
test('actual loading progress before/after 15 seconds, error and stale callbacks',async()=>{
 assert.equal(PARENT_LOAD_TIMEOUT_MS,15000);
 const f=fixture(),run=f.loading.start();await flush();assert.equal(f.progress.at(-1).loaded,2);assert.equal(f.opened.length,0);f.tick();assert.equal(f.opened[0].state,'pending');f.resolve();await run;assert.equal(f.states.at(-1).state,'pending');
 const g=fixture(),failed=g.loading.start();g.reject();await failed;assert.equal(g.opened[0].code,'BQ-3001');
 const h=fixture(),late=h.loading.start();h.loading.cancel();h.resolve();await late;assert.equal(h.opened.length,0);
 const i=fixture(),other=i.loading.start();i.cancel();i.resolve();await other;i.tick();assert.equal(i.opened.length,0);
});
test('zero children opens after checked sync immediately; all-child completion and refresh remove pending',async()=>{
 let opened=[],status=[],ready=false;
 const make=children=>createParentLoading({sync:async()=>{},children,ready:async()=>ready,isCurrent:()=>true,progress(){},open:s=>opened.push(s),status:s=>status.push(s)});
 const empty=make(()=>[]);await empty.start();assert.equal(opened[0].state,'ready');empty.cancel();
 opened=[];const children=make(()=>['a']);await children.start();assert.equal(opened.length,0);ready=true;await children.refresh();assert.equal(opened[0].state,'ready');children.cancel();
});

test('school topic requests replay/sync once, resolve persistently and never confer unlock rights',()=>{
 let sequence=1;const event=(type,payload,at)=>newEvent({type,payload,at,author:type==='topic_requested'?'p_k1':'p_p1',device:'d_a1'},{rand:n=>new Uint8Array(n).fill(sequence++)});
 const asked=event('topic_requested',{quest:'times',day:'2026-12-01'},'2026-12-01T10:00:00Z');
 const dismissed=event('topic_resolved',{quest:'times',decision:'notnow'},'2026-12-01T10:01:00Z');
 assert.deepEqual(checkEvent(asked),[]);assert.deepEqual(checkEvent(dismissed),[]);
 assert.equal(bereichVonEreignis(asked),'kind:privat');assert.equal(roleMayWrite('child',asked),true);assert.equal(roleMayWrite('parent',asked),false);
 assert.equal(roleMayWrite('parent',dismissed),true);assert.equal(roleMayWrite('child',dismissed),false);
 const locked=event('list_set',{list:'locked',item:'times',on:false},'2026-12-01T10:02:00Z');assert.equal(roleMayWrite('child',locked),false);
 const now='2026-12-01T12:00:00Z';
 const merged=mergeLog([[asked],[asked]],now);assert.equal(merged.events.length,1);
 assert.equal(derive(merged.events,{now}).topicRequests.times.day,'2026-12-01');
 assert.deepEqual(derive([dismissed,asked,asked],{now}).topicRequests,{});
 assert.equal(derive([asked],{now}).unlocked,undefined,'request never unlocks the quest');
 const later=event('topic_requested',{quest:'times',day:'2026-12-01'},'2026-12-01T11:00:00Z');assert.ok(derive([asked,dismissed,later],{now}).topicRequests.times);
 const invalid=event('topic_requested',{quest:'__proto__',day:'2026-12-01'},'2026-12-01T10:00:00Z');assert.ok(checkEvent(invalid).length);
});
