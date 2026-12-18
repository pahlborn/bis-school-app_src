// Externe U01-Sichtprüfung in Anlehnung an die I01-Prüfung, lokales synthetisches Profil ohne Schulkonto.
import {resolve} from 'node:path';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const [base,commit,pin,folder]=process.argv.slice(2),root=resolve(base),out=resolve(folder);
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const sha=f=>createHash('sha256').update(readFileSync(f)).digest('hex');
const status=()=>({head:git('rev-parse','HEAD'),sha:sha(resolve(root,'index.html')),css:sha(resolve(root,'styleguide/bausteine.css')),tracked:git('status','--porcelain','--untracked-files=no')});
const start=Date.now(),before=status(),record={start:new Date(start).toISOString(),before,script:sha(process.argv[1]),node:process.version,rows:[]};
assert.equal(before.head,commit);
assert.equal(before.sha,pin);
assert.equal(before.tracked,'');mkdirSync(out);
const A=await import(resolve(root,'tests/app-hilfen.mjs')),server=await A.appServer(),browser=await A.browserStarten();record.browser=browser.version();
const ledger={version:1,secure:['round','combos','wordprob'],extending:['round'],secureSince:{round:'2026-11-29',combos:'2026-11-28'},extendingSince:{round:'2026-11-30'}};
let phase;
try{
 for(const [width,theme] of [[320,'light'],[768,'dark']]){
  const {ctx,page:p,fehler}=await A.appOeffnen(browser,server.url,{viewport:{width,height:950},colorScheme:theme,zeit:'2026-12-16T12:00Z'});
  try{
   await p.evaluate(o=>{
      const c=[1,1,1,1,0,0].map(x=>['2026-12-10',2,x,!!x]);
      localStorage.setItem('bq2_treeLedger',JSON.stringify(o));
      localStorage.setItem('bq2_ev',JSON.stringify({round:c,combos:c,wordprob:c}));
    },ledger);await A.elternOeffnen(p);
   for(const lang of ['de','en']){
    await A.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
    await p.locator('[data-psubj=maths]').click();
    for(const [topic,expected] of [['round','extending'],['combos','secure'],['wordprob','undated'],['numbers','untouched']]){
     phase=[width,theme,lang,topic];
     const card=p.locator('[data-parent-quest="'+topic+'"]'),control=card.locator(':scope > summary'),badge=card.locator('.pqmilestone');
     const closed=await badge.isVisible();await control.press('Enter');
     await card.locator('.qh-history').waitFor();
     const open=await card.evaluate(c=>{
       const b=c.querySelector('.pqmilestone'),box=b.getBoundingClientRect(),h=c.querySelector('.qh-history').getBoundingClientRect();
       return {visible:box.width>0&&box.height>0&&getComputedStyle(b).visibility==='visible'&&getComputedStyle(b).opacity!=='0',
         history:c.querySelector('.qh-history').innerText.replace(/\s+/g,' '),label:b.innerText,kind:['secure','extending'].find(k=>b.classList.contains(k))||'none',
         above:box.bottom<=h.top,inside:box.left>=0&&box.right<=innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,
         focus:c.querySelector(':scope > summary')===document.activeElement};
     });
     if(topic==='round'&&lang==='de'&&width===320)await card.locator('.phead').screenshot({path:resolve(out,'Extending.png')});
     await control.press('Space');const hidden=!(await badge.isVisible())&&!(await card.locator('.qh-history').isVisible());
     const date=expected==='extending'?(lang==='de'?'30.11.2026':'Nov 30, 2026'):(lang==='de'?'28.11.2026':'Nov 28, 2026');
     const ok=!closed&&open.focus&&hidden&&open.overflow<2&&(expected==='untouched'?!open.visible:
        open.visible&&open.inside&&open.above&&open.history.includes('Consolidating (C)')&&
        (expected==='undated'?open.kind==='secure'&&!/\d/.test(open.label):open.kind===expected&&open.label.includes(date)));
     const row={width,theme,lang,topic,expected,closed,open,hidden,ok};record.rows.push(row);if(!ok)console.log(JSON.stringify(row));
    }
    await p.locator('#pBack').click();
   }
   assert.deepEqual(fehler,[]);assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('bq2_treeLedger'))),ledger);
  }finally{await ctx.close()}
 }
}catch(e){record.blocked={phase,note:e.message.split('\n')[0]};console.error(record.blocked)}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 record.after=status();record.durationMs=Date.now()-start;
 process.exitCode=record.blocked||record.rows.some(r=>!r.ok)||record.rows.length!==16?1:0;record.exit=process.exitCode;
 writeFileSync(resolve(out,'erfolg.json'),JSON.stringify(record)+'\n');console.log('status',record.exit,record.durationMs,record.rows.length);
 assert.deepEqual(record.after,before);
}
