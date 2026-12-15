import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash,randomBytes} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const [repo,expected,phase,label,pick]=process.argv.slice(2);
const here=dirname(fileURLToPath(import.meta.url)),root=resolve(repo),src=p=>join(root,p),out=join(here,label);
assert.ok(/^[0-9a-f]{40}$/.test(expected)&&['before','after'].includes(phase)&&/^[a-z0-9-]+$/.test(label));process.chdir(root);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const digest=async p=>createHash('sha256').update(await readFile(p)).digest('hex');
const clean=()=>git('rev-parse','HEAD')===expected&&git('status','--porcelain')==='';
assert.ok(clean());const baseline='9f874e806b111b8c13f437592e08d940b7363095';
assert.equal(git('merge-base',baseline,'HEAD'),baseline);if(phase==='before')assert.equal(expected,baseline);
await mkdir(out);
const started=Date.now(),report={phase,head:expected,tree:git('rev-parse','HEAD^{tree}'),branch:git('branch','--show-current'),
   driver:await digest(fileURLToPath(import.meta.url)),app:await digest(src('index.html')),
   guide:await digest(src('styleguide/bausteine.css')),appHelpers:await digest(src('tests/app-hilfen.mjs')),accountHelpers:await digest(src('tests/konten-hilfen.mjs')),
   started:new Date(started),synthetic:true,physical:false,scope:'#446 BQ-UI-008 addendum 7724284941',node:process.version,
   playwright:createRequire(src('package.json'))('playwright/package.json').version,cases:[]};
const load=p=>import(pathToFileURL(src(p)));
const {browserStarten,elternMenueAktion}=await load('tests/app-hilfen.mjs');
const {kontenServer,konto,oeffnen,anmelden,passwortSetzen}=await load('tests/konten-hilfen.mjs');
const {newEvent,checkEvent}=await load('src/module/ereignisse.mjs');
const {derive}=await load('src/module/ableitung.mjs');
const at=Date.parse('2026-12-15T12:00:00Z'),day=ago=>new Date(at-ago*86400000).toISOString().slice(0,10);
const schoolDay=day(20),profile='Mia',child='synthetic-demo-kid',adult='synthetic-demo-adult';
const codes=[randomBytes(8).toString('hex'),randomBytes(8).toString('hex')],pw=randomBytes(20).toString('hex');
const users=[await konto(child,'student',codes[0]),await konto(adult,'parent',codes[1],{kinder:[child]})];

