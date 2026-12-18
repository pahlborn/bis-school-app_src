import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {appLesen} from './app/werkzeug/module.mjs';
import {gestaltungEinsetzen} from './app/werkzeug/gestaltung.mjs';
import {schriftenEinsetzen,schriftenLesen} from './app/werkzeug/schriften.mjs';
const sha=s=>createHash('sha256').update(s).digest('hex');
const folder='nova';
fs.mkdirSync(folder,{recursive:true});
function reference(path) {
 const html=fs.readFileSync(path,'utf8');
 const lines=html.split('const cardDocument=')[1].split('\n');
 let result='';
 for(const line of lines){
  result+=JSON.parse(line.trim().slice(0,-1));
  if(line.endsWith(';'))break;
 }
 return result;
}
const raw=schriftenEinsetzen(gestaltungEinsetzen(appLesen('utf8')),schriftenLesen('app')).toString();
const marker='function helpHTML(a)';
const html=raw.replace(marker,`window.nova=({name,lang,q})=>{
 store.set('unlocked',Object.keys(WORLDS));
 const pairs=[[q,q.kind==='order'?q.correct.map(i=>q.items[i]).reverse():q.kind==='mc'?q.options[(q.answer+1)%q.options.length]:q.answer==='0'?'1':'0']];
 const scene='cases';
 const due=pairs.map(([q])=>({q,id:qId(q),at:dayKey(),box:0}));
 store.set('name',name);store.set(langKey(),lang);store.set('due',due);store.set('attempts',due.map(({q,id},i)=>({attempt:1,ok:false,qid:scene==='missing'?'other':id,skill:q.world,response:pairs[i][1],day:dayKey()})));
 document.body.classList.remove('bq-child-page');
 document.querySelectorAll('.screen').forEach(e=>e.hidden=e.id!=='about');
 const body=document.querySelector('#aboutBody');
 body.lang=lang==='de'?'de':'en-US';
 body.innerHTML='<div class="pquests bq-card"><details class="pquest bq-disclosure bq-quest-disclosure" open><summary>Time &amp; Numbers</summary><div class="bq-card bq-detail-card pquest-body">'+helpHTML(assessQuest(q.world))+'</div></details></div>';
 bqPresent(body);
 const e=body.querySelector('.phelpq');if(!e)return null;
 e.open=true;
 const task=e.querySelector('[data-ueh-task]'),pic=e.querySelector('[data-ueh-visual]'),svg=pic?.querySelector('svg[aria-label^="Rectangle "]');
 const bounds=svg?[...svg.querySelectorAll('text')].map(t=>{const r=t.getBoundingClientRect();return [t.textContent,getComputedStyle(svg).overflow,svg.getBoundingClientRect().right-r.right,pic.getBoundingClientRect().right-r.right]}):null;
 return {bounds,language:[task?.lang,task?.parentElement.lang,pic?.lang],aside:!!e.querySelector('aside'),width:e.offsetWidth,overflow:[e,...e.querySelectorAll('*')].filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+1).map(x=>[x.tagName,x.scrollWidth,x.clientWidth]),visual:[...e.querySelectorAll('svg')].map(svg=>[svg.getAttribute('aria-label'),svg.clientWidth,...[...svg.querySelectorAll('text')].map(x=>Math.round(parseFloat(getComputedStyle(x).fontSize)*svg.getScreenCTM().a))])};
};`+marker);
const browser=await chromium.launch();
const context=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'});
const page=await context.newPage();page.setDefaultTimeout(4000);
await page.route('**/*',r=>r.request().url()==='https://local.invalid/'?r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort());
await page.goto('https://local.invalid/');
await page.evaluate(()=>document.fonts.ready.then(()=>true));
const data=[];
for(const width of [390,1280]){
 await page.setViewportSize({width,height:844});
 for(const lang of ['de','en'])for(const x of JSON.parse(fs.readFileSync('app/tests/fixtures/ueh-r02.json')))for(const key of ['q','q2']){
  if(!x[key])continue;
  const result=await page.evaluate(opts=>window.nova(opts),{name:'Mia',lang,q:x[key]});
  data.push({id:x.id,key,lang,viewport:width,...result});
  if(result?.bounds||!result?.aside||result.overflow.length||result.visual.some(v=>Math.min(...v.slice(2))<9)&&key==='q'&&lang==='de')await page.locator('.phelpq').screenshot({path:'nova-all-'+width+'-'+lang+'-'+x.id+'-'+key+'.png',animations:'disabled'});
 }
}
fs.writeFileSync('nova-all.json',JSON.stringify({sha:sha(raw),data}));
console.log(data.length,data.filter(x=>!x.aside).length,data.filter(x=>x.overflow?.length).length);
await browser.close();
