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
const html=raw.replace(marker,`window.nova=({name,lang,scene})=>{
 const gen=(fn,x)=>{const save=Math.random;try{Math.random=()=>x.shift()??.99;return fn()}finally{Math.random=save}};
 const odd=[gen(oddEven,[0,0,7149.5/9000,.9,.99,0,.99]),'8,150'];
 const clock=[gen(clockRead,[5.5/12,6.5/12,.99,.99,.99,.99,.99,.99,.99,0]),'6:25'];
 const place=[gen(placeValue,[0,3605.5/9000,.4]),'60'];
 const more=[gen(placeValue,[.95,3052.5/8500,0]),scene==='valid'?'4,062':'4,053'];
 const pairs={odd:[odd],clock:[clock],missing:[odd],zero:[],two:[more,odd,place],valid:[more,odd,place]}[scene];
 const due=pairs.map(([q])=>({q,id:qId(q),at:dayKey(),box:0}));
 store.set('name',name);store.set(langKey(),lang);store.set('due',due);store.set('attempts',due.map(({q,id},i)=>({attempt:1,ok:false,qid:scene==='missing'?'other':id,skill:q.world,response:pairs[i][1],day:dayKey()})));
 document.body.classList.remove('bq-child-page');
 document.querySelectorAll('.screen').forEach(e=>e.hidden=e.id!=='about');
 const body=document.querySelector('#aboutBody');
 body.lang=lang==='de'?'de':'en-US';
 body.innerHTML='<div class="pquests bq-card"><details class="pquest bq-disclosure bq-quest-disclosure" open><summary>Time &amp; Numbers</summary><div class="bq-card bq-detail-card pquest-body">'+helpHTML(assessQuest('numbers'))+'</div></details></div>';
 bqPresent(body);
 return pairs.map(([q,r])=>[q.prompt,q.options,q.options[q.answer],r]);
};`+marker);
const documents={app:html,r13:reference('docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.13.html'),r12:reference('nova-r12.html')};
const browser=await chromium.launch();
const data={version:browser.version(),source:sha(fs.readFileSync('app/index.html')),build:sha(raw),cases:{}};
const short=process.env.SHORT;
for(const kind of (process.argv.slice(2).length?process.argv.slice(2):Object.keys(documents))){
 const app=kind==='app';
 const context=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'});
 const page=await context.newPage();page.setDefaultTimeout(4000);
 page.on('pageerror',e=>console.error(kind,e.message));
 let content;
 await page.route('**/*',r=>r.request().url()==='https://local.invalid/'?r.fulfill({contentType:'text/html; charset=utf-8',body:content}):r.abort());
 for(const name of short?['Mia']:['Mia','']){
  content=app||name?documents[kind]:documents[kind].replace("const profile={firstName:'Mia'}","const profile={firstName:''}");
  await page.goto('https://local.invalid/');
  for(const lang of short?['de']:['de','en']){
   if(!app&&lang==='en')await page.click('#lang');
   for(const width of short?[390]:[390,1280]){
    await page.setViewportSize({width,height:width===390?844:900});
    for(const scene of ['odd','clock','missing','two','zero',...(app?['valid']:[])]){
     if(app)data[scene]=await page.evaluate(opts=>window.nova(opts),{name,lang,scene});
     else await page.evaluate(scene=>{
      document.querySelector('[data-i="'+({two:1,zero:2}[scene]||0)+'"]').click();
      const sel=document.querySelector('#supportCase');
      sel.value=['two','zero'].includes(scene)?'odd':scene;
      sel.dispatchEvent(new Event('change'));
     },scene);
     const block=page.locator(app?'.phelpq':'details[data-part="support"]');
     await block.evaluate(e=>{e.open=false;return document.fonts.ready.then(()=>true)});
     for(const open of [false,true]){
      if(open)await block.locator('summary').press('Enter');
      const id=[lang,width,name||'neutral',scene,open?'open':'closed'].join('-');
      const metrics=await block.evaluate(e=>{
       const status=e.querySelector('[data-ueh-status],.supportDev0710');
       const lines=[...e.querySelectorAll('svg line')];
       const clock=lines.length>=62?[lines.length,...lines.slice(-2).map(x=>[x.getAttribute('x2'),x.getAttribute('y2'),getComputedStyle(x).stroke])]:null;
       const rect=x=>[x.offsetWidth,x.offsetHeight];
       return {open:e.open,clock,size:rect(e),heading:e.querySelector('summary').innerText,status:status&&rect(status),count:e.querySelectorAll('[data-ueh-example],aside').length,overflow:[e,...e.querySelectorAll('*')].filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+1).map(x=>x.tagName),text:e.innerText};
      });
      if(metrics.open!==open)throw Error(id);
      data.cases[id]=metrics;
      await block.screenshot({path:folder+'/'+id+'-'+kind+'.png',animations:'disabled'});
     }
     await block.locator('summary').press('Space');
     if(!await block.evaluate(e=>!e.open&&document.activeElement===e.querySelector('summary'))) throw Error('Schließen/Fokus '+scene);
    }
   }
  }
 }
 fs.writeFileSync('nova-'+kind+'.json',JSON.stringify(data,null,2));data.cases={};
 await context.close();
}
await browser.close();
