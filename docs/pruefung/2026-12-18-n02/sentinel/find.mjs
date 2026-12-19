import {run,a,p,clock,sha,load} from './qa.mjs';
await run(['sample'],async({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart})=>{
 await login(a);
 await put(a,{focusMode:'manual',focusManual:['numbers']});await ctx.setOffline(true);
 for(const seed of [476,477]){
   await page.evaluate(seed=>{let s=seed;Math.random=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;}},seed);
   await page.clock.setFixedTime(new Date(clock+seed));await el('#sheetBtn').click();await el('#sheetClose').click();
   const x=await read();console.log(seed,x.sheets.at(-1).items.map(it=>[it.q.prompt,it.q.options]).slice(0,2),x.events?.map(e=>[e.type,e.device]));
 }
});
