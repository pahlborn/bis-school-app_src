import {newEvent} from './src/module/ereignisse.mjs';
import {derive} from './src/module/ableitung.mjs';
import {evProtokoll} from './src/module/lesen.mjs';
import bank from './tests/fixtures/ueh-r02.json' with {type:'json'};
const day='2026-12-18',id='2026-12-18-mxsxrpc0',t=Date.parse(day+'T12:00Z'),now=t+5000;
const e=(type,payload,i,device='d_01')=>newEvent({type,payload,author:type==='sheet_discarded'?'p_eltern':'p_kind',device,at:new Date(t+i).toISOString()});
const cr=(key,i,sh=id)=>e('sheet_created',{sheet:sh,day,no:i+1,writing:'en',items:[{q:bank.find(x=>x.id===key).q,res:null}]},i,i===0?'d_01':'d_02');
const del=i=>e('sheet_discarded',{sheet:id},i);
for(const [mode,extra] of [['old-discard',[del(1)]],['evicted',Array.from({length:8},(_,i)=>cr('08.1',i+1,'other'+i))],['together',[]],['other',[del(1)]]]){
 const a=cr('08.1',0,mode==='other'?'other':id);
 const b=cr('04.1',10);
 const input=[a,...extra,b,del(11)];
 const remaining=s=>s.sheets.filter(x=>x.id===id).map(x=>x.no);
 const reader=evProtokoll({laden:()=>[],speichern:()=>{},now:()=>now});
 for(const step of input){reader.stand();reader.schreiben(reader.liste().concat(step))}
 console.log(mode,JSON.stringify({before:remaining(derive(input.slice(0,-1),{now})),after:remaining(derive(input,{now})),incremental:remaining(reader.stand())}));
}
