#!/bin/sh
# U01 · alter Themenlink ohne Kindparameter, zweite Lernfreigabe bleibt aktiv.
set -eu
{
  sed '1,/^node --input/d; /^   await direct(a)/,$d' "$(dirname "$0")/rollen.sh"
  cat <<'JS'
   await elternMenueAktion(page,'#parentClose');
   await write(a,{grants:[{...grant(a),scope:['learning']}]});
   await page.locator('#adultBtn').click();await login('adult',teacher);
   await elternMenueAktion(page,'[data-plang="'+lang+'"]');
   await go(a);await page.evaluate(()=>location.hash='#eltern/fach/maths/numbers');await flush();
   const preview=page.locator('#parent-quest-numbers [data-ppreview=numbers]');
   await preview.waitFor({timeout:15000});
   const kid=await page.locator('[data-selected-child]').getAttribute('data-selected-child');
   const key=kid===a?a:b;
   const before=await page.evaluate(()=>({hash:location.hash,card:document.querySelector('#parent-quest-numbers [data-grade-score]')?.innerText}));
   check('direct-without-id',kid===a&&before.hash==='#eltern/fach/maths/numbers'&&/Alpha/.test(before.card),{kid,...before});
   await preview.focus();
   await write(key,{grants:[{...grant(key),scope:['learning'],revokedAt:date(16).toISOString()}]});
   await page.keyboard.press('Enter');await flush();
   const play=page.locator('#play [data-parent-task-preview]'),played=await play.isVisible();
   const after=await page.evaluate(({a,b})=>({target:new URLSearchParams(location.hash.split('?')[1]).get('kind')===b?'B':(location.hash.includes(a)?'A':'-'),note:document.querySelector('#play #parentPreviewNote')?.textContent,unavailable:!!document.querySelector('#pRouteUnavailable')}),{a:id(a),b:id(b)});
   check('revoked-no-id',!played,{played,...after});
   if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));await ctx.close()
 }
 if(index!==hash())throw Error('Quelle während der Prüfung verändert');
 console.log('checks',n,'gaps',errors,'page errors 0');
 if(errors)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
} | node --input-type=module
