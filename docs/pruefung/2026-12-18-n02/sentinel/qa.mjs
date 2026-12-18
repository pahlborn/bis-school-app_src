import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash,randomBytes} from 'node:crypto';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
export const sha=x=>createHash('sha256').update(typeof x==='string'||Buffer.isBuffer(x)?x:JSON.stringify(x)).digest('hex');
const now=()=>new Date().toISOString();
const [input,path,pin,digest,bauart]=process.argv.slice(2);
export const base=resolve(input),load=s=>import(pathToFileURL(join(base,s)));
const inspect=()=>{
 assert.equal(fs.readFileSync(join(base,'commit'),'utf8').trim(),pin);
 assert.equal(sha(fs.readFileSync(join(base,'index.html'))),digest);
 execFileSync('sha256sum',['--check','--quiet','paths.sha256'],{cwd:base});
 return sha(fs.readFileSync(join(base,'paths.sha256')));
};
const frozen=inspect();
const {appLesen}=await load('werkzeug/module.mjs');
const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await load('tests/konten-hilfen.mjs');
const {browserStarten,elternMenueAktion,elternKindWaehlen,elternSeite}=await load('tests/app-hilfen.mjs');
export const clock=Date.parse('2026-12-16T12:00:00Z'),a='qa-first',b='qa-second',p='qa-parent';
export const qbank=JSON.parse(fs.readFileSync(join(base,'tests/fixtures/ueh-r02.json')));
const random=()=>randomBytes(16).toString('hex');
const log=fs.openSync(path+'.jsonl','wx');
const write=r=>fs.writeSync(log,JSON.stringify(r)+'\n');
export async function run(tests,scenario){
 let server,browser,ctx,current='start',rows=0,failures=0;
 const start=Date.now();
 try{
  const passwords=Object.fromEntries([a,b,p].map(x=>[x,random()]));
  const users=await Promise.all([konto(a,'student',passwords[a]),konto(b,'student',passwords[b]),konto(p,'parent',passwords[p],{kinder:[a,b]})]);
  server=await kontenServer({users},{bauart});browser=await browserStarten();
  const version=createRequire(join(base,'package.json'))('playwright/package.json').version;
  write({at:now(),pin,digest,frozen,runner:sha(fs.readFileSync(fileURLToPath(import.meta.url))),script:sha(fs.readFileSync(process.argv[1])),node:process.version,browser:browser.version(),playwright:version,bauart,clock,synthetic:true,bundle:sha(appLesen(null,{bauart}))});
  for(const name of tests){
   current=name;
   const {page,ctx:context,fehler}=await oeffnen(browser,server,{timezoneId:'UTC',locale:'en-US',viewport:{width:820,height:1100}});
   ctx=context;page.setDefaultTimeout(7500);await page.clock.setFixedTime(new Date(clock));
   const el=s=>page.locator(s),id=k=>server.konten.users.find(x=>x.user===k).id;
   const login=async k=>{
     if(k===p)await el('#adultBtn').click();
     await anmelden(page,k===p?'adult':'student',k,passwords[k]);await passwortSetzen(page,random());await el(k===p?'#pMenu':'#home:not([hidden])').waitFor();
   };
   const select=async k=>{
    if(await el('[data-selected-child]').getAttribute('data-selected-child')!==k)await elternKindWaehlen(page,k);
    await el('[data-selected-child="'+k+'"]').waitFor();
   };
   const locale=async lang=>elternMenueAktion(page,'[data-plang="'+lang+'"]');
   const parentSheets=async()=>{await elternSeite(page,'sheets');await el('#pPracticeSheets').waitFor();};
   const prefix=k=>'bq2_'+id(k)+'__';
   const put=async(k,items)=>page.evaluate(({key,items})=>{for(const [field,value] of Object.entries(items))localStorage.setItem(key+field,JSON.stringify(value))},{key:prefix(k),items});
   const read=async(k=a,fields=['sheets','attempts','due','ev','events'])=>page.evaluate(({key,fields})=>Object.fromEntries(fields.map(x=>[x,JSON.parse(localStorage.getItem(key+x)||'null')])),{key:prefix(k),fields});
   const shot=async(tag,target)=>{
    const data=await target.screenshot({animations:'disabled'});fs.writeFileSync(path+'-'+name+'-'+tag+'.png',data);return sha(data);
   };
   const record=(step,passed,details)=>{write({test:name,step,status:passed?'passed':'failed',...details});if(!passed)failures++;rows++;};
   const step=x=>{current=name+'/'+x;};
   await scenario({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart});
   assert.deepEqual(fehler,[]);await ctx.close();ctx=null;
  }
  assert.equal(inspect(),frozen);
  write({at:now(),elapsedMs:Date.now()-start,rows,failures,end:frozen,exit:failures?1:0});if(failures)process.exitCode=1;
 }catch(e){console.error(current,e);write({at:now(),elapsedMs:Date.now()-start,current,rows,failures,error:e.message.slice(0,400),exit:2});process.exitCode=2;}
 finally{await ctx?.close();await browser?.close();server?.close();fs.closeSync(log);}
}
