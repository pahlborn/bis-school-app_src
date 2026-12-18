#!/bin/sh
# U01 · dieselben Konten, synchronisierte Ansicht und Tastenpfad ab Karte 1.
set -eu
{
  sed '1,/^node --input/d; /^   await direct(a)/,$d' "$(dirname "$0")/rollen.sh"
  cat <<'JS'
   await go(a);
   const target='#pGlance [data-pquest=numbers]',entry=page.locator(target).first();
   const preview='[data-ppreview=numbers]',open='#parent-quest-numbers[open]';
   const position=sel=>page.evaluate(sel=>{const el=document.querySelector(sel),f=document.activeElement;return {y:Math.round(scrollY),focus:f===el,focused:f?.id||f?.tagName,visible:!!(el&&el.offsetHeight),open:!!document.querySelector('#parent-quest-numbers[open]'),kid:document.querySelector('[data-selected-child]')?.dataset.selectedChild}},sel);
   const activate=async sel=>{
     const node=page.locator(sel).first();
     await node.waitFor({timeout:5000});
     await node.evaluate(e=>{e.scrollIntoView({block:'center',behavior:'instant'});e.focus({preventScroll:true})});
     await flush();const from=await position(sel);
     await page.keyboard.press('Enter');await flush();return from;
   };
   for(const action of ['history','quit']){
     await entry.waitFor({timeout:4000});
     const fromLink=await activate(target);
     await page.locator(open).waitFor({timeout:4000});
     const part=page.locator(open+' [data-part=data] > summary');
     if(await part.count()&&!(await part.evaluate(e=>e.parentElement.open)))await part.click();
     const before=await storage();
     const fromButton=await activate(preview);
     await page.locator('#play [data-parent-task-preview]').waitFor({timeout:4000});
     if(action==='history')await page.goBack();
     else await page.locator('#play #quitBtn').click();
     await page.locator('#pBack').waitFor({timeout:4000});await flush();
     const toButton=await position(preview);
     const dataOpen=!!await page.locator(open+' [data-part=data][open]').count();
     check(action+'-preview',toButton.focus&&toButton.visible&&toButton.kid===a&&toButton.open&&dataOpen&&Math.abs(toButton.y-fromButton.y)<=2,{fromButton,toButton,dataOpen});
     check(action+'-storage',(await storage())===before,{stable:(await storage())===before});
     if(action==='history')await page.goBack();else await page.locator('#pBack').click();
     await entry.waitFor({timeout:4000});await flush();
     const toLink=await position(target);
     check(action+'-glance',toLink.focus&&toLink.kid===a&&Math.abs(toLink.y-fromLink.y)<=2,{fromLink,toLink});
   }
   if(fehler.length)throw Error('page errors '+JSON.stringify(fehler));await ctx.close()
 }
 if(index!==hash())throw Error('Quelle während der Prüfung verändert');
 console.log('checks',n,'gaps',errors,'page errors 0');
 if(errors)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
} | node --input-type=module
