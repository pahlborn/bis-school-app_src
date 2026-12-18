// Invoke from the repository root as in Nachtrag.md. No network or user data.
import {derive as previous} from '../../../../app/src/module/ableitung.mjs';
import {createHash} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
const digest=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const s=await snap(ALT), upTo=Date.parse(s.payload.upTo);
for(const [wo,ms] of [['mitten drin',upTo-30*DAY_MS],['genau auf upTo',upTo],['ganz am Anfang',T0-1]]){
  const L=answerAt(ms,'offline-'+wo.length),alle=[...FAM,L],s2=await snap([...alle,s],NOW+DAY_MS);
  const spaeter=familie(77,200,Date.parse(FAM[FAM.length-1].at)+60000);
  const known=new Set(alle.filter(e=>e.type==='sheet_created').map(e=>e.payload.sheet));
  const later=spaeter.filter(e=>e.type==='sheet_created').map(e=>e.payload.sheet);
  const withLog=run([...alle,...spaeter]),withBase=await stateFrom([...alle,...spaeter],s2,{now:NOW+30*DAY_MS});
  const isolated=await stateFrom(spaeter,s2,{now:NOW+30*DAY_MS});
  const old=previous([...alle,...spaeter],{now:NOW});
  assert.deepEqual(withBase.state,withLog);
  assert.deepEqual(old,isolated.state);
  assert.notDeepEqual(withLog,isolated.state);
  const types=spaeter.filter(e=>e.type.startsWith('sheet_')).reduce((t,e)=>(t[e.type]=(t[e.type]||0)+1,t),{});
  console.log(wo,JSON.stringify({input:digest([...alle,...spaeter]),types,prior:later.filter(id=>known.has(id)).length,kept:s2.payload.state.sheets.filter(sh=>later.includes(sh.id)).length,previous:digest(old),isolated:digest(isolated.state),history:digest(withLog),snapshotAndHistory:digest(withBase.state),differences:Object.keys(old).filter(k=>!isDeepStrictEqual(old[k],withLog[k]))}));
}
