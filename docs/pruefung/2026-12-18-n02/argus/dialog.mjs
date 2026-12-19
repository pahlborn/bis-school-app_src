// Kontrollierter Zustandswechsel in der Bestätigung. Zweiter Speicherstand wird als Testeingabe gesetzt.
import {assert,vm,a,r,emit} from './basis.mjs';
const day='2026-12-18',id='2026-12-18-mxsxrpc0';
const sheet=(q,i,key=id)=>({id:key,no:i,day,writing:'en',items:[{q,res:null}]});
const one=sheet(a,1);
for(const bauart of ['live','test'])for(const kind of ['normal','added','duplicate','replacement']){
 const t=vm(bauart,474,0,{bq2_sheets:JSON.stringify([one])},false,{seite:true});
 let called=false;
 const before=kind==='normal'?[one]:kind==='added'?[one,sheet(r,2,id+'b')]:kind==='duplicate'?[one,sheet(r,2)]:[sheet(r,2)];
 t.app.ctx.confirm=()=>{called=true;t.app.setzen('bq2_sheets',before);return true;};
 t.g('parentAccess=true;');t.g('discardSheet')(id);
 assert(called);const after=Array.from(t.get('sheets'),s=>s.items[0].q.world);
 const expected={normal:[],added:['round'],duplicate:['numbers','round'],replacement:['round']}[kind];
 emit('confirm',{bauart,kind,after,expected,ok:JSON.stringify(expected)===JSON.stringify(after)});
}
console.log('end',new Date().toISOString());
