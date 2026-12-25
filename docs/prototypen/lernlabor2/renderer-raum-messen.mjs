// Only markup and declared actions. The shell owns listeners, language and evidence.
export const RAUM_MESSEN_STYLE = `
.rmm-stack{display:grid;gap:12px;min-width:0}.rmm-picture{display:block;width:100%;height:auto;max-width:480px;margin:auto;color:var(--bq-ink,#19344a)}
.rmm-actions{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.rmm-actions>*{max-width:100%}.rmm-field{display:grid;gap:4px;min-width:0}.rmm-field input,.rmm-field textarea{box-sizing:border-box;width:100%;max-width:100%}
.rmm-cell-list{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;min-width:0}.rmm-cell-list button{min-width:0;min-height:44px;padding:4px;word-break:normal}.rmm-actions button[aria-pressed=true],.rmm-cell-list button[aria-pressed=true]{outline:3px solid var(--bq-focus,#2366a1);outline-offset:-3px;background:var(--bq-info-bg,#e6f0ff)}
.rmm-grid-wrap{display:grid;gap:8px;min-width:0}.rmm-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.rmm-row>label{flex:1 1 120px}.rmm-key{display:flex;gap:12px;flex-wrap:wrap}.rmm-note{font-size:.9em;color:var(--bq-muted,#4c6378)}.rmm-error{color:var(--bq-danger,#8d2534)}.rmm-states{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px}.rmm-list{margin:0;padding-inline-start:22px}.rmm-compact{max-width:320px}.rmm-status{min-height:1.4em}
`;
export function createRaumMessenRenderer(M,H,C){
 const T=C.rmm, esc=H?.esc||((s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
 const format=(s,data={})=>String(s??'').replace(/\{(\w+)\}/g,(_,k)=>String(data[k]??''));
 const label=(key)=>T[key]??key;
 const netLabel=(value,length)=>value==='tri'?'△ 3–4–5':value?`${value.slice(1)}×${length}`:'…';
 const code=(key)=>C.feedback[key]||key;
 const ref=n=>`${String.fromCharCode(65+n%8)}${Math.floor(n/8)+1}`;
 const button=(r,a,text,pressed,disabled=false,attrs='')=>`<button type="button" class="bq-button bq-button--secondary" data-action="model" data-route="${esc(r)}" data-model="${esc(JSON.stringify(a))}" data-render="true" ${pressed===undefined?'':`aria-pressed="${pressed?'true':'false'}"`} ${disabled?'disabled':''} ${attrs}>${esc(text)}</button>`;
 const buttons=(r,list)=>`<div class="rmm-actions">${list.map(([a,text,pressed,disabled])=>button(r,a,text,pressed,disabled)).join('')}</div>`;
 const input=(r,type,value,text,extra='',suffix='')=>{const id=`rmm-${r}-${type}${suffix}`;return `<label class="rmm-field bq-field" for="${esc(id)}">${esc(text)}<input class="bq-input" id="${esc(id)}" data-route="${esc(r)}" data-input="${esc(type)}" autocomplete="off" value="${esc(value)}" ${extra}></label>`;};
 const note=(r,st)=>`<label class="rmm-field bq-field" for="rmm-${esc(r)}-note">${esc(T.note)}<textarea class="bq-input" id="rmm-${esc(r)}-note" data-route="${esc(r)}" data-input="note" rows="3">${esc(st.note)}</textarea></label>`;
 const svg=(body,title=T.diagram,height=260)=>`<svg class="rmm-picture" viewBox="0 0 480 ${height}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title>${body}</svg>`;
 const text=(x,y,t,attrs='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="18" fill="currentColor" ${attrs}>${esc(t)}</text>`;
 const line=(x1,y1,x2,y2,attrs='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" ${attrs}/>`;
 const polygon=(pts,fill='#f2cd72',attrs='')=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${fill}" stroke="currentColor" stroke-width="2" ${attrs}/>`;
 const allCells=(w,h)=>Array.from({length:w*h},(_,i)=>M.cell(i%w,Math.floor(i/w)));
 function gridPicture(w,h,filled=[],special={},paths=[],axis=false){
  const unit=Math.min(48,360/w),x0=58,y0=28,height=h*unit+76;
  const cells=allCells(w,h).map(n=>{const[x,y]=M.xy(n),color=filled.includes(n)?'#f0c45b':'#fff';return `<rect x="${x0+x*unit}" y="${y0+(h-1-y)*unit}" width="${unit}" height="${unit}" fill="${color}" stroke="#8798a6"/>${special[n]?text(x0+(x+.5)*unit,y0+(h-.5-y)*unit+6,special[n]):''}`;}).join('');
  const path=paths.length?`<polyline points="${paths.map(n=>{const[x,y]=M.xy(n);return [x0+(x+.5)*unit,y0+(h-y-.5)*unit].join(',');}).join(' ')}" fill="none" stroke="#995900" stroke-width="5" opacity=".75"/>`:'';
  return svg(`${cells}${path}${Array.from({length:w},(_,x)=>text(x0+(x+.5)*unit,height-14,String.fromCharCode(65+x))).join('')}${Array.from({length:h},(_,y)=>text(34,y0+(h-y-.5)*unit+6,y+1)).join('')}${axis?line(x0+4*unit,y0-12,x0+4*unit,y0+h*unit+8,'stroke-dasharray="7 4" stroke="#9d2835" stroke-width="4"'):''}`,T.diagram,height);
 }
 function cellButtons(r,w,h,action,selected=[],labels={},filter=()=>true){return `<div class="rmm-cell-list">${allCells(w,h).filter(filter).map(n=>button(r,{type:action,index:n},`${ref(n)}${labels[n]?' · '+labels[n]:''}`,selected.includes(n))).join('')}</div>`;}
 function ruler(task,offset=0,cursor=null){
  const s=task.seed,x=n=>36+n*32,y=122;
  return svg(`${line(x(s.a),65,x(s.b),65,'stroke="#9d5f00" stroke-width="9"')}${[s.a,s.b].map(n=>line(x(n),50,x(n),83,'stroke-width="3"')).join('')}<rect x="${x(offset)}" y="100" width="${Math.min(12,13-offset)*32}" height="80" rx="6" fill="#fff3c7" stroke="currentColor"/>${Array.from({length:13-offset},(_,i)=>{const n=offset+i;return line(x(n),y,x(n),y+22)+text(x(n),169,i);}).join('')}${cursor===null?'':`<circle cx="${x(cursor)}" cy="65" r="8" fill="#275b8e"/>`}${text(432,216,'cm')}`,T.model,240);
 }
 function rectangle(w,h,selected=[],angles=[],ids=false){
  const u=Math.min(290/w,155/h),ww=w*u,hh=h*u,x=(480-ww)/2,y=65,edges=[[x,y,x+ww,y],[x+ww,y,x+ww,y+hh],[x+ww,y+hh,x,y+hh],[x,y+hh,x,y]];
  return svg(`<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="#fff9df" stroke="currentColor" stroke-width="2"/>${edges.map((e,i)=>line(...e,selected.includes(i)?'stroke="#ab6500" stroke-width="8"':'')).join('')}${text(240,27,w)}${text(x+ww+55,y+hh/2,h)}${ids?edges.map((e,i)=>text((e[0]+e[2])/2+(i===1?24:i===3?-24:0),(e[1]+e[3])/2+(i===0?-12:i===2?28:0),`${T.side} ${i+1}`,'font-size="13"')).join(''):''}${angles.map(i=>{const[x1,y1]=[[x,y],[x+ww,y],[x+ww,y+hh],[x,y+hh]][i];return `<circle cx="${x1}" cy="${y1}" r="11" fill="#356a9f"/>`;}).join('')}`,T.diagram,280);
 }
 function scale(task,circular=true,marks=[]){
  const s=task.seed,point=n=>{const a=(-180+n/s.divisions*180)*Math.PI/180;return [240+165*Math.cos(a),210+165*Math.sin(a)];};
  if(!circular)return svg(`${line(48,120,432,120)}${Array.from({length:s.divisions+1},(_,i)=>{const x=48+384*i/s.divisions;return line(x,105,x,135,marks.includes(i)?'stroke="#a76000" stroke-width="6"':'')+([0,s.divisions].includes(i)?text(x,166,i===0?0:s.maximum):'');}).join('')}${line(48+384*s.pointer/s.divisions,62,48+384*s.pointer/s.divisions,110,'stroke="#914020" stroke-width="5"')}${text(240,222,s.unit)}`,T.model,250);
  const p=point(s.pointer);return svg(`<path d="M75 210 A165 165 0 0 1 405 210" fill="none" stroke="currentColor" stroke-width="2"/>${Array.from({length:s.divisions+1},(_,i)=>{const p=point(i),q=[240+(p[0]-240)*.87,210+(p[1]-210)*.87];return line(...p,...q,marks.includes(i)?'stroke="#a76000" stroke-width="6"':'')+([0,s.divisions].includes(i)?text(p[0],p[1]+28,i===0?0:s.maximum):'');}).join('')}${line(240,210,p[0],p[1],'stroke="#914020" stroke-width="5"')}${text(240,248,s.unit)}`,T.model,278);
 }
 function clock(minutes,onlyHour=false){
  const cx=240,cy=184,r=145,point=(angle,length)=>[cx+Math.sin(angle)*length,cy-Math.cos(angle)*length],hp=point((minutes%720)/720*2*Math.PI,82),mp=point((minutes%60)/60*2*Math.PI,121);
  return svg(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fffdf4" stroke="currentColor" stroke-width="3"/>${Array.from({length:60},(_,i)=>{const p=point(i/60*2*Math.PI,140),q=point(i/60*2*Math.PI,i%5?134:128);return line(...p,...q,i%5?'stroke-width="1"':'stroke-width="3"');}).join('')}${Array.from({length:12},(_,i)=>{const p=point((i+1)/12*2*Math.PI,112);return text(p[0],p[1]+6,i+1);}).join('')}${line(cx,cy,...hp,'stroke-width="9" stroke-linecap="round"')}${onlyHour?'':line(cx,cy,...mp,'stroke="#2d6596" stroke-width="5" stroke-linecap="round"')}<circle cx="${cx}" cy="${cy}" r="8" fill="currentColor"/>`,onlyHour?T.hourOnly:T.clock,370);
 }
 function readWorked(task){
  const minutes=task.seed.time%60,hour=Math.floor(task.seed.time/60)%12||12,groupsOfFive=Math.floor(minutes/5),groupMinutes=groupsOfFive*5,extra=minutes%5;
  const data={hour,nextHour:hour%12+1,groupsOfFive,groupMinutes,extra,minutes,answer:M.clockText(task.seed.time)};
  const point=(n,r)=>[240+Math.sin(n/60*2*Math.PI)*r,184-Math.cos(n/60*2*Math.PI)*r];
  const countText=(p,n,color)=>`<text x="${p[0]}" y="${p[1]+6}" text-anchor="middle" font-size="20" font-weight="700" fill="${color}">${esc(n)}</text>`;
  const arc=(from,to,r,attrs)=>{const a=point(from,r),b=point(to,r);return `<path d="M${a.join(' ')} A${r} ${r} 0 0 1 ${b.join(' ')}" fill="none" ${attrs}/>`;};
  const picture=stage=>{
   let marks='';
   if(stage==='hour'){
    const passed=point(hour%12*5,112),tip=point((task.seed.time%720)/12,82);
    marks=`<circle cx="${passed[0]}" cy="${passed[1]}" r="18" fill="none" stroke="#922d3d" stroke-width="3" data-read-hour="${hour}"/><line x1="240" y1="184" x2="${tip[0]}" y2="${tip[1]}" stroke="#922d3d" stroke-width="9" stroke-linecap="round"/>`;
   }else{
    marks=Array.from({length:groupsOfFive},(_,i)=>arc(i*5,(i+1)*5,151,`stroke="${stage==='groups'?'#2d6596':'#a6b5c2'}" stroke-width="7" data-read-group="${i+1}"`)+(stage==='groups'?countText(point((i+1)*5,171),(i+1)*5,'#244e77'):'')).join('');
    if(stage==='extra')marks+=countText(point(groupMinutes,174),groupMinutes,'#244e77')+Array.from({length:extra},(_,i)=>{const n=groupMinutes+i+1,a=point(n,127),b=point(n,146);return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#922d3d" stroke-width="5" data-read-extra="${i+1}"/>`+arc(n-1,n,153,'stroke="#922d3d" stroke-width="5"');}).join('')+countText(point(minutes,174),minutes,'#922d3d');
   }
   return clock(task.seed.time).replace('</svg>',`<g data-read-stage="${stage}" aria-hidden="true">${marks}</g></svg>`);
  };
  return `<div class="rmm-stack"><ol class="rmm-list">${['hour','groups','extra'].map((stage,i)=>`<li><p>${esc(format(T.worked.readSteps[i],data))}</p>${picture(stage)}</li>`).join('')}</ol><p>${esc(format(T.worked.readAnswer,data))}</p><p class="rmm-note">${esc(T.solutionBoundary)}</p></div>`;
 }
 function scaleWorked(task){
  const s=task.seed,lower=0,upper=s.maximum,gaps=s.divisions,step=(upper-lower)/gaps,pointerCount=s.pointer,mass=lower+pointerCount*step;
  const data={lower,upper,gaps,span:upper-lower,step,pointerCount,mass,pointerGaps:pointerCount===1?T.oneMarkedGap:`${pointerCount} ${T.markedGaps}`};
  const point=(n,r)=>{const a=(-180+n/gaps*180)*Math.PI/180;return [240+r*Math.cos(a),210+r*Math.sin(a)];};
  const countText=(p,n,color)=>`<text x="${p[0]}" y="${p[1]+6}" text-anchor="middle" font-size="20" font-weight="700" fill="${color}">${esc(n)}</text>`;
  const picture=stage=>{
   const paths=Array.from({length:gaps},(_,i)=>{const a=point(i,174),b=point(i+1,174),active=stage==='gaps'||(stage==='unit'?i===0:i<pointerCount),color=active?'#9b6100':'#bac6d1';
    return `<path d="M${a.join(' ')} A174 174 0 0 1 ${b.join(' ')}" fill="none" stroke="${color}" stroke-width="${active?7:3}" data-scale-gap="${i+1}"${stage==='unit'&&i===0?` data-scale-step="${step}"`:''}${stage==='pointer'&&i<pointerCount?' data-scale-counted="true"':''}/>`+(stage==='gaps'?countText(point(i+.5,196),i+1,'#825000'):'');
   }).join('');
   let marks=paths;
   if(stage==='unit')marks+=countText(point(.5,196),`${step} g`,'#825000');
   if(stage==='pointer')marks+=Array.from({length:pointerCount},(_,i)=>{const p=point(i+1,165);return `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#922d3d"/>`+countText(point(i+1,191),`${lower+(i+1)*step} g`,'#922d3d');}).join('');
   return scale(task).replace('</svg>',`<g data-scale-stage="${stage}" aria-hidden="true">${marks}</g></svg>`);
  };
  return `<div class="rmm-stack"><ol class="rmm-list">${['gaps','unit','pointer'].map((stage,i)=>`<li><p>${esc(format(T.worked.scaleSteps[i],data))}</p>${picture(stage)}</li>`).join('')}</ol><p class="rmm-note">${esc(T.solutionBoundary)}</p></div>`;
 }
 function clockControls(r,st){return `<p class="rmm-note">${esc(T.coupled)}</p>${clock(st.model.minutes)}${buttons(r,[-60,-5,-1,1,5,60].map(n=>[{type:'clock-step',minutes:n},`${n>0?'+':''}${n} min`]))}`;}
 function angle(degrees,turn=0,length=130,benchmark=0){
  const p=(d,l=length)=>[210+Math.cos((d+turn)*Math.PI/180)*l,190-Math.sin((d+turn)*Math.PI/180)*l],a=p(0),b=p(degrees),arcStart=p(0,60),arcEnd=p(degrees,60),large=degrees>180?1:0;
  const arc=degrees===360?`<circle cx="210" cy="190" r="60" fill="#f2c86d" fill-opacity=".35" stroke="#986400"/>`:`<path d="M210 190 L${arcStart.join(' ')} A60 60 0 ${large} 0 ${arcEnd.join(' ')} Z" fill="#f2c86d" fill-opacity=".5" stroke="#986400" stroke-width="3"/>`;
  return svg(`${arc}${line(210,190,...a,'stroke-width="5"')}${line(210,190,...b,'stroke-width="5"')}<circle cx="210" cy="190" r="6" fill="currentColor"/>${benchmark?Array.from({length:benchmark/90},(_,i)=>{const p1=p(i*90,84),p2=p((i+1)*90,84);return `<path d="M210 190 L${p1.join(' ')} A84 84 0 0 0 ${p2.join(' ')}" fill="none" stroke="#386d9d" stroke-width="5"/>`;}).join(''):''}`,T.diagram,400);
 }
 function pieces(task,ps){
  const pp=ps.map(p=>M.piecePoints(task,p)),all=pp.flat(),xmin=Math.min(0,...all.map(p=>p[0])),xmax=Math.max(8,...all.map(p=>p[0])),ymin=Math.min(-1,...all.map(p=>p[1])),ymax=Math.max(6,...all.map(p=>p[1])),unit=Math.min(38,400/(xmax-xmin));
  return svg(`${Array.from({length:Math.ceil(xmax-xmin)+1},(_,i)=>line(42+i*unit,20,42+i*unit,20+(ymax-ymin)*unit,'stroke="#d2dce4"')).join('')}${Array.from({length:Math.ceil(ymax-ymin)+1},(_,i)=>line(42,20+i*unit,42+(xmax-xmin)*unit,20+i*unit,'stroke="#d2dce4"')).join('')}${pp.map((p,i)=>polygon(p.map(([x,y])=>[42+(x-xmin)*unit,20+(ymax-y)*unit]),i?'#88b2db':'#f2c86d')+text(42+(ps[i].x-xmin)*unit,20+(ymax-ps[i].y)*unit-8,i+1)).join('')}`,T.diagram,Math.ceil((ymax-ymin)*unit+48));
 }
 function pieceControls(r,m){return `${buttons(r,m.pieces.map((_,i)=>[{type:'piece',index:i},`${T.piece} ${i+1}`,m.selected===i]))}${buttons(r,[['x',-1,T.left],['x',1,T.right],['y',1,T.up],['y',-1,T.down]].map(([axis,delta,t])=>[{type:'piece-move',axis,delta},t]).concat([[{type:'piece-rotate',degrees:90},T.ccw],[{type:'piece-rotate',degrees:-90},T.cw]]))}`;}
 function cubePicture(cubes,w=6,h=3){
  const maxz=Math.max(0,...cubes.map(n=>Math.floor(n/(w*h)))),base=32*(maxz+1)+21*(h-1)+45,project=(x,y,z)=>[40+32*x+17*y,base-21*y-32*z];
  return svg([...cubes].sort((a,b)=>a-b).map(n=>{const z=Math.floor(n/(w*h)),y=Math.floor(n%(w*h)/w),x=n%w,p=project(x,y,z);return polygon([p,[p[0]+32,p[1]],[p[0]+32,p[1]-32],[p[0],p[1]-32]],'#edc568')+polygon([[p[0],p[1]-32],[p[0]+17,p[1]-53],[p[0]+49,p[1]-53],[p[0]+32,p[1]-32]],'#fff0bd')+polygon([[p[0]+32,p[1]],[p[0]+49,p[1]-21],[p[0]+49,p[1]-53],[p[0]+32,p[1]-32]],'#b99044');}).join(''),T.diagram,base+30);
 }
 function scene(faces,view=0,selected=[],numbered=false){
  const theta=.35+view*Math.PI/2,c=Math.cos(theta),s=Math.sin(theta),project=([x,y,z])=>[36*(x*c-y*s)+18*(x*s+y*c),-36*z-18*(x*s+y*c)],raw=faces.map(f=>f.map(project)),all=raw.flat(),xmin=Math.min(...all.map(p=>p[0])),xmax=Math.max(...all.map(p=>p[0])),ymin=Math.min(...all.map(p=>p[1])),ymax=Math.max(...all.map(p=>p[1])),u=Math.min(400/(xmax-xmin||1),285/(ymax-ymin||1)),points=raw.map(f=>f.map(([x,y])=>[40+(x-xmin)*u,30+(y-ymin)*u]));
  return svg(points.map((f,i)=>polygon(f,selected.includes(i)?'#efc366':i%2?'#8eb6d9':'#e9d493',`fill-opacity="${selected.includes(i)?'.8':'.3'}"`)).join('')+(numbered?points.map((f,i)=>text(sum(f.map(p=>p[0]))/f.length,sum(f.map(p=>p[1]))/f.length+5,i+1)).join(''):''),T.diagram,Math.ceil(60+(ymax-ymin)*u));
 }
 function solidFaces(which=0,turn=0,selected=[]){
  const raw=which===0?[[0,0,0],[3,0,0],[3,0,4],[0,4,0],[3,4,0],[3,4,4]]:[[0,0,0],[4,0,0],[2,3,0],[2,1,4]];
  const faces=which===0?[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]:[[0,1,2],[0,1,3],[1,2,3],[2,0,3]];
  return scene(faces.map(f=>f.map(n=>raw[n])),turn,selected,true);
 }
 const sum=a=>a.reduce((n,v)=>n+v,0);
 function netPicture(task,m){
  if(m.fold){
   const L=task.seed.length,A=[0,0,0],B=[3,0,0],C=[3,0,4],D=m.fold===1?[3,0,9]:A,back=p=>[p[0],L,p[2]],frontTip=m.fold===3?C:[3,-4,0],backTip=m.fold===3?back(C):[3,L+4,0];
   return scene([[A,B,back(B),back(A)],[B,C,back(C),back(B)],[C,D,back(D),back(C)],[A,B,frontTip],[back(A),back(B),backTip]],0,[0,1,2,3,4],true);
  }
  const rects=[[60,125,90,80],[150,125,120,80],[270,125,150,80]],t1=[[60,125],[150,125],[150,25]],t2=[[60,205],[150,205],[150,305]];
  const slots=rects.map(([x,y,w,h],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${m.slots[i]?'#f4d885':'#fff'}" stroke="currentColor" stroke-width="2"/>${text(x+w/2,y+h/2+6,netLabel(m.slots[i],task.seed.length))}${text(x+w/2,y+h+22,`${T.netSlot} ${i+1}`,'font-size="13"')}`).join('');
  return svg(`${slots}${polygon(t1,m.slots[3]?'#8cb6da':'#fff')}${polygon(t2,m.slots[4]?'#8cb6da':'#fff')}${text(125,98,m.slots[3]?'△':'…')}${text(125,250,m.slots[4]?'△':'…')}${[line(150,125,150,205),line(270,125,270,205),line(60,125,150,125),line(60,205,150,205)].map((x,i)=>m.edges.includes(i)?x.replace('stroke-width="2"','stroke-width="6" stroke-dasharray="7 4"'):x).join('')}`,T.diagram,335);
 }
 function structure(task,m){
  const faces=m.parts.flatMap((p,i)=>{const w=i===2?5:1,h=i===2?1:task.seed.pillarHeight,x=p.x,z=p.z;if(i===2){const a=[x,0,z],b=[x+w,0,z],c=[x+w/2,0,z+h],back=q=>[q[0],2,q[2]];return [[a,b,c],[back(a),back(b),back(c)],[a,b,back(b),back(a)],[b,c,back(c),back(b)],[c,a,back(a),back(c)]];}return [[[x,0,z],[x+w,0,z],[x+w,0,z+h],[x,0,z+h]],[[x,0,z+h],[x,2,z+h],[x+w,2,z+h],[x+w,0,z+h]],[[x+w,0,z],[x+w,2,z],[x+w,2,z+h],[x+w,0,z+h]]];});
  return scene(faces,0);
 }
 function transformPicture(task,pose,showTarget=false){
  const original=M.transformed(task,{dx:0,dy:0,turn:0,flip:false}),current=M.transformed(task,pose),target=showTarget?M.transformed(task,{dx:task.seed.dx,dy:task.seed.dy,turn:task.seed.turn,flip:task.seed.flip}):[];
  const all=[...original,...current,...target],xmin=Math.min(-1,...all.map(p=>p[0]))-1,xmax=Math.max(8,...all.map(p=>p[0]))+1,ymin=Math.min(-1,...all.map(p=>p[1]))-1,ymax=Math.max(7,...all.map(p=>p[1]))+1,u=Math.min(33,410/(xmax-xmin)),project=p=>[32+(p[0]-xmin)*u,24+(ymax-p[1])*u];
  const poly=(p,c,attrs='')=>polygon(p.map(project),c,attrs),dot=(p,c)=>{const q=project(p);return `<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="${c}" stroke="white" stroke-width="2"/>`;};
  return svg(`${Array.from({length:Math.ceil(xmax-xmin)+1},(_,i)=>line(32+i*u,24,32+i*u,24+(ymax-ymin)*u,'stroke="#d3dce2"')).join('')}${Array.from({length:Math.ceil(ymax-ymin)+1},(_,i)=>line(32,24+i*u,32+(xmax-xmin)*u,24+i*u,'stroke="#d3dce2"')).join('')}${poly(original,'none','stroke-dasharray="6 4"')}${target.length?poly(target,'#7e8d9c','fill-opacity=".28"'):''}${poly(current,'#f2c86d','fill-opacity=".65"')}${dot(current[0],'#922d3d')}${target.length?dot(target[0],'#263e56'):''}`,T.diagram,Math.ceil((ymax-ymin)*u+48));
 }
 function mapPicture(task,m={roads:[],located:false}){
  const s=task.seed,x0=75,y0=58,u=100,lib=s.library;
  return svg(`${s.roadsX.map((r,i)=>line(x0+i*u,y0,x0+i*u,y0+3*u,m.roads.includes(r)?'stroke="#a36500" stroke-width="9"':'stroke="#8a9aa8" stroke-width="8"')+text(x0+i*u,30,T.roads[r],'font-size="13"')).join('')}${s.roadsY.map((r,i)=>line(x0,y0+i*u,x0+3*u,y0+i*u,m.roads.includes(r)?'stroke="#a36500" stroke-width="9"':'stroke="#8a9aa8" stroke-width="8"')+text(244,y0+i*u-11,T.roads[r],'font-size="14"')).join('')}<rect x="${x0+lib[0]*u+9}" y="${y0+lib[1]*u+9}" width="78" height="60" fill="${m.located?'#efc45d':'#d8e6f2'}" stroke="currentColor"/>${text(x0+lib[0]*u+48,y0+lib[1]*u+44,T.library,'font-size="13"')}<circle cx="${x0+lib[0]*u}" cy="${y0+lib[1]*u}" r="10" fill="#963e27"/>`,T.diagram,405);
 }
 function prompt(task){
  const s=task.seed,data={...s,time:s.time===undefined?'':M.clockText(s.time),start:s.start===undefined?'':M.clockText(s.start),object:T.objects[s.object],words:T.words[s.word],sw:s.source?.[0],sh:s.source?.[1],tw:s.target?.[0],th:s.target?.[1],aDims:s.a?.join?.('×'),bDims:s.b?.join?.('×'),train:s.train?.map(ref).join(', '),tree:s.tree===undefined?'':ref(s.tree),startCell:Array.isArray(s.start)?ref(M.cell(...s.start)):''};
  if(task.kind==='time-units')data.quarterAmount=s.quarters===1?T.oneQuarter:`${s.quarters} ${T.quarterHours}`;
  if(task.kind==='transform-build')data.cellWord=s.dx===1?T.oneCell:T.cells;
  return format(T.prompts[task.kind],data);
 }
 function paper(task){return format(T.paper[task.kind],task.seed);}
 function given(task){
  const s=task.seed,k=task.kind;
  switch(k){
   case 'length':return ruler(task);
   case 'perimeter':case 'polygon':case 'symmetry':return rectangle(s.w,s.h,[],[],k==='polygon');
   case 'area-compare':return `<div class="rmm-states">${rectangle(...s.source)}${rectangle(...s.target)}</div>`;
   case 'area-tile':return gridPicture(s.w,s.h);
   case 'area-grid':return svg(`${Array.from({length:s.full},(_,i)=>`<rect x="${40+i%4*65}" y="${30+Math.floor(i/4)*65}" width="65" height="65" fill="#f1ce75" stroke="currentColor"/>`).join('')}${Array.from({length:s.halves},(_,i)=>polygon([[40+i*65,160],[105+i*65,160],[40+i*65,225]])).join('')}`,T.model,250);
   case 'volume':return cubePicture(Array.from({length:s.w*s.h*s.layers},(_,i)=>i),s.w,s.h);
   case 'capacity-metric':return `<div class="rmm-key">${s.amounts.map((n,i)=>`<span>${esc(T.container)} ${i+1}: ${n} mL</span>`).join('')}<span>1 L = 1000 mL</span></div>`;
   case 'mass-metric':return `<p>${s.grams.map((n,i)=>i===1?'1 kg':`${n} g`).join(' · ')}</p>`;
   case 'scale':return scale(task);
   case 'hour':return clock(s.time,true);
   case 'read':return clock(s.time);
   case 'elapsed':return clock(s.start);
   case 'compose':return `${pieces(task,[{x:0,y:0,turn:0},{x:5,y:2,turn:0}])}<p>${s.triangle[1][0]} × ${s.triangle[2][1]} · ${esc(T.model)}</p>`;
   case 'solid':return `<div class="rmm-states"><section><h4>${esc(T.prism)}</h4>${solidFaces(0,s.view)}</section><section><h4>${esc(T.pyramid)}</h4>${solidFaces(1,s.view)}</section></div>`;
   case 'net':return `<p>${esc(T.netPiece)}: 3×${s.length}, 4×${s.length}, 5×${s.length}; △ 3–4–5; △ 3–4–5.</p>`;
   case 'congruence':return `<p>${s.a.join('×')} · ${s.b.join('×')} · ${esc(T.model)}</p>`;
   case 'angle':return angle(s.degrees);
   case 'angle-match':return angle(s.degrees,0,100);
   case 'reflect':return gridPicture(8,6,s.cells,{},[],true);
   case 'transform-read':return transformPicture(task,{dx:0,dy:0,turn:0,flip:false},true);
   case 'transform-build':return transformPicture(task,{dx:0,dy:0,turn:0,flip:false});
   case 'map-read':return mapPicture(task);
   case 'route':return gridPicture(6,6,[],{[M.cell(...s.start)]:'↑'});
   default:return `<p class="rmm-note">${esc(T.model)}</p>`;
  }
 }
 function dimensions(r,m,action='rectangle',three=false){
  const a=three?m.dims[m.active]:m.rects[m.active];return `${buttons(r,[[{type:'active',index:0},T.first,m.active===0],[{type:'active',index:1},T.second,m.active===1]])}${a.map((n,axis)=>`<div class="rmm-row"><strong>${esc([T.width,T.height,T.depth][axis])}: ${n}</strong>${buttons(r,[-1,1].map(delta=>[{type:action,axis,delta},`${delta>0?'+':'−'} 1`]))}</div>`).join('')}`;
 }
 function choice(r,st,choices){return buttons(r,choices.map(([value,text])=>[{type:'choice',value},text,st.fields.choice===value]));}
 function work(task,r,st){
  const m=st.model,s=task.seed,k=task.kind,f=st.fields;
  const numeric=(key,title)=>input(r,key,f[key],title,'inputmode="decimal"');
  const ans=(title=T.answer)=>input(r,'answer',st.answer,title,k==='read'||k==='hour'||k==='elapsed'?'inputmode="text" placeholder="h:mm"':'inputmode="decimal"');
  const choose=(values,key='choice')=>buttons(r,values.map(([value,t])=>[{type:key,value},t,f[key==='choose-unit'?'unit':key]===value]));
  if(r==='paper')return `<h4>${esc(T.paperTitle)}</h4><p>${esc(prompt(task))}</p><p>${esc(paper(task))}</p><p class="rmm-note">${esc(T.paperReason)}</p>${['estimate','capacity','balance','timer'].includes(k)?`<div class="rmm-row">${numeric('estimate',T.estimate)}${numeric('observed',T.observed)}${k==='capacity'?numeric('observedB',T.observedB):''}</div>${choose((k==='timer'?['s','min']:k==='capacity'?['mL','L']:k==='balance'?['g','kg']:['mm','cm','m']).map(v=>[v,v]),'choose-unit')}`:''}${note(r,st)}<p class="rmm-note">${esc(T.paperBoundary)}</p>`;
  switch(k){
   case 'estimate':return `${numeric('estimate',T.estimate)}${choose(['mm','cm','m','km'].map(v=>[v,v]),'choose-unit')}<p>1 cm · ${esc(T.model)}</p>${note(r,st)}`;
   case 'length':return `${ruler(task,r==='ruler'?m.offset:0,r==='distance'?m.cursor:null)}${buttons(r,[-1,1].map(delta=>[{type:r==='ruler'?'ruler-shift':'distance-step',delta},`${delta<0?T.left:T.right} 1`]))}${r==='distance'?`<p>${m.path.map(n=>n>0?'+1':'−1').join(' → ')}</p>`:''}${ans()}`;
   case 'length-units':return r==='bundle'?`<p>${m.metres} m · ${m.cm} cm</p>${svg(`<rect x="40" y="45" width="${s.cm*1.5}" height="40" fill="#ecd17a" stroke="currentColor"/>${Array.from({length:m.metres},(_,i)=>`<rect x="${40+i*150}" y="125" width="150" height="40" fill="#8bb3d8" stroke="currentColor"/>`).join('')}<rect x="${40+m.metres*150}" y="125" width="${m.cm*1.5}" height="40" fill="#ecd17a" stroke="currentColor"/>`,T.model,210)}${buttons(r,[[{type:'bundle',direction:1},'100 cm → 1 m',undefined,m.cm<100],[{type:'bundle',direction:-1},'1 m → 100 cm',undefined,m.metres===0]])}`:`${svg(`${line(50,80,430,80)}${line(50,170,430,170)}${[0,1,2,3].map(i=>text(50+i*120,60,`${i} m`)+text(50+i*120,206,`${i*100} cm`)+line(50+i*120,83,50+i*120,165,'stroke-dasharray="5 4"')).join('')}`,T.model,230)}<div class="rmm-row">${numeric('major',T.major)}${numeric('minor',T.minor)}</div>`;
   case 'perimeter':return `${r==='boundary'?rectangle(s.w,s.h,m.sides):svg([s.w,s.h,s.w,s.h].map((n,i)=>`<rect x="${30+i*110}" y="65" width="95" height="45" fill="${m.sides.includes(i)?'#edc363':'#fff'}" stroke="currentColor"/>${text(78+i*110,96,`${n} cm`)}${text(78+i*110,144,`${T.side} ${i+1}`)}`).join(''),T.model,185)}${buttons(r,[s.w,s.h,s.w,s.h].map((n,i)=>[{type:'side',index:i},`${T.side} ${i+1}: ${n} cm`,m.sides.includes(i)]))}${ans()}`;
   case 'perimeter-build':return `${r==='rectangle-grid'?`${buttons(r,[[{type:'active',index:0},T.first,m.active===0],[{type:'active',index:1},T.second,m.active===1]])}${rectangle(...m.rects[m.active])}<div class="rmm-cell-list">${Array.from({length:64},(_,i)=>button(r,{type:'rectangle-corner',x:i%8,y:Math.floor(i/8)},`${i%8+1}×${Math.floor(i/8)+1}`,m.rects[m.active][0]===i%8+1&&m.rects[m.active][1]===Math.floor(i/8)+1)).join('')}</div>`:`${dimensions(r,m)}${rectangle(...m.rects[m.active])}`}<p>${esc(T.first)}: ${m.rects[0].join('×')} · ${esc(T.second)}: ${m.rects[1].join('×')}</p>${note(r,st)}`;
   case 'area-compare':return r==='rearrange'?`${m.cut?pieces(task,m.pieces):rectangle(...s.source)}${button(r,{type:'cut'},T.cut,undefined,m.cut)}${m.cut?pieceControls(r,m):''}${note(r,st)}`:`<div class="rmm-states">${[0,1].map(board=>`<section><h4>${esc(board?T.second:T.first)}</h4>${gridPicture(board?s.target[0]:s.source[0],board?s.target[1]:s.source[1],m.marked[board].map(i=>M.cell(i%(board?s.target[0]:s.source[0]),Math.floor(i/(board?s.target[0]:s.source[0])))))}<div class="rmm-cell-list">${Array.from({length:12},(_,index)=>button(r,{type:'count-area',board,index},`${T.piece} ${index+1}`,m.marked[board].includes(index))).join('')}</div></section>`).join('')}</div>${ans()}${note(r,st)}`;
   case 'area-tile':return `${buttons(r,[[{type:'tile-unit',value:'square'},T.square,m.unit==='square'],[{type:'tile-unit',value:'circle'},T.circle,m.unit==='circle']])}${svg(m.cells.map((n,i)=>{const x=60+i%s.w*70,y=35+Math.floor(i/s.w)*70;return `<rect x="${x}" y="${y}" width="70" height="70" fill="white" stroke="currentColor"/>${n?m.unit==='square'?`<rect x="${x+3}" y="${y+3}" width="64" height="64" fill="#efd078"/>`:`<circle cx="${x+35}" cy="${y+35}" r="32" fill="#efd078"/>`:''}${n===2?`<rect x="${x+12}" y="${y+12}" width="58" height="58" fill="#8db2d9" fill-opacity=".65" stroke="#2f6295"/>`:''}`;}).join(''),T.model,210)}<p>${esc(T.tileRule)}</p><div class="rmm-cell-list">${m.cells.map((n,index)=>button(r,{type:'tile',index},`${index+1}: ${n}`,n===1)).join('')}</div>${note(r,st)}`;
   case 'area-grid':return `${given(task)}${r==='count-cells'?`<div class="rmm-cell-list">${Array.from({length:s.full+s.halves},(_,index)=>button(r,{type:'mark-cell',index},`${index<s.full?T.whole:T.half} ${index<s.full?index+1:index-s.full+1}`,m.marked.includes(index))).join('')}</div>`:`${buttons(r,Array.from({length:s.halves},(_,index)=>[{type:'pair-half',index},`${T.half} ${index+1}`,m.pending===index,m.pairs.flat().includes(index)]))}<p>${m.pairs.map(p=>p.map(n=>n+1).join(' + ')+' → 1').join(' · ')}</p>`}${ans()}`;
   case 'area-build':return r==='area-rectangles'?`${dimensions(r,m)}${rectangle(...m.rects[m.active])}<p>${esc(T.first)}: ${m.rects[0].join('×')} · ${esc(T.second)}: ${m.rects[1].join('×')}</p>${note(r,st)}`:`${buttons(r,[[{type:'active',index:0},T.first,m.active===0],[{type:'active',index:1},T.second,m.active===1]])}${gridPicture(8,4,m.boards[m.active])}${cellButtons(r,8,4,'area-cell',m.boards[m.active])}<p>${esc(T.first)}: ${m.boards[0].length} · ${esc(T.second)}: ${m.boards[1].length}</p>${note(r,st)}`;
   case 'volume':return `${r==='layers'?`${buttons(r,Array.from({length:s.layers},(_,index)=>[{type:'layer',index},`${T.layer} ${index+1}`,m.layer===index]))}${gridPicture(s.w,s.h,m.marked.filter(n=>Math.floor(n/(s.w*s.h))===m.layer).map(n=>M.cell(n%s.w,Math.floor(n%(s.w*s.h)/s.w))))}<div class="rmm-cell-list">${Array.from({length:s.w*s.h},(_,index)=>button(r,{type:'count-cube',index},`${T.layer} ${m.layer+1}: ${index+1}`,m.marked.includes(m.layer*s.w*s.h+index))).join('')}</div>`:`${Array.from({length:s.layers},(_,i)=>`<section><h4>${esc(T.layer)} ${i+1}</h4>${gridPicture(s.w,s.h,allCells(s.w,s.h))}</section>`).join('')}<div class="rmm-row">${numeric('groups',T.groups)}${numeric('each',T.each)}</div>`}${ans()}`;
   case 'volume-build':return r==='box-dimensions'?`${dimensions(r,m,'box-size',true)}${cubePicture(Array.from({length:m.dims[m.active].reduce((p,n)=>p*n,1)},(_,i)=>i),m.dims[m.active][0],m.dims[m.active][1])}<p>${m.dims.map(a=>a.join('×')).join(' · ')}</p>${note(r,st)}`:`${cubePicture(m.cubes)}${buttons(r,[0,1,2].map(index=>[{type:'layer',index},`${T.layer} ${index+1}`,m.layer===index]))}${gridPicture(6,3,m.cubes.filter(n=>Math.floor(n/18)===m.layer).map(n=>M.cell(n%6,Math.floor(n%18/6))))}<div class="rmm-cell-list">${Array.from({length:18},(_,index)=>button(r,{type:'cube',index},`${String.fromCharCode(65+index%6)}${Math.floor(index/6)+1}`,m.cubes.includes(m.layer*18+index))).join('')}</div><p>${m.cubes.length} / ${s.budget}</p>${button(r,{type:'save-solid'},T.save)}${m.saved?`<p>${esc(T.saved)}</p>${cubePicture(m.saved)}`:''}${note(r,st)}`;
   case 'capacity':return `<p class="rmm-note">${esc(T.model)}</p>${buttons(r,['level','under','over'].map(value=>[{type:'fill-kind',value},label(value),m.fillKind===value]))}${svg(m.fills.map((n,i)=>{const x=95+i*200,cap=s.modelPortions[i],ratio=Math.min(1,n/cap);return `<path d="M${x} 35 V220 H${x+90} V35" fill="none" stroke="currentColor" stroke-width="3"/><rect x="${x+2}" y="${220-ratio*175}" width="86" height="${ratio*175}" fill="#8bb5df"/>${text(x+45,252,`${T.container} ${i+1}`)}${n>cap?text(x+45,25,'↗'):''}`;}).join(''),T.model,280)}${buttons(r,[0,1].map(index=>[{type:'pour',index},`${T.pour} → ${index+1}`]))}<ol class="rmm-list">${m.pours.map(p=>`<li>${esc(T.container)} ${p.container+1}: ${esc(label(p.kind))}</li>`).join('')}</ol>${note(r,st)}`;
   case 'capacity-metric':return `${buttons(r,s.amounts.map((n,index)=>[{type:'container',index},`${n} mL`,m.selected.includes(index)]))}${r==='combine-capacity'?svg(`<path d="M160 35 V230 H320 V35" fill="none" stroke="currentColor" stroke-width="3"/><rect x="163" y="${230-Math.min(1000,sum(m.selected.map(i=>s.amounts[i])))/1000*180}" width="154" height="${Math.min(1000,sum(m.selected.map(i=>s.amounts[i])))/1000*180}" fill="#8cb5d9"/>${text(367,54,'1 L')}${text(367,234,'0')}`,T.model,265):svg(`${line(40,170,440,170)}${Array.from({length:11},(_,i)=>line(40+i*40,158,40+i*40,181)+([0,5,10].includes(i)?text(40+i*40,210,`${i*100} mL`):'')).join('')}${m.selected.map((j,i)=>line(40,85+i*38,40+s.amounts[j]/1000*400,85+i*38,'stroke="#aa6500" stroke-width="7"')).join('')}${text(400,35,'1000 mL = 1 L')}`,T.model,240)}`;
   case 'balance':{const tilt=!m.loaded?0:Math.sign(m.weights-s.modelUnits)*18;return `${svg(`${line(90,125+tilt,390,125-tilt,'stroke-width="5"')}${polygon([[240,128],[195,225],[285,225]],'#c9d8e4')}${line(95,125+tilt,95,180+tilt)}${line(385,125-tilt,385,180-tilt)}<path d="M45 ${180+tilt} Q95 ${215+tilt} 145 ${180+tilt}" fill="none" stroke="currentColor" stroke-width="3"/><path d="M335 ${180-tilt} Q385 ${215-tilt} 435 ${180-tilt}" fill="none" stroke="currentColor" stroke-width="3"/>${m.loaded?`<rect x="70" y="${145+tilt}" width="50" height="35" fill="#f0c265" stroke="currentColor"/>`:''}${text(385,159-tilt,m.weights)}`,T.model,260)}<p>${esc(!m.zeroed?T.notZero:!m.loaded?T.balanced:m.weights===s.modelUnits?T.balanced:m.weights<s.modelUnits?T.leftHeavy:T.rightHeavy)}</p>${buttons(r,[[{type:'zero'},T.zero,m.zeroed,m.loaded||m.weights>0],[{type:'load'},T.load,m.loaded,!m.zeroed||m.loaded],[{type:'weight',delta:1},`${T.add}: ${T.weight}`,undefined,!m.loaded],[{type:'weight',delta:-1},T.remove,undefined,!m.weights]])}${note(r,st)}`;}
   case 'mass-metric':return `<p>${esc(T.order)}</p>${r==='mass-reference'?s.grams.map((n,index)=>`<section><strong>${index===1?'1 kg':n+' g'}</strong>${buttons(r,['less','equal','greater'].map(value=>[{type:'mass-bin',index,value},`${label(value)} / 1 kg`,m.bins[index]===value]))}</section>`).join(''):''}${buttons(r,s.grams.map((n,index)=>[{type:'order-mass',index},index===1?'1 kg':`${n} g`,m.order.includes(index)]))}<p>${m.order.map(i=>s.grams[i]+' g').join(' < ')}</p>${note(r,st)}`;
   case 'scale':return `${scale(task,r==='scale-dial',m.marks)}${buttons(r,Array.from({length:s.divisions+1},(_,index)=>[{type:'scale-mark',index},`${index+1}`,m.marks.includes(index)]))}${numeric('gap',T.gap)}${ans(`${T.answer} (g)`)}`;
   case 'invariance':return `${buttons(r,[[{type:'measure-unit',value:2},T.largeUnit,m.unit===2],[{type:'measure-unit',value:1},T.smallUnit,m.unit===1]])}${svg(`<rect x="40" y="55" width="${s.length*24}" height="55" fill="#dce6ef" stroke="currentColor"/>${Array.from({length:m.covered/m.unit},(_,i)=>`<rect x="${40+i*m.unit*24}" y="135" width="${m.unit*24}" height="44" fill="${m.unit===2?'#f0c366':'#8db5da'}" stroke="currentColor"/>`).join('')}`,T.model,210)}${buttons(r,[[{type:'repeat'},T.repeat,undefined,m.covered===s.length],[{type:'record-units'},T.record,undefined,m.covered!==s.length]])}<p>${esc(T.largeUnit)}: ${m.records[2]??'…'} · ${esc(T.smallUnit)}: ${m.records[1]??'…'}</p>${choose([['same',T.same],['different',T.different]])}${note(r,st)}`;
   case 'hour':case 'read':case 'set':case 'translate':{
    if(r==='hour-predict')return `${ans()}${note(r,st)}`;
    if(r==='clock-read')return ans();
    // „Selbst nachstellen“ endet mit der Uhrzeit: Die Aufgabe fragt nach der Zeit, nicht nach der Zeigerlage.
    if(r==='clock-copy')return `${clockControls(r,st)}${ans(k==='hour'?T.approxTime:T.answer)}${k==='hour'?note(r,st):''}`;
    if(r==='day-line')return `${svg(`${line(30,100,450,100)}${[0,6,12,18,24].map(n=>text(30+n/24*420,140,n)+line(30+n/24*420,90,30+n/24*420,110)).join('')}${m.dayHour!==null?line(30+m.dayHour/24*420,45,30+m.dayHour/24*420,95,'stroke="#986000" stroke-width="5"'):''}`,T.model,170)}${buttons(r,Array.from({length:24},(_,hour)=>[{type:'day-hour',hour},String(hour),hour===m.dayHour]))}${numeric('minute',T.minute)}${note(r,st)}`;
    const fields=r==='time-fields'?`<div class="rmm-row">${numeric('hour',T.hour)}${numeric('minute',T.minute)}</div>${button(r,{type:'set-fields'},T.apply)}${clock(m.minutes)}<p class="rmm-note">${esc(T.coupled)}</p>`:clockControls(r,st);
    return `${fields}${k==='translate'?`${buttons(r,[[{type:'period',value:'am'},T.am,m.period==='am'],[{type:'period',value:'pm'},T.pm,m.period==='pm']])}${note(r,st)}`:k==='hour'?note(r,st):''}`;
   }
   case 'time-units':return r==='time-parts'?`${svg(`${Array.from({length:m.hours},(_,i)=>`<circle cx="${55+i%4*110}" cy="${58+Math.floor(i/4)*100}" r="40" fill="#f0c56d" stroke="currentColor"/>`).join('')}${Array.from({length:m.quarters},(_,i)=>{const x=40+i%4*110,y=280+Math.floor(i/4)*100;return `<path d="M${x} ${y} L${x+65} ${y} A65 65 0 0 0 ${x} ${y-65} Z" fill="#8fb8db" stroke="currentColor"/>`;}).join('')}`,T.model,480)}${['hours','quarters'].map(key=>`<p>${key==='hours'?T.hour:T.piece}: ${m[key]}</p>${buttons(r,[-1,1].map(delta=>[{type:'time-part',key,delta},`${delta>0?'+':'−'} ${key==='hours'?'1 h':'¼ h'}`]))}`).join('')}${ans(`${T.answer} (min)`)}`:timeJumps(task,r,st,ans);
   case 'elapsed':return `${r==='elapsed-clock'?clockControls(r,st):timeJumps(task,r,st,null)}${r==='elapsed-clock'?`<p>${m.path.map(n=>n>0?'+'+n:n).join(' → ')} min</p>`:''}${ans()}`;
   case 'timer':return `${numeric('estimate',`${T.estimate} (${T.seconds})`)}<p>${esc(m.running?T.running:T.timerReady)}</p><p role="status" class="rmm-status">${m.elapsed===null?'':`${esc(T.elapsed)}: ${(m.elapsed/1000).toFixed(2)} ${esc(T.seconds)}`}</p>${buttons(r,[[{type:'timer-start'},T.start,undefined,m.running],[{type:'timer-stop'},T.stop,undefined,!m.running],[{type:'timer-reset'},T.timerReset]])}<p class="rmm-note">${esc(T.timerBoundary)}</p>${note(r,st)}`;
   case 'polygon':return r==='properties'?`${rectangle(s.w,s.h,m.edges,m.angles,true)}${buttons(r,[0,1,2,3].map(index=>[{type:'polygon-edge',index},`${T.side} ${index+1}`,m.edges.includes(index)]))}${buttons(r,[0,1,2,3].map(index=>[{type:'polygon-angle',index},`${T.corner} ${index+1}`,m.angles.includes(index)]))}${buttons(r,['0-2','1-3','0-1','1-2','2-3','0-3'].map(value=>[{type:'parallel',value},`${T.parallel}: ${value.split('-').map(n=>+n+1).join(' / ')}`,m.parallel.includes(value)]))}${note(r,st)}`:`${gridPicture(7,7,m.vertices,{},m.vertices.length>1?[...m.vertices,...(m.vertices.length===4?[m.vertices[0]]:[])]:[])}<div class="rmm-cell-list">${allCells(7,7).map(n=>{const[x,y]=M.xy(n);return button(r,{type:'vertex',x,y},ref(n),m.vertices.includes(n));}).join('')}</div>${note(r,st)}`;
   case 'compose':return `${pieces(task,m.pieces)}${pieceControls(r,m)}${button(r,{type:'save-composition'},T.save,undefined,m.saved.length>=2)}${m.saved.map((a,i)=>`<h4>${esc(T.saved)} ${i+1}</h4>${pieces(task,a.pieces)}`).join('')}${note(r,st)}`;
   case 'solid':return `${buttons(r,[[{type:'solid-view'},T.rotateView]])}${r==='solid-faces'?`<p>${esc(T.baseInstruction)}</p>${[0,1].map(which=>`<h4>${esc(which?T.pyramid:T.prism)}</h4>${solidFaces(which,m.view,m.faces[which])}${buttons(r,Array.from({length:which?4:5},(_,index)=>[{type:'solid-face',solid:which,index},`${T.face} ${index+1}`,m.faces[which].includes(index)]))}`).join('')}`:['two-bases','one-apex','five-faces','four-faces'].map(card=>`<section><strong>${esc({'two-bases':T.twoBases,'one-apex':T.oneApex,'five-faces':T.fiveFaces,'four-faces':T.fourFaces}[card])}</strong>${buttons(r,[0,1].map(solid=>[{type:'solid-card',card,solid},solid?T.pyramid:T.prism,m.cards[card]===solid]))}</section>`).join('')}${note(r,st)}`;
   case 'net':return `${buttons(r,['r3','r4','r5','tri'].map(value=>[{type:'net-piece',value},netLabel(value,s.length),m.piece===value]))}${netPicture(task,m)}${buttons(r,[0,1,2,3,4].map(index=>[{type:'net-slot',index},`${T.netSlot} ${index+1}: ${netLabel(m.slots[index],s.length)}`]))}${buttons(r,[0,1,2,3].map(index=>[{type:'fold-edge',index},`${T.foldEdge} ${index+1}`,m.edges.includes(index)]))}${buttons(r,[[{type:'fold'},T.fold,undefined,m.fold>=3],[{type:'unfold'},T.unfold]])}<p class="rmm-note">${esc(T.foldBoundary)}</p>`;
   case 'structure':return `${structure(task,m)}${buttons(r,[0,1,2].map(index=>[{type:'structure-part',index},index===2?T.roof:`${T.pillar} ${index+1}`,m.selected===index]))}${buttons(r,[['x',-1,T.left],['x',1,T.right],['z',1,T.up],['z',-1,T.down]].map(([axis,delta,t])=>[{type:'structure-move',axis,delta},t]))}<p class="rmm-note">${esc(T.structureBoundary)}</p>${note(r,st)}`;
   case 'congruence':return `${svg([s.a,s.b].map((dims,i)=>{const d=dims.slice(m.turns[i]).concat(dims.slice(0,m.turns[i])),x=m.overlay?110:35+i*230,y=215;return polygon([[x,y],[x+d[0]*28,y],[x+d[0]*28,y-d[2]*28],[x,y-d[2]*28]],i?'#8cb3da':'#f0c76c',`fill-opacity=".45"`)+polygon([[x,y-d[2]*28],[x+d[1]*13,y-d[2]*28-d[1]*13],[x+d[0]*28+d[1]*13,y-d[2]*28-d[1]*13],[x+d[0]*28,y-d[2]*28]],i?'#c9def0':'#fff0bf',`fill-opacity=".45"`);}).join(''),T.diagram,260)}${buttons(r,[[{type:'solid-rotate',index:0},`${T.turn} 1`],[{type:'solid-rotate',index:1},`${T.turn} 2`],[{type:'overlay'},T.overlay,m.overlay]])}${buttons(r,[0,1,2].map(index=>[{type:'dimension',index},`${T.dimension} ${index+1}: ${s.a[index]} / ${s.b[index]}`,m.dimension===index]))}<p>${esc(T.congruent)}</p>${choose([['yes',T.yes],['no',T.no]])}${note(r,st)}`;
   case 'angle':return `${angle(s.degrees,0,130,m.trace)}${buttons(r,[[{type:'trace',degrees:90},T.trace,undefined,m.trace>=360],[{type:'trace',degrees:-90},T.untrace,undefined,m.trace===0]])}<p>${m.trace/90} × ¼</p><p>${esc(T.angleChoice)}</p>${choose([['less',T.less],['equal',T.equal],['greater',T.greater]])}`;
   case 'angle-match':return `${angle(m.degrees,m.turn,m.length*36)}${buttons(r,[[-15,'−'],[15,'+']].map(([degrees,t])=>[{type:'angle-change',degrees},`${T.opening} ${t}`]))}${buttons(r,[-15,15].map(degrees=>[{type:'angle-turn',degrees},`${T.turn}: ${degrees}°`]))}${buttons(r,[-1,1].map(delta=>[{type:'arm-length',delta},`${T.arm}: ${delta>0?'+':'−'} 1`]))}${note(r,st)}`;
   case 'symmetry':return `${symmetryPicture(task,m)}${buttons(r,['vertical','horizontal','diagonal-up','diagonal-down'].map(value=>[{type:'axis',value},label(value),m.axes.includes(value)]))}${button(r,{type:'test-axis'},T.testAxis)}<p>${esc(label(m.probe))}</p><p class="rmm-note">${esc(T.axisBoundary)}</p>${note(r,st)}`;
   case 'reflect':return `${gridPicture(8,6,[...s.cells,...m.cells],{},[],true)}<p>${esc(T.reflectRule)}</p>${r==='mirror-grid'?cellButtons(r,8,6,'mirror-cell',m.cells,{},n=>n%8>=4):`${buttons(r,[4,5,6,7].map(value=>[{type:'mirror-coordinate',axis:'x',value},`${T.column} ${String.fromCharCode(65+value)}`,m.x===value]))}${buttons(r,[0,1,2,3,4,5].map(value=>[{type:'mirror-coordinate',axis:'y',value},`${T.row} ${value+1}`,m.y===value]))}${button(r,{type:'mirror-place'},`${T.place}: ${ref(M.cell(m.x,m.y))}`)}`}`;
   case 'transform-read':case 'transform-build':{
    const ops=[[{type:'slide',dx:-1,dy:0},T.left],[{type:'slide',dx:1,dy:0},T.right],[{type:'slide',dx:0,dy:1},T.up],[{type:'slide',dx:0,dy:-1},T.down],[{type:'rotate',degrees:90},T.cw],[{type:'rotate',degrees:-90},T.ccw],[{type:'flip'},T.flip]];
    return `${transformPicture(task,m,k==='transform-read')}${r==='transform-program'?`${buttons(r,ops.map(([operation,t])=>[{type:'transform-card',operation},t]))}<ol>${m.program.map((op,i)=>`<li${i===m.pc?' aria-current="step"':''}>${esc(operationName(op))}</li>`).join('')}</ol>${button(r,{type:'transform-run'},T.run,undefined,m.pc>=m.program.length)}`:buttons(r,ops)}<ol class="rmm-list">${m.log.map(op=>`<li>${esc(operationName(op))}</li>`).join('')}</ol>${k==='transform-read'?choose([['slide',T.slide],['turn',T.turnName],['reflect',T.flip]]):note(r,st)}`;
   }
   case 'grid':return `${gridPicture(6,6,m.train,m.tree===null?{}:{[m.tree]:'♣'})}${buttons(r,[[{type:'grid-tool',value:'train'},T.train,m.tool==='train'],[{type:'grid-tool',value:'tree'},T.tree,m.tool==='tree']])}${r==='grid-place'?cellButtons(r,6,6,'grid-cell',m.tool==='train'?m.train:m.tree===null?[]:[m.tree]):`${buttons(r,[0,1,2,3,4,5].map(value=>[{type:'reference',axis:'x',value},`${T.column} ${String.fromCharCode(65+value)}`,m.x===value]))}${buttons(r,[0,1,2,3,4,5].map(value=>[{type:'reference',axis:'y',value},`${T.row} ${value+1}`,m.y===value]))}${button(r,{type:'reference-place'},`${T.place}: ${ref(M.cell(m.x,m.y))}`)}`}`;
   case 'map-read':return `${mapPicture(task,m)}${button(r,{type:'locate-library'},T.locate,m.located)}${buttons(r,[...s.roadsX,...s.roadsY].map(value=>[{type:'road',value},T.roads[value],m.roads.includes(value)]))}`;
   case 'route':{
    const ops=[[{type:'forward',steps:1},T.forward],[{type:'turn',quarters:1},T.turnRight],[{type:'turn',quarters:-1},T.turnLeft]];
    return `${gridPicture(6,6,[],{[M.cell(m.x,m.y)]:['↑','→','↓','←'][m.dir]})}<p>${ref(M.cell(m.x,m.y))} · ${esc(T.facing)}: ${esc([T.north,T.east,T.south,T.westDirection][m.dir])}</p>${r==='route-program'?`${buttons(r,ops.map(([operation,t])=>[{type:'route-card',operation},t]))}<ol>${m.program.map((op,i)=>`<li${i===m.pc?' aria-current="step"':''}>${esc(operationName(op))}</li>`).join('')}</ol>${button(r,{type:'route-run'},T.run,undefined,m.pc>=m.program.length)}`:buttons(r,ops)}<ol class="rmm-list">${m.log.map(op=>`<li>${esc(operationName(op))}</li>`).join('')}</ol>`;
   }
   case 'map-create':return `${gridPicture(8,6,[],Object.fromEntries(Object.entries(m.objects).filter(([,n])=>n!==null).map(([key,n])=>[n,{door:'D',table:'T',shelf:'S'}[key]])),m.path)}<p>${esc(T.mapRule)}</p><p>${esc(T.legend)}: D = ${esc(T.door)}, T = ${esc(T.table)}, S = ${esc(T.shelf)}</p>${buttons(r,['door','table','shelf','path'].map(value=>[{type:'map-tool',value},label(value),m.tool===value]))}${cellButtons(r,8,6,'map-cell',m.tool==='path'?m.path:m.objects[m.tool]===null?[]:[m.objects[m.tool]])}${note(r,st)}`;
  }return '';
 }
 function operationName(op){
  if(op.type==='slide')return `${T.slide}: ${op.dx||0}, ${op.dy||0}`;
  if(op.type==='rotate')return op.degrees===90?T.cw:op.degrees===-90?T.ccw:`${T.turnName} ${op.degrees}°`;
  if(op.type==='flip')return T.flip;
  if(op.type==='forward')return `${T.forward} × ${op.steps}`;
  if(op.type==='turn')return op.quarters===1?T.turnRight:op.quarters===-1?T.turnLeft:`${T.turnName} 180°`;
  return '';
 }
 function timeJumps(task,r,st,ans){
  const start=task.kind==='elapsed'?task.seed.start:0,points=st.model.path.reduce((a,n)=>[...a,a.at(-1)+n],[start]),min=Math.min(start,...points)-5,end=Math.max(start+60,...points)+5,x=n=>40+(n-min)/(end-min||1)*400;
  return `${svg(`${line(40,170,445,170)}${points.map((n,i)=>text(x(n),i%2?224:202,task.kind==='elapsed'?M.clockText(n):n)).join('')}${st.model.path.map((n,i)=>`<path d="M${x(points[i])} 170 Q${(x(points[i])+x(points[i+1]))/2} ${55-i%3*20} ${x(points[i+1])} 170" fill="none" stroke="#9b6100" stroke-width="3"/>${text((x(points[i])+x(points[i+1]))/2,65-i%3*20,`${n>0?'+':''}${n}`)}`).join('')}`,T.model,250)}${input(r,'jump',st.fields.jump,T.jump,'inputmode="numeric"')}${button(r,{type:'time-jump'},T.append)}${ans?ans(`${T.answer} (min)`):''}`;
 }
 function symmetryPicture(task,m){
  const w=task.seed.w*45,h=task.seed.h*45,cx=240,cy=160,orig=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],axis={vertical:[0,-120,0,120],horizontal:[-190,0,190,0],'diagonal-up':[-w*.8,h*.8,w*.8,-h*.8],'diagonal-down':[-w*.8,-h*.8,w*.8,h*.8]};
  const reflect=p=>{if(m.probe==='vertical')return [-p[0],p[1]];if(m.probe==='horizontal')return [p[0],-p[1]];const dx=w,dy=m.probe==='diagonal-up'?-h:h,dot=(p[0]*dx+p[1]*dy)/(dx*dx+dy*dy);return [2*dot*dx-p[0],2*dot*dy-p[1]];};
  return svg(`${polygon(orig.map(([x,y])=>[cx+x,cy+y]),'#f3d482','fill-opacity=".5"')}${m.axes.map(a=>{const[x1,y1,x2,y2]=axis[a];return line(cx+x1,cy+y1,cx+x2,cy+y2,'stroke="#974029" stroke-dasharray="7 4" stroke-width="3"');}).join('')}${m.fold?polygon(orig.map(reflect).map(([x,y])=>[cx+x,cy+y]),'#79a6cf','fill-opacity=".4"'):''}`,T.diagram,330);
 }
 function route(task,r,st){
  const content=work(task,r,st);
  return `<section class="ll2-way bq-stack rmm-stack" data-way="${esc(r)}" aria-labelledby="rmm-heading-${esc(r)}"><h3 id="rmm-heading-${esc(r)}">${esc(C.routes[r])}</h3>${content}<p class="rmm-error rmm-status" role="status">${st.error?esc(code(st.error)):''}</p><div class="rmm-actions">${button(r,{type:'undo'},T.undo,undefined,!st.history.length)}${button(r,{type:'reset'},T.reset)}<button type="button" class="bq-button bq-button--primary" data-action="check" data-route="${esc(r)}">${esc(T.check)}</button></div><div id="feedback-${esc(r)}" role="status" aria-live="polite"></div></section>`;
 }
 function hintGroup(task){
  const k=task.kind;
  if(k==='read')return 'read';
  if(k==='scale')return 'scale';
  if(['estimate','capacity','balance','timer'].includes(k))return 'real';
  if(['hour','read','set','translate'].includes(k))return 'clock';
  if(['elapsed','time-units'].includes(k))return 'elapsed';
  if(k.startsWith('area'))return 'area';if(k.startsWith('volume'))return 'volume';
  if(k==='net')return 'net';if(k.startsWith('angle'))return 'angle';
  if(['symmetry','reflect'].includes(k))return 'symmetry';if(k.startsWith('transform'))return 'transform';
  if(['map-create','map-read','grid','route'].includes(k))return 'map';
  if(['polygon','compose','solid','structure','congruence'].includes(k))return 'geometry';return 'measure';
 }
 function hint(task,index){const hints=T.hints[hintGroup(task)];return esc(hints[Math.max(0,Math.min(hints.length-1,Number.isInteger(index)?index:0))]);}
 function hintCount(task){return T.hints[hintGroup(task)].length;}
 function worked(task){
  if(task.kind==='read')return readWorked(task);
  if(task.kind==='scale')return scaleWorked(task);
  const s=task.seed,result=M.solution(task),data={...s,...result,parts:result.steps?.join(' + ')||result.path?.join(' + ')||(Array.isArray(result.answer)&&result.answer.every(x=>typeof x==='number')?result.answer.join(' + '):''),start:s.start===undefined?'':M.clockText(s.start)};
  let image='',key=result.kind;
  if(key==='length')image=ruler(task,s.a);
  if(key==='length-units'){data.major=result.answer[0];data.minor=result.answer[1];}
  if(key==='perimeter')data.parts=result.steps.join(' + ');
  if(key==='rectangles'||key==='boxes'){data.pairs=result.answer.map(a=>a.join('×')).join('; ');image=key==='rectangles'?`<div class="rmm-states">${result.answer.map(a=>rectangle(...a)).join('')}</div>`:result.answer.map(a=>cubePicture(Array.from({length:a.reduce((p,n)=>p*n,1)},(_,i)=>i),a[0],a[1])).join('');}
  if(key==='area-compare')image=pieces(task,result.pieces);
  if(key==='clock')image=clock(result.minutes);
  if(key==='elapsed')data.parts=result.path.join(' + ');
  if(key==='capacity-metric')data.parts=result.answer.join(' + ');
  if(key==='mass-metric')data.parts=result.answer.join(' < ');
  if(key==='invariance'){data.large=result.answer[0];data.small=result.answer[1];}
  if(key==='polygon')image=rectangle(s.w,s.h,[0,1,2,3],[0,1,2,3],true);
  if(key==='compose')image=result.answer.map(p=>pieces(task,p)).join('');
  if(key==='solid')image=`<div class="rmm-states">${solidFaces(0,0,[0,1])}${solidFaces(1,0,[0])}</div>`;
  if(key==='net')image=netPicture(task,{slots:result.answer,edges:[0,1,2,3],fold:0})+netPicture(task,{slots:result.answer,edges:[0,1,2,3],fold:3});
  if(key==='angle')image=angle(s.degrees,0,130,s.degrees);
  if(key==='angle-match')image=angle(s.degrees,45,150);
  if(key==='symmetry')image=symmetryPicture(task,{axes:result.answer,probe:'vertical',fold:true});
  if(key==='reflect'){data.cells=result.answer.map(ref).join(', ');image=gridPicture(8,6,[...s.cells,...result.answer],{},[],true);}
  if(key==='transform')image=transformPicture(task,{dx:s.dx,dy:s.dy,turn:s.turn,flip:s.flip},task.kind==='transform-read');
  if(key==='grid'){data.train=s.train.map(ref).join(', ');data.tree=ref(s.tree);image=gridPicture(6,6,s.train,{[s.tree]:'♣'});}
  if(key==='roads'){data.roads=result.answer.map(r=>T.roads[r]).join(' / ');image=mapPicture(task,{roads:result.answer,located:true});}
  if(key==='route'){data.cell=ref(M.cell(result.answer[0],result.answer[1]));image=gridPicture(6,6,[],{[M.cell(result.answer[0],result.answer[1])]:'→'});}
  return `<div class="rmm-stack"><p>${esc(format(T.worked[key]||T.worked.open,data))}</p>${image}<p class="rmm-note">${esc(T.solutionBoundary)}</p></div>`;
 }
 return {given,route,worked,hint,hintCount,prompt,paper,esc,format};
}
