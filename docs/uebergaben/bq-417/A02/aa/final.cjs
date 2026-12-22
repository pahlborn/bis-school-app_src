const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
const {moduleEinsetzen}=await import(process.cwd()+'/app/werkzeug/module.mjs');
const browser=await chromium.launch({executablePath:'/tmp/chromium'}),data={};
const args=process.argv.slice(2);
try{
await Promise.all(['before.html',args[2]||'stage1.html'].flatMap((file,i)=>[390,1024].map(async w=>{
const html=moduleEinsetzen(fs.readFileSync('app/'+file,'utf8'),{bauart:'test'}).replace('/*BQ_KONTEN*/null',JSON.stringify({version:2,users:[{id:'mia',user:'mia',kind:'child'},{id:'adult',user:'adult',kind:'adult'}],guardians:[{child:'mia',adult:'adult'}]})).replace(/\}\)\(\);\s*<\/script>/,()=>String.raw`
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
 for(const k of (args[0]||'b11,b12,b17,st0,ar11,ar12,ar13,ar14,ar15,st2,st4,conflict,st5,st8,st7,manual,st6,focus').split(',')){
 const x=d[k]={};
 try{
 x.state=await p.evaluate(k=>qa(k),k);
 const host=p.locator('#aboutBody');
 const shot=async(b,suffix='')=>b.screenshot({path:'aa/raw/'+key+'-'+k+suffix+'.png',animations:'disabled'});
 const css={b17:'[data-phelp-concept]',st0:'.pfmode',st2:'#pSchoolAll',st6:'[data-eval-result]',focus:'[data-eval-result]'};
 let box=k.startsWith('ar')?host.locator('#pBackupMsg'):css[k]?host.locator(css[k]).first():host;
 if(k==='b17')box=box.locator('../..');
 x.text=await box.innerText();x.attr=await box.evaluate(el=>[el.dataset.backupError,el.querySelector('[data-doc-rating]')?.value,[...el.querySelectorAll('a,button,[data-manual-chapter],#pFirstSteps,#pLearnMore')].map(e=>[e.id,e.getAttribute('href'),e.innerText.slice(0,70),e.open]),el.scrollWidth-el.clientWidth]);
 await shot(box);
 if(k==='b11'&&i){for(const id of ['pFirstSteps','pLearnMore']){let el=host.locator('#'+id);await el.locator(':scope > summary').click();x[id]=await el.evaluate(e=>e.open);await el.locator(':scope > summary').press('Enter')}}
 if(k==='st2'){
 const sel=host.locator('[data-psf=period]');x.period=await sel.inputValue();await sel.selectOption('all');x.all=await box.innerText();await shot(box,'all');await sel.selectOption('8w');x.recent=await box.innerText();await host.locator('[data-psf=weak]').evaluate(e=>e.click());await host.locator('[data-psreset]').click();x.reset=await sel.inputValue();x.final=await box.innerText();
 }
 }catch(e){x.error=e.message;console.log(key,k,e.message.slice(0,115))}
 }
 await p.close()
}
})));
}finally{fs.writeFileSync('aa/proof/'+(args[1]||'first')+'.json',JSON.stringify(data,null,1));await browser.close()}
})();
