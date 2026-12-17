import {appServer,appOeffnen,browserStarten,elternOeffnen,elternMenueAktion} from '../../f016/tests/app-hilfen.mjs';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const out=dirname(fileURLToPath(import.meta.url));
const guide=new URL('../../ref/Big-Quest-Styleguide-8-Doku-R07.18.html',import.meta.url).href;
const server=await appServer({bauart:'live'}),browser=await browserStarten();
const snapshot=el=>{
 const get=s=>el.querySelector(s),style=getComputedStyle(el),box=getComputedStyle(get('.bq-explain-box'));
 const badge=getComputedStyle(get('.daily-explain-status,.tag17'));
 return {lang:el.lang,heading:get('h2').innerText,badge:get('.daily-explain-status,.tag17').innerText,question:get('strong').innerText,text:[...el.querySelectorAll('p,summary')].map(e=>e.textContent),closed:get('details')?!get('details').open:null,
 css:{line:style.lineHeight,gap:style.gap,font:style.fontSize,box:[box.backgroundColor,box.padding,box.borderRadius,box.color],badge:[badge.backgroundColor,badge.color,badge.padding,badge.borderRadius,badge.fontSize]}};
};
try{
 const ref=await browser.newPage({viewport:{width:390,height:844}});
 await ref.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
 for(const lang of ['de','en']){
  await ref.goto(guide+'#tagesfrage'+(lang==='en'?'?us=1':''));
  await ref.locator('.day17').first().waitFor();
  const expected=await ref.locator('.day17').evaluateAll((els)=>els.map(e=>e.getAttribute('lang')));
  assert.equal(expected.length,2);
  const {ctx,page:p,fehler}=await appOeffnen(browser,server.url,{zeit:'2026-01-01T10:00:00Z',viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  try{
   await p.evaluate(lang=>{localStorage.setItem('bq2_kidLang',JSON.stringify(lang));localStorage.setItem('bq2_name','"Mia"')},lang);
   await p.reload();await p.waitForSelector('#home h1');
   for(const [i,sel]of ['#dailyExplain','#pDailyExplain'].entries()){
    if(i===1){await elternOeffnen(p);await elternMenueAktion(p,'[data-plang="'+lang+'"]');}
    const expected=await ref.locator('.day17').nth(i).evaluate(snapshot),actual=await p.locator(sel).evaluate(snapshot);
    console.log(lang,sel,JSON.stringify({expected,actual}));
    assert.deepEqual(actual,expected);
   }
   if(lang==='de'){
    await ref.goto(guide+'#seite-3');await ref.locator('#entdecken17').waitFor();
    await p.locator('#pHelp').click();await p.locator('#pExplainHelp').waitFor();
    const source=await ref.locator('#entdecken17 > .bq-stack > p').allTextContents();
    assert.equal(source.length,4);
    assert.deepEqual(await p.locator('#pExplainHelp p').allTextContents(),source);
    await p.locator('#pExplainHelp summary').click();await p.locator('#pExplainManual').click();
    assert.deepEqual(await p.locator('[data-manual-chapter=entdecken] p').allTextContents(),source);
    console.log('DE-Hilfe und Handbuch, 4 gleiche Absätze wie R07.18');
   }
   assert.deepEqual(fehler,[]);
  }finally{await ctx.close();}
 }
}finally{server.close();await browser.close();}
