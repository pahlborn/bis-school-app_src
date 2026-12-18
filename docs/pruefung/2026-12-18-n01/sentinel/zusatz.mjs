import {load,cwd,sha,test,pre} from './qa.mjs';
import fs from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
await test(async({page,record,step})=>{
 const {appSandbox}=await load('tests/app-sandbox.mjs');
 const {holen:get}=appSandbox({bauart:'live',seed:477});
 const html=fs.readFileSync(join(cwd,'index.html'),'utf8');
 const lines=html.split('\n').filter(l=>l.trim().startsWith("['support',"));
 assert.equal(lines.length,2);
 assert.ok(html.includes("key==='support'?supportGuideHTML()"));
 const store=get('store');
 for(const lang of ['en','de']){
   const de=lang==='de',help=get(de?'HELP':'HELP_EN').guidance;
   for(const name of ['Alpha','','Mira & Jo','Alpha']){
     step([lang,name]);store.set('name',name);
     const title=de?'So können Sie '+(name||'Ihrem Kind')+' helfen':'How you can help '+(name||'your child');
     const result=await page.evaluate(text=>{
       const el=new DOMParser().parseFromString(text,'text/html');
       return {tags:Array.from(el.body.querySelectorAll('*')).map(t=>t.tagName),text:el.body.textContent};
     },help.text);
     assert.deepEqual(result.tags,['P']);
     assert.equal(result.text.includes(title),!pre);
     if(!pre&&name.includes('&'))assert.match(help.text,/Mira &amp; Jo/);
     record({lang,name,faqSource:sha(lines.join('\n')),mode:'appSandbox + detached DOMParser',text:result.text,match:result.text.includes(title)});
   }
 }
});
