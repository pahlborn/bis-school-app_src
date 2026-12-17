// Nova, F-018-US01 N01. R07.10 und R07.11 unverändert auf Platte. Nur der umgebende
// Container bestimmt die Vergleichsbreite, CSS der Karte bleibt bei 100 % original.
import {chromium} from 'playwright';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';

const [phase,output,source,fixture]=process.argv.slice(2);
const rev={
 'R07.10':'fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b',
 'R07.11':'0d08f49cf1ce4fff8bccf14f43b0eb1e471fc59267d6e6b1c552617e8d3b794c'
};
const prior=['Z01','Z02','Z03','Z04','Z05','Z07','Z08','Z09','Z10','Z11','Z12'];
const added=['A1','A2','A3'];
const cases=[...prior,...added];
const sha=x=>createHash('sha256').update(x).digest('hex');
const out=resolve(output),root=resolve(source);
const isGuide=Object.hasOwn(rev,phase);
const digest=sha(readFileSync(isGuide?root:join(root,'index.html')));
const rows={phase,digest,node:process.version,list:{}};
if(isGuide)assert.equal(digest,rev[phase]);
else assert(['vorher','n01','lokal'].includes(phase));
mkdirSync(join(out,phase),{recursive:true});

function measure(card){
  const first=(e,s)=>e.querySelector(s),all=(e,s)=>[...e.querySelectorAll(s)];
  const hist=first(card,'.history,.qh-history');
  const box=hist.getBoundingClientRect();
  const rect=r=>[r.x-box.x,r.y-box.y,r.width,r.height].map(x=>+x.toFixed(2));
  function markers(e,f){
    const c=getComputedStyle(e,f);
    if(c.display==='none'||['none','normal'].includes(c.content))return null;
    return [c.width,c.height,c.left,c.top,c.bottom,c.color,c.backgroundColor,c.borderTop,c.boxShadow];
  }
  function item(e){
    if(!e)return null;
    const c=getComputedStyle(e);
    return {box:rect(e.getBoundingClientRect()),font:[c.fontSize,c.fontWeight,c.lineHeight],paint:[c.color,c.backgroundColor,c.borderTop]};
  }
  const lines=[];
  const walk=document.createTreeWalker(hist,NodeFilter.SHOW_TEXT);
  for(let n=walk.nextNode();n;n=walk.nextNode()){
    if(!n.nodeValue.trim())continue;
    const range=document.createRange();range.selectNodeContents(n);
    lines.push([...range.getClientRects()].filter(x=>x.width&&x.height).map(rect));
  }
  return {
    width:card.getBoundingClientRect().width,history:rect(box),
    margin:[box.x-card.getBoundingClientRect().x,box.y-card.getBoundingClientRect().y],
    lang:card.closest('[lang]')?.lang,theme:getComputedStyle(card).backgroundColor,
    text:hist.innerText.replace(/\s+/g,' ').trim(),lines,
    overflow:Math.max(0,card.scrollWidth-card.clientWidth,hist.scrollWidth-hist.clientWidth,
      ...lines.flat().map(([x,,w])=>Math.ceil(Math.max(-x,x+w-box.width)-.5))),
    stations:all(hist,'ol > li').map(e=>({
      name:first(e,'b').innerText,when:all(e,'small').map(x=>x.innerText),
      level:first(e,'.level,.qh-level')?.innerText,
      shape:item(e),label:item(first(e,'b')),date:item(first(e,'small')),
      badge:item(first(e,'.level,.qh-level')),marker:markers(e,'::before'),line:markers(e,'::after'),
      moon:item(first(e,'svg')),symbol:all(e,'svg path').map(x=>x.getAttribute('d'))})),
    score:item(first(hist,'.score,.qh-score')),bar:item(first(hist,'.bar,.qh-bar')),fill:item(first(hist,'.bar i,.qh-bar i')),
    details:all(card,'details').map(x=>[x.dataset.part||x.className,x.open,x.querySelector('summary').innerText])
  };
}
async function record(id,card,lang,width,theme,font){
  const key=[id,lang,width,theme,font].join('-');
  const target=width===390?354:820;
  const full=card;
  if(phase==='lokal')card=card.locator(':scope > .pquest-body');
  const natural=await card.evaluate(async el=>{await document.fonts.ready;return el.getBoundingClientRect().width});
  // Only ignore the random child key in the school link. Leave the entire
  // target path, any other parameters, text, structure and classes intact.
  const html=sha(await full.evaluate(x=>{
    const copy=x.cloneNode(true);
    for(const a of copy.querySelectorAll('a[href^="#eltern/evaluation/"]'))
      a.setAttribute('href',a.getAttribute('href').replace(/([?&]kind=)[^&#]+/,'$1KIND'));
    return copy.outerHTML;
  }));
  if(process.env.HTML_ONLY==='1'){rows.list[key]={html};return}
  const native=phase==='lokal'?await card.evaluate(measure):null;
  if(native&&id==='A1'&&lang==='de'&&width===390&&theme==='light'&&font===100)
    await full.screenshot({path:join(out,phase,'Nativ.png'),animations:'disabled'});
  const result=await card.evaluate(async (el,[target,percent])=>{
    const host=el.parentElement.matches('.pquest')?el.parentElement:el.closest('#cards,.pquests');
    if(Math.abs(el.getBoundingClientRect().width-target)>.01){
      const offset=(host.getBoundingClientRect().width-target)/2;
      host.style.setProperty('width',target+'px','important');
      host.style.setProperty('margin-inline',host.matches('.pquest')?offset+'px':'auto','important');
    }
    const els=[el,...el.querySelectorAll('*')];
    const sizes=els.map(e=>parseFloat(getComputedStyle(e).fontSize));
    if(percent!==100)els.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*percent/100+'px','important'));
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(resolve));
    return document.documentElement.clientWidth;
  },[target,font]);
  const m=await card.evaluate(measure);
  assert.equal(m.width,target,key);
  assert.equal(m.lang,lang==='de'?'de':'en-US',key);
  assert.equal(m.theme,theme==='light'?'rgb(255, 252, 241)':'rgb(26, 35, 56)',key);
  assert(m.text.length>0,key);
  assert(m.details.every(([,open])=>!open),key);
  const rec=rows.list[key]={natural,inside:result,html,...m};
  if(native)rec.native=native;
  if(phase!=='R07.10'){
    const opened=await card.evaluate(el=>{
      const hist=el.querySelector('.history,.qh-history'),initial=hist.innerText;
      const all=[...el.querySelectorAll('details')];
      return all.map(d=>{
        const toggle=d.querySelector(':scope > summary');
        toggle.click();
        if(!d.open||all.filter(e=>e.open).length!==1||hist.innerText!==initial)throw new Error('unexpected disclosure state');
        const record={
          part:d.dataset.part||'support',height:+d.getBoundingClientRect().height.toFixed(2),
          text:d.innerText.replace(/\s+/g,' ').trim(),
          overflow:Math.max(el.scrollWidth-el.clientWidth,d.scrollWidth-d.clientWidth)
        };
        toggle.click();
        if(d.open||hist.innerText!==initial)throw new Error('failed to return');
        return record;
      });
    });
    rec.opened=opened.map(v=>({...v,text:sha(v.text)}));
  }
  const brief=lang==='de'&&width===390&&theme==='light'&&font===100;
  const extra=id==='A3'&&lang==='en'&&theme==='dark'&&
    ((width===1280&&font===100)||(width===390&&font===150));
  if((brief||extra)&&phase!=='R07.10'&&(phase!=='lokal'||added.includes(id))){
    const part=card.locator('.history,.qh-history');
    const png=await part.screenshot({path:join(out,phase,key+'.png'),animations:'disabled'});
    rec.image=sha(png);
    if(id==='A1'&&brief)await card.screenshot({path:join(out,phase,'Ganz.png'),animations:'disabled'});
  }
  await card.evaluate(el=>{
    const host=el.parentElement.matches('.pquest')?el.parentElement:el.closest('#cards,.pquests');
    host.style.removeProperty('width');
    host.style.removeProperty('margin-inline');
  });
}
function save(){writeFileSync(join(out,phase+'.json'),JSON.stringify(rows))}
const wanted=i=>(!process.env.IDS||process.env.IDS.split(',').includes(i));
if(isGuide){
  const b=await chromium.launch();
  rows.browser=b.version();
  try{
    for(const width of [390,1280]){
      const page=await b.newPage({viewport:{width,height:1600},locale:'de-DE',timezoneId:'UTC'});
      const errors=[];
      page.on('pageerror',e=>errors.push(String(e)));
      page.setDefaultTimeout(7500);
      await page.route(/^https?:/, req=>req.abort());
      await page.goto(pathToFileURL(root).href+'#quest');
      const frame=page.frameLocator('[data-quest-seven] iframe');
      const card=frame.locator('#cards > article.card');
      await card.waitFor({state:'attached'});
      for(const theme of ['light','dark']){
        if(theme==='dark'){
          await page.locator('#sg-controls-toggle').click();
          await page.locator('select[name=theme]').selectOption(theme,{force:true});
          await page.locator('#sg-controls-toggle').click();
        }
        for(const lang of ['de','en']){
          if((await card.evaluate(x=>x.closest('[lang]').lang)).slice(0,2)!==lang)await frame.locator('#lang').click();
          for(const [i,id] of cases.entries()){
            if(!wanted(id)||phase==='R07.10'&&added.includes(id))continue;
            for(const font of [100,150]){
              await frame.locator('#caseGroup').selectOption(i<5?'0':i<8?'1':i<11?'2':'3');
              await frame.locator('#switcher button[data-i="'+i+'"]').evaluate(b=>b.click());
              assert.equal(await frame.locator('#switcher [aria-pressed=true]').getAttribute('data-i'),String(i));
              await record(id,card,lang,width,theme,font);
            }
          }
          console.log(phase,width,theme,lang,Object.keys(rows.list).length);
          save();
        }
      }
      assert.deepEqual(errors,[]);
      await page.close();
    }
  }finally{await b.close()}
}
else{
  const time=fixture?pathToFileURL(resolve(fixture)):new URL('../n01-fixture.mjs',import.meta.url);
  const old=pathToFileURL(join(root,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'));
  rows.fixture=[time,old].map(f=>sha(readFileSync(f)));
  process.chdir(root);
  for(const id of [...added,...prior].filter(wanted)){
    const {openFixture}=await import(added.includes(id)?time:old);
    const env=await openFixture({root,id});
    try{
      rows.browser=env.page.context().browser().version();
      for(const width of [390,1280])for(const lang of ['de','en'])for(const theme of ['light','dark'])for(const font of [100,150]){
        const card=await env.show({lang,theme,viewport:{width,height:1600}});
        await record(id,card,lang,width,theme,font);
      }
      assert.deepEqual(env.errors,[]);
      console.log(phase,id,Object.keys(rows.list).length);
      save();
    } finally {await env.close()}
  }
}
