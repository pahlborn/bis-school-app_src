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
   started:new Date(started),synthetic:true,physical:false,scope:'#446 BQ-UI-008',node:process.version,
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
const school={version:1,kinder:{[child]:{asOf:schoolDay,tasks:[{day:schoolDay,area:'math',title:'Time & Numbers',std:{'M-N1':'C'},
  quests:['numbers'],next:{de:'Den Stellenwert der Ziffern in vierstelligen Zahlen bestimmen.',en:'Identify the place value of each digit in a four-digit number.'},focusNext:['numbers']}]}}};
const events=[];
const add=(type,payload,d,author='p_student',device='d_synthetic')=>{
 const event=newEvent({type,payload,author,device,at:new Date(Date.parse(d+'T09:00:00Z')+events.length*8000).toISOString()},{rand:n=>new Uint8Array(createHash('sha256').update('446-'+events.length).digest().subarray(0,n))});
 assert.deepEqual(checkEvent(event),[]);events.push(event);
};
add('profile_set',{field:'name',value:profile},day(50));
add('rank_seen',{rank:'Professor',policy:'legacy.v1'},day(22));
add('school_import',{asOf:schoolDay,data:school.kinder[child]},schoolDay,'p_parent');
const groups=[['words',6,6],['units',6,6],['round',6,4],['combos',6,4],['numbers',4,1],['forces',6,1]];
for(const [skill,n,ago] of groups)for(let i=0;i<n;i++)add('answer',{day:day(ago),skill,level:2,qid:'synthetic-'+skill+'-'+i,attempt:1,ok:true,help:false,example:false},day(ago),'p_student',i%2?'d_synthetic':'d_second');
const d=derive(events,{now:at});
assert.equal(d.rankSeen,'Professor');assert.equal(d.name,profile);assert.equal(d.attempts.length,34);assert.equal(d.ev.numbers.length,4);
assert.equal(new Set(d.attempts.map(x=>x.day)).size,3);
const data=Object.fromEntries(['name','ev','attempts','rankSeen','rankPolicy','gaps','tried'].map(k=>[k,d[k]]));
report.fixture={today:day(0),time:'12 UTC',profile,groups,schoolDay,expected:{datedDays:[day(6),day(4),day(1)],count:3,last:day(1),title:'Professor',secure:5,subjects:3,extending:0,next:'Legend',goal:'Time & Numbers',nextM:2},projectedSHA:createHash('sha256').update(JSON.stringify(data)).digest('hex')};
const server=await kontenServer({users},{schule:school,bauart:'live'});
const key=server.konten.users.find(x=>x.user===child).id;
const browser=await browserStarten();report.chromium=browser.version();
const flush=()=>writeFile(join(out,'audit.json'),JSON.stringify(report,null,2));
const settle=async p=>p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
async function crop(p,r){
 const clip=await p.locator('#pGlance').evaluate(e=>{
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
async function run(width,font,lang,theme,id){
 const height=width===390?844:width===820?1180:900;
 const r={id,width,height,font,lang,theme,checks:{}};report.cases.push(r);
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
  await p.locator('#pGlance').waitFor();await settle(p);
  r.environment=await p.evaluate(()=>({width:innerWidth,root:parseFloat(getComputedStyle(document.documentElement).fontSize),body:parseFloat(getComputedStyle(document.body).fontSize),
    language:document.querySelector('#aboutBody').lang,theme:document.documentElement.dataset.theme,profile:document.querySelector('#pWhere h2').innerText.includes('Mia')}));
  const cfg=r.environment;
  r.checks.config=cfg.width===width&&cfg.root===font&&cfg.body===font&&cfg.theme===theme&&cfg.language===(de?'de':'en-US')&&cfg.profile;
  if(!r.checks.config)throw Error('config');
  step='observation';
  const card=p.locator('#pGlance');r.card=await card.evaluate(e=>{
   const geo=n=>{const b=n.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)]};
   const visible=n=>n.getClientRects().length&&n.checkVisibility();
   const query=s=>[...e.querySelectorAll(s)].filter(visible);
   const desc=n=>({tag:n.tagName,scope:n.scope||undefined,text:n.innerText,box:geo(n)});
   const over=n=>Math.max(0,n.scrollWidth-n.clientWidth);
   return {text:e.innerText,heading:e.querySelector('h2')?.innerText,dots:query('.bq-dot').length,
    details:query('details').length,links:query('a').map(a=>({...desc(a),key:a.dataset.pquest,subject:a.dataset.pquestSubject,path:new URL(a.href).hash.split('?')[0]})),
    tables:query('table').map(t=>[...t.querySelectorAll('tr')].map(tr=>[...tr.cells].map(desc))),
    labels:query('[aria-label]').map(n=>n.getAttribute('aria-label')),children:[...e.children].filter(visible).map(desc),
    overflow:{page:over(document.documentElement),body:over(document.querySelector('#aboutBody')),card:over(e),children:query('*').filter(n=>n.clientWidth&&over(n)>1).map(n=>[n.tagName,n.className,over(n)])}};
  });
  const a=r.card,c=r.checks,text=a.text,over=a.overflow;
  if(/synthetic-|BQ-[0-9]{4}|@/.test(text)){delete r.card;throw Error('unsafe')}
  c.heading=a.heading?.includes('Mia')&&a.heading.split('Mia').length===2;
  c.activity=/3.{0,30}7|7.{0,30}3/i.test(text)&& (de?/14\.\s*Dezember/:/December\s+14/).test(text);
  c.visit=!/erster Besuch|first visit|Ihr letzter Besuch|Your last visit|Kein Zuwachs|No increase in recorded activity/i.test(text);
  c.title=/Professor/.test(text)&&/Legend/.test(text)&&/13/.test(text);
  c.table=a.tables.length===1&&a.tables[0].length===4&&a.tables[0][0].filter(x=>x.tag==='TH'&&x.scope==='col').length===2&&a.tables[0].slice(1).every(row=>row[0].scope==='row');
  c.tableCounts=c.table&&['5 18','3 5','0 5'].every((s,i)=>a.tables[0][i+1][1].text.match(/\d+/g)?.join(' ')===s);
  c.expanded=/Meeting expectations \(M\)/.test(text)&&/Extending \(E\)/.test(text)&&!/((^|\s)E\b|(^|\s)M\b)/.test(a.labels.join(' '));
  c.goal=a.links.some(x=>x.key==='numbers')&&/Time & Numbers/.test(text)&&(de?/Wenn[\s\S]*?(zwei|2)[\s\S]*?Klassenniveau[\s\S]*?ersten Versuch/i:/If[\s\S]*?(two|2)[\s\S]*?grade-level[\s\S]*?first try/i).test(text);
  c.success=(de?/auf Anhieb|beim ersten Versuch richtig/i:/on (?:the |their |her |his )?first try|first attempt/i).test(text)&&a.links.some(x=>x.key!=='numbers');
  c.plain=!a.dots&&!a.details;
  c.tip=/\?/.test(a.children.at(-1).text);
  c.layout=!over.page&&!over.body&&!over.card&&!over.children.length;
  step='capture';await crop(p,r);
  step='navigation';r.nav=[];
  for(const [index,l] of a.links.entries()){
    const n={key:l.key};r.nav.push(n);
    const link=card.locator('a').nth(index);
    await link.focus();await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');
    await link.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    n.focus=await link.evaluate(el=>({focused:document.activeElement===el,visible:el.matches(':focus-visible'),outline:getComputedStyle(el).outlineWidth,style:getComputedStyle(el).outlineStyle}));
    if(!n.focus.focused){await link.focus()}
    await p.keyboard.press('Enter');const target=p.locator('#parent-quest-'+l.key);await target.waitFor();await settle(p);
    n.route=new URL(p.url()).hash.split('?')[0];n.open=await target.evaluate(el=>el.open);n.name=await target.locator('h2').first().innerText();
    n.match=n.route==='#eltern/fach/'+l.subject+'/'+l.key&&n.route===l.path&&l.text.includes(n.name);
    await p.goBack();await card.waitFor();await settle(p);
    n.back=await card.innerText()===text;
    n.restored=await link.evaluate(el=>el===document.activeElement);
  }
  c.navigation=r.nav.length>0&&r.nav.every(n=>n.match&&n.open&&n.back);
  c.focus=r.nav.length>0&&r.nav.every(n=>n.focus.focused&&n.focus.visible&&parseFloat(n.focus.outline)>0&&n.focus.style!=='none');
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
 for(const width of[390,820,1280])for(const font of[16,24])for(const lang of['de','en'])for(const theme of['light','dark']){
  const id=[width,font,lang,theme].join('-');if(pick&&pick!==id)continue;
  await run(width,font,lang,theme,id);
  if(report.cases[0]?.status==='invalid')break;
 }
}finally{
 await browser.close();server.close();report.clean=clean();report.finish=new Date();report.elapsedMs=Date.now()-started;
 report.exitCode=report.clean&&report.cases.length===(pick?1:24)&&report.cases.every(c=>c.status==='passed')?0:1;
 await flush();console.log(report.clean,report.elapsedMs,report.exitCode);process.exitCode=report.exitCode;
}
