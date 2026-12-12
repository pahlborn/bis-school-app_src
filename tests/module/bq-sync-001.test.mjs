import {test} from 'node:test';
import assert from 'node:assert/strict';
import {githubSpeicher} from '../../src/module/github.mjs';

const sha='a'.repeat(40);
const folder=[{name:'school',type:'dir',sha}];
function store(...responses){
  return githubSpeicher({
    repo:'example/synthetic',token:'synthetic-local-only',
    fetch:async()=>{
      if(!responses.length)throw new TypeError('synthetic network failure');
      const [status,data]=responses.shift();
      return {status,headers:new Headers(),json:async()=>data};
    }
  }).geraet('synthetic-device');
}

test('SYNC-001 · keep the storage contract and distinguish service failure from network failure',async()=>{
  await assert.rejects(store([503]).keys('school'),e=>e.code==='offline'&&e.ursache==='dienst');
  await assert.rejects(store([403]).keys('school'),e=>e.code==='zugang');
  await assert.rejects(store().keys('school'),e=>e.code==='offline'&&e.ursache==='offline');
});

test('SYNC-001 · a partial directory or missing listed file is not an empty key ring',async()=>{
  for(const z of [
    store([200,[{}]]),
    store([200,[{name:'reader.json',type:'file',sha}]],[404]),
    store([200,[{name:'reader.json',type:'file',sha}]],[200,{type:'file',sha:'b'.repeat(40),encoding:'base64',content:'e30='}])
  ]) await assert.rejects(z.keys('school'),e=>e.code==='ungueltig');
});

test('SYNC-001 · partially visible or inconsistent history cannot advance a cursor',async()=>{
  for(const tree of [
    {sha,truncated:true,tree:[]},
    {sha,truncated:false,tree:[{type:'tree',path:'reader',sha},{type:'blob',path:'reader/2.json',sha}]},
    {sha:'b'.repeat(40),truncated:false,tree:[{type:'tree',path:'reader',sha},{type:'blob',path:'reader/1.json',sha}]},
    {sha,tree:[{}]}
  ])await assert.rejects(store([200,folder],[200,tree]).list('school',null),e=>e.code==='ungueltig');
  await assert.rejects(store([304]).list('school',null),e=>e.code==='ungueltig');
});

test('SYNC-001 · an event root reported missing needs corroboration in the current session',async()=>{
  for(const z of [
    store([404],[404]),
    store([404],[200,[{name:'events',type:'dir',sha}]]),
    store([200,[]]),
    store([200,folder],[200,{sha,tree:[],truncated:false}]),
    store([200,folder],[200,{sha,tree:[{type:'tree',path:'reader',sha},{type:'blob',path:'reader/1.json',sha}]}])
  ])await assert.rejects(z.sitzung().list('school',null),e=>['ungueltig','zugang'].includes(e.code));
  assert.deepEqual((await store([404],[200,folder]).sitzung().list('school',null)).kennungen,[]);
});

test('SYNC-001 · a hidden account or inconsistent empty key ring cannot prove deletion',async()=>{
  await assert.rejects(store([200,[{name:'user.json',type:'file',sha}]]).kontoAbwesend('user'),{code:'ungueltig'});
  await assert.rejects(store([200,folder],[200,[{name:'learn',type:'dir',sha}]]).bereichAbwesend('learn'),{code:'ungueltig'});
  await store([200,folder],[200,folder]).bereichAbwesend('learn');
});

test('SYNC-001 · a new signal or session cannot bypass a running limit',async()=>{
  const sperre={wartenBis:0};
  let calls=0,now=100;
  const z=githubSpeicher({repo:'example/synthetic',token:'synthetic-local-only',now:()=>now,sperre,
    fetch:async()=>++calls===1?{status:403,headers:new Headers({'x-ratelimit-remaining':'0'})}:
      {status:200,headers:new Headers(),json:async()=>folder}
  }).geraet('synthetic-device');
  await assert.rejects(z.keys('school'),{code:'limit',wartezeit:60000});
  now+=59999;
  await assert.rejects(z.mitSignal(new AbortController().signal).sitzung().keys('school'),{code:'limit',wartezeit:1});
  assert.equal(calls,1);
  now++;
  await z.bereichAbwesend('learn');
  assert.equal(calls,3);
});
