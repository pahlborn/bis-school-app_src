import {readFileSync,appendFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const [repo,sha,id]=process.argv.slice(2);
const file=id+'.jsonl';
if(existsSync(file))throw Error('Lauf-ID vergeben');
export const record=(key,data)=>appendFileSync(file,JSON.stringify({UTC:new Date().toISOString(),key,data})+'\n');
const src=readFileSync(repo+'/index.html','utf8');
const digest=text=>createHash('sha256').update(text).digest('hex');
const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8'}).trim();
const actual=git('rev-parse','HEAD');
const files=['index.html','docs/konzept/textleitlinie.md','docs/konzept/leitbild.md','docs/konzept/handbuch-notizen.md','tests/paket-s-teil3-schritt1-hilfen.mjs','tests/app-hilfen.mjs','tests/lieferung6-e1-hilfen.mjs','tests/paket3-schritt2-hilfen.mjs'];
const checked=()=>Object.fromEntries(files.map(path=>[path,digest(path.startsWith('docs/')?execFileSync('git',['show',sha+':'+path],{cwd:repo}):readFileSync(repo+'/'+path))]));
const before=checked();
const valid=()=>before['index.html']==='9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5'&&sha===actual&&git('rev-parse','HEAD')===sha&&git('diff','--name-only','HEAD','--','index.html','src','styleguide','werkzeug',...files.slice(1))===''&&JSON.stringify(checked())===JSON.stringify(before);
record('Quellstand',{sha,actual,appVersion:JSON.parse(readFileSync(repo+'/package.json')).version,Node:process.version,before,script:digest(readFileSync(process.argv[1])),basis:digest(readFileSync(import.meta.filename)),valid:valid(),data:'Synthetic Child, parent, local encrypted transport, UTC. No real accounts.'});
if(!valid())throw Error('Unpassende Revision');
export const {styledFixture}=await import(repo+'/tests/paket-s-teil3-schritt1-hilfen.mjs');
export const {actualSync,actualRejection}=await import(repo+'/tests/lieferung6-e1-hilfen.mjs');
export const {elternMenueAktion,elternSeite}=await import(repo+'/tests/app-hilfen.mjs');
const source=src.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__lexaDeny=()=>{const id=state.routeKidId;if(!id||!parentKidAccess(id))throw Error("no allowed child route");const original=parentKidAccess;parentKidAccess=key=>key===id?null:original(key);window.__lexaReset=()=>{parentKidAccess=original;};};window.__lexa=()=>({lang:PL(),idle:!kontoLauf,stand:kontoStatus.stand,error:kontoStatus.fehler,last:kontoStatus.letzter,limit:kontoStatus.wartenBis,notice:parentLoadNotice?.state||null,actor:kontoIch()?.art,confirmedChild:kontoVerb(kontoIch()).kinder.some(c=>c.id===window.__step2.selectedId()),child:viewedKid(),answers:store.get("answers",[]).length,unread:scopedRejectionCount(true),now:Date.now(),report:Object.values(kontoBericht?.bericht?.bereiche||{}).map(b=>[b.ok,b.vollstaendig,b.verworfen?.length||0]).sort()});})();</script>`);
export async function inspect(lang,fn) {
 const cleanup=[],t={after:f=>cleanup.push(f),diagnostic:msg=>record('fixture-diagnostic',String(msg).replace(/https?:\S+/g,'URL').slice(0,200))};
 let p,stage='setup';
 try{
  const f=await styledFixture(t,{source,contextOptions:{locale:lang==='en'?'en-US':'de-DE',timezoneId:'UTC'}});
  p=f.page;await f.K.ctx.close();record('Browser',{lang,version:p.context().browser().version(),setupErrors:f.errors.length});
  const go=s=>{stage=s;};
  go('language');await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  await p.waitForFunction(lang=>window.__lexa().lang===lang,lang);
  go('confirmed initial sync');
  await p.clock.setFixedTime(new Date('2026-12-18T18:04:00Z'));
  await actualSync(p);
  await p.waitForFunction(()=>{const s=window.__lexa();return s.idle&&s.stand==='bestaetigt'&&s.actor==='parent'&&s.confirmedChild&&s.last===s.now;},null,{timeout:5000});
  record('confirmed',await p.evaluate(()=>window.__lexa()));
  await fn({p,f,go,lang,id});
  record('Laufende',{lang,errors:f.errors.length,valid:valid()});
  if(f.errors.length||!valid())process.exitCode=1;
 }catch(e){
  const summary={lang,stage,type:e.name,error:e.message.replace(/https?:\S+/g,'URL').slice(0,450)};
  if(p&&!p.isClosed())summary.page=await p.evaluate(()=>({hash:location.hash.split('?')[0],sync:document.querySelector('#kSync')?.innerText,notice:document.querySelector('[data-parent-load-notice]')?.innerText,focus:document.activeElement?.id}));
  record('Erstfehler',summary);process.exitCode=1;
 }finally{for(const f of cleanup.reverse())await f();}
}
export async function state(p,key) {
 const data=await p.evaluate(()=>{
  const q=s=>document.querySelector(s),t=s=>q(s)?.innerText||null;
  return {...window.__lexa(),route:location.hash.split('?')[0],sync:t('[data-sync-line]'),message:t('[data-parent-load-notice]'),action:t('[data-parent-load-retry]'),link1:q('[data-parent-load-help]')?.hash,link2:q('[data-sync-details]')?.hash,focus:document.activeElement?.id||document.activeElement?.tagName,article:t('[data-issue][open]'),ack:t('[data-sync-ack]'),rows:document.querySelectorAll('[data-sync-current]').length,technical:document.querySelectorAll('[data-sync-history],.pdiag dd').length};
 });
 record(key,data);return data;
}
