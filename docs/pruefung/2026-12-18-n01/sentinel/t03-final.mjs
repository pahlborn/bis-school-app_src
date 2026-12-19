import assert from 'node:assert/strict';
import {test,pre,parent,a,b,sha,widths,themes} from './qa.mjs';
import {make} from './uhren.mjs';
await test(async({page,el,seed,route,id,login,language,scale,env,cdp,record,step})=>{
 const samples=await make();
 await login(parent);
 const themeMap=async(card,sel,positive)=>{
   const result=[];
   for(const width of widths)for(const theme of themes){
     await env(width,theme);
     for(const pct of [100,150]){
       await scale(card,pct);
       result.push(await card.evaluate((card,{width,theme,pct,positive})=>{
         const help=card.querySelector('.phelpq'),svgs=Array.from(help.querySelectorAll('[data-ueh-visual] svg'));
         const sizes=svgs.map(e=>{
           const rect=e.getBoundingClientRect(),box=e.parentElement.getBoundingClientRect();
           return [rect.width,rect.height,rect.x-box.x,rect.y-box.y,getComputedStyle(e).width,getComputedStyle(e).height,
             Math.max(0,box.left-rect.left,rect.right-box.right)];
         });
         if(svgs.length!==positive||sizes.some(s=>!s[0]||!s[1]||s.at(-1)>1))throw Error(JSON.stringify({width,theme,pct,positive,sizes}));
         return [width,theme,pct,sizes];
       },{width,theme,pct,positive}));
     }
     await scale(card,100);
   }
   await env(820,'light');
   return result;
 };
 const tree=async selector=>{
   const {result}=await cdp.send('Runtime.evaluate',{expression:'document.querySelector('+JSON.stringify(selector)+')'});
   const {nodes}=await cdp.send('Accessibility.getPartialAXTree',{objectId:result.objectId,fetchRelatives:false});
   await cdp.send('Runtime.releaseObject',{objectId:result.objectId});
   const node=nodes[0];
   assert.ok(!node.ignored);assert.equal(node.role.value,'image');
   return node.name.value;
 };
 const coords=svg=>{
   const rect=svg.getBoundingClientRect();
   const hands=Array.from(svg.querySelectorAll('line')).filter(e=>e.getAttribute('x1')==='100'&&e.getAttribute('y1')==='100');
   const pos=hands.map(e=>{
     const matrix=e.getScreenCTM();
     const [a,b]=[0,e.getTotalLength()].map(distance=>e.getPointAtLength(distance).matrixTransform(matrix));
     const dx=b.x-a.x,dy=b.y-a.y,style=getComputedStyle(e);
     if(style.stroke==='none'||style.display==='none'||style.visibility!=='visible'||style.opacity==='0')throw Error('Invisible hand');
     if(b.x<rect.left||b.x>rect.right||b.y<rect.top||b.y>rect.bottom)throw Error('Hand exceeds face');
     return [Math.round(Math.hypot(dx,dy)/rect.width*200),Math.round((Math.atan2(dx,-dy)*180/Math.PI+360)%360*100)/100];
   }).sort((a,b)=>a[0]-b[0]);
   const clone=svg.cloneNode(true);
   const nums=Array.from(clone.querySelectorAll('text'));
   if(nums.length!==12||nums.some(x=>x.getAttribute('aria-hidden')!=='true'))throw Error('Missing clock numeral exclusion');
   nums.forEach(x=>x.removeAttribute('aria-hidden'));clone.removeAttribute('aria-label');clone.removeAttribute('lang');
   return {pos,language:svg.closest('[lang]')?.lang||svg.closest('[lang]')?.getAttribute('lang'),graphic:clone.innerHTML};
 };
 let child=a;
 for(const lang of ['en','de']){
   await language(lang);
   const de=lang==='de';
   for(const w of ['numbers','elapsed'])for(const grid of [true,false])for(const absent of [false,true]){
    const rows=samples.filter(x=>x.grid===grid&&x.absent===absent&&x.q.world===w);
    for(let i=0;i<rows.length;i+=2){
     const pair=rows.slice(i,i+2);
     step([lang,w,...pair.map(x=>x.name)]);
     child=child===a?b:a;
     const due=pair.map(x=>({q:{...x.q,dueId:x.id},id:x.id,box:0,at:'2026-12-16'}));
     const attempts=pair.map(({q,id,first})=>({skill:w,day:'2026-12-15',level:q.level||2,qid:id,ok:false,attempt:1,response:first,help:false}));
     await seed(child,{due,attempts,ev:{[w]:attempts.map(row=>[row.day,row.level,0,false])}});
     const selector='#parent-quest-'+w+'[open]';
     await route('#eltern/fach/maths/'+w+'?kind='+encodeURIComponent(id(child)));
     await el('[data-selected-child="'+child+'"]').waitFor();const card=el(selector);await card.waitFor();
     await card.evaluate(c=>{for(const root of ['.phelpq','[data-part=data]']){const d=c.querySelector(root);if(!d.open)d.querySelector('summary').click();}});
     const help=card.locator('.phelpq');
     assert.ok(await help.locator('[data-ueh-status]').isVisible());
     assert.equal(await help.locator('[data-ueh-status]').innerText(),de?'In Entwicklung':'In development');
     assert.equal(await card.locator('[data-part=data] [data-ueh-example],.pstuck').count(),0);
     assert.equal(await help.locator('[data-ueh-example]').count(),absent?0:pair.length);
     const clocks=help.locator('[data-ueh-visual] svg');
     assert.equal(await clocks.count(),absent?0:pair.length);
     if(absent){
      const fallback=help.locator(w==='elapsed'?'[data-ueh-short] .phelp, .phelpq-body > p.phelp':'.phpart.home').first();
      assert.ok(await fallback.isVisible());assert.ok((await fallback.innerText()).trim().length>4);
      assert.doesNotMatch(await help.innerText(),/Analogue clock|Analog clock|Analoge Uhr|Short hand|Long hand|Erste Antwort:|First answer:/i);
      assert.equal(await help.locator('[data-ueh-first],[data-ueh-answer]').count(),0);
     }
     const {nodes}=await cdp.send('Accessibility.getFullAXTree');
     const descriptions=nodes.filter(n=>!n.ignored&&/^(Analogue clock|Analog clock\.|Analoge Uhr\.)/i.test(n.name?.value||''));
     const roles=descriptions.map(x=>x.role.value);
     assert.equal(descriptions.length,absent?0:pair.length);
     assert.ok(roles.every(x=>x==='image'));
     const idx=new Map(nodes.map(n=>[n.nodeId,n]));
     const descendants=node=>(node.childIds||[]).flatMap(id=>idx.has(id)?[idx.get(id),...descendants(idx.get(id))]:[]);
     for(const [j,x] of pair.entries()){
       const result={lang,w,id:x.name,q:x.digest,grid,absent};
       if(!absent){
         const svg=clocks.nth(j);
         assert.ok(await svg.isVisible());
         const s=selector+' .phelpq [data-ueh-example]:nth-of-type('+(j+1)+') [data-ueh-visual] svg';
         const {pos,language,graphic}=await svg.evaluate(coords);
         assert.deepEqual(pos.map(v=>v[0]),[40,62]);
         const [short,long]=pos.map(v=>v[1]);
         const err=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));
         assert.ok(err(short,x.h%12*30+x.m/2)<0.12&&err(long,x.m*6)<0.12,'wrong hands '+JSON.stringify([x.name,short,long]));
         const ax=await tree(s);
         assert.equal(descriptions[j].name.value,ax);
         result.namedBelow=descendants(descriptions[j]).filter(n=>!n.ignored&&n.name?.value).length;
         assert.equal(result.namedBelow,0);
         const item=help.locator('[data-ueh-example]').nth(j);
         assert.equal(await item.locator('[data-ueh-answer] span').innerText(),x.answer);
         assert.equal(await item.locator('[data-ueh-first] span').innerText(),x.first);
         assert.doesNotMatch(ax,/\d{1,2}:\d{2}/);
         Object.assign(result,{h:x.h,m:x.m,short,long,ax,language,graphic:sha(graphic)});
       }
       record(result);
     }
     if(grid){
       const geometry=await themeMap(card,selector,absent?0:pair.length);
       const images=[];
       if(!absent&&pair.some(x=>['R02-01.1-q','R02-33.2-q','neuland-0','foundation-12-0'].includes(x.name))){
         for(const svg of await clocks.all())images.push(sha(await svg.screenshot({animations:'disabled'})));
       }
       record({lang,group:pair.map(x=>x.name),geometry,images,roles});
     }
    }
   }
 }
});
