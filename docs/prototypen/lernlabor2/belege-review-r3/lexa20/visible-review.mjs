import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
import {chromium} from '/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs';
export const root='/tmp/lexa-ll2-r3-61bb39d', ref='61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9', repo='/workspace/work/bq-ui-mock-20261128';
export const sha=b=>createHash('sha256').update(b).digest('hex');
export const read=p=>execFileSync('git',['-C',repo,'show',ref+':'+p],{maxBuffer:6000000});
const html=read('docs/prototypen/lernlabor2.html');
if(html.length!==3393554||sha(html)!=='214904b0f3f389a762f468db8df24a5635c5ccfdc257841219c856b4eef0a71b')throw Error('Freeze mismatch');
export const log={ref,html:{bytes:html.length,sha256:sha(html)},started:new Date().toISOString(),requests:[],pageErrors:[],captures:[],actions:[]};
export const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
export const context=await browser.newContext({viewport:{width:1180,height:900},serviceWorkers:'block',offline:true});
export const page=await context.newPage();
page.on('pageerror',e=>log.pageErrors.push(String(e)));
await page.route('**/*',r=>{log.requests.push(r.request().url());return r.abort();});
await page.setContent(html.toString(),{waitUntil:'load'});
await page.locator('#task-card').waitFor();
export async function capture(name,{image=false}={}){
 const value=await page.evaluate(()=>{const r=window.LERNLABOR2.current();const v=s=>document.querySelector(s)?.innerText||null;return {language:document.documentElement.lang,typeId:r?.task.typeId,taskId:r?.task.id,variant:r?.task.variant,route:r?.route,title:v('#task-title'),prompt:v('#task-prompt'),taskText:v('#task-card'),support:v('#support-panel'),paper:v('#paper-panel'),footer:v('footer'),inputs:[...document.querySelectorAll('#task-card input,#task-card textarea,#task-card select')].map(el=>({tag:el.tagName,id:el.id,type:el.type,value:el.value,input:el.dataset.input,field:el.dataset.field,route:el.dataset.route,disabled:el.disabled,aria:el.getAttribute('aria-label')})),supportState:r?.support,checks:r?.checks,activeElement:document.activeElement?.id,buttons:[...document.querySelectorAll('#task-card button')].map(el=>({text:el.innerText,id:el.id,action:el.dataset.action,disabled:el.disabled}))};});
 const file=name+'.json';writeFileSync(root+'/'+file,JSON.stringify(value,null,2)+'\n');
 const entry={name,file,typeId:value.typeId,variant:value.variant,language:value.language};
 if(image){const path=root+'/'+name+'.png';await page.screenshot({path});entry.image=name+'.png';}
 log.captures.push(entry);writeFileSync(root+'/visible-review.json',JSON.stringify(log,null,2)+'\n');return value;
}
export async function select(id,variant=0,lang='de'){
 await page.evaluate(id=>window.LERNLABOR2.select(id),id);
 if(await page.locator('#example-choice').inputValue()!==String(variant))await page.locator('#example-choice').selectOption(String(variant));
 if(await page.locator('html').getAttribute('lang')!==lang)await page.locator('[data-action="language"][data-language="'+lang+'"]').click();
 const c=await page.evaluate(()=>window.LERNLABOR2.current());if(c.task.typeId!==id||c.task.variant!==variant)throw Error('Selection mismatch '+id);
 log.actions.push({select:id,variant,lang});return c.task;
}
export async function hints(name){await page.locator('#show-hint').click();const a=await capture(name+'-hint1');if(await page.locator('#next-hint').count()){await page.locator('#next-hint').click();const b=await capture(name+'-hint2');return [a.support,b.support];}return [a.support];}
export async function closeSupport(){if(await page.locator('[data-action="close-support"]').count())await page.locator('[data-action="close-support"]').click();}
export async function solution(name,image=false){await page.locator('#show-solution').click();return capture(name,{image});}
export async function finish(){log.ended=new Date().toISOString();await browser.close();writeFileSync(root+'/visible-review.json',JSON.stringify(log,null,2)+'\n');return {captures:log.captures.length,requests:log.requests,pageErrors:log.pageErrors,ended:log.ended};}
