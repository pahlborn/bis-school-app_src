import fs from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {moduleEinsetzen} from '../app34/werkzeug/module.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const files=['app34/before.html','app34/index.html'];
const hashes=['291639716046a11a9e39a662d1ffb01a85f789c3','a7112d17506662231cb34dd772fca31a37127daf'];
const output='qa34/p03';
const result={files,hashes,clock:'2026-12-16T12:00:00Z',cases:{},errors:[]};
const buildFile='worker_p01/build417-index.html';
const original=fs.readFileSync(buildFile,'utf8').split('\n').find(x=>x.startsWith("  if(b.art==='wegkind') return back+"));
assert.ok(original);
const afterSource=fs.readFileSync(files[1],'utf8').split('\n').find(x=>x.startsWith("  if(b.art==='wegkind') return back+"));
assert.equal(original.replace('bq-button btn primary','bq-button bq-button--secondary'),afterSource);
files.forEach((f,i)=>assert.equal(execFileSync('git',['hash-object',f],{encoding:'utf8'}).trim(),hashes[i]));
const browser=await chromium.launch({executablePath:'/tmp/chromium'});
result.browser=browser.version();
const users=[
  {id:'qa_adult',user:'anna',label:'Anna',role:'parent',kind:'adult'},
  {id:'qa_mia',user:'Mia',name:'Mia',role:'student',kind:'child'},
  {id:'qa_leo',user:'Leo',name:'Leo',role:'student',kind:'child'}
];
const accounts={version:2,users,guardians:[]};
const browserHTML=file=>moduleEinsetzen(fs.readFileSync(file,'utf8'))
  .replace('/*BQ_KONTEN*/null',JSON.stringify(accounts))
  .replace('const viewedKid = () => {','const viewedKid = () => {if(KONTO_UI)return viewUser;')
  .replace('const KONTO_UI=!!(APP_ACCOUNTS && APP_ACCOUNTS.konto);','let KONTO_UI=false;')
  .replace(/\}\)\(\);\s*<\/script>/,()=>`
    const qaSignals=[];
    let qaRole='parent';
    const qaRender=()=>{
      const host=document.getElementById('aboutBody');
      host.innerHTML=parentHeaderHTML()+(kontoBlatt?kontoBlattHTML():'');
      bqPresent(host);
      parentDisplayKey=parentUpdateKey();
      bindParentHeader(host);
      if(kontoBlatt)kontoBinden(host);
    };
    window.qaStart=(lang,mode)=>{
      KONTO_UI=true;parentAccess=true;adultUser=APP_ACCOUNTS.users[0];
      store.set('parentLang',lang);store.set('kidLang',lang);
      state.aboutTab='sheets';state.pview=null;state.psubj=null;viewUser='Mia';
      kontoIch=()=>({art:qaRole,kennung:'qa_adult',anmeldename:'anna'});
      kontoEigenerName=()=>'Anna';kidChoices=()=>['Mia','Leo'];grantKidLabel=u=>u;
      kontoNeuAnmelden=()=>false;kontoZeileHTML=()=>'';kontoZeileBinden=()=>{};
      accountMenuHTML=()=>'';
      kontoVerb=()=>({kinder:[{id:'qa_mia',name:'Mia'},{id:'qa_leo',name:'Leo'}],eltern:['qa_adult'],offen:[]});
      parentKidAccess=id=>APP_ACCOUNTS.users.filter(a=>a.role==='student').map(a=>({id:a.id,user:a.user,acc:a,owner:true})).find(a=>a.id===id)||null;
      kontoSchritt=(selector,action,fail,kind,target)=>{
        qaSignals.push({type:'device-action',selector,kind:kind??'access',target:target??'',callback:typeof action});
      };
      navigateParent=hash=>{qaSignals.push({type:'navigation',hash});history.replaceState(null,'',hash);qaRender();};
      closeParentView=()=>{qaSignals.push({type:'close'});kontoBlatt=null;qaRender();};
      show('about');
      kontoBlatt=mode==='remove'?{art:'wegkind',kind:'qa_mia',geraet:'qa_tablet',name:'Mia',gname:'iPad · Safari'}:null;
      qaRender();
    };
    window.qaSignals=()=>qaSignals.slice();
    window.qaCounter=()=>{qaRole='teacher';return parentHeaderHTML();};
    })();</script>`);
