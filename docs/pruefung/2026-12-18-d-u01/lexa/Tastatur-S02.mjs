import {inspect,record,actualSync,actualRejection} from './Basis-S02.mjs';
for(const lang of ['en','de'])await inspect(lang,async({p,f,go})=>{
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
 go('real rejection');await actualRejection(f,{format:true});
 go('link2');await tab('[data-sync-details]');await report('link');await p.keyboard.press('Enter');
 await p.locator('[data-issue="BQ-3002"][open]').waitFor({timeout:5000});await settle();await report('article');
 go('ack');await tab('[data-sync-ack]');await report('before ack');await p.keyboard.press('Enter');
 await p.locator('[data-sync-ack]').waitFor({state:'detached',timeout:5000});await settle();await report('after ack');
 go('read');await actualSync(p);await settle();await report('after sync');
});
