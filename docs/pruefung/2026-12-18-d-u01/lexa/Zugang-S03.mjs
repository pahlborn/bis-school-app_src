import {inspect,record,actualSync,actualRejection,elternMenueAktion} from './Basis-S03.mjs';
await inspect('en',async({p,f,go})=>{
 for(const lang of ['en','de']){
 await elternMenueAktion(p,'[data-plang="'+lang+'"]');
 await p.waitForFunction(lang=>window.__lexa().lang===lang,lang);
 await actualSync(p);
 await p.waitForFunction(()=>window.__lexa().stand==='bestaetigt'&&window.__lexa().idle,null,{timeout:5000});
 record('start',await p.evaluate(()=>window.__lexa()));
 const report=async key=>{
   const v=await p.evaluate(()=>{
    const a=document.activeElement,r=a.getBoundingClientRect(),css=getComputedStyle(a);
    return {...window.__lexa(),hash:location.hash.split('?')[0],focus:[a.tagName,a.id,a.closest('[data-issue]')?.dataset.issue,a.textContent.trim().slice(0,40)],visible:a.tagName!=='BODY'&&a.checkVisibility()&&r.y>=0&&r.bottom<=innerHeight,rect:[r.y,r.bottom],y:scrollY,focusVisible:a.matches(':focus-visible'),outline:[css.outline,css.outlineOffset],open:document.querySelector('[data-issue="BQ-3002"]')?.open,ack:!!document.querySelector('[data-sync-ack]')};
   }); record(key,v);
 };
 const tab=async target=>{const seq=[];for(let i=0;i<60;i++){
  const cur=await p.evaluate(s=>[document.activeElement?.matches(s),document.activeElement?.tagName,document.activeElement?.id||document.activeElement?.textContent.trim().slice(0,28)],target);seq.push(cur);
  if(cur[0]){record('Tab',{lang,target,seq});return;}
  await p.keyboard.press('Tab');
 }record('Tab',{lang,target,seq});throw Error('Ziel nicht erreicht');};
 const settle=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 go('real rejection');const {report:rejected}=await actualRejection(f,{format:true,device:'d_SyntheticLexa'+lang});record('rejected',{lang,count:rejected.bericht.verworfen.length});
 go('link2');await tab('[data-sync-details]');await report('link');await p.keyboard.press('Enter');
 await p.locator('[data-issue="BQ-3002"][open]').waitFor({timeout:5000});await settle();await report('article');
 go('ack');await tab('[data-sync-ack]');await report('before ack');await p.keyboard.press('Enter');
 await p.locator('[data-sync-ack]').waitFor({state:'detached',timeout:5000});await settle();await report('after ack');
 go('read');await actualSync(p);await settle();await report('after sync');

 go('overview');await p.locator('#pHelpBack').click({timeout:5000});
 await p.locator('#pHelpBack').waitFor({state:'detached',timeout:5000});
 }
 for(const lang of ['en','de']){
  await elternMenueAktion(p,'[data-plang="'+lang+'"]');await p.waitForFunction(l=>window.__lexa().lang===l,lang);
  const capture=async (key,trigger)=>record(key,await p.evaluate(trigger=>{
   const q=s=>document.querySelector(s),notice=q('#pRouteUnavailable');
   return {trigger,...window.__lexa(),hash:location.hash.split('?')[0],role:notice?.getAttribute('role'),text:notice?.innerText,langAttr:notice?.closest('[lang]')?.lang,focus:document.activeElement?.id,availableKids:!!q('#pKidTrigger'),childField:q('.bq-parent-kid')?.innerText,profile:!!q('[data-settings-page="profile"]'),openMenu:!q('#pMenuPopup')?.hidden,profileLabel:q('#kMeinProfil')?.textContent,helpBody:!!q('#pFirstSteps'),otherNotice:!!q('#pRouteNoContent'),width:document.documentElement.scrollWidth,viewport:innerWidth};
  },trigger));
  for(const trigger of ['click','refresh']){
   go('route '+lang+' '+trigger);
   await actualSync(p);
   await p.locator('#pHelp').click({timeout:5000});await p.locator('#pFirstSteps').waitFor({timeout:5000});
   await p.locator('#pMenu').click({timeout:5000});
   await p.locator('#kMeinProfil').waitFor({timeout:5000});
   await capture('authorized',trigger);
   await p.evaluate(()=>window.__lexaDeny());
   if(trigger==='click')await p.locator('#kMeinProfil').click({timeout:5000});
   else await actualSync(p);
   await p.locator('#pRouteUnavailable').waitFor({timeout:5000});
   await capture('denied',trigger);
   await p.locator('#pMenu').click({timeout:5000});await p.locator('#kMeinProfil').click({timeout:5000});
   await p.waitForFunction(()=>location.hash.split('?')[0]==='#eltern/einstellungen/profil'&&!document.querySelector('#pRouteUnavailable'),null,{timeout:5000});
   await capture('profile',trigger);
   await p.evaluate(()=>window.__lexaReset());
  }
 }
});
