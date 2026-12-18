import {inspect,record,state,actualSync} from './Basis-S02.mjs';
for(const lang of ['en','de'])await inspect(lang,async({p,f,go})=>{
 go('zero');await state(p,'initial');
 go('two format rejections');
 const a=f.access,actor=await p.evaluate(()=>'person:'+window.__step2.kontoIch().kennung);
 const offset=(await a.list(actor)).merker.stand[a.geraet]||0;
 for(const n of [1,2])await a.put(actor,a.geraet,{nr:offset+n,inhalt:{v:0}});
 const report=await actualSync(p);
 record('rejectionReport',{count:report.bericht.verworfen.length});await state(p,'two');
 go('plural');await p.locator('[data-sync-details]').click({timeout:5000});
 await p.locator('[data-issue="BQ-3002"][open]').waitFor({timeout:5000});
 await state(p,'pluralArticle');
 go('successful later sync');await actualSync(p);await state(p,'success');
 for(const status of [503,401]){
   go('http '+status);const endpoint=f.storage.basis+'/**';
   await p.route(endpoint,r=>r.fulfill({status,headers:{'Access-Control-Allow-Origin':'*'},json:{}}));
   await actualSync(p);await state(p,'HTTP '+status);
   await p.unroute(endpoint);await actualSync(p);await state(p,'success after '+status);
 }
});
