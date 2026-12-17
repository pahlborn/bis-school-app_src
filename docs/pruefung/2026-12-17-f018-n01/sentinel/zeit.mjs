// Externe Sentinel-Prüfung an rein synthetischen Konten, ohne Änderung am Produkt.
import {resolve} from 'node:path';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const [base,pin,folder]=process.argv.slice(2),root=resolve(base),out=resolve(folder);
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const sha=f=>createHash('sha256').update(readFileSync(f)).digest('hex');
const status=()=>({head:git('rev-parse','HEAD'),sha:sha(resolve(root,'index.html')),tracked:git('status','--porcelain','--untracked-files=no')});
const start=Date.now(),meta={start:new Date(start).toISOString(),node:process.version,script:sha(process.argv[1]),before:status(),rows:[]};
assert.equal(meta.before.sha,pin);mkdirSync(out);
const {evidenceFixture}=await import(resolve(root,'tests/eltern-styleguide-teil1-hilfen.mjs'));
const {elternMenueAktion}=await import(resolve(root,'tests/app-hilfen.mjs'));
meta.playwright=createRequire(resolve(root,'tests/app-hilfen.mjs'))('playwright/package.json').version;
const tasks=[{day:'2026-12-12',area:'math',std:{'M-N1':'C'},quests:['numbers'],title:'Synthetic school evaluation',good:{de:'Synthetische Quelle',en:'Synthetic source'}}];
const days=['2026-12-10','2026-11-25','2026-11-24'];
const date=(day,lang)=>new Intl.DateTimeFormat(lang==='de'?'de-DE':'en-US',{day:lang==='de'?'2-digit':'numeric',month:lang==='de'?'2-digit':'short',year:'numeric',timeZone:'UTC'}).format(new Date(day));
const clean=[];
try{
 const {page:p,gapsKey,errors}=await evidenceFixture({after:f=>clean.push(f)},390,{tasks});
 meta.browser=p.context().browser().version();
 await p.clock.setFixedTime(new Date('2026-12-16T12:00Z'));
 const card=p.locator('#parent-quest-numbers');
 for(const lang of ['de','en']){
  if(lang==='en')await elternMenueAktion(p,'.phdr [data-plang="en"]');
  for(const [i,day] of days.entries()){
   const id='A'+(i+1)+'-'+lang;
   const data={name:'Nola',ev:{numbers:Array.from({length:6},()=>[day,2,1,true])},
    attempts:Array.from({length:6},(_,n)=>({day,level:2,ok:true,skill:'numbers',attempt:1,qid:'synthetic-'+n,help:false})),
    gaps:{closed:{},hold:{},active:'M-N1',journey:{}}};
   await p.evaluate(({prefix,data})=>{for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v))},{prefix:gapsKey.slice(0,-4),data});
   await p.locator('[data-psubj=maths]').click();
   await card.locator(':scope > summary').press('Enter');
   const seen=await card.evaluate(e=>({text:e.innerText.replace(/\s+/g,' '),moons:e.querySelectorAll('[data-moon]').length,expanded:e.querySelectorAll('details[open]').length}));
   const a=seen.text.indexOf(date(day,lang)),b=seen.text.indexOf(date(tasks[0].day,lang));
   const checks={datedOrder:a>=0&&b>a,levels:seen.text.includes('(M)')&&seen.text.includes('(C)'),pause:seen.moons===Number(i===2),results:/6 (von|of) 6|alle? 6/.test(seen.text)&&/100\s*%/.test(seen.text),closed:seen.expanded===0};
   const row={id,day,checks,seen,pass:Object.values(checks).every(Boolean)};
   meta.rows.push(row);console.log(JSON.stringify(row));
   await card.screenshot({path:resolve(out,id+'.png')});
   await p.locator('#pBack').click();await p.locator('[data-psubj=maths]').waitFor();
  }
 }
 meta.errors=errors.length;
}finally{
 while(clean.length)await clean.pop()();
 meta.after=status();meta.durationMs=Date.now()-start;
 process.exitCode=(meta.rows.length!==6||meta.errors!==0||meta.rows.some(x=>!x.pass)||meta.before.sha!==meta.after.sha)?1:0;
 writeFileSync(resolve(out,'zeit.json'),JSON.stringify({...meta,exit:process.exitCode},null,2)+'\n');
}
