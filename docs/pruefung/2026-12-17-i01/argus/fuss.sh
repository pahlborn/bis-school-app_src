#!/bin/sh
# I01 · unabhängige Messung des Inhalts und des äußeren Containers der App.
set -eu
node --input-type=module <<'JS'
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {styledFixture,expand} from './tests/paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './tests/app-hilfen.mjs';
const source=readFileSync('index.html','utf8'),clean=[];
console.log('index',createHash('sha256').update(source).digest('hex'));
try{
 const {page:p,errors}=await styledFixture({after:f=>clean.push(f)},{source,contextOptions:{viewport:{width:390,height:900},hasTouch:true,isMobile:true}});
 await elternMenueAktion(p,'[data-plang="de"]');
 await elternSeite(p,'home');await p.locator('[data-psubj="maths"]').click();await expand(p,'[data-parent-quest="numbers"]');
 for(const width of [390,768,864,1280])for(const colorScheme of ['light','dark']){
   await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme});
   await p.waitForFunction(mode=>document.documentElement.dataset.theme===mode,colorScheme);
   await p.evaluate(()=>document.fonts.ready);
   const v=await p.locator('#parent-quest-numbers[open]').evaluate(quest=>{
     const body=quest.querySelector(':scope > .pquest-body'),footer=body.querySelector(':scope > .bq-detail-footer');
     const size=e=>e.getBoundingClientRect().width,s=getComputedStyle(body),c=getComputedStyle(quest);
     return {container:c.containerType,query:size(quest),body:size(body),padding:parseFloat(s.paddingLeft)+parseFloat(s.paddingRight),
       borders:parseFloat(s.borderLeftWidth)+parseFloat(s.borderRightWidth),footer:size(footer),buttons:footer.querySelectorAll('button').length};
   });
   console.log(width,colorScheme,JSON.stringify(v));
 }
 if(errors.length)throw Error(JSON.stringify(errors));
}finally{while(clean.length)await clean.pop()()}
JS
