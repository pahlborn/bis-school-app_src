import { mkdirSync,writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { sha256 } from './cards.mjs';

// Optical measurements relative to the rendered card. CSS widths include borders.
export function measure(card) {
  const box=card.getBoundingClientRect();
  const n=x=>Math.round(x*100)/100;
  const position=r=>[n(r.x-box.x),n(r.y-box.y),n(r.width),n(r.height)];
  const css=(e,pseudo)=>getComputedStyle(e,pseudo);
  const cssText=(c,keys)=>Object.fromEntries(keys.split(' ').map(k=>[k,c[k]]));
  const paint='color backgroundColor borderTop borderRadius boxShadow';
  const style=e=>cssText(css(e),paint+' fontFamily fontWeight fontSize lineHeight letterSpacing padding margin gap textAlign');
  const pseudo=(e,name)=>{
    const c=css(e,name);
    if(c.display==='none'||['none','normal'].includes(c.content))return null;
    return cssText(c,paint+' left top bottom width height boxSizing');
  };
  const rect=e=>e&&position(e.getBoundingClientRect());
  const visible=e=>e.getClientRects().length&&e.getBoundingClientRect().width>0;
  const inspect=e=>e&&({box:rect(e),text:e.innerText??e.textContent,style:style(e)});
  const select=(q,p=card)=>[...p.querySelectorAll(q)].filter(visible);
  const first=(q,p)=>select(q,p)[0]??null;
  const item=(q,p)=>inspect(first(q,p));
  const title=item('h2');
  const history=first('.history, .qh-history, .passessment, [data-journey], .pquest-history, .phistory');
  const milestones=select('[data-milestone], .history ol > li, .phistory ol > li, [data-journey] ol > li');
  const stations=milestones.map(e=>({
    kind:e.dataset.milestone||e.className||e.getAttribute('aria-current')||'',
    ...inspect(e),label:item('b,strong',e),notes:select('small',e).map(inspect),
    level:item('.level,.qh-level,.pst,.bq-rating-outline,.plevel,.pquest-level,[data-level]',e),
    marker:pseudo(e,'::before'),line:pseudo(e,'::after'),
    moon:item('svg',e),paths:select('svg path',e).map(p=>p.getAttribute('d'))
  }));
  const scores=select('.score,.qh-score,.pgrade,[data-grade-score-box]');
  const bars=select('.bar,.qh-bar,.paccuracy,.pbars');
  const segments=select('.segments i,.qh-segments i,.bq-answer-segments i,.psegments i');
  const details=select('details').map(e=>({
    part:e.dataset.part||e.dataset.parentPart||e.className||'',
    open:e.open,box:rect(e),heading:item(':scope > summary',e),text:e.innerText
  }));
  // Layout fragments, used for line breaks only inside the visible history.
  // Descendants of closed details can still have layout boxes in Chromium.
  // The rendered text is always read via innerText, never inferred from fragments.
  const text=[];
  const outside=[];
  const iter=document.createTreeWalker(card,NodeFilter.SHOW_TEXT);
  for(let t=iter.nextNode();t;t=iter.nextNode()){
    if(!t.textContent.trim())continue;
    const r=document.createRange();r.selectNodeContents(t);
    const lines=[...r.getClientRects()].filter(a=>a.width>0&&a.height>0).map(position);
    if(!lines.length)continue;
    const node=t.parentElement;
    text.push({value:t.textContent,lines,style:cssText(css(node),'fontFamily fontWeight fontSize color')});
    if(lines.some(([x,y,w])=>x<-.5||x+w>box.width+.5))outside.push(t.textContent);
  }
  return {
    docWidth:document.documentElement.clientWidth,theme:document.documentElement.dataset.theme,
    cardLang:card.closest('[lang]')?.lang,
    clip:{x:Math.floor(box.left+scrollX),y:Math.floor(box.top+scrollY),
      width:Math.ceil(box.right+scrollX)-Math.floor(box.left+scrollX),
      height:Math.ceil(box.bottom+scrollY)-Math.floor(box.top+scrollY),scale:1},
    lang:document.documentElement.lang,dpr:devicePixelRatio,
    card:inspect(card),title,history:inspect(history),stations,
    scores:scores.map(inspect),bars:bars.map(e=>({...inspect(e),
      fill:item('i,progress',e),ticks:select('.tick,.qh-tick,.qh-bar > span,.bq-threshold-tick',e).map(inspect)})),
    segments:segments.map(inspect),details,text,outside,
    overflow:Math.max(0,card.scrollWidth-card.clientWidth)
  };
}

export async function enlarge(card,scale){
  if(scale===1)return;
  await card.evaluate((root,scale)=>{
    const sizes=[root,...root.querySelectorAll('*')].map(e=>[e,parseFloat(getComputedStyle(e).fontSize)]);
    for(const [e,v] of sizes)e.style.setProperty('font-size',(v*scale)+'px','important');
  },scale);
}

// Screenshots of the initial state, all details closed, then exactly one open.
// Original state may have details open. Preserve it as a separate observation.
export async function record(card, folder, cdp) {
  mkdirSync(folder,{recursive:true});
  async function capture(state){
    const value=await card.evaluate(measure);
    let png;
    const path=join(folder,state+'.png');
    if(cdp){
      // Capture the same physical rectangle, including content below the fold,
      // without scrolling the fixture for each longer disclosure.
      const result=await cdp.send('Page.captureScreenshot',{clip:value.clip,format:'png',
        captureBeyondViewport:true,fromSurface:true,optimizeForSpeed:true});
      png=Buffer.from(result.data,'base64');
      writeFileSync(path,png);
    }else{
      png=await card.screenshot({path,animations:'disabled',timeout:30000});
    }
    value.image={sha256:sha256(png),px:[png.readUInt32BE(16),png.readUInt32BE(20)]};
    writeFileSync(join(folder,state+'.json'),JSON.stringify(value));
    return value;
  }
  const toggle=async d=>d.locator(':scope > summary').evaluate(e=>e.click());
  const details=await card.locator('details:visible').all();
  const fields=[], states=[];
  for(const d of details)fields.push(await d.evaluate(e=>e.dataset.part||e.dataset.parentPart||e.classList[0]||'detail'));
  const opened=await card.locator('details[open]:visible').all();
  if(opened.length){
    await capture('initial');states.push('initial');
    for(const d of opened)await toggle(d);
  }
  const closed=await capture('closed');states.push('closed');
  const active=await card.locator('details:visible').all();
  for(let i=0;i<active.length;i++){
    const d=active[i],part=fields[i].replace(/[^a-zA-Z0-9_-]/g,'-');
    const key=(i+1)+'-'+part;
    await toggle(d);
    const one=await capture(key);
    assert.equal(one.details.filter(x=>x.open).length,1,key);
    states.push(key);
    await toggle(d);
  }
  assert.equal(await card.locator('details[open]:visible').count(),0);
  assert.equal(await card.innerText(),closed.card.text);
  return {states,initialOpen:opened.length,width:closed.card.box[2],height:closed.card.box[3]};
}
