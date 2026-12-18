#!/bin/sh
# U01 · alter Themenlink, Eintrag im Verlauf, wiederholte Vorschau und Fristablauf.
set -eu
{
  sed '1,/^node --input/d; /^   await direct(a)/,$d' "$(dirname "$0")/rollen.sh"
  cat <<'JS'
   await elternMenueAktion(page,'#parentClose');
   await write(a,{grants:[{...grant(a),scope:['learning']}]});
   await write(b,{grants:[{...grant(b),until:'2026-12-22'}]});
   await page.locator('#adultBtn').click();await login('adult',teacher);
   await elternMenueAktion(page,'[data-plang="'+lang+'"]');
   await go(a);
   const legacy='#eltern/fach/maths/numbers';
   await page.evaluate(h=>location.hash=h,legacy);await flush();
   const button=page.locator('#parent-quest-numbers [data-ppreview=numbers]');
   const play=page.locator('#play [data-parent-task-preview]');
   await button.waitFor({timeout:15000});await button.focus();await page.keyboard.press('Enter');
   await play.waitFor();await page.goBack();await flush();
   const state=()=>page.evaluate(()=>({
     legacy:location.hash==='#eltern/fach/maths/numbers',kid:document.querySelector('[data-selected-child]')?.dataset.selectedChild,
     focus:document.activeElement?.id,card:!!document.querySelector('[data-parent-quest][open]'),
     grade:!!document.querySelector('#aboutBody [data-grade-score]'),play:!!document.querySelector('#play [data-parent-task-preview]'),
     denied:!!document.querySelector('#pRouteUnavailable'),sheet:!!document.querySelector('#aboutBody [data-psheetq]')
   }));
   let x=await state();
   check('valid-return',x.legacy&&x.kid===a&&x.focus==='pPreview-numbers'&&x.grade&&x.card&&!x.sheet&&!x.play,x);
   await page.goForward();await play.waitFor();await flush();x=await state();
   check('forward-valid',x.play&&!x.sheet&&/Alpha/.test(await play.innerText()),x);
   await page.clock.setFixedTime(date(19));
   if(lang==='de')await page.goBack();else await page.locator('#play #quitBtn').click();
   await page.waitForURL(url=>url.hash===legacy);await flush();x=await state();
   check('expired-return',x.legacy&&x.denied&&!x.play&&!x.grade&&!x.card&&!x.sheet&&x.focus==='pRouteUnavailable',x);
   await page.goForward();await flush();x=await state();
   check('expired-forward',x.denied&&!x.play&&!x.grade&&!x.card&&!x.sheet,x);
   await direct(b);await flush();x=await state();
   check('explicit-B',x.kid===b&&x.grade&&x.card&&!x.sheet&&!x.play&&/Beta/.test(await page.locator('#parent-quest-numbers [data-grade-score]').innerText()),x);
   if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));
   await ctx.close()
 }
 if(index!==hash())throw Error('Quelle während der Prüfung verändert');
 console.log('checks',n,'gaps',errors,'page errors 0');
 if(errors)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
} | node --input-type=module
