import {inspect,record,elternSeite} from './Basis-S02.mjs';
for(const lang of ['en','de'])await inspect(lang,async({p,f,go,id})=>{
 const hash=e=>e.split('?')[0];const count=async()=>await p.locator('#aboutBody button[aria-label="Info"]:visible').count();
 go('menu');await p.locator('#pMenu').click();
 record('menu',await p.locator('#pMenuPopup').evaluate(e=>({label:e.getAttribute('aria-label'),links:[...e.querySelectorAll('a')].map(a=>[a.textContent.trim(),a.hash.split('?')[0]])})));
 await p.locator('#pSettings').click();
 record('section',await p.locator('[data-e8="extras"]').evaluate(e=>({text:e.innerText,dest:e.hash?.split('?')[0]})));
 await p.locator('[data-e8="extras"]').click();
 await p.locator('[data-help="storycap"]').waitFor({timeout:5000});
 record('extras',await p.locator('[data-psec="extras"]').innerText());
 const settle=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 for(const theme of ['light','dark'])for(const [width,height]of [[390,844],[820,1180],[1280,900]])for(const font of [16,24,32]){
   go(theme+' '+width+' '+font);await p.setViewportSize({width,height});await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
   await p.evaluate(f=>document.documentElement.style.setProperty('--bq-font-size',f+'px'),font);
   await p.evaluate(()=>document.fonts.ready);await settle();
   for(const topic of ['abgleich','storycap']){
    const b=p.locator('[data-help="'+topic+'"]'),ax=await b.ariaSnapshot();
    const menu=await count();const original=await b.elementHandle();await b.click();
    await p.locator('#helpDlg[open]').waitFor({timeout:4500});await settle();
    const dialog=await p.evaluate(()=>{
      const q=s=>document.querySelector(s),dlg=q('#helpDlg');
      return {...window.__lexa(),hash:location.hash.split('?')[0],actualTheme:document.documentElement.dataset.theme,bodyFont:getComputedStyle(q('[data-extra-description="story"]')).fontSize,rootFont:getComputedStyle(document.documentElement).getPropertyValue('--bq-font-size'),title:q('#helpTitle').innerText,dialogContent:q('#helpText').innerText,buttons:[...dlg.querySelectorAll('button')].filter(e=>e.checkVisibility()).map(e=>e.innerText),dialogLang:dlg.querySelector('[lang]')?.lang||dlg.closest('[lang]')?.lang,overflowX:Math.max(dlg.scrollWidth-dlg.clientWidth,document.documentElement.scrollWidth-innerWidth),dialogYScroll:dlg.scrollHeight-dlg.clientHeight,focus:document.activeElement?.id};
    });
    let screenshot=null;
    if(theme==='light'&&width===390&&font===32){
     const y=await p.evaluate(()=>[scrollY,document.querySelector('#helpDlg').scrollTop]);
     const path=id+'-'+lang+'-'+topic+'.png';
     await p.screenshot({path,fullPage:false});
     screenshot={path,y,after:await p.evaluate(()=>[scrollY,document.querySelector('#helpDlg').scrollTop])};
    }
    await p.keyboard.press('Escape');
    await p.locator('#helpDlg[open]').waitFor({state:'detached',timeout:4500});
    const returns=await original.evaluate(e=>document.activeElement===e);await original.dispose();
    record('dialog',{lang,theme,width,height,font,topic,ax,infoCount:menu,dialog,returns,screenshot});
   }
 }
 go('Help');await p.locator('#pHelp').click();await p.locator('#pFirstSteps').waitFor();
 await p.locator('#pQuickAnswers > summary').click();
 record('FirstStepsAndFAQ',await p.evaluate(()=>{
   const q=s=>document.querySelector(s),links=e=>[...e.querySelectorAll('a')].map(a=>[a.textContent,a.hash.split('?')[0]]);
   return {lang:window.__lexa().lang,first:q('#pFirstSteps').innerText,links:links(q('#pFirstSteps')),faq:[...document.querySelectorAll('[data-faq]')].map(e=>[e.dataset.faq,e.querySelector('summary').innerText,['devices','login','privacy','backup'].includes(e.dataset.faq)?e.textContent.trim():null]),manualLinks:links(q('#pLearnMore'))};
 }));
 go('manual');await p.locator('#pTopic-data').click();await p.locator('[data-manual-chapter="data"]').waitFor();
 record('manual',await p.evaluate(()=>({lang:window.__lexa().lang,route:location.hash.split('?')[0],text:document.querySelector('[data-manual-chapter="data"]').innerText,links:[...document.querySelectorAll('[data-parent-manual-link]')].map(a=>[a.innerText,a.hash.split('?')[0]])})));
 go('direct return');await p.locator('#pManualBack').click();await p.locator('#pHelpBack').waitFor({timeout:5000});await p.locator('#pTopic-data:focus').waitFor({timeout:5000});
 record('back-direct',await p.evaluate(()=>[window.__lexa().lang,location.hash.split('?')[0],document.activeElement?.id,document.querySelector('#pQuickAnswers').open]));
 go('explicit contents');await p.locator('#pTopic-data').click();await p.locator('#pManualContents').click();await p.locator('[data-parent-manual-contents]').waitFor({timeout:5000});
 record('contents',await p.evaluate(()=>[window.__lexa().lang,location.hash.split('?')[0],document.querySelector('[data-parent-manual-contents]').innerText]));
 go('two returns');await p.locator('#pManualBack').click();await p.locator('[data-manual-chapter="data"]').waitFor({timeout:5000});await p.locator('#pManualBack').click();await p.locator('#pTopic-data:focus').waitFor({timeout:5000});
 record('back',await p.evaluate(()=>[window.__lexa().lang,location.hash.split('?')[0]]));
});
