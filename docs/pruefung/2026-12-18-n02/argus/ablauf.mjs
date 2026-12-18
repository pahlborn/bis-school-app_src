// N02 · T01/T02/T04/T05. Vorher und nachher dieselben Eingaben.
import {assert,base,now,baseline,a,b,r,vm,valid,key,emit} from './basis.mjs';
let failed=0;
function observe(id,data,expected){
 if(!expected)failed++;
 emit(id,{...data,ok:expected});
}
const oldid='2026-12-18-mxsxrpc0',day='2026-12-18';
const payload=qs=>qs.map((q,i)=>({id:oldid,no:i+1,day,writing:'en',items:[{q:structuredClone(q),res:null}]}));
const loaded=(bauart,qs)=>vm(bauart,474,0,{bq2_sheets:JSON.stringify(payload(qs))},false,{seite:true});
const discard=(t,id)=>{t.app.ctx.confirm=()=>true;t.g('parentAccess=true');t.g('discardSheet')(id);};
const compact=t=>({sheets:t.get('sheets').length,items:Array.from(t.get('sheets'),s=>s.items[0].q.world+':'+(s.items[0].res||'-')),
 due:Array.from(t.get('due'),d=>d.q.world),attempts:t.get('attempts').length});
for(const bauart of ['live','test']){
 for(const delay of [0,1]){
  const t=vm(bauart),s1=t.g('buildSheet')(['numbers']);
  await t.uhr.vor(delay);const s2=t.g('buildSheet')(['round']);
  const ids=new Set([s1.id,s2.id]).size;
  t.g('startSheetRound')(s2.id);const opened=t.g('state').round[0]?.world;
  if(opened)t.g('showWorked')();
  const c=compact(t);
  const target=t.get('sheets').find(s=>s.id===s2.id);
  observe('select',{bauart,delay,ids,opened,...c},ids===2&&opened==='round'&&c.items.join(',')==='numbers:-,round:no'&&
    c.due.join(',')==='round'&&c.attempts===1&&target.items[0].rec.due===key(s2.items[0].q)&&t.get('attempts')[0].sheet===s2.id+':0');
  if(bauart==='test')valid(t.events());
  const u=vm(bauart,474,0,{},false,{seite:true}),u1=u.g('buildSheet')(['numbers']);await u.uhr.vor(delay);
  const u2=u.g('buildSheet')(['round']);discard(u,u2.id);
  const d=compact(u);
  observe('discard',{bauart,delay,...d},d.items.join(',')==='numbers:-'&&u.get('sheets')[0].id===u1.id);
  if(bauart==='test')valid(u.events());
 }
 for(const qs of [[a],[a,r],[a,a]])for(const action of ['open','write','discard']){
  const t=loaded(bauart,qs),kind=qs.length===1?'unique':qs[1]===a?'duplicate-same':'duplicate-other';
  const n=t.get('sheets').length;
  const before=JSON.stringify(compact(t));
  let opened;
  if(action==='open'){t.g('startSheetRound')(oldid);opened=t.g('state').round?.[0]?.world||'-';}
  if(action==='write')t.g('sheetResult')(oldid,0,'no');
  if(action==='discard')discard(t,oldid);
  const c=compact(t);
  const ok=qs.length===1?
    (action==='open'?opened==='numbers':action==='write'?c.items.join(',')==='numbers:no'&&c.attempts===1&&c.due.join(',')==='numbers':c.sheets===0):
    before===JSON.stringify(c)&&(!opened||opened==='-');
  observe('legacy',{bauart,kind,action,n,opened,...c},ok);
 }
 for(const q of [a,b,r])for(const delay of [0,1]){
  const t=vm(bauart);t.answer(a,'89');t.prepare(q);
  const trace=[],held=q===a?'-':'89',lost=q===r?'89':'-';
  let ok=true;
  const sample=i=>{
   const ss=t.get('sheets'),original=ss.some(s=>s.id==='argus');
   const expected=i<8?held:lost,ans=t.first('en');
   assert.equal(t.first('de'),ans);
   ok&&=original===(i<8)&&ss.length===Math.min(i+1,8)&&new Set(ss.map(s=>s.id)).size===ss.length&&ans===expected;
   trace.push([i,ss.length,+original,ans]);
  };
  sample(0);
  for(let i=1;i<=8;i++){await t.uhr.vor(delay);t.g('buildSheet')(['round']);if(i>=7)sample(i);}
  t.answer(a,'87');
  const fresh=t.first('en');assert.equal(t.first('de'),fresh);
  observe('eviction',{bauart,task:q===a?'08.1':q===b?'04.1':'round',delay,trace,fresh},ok&&fresh==='87');
 }
}
console.log('end',new Date().toISOString(),'observed deviations',failed);
if(!baseline&&failed)process.exitCode=1;
