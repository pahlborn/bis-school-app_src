import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash,randomBytes} from 'node:crypto';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
export const sha=x=>createHash('sha256').update(x).digest('hex'),now=()=>new Date().toISOString();
const [dir,file,pin,hash]=process.argv.slice(2);
export const pre=pin==='3b911a6b56adae6a566331e56f6b4e3c76630be4';
export const cwd=resolve(dir),load=path=>import(pathToFileURL(join(cwd,path)));
export function verify(){
  assert.equal(fs.readFileSync(join(cwd,'commit'),'utf8').trim(),pin);
  assert.equal(sha(fs.readFileSync(join(cwd,'index.html'))),hash);
  execFileSync('sha256sum',['--check','--quiet','paths.sha256'],{cwd});
  return sha(fs.readFileSync(join(cwd,'paths.sha256')));
}
const frozen=verify(),start=Date.now(),out=fs.openSync(file,'wx');
export const write=x=>fs.writeSync(out,JSON.stringify(x)+'\n');
const stamp='2026-12-16T12:00:00Z',random=()=>randomBytes(16).toString('hex');
const {browserStarten,elternMenueAktion,elternKindWaehlen}=await load('tests/app-hilfen.mjs');
const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await load('tests/konten-hilfen.mjs');
const {appLesen}=await load('werkzeug/module.mjs');
const version=createRequire(join(cwd,'package.json'))('playwright/package.json').version;
export const a='qa-fir',b='qa-oak',parent='qa-parent',teacher='qa-teacher';
export const widths=[320,330,340,390,820,1280],themes=['light','dark'];
export async function test(run){
  let browser,server,ctx,rows=0,current='init';
  try{
    const pw=Object.fromEntries([a,b,parent,teacher].map(k=>[k,random()]));
    const users=await Promise.all([konto(a,'student',pw[a]),konto(b,'student',pw[b]),konto(parent,'parent',pw[parent],{kinder:[a,b]}),konto(teacher,'teacher',pw[teacher])]);
    server=await kontenServer({users},{bauart:'live'});
    browser=await browserStarten();
    write({at:now(),pin,hash,frozen,runner:sha(fs.readFileSync(fileURLToPath(import.meta.url))),script:sha(fs.readFileSync(process.argv[1])),node:process.version,browser:browser.version(),
      playwright:version,clock:stamp,synthetic:true,bundle:sha(appLesen(null,{bauart:'live'}))});
    const {ctx:context,page,fehler}=await oeffnen(browser,server,{viewport:{width:820,height:1100},timezoneId:'UTC',locale:'en-US'});
    ctx=context;page.setDefaultTimeout(7500);await page.clock.setFixedTime(new Date(stamp));
    const el=sel=>page.locator(sel),id=k=>server.konten.users.find(x=>x.user===k).id;
    const grant=k=>({id:'s-'+k,by:id(parent),grantee:id(teacher),scope:['learning'],from:'2026-12-08',until:'2026-12-18'});
    const prefix=k=>'bq2_'+id(k)+'__';
    const seed=async(k,data)=>page.evaluate(({key,data})=>{
      for(const [name,value] of Object.entries(data))localStorage.setItem(key+name,JSON.stringify(value));
    },{key:prefix(k),data});
    const route=hash=>page.evaluate(hash=>{location.hash=hash},hash);
    const login=async k=>{
      const child=k===a||k===b;
      if(!child)await el('#adultBtn').click();
      await anmelden(page,child?'student':'adult',k,pw[k]);await passwortSetzen(page,random());
      await el(child?'#home:not([hidden])':'#pMenu').waitFor();
    };
    for(const k of [b,a]){
      await login(k);await seed(k,{grants:[grant(k)],name:k===a?'Alpha':'',unlocked:['elapsed']});
      if(k===b)await el('#logoutBtn').click();
    }
    const language=lang=>elternMenueAktion(page,'[data-plang="'+lang+'"]');
    const choose=async k=>{
      if(await el('[data-selected-child]').getAttribute('data-selected-child')!==k)await elternKindWaehlen(page,k);
      await el('[data-selected-child="'+k+'"]').waitFor();
    };
    const close=async()=>{await elternMenueAktion(page,'#parentClose');await el('#home:not([hidden])').waitFor()};
    const scale=async(target,pct)=>target.evaluate((card,pct)=>{
      const all=[card,...card.querySelectorAll('*')].filter(e=>!e.closest('svg'));
      if(pct===100){for(const e of all)if('__saved' in e){if(e.__saved==null)e.removeAttribute('style');else e.setAttribute('style',e.__saved);delete e.__saved;}return;}
      const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));
      all.forEach((e,i)=>{e.__saved=e.getAttribute('style');e.style.setProperty('font-size',sizes[i]*1.5+'px','important')});
    },pct);
    const env=async(width,theme)=>{await page.setViewportSize({width,height:1100});await page.emulateMedia({colorScheme:theme});await el('html[data-theme="'+theme+'"]').waitFor();};
    const cdp=await context.newCDPSession(page);
    const step=s=>{current=s;},record=x=>{write(x);rows++};
    await run({page,el,seed,route,id,login,language,choose,close,scale,env,cdp,record,step});
    assert.deepEqual(fehler,[]);assert.equal(verify(),frozen);
    write({at:now(),elapsedMs:Date.now()-start,pageErrors:0,rows,end:frozen,exit:0});
  }catch(err){
    console.error(current,err);write({at:now(),elapsedMs:Date.now()-start,current,rows,error:err.message.slice(0,600),exit:1});process.exitCode=1;
  }finally{await ctx?.close();await browser?.close();server?.close();fs.closeSync(out);}
}
