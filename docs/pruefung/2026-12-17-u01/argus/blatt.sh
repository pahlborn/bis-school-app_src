#!/bin/sh
# U01 · tatsächliche Übungsblattvorschau, Rücksprung und Zweitkind.
set -eu
{
  sed '1,/^node --input/d; /^   await direct(a)/,$d' "$(dirname "$0")/rollen.sh"
  cat <<'JS'
   for(const k of [a,b]){
     await direct(k);await flush();
     const button=page.locator('#parent-quest-numbers [data-psheetq=numbers]');
     await button.waitFor();
     await button.evaluate(e=>{e.scrollIntoView({block:'center',behavior:'instant'});e.focus({preventScroll:true})});
     await flush();
     const before=await page.evaluate(()=>Math.round(scrollY));
     await page.keyboard.press('Enter');await page.locator('#sheetDlg[open]').waitFor();await flush();
     const text=await page.locator('#printArea').innerText();
     const sheet={hasContent:text.length>20,otherKid:text.includes(k===a?'Beta':'Alpha')};
     check(k+'-sheet-content',sheet.hasContent&&!sheet.otherKid,sheet);
     if(k===a)await page.locator('#sheetClose').click();else await page.keyboard.press('Escape');
     await page.locator('#sheetDlg[open]').waitFor({state:'detached'});await flush();
     const x=await page.evaluate(()=>({kid:document.querySelector('[data-selected-child]')?.dataset.selectedChild,focused:document.activeElement?.dataset?.psheetq,open:!!document.querySelector('#parent-quest-numbers[open]'),after:Math.round(scrollY)}));
     check(k+'-sheet-return',x.kid===k&&x.focused==='numbers'&&x.open&&Math.abs(before-x.after)<=2,{before,...x});
   }
   if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));await ctx.close()
 }
 if(index!==hash())throw Error('Quelle während der Prüfung verändert');
 console.log('checks',n,'gaps',errors,'page errors 0');
 if(errors)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
} | node --input-type=module
