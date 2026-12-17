#!/bin/sh
# I01 · ergänzende Konsolenprobe mit synthetischen lokalen Daten.
set -eu
node --input-type=module <<'JS'
import {appServer,appOeffnen,browserStarten,elternOeffnen,elternMenueAktion} from './tests/app-hilfen.mjs';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const browser=await browserStarten(),server=await appServer({bauart:'live'});
const index=createHash('sha256').update(readFileSync('index.html')).digest('hex');
console.log('index',index,'Chromium',browser.version());
const ledger={version:1,secure:['numbers','round','combos'],extending:['round'],
 secureSince:{numbers:'2026-11-29',round:'2026-11-20'},extendingSince:{round:'2026-11-30'}};
const rows=bits=>[...bits].map(x=>['2026-12-10',2,Number(x),x==='1']);
const ev={numbers:rows('110011'),round:rows('110011'),combos:rows('010101'),wordprob:rows('110')};
let gaps=0,n=0;
try{
 for(const [width,lang,colorScheme,font] of [[320,'de','light',100],[320,'en','dark',150],[768,'de','dark',150],[1280,'en','light',100]]){
  const {ctx,page,fehler}=await appOeffnen(browser,server.url,{viewport:{width,height:900},colorScheme,zeit:'2026-12-16T12:00Z'});
  await page.evaluate(({ev,ledger,font})=>{
    localStorage.setItem('bq2_treeLedger',JSON.stringify(ledger));localStorage.setItem('bq2_ev',JSON.stringify(ev));
    if(font!==100)document.documentElement.style.setProperty('font-size',font+'%','important');
  },{ev,ledger,font});
  await elternOeffnen(page);await elternMenueAktion(page,'.phdr [data-plang="'+lang+'"]');
  await page.locator('[data-psubj=maths]').click();
  for(const [key,kind,date] of [['numbers','secure',lang==='de'?'29.11.2026':'Nov 29, 2026'],['round','extending',lang==='de'?'30.11.2026':'Nov 30, 2026'],['combos','secure',''],['wordprob','growing',''],['detective','new','']]){
   const card=page.locator('#parent-quest-'+key),summary=card.locator(':scope > summary'),badge=card.locator('.pqmilestone');
   const closed=await badge.isVisible();
   await summary.press('Enter');
   const v=await card.evaluate(e=>{
     const mark=e.querySelector('.pqmilestone'),box=mark.getBoundingClientRect(),history=e.querySelector('.qh-history');
     return {current:e.querySelector('summary .pmark')?.textContent||'',kind:mark.classList[1],
       visible:mark.checkVisibility()&&box.height>0,caption:mark.textContent.trim(),
       bounded:box.left>=0&&box.right<=innerWidth+.01&&box.bottom<=history.getBoundingClientRect().top+.01,
       rootSize:getComputedStyle(document.documentElement).fontSize,focusVisible:!!e.querySelector('.phead .focus')?.checkVisibility()};
   });
   await summary.press('Enter');
   const retained=['secure','extending'].includes(kind);
   const ok=!closed&&!await badge.isVisible()&&v.kind===kind&&!v.focusVisible&&v.visible===retained
    &&(!retained||v.bounded&&v.current==='C'&&(date?v.caption.includes(date):!/seit|since|2026/.test(v.caption)));
   n++;if(!ok)gaps++;
   console.log(width,lang,colorScheme,font,key,ok?'OK':'GAP',JSON.stringify(v));
  }
  if(fehler.length)throw Error(JSON.stringify(fehler));
  await ctx.close();
 }
 console.log('checks',n,'gaps',gaps);
 if(gaps)process.exitCode=1;
}finally{await browser.close();server.close()}
JS
