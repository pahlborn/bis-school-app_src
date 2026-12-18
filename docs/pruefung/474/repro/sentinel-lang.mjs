import {appSandbox} from './app/tests/app-sandbox.mjs';
import {browserStarten} from './app/tests/app-hilfen.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const raw=readFileSync('app/index.html','utf8');
const css=Array.from(raw.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g),m=>m[1]).filter(x=>x.includes('data-ueh-visual')).join('\n');
const data=JSON.parse(readFileSync('app/tests/fixtures/ueh-r02.json'));
const s=appSandbox({bauart:'live',seed:474}),get=s.holen,store=get('store');
store.set('unlocked',['area']);
const browser=await browserStarten();
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.route('**/*',r=>r.abort());
 for(const lang of ['de','en'])for(const id of ['01.1','01.2','08.2','23.1','30.1','31.1']){
  const q=data.find(x=>x.id===id).q;
  store.set(get('langKey')(),lang);
  store.set('due',[]);
  get('rememberWrong')(q);
  store.set('attempts',[{skill:q.world,qid:get('qId')(q),attempt:1,ok:false,response:q.options?q.options[(q.answer+1)%q.options.length]:String(+q.answer+1)}]);
  const html=get('helpHTML')({k:q.world,level:'c'});
  assert.ok(html.includes('data-ueh-example'),id);
  await page.setContent('<style>'+css+'</style>'+html);
  await page.locator('summary').click();
  const actual=await page.evaluate(()=>{
    const language=selector=>document.querySelector(selector).closest('[lang]').lang;
    return [language('[data-ueh-task]'),language('[data-ueh-first] span'),language('[data-ueh-answer] span'),language('[data-ueh-visual]'),
    [...document.querySelectorAll('svg[aria-label^="Rectangle "]')].map(e=>getComputedStyle(e).overflow)];
  });
  const task=lang==='en'?'en-US':'de',answer=['01.2','08.2','23.1'].includes(id)?'en-US':task;
  console.log(lang,id,actual);
  assert.deepEqual(actual,[task,answer,answer,'en-US',['30.1','31.1'].includes(id)?['visible']:[]]);
 }
}finally{await browser.close()}
