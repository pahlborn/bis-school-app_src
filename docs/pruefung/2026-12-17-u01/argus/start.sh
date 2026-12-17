#!/bin/sh
# U01 · erste Anmeldung einer Lehrkraft über eine direkte Vorschau-URL aus der Kinderansicht.
set -eu
{
  sed '1,/^node --input/d; /^   await direct(a)/,$d; /^   await page.locator.*#adultBtn.*login/d; /^   await elternMenueAktion.*data-plang/d' "$(dirname "$0")/rollen.sh"
  cat <<'JS'
   const forbidden=async()=>page.evaluate(()=>{
     const q=s=>document.querySelector(s);
     return {
       task:!!q('#play [data-parent-task-preview]'),grade:!!q('#aboutBody [data-grade-score]'),subject:!!q('#pWhere [data-psubj]'),
       sheet:!!q('#aboutBody [data-psheetq]'),daily:!!q('#pDailyExplain,#dailyExplain'),help:!!q('#pExplainHelp,[data-manual-chapter=entdecken],[data-parent-manual=entdecken]')
     }
   });
   const play=page.locator('#play [data-parent-task-preview]');
   await go(a,'/vorschau/numbers');
   await login('adult',teacher);await flush();
   let x=await forbidden();
   check('school-first-login',!Object.values(x).some(Boolean),x);
   await elternMenueAktion(page,'[data-plang="'+lang+'"]');
   for(const path of ['/hilfe','/handbuch/entdecken','/vorschau/numbers']){
     await go(a,path);await flush();x=await forbidden();
     check('school'+path,!Object.values(x).some(Boolean),x);
   }
   await direct(b);await flush();
   await page.locator('#parent-quest-numbers [data-ppreview]').click();
   await play.waitFor();await flush();
   const note=await play.innerText();x=await forbidden();
   check('learning-preview',x.task&&!x.sheet&&!x.daily&&note.includes('Beta')&&!note.includes('Alpha'),x);
   await write(b,{grants:[{...grant(b),revokedAt:date(16).toISOString()}]});
   if(lang==='de')await page.goBack();else await page.locator('#play #quitBtn').click();
   await play.waitFor({state:'hidden'});await flush();
   x=await forbidden();
   const denied=await page.locator('#pRouteUnavailable').isVisible();
   check('revoked-during-preview',denied&&!Object.values(x).some(Boolean),{...x,denied});
   if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));await ctx.close()
 }
 if(index!==hash())throw Error('Quelle während der Prüfung verändert');
 console.log('checks',n,'gaps',errors,'page errors 0');
 if(errors)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
} | node --input-type=module