const {JOKE_LIST:jokes}=await load('src/module/witze.mjs');
const {STORY_LIST:stories}=await load('src/module/geschichten.mjs');
const words=JSON.parse(await readFile(src('docs/inhalte/words-trivia-365.json'),'utf8')).items;
const votes=[['joke',0,'down'],['story',0,'up'],['word',2,'down'],['joke',1,'down'],['story',1,'down'],['word',3,'up'],['joke',2,'up'],['story',2,'up']].map(([kind,i,value])=>{
 const entry={joke:jokes,story:stories,word:words}[kind][i];
 const item=kind==='word'?String(entry.day):entry.id;
 const text=lang=>kind==='word'?entry.word:kind==='story'?entry.title[lang]:entry.q;
 return {kind,item,value,de:text('de'),en:text('en')};
});
const dataFrom=n=>{
 const list=votes.slice(0,n).map(({kind,item,value})=>({kind,item,value}));
 return{name:profile,contentFeedback:Object.fromEntries(list.map(v=>[v.kind+':'+v.item,v])),jokeRejected:list.filter(v=>v.kind==='joke'&&v.value==='down').map(v=>v.item)};
};
report.fixture={today:day(0),time:'12 UTC',profile,votes,counts:[0,1,6,8],catalogs:{jokes:await digest(src('src/module/witze.mjs')),stories:await digest(src('src/module/geschichten.mjs')),words:await digest(src('docs/inhalte/words-trivia-365.json'))}};
report.ui=await digest(src('src/module/inhaltsfeedback.mjs'));
const server=await kontenServer({users},{bauart:'live'});
const key=server.konten.users.find(x=>x.user===child).id;
const browser=await browserStarten();report.chromium=browser.version();
const flush=()=>writeFile(join(out,'audit.json'),JSON.stringify(report,null,2));
const settle=async p=>p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
async function crop(p,r){
 const clip=await p.locator('#pContentFeedback').evaluate(e=>{
  const b=e.getBoundingClientRect();
  const sensitive=Array.from(document.querySelectorAll('input,textarea,[type=password],#pMenuPopup,.phdr,#loginBody,#loginGo,[data-issue] > summary,#kCode,#recCode')).some(e=>{
      const t=e.getBoundingClientRect();
      return e.getClientRects().length&&e.checkVisibility()&&t.top<b.bottom&&t.bottom>b.top&&t.right>b.left&&t.left<b.right;
    });
  if(sensitive||/synthetic-|BQ-[0-9]{4}|@/.test(e.innerText))throw Error('unsafe');
  const x=Math.max(0,Math.floor(b.left+scrollX)-4),y=Math.max(0,Math.floor(b.top+scrollY)-4);
  return {x,y,width:Math.min(innerWidth,Math.ceil(b.right+scrollX)+4)-x,height:Math.ceil(b.bottom+scrollY)+4-y};
 });
 const image=r.id+'.png',path=join(out,image);
 await p.screenshot({path,fullPage:true,clip,animations:'disabled',caret:'hide'});
 r.image={image,size:[clip.width,clip.height],sha256:await digest(path)};
}
async function run(width,font,lang,theme,id,n){
 const data=dataFrom(n);
 const height=width===390?844:width===820?1180:900;
 const r={id,width,height,font,lang,theme,n,checks:{}};report.cases.push(r);
 let step='fixture',f;const de=lang==='de';
 try{
  assert.ok(clean());
  f=await oeffnen(browser,server,{viewport:{width,height},colorScheme:theme,deviceScaleFactor:1,locale:de?'de-DE':'en-US',timezoneId:'UTC',serviceWorkers:'block'});
  const p=f.page;p.setDefaultTimeout(7500);
  await p.clock.setFixedTime(new Date(at));
  await p.evaluate(({key,data})=>{for(const [k,v]of Object.entries(data))localStorage.setItem('bq2_'+key+'__'+k,JSON.stringify(v));},{key,data});
  step='login';await anmelden(p,'adult',adult,codes[1]);await passwortSetzen(p,pw);await p.locator('#pMenu').waitFor();
  step='config';
  await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
  await p.addStyleTag({content:':root {font-size:'+font+'px !important;--bq-font-size:'+font+'px !important}'});
  await p.locator('#pContentFeedback').waitFor();await settle(p);
  r.environment=await p.evaluate(()=>({width:innerWidth,root:parseFloat(getComputedStyle(document.documentElement).fontSize),body:parseFloat(getComputedStyle(document.body).fontSize),
    language:document.querySelector('#aboutBody').lang,theme:document.documentElement.dataset.theme,profile:document.querySelector('#pWhere h2').innerText.includes('Mia')}));
  const cfg=r.environment;
  r.checks.config=cfg.width===width&&cfg.root===font&&cfg.body===font&&cfg.theme===theme&&cfg.language===(de?'de':'en-US')&&cfg.profile;
  if(!r.checks.config)throw Error('config');

  step='reading';
  const read=()=>p.locator('#pContentFeedback').evaluate(e=>{
   const geo=n=>{const b=n.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)]};
   const visible=n=>n.getClientRects().length&&n.checkVisibility();
   const query=s=>[...e.querySelectorAll(s)].filter(visible);
   const desc=n=>({tag:n.tagName,text:n.textContent.trim(),box:geo(n)});
   const over=n=>Math.max(0,n.scrollWidth-n.clientWidth);
   return {text:e.innerText,heading:e.querySelector('h2')?.innerText,items:query('.bq-interest').map(desc),actions:query('a,button,input,summary,details,select').length,
    children:[...e.children].filter(visible).map(desc),overflow:{page:over(document.documentElement),body:over(document.querySelector('#aboutBody')),card:over(e),children:query('*').filter(n=>n.clientWidth&&over(n)>1).map(n=>[n.tagName,n.className,over(n)])}};
  });
  const a=await read();r.card=a;
  if(/synthetic-|BQ-[0-9]{4}|@/.test(a.text)){delete r.card;throw Error('unsafe')}
  const c=r.checks,text=a.text,over=a.overflow;
  const tip=de?'Hier sehen Sie die letzten sechs Bewertungen.':'The six most recent ratings are shown here.';
  const expected=votes.slice(0,n).reverse().slice(0,6);
  const source=({kind})=>kind==='joke'?(de?'Witz':'Joke'):kind==='word'?'Word of the Day':'Pisolala';
  const thumb=({value})=>value==='up'?'👍':'👎';
  const squash=s=>s.replace(/\s+/g,' ').trim();
  const view=squash(text);
  c.heading=de?/Was Mia gefällt – und was nicht/.test(a.heading):/What Mia likes.{0,12}(?:doesn.t|does not|dislikes)/i.test(a.heading);
  c.hint=n?view.includes(tip)&&view.indexOf(tip)<view.indexOf(thumb(expected[0])):!view.includes(tip)&&!/die letzten Daumen|recent thumbs/i.test(view);
  c.quantity=a.items.length===Math.min(n,6);
  c.order=c.quantity&&expected.every((v,i)=>squash(a.items[i].text).includes(squash(v[lang]))&&a.items[i].text.includes(thumb(v))&&a.items[i].text.includes(source(v)));
  c.symbols=c.quantity&&a.items.every(item=>/[😄🌙📖😂🤣📚💬🎭📘]/u.test(item.text));
  c.actions=!a.actions;
  c.noChildNotice=!/Dieser Witz wird nicht noch einmal gezeigt|This joke will not be shown again/.test(text);
  c.empty=!!n||a.children.length>=2&&a.text.trim()!==a.heading;
  c.layout=!over.page&&!over.body&&!over.card&&!over.children.length;
  step='capture';await crop(p,r);
  step='return';await p.reload();await p.locator('#pContentFeedback').waitFor();
  await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await settle(p);
  c.sameAfterReopen=(await read()).text===a.text;
  const stable=await p.evaluate(({key,data})=>['contentFeedback','jokeRejected'].every(k=>JSON.stringify(data[k])===localStorage.getItem('bq2_'+key+'__'+k)),{key,data});
  c.noDeletion=stable;
  c.noErrors=f.fehler.length===0;
  r.status=Object.values(c).every(Boolean)?'passed':'failed';
 }catch(e){r.failedAt=step;r.errorKind=e.name;r.status='invalid';console.error(id,step,e.name,e.message.split('\n')[0].replace(/[a-zA-Z0-9]{16,}/g,'…').slice(0,99));}
 finally{
  if(f)await f.ctx.close();
  console.log(id,r.status,r.failedAt||Object.keys(r.checks).filter(k=>!r.checks[k]).join(','));
  await flush();assert.ok(clean());
 }
}
try{
 for(const width of[390,1280])for(const font of[16])for(const lang of['de','en'])for(const theme of['light'])for(const n of [0,1,6,8]){
  const id=[width,font,lang,theme,n].join('-');if(pick&&pick!==id)continue;
  await run(width,font,lang,theme,id,n);
  if(report.cases[0]?.status==='invalid')break;
 }
}finally{
 await browser.close();server.close();report.clean=clean();report.finish=new Date();report.elapsedMs=Date.now()-started;
 report.exitCode=report.clean&&report.cases.length===(pick?1:16)&&report.cases.every(c=>c.status==='passed')?0:1;
 await flush();console.log(report.clean,report.elapsedMs,report.exitCode);process.exitCode=report.exitCode;
}
