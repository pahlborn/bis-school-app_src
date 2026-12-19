// #474 · Isolated interactive test. No server, real accounts or outbound requests.
// node tests/ueh-pruefen.mjs 08.1,04.1 de 390
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {chromium} from 'playwright';
import {appLesen} from '../werkzeug/module.mjs';
import {appZusammensetzen,WURZEL} from '../werkzeug/bauen.mjs';
import {versionErmitteln} from '../werkzeug/version.mjs';
import {ausV1} from '../werkzeug/konten.mjs';
import {appSandbox} from './app-sandbox.mjs';
import {konto,anmelden,passwortSetzen} from './konten-hilfen.mjs';
import {elternMenueAktion} from './app-hilfen.mjs';
import {expectedCopy} from './ueh-expectations.mjs';
import data from './fixtures/ueh-r02.json' with {type:'json'};

const [cases='08.1,04.1',lang='de',width='1280']=process.argv.slice(2);
const check=process.argv.includes('--check');
const chosen=cases==='0'?[]:cases.split(',').map(id=>data.find(x=>x.id===id));
assert.ok(['de','en'].includes(lang)&&['390','1280'].includes(width));
assert.ok(chosen.every(Boolean)&&new Set(chosen).size===chosen.length,'Use distinct variant IDs from the matrix');
const k=chosen[0]?.q.world||'numbers';
assert.ok(chosen.every(x=>x.q.world===k),'Choose variants from a single quest');
const get=appSandbox({bauart:'live',seed:474}).holen;
const subject=get('SUBJECTS').find(s=>s.items.includes(k)).key;
const day=new Date().toISOString().slice(0,10);
const due=chosen.map(({q})=>{
  const id=get('qId')(q);
  return {id,q:{...q,dueId:id},at:day,box:0};
});
const attempts=due.map(({id,q})=>({
  qid:id,day,attempt:1,ok:false,skill:k,level:get('levelOf')(q),family:q.coach?.family||q.label,
  response:q.kind==='mc'?q.options[(q.answer+1)%q.options.length]:
    q.kind==='order'?q.correct.map(i=>q.items[i]).reverse():String(+q.answer+1)
}));
const secret=()=>randomBytes(16).toString('hex');
const child='demo-child',parent='demo-parent',start=secret();
const accounts=ausV1({users:[await konto(child,'student',secret()),await konto(parent,'parent',start,{kinder:[child]})]});
const version=versionErmitteln(WURZEL);
const body=appZusammensetzen(appLesen(null,{bauart:'live'}),version,accounts,null);
const browser=await chromium.launch({headless:check});
try{
  const p=await browser.newPage({viewport:{width:Number(width),height:900},serviceWorkers:'block'});
  const url='https://practice.invalid/';
  await p.route('**/*',r=>r.request().url()===url?r.fulfill({body,contentType:'text/html; charset=utf-8'}):r.abort());
  await p.goto(url);
  const prefix='bq2_'+accounts.users.find(x=>x.user===child).id+'__';
  await p.evaluate(([prefix,values])=>{
    for(const [key,value] of Object.entries(values))localStorage.setItem(prefix+key,JSON.stringify(value));
  },[prefix,{name:'Mia',unlocked:[k],due,attempts,ev:{[k]:attempts.map(x=>[day,x.level,0,false])}}]);
  await anmelden(p,'adult',parent,start);
  await passwortSetzen(p,secret());
  await p.locator('#pMenu').waitFor();
  await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  await p.locator('[data-psubj="'+subject+'"]').first().click();
  const card=p.locator('#parent-quest-'+k);
  await card.locator(':scope > summary').click();
  await card.locator('.phelpq > summary').click();
  const shown=await card.locator('[data-ueh-text]').allInnerTexts();
  assert.deepEqual(shown,chosen.map(x=>expectedCopy(x,'q')).filter(Boolean).slice(-2).map(x=>x[lang]));
  await card.locator('.phelpq > summary').evaluate(e=>e.scrollIntoView());
  console.log('OK',k,cases,lang,width);
  if(!check)await p.waitForEvent('close',{timeout:0});
}finally{await browser.close();}
