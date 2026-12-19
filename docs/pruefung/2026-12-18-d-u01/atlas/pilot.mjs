import {browserStarten,family,start,elternKindWaehlen,elternSeite,before,integrity} from './fixture.mjs';
let browser=await browserStarten();console.log({before,browser:browser.version(),utc:new Date()});
try{for(const kind of ['menu']){
 const f=await family('de',kind),run={};let t;
 try{t=await start(browser,f,{width:390,height:kind==='menu'?1100:844,font:kind==='menu'?16:32,theme:'light'},run);
 const {p,screen,gate,release,wake,idle,confirm}=t;
 const snap=async label=>{await screen();console.log(label,await p.evaluate(()=>{const a=document.activeElement,r=a.getBoundingClientRect();return [location.hash.split('?')[0],qa().stand,qa().error,qa().last,qa().loaded,scrollY,a.id||a.className||a.tagName,a.dataset.pquest,Math.round(r.top),Math.round(r.bottom),document.querySelector('#pMenuPopup')?.hidden,!!document.querySelector('[data-glance-pending]'),/Löst|nächsten beiden Aufgaben/.test(document.querySelector('#pGlance')?.innerText),JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')).folge]}))};
 await snap('begin');console.log(await p.evaluate(()=>qa()));
 if(kind==='focus'){
 const g=gate();
 for(const child of [1,0])await elternKindWaehlen(p,f.children[child]);
 await snap('back');for(let i=0;i<4;i++){await p.keyboard.press('Tab');await snap('tab')};
 await wake();await g.arrived.promise;await snap('held');release('offline');await idle();await snap('error');
 for(let i=0;i<4;i++){await p.keyboard.press('Shift+Tab');await snap('backtab')}
 const g2=gate();await p.keyboard.press('Enter');await p.locator('[data-parent-work]').waitFor();await g2.arrived.promise;await snap('retry');release();await confirm();await snap('end');
 }else{
 await elternSeite(p,'grants');await wake();await confirm();const g=gate();f.apply();await wake();await g.arrived.promise;
 await p.locator('#pMenu').click();await p.keyboard.press('Tab');await p.keyboard.press('Tab');await snap('open');release();await confirm();await snap('closed?');await p.keyboard.press('Enter');await snap('entered');
 }
 }catch(e){console.error(e.message,await t?.p?.evaluate(()=>[qa(),location.hash]));process.exitCode=2}
 finally{console.log(run);await t?.close();await f.close()}
}}finally{await browser.close();console.log({after:integrity(),utc:new Date()})}
