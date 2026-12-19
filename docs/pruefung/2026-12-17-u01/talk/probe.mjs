import {appServer,appOeffnen,browserStarten,elternOeffnen,elternMenueAktion} from '../../f016/tests/app-hilfen.mjs';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const out=dirname(fileURLToPath(import.meta.url)),tag=process.argv[2]||'vorher';
const server=await appServer({bauart:'live'}),browser=await browserStarten();
try{for(const lang of ['de','en']){
 const {ctx,page,fehler}=await appOeffnen(browser,server.url,{zeit:'2026-01-01T10:00:00Z',viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 try{
 await page.evaluate(lang=>{localStorage.setItem('bq2_kidLang',JSON.stringify(lang));localStorage.setItem('bq2_name','"Mia"')},lang);
 await page.reload();await page.waitForSelector('#home h1');
 console.log('Synthetische Daten',lang,'Kind',await page.locator('#dailyContent').innerText());
 await page.locator('#dailyContent').screenshot({path:out+'/'+tag+'-kind-'+lang+'.png'});
 await elternOeffnen(page);await elternMenueAktion(page,'[data-plang="'+lang+'"]');
 console.log(lang,'Eltern',await page.locator('#pDailyExplain').innerText());
 await page.locator('#pDailyExplain').screenshot({path:out+'/'+tag+'-eltern-'+lang+'.png'});
 await page.locator('#pHelp').click();await page.locator('#pFirstSteps').waitFor();
 console.log(lang,'Hilfe',await page.locator('.phelp-view > details > summary h2').allTextContents());
 console.log(lang,'Fehler',fehler);
 }finally{await ctx.close();}
}}finally{server.close();await browser.close();}
