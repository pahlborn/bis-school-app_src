import assert from 'node:assert/strict';
import {test,pre,parent,teacher,a,b,sha,widths,themes} from './qa.mjs';
await test(async({page,el,route,id,login,language,choose,close,scale,env,record,step})=>{
 for(const role of [parent,teacher]){
  await login(role);
  for(const lang of ['en','de']){
   await language(lang);
   const de=lang==='de';
   for(const k of [a,b,a]){
    step([role,lang,k,'title']);await choose(k);
    const name=k===a?'Alpha':de?'Ihrem Kind':'your child';
    const target=de?'So können Sie '+name+' helfen':'How you can help '+name;
    await route('#eltern/fach/maths/numbers?kind='+encodeURIComponent(id(k)));
    const card=el('#parent-quest-numbers[open]'),heading=card.locator('.phelpq > summary'),badge=heading.locator('[data-ueh-status]');
    await heading.waitFor();
    const title=(await heading.innerText()).replace(await badge.innerText(),'').trim();
    assert.equal(title,target);assert.equal(await badge.innerText(),de?'In Entwicklung':'In development');
    await heading.press('Enter');assert.ok(await card.locator('.phelpq[open] .phelpq-body').isVisible());
    const sizes=async(root,ref,find)=>{
      const checks=[];
      for(const width of widths)for(const theme of themes){
        await env(width,theme);
        for(const pct of [100,150]){
          await scale(root,pct);
          const result=await ref.evaluate((e,find)=>{
            const r=e.getBoundingClientRect(),width=Math.round(r.width*100)/100;
            return {visible:!!(r.height&&width)&&getComputedStyle(e).visibility==='visible',has:e.innerText.includes(find),over:Math.max(0,e.scrollWidth-e.clientWidth)};
          },find);
          assert.ok(result.visible);checks.push([width,theme,pct,+result.has,result.over]);
        }
        await scale(root,100);
      }
      return checks;
    };
    const titleChecks=await sizes(card,heading,title);
    step([role,lang,k,'faq']);
    await el('#pHelp').click();
    const quick=el('#pQuickAnswers'),support=quick.locator('[data-faq=support]');
    for(const area of [quick,support]){
      await area.waitFor();if(!await area.evaluate(e=>e.open))await area.locator(':scope > summary').press('Enter');
    }
    const content=support.locator(':scope > .bq-inline-body');
    const faq=await content.innerText(),faqChecks=await sizes(support,content,title);
    const quote=faq.split('\n').filter(x=>/under “|unter „|help your child|So helfen Sie/i.test(x)).at(-1)?.slice(-135)||faq.slice(-135);
    const match=faq.includes(title)&&!faq.includes('💡');
    const reference=await content.locator('[data-help=guidance]').count();
    let manual=null;
    if(role===parent){
      step([role,lang,k,'manual']);
      await route('#eltern/handbuch/practice-focus?kind='+encodeURIComponent(id(k)));
      const chapter=el('[data-manual-chapter="practice-focus"]');
      await chapter.waitFor();
      const links=chapter.locator('a[href*="/hilfe/unterstuetzen"]');await links.first().waitFor();
      const text=await chapter.innerText();
      const linkText=await links.first().innerText();
      await links.first().press('Enter');
      await support.locator(':scope > .bq-inline-body').waitFor();
      const referred=await support.innerText();
      manual={titleInChapter:text.includes(title),oldTitle:text.includes('💡'),linkText,bodyHash:sha(text),destination:referred.includes(title)};
    }
    record({role,lang,child:k,title,match,quote,faqHash:sha(faq),reference,manual,titleChecks,faqChecks});
    await env(820,'light');
    await route('#eltern?kind='+encodeURIComponent(id(k)));await el('#pWhere').waitFor();
   }
  }
  await close();
 }
});
