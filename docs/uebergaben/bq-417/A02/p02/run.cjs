const fs=require('fs'),{chromium}=require('playwright');
const source=fs.readFileSync('tests/bq-417-p02.mjs','utf8');
const fixture=Function(source.slice(source.indexOf('const cases='),source.indexOf('const html='))+'; return fixture')();
const users=[{id:'p_demo',user:'demo',kind:'child'},{id:'p_adult',user:'adult',kind:'adult'}];
const accounts={version:2,users,guardians:[{child:'p_demo',adult:'p_adult'}]};
(async()=>{
const {moduleEinsetzen}=await import(process.cwd()+'/werkzeug/module.mjs');
const br=await chromium.launch({executablePath:'/tmp/chromium'});
const obs={browser:br.version(),cases:{},errors:[]};
try{
await Promise.all(['before.html','index.html'].map(async(file,j)=>{
const html=moduleEinsetzen(fs.readFileSync(file,'utf8')).replace('/*BQ_KONTEN*/null',JSON.stringify(accounts)).replace(/\}\)\(\);\s*<\/script>/,()=>`
 window.qa=({tasks,data},lang)=>{
 adultUser=APP_ACCOUNTS.users[1];viewUser='demo';parentAccess=true;SCHOOL_DATA.p_demo={tasks};state.aboutTab='sheets';state.psubj='maths';
 for(const [k,v] of Object.entries({...data,parentLang:lang}))store.set(k,v);
 show('about');renderSheets();bqPresent(document.getElementById('aboutBody'));
 window.rank=n=>{document.querySelector('#aboutBody').innerHTML='<div class="bq-card pcard pglance" id="pGlance">'+glanceTitle('Investigator',{secure:6-n,subjects:3,extending:0})+'</div>'};
 return [viewUser,store.get('name'),store.get('ev'),store.get('gaps'),SCHOOL_DATA.p_demo.tasks];
 };
})();</script>`);
for(const width of [390,1024])for(const lang of ['de','en'])for(const theme of ['light','dark']){
 const p=await br.newPage({viewport:{width,height:950},colorScheme:theme,timezoneId:'UTC'});p.setDefaultTimeout(2600);
 p.on('pageerror',e=>obs.errors.push(String(e)));
 await p.clock.setFixedTime(new Date('2026-12-16T12:00:00Z'));
 await p.route('**/*',r=>r.request().url().endsWith('bausteine.css')?r.fulfill({path:'styleguide/bausteine.css'}):r.request().resourceType()==='document'?r.fulfill({body:html,contentType:'text/html'}):r.abort());
 await p.goto('http://localhost/index.html');
 const topic=p.locator('#parent-quest-numbers'),s=topic.locator(':scope > summary'),help=topic.locator('.phelpq>summary');
 const style=()=>help.evaluate(e=>[getComputedStyle(e).fontWeight,getComputedStyle(e,'::after').transform,e.parentElement.open,e.nextElementSibling.getBoundingClientRect().height>0,e.innerText]);
 const id=[j,width,lang,theme].join('-'),shot=async(l,k)=>l.screenshot({path:'p02/raw/'+id+'-'+k+'.png',animations:'disabled'});
 const group=obs.cases[id]={};
 for(let i=0;i<(theme==='light'?16:1);i++){
 const row=group[i]={};
 try{
 row.data=await p.evaluate(([x,l])=>qa(x,l),[fixture(i),lang]);await p.evaluate(()=>document.fonts.ready);
 row.theme=await p.locator('html').getAttribute('data-theme');
 if(await topic.evaluate(e=>e.open))await s.click();
 if(!i){
 const list=p.locator('.pquests');
 for(const font of ['100%','150%']){
 await list.evaluate((e,f)=>e.style.fontSize=f,font);
 row[font]=await list.evaluate(e=>[...e.querySelectorAll('.pquest>summary')].map(r=>{
 const t=r.querySelector('[data-goal-status]'),m=r.querySelector('.pmark'),n=r.querySelector('.pqn'),slot=r.querySelector('.goal-slot'),rect=e=>e&&[e.getBoundingClientRect().x,e.getBoundingClientRect().width];
 return {name:n.innerText,txt:getComputedStyle(n).fontSize,mark:m.ariaLabel,grade:rect(m),target:rect(t),slot:rect(slot),topic:rect(n),state:t?.dataset.goalStatus,label:t?.ariaLabel,paths:t?.querySelectorAll('path').length,overflow:r.scrollWidth-r.clientWidth};
 }));
 await shot(list,'b4-'+font.slice(0,3));
 }
 await list.evaluate(e=>e.style.fontSize='');
 }
 await s.click();
 row.closed=await style();row.text=await topic.innerText();row.history=await topic.locator('.qh-history').innerText();
 if(theme==='light'){await shot(help,'nv'+i);if([1,4,9,14].includes(i))await shot(topic,'card'+i);}
 await help.click();row.open=await style();await help.press('Enter');row.again=await style();
 }catch(e){obs.errors.push([id,i,e.stack]);console.error(id,i,e.message);break}
 }
 if(theme==='light')for(const n of [1,2,3,4]){
 await p.evaluate(n=>window.rank(n),n);const card=p.locator('#pGlance');group['lx'+n]=await card.innerText();await shot(card,'lx'+n);
 }
 await p.close();console.log(id);
}
}));
}finally{fs.writeFileSync('p02/proof/data.json',JSON.stringify(obs));await br.close()}
})();
