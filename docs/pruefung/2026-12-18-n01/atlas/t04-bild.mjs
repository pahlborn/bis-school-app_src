// Uses the synthetic K01 and final N01 directories from sentinel/replay.sh.
import {test,pre,parent,a,b} from '../sentinel/qa.mjs';
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
await test(async({page,el,route,id,login,language,choose,env,scale})=>{
 await login(parent);
 for(const [lang,k] of [['de',a],['en',b]]){
   await env(820,'light');
   await language(lang);
   await choose(k);
   await route('#eltern/handbuch/practice-focus?kind='+encodeURIComponent(id(k)));
   await el('[data-manual-chapter="practice-focus"] a[href*="/hilfe/unterstuetzen"]').first().press('Enter');
   const faq=el('[data-faq="support"]');
   await faq.locator('.bq-inline-body').waitFor();
   await env(390,lang==='de'?'light':'dark');
   await scale(faq,150);
   await page.evaluate(()=>document.fonts.ready);
   const item=faq.locator('ol > li').last();
   const text=await item.innerText();
   assert.equal(text.includes(lang==='de'?'So können Sie Alpha helfen':'How you can help your child'),!pre);
   await faq.screenshot({path:resolve(process.argv[6],'T04-'+lang+'-'+(pre?'K01':'N01')+'.png'),animations:'disabled'});
   console.log(lang,text);
   await route('#eltern?kind='+encodeURIComponent(id(k)));
   await el('#pWhere').waitFor();
 }
});