const regular=await Promise.all(files.map(browserHTML));
async function stage(lang,width,i){
  const key=[lang,width,i?'nachher':'vorher'].join('-');
  const page=await browser.newPage({viewport:{width,height:900},timezoneId:'UTC',locale:'en-US',colorScheme:'light'});
  const data={key,errors:[],outbound:[]};
  const capture=async (target,id)=>{const path=output+'/'+id+'-'+key+'.png';await target.screenshot({path});return path;};
  page.on('pageerror',e=>data.errors.push(e.message));
  try{
    page.setDefaultTimeout(4500);
    await page.clock.setFixedTime(new Date(result.clock));
    await page.route('**/*',r=>{
      const url=r.request().url();
      if(url==='http://localhost/index.html')return r.fulfill({body:regular[i],contentType:'text/html'});
      if(url.endsWith('/bausteine.css'))return r.fulfill({path:'app34/styleguide/bausteine.css'});
      if(r.request().method()!=='GET')data.outbound.push({method:r.request().method(),url:new URL(url).pathname});
      return r.abort();
    });
    await page.goto('http://localhost/index.html');

    if(!process.env.BQ_QA_P03_REMOVE_ONLY){
    await page.evaluate(lang=>window.qaStart(lang,'header'),lang);
    const header=page.locator('#aboutBody header.bq-parent-header');
    const identity=header.locator('#kOwnName');
    const menu=header.locator('#pMenu');
    data.name=await identity.count()?await identity.innerText():null;
    const kid=header.locator('#pKidTrigger');
    data.kid=await kid.getAttribute('data-selected-child');
    await menu.focus();
    await page.keyboard.press('Enter');
    const pop=header.locator('#pMenuPopup');
    await pop.waitFor({state:'visible'});
    data.menu=await pop.ariaSnapshot();
    data.b2=await capture(header,'b2');
    await page.keyboard.press('Escape');
    await pop.waitFor({state:'hidden'});
    data.menuFocus=await menu.evaluate(e=>document.activeElement===e);
    await kid.focus();
    await page.keyboard.press('Enter');
    const kids=header.locator('#pKidPopup');
    await kids.waitFor({state:'visible'});
    data.kids=await kids.ariaSnapshot();
    data.b3=await capture(header,'b3');
    await kids.getByRole('button',{name:'Leo',exact:true}).click();
    data.switched=await kid.getAttribute('data-selected-child');
    await kids.waitFor({state:'hidden'});
    data.teacher=await page.evaluate(()=>new DOMParser().parseFromString(window.qaCounter(),'text/html').querySelector('#kOwnName')?.textContent);
    }
    await page.reload();
    await page.evaluate(lang=>window.qaStart(lang,'remove'),lang);
    const panel=page.locator('#aboutBody [data-account-panel]');
    const button=page.locator('#kWegJa');
    data.ar3=await capture(panel,'ar3');
    data.explanation=await panel.getByRole('paragraph').first().innerText();
    data.paragraphs=await panel.locator('p').allInnerTexts();
    data.head=await page.locator('#aboutBody [data-account-title]').innerText();
    data.button=await button.ariaSnapshot();
    data.class=await button.getAttribute('class');
    data.enabled=await button.isEnabled();
    await button.focus();
    await page.keyboard.press('Enter');
    data.action=(await page.evaluate(()=>window.qaSignals())).at(-1);
    await page.locator('#kBack').click();
    await panel.waitFor({state:'hidden'});
    data.back=(await page.evaluate(()=>window.qaSignals())).at(-1);
    assert.deepEqual(data.errors,[]);
    assert.deepEqual(data.outbound,[]);
  }catch(e){data.error=e.stack;result.errors.push({key,error:e.stack});console.error(key,e);}
  finally{await page.close();}
  return data;
}
function verify(label,fn){try{fn();}catch(e){result.errors.push({label,error:e.stack});console.error(label,e);}}
try{
 for(const lang of ['de','en'])for(const width of [390,1024]){
  const key=[lang,width].join('-');
  if(process.env.BQ_QA_P03_ONLY&&key!==process.env.BQ_QA_P03_ONLY)continue;
  if(process.env.BQ_QA_P03_SKIP&&key===process.env.BQ_QA_P03_SKIP)continue;
  const a=await stage(lang,width,0),b=await stage(lang,width,1);
  result.cases[key]={before:a,after:b};
  if(!a.error&&!b.error){
    if(!process.env.BQ_QA_P03_REMOVE_ONLY)verify('021 '+key,()=>{
      assert.equal(a.name,'Anna (anna)');assert.equal(b.name,null);assert.equal(a.teacher,b.teacher);assert.equal(b.teacher,'Anna (anna)');
      assert.equal(a.kid,b.kid);assert.equal(b.kid,'Mia');assert.equal(a.menu,b.menu);assert.equal(a.kids,b.kids);
      assert.equal(a.switched,b.switched);assert.equal(b.switched,'Leo');assert.ok(a.menuFocus&&b.menuFocus);
    });
    verify('032 '+key,()=>{
      assert.equal(a.explanation,b.explanation);assert.match(b.explanation,/iPad · Safari/);assert.match(b.explanation,/Mia/);
      assert.match(b.explanation,lang==='de'?/Nach dem Abgleich nimmt Big Quest in den betroffenen Bereichen keine neuen Einträge über diese Geräteverbindung mehr an\./:/After the sync, Big Quest no longer accepts new entries/);
      assert.deepEqual(a.paragraphs,b.paragraphs);assert.equal(a.head,b.head);assert.equal(a.button,b.button);assert.ok(a.enabled&&b.enabled);
      assert.match(a.class,/bq-button--primary/);assert.match(b.class,/bq-button--secondary/);
      assert.deepEqual(a.action,b.action);assert.deepEqual(b.action,{type:'device-action',selector:'#kWegJa',kind:'access',target:'',callback:'function'});
      assert.deepEqual(a.back,b.back);assert.deepEqual(b.back,{type:'close'});
    });
  }
  console.log(key,Boolean(!a.error&&!b.error));
  fs.writeFileSync(output+'/archiv/messungen.json',JSON.stringify(result,null,2));
 }
}finally{await browser.close();}
process.exitCode=result.errors.length>0?1:0;
