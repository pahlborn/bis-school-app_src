// Opt-in fixed-viewport evidence; synthetic accounts, existing real build stages.
import {modern} from './paket3-schritt2-hilfen.mjs';
import {elternSeite} from './app-hilfen.mjs';
import {appZusammensetzen} from '../werkzeug/bauen.mjs';
import {versionErmitteln,versionAuslesen,versionRoh} from '../werkzeug/version.mjs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import path from 'node:path';
const out=process.env.BQ_P3_EVIDENCE||'/workspace/work/bq-paket3-s3-control-20261202/dev/screens-additional';
await mkdir(out,{recursive:true});
const cleanup=[],t={after:f=>cleanup.push(f),diagnostic:()=>{}},root=new URL('../',import.meta.url).pathname,version=versionErmitteln(root),sha=x=>createHash('sha256').update(x).digest('hex'),sourceIndexSHA256=sha(await readFile(new URL('../index.html',import.meta.url))),screens=[];
let builtSHA,readBackVersion;
try{
 const f=await modern(t,{raw:true,decorate:h=>{const b=appZusammensetzen(h,version,null,null);builtSHA=sha(b);readBackVersion=versionAuslesen(b);return String(b);}}),{page}=f;
 assert.equal(versionRoh(readBackVersion),'0.163.0-beta');await page.locator('.phdr [data-plang="de"]').tap();
 const expand=async(p,s)=>{const d=p.locator(s);if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').tap({position:{x:12,y:12}});assert.equal(await d.evaluate(e=>e.open),true);};
 const cdp=await page.context().newCDPSession(page);
 const touch=async()=>{await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});assert.equal(await page.evaluate(()=>matchMedia('(hover:none)').matches),true);};
 async function capture(name,mock,target){await touch();await page.evaluate(()=>document.fonts.ready);await page.locator(target).evaluate(e=>e.scrollIntoView({block:'center'}));await page.waitForTimeout(150);const before=await page.evaluate(()=>({hoverNone:matchMedia('(hover:none)').matches,scrollY,document:document.documentElement.scrollHeight,body:document.body.scrollHeight,appBottom:document.querySelector('#app').getBoundingClientRect().bottom+scrollY,fonts:Array.from(document.fonts).filter(f=>f.status==='loaded').map(f=>f.family),overflow:document.documentElement.scrollWidth>innerWidth}));assert.equal(before.hoverNone,true);assert.equal(before.overflow,false);assert.ok(before.fonts.includes('Fredoka')&&before.fonts.includes('Nunito'));const file=name+'-'+page.viewportSize().width+'.png',shot=await cdp.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,fromSurface:true});await writeFile(path.join(out,file),Buffer.from(shot.data,'base64'));const after=await page.evaluate(()=>matchMedia('(hover:none)').matches);assert.equal(after,true);screens.push({page:name,mock,file,...page.viewportSize(),...before,hoverNoneBeforeCapture:before.hoverNone,hoverNoneAfterCapture:after});}
 for(const viewport of [{width:1280,height:900},{width:390,height:844}]){
  await page.setViewportSize(viewport);await touch();
  if(process.env.BQ_P3_LINK_ONLY){await page.locator('#pOverview').tap();await elternSeite(page,'support');const link=page.locator('.psuggest [data-pgoto="kalender"]');await link.waitFor({state:'visible'});await capture('calendar-help',null,'.psuggest');await link.tap();await page.locator('#reminderForm').waitFor({state:'visible'});await capture('calendar-destination','Zahnrad','#reminderForm');await page.locator('#pOverview').tap();continue;}
  await page.locator('#pPractice').tap();await expand(page,'#pAllUnlocks');await expand(page,'#pAllUnlocks .ppractice-subject:first-of-type');await expand(page,'#pAllUnlocks .ppractice-subject:first-of-type .ppractice-group:first-of-type');await page.locator('#pAllUnlocks [data-practice-quest="numbers"]').waitFor({state:'visible'});await capture('quest-choices','Einstellungen7','#pAllUnlocks [data-practice-quest="numbers"]');
  await page.locator('#pSettings').tap();await elternSeite(page,'settings');await expand(page,'.pschool-edit');await capture('school-form','DialogProfil','#pSchoolForm');
  await page.locator('[data-settings-back]').tap();await elternSeite(page,'aboutapp');await page.waitForSelector('#versionInfo');assert.match(await page.locator('#versionInfo').innerText(),/V 0\.163 \(Betaversion\)/);await capture('about-version','Zahnrad','#versionInfo');await page.locator('#pOverview').tap();
 }
 assert.deepEqual(f.errors,[]);
 await writeFile(path.join(out,'manifest.json'),JSON.stringify({createdAt:new Date().toISOString(),build:'appLesen(test) + actual appZusammensetzen (version/release/accounts/school/fonts), before synthetic transport config/hooks',sourceIndexSHA256,assembledAppSHA256:builtSHA,readBackVersion,priorFontOnlyPhotos:'Same index.html hash, modules and verified fonts; those omit build metadata and are not version evidence.',transport:'local encrypted mock; synthetic accounts only',realDevices:'NOT_RUN',screens},null,2)+'\n');
}finally{for(const f of cleanup.reverse())await f();}
