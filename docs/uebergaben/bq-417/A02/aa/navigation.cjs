const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
const {moduleEinsetzen}=await import(process.cwd()+'/app/werkzeug/module.mjs');
const browser=await chromium.launch({executablePath:'/tmp/chromium'}),data={};
const args=process.argv.slice(2);
try{
await Promise.all(['before.html',args[2]||'stage1.html'].flatMap((file,i)=>[390,1024].map(async w=>{
const html=moduleEinsetzen(fs.readFileSync('app/'+file,'utf8'),{bauart:'test'}).replace('/*BQ_KONTEN*/null',JSON.stringify({version:2,users:[{id:'mia',user:'mia',kind:'child',role:'student'},{id:'adult',user:'adult',kind:'adult',role:'parent'}],guardians:[{child:'mia',adult:'adult'}]})).replace(/\}\)\(\);\s*<\/script>/,()=>String.raw`
 window.qaInit=l=>{
 const get=store.get.bind(store);let manual=false;store.get=(key,def)=>key==='name'?'Mia':key==='parentLang'?l:key==='focusMode'?manual?'manual':'auto':get(key,def);
 parentAccess=true;adultUser=APP_ACCOUNTS.users[1];viewUser='mia';store.set('name','Mia');store.set('parentLang',l);state.aboutTab='sheets';show('about');
 const h=document.querySelector('#aboutBody');const draw=content=>{h.innerHTML=content;bqPresent(h)};
 canBackup=()=>true;
 const key='M-N1',target={name:'Mia',id:'mia',author:'demo'},doc={title:'Addition & Subtraction Milestone',day:'2026-11-05',rating:'C',standard:key,revision:'demo',assessment:{area:'maths',goal:'demo',instructions:'demo',feedback:'demo',criteria:[{standard:key,rating:'C',criterion:'Demo'}]}};
 const m={history:[{...doc,revision:'alt'},doc],revision:'demo',conflicts:[],evaluation:'demo'};
 const list={tasks:['2025-08-01','2026-07-31','2026-08-01','2026-11-05'].map(day=>({day,title:day,area:'math',std:{'M-N1':'M'}}))};
 SCHOOL_DATA.mia=list;
 schoolEvaluationTarget=()=>target;
 window.visit=k=>{state.pview=k;history.replaceState(null,'',VIEW_HASH[k]);renderSheets();};
 window.qa=async(k)=>{
 if(k==='b11')draw(parentHelpBody());
 if(k==='b12')draw(parentManualHTML('practice-focus'));
 if(k==='b17')draw(aboutAppHTML());
 if(k==='st0')draw(practiceSettingsHTML());
 if(k.startsWith('ar')){
 backupNote='';draw(backupHTML());
 if(k==='ar14'){restoreCandidate={data:null,audio:[null]};await applyRestore();draw(backupHTML())}
 else if(k==='ar15'){store.set('vorRueckspielen',{data:null,audio:[null]});await undoRestore();draw(backupHTML())}
 else {const raw=k==='ar11'?'{}':JSON.stringify({format:'bq-sicherung-1',data:{},child:k==='ar12'?'leo':'mia',sha256:'demo'});await readRestoreFile(new File([raw],'test.json'))}
 }
 if(k==='st2'){state.sfilt=null;draw(schoolHTML(true));bindSchoolList(h)}
 if(k==='st4'||k==='conflict'){m.conflicts=k==='conflict'?['alt']:[];draw('<div class="bq-card">'+schoolEvaluationHistory({manual:m},l==='de',new Set())+'</div>')}
 if(['st5','st8','st7','manual'].includes(k))draw(schoolDocumentHTML({...doc,base:k==='st8'||k==='st7'?'demo':null,preview:k==='st5'||k==='st8'},target));
 if(k==='st6'||k==='focus'){manual=k==='focus';schoolEvaluationNotice={...target,child:target.id,revision:'demo',effect:doc};draw(schoolEvaluationHTML())}
 return [focusManualMode(),PL(),viewUser,store.get('name'),m.history.map(x=>x.revision),[...['2026-07-31','2026-08-01'].map(day=>schoolFiltered({tasks:list.tasks.filter(t=>t.day<=day)},{period:'year'},day).map(x=>x.t.day))]];
 };
 };
})();</script>`);
for(const lang of ['de','en']){
 const p=await browser.newPage({viewport:{width:w,height:950},colorScheme:'light',timezoneId:'UTC'});p.setDefaultTimeout(2200);
 const key=[i,w,lang].join('-'),d=data[key]={errors:[]};
 p.on('pageerror',e=>d.errors.push(e.message));await p.clock.setFixedTime(new Date('2026-12-16T12:00:00Z'));
 await p.route('**/*',r=>r.request().url().endsWith('bausteine.css')?r.fulfill({path:'app/styleguide/bausteine.css'}):r.request().resourceType()==='document'?r.fulfill({body:html,contentType:'text/html'}):r.abort());
 await p.goto('http://localhost/index.html');await p.evaluate(l=>qaInit(l),lang);

 for(const [view,query,target] of [['help','#pLearnMore [data-parent-manual="practice-focus"]','[data-manual-chapter="practice-focus"]'],['practice','#pPracticeManual','[data-manual-chapter="practice-focus"]'],['aboutapp','[data-phelp-concept]','[data-concept-anchor="principles"]']]){
 try{
 await p.evaluate(view=>visit(view),view);if(view==='help'&&i)await p.locator('#pLearnMore > summary').click();await p.locator(query).first().click();
 await p.locator(target).first().waitFor({state:'attached'});d[view]=[p.url(),(await p.locator(target).first().innerText()).slice(0,200)];
 }catch(e){d[view]=[p.url(),e.message];console.log(key,view,p.url(),e.message.slice(0,90))}
 }
  await p.close()
}
})));
}finally{fs.writeFileSync('aa/proof/'+(args[1]||'first')+'.json',JSON.stringify(data,null,1));await browser.close()}
})();
