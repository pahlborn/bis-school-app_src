#!/bin/sh
# U01 · Berechtigung erlischt zwischen Anzeige und Nutzung einer bestehenden Themenkarte.
set -eu
{
  sed '1,/^node --input/d; /^   await direct(a)/,$d' "$(dirname "$0")/rollen.sh"
  cat <<'JS'
   await elternMenueAktion(page,'#parentClose');
   await page.locator('#adultBtn').click();await login('adult',teacher);
   await elternMenueAktion(page,'[data-plang="'+lang+'"]');
   const preview=page.locator('#parent-quest-numbers [data-ppreview=numbers]');
   const play=page.locator('#play [data-parent-task-preview]');
   for(const action of ['revoked','expired']){
     await page.clock.setFixedTime(date(16));await write(b,{grants:[grant(b)]});
     await go(a);await direct(b);await flush();
     await preview.waitFor({timeout:3000});await preview.focus();
     if(action==='revoked')await write(b,{grants:[{...grant(b),revokedAt:date(16).toISOString()}]});
     else await page.clock.setFixedTime(date(19));
     await page.keyboard.press('Enter');await flush();
     const played=await play.isVisible(),card=await page.locator('#parent-quest-numbers').isVisible();
     check(action+'-at-click',!played,{played,card});
     if(played){await page.locator('#play #quitBtn').click();await flush()}
     await go(b,'/vorschau/numbers');await flush();
     const denied=await page.locator('#pRouteUnavailable').isVisible(),directPlay=await play.isVisible();
     check(action+'-url',denied&&!directPlay,{denied,directPlay});
   }
   if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));await ctx.close()
 }
 if(index!==hash())throw Error('Quelle während der Prüfung verändert');
 console.log('checks',n,'gaps',errors,'page errors 0');
 if(errors)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
} | node --input-type=module
