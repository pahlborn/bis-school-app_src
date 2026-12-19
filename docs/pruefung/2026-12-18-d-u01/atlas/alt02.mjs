// Run from the selected N01 checkout with local synthetic accounts.
import {execFileSync} from 'node:child_process';
import test from 'node:test';
const load=p=>import(process.cwd()+'/tests/'+p+'.mjs');
const {styledFixture,root,surfaces}=await load('paket-s-teil3-schritt1-hilfen');
const {historicalModuleRoot}=await load('ui-korrektur-erhalt-hilfen');
const {actualSync}=await load('lieferung6-e1-hilfen');
for(const rev of ['0aa8c05','e0ada47','a4e59f2'])test(rev,async t=>{
 const moduleRoot=await historicalModuleRoot(t,rev,root);
 const source=execFileSync('git',['show',rev+':index.html'],{encoding:'utf8',maxBuffer:12e6}).replace(/\}\)\(\);\s*<\/script>/,()=>`window.__stand=()=>({busy:!!kontoLauf,ok:kontoStatus.letzter,error:kontoStatus.fehler,mode:store.get('focusMode','auto'),name:store.get('name',''),school:schoolData()?.tasks?.map(t=>[t.std,t.assessment]),events:JSON.parse(localStorage.getItem('bq2_'+(evAktivesKindId()||schoolKid())+'__events')||'[]').map(e=>[e.type,e.id.slice(-6)]),times:anmGeraete({ablage:localStorage, person:kontoIch()?.kennung||evAktivesKindId(),now:Date.now()}).map(d=>kontoZeit(d.zuletzt)),fields:[...document.querySelectorAll('.kgeraete .small')].map(e=>e.textContent)});})();</script>`);
 const f=await styledFixture(t,{source,moduleRoot});
 const p=f.page,k=f.K.page;
 const take=async (n,p)=>console.log(rev,n,JSON.stringify(await p.evaluate(()=>__stand())));
 await actualSync(p);await actualSync(k);
 const start=Date.now();
 for(const a of [p,k])await a.clock.setFixedTime(new Date(start));
 // Keep only the child's inbound transport pending.
 const wait=Promise.withResolvers();
 await k.route('**/*',async r=>{if(r.request().url().startsWith(f.storage.basis))await wait.promise;await r.fallback()});
 await surfaces(f,async(n,name,a)=>{
  if(name==='settings'){
   await take('device-pre',p);
   await p.clock.setFixedTime(new Date(start+120000));
   await actualSync(p);await take('device-confirmed',p);
   await p.evaluate(()=>__step2.renderSheets());await take('device-new',p);
  }
  if(name==='practice-manual'){
   await actualSync(p);await take('confirmed-p',p);
   await take('held-k',k);
   wait.resolve();await k.unroute('**/*');await actualSync(k);await take('settled-k',k);
  }
  if(name==='child-confirmation')await take('dialog',a);
 });
});
