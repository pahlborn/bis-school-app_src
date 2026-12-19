import {run,a,p,sha} from './qa.mjs';
await run(['focus'],async({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart})=>{
 await login(a);
 await put(a,{focusMode:'manual',focusManual:['numbers']});
 for(let i=0;i<2;i++){
  await page.evaluate(i=>{let s=477+i;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)},i);
  await el('#sheetBtn').click();await el('#sheetClose').click();
 }
 const original=(await read()).sheets;
 await login(p);await select(a);await parentSheets();
 const cdp=await ctx.newCDPSession(page);
 const dialog=el('#discardSheetDlg[open]'),target=el('#pPracticeSheets .psheet').filter({has:el('summary strong').filter({hasText:/ 2 ·/})});
 const button=target.locator('[data-discard]'),code=original[1].id.slice(2,10).toUpperCase();
 for(const lang of ['en','de']){
   await locale(lang);await page.setViewportSize({width:lang==='de'?320:820,height:840});
   const label=await target.locator('summary strong').innerText();
   for(const action of ['escape','cancel']){
     step(lang+'-'+action);
     await button.press('Enter');await dialog.waitFor();
     const open=await dialog.evaluate(d=>{
       const r=d.getBoundingClientRect();
       return {left:r.left,right:innerWidth-r.right,hOverflow:d.scrollWidth-d.clientWidth,
        initial:document.activeElement?.hasAttribute('data-cancel-discard'),title:d.querySelector('h2').innerText,dialogText:d.innerText};
     });
     if(action==='escape'){
       const {nodes}=await cdp.send('Accessibility.getFullAXTree');
       const boxes=nodes.filter(x=>!x.ignored&&x.role.value==='dialog');
       const ax=boxes[0],name=ax?.name?.value,desc=ax?.description?.value||'',localeAttr=await dialog.getAttribute('lang');
       const expected=label+' '+(lang==='de'?'Es zählt dann einfach nicht.':'It simply won’t count.');
       const passed=boxes.length===1&&name===(lang==='de'?'Dieses Blatt verwerfen?':'Discard this sheet?')&&desc===expected&&localeAttr===(lang==='de'?'de':'en-US');
       record('AX-'+lang,passed,{count:boxes.length,name,desc,expected,localeAttr});
     }
     const image=action==='escape'?await shot(lang,dialog):null;
     if(action==='escape')await page.keyboard.press('Escape');
     else await dialog.locator('[data-cancel-discard]').press('Enter');
     await dialog.waitFor({state:'hidden'});
     const focused=await button.evaluate(x=>document.activeElement===x);
     record(action+'-'+lang,open.initial&&open.dialogText.includes(label)&&open.dialogText.includes(code)&&open.hOverflow<=1&&open.left>=0&&open.right>=0&&focused&&sha((await read()).sheets)===sha(original),{lang,label,focused,open,image});
   }
 }
 step('accept');
 await button.press('Enter');await dialog.locator('[data-confirm-discard]').press('Enter');
 await button.waitFor({state:'detached'});
 const focus=await page.evaluate(()=>document.activeElement===document.querySelector('#pPracticeSheets h2'));
 const remaining=(await read()).sheets;
 record('accept',focus&&sha(remaining)===sha([original[0]]),{focus,remaining:remaining.map(x=>x.no)});
});
