// Sentinel. Isolated synthetic parent with two linked learners plus an unlinked learner.
import {resolve} from 'node:path';
import {mkdirSync, writeFileSync,readFileSync} from 'node:fs';
import {createHash,randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
// node sentinel.mjs <checkout> <index SHA-256> <new output directory> [all|quick|semantics|geometry|arrows|preview]
const [base,pin,folder,mode='all']=process.argv.slice(2),root=resolve(base),out=resolve(folder);
assert(['all','quick','semantics','geometry','arrows','preview'].includes(mode));
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const digest=f=>createHash('sha256').update(readFileSync(f)).digest('hex');
const app=resolve(root,'index.html'),start=Date.now(),sha=digest(app),head=git('rev-parse','HEAD');
assert.equal(sha,pin,'Different input version');const pre=git('status','--porcelain','--untracked-files=no');
const H=await import(resolve(root,'tests/konten-hilfen.mjs')), A=await import(resolve(root,'tests/app-hilfen.mjs'));
const stamp='2026-12-10',kids=['synthetic-alfa','synthetic-beta','synthetic-unrelated'],parent='synthetic-grown';
const codes=[...kids,parent].map(()=>randomBytes(8).toString('hex')),pw=randomBytes(16).toString('hex');
const users=await Promise.all([...kids.map((k,i)=>H.konto(k,'student',codes[i])),H.konto(parent,'parent',codes[3],{kinder:kids.slice(0,2)})]);
const schule={version:1,kinder:{[kids[0]]:{asOf:stamp,tasks:[{day:stamp,area:'math',std:{'M-N1':'M','M-N3':'E','M-N4':'C'},quests:['numbers','round','combos','wordprob'],title:'Synthetic only',focusNext:['wordprob']}]}}};
const server=await H.kontenServer({users},{schule}),browser=await A.browserStarten(),ids=kids.map(name=>server.konten.users.find(x=>x.user===name).id);
const rows=[],meta={timeUTC:new Date(start).toISOString(),head,sha,mode,pre,node:process.version,
  browser:browser.version(),playwright:createRequire(import.meta.url)('playwright/package.json').version};
const marks=['M','E','RS','C','–'];
const subj={maths:['numbers','round','combos','wordprob','detective'],science:['forces','units','graphs'],english:['opinion','sentences','examples','words'],deutsch:['anleitung'],reading:[],learner:['finish','team','school'],events:['music']};
const names={'numbers':'Time & Numbers','round':'Rounding Road','combos':'Number Combinations','wordprob':'Word Problems',detective:'Data Detective'};
const card=k=>'#parent-quest-'+k, sum=k=>card(k)+' > summary', tile=s=>'#pWhere [data-psubj="'+s+'"]';
const setA={numbers:'11110',combos:'000000',wordprob:'11111100',detective:'110'};
const mkEv=data=>Object.fromEntries(Object.entries(data).map(([skill,v])=>[skill,[...v].map(bit=>[stamp,2,+bit,bit==='1'])]));
const makeData=(name,ev,locked=[],unlocked=[])=>({name,ev,attempts:Object.entries(ev).flatMap(([skill,v])=>v.map(([day,level,ok],i)=>({day,level,ok:!!ok,skill,attempt:1,qid:'synthetic-'+skill+i,help:false}))),locked,unlocked});
const data=[makeData('Synthetic Alpha',mkEv(setA),['library','poetry']),makeData('Synthetic Beta',mkEv({numbers:'000000'}),['round'],['times','fractions','area','elapsed','mass']),makeData('Synthetic Restricted',mkEv({numbers:'111111'}))];
if(mode==='geometry'){
 const bestress={}; for(const key of [...subj.maths,"times","fractions","area","elapsed","mass"])bestress[key]="000000"; data[1]=makeData("Synthetic Beta",mkEv(bestress),[],["times","fractions","area","elapsed","mass"]);
}
const configs=[{width:390,height:850,lang:'de',theme:'light'},{width:1280,height:910,lang:'en',theme:'dark'}];
let conf;
function record(id,ok,seen){const row={conf,id,scope:id==='US02-S03-preview'||id.startsWith('Preview-')?'external-preview':'F01',status:ok?'passed':'failed',seen};rows.push(row);if(!ok)console.log(JSON.stringify(row).slice(0,300))}
async function check(cfg){
 const {width,height,lang,theme}=cfg;conf=width+'-'+lang+'-'+theme;
 const {page:p,ctx,fehler}=await H.oeffnen(browser,server,{viewport:{width,height},colorScheme:theme,timezoneId:'UTC',hasTouch:true,isMobile:width<500});
 p.setDefaultTimeout(7500);
 const L=sel=>p.locator(sel),frame=()=>p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
 const photo=async(sel,name)=>{const path=out+'/'+conf+'-'+name+'.png';if(sel)await L(sel).screenshot({path});else await p.screenshot({path})};
 const snap=sel=>L(sel).evaluate(el=>({focused:document.activeElement===el,active:document.activeElement.tagName,top:el.getBoundingClientRect().top,y:scrollY,height:el.getBoundingClientRect().height,open:!!el.closest('details')?.open,left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,width:innerWidth,header:document.querySelector('.phdr')?.getBoundingClientRect().bottom}));
 const center=async sel=>{await L(sel).evaluate(el=>{el.scrollIntoView({block:'center'});el.focus({preventScroll:true})});await frame();return snap(sel)};
 const wait=async sel=>{await L(sel).waitFor();await frame()};
 try{
  await p.clock.setFixedTime(new Date('2026-12-13T12:00Z'));
  await H.anmelden(p,'student',kids[0],codes[0]);await H.passwortSetzen(p,pw);await wait('#home:not([hidden])');
  await p.evaluate(({ids,data})=>data.forEach((v,i)=>Object.entries(v).forEach(([k,x])=>localStorage.setItem('bq2_'+ids[i]+'__'+k,JSON.stringify(x)))),{ids,data});
  await L('#adultBtn').click();await H.anmelden(p,'adult',parent,codes[3]);await H.passwortSetzen(p,pw);await wait('#pMenu');
  await A.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await wait(tile('maths'));
  if(mode==='semantics'){
  const cdp=await ctx.newCDPSession(p);
  const control=async(sel)=>{
    const {root}=await cdp.send('DOM.getDocument'),{nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:sel});
    const {nodes:[q]}=await cdp.send('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:false});
    return {role:q.role?.value,name:q.name?.value,expanded:q.properties?.find(x=>x.name==='expanded')?.value?.value};
  };
  const path=async sel=>{const trace=[];for(let i=0;i<60;i++){
    const current=await p.evaluate(sel=>{const el=document.activeElement;return [el?.matches(sel),el?.id||el?.dataset.psubj||el?.tagName]},sel);
    trace.push(current[1]);if(current[0])return trace;
    await p.keyboard.press('Tab');
  }return null};
  const de=lang==='de',school=de?'Schule':'School',missing=de?/noch keine Einstufung/i:/not yet rated/i;
  const entry=await path(tile('maths'));record('Keyboard-only-entry',!!entry,entry);
  const ax=await control(tile('maths'));
  const listed=Object.values(names).map(n=>ax.name.indexOf(n));
  record('Keyboard-AX-overview',listed.every((v,i)=>v>=0&&(!i||v>listed[i-1]))&&ax.name.includes(school)&&ax.name.includes('Big Quest')&&missing.test(ax.name),ax);
  const pos=await snap(tile('maths'));await p.keyboard.press('Enter');await wait(sum('numbers'));
  const active=await p.evaluate(()=>document.activeElement?.id||document.activeElement?.tagName);
  const arrival=await path(sum('numbers'));
  record('Keyboard-only-topic',!!arrival,[active,arrival]);
  const levels=['M','E','RS','C','–'];
  for(const [i,[k,name]] of Object.entries(names).entries()){
    const s=sum(k),before=await snap(s),ax=await control(s),source=i<2?school:'Big Quest';
    record('Topic-AX-'+k,ax.role==='DisclosureTriangle'&&ax.expanded===false&&ax.name.includes(name)&&(i<4?(ax.name.includes(source)&&ax.name.includes('('+levels[i]+')')):missing.test(ax.name)),ax);
    const indicator=await L(s).evaluate(el=>({visible:el.matches(':focus-visible'),outline:getComputedStyle(el).outline,shadow:getComputedStyle(el).boxShadow}));
    record('Keyboard-focus-visible-'+k,indicator.visible&&(!indicator.outline.includes(' none ')||indicator.shadow!=='none'),indicator);
    await p.keyboard.press('Enter');await frame();const expanded=await control(s),now=await snap(s);
    record('AX-state-'+k,expanded.expanded===true&&now.open&&now.focused&&Math.abs(now.top-before.top)<2&&now.top>=0&&now.top+now.height<=height,[expanded.expanded,now.focused,before.top,now.top,now.height,now.y]);
    await p.keyboard.press('Space');await frame();
    const closed=await control(s),after=await snap(s);record('AX-close-'+k,!closed.expanded&&!after.open&&after.focused&&Math.abs(before.y-after.y)<2,[closed.expanded,before.y,after.y]);
    if(i<4)await p.keyboard.press('Tab');
  }
  for(let i=0;i<5;i++)await p.keyboard.press('Shift+Tab');
  const back=await snap('#pBack');record('Keyboard-only-back',back.focused,back);
  if(back.focused)await p.keyboard.press('Enter');else await p.goBack();
  await wait(tile('maths'));const restored=await snap(tile('maths'));
  record('Keyboard-only-return',restored.focused&&Math.abs(restored.y-pos.y)<2,[restored.active,pos.y,restored.y]);
  await cdp.detach();
    return;
  }
  if(mode==='arrows'){
  await L(tile('maths')).click();await wait(sum('numbers'));
  const detail=sum('numbers');
  await center(detail);
  for(const [i,state] of ['closed','open'].entries()){
    if(i)await L(detail).press('Enter');
    await frame();
    const seen=await L(detail).evaluate(el=>{
      const css=getComputedStyle(el,'::after'),svg=[...el.querySelectorAll('svg')].filter(s=>s.getBoundingClientRect().width>0);
      const old=css.content!=='none'&&css.display!=='none'&&css.visibility!=='hidden'&&parseFloat(css.width)>0;
      const angle=transform=>{const m=new DOMMatrixReadOnly(transform==='none'?'':transform);return Math.round(Math.atan2(m.b,m.a)*180/Math.PI)};
      return {inline:svg.length,pseudo:old,pseudoContent:css.content,pseudoWidth:css.width,icons:svg.length+Number(old),
       angle:svg.length?angle(getComputedStyle(svg[0]).transform):angle(css.transform)+45,open:el.parentNode.open};
    });
    record('S01-single-arrow-'+state,seen.icons===1&&seen.angle===90*i&&seen.open===!!i,seen);
    await photo(detail,'control-'+state);
  }
    return;
  }
  if(mode==='geometry'){
   const stats=async(label,expected)=>{
    const rows=await L('#pWhere [data-psubj]').evaluateAll(els=>els.filter(e=>e.tagName==='BUTTON').map(e=>{
      const mid=e=>e?e.getBoundingClientRect().top+e.getBoundingClientRect().height/2:null;
      const arrow=e.querySelector('svg,.pnav-arrow'),title=e.querySelector('strong');
      const marker=[...e.querySelectorAll('.bq-quest-mark, .pdots i')];
      const box=el=>el.getBoundingClientRect(),txt=el=>{const r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect()};
      const margin=marker.map(m=>Math.round((box(m).width-txt(m).width)*100)/100),issues=[];
      marker.forEach((m,i)=>{
        const t=txt(m),b=box(m),parent=box(e);
        if(t.width&&((t.left<b.left-1 ||t.right>b.right+1)||(t.left<parent.left||t.right>parent.right)))issues.push(i);
      });
      return {k:e.dataset.psubj,title:mid(title),arrow:mid(arrow),marks:marker.map(el=>el.innerText),margin,clipping:issues,overflow:e.scrollWidth-e.clientWidth};
    }));
    record('S01-arrow-'+label,rows.length===5&&rows.every(a=>a.arrow&&a.title&&Math.abs(a.arrow-a.title)<=1),rows.map(a=>[a.k,a.title,a.arrow]));
    record('S02-placement-'+label,rows.every(a=>a.clipping.length===0&&a.overflow<2)&&rows[0].marks.join()===expected.join(),rows[0]);
   };
   await stats('5',marks);
   await A.elternKindWaehlen(p,kids[1]);await wait(tile('maths'));
   for(const w of [390,320,1280]){
     await p.setViewportSize({width:w,height});await frame();
     await stats('10-'+w,Array(10).fill('RS'));
     const rootFont=await p.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).fontSize));
     const css=await p.addStyleTag({content:'html {font-size:'+(rootFont*1.5)+'px !important}'});
     await frame();await stats('10-'+w+'-150',Array(10).fill('RS'));
     if(w===320)await photo(tile('maths'),'10-rs-320-150');
     await css.evaluate(n=>n.remove());
   }

    return;
  }
  if(mode==='preview'){
  await L(tile('maths')).click();await wait(sum('numbers'));
  await L(sum('numbers')).press('Enter');await wait(card('numbers')+'[open]');
  const preview='[data-ppreview="numbers"]';
  await p.evaluate(()=>{window.sentinel=[]; for (const event of ['popstate','hashchange'])window.addEventListener(event,()=>window.sentinel.push([event,scrollY]));});
  for (const how of ['browser-back','quit-click']) {
    const beforePreview=await center(preview);
    await L(preview).press('Enter');await wait('#play:not([hidden])');
    if(how==='browser-back')await p.goBack();else await L('#quitBtn').click();
    await wait(card('numbers')+'[open]');await p.waitForTimeout(300);
    const afterPreview=await snap(preview);
    record('Preview-'+how,Math.abs(beforePreview.top-afterPreview.top)<2&&afterPreview.open,[beforePreview.y,afterPreview.y,afterPreview.active,await p.evaluate(()=>window.sentinel.splice(0))]);
  }
    return;
  }
  const de=lang==='de',overview=await L('#pWhere').innerText();record('US01-Z01-practice',overview.includes(de?'5 von 10 Quests zum Üben freigegeben':'5 of 10 quests available for practice'),overview.slice(0,115));
  record('US01-Z01-singular',overview.includes(de?'1 von 1 Quest zum Üben freigegeben':'1 of 1 quest available for practice'),overview.match(/1 (?:von|of) 1[^\n]*/)?.[0]);
  record('US01-Z02-legend',new RegExp(de?'noch keine Einstufung':'not yet rated','i').test(overview)&&!new RegExp(de?'noch nicht geübt':'not practiced yet','i').test(overview),overview.slice(-420));
  const math=await L(tile('maths')).innerText(),ax=await L(tile('maths')).ariaSnapshot();
  record('US01-S02-codes',marks.every(x=>new RegExp('(^|\\s)'+x+'(\\s|$)').test(math)),math);
  record('US01-Z02-sources',ax.includes('Time & Numbers')&&ax.includes(de?'Schule':'School')&&ax.includes('Big Quest')&&ax.includes('Data Detective'),ax);
  const links=await L('#pWhere [data-psubj]').evaluateAll(els=>els.map(e=>e.dataset.psubj));
  record('US01-S01-paths',links.join()===Object.keys(subj).join(),links);
  await photo('#pWhere','subjects');const source=await center(tile('maths'));
  await p.keyboard.press('Enter');await wait(sum('numbers'));
  await photo(null,'closed');
  const first=await snap(sum('numbers'));record('US02-entry-visible',first.top>=first.header&&first.top+first.height<height,first);
  const text=await L(sum('numbers')).innerText(),summaryAx=await L(sum('numbers')).ariaSnapshot();
  record('US02-Z01-marker',/(^|\s)M(\s|$)/.test(text)&&text.includes(names.numbers),text);
  record('US02-Z01-accessible',summaryAx.includes(names.numbers)&&summaryAx.includes(de?'Schule':'School')&&/\bM\b/.test(summaryAx),summaryAx);
  record('US02-Z01-one',!(await L(sum('numbers')+' :is(a,button,input,[tabindex])').count()),summaryAx);
  const target=await center(sum('numbers'));
  for(const key of ['Enter','Space']){
    await p.keyboard.press(key);await frame();const observed=await snap(sum('numbers'));
    record('US02-S02-'+key,observed.open===(key==='Enter')&&observed.focused&&Math.abs(observed.top-target.top)<2&&Math.abs(observed.y-target.y)<2,observed);
    if(key==='Enter'){await photo(null,'expanded');const order=await L(card('numbers')).evaluate(el=>{const [a,b]=el.children;return [a.tagName,b.tagName,b.getBoundingClientRect().top>=a.getBoundingClientRect().bottom-1,b.getBoundingClientRect().height>0,el.nextElementSibling.getBoundingClientRect().top>=b.getBoundingClientRect().bottom]});record('US02-S02-inline',order.slice(2).every(Boolean),order);}
  }
  await p.keyboard.press('Space');await frame();const prev=await snap(sum('numbers'));
  await L('#pBack').focus();await p.keyboard.press('Enter');await wait(tile('maths'));
  const returning=await snap(tile('maths'));record('US02-Z03-overview-y',Math.abs(source.y-returning.y)<2&&Math.abs(source.top-returning.top)<2,[source,returning]);record('US02-Z03-overview-focus',returning.focused,returning);
  record('US02-Z03-overview-state',await L(tile('maths')).innerText()===math,math);
  if(mode==='quick')return;
  const jump=async (hash,sel)=>{
    await p.evaluate(hash=>location.hash=hash,hash);await p.waitForFunction(hash=>location.hash===hash,hash);await wait(sel);
  };
  const clean=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>/^bq2_.*__(locked|unlocked|ev|attempts|gaps)$/.test(k)).sort().map(k=>[k,localStorage.getItem(k)])));
  const before=await clean();
  await p.goForward();await wait(card('numbers')+'[open]');const restored=await snap(sum('numbers'));
  record('US02-Z03-history-forward',restored.open&&restored.top<height,restored);
  await p.goBack();await wait(tile('maths'));
  const listed=await L('#pGlance [data-pquest]:visible').evaluateAll(nodes=>nodes.map(el=>[el.dataset.pquest,el.dataset.pquestSubject]));
  const link='#pGlance [data-pquest]:visible';
  if(listed.length){
    const [[k,s]]=listed,origin=await L(link).first().evaluate(el=>{el.focus();return scrollY});
    await p.keyboard.press('Enter');await wait(card(k)+'[open]');
    const shown=await snap(sum(k));
    record('US02-S03-glance-target',shown.open&&shown.top>=0&&shown.top<height&&p.url().includes('#eltern/fach/'+s+'/'+k),[k,shown]);
    await p.goBack();await wait(tile('maths'));
    record('US02-S03-glance-return',Math.abs((await p.evaluate(()=>scrollY))-origin)<2,await p.evaluate(()=>[scrollY,document.activeElement?.dataset.pquest||document.activeElement.tagName]));
  }else{throw Error('Missing fixture link')}
  for(const [s,expected] of Object.entries(subj)){
    const pos=await center(tile(s));await p.keyboard.press('Enter');await wait('#pBack');
    const actual=await L('[data-parent-quest]').evaluateAll(nodes=>nodes.map(el=>el.dataset.parentQuest));
    record('US01-Z03-order-'+s,actual.join()===expected.join()&&p.url().includes('#eltern/fach/'+s),actual);
    if(!expected.length){
      const locked=await L('[data-coming-quest]').evaluateAll(nodes=>nodes.map(el=>el.dataset.comingQuest));
      record('US01-S01-none',locked.join()==='library,poetry'&&await L('[data-punlock]').count()===2,locked);
    }
    for(const k of actual){
      const here=sum(k),row=await center(here),panel=card(k);
      const body=await L(here).evaluate(el=>[el.getBoundingClientRect().width,el.parentElement.getBoundingClientRect().width,getComputedStyle(el).textDecorationLine,el.querySelectorAll('button,a,input').length,el.scrollWidth-el.clientWidth]);
      record('US02-S01-one-'+k,body[2]==='none'&&body[3]===0&&body[4]<2&&row.left>=0&&row.right<=row.width&&row.height>=44,body);
      for(const [i,key] of ['Space','Enter'].entries()){
        await p.keyboard.press(key);await frame();const current=await snap(here),content=await L(panel+' [data-ppreview]').isVisible();
        record('US02-S02-'+k+'-'+key,current.focused&&current.open===!i&&content===!i&&Math.abs(current.top-row.top)<2&&Math.abs(current.y-row.y)<2,[row.y,current.y,row.top,current.top,current.focused,current.open,content]);
      }
    }
    if(s==='maths'){
      const sel=sum('numbers');
      for(const [area,part] of [['marker',.07],['text',.4],['arrow',.94]]){
        await center(sel);
        for(const toggle of [true,false]){
          const box=await L(sel).boundingBox();
          await p.touchscreen.tap(box.x+box.width*part,box.y+box.height*.5);await frame();
          const obs=await snap(sel);record('US02-S01-touch-'+area+'-'+toggle,obs.open===toggle,obs.open);
        }
      }
      const back=await center('#pBack');await p.keyboard.press('Tab');await frame();
      const landed=await snap(sel);record('US02-S02-tab',landed.focused,[back.y,landed]);
      await L(sel).press('Enter');await wait(card('numbers')+'[open]');
      const preview='[data-ppreview="numbers"]',beforePreview=await center(preview);
      await p.keyboard.press('Enter');await wait('#play:not([hidden])');await p.goBack();await wait(card('numbers')+'[open]');
      const afterPreview=await snap(preview);
      record('US02-S03-preview',Math.abs(beforePreview.top-afterPreview.top)<2&&afterPreview.open,[beforePreview.top,afterPreview.top,afterPreview.active]);
    }
    await p.goBack();await wait(tile(s));
    const ret=await snap(tile(s));record('US02-S03-return-'+s,ret.focused&&Math.abs(ret.top-pos.top)<2&&Math.abs(ret.y-pos.y)<2,[ret.focused,ret.y,pos.y,ret.top,pos.top]);
  }
  for(const [s,k] of [['maths','wordprob'],['science','graphs'],['english','sentences'],['deutsch','anleitung'],['learner','team'],['events','music']]){
    await jump('#eltern/fach/'+s+'/'+k+'?kind='+ids[0],card(k)+'[open]');
    const obs=await snap(sum(k));record('US02-Z03-direct-'+s,obs.open&&obs.top>=0&&obs.top<height&&obs.top>=obs.header,[obs.top,obs.header,obs.focused]);
  }
  await jump('#eltern/fach/reading/library?kind='+ids[0],'[data-coming-quest=library]');
  record('US01-locked-deep',!(await L(card('library')).count())&&!(await L('[data-ppreview="library"]').count()),await L('[data-coming-quest]').count());
  await jump('#eltern/fach/maths/numbers?kind='+ids[2],'#pRouteUnavailable');
  const denied=await L('#aboutBody').innerText();record('US01-deny',!(await L('[data-parent-quest],#pWhere').count())&&!denied.includes('Synthetic Restricted'),await L('#pRouteUnavailable').isVisible());
  await p.goBack();await wait('[data-coming-quest=library]');
  await jump('#eltern/fach/maths/numbers?kind='+ids[0],card('numbers')+'[open]');
  record('US01-recover',await L(sum('numbers')).isVisible(),await L(sum('numbers')).innerText());
  const options=await L('[data-parent-child]').evaluateAll(nodes=>nodes.map(el=>el.dataset.parentChild));
  record('US01-options',options.length===2&&!options.includes(kids[2]),options);
  for(const i of [1,0,1,0]){
    await A.elternKindWaehlen(p,kids[i]);await wait(tile('maths'));
    const overview=await L(tile('maths')).innerText(),title=await L('#pWhere h2').innerText();
    const seen=await L('[data-selected-child]').getAttribute('data-selected-child');
    record('US02-Z03-switch-'+i,seen===kids[i]&&title.includes(data[i].name)&&overview.includes((i?'9':'5')+(de?' von 10':' of 10'))&&!(await L('[data-parent-quest]').count())&&(!i?overview===math:overview!==math),[title,overview]);
    if(i){
      await L(tile('reading')).click();await wait(sum('library'));
      for(const k of ['library','poetry']){
        const here=sum(k);await center(here);await p.keyboard.press('Enter');await frame();const obs=await snap(here);
        record('US02-reading-'+k,obs.focused&&obs.open&&await L(card(k)+' [data-ppreview]').isVisible(),[obs.focused,obs.open]);
      }
      await L('#pBack').click();await wait(tile('maths'));
      await L(tile('maths')).click();await wait(sum('times'));
      const actual=await L('[data-parent-quest]').evaluateAll(nodes=>nodes.map(el=>el.dataset.parentQuest));
      record('US02-Z03-extended',actual.join()==='numbers,combos,wordprob,detective,times,fractions,area,elapsed,mass',actual);
      for(const k of ['times','fractions','area','elapsed','mass']){
        const here=sum(k);await center(here);await p.keyboard.press('Space');await frame();const obs=await snap(here);
        record('US02-extended-'+k,obs.focused&&obs.open&&await L(card(k)+' [data-ppreview]').isVisible(),[obs.focused,obs.open]);
      }
    }
  }
  record('US01-stable-state',JSON.stringify(before)===JSON.stringify(await clean()),'ev, attempts, locked, unlocked, gaps');
  const rootFont=await p.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).fontSize));
  await p.addStyleTag({content:'html {font-size:'+(rootFont*1.5)+'px !important}'});
  await frame();
  for(const [i,selector] of ['#pWhere',tile('maths'),tile('reading')].entries()){
    const diff=await L(selector).evaluate(el=>[el.scrollWidth-el.clientWidth,document.documentElement.scrollWidth-innerWidth]);
    record('US01-150-'+i,diff.every(n=>n<2),diff);
  }
  await L(tile('maths')).click();await wait(sum('numbers'));
  for(const k of subj.maths){
    const sel=sum(k),st=await center(sel),diff=await L(sel).evaluate(el=>[el.scrollWidth-el.clientWidth,document.documentElement.scrollWidth-innerWidth]);await p.keyboard.press('Enter');await frame();const o=await snap(sel);
    record('US02-150-'+k,diff.every(n=>n<2)&&o.focused&&o.open&&Math.abs(o.top-st.top)<2,[diff,o.focused,o.open,st.top,o.top]);
  }
 }finally{record('browser',fehler.length===0,fehler);await ctx.close()}
}
try{
 mkdirSync(out);for(const cfg of configs)await check(cfg);
} catch(error){console.error(error.message.slice(0,510));meta.invalid=error.message.slice(0,130);process.exitCode=2}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 meta.ms=Date.now()-start;meta.post=git('status','--porcelain','--untracked-files=no');
 meta.scope={};
 for(const scope of ['F01','external-preview']){
   const checks=rows.filter(r=>r.scope===scope);
   meta.scope[scope]={passed:checks.filter(r=>r.status==='passed').length,failed:checks.filter(r=>r.status==='failed').length};
 }
 meta.result={passed:rows.filter(r=>r.status==='passed').length,failed:rows.filter(r=>r.status==='failed').length};
 if(!process.exitCode && meta.result.failed)process.exitCode=1;meta.exitCode=process.exitCode||0;
 console.log(meta.result,meta.ms);writeFileSync(out+'/qa.json',JSON.stringify({meta,rows},null,2)+'\n');
 assert.equal(meta.post,pre);assert.equal(digest(app),sha);
}
