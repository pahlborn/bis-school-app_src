import {PNG,assert,hash,tabb,fs} from './basis.mjs'
export function bbox(e){
 const b=e.getBoundingClientRect(),s=getComputedStyle(e),cx=b.x+b.width/2,cy=b.y+b.height/2
 const P=e.closest('p'),pb=P.getBoundingClientRect(),near=P.parentElement.querySelector('[data-extra=story]')?.getBoundingClientRect()
 const all=document.createTreeWalker(P,NodeFilter.SHOW_TEXT),chars=[],nodes=[]
 const overlaps=r=>r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top
 while(all.nextNode()){
 const n=all.currentNode;if(e.contains(n)||!n.textContent.trim())continue
 const r=document.createRange()
 r.selectNodeContents(n)
 if([...r.getClientRects()].some(overlaps))nodes.push(n.textContent.trim())
 for(let i=0;i<n.textContent.length;i++){
 if(!n.textContent[i].trim())continue
 r.setStart(n,i);r.setEnd(n,i+1)
 if([...r.getClientRects()].some(overlaps))chars.push(n.textContent[i])
 }
 }
 const move=Number(e.dataset.help==='storycap'?2:0),pseudo=getComputedStyle(e,"::after"),test=getComputedStyle(e,"::before");const hit=(x,y)=>e.contains(document.elementFromPoint(x,y))
 let hits=0,middle=0
 for(let y=-21.5;y<22;y++)for(let x=-21.5;x<22;x++)hits+=Number(hit(cx-move+x,cy+y))
 for(let x=-21.5;x<22;x++)middle+=Number(hit(cx-move+x,cy))
 return {move,ring:pseudo.outline,off:pseudo.outlineOffset,radius:pseudo.borderRadius,buttonRadius:s.borderRadius,beforeOutline:test.outline,x:b.x,y:b.y,w:b.width,h:b.height,cx,cy,scrollY,hits,middle,corners:[-21.99,21.99].every(x=>[-21.99,21.99].every(y=>hit(cx-move+x,cy+y))),font:s.fontSize,focus:e===document.activeElement&&e.matches(':focus-visible'),outline:s.outline,offset:s.outlineOffset,inview:b.y>=5&&b.bottom<=innerHeight-5&&b.x>=5&&b.right<=innerWidth-5,over:b.right-pb.right,gap:near?near.left-b.right:null,overflow:document.documentElement.scrollWidth-innerWidth,nodes,chars}
}
export async function pixels(p,sel,m,id,saveSamples){
 const e=p.locator(sel)
 const clip={x:Math.floor(m.x)-6,y:Math.floor(m.y)-6,width:Math.ceil(m.w)+13,height:Math.ceil(m.h)+13}
 const shot=async label=>{
 const img=await p.screenshot({clip})
 if(saveSamples)fs.writeFileSync(id+'-'+label+'.png',img)
 return PNG.sync.read(img)
 }
 const prev=await e.evaluate(el=>[el.getAttribute('style'),el.closest('p').getAttribute('style')])
 const A=await shot('fokus')
 const layer=await p.addStyleTag({content:'html body #aboutBody .bq-setting-toggle .info-btn[data-help="storycap"]:focus-visible::after, html body #aboutBody .bq-setting-toggle .info-btn[data-help="storycap"]:focus-visible::before {outline-color:transparent !important}'})
 let B,C,D
 try{
 await e.evaluate(el=>el.style.setProperty('outline-color','transparent','important'))
 B=await shot('symbol')
 await e.evaluate(el=>{for(const k of ['color','text-decoration-color','-webkit-text-fill-color'])el.style.setProperty(k,'transparent','important')})
 C=await shot('text')
 await e.evaluate(el=>el.closest('p').style.setProperty('opacity','0','important'))
 D=await shot('leer')
 }finally{
 await layer.evaluate(s=>s.remove());await e.evaluate((el,[a,b])=>{for(const [v,k] of [[el,a],[el.closest('p'),b]])if(k===null)v.removeAttribute('style');else v.setAttribute('style',k)},prev)
 }
 assert.deepEqual(await e.evaluate(bbox),m)
 const diff=(a,b,i)=>a.data.readUInt32BE(4*i)!==b.data.readUInt32BE(4*i)
 let touching=0,contacts=[],glyph=[],ink=[],outline=0,cross=0,intersects=0
 for(let i=0;i<A.width*A.height;i++){
 const xy=[clip.x+(i%A.width)+.5,clip.y+Math.floor(i/A.width)+.5]
 const ring=diff(A,B,i),icon=diff(B,C,i),text=diff(C,D,i)
 if(icon&&ring)touching++;if(icon)glyph.push(xy)
 if(text)ink.push(xy)
 if(ring)outline++
 if(ring&&text){cross++;contacts.push(xy)}
 if(icon&&text)intersects++
 }
 assert.ok(glyph.length>0&&outline>0)
 const checked=await e.evaluate((el,[glyph,ink])=>{
 const test=([x,y])=>el.contains(document.elementFromPoint(x,y))
 const misses=glyph.filter(pt=>!test(pt))
 return {misses:misses.length,firstMiss:misses[0],textHits:ink.filter(test).length}
 },[glyph,ink])
 const edge=[[1,0],[-1,0],[0,1],[0,-1]].map(([u,v])=>{
 const metric=pt=>u*pt[0]+v*pt[1]-.001*Math.abs(u*(pt[1]-m.cy)+v*(pt[0]-m.cx))
 return glyph.reduce((a,b)=>metric(a)>=metric(b)?a:b)
 })
 return {touching,hashFocus:hash(A.data),hashIdle:hash(B.data),hashInk:hash(C.data),outline,cross,contacts,intersects,visible:glyph.length,...checked,edge}
}
export async function targets(p,topic,o,id,saveSamples){
 const sel='[data-help="'+topic+'"]',info=p.locator(sel)
 const tabs=await tabb(p,sel,topic==='abgleich')
 const m=await info.evaluate(bbox)
 assert.ok(m.focus&&m.inview)
 const data=await pixels(p,sel,m,id+'-'+topic,saveSamples)
 const title=topic==='storycap'?(o.lang==='en'?'Pisolala stories':'Pisolala-Geschichten'):(o.lang==='en'?'Sync':'Abgleich')
 const toggles=()=>p.locator('[data-extra]').evaluateAll(es=>es.map(e=>e.getAttribute('aria-checked')))
 const before=await toggles(),actions=[]
 async function act(key,offset){
 const b=await info.evaluate(el=>{const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})
 const pt=offset&&[b[0]+offset[0],b[1]+offset[1]]
 const hit=pt&&await p.evaluate(([x,y])=>{const el=document.elementFromPoint(x,y);return el?.dataset.help||el?.tagName},pt)
 if(key==='Touch')await p.touchscreen.tap(...pt);else if(pt)await p.mouse.click(...pt);else await p.keyboard.press(key)
 const opened=await p.locator('#helpDlg').isVisible()
 const correct=opened&&(await p.locator('#helpTitle').innerText())===title
 if(opened)await p.keyboard.press('Escape')
 const back=await info.evaluate(el=>el===document.activeElement)
 actions.push({key,pt,hit,opened,correct,back})
 }
 await act('Enter');await act('Space')
 await act('Mitte',[0,0])
 for(const [i,[x,y]] of data.edge.entries())await act(['rechts','links','unten','oben'][i],[x-m.cx,y-m.cy])
 if(o.width===390&&o.lang==='en'&&o.font===32&&topic==='storycap')await act('A01',[16.5,0])
 for(const x of [-21.5,21.5])for(const y of [-21.5,21.5])await act('Ecke',[x-2,y])
 await act('Touch',[16.5,0])
 const same=JSON.stringify(before)===JSON.stringify(await toggles())
 return {topic,tabs,m,data,actions,same}
}
export async function toggles(p){
 const result=[]
 const state=()=>p.locator('[data-extra]').evaluateAll(es=>Object.fromEntries(es.map(e=>[e.dataset.extra,e.getAttribute('aria-checked')])))
 for(const key of ['story','joke']){
 const target=p.locator('[data-extra="'+key+'"]')
 const initial=await state()
 const old=initial[key],value=old==='true'?'false':'true'
 await target.click()
 const mid=await state()
 const open=await p.locator('#helpDlg').isVisible()
 await target.tap()
 const back=await state()
 const ok=JSON.stringify(mid)===JSON.stringify({...initial,[key]:value})&&JSON.stringify(back)===JSON.stringify(initial)&&!open&&!await p.locator('#helpDlg').isVisible()
 result.push({key,initial,mid,back,ok})
 }
 return result
}
