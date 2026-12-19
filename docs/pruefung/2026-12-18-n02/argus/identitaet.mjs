// N02 · V1 keys, ambiguous display codes, preservation of earlier scores.
import {assert,mod,oldMod,base,now,baseline,a,r,cases,vm,valid,key,event,derive,oldDerive,emit} from './basis.mjs';
const day='2026-12-18',id='2026-12-18-mxsxrpc0',slot=id+':0';
const sheet=(q,i,key=id)=>({id:key,no:i,day,writing:'en',items:[{q,res:null}]});
const created=q=>event('sheet_created',{sheet:id,day,no:1,writing:'en',items:[{q,res:null}]});
const result=(qid,res='no',ms=2)=>event('sheet_result',{sheet:id,index:0,res,day,qid},ms);
const t=vm(),g=t.g;
const counts={};
for(const c of cases)for(const q of [c.q,c.q2].filter(Boolean)){
 const qid=g('qId')(q),start=created(q),right=result(qid,'ok',1);
 const good=valid([start,right]),bad=valid([...good,result('different|'+qid)]),s=derive(good,{now}),wrong=derive(bad,{now});
 assert.equal(s.sheets[0].items[0].res,'ok');assert.equal(s.attempts.length,1);
 assert.deepEqual(s,oldDerive(good,{now}));
 if(!baseline)assert.deepEqual(wrong,s);
 counts[q.kind]=(counts[q.kind]||0)+1;
}
emit('canonical',{counts});
for(const dueId of [undefined,'opaque-legacy']){
 const q={...a,...(dueId?{dueId}:{})};
 const events=valid([created(q),result(dueId??'opaque-short-v1')]);
 const s=derive(events,{now});assert.equal(s.sheets[0].items[0].res,'no');assert.equal(s.attempts.length,1);
 emit('opaque',{dueId:dueId??null,readable:true});
}
for(const bauart of ['live','test'])for(const kind of ['newSameLabel','newDistinct','legacySameLabel','legacyDistinct']){
 const modern=kind.startsWith('new'),duplicate=kind.endsWith('SameLabel');
 const set=[sheet(a,1,modern?'s-11111111'+'a'.repeat(24):id),
            sheet(r,duplicate?1:2,modern?'s-11111111'+'b'.repeat(24):id+'x')];
 const u=vm(bauart,476,0,{bq2_sheets:JSON.stringify(set)});
 const visible=u.g('waitingSheets')().length;
 const warning=u.g('sheetsPageHTML')().includes('data-sheet-conflict');
 u.g('startSheetRound')(set[1].id);
 const opened=u.g('state').round?.[0]?.world||'-';
 emit('label',{bauart,kind,visible,warning,opened});
 if(!baseline){assert.equal(visible,duplicate?0:2);assert.equal(warning,duplicate);assert.equal(opened,duplicate?'-':'round');}
}
console.log('end',new Date().toISOString());
