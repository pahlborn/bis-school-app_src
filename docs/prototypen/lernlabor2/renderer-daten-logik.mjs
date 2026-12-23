// Display-only factory. All work is represented by explicit, serializable model actions.
export function createDatenLogikRenderer(M,H,C){
 const e=H.esc,L=C.dlc,lang=H.language==='en'?'en':'de';
 const format=(pattern,values)=>pattern.replace(/\{(\w+)\}/g,(_,key)=>String(values[key]??''));
 const w=x=>L.color[x]??String(x);
 const color=x=>({red:'#c93d4d',blue:'#246eab',green:'#39814a',yellow:'#c59b00'}[x]??'#8c7c66');
 const b=(r,a,label,attrs='',disabled=false)=>H.button(r,a,label,attrs,disabled);
 const sum=xs=>xs.reduce((a,b)=>a+b,0);
 const id=(t,r,k)=>`dlc-${t.typeId}-${t.variant}-${r}-${k}`;
 const extra=payload=>`data-extra="${e(JSON.stringify(payload))}"`;
 function input(t,r,action,value,key,label,attrs='',payload={},kind='text'){
  const name=id(t,r,key);return `<label class="bq-field dlc-field" for="${name}">${e(label)}<input class="bq-input" id="${name}" data-route="${r}" data-input="${action}" ${extra(payload)} type="${kind}" autocomplete="off" value="${e(value)}" ${['key','marker'].includes(action)?'data-render="true"':''} ${attrs}></label>`;
 }
 function area(t,r,key,value,label){const name=id(t,r,key);return `<label class="bq-field dlc-field" for="${name}">${e(label)}<textarea class="bq-input" id="${name}" data-route="${r}" data-input="field" ${extra({key})} rows="2">${e(value)}</textarea></label>`;}
 function note(t,r,s,label=L.explain){const name=id(t,r,'note');return `<label class="bq-field dlc-field" for="${name}">${e(label)}<textarea class="bq-input" id="${name}" data-route="${r}" data-input="note" rows="2">${e(s.note)}</textarea></label>`;}
 function select(t,r,action,value,key,label,choices,payload={},disabled=false){
  const name=id(t,r,key);return `<label class="bq-field dlc-field" for="${name}">${e(label)}<select class="bq-input" id="${name}" data-route="${r}" data-input="${action}" ${extra(payload)} data-render="true" ${disabled?'disabled':''}><option value="">${e(L.none)}</option>${choices.map(([v,title])=>`<option value="${e(v)}" ${String(value)===String(v)?'selected':''}>${e(title)}</option>`).join('')}</select></label>`;
 }
 const numeric=(t,r,action,value,key,label,payload={})=>input(t,r,action,value,key,label,'inputmode="numeric"',payload);
 const fields=(t,r,s,ks)=>ks.map(k=>area(t,r,k,s.fields[k],t.kind==='model'&&k==='question'?L.modelQuestion:(L[k]??k))).join('');
 const answer=(t,r,s,label=L.myAnswer)=>numeric(t,r,'answer',s.answer,'answer',label);
 const tag=(value)=>`<span class="dlc-tag">${e(w(value))}</span>`;
 const cardLabel=(s,i)=>s.cards?`${w(s.cards[i][1])} ${w(s.cards[i][0])}`:String(s.numbers[i]);
 const cardView=(shape,fill)=>`<svg class="dlc-shape" viewBox="0 0 40 40" aria-hidden="true">${shape==='circle'?`<circle cx="20" cy="20" r="15" fill="${color(fill)}"/>`:shape==='triangle'?`<path d="M20 3L37 36H3Z" fill="${color(fill)}"/>`:`<rect x="5" y="5" width="30" height="30" fill="${color(fill)}"/>`}</svg>`;
 function cards(task,route,state){
  const s=task.seed;return `<div class="dlc-bank">${state.placements.map((region,i)=>b(route,{type:'select-card',index:i},`${i+1}: ${cardLabel(s,i)}${region<0?' · '+L.unplaced:''}`,`aria-pressed="${state.selected===i}"`,false)).join('')}</div><p>${e(L.selectedCard)}: ${state.selected===null?e(L.none):e(cardLabel(s,state.selected))}</p>`;
 }
 function barGraph(values,categories,step=1,options={}){
  const gap=Number.isFinite(step)&&step>0?step:1,max=Math.max(gap*4,...values)+gap,levels=Math.ceil(max/gap),wsvg=360,hsvg=250,left=42,top=24,bottom=208,right=350,sy=n=>bottom-n/(levels*gap)*(bottom-top),barWidth=Math.min(58,240/values.length),every=options.every??1;
  const lines=Array.from({length:levels+1},(_,i)=>`<path d="M${left} ${sy(i*gap)}H${right}" stroke="#c6bba9" stroke-width="${i%every===0?1.4:.7}"/>${i%every===0?`<text x="${left-7}" y="${sy(i*gap)+5}" text-anchor="end" font-size="14">${i*gap}</text>`:''}`).join('');
  const bars=values.map((n,i)=>{const x=left+18+i*(right-left-24)/values.length,fill=options.marked?.includes(i)?'#946a0b':'#246eab';return `<rect x="${x}" y="${sy(n)}" width="${barWidth}" height="${bottom-sy(n)}" fill="${fill}"/><text x="${x+barWidth/2}" y="231" text-anchor="middle" font-size="14">${e(w(categories[i]))}</text>`;}).join('');
  return `<svg class="dlc-graph" viewBox="0 0 ${wsvg} ${hsvg}" role="img" aria-label="${e(L.graphLabel)}"><title>${e(options.title??L.modelValues)}</title>${lines}<path d="M${left} ${top}V${bottom}H${right}" fill="none" stroke="currentColor" stroke-width="2"/>${bars}${options.marker!==undefined?`<path d="M${left} ${sy(options.marker)}H${right}" stroke="#8c341b" stroke-width="2" stroke-dasharray="5 4"/>`:''}</svg>`;
 }
 function pictures(halves,keyValue,categories,opts={}){
  return `<div class="dlc-pictograph" role="group" aria-label="${e(L.pictographLabel)}">${halves.map((halfCount,i)=>`<div class="dlc-picto-row"><strong>${e(w(categories[i]))}</strong><div class="dlc-pictures">${Array.from({length:Math.floor(halfCount/2)},()=>`<span class="dlc-picture" role="img" aria-label="${e(L.picture)}">◆</span>`).join('')}${halfCount%2?`<span class="dlc-picture dlc-half-picture" role="img" aria-label="${e(L.halfPicture)}">◆</span>`:''}</div></div>`).join('')}<p class="bq-muted">◆ = ${e(keyValue)} · ${e(L.key)}</p>${opts.title?`<p>${e(opts.title)}</p>`:''}</div>`;
 }
 function cubePile(n){return `<span class="dlc-cubes" aria-label="${e(n)}">${Array.from({length:n},()=>'<i aria-hidden="true"></i>').join('')}</span>`;}
 function tallies(n){return `<svg class="dlc-tallies" viewBox="0 0 170 30" role="img" aria-label="${e(L.tally)}: ${n}">${Array.from({length:n},(_,i)=>{const group=Math.floor(i/5),j=i%5,x=group*32+j*5;return j===4?`<path d="M${group*32-2} 25L${group*32+18} 3"/>`:`<path d="M${x+1} 3V25"/>`;}).join('')}</svg>`;}
 function turtlePath(path,title){
  if(!path.length)return '';const xs=path.map(p=>p[0]),ys=path.map(p=>p[1]),xmin=Math.min(...xs)-1,xmax=Math.max(...xs)+1,ymin=Math.min(...ys)-1,ymax=Math.max(...ys)+1,sx=x=>26+(x-xmin)/(xmax-xmin)*280,sy=y=>26+(y-ymin)/(ymax-ymin)*180;
  return `<figure class="dlc-figure"><figcaption>${e(title)}</figcaption><svg class="dlc-path" viewBox="0 0 332 238" role="img" aria-label="${e(title)}"><path d="${path.map((p,i)=>`${i?'L':'M'}${sx(p[0])} ${sy(p[1])}`).join(' ')}" fill="none" stroke="#246eab" stroke-width="4"/>${path.map((p,i)=>`<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="4"/><text x="${sx(p[0])+7}" y="${sy(p[1])-7}" font-size="13">${i}: (${p.join(', ')})</text>`).join('')}</svg></figure>`;
 }
 function grid(task,path){
  const s=task.seed,last=path.at(-1);return `<div class="dlc-grid-map" style="grid-template-columns:repeat(${s.size},minmax(0,1fr))" role="img" aria-label="${e(L.grid)}">${Array.from({length:s.size},(_,row)=>Array.from({length:s.size},(__,x)=>{const y=s.size-1-row,present=path.some(p=>p[0]===x&&p[1]===y),active=last[0]===x&&last[1]===y;return `<span class="${present?'dlc-visited':''}">${String.fromCharCode(65+x)}${y+1}${active?' ●':''}</span>`;}).join('')).join('')}</div>`;
 }
 const opLabel=op=>op.op==='F'?`${L.forward} ${op.n}`:op.op==='R'?L.right:L.left;
 function program(task,r,s){
  const simple=task.kind==='code-create';
  return `<div class="dlc-controls">${simple?Object.entries(L.directions).map(([command,label])=>b(r,{type:r==='grid-route'?'move':'append',command},label)).join(''):`${numeric(task,r,'distanceDraft',s.distanceDraft,'distance',L.distance)}${b(r,{type:'append',command:'F'},L.forward)}${b(r,{type:'append',command:'R'},L.right)}${b(r,{type:'append',command:'L'},L.left)}`}</div><h4>${e(L.program)}</h4>${s.program.length?`<ol class="dlc-program">${s.program.map((op,i)=>`<li><span>${e(simple?L.directions[op]:opLabel(op))}</span><span class="dlc-controls">${b(r,{type:'move-command',index:i,delta:-1},`${L.up} ${i+1}`,'',i===0)}${b(r,{type:'move-command',index:i,delta:1},`${L.down} ${i+1}`,'',i===s.program.length-1)}${b(r,{type:'remove-command',index:i},`${L.remove} ${i+1}`)}</span></li>`).join('')}</ol>`:`<p>${e(L.emptyProgram)}</p>`}`;
 }
 function codeRoute(t,r,s){
  if(t.kind==='code-trace')return `<ol>${t.seed.ops.map(([op,n],i)=>`<li>${e(op==='add'?`${n<0?'−':'+'} ${Math.abs(n)}`:`× ${n}`)}${numeric(t,r,'trace-value',s.values[i],`trace-${i}`,L.trace,{index:i})}</li>`).join('')}</ol>${r==='code-trace'?b(r,{type:'step'},L.step,'',s.cursor===t.seed.ops.length):''}${s.cursor?`<p>${e(L.position)}: ${e(s.actual.join(' → '))}</p>`:''}${note(t,r,s)}`;
  if(t.kind==='code-create')return `${grid(t,s.path)}${program(t,r,s)}${r==='code-blocks'?`<div class="dlc-controls">${b(r,{type:'step'},L.step)}${b(r,{type:'run'},L.run)}</div>`:''}<p>${e(L.start)}: ${String.fromCharCode(65+t.seed.start[0])}${t.seed.start[1]+1}</p>`;
  if(t.kind==='code-concurrent'){
   const serialA=Math.min(s.sequential,t.seed.beats)*t.seed.rates[0],serialB=Math.max(0,s.sequential-t.seed.beats)*t.seed.rates[1];
   return `<p class="bq-muted">${e(L.concurrentTraceBoundary)}</p><div class="dlc-table"><div class="dlc-table-row dlc-row3"><strong>${e(L.beat)}</strong><strong>A</strong><strong>B</strong></div>${s.table.map((row,i)=>`<div class="dlc-table-row dlc-row3"><span>${i+1}</span>${row.map((v,j)=>numeric(t,r,'beat-value',v,`beat-${i}-${j}`,`${L.trace} ${i+1}, ${j?'B':'A'}`,{index:i,track:j})).join('')}</div>`).join('')}</div>${r==='parallel-tracks'?`${b(r,{type:'tick'},L.sharedTick,'',s.tick===t.seed.beats)}<p>${e(L.shared)} · ${e(L.beat)} ${s.tick}: A ${s.tick*t.seed.rates[0]}, B ${s.tick*t.seed.rates[1]}</p>`:''}${b(r,{type:'serial-tick'},L.serialTick,'',s.sequential===t.seed.beats*2)}<p>${e(L.serial)} · ${e(L.beat)} ${s.sequential}: A ${serialA}, B ${serialB}</p>${note(t,r,s)}`;
  }
  return `${t.kind==='code-alter'?`${input(t,r,'prediction',s.prediction,'prediction',L.prediction,s.originalSeen?'readonly':'')}${b(r,{type:'run-original'},L.original,'',s.originalSeen)}${turtlePath(s.originalPath,L.originalPath)}`:''}${r!=='unfold'?numeric(t,r,'repeat',s.repeat,'repeat',L.repeat):''}${program(t,r,s)}${b(r,{type:'run'},L.run)}${turtlePath(s.path,L.newPath)}${note(t,r,s)}`;
 }
 function realFields(t,r,s){
  if(t.kind==='model')return fields(t,r,s,['question','assumptions'])+area(t,r,'scale',s.fields.scale,L.paperScale)+fields(t,r,s,['test','revision','reflection']);
  return `<p>${e(L.realBoundary)}</p>`;
 }
 function modelRoute(t,r,s){
  if(r==='real-material')return realFields(t,r,s);
  const renderTest=(check,title)=>check?`<div class="dlc-test"><h4>${e(title)}</h4><p>${e(L.seats)}: ${check.seats} · ${e(L.reachable)}: ${check.reachable}</p><p>${check.entrance<0?e(L.noEntrance):`${e(L.entrance)}: ${check.entrance%t.seed.width+1}, ${Math.floor(check.entrance/t.seed.width)+1}`} · ${e(L.scale)}: ${e(check.scale)}</p></div>`:'';
  return `${fields(t,r,s,['question','assumptions'])}${numeric(t,r,'field',s.fields.scale,'scale',L.scale,{key:'scale'})}<p>${e(L.tool)}: ${e(L[s.tool])}</p><div class="dlc-controls">${['seat','block','entrance','empty'].map(value=>b(r,{type:'tool',value},L[value],`aria-pressed="${s.tool===value}"`)).join('')}</div><div class="dlc-plan-grid" style="grid-template-columns:repeat(${t.seed.width},minmax(0,1fr))">${s.cells.map((cell,i)=>b(r,{type:'cell',index:i},`${i%t.seed.width+1},${Math.floor(i/t.seed.width)+1}: ${L[cell]}`,`class="dlc-plan-cell"`)).join('')}</div>${b(r,{type:'test-plan'},L.testPlan)}${renderTest(s.previousTest,L.previousPlan)}${renderTest(s.testResult,L.currentPlan)}<p class="bq-muted">${e(L.planBoundary)}</p>${fields(t,r,s,['test','revision','reflection'])}`;
 }
 function collectionRoute(t,r,s){
  const methods=[['observation',L.observation],['interview',L.interview],['experiment',L.experiment]],sourceChoices=[['model',L.modelSource],['real',L.realSource]];
  if(t.kind==='question')return `${fields(t,r,s,['question','population'])}${select(t,r,'field',s.fields.dataType,'dataType',L.dataType,[['qualitative',L.qualitative],['quantitative',L.quantitative]],{key:'dataType'})}${select(t,r,'field',s.fields.method,'method',L.method,methods,{key:'method'})}<h4>${e(L.categories)}</h4><div class="dlc-controls">${t.seed.materials.map(value=>b(r,{type:'category',value},w(value),`aria-pressed="${s.categories.includes(value)}"`)).join('')}</div>${r==='table-plan'?`<div class="dlc-table">${s.categories.map(v=>`<div class="dlc-table-row dlc-row2"><span>${e(w(v))}</span><span>□ □ □ □ □</span></div>`).join('')}</div>`:`<p>${s.categories.map(tag).join(' ')}</p>`}${note(t,r,s)}`;
  return `${area(t,r,'population',s.fields.population,L.population)}${r==='real-material'?`${area(t,r,'attribute',s.fields.attribute,L.attribute)}${area(t,r,'source',s.fields.source,L.source)}${area(t,r,'method',s.fields.method,L.method)}`:`${select(t,r,'field',s.fields.method,'method',L.method,methods,{key:'method'})}${select(t,r,'field',s.fields.source,'source',L.source,sourceChoices,{key:'source'})}`}<ol class="dlc-records">${s.records.map((value,i)=>`<li>${r==='real-material'?input(t,r,'record',value,`record-${i}`,`${L.observationNumber} ${i+1}`, '',{index:i}):select(t,r,'record',value,`record-${i}`,`${L.recordColor} ${i+1}`,['red','blue','green'].map(v=>[v,w(v)]),{index:i})}</li>`).join('')}</ol>${r==='real-material'?`<p>${e(L.realBoundary)}</p>`:''}${note(t,r,s)}`;
 }
 function tallyRoute(t,r,s){
  const seed=t.seed,ownCounts=r==='data-strips'?seed.categories.map((_,i)=>s.placements.filter(v=>v===i).length):s.counts;
  const bank=r==='data-strips'?`<div class="dlc-bank">${seed.values.map((v,i)=>b(r,{type:'select-card',index:i},`${i+1}: ${w(v)}${s.placements[i]<0?' · '+L.unplaced:''}`,`aria-pressed="${s.selected===i}"`)).join('')}</div>`:'';
  return `${bank}<div class="dlc-data-rows">${seed.categories.map((v,i)=>`<section class="dlc-data-row"><h4>${e(w(v))}</h4>${r==='data-strips'?`${b(r,{type:'place',region:i},`${L.place}: ${w(v)}`,'',s.selected===null)}${cubePile(ownCounts[i])}<p>${s.placements.map((p,j)=>p===i?`${j+1}: ${e(w(seed.values[j]))}`:'').filter(Boolean).join(' · ')}</p>`:`${tallies(ownCounts[i])}<div class="dlc-controls">${b(r,{type:'count',index:i,delta:1},`${L.addTally}: ${w(v)}`)}${b(r,{type:'count',index:i,delta:-1},`${L.removeTally}: ${w(v)}`,'',ownCounts[i]===0)}</div>`}${numeric(t,r,'frequency',s.frequencies[i],`frequency-${i}`,`${L.frequency}: ${w(v)}`,{index:i})}${t.kind==='mode'?b(r,{type:'mark',index:i},`${L.markMode}: ${w(v)}`,`aria-pressed="${s.marked.includes(i)}"`):''}</section>`).join('')}</div>${t.kind==='mode'?note(t,r,s):''}`;
 }
 function sortRoute(t,r,s){
  const seed=t.seed,a=w(seed.rules[0]),bb=w(seed.rules[1]),members=region=>s.placements.map((p,i)=>p===region?cardLabel(seed,i):'').filter(Boolean).join(' · ');
  const numberVenn=t.typeId==='G3-DATA-VENN';
  const regionNames=numberVenn?L.vennRegions:[L.neither,L.onlyB,L.onlyA,L.both];
  const short=numberVenn?regionNames:[L.neitherShort,`${L.only} ${bb}`,`${L.only} ${a}`,L.bothShort];
  const drop=region=>`<div class="dlc-region"><strong>${e(short[region])}</strong><p>${e(members(region)||'—')}</p>${b(r,{type:'place',region},L.place,`aria-label="${e(`${L.place}: ${regionNames[region]}`)}"`,s.selected===null)}</div>`;
  const table=()=>`<div class="dlc-sort-table"><span></span><strong>${e(bb)}</strong><strong>${e(bb)}: ${e(L.no)}</strong><strong>${e(a)}</strong>${drop(3)}${drop(2)}<strong>${e(a)}: ${e(L.no)}</strong>${drop(1)}${drop(0)}</div>`;
  const tree=()=>`<div class="dlc-sort-tree">${[true,false].map(isA=>`<section><h4>${e(a)}: ${e(isA?L.yes:L.no)}</h4><div>${[true,false].map(isB=>`<section><p>${e(bb)}: ${e(isB?L.yes:L.no)}</p>${drop((isA?2:0)+(isB?1:0))}</section>`).join('')}</div></section>`).join('')}</div>`;
  function venn(){
   const alt=lang==='de'?`Linker Kreis: ${a}. Rechter Kreis: ${bb}.`:`Left circle: ${a}. Right circle: ${bb}.`;
   const right=numberVenn?L.vennRightLines:[bb];
   return `<div class="dlc-venn">
    <svg viewBox="0 0 360 210" role="img" aria-label="${e(alt)}">
     <circle cx="125" cy="105" r="96" fill="#c9e1f0" stroke="#246eab"/>
     <circle cx="235" cy="105" r="96" fill="#efda91" fill-opacity=".65" stroke="#946a0b"/>
     <g fill="#202c40" text-anchor="middle" font-weight="700" font-size="18">
      <text x="84" y="111">${e(a)}</text>
      <text x="276" y="${numberVenn?100:111}">${right.map((line,i)=>`<tspan x="276" dy="${i?22:0}">${e(line)}</tspan>`).join(' ')}</text>
     </g>
    </svg>
    <div class="dlc-venn-regions">${[2,3,1,0].map(drop).join('')}</div>
   </div>`;
  }
  return `${cards(t,r,s)}${r==='venn'?venn():r==='classification-tree'?tree():table()}${answer(t,r,s)}${note(t,r,s)}`;
 }
 const combinations=attributes=>attributes.reduce((acc,vs)=>acc.flatMap(p=>vs.map(v=>[...p,v])),[[]]);
 const outcomeLabel=k=>k.split('|').map(w).join(' → ');
 function tree(entries,depth=0){
  if(!entries.length)return '<p>—</p>';const branches=[...new Set(entries.map(xs=>xs[depth]))];
  return `<ul class="dlc-outcome-tree">${branches.map(v=>`<li>${e(w(v))}${entries[0].length>depth+1?tree(entries.filter(xs=>xs[depth]===v),depth+1):''}</li>`).join('')}</ul>`;
 }
 function outcomeList(t,r,s){return `<ul class="dlc-outcomes">${s.entries.map(k=>`<li><span>${e(outcomeLabel(k))}</span><div class="dlc-controls">${['G3-CHANCE-SEQUENCE','G3-CHANCE-EXPECTED'].includes(t.typeId)?b(r,{type:'mark-outcome',key:k},s.marked.includes(k)?L.unmarkEvent:L.markEvent,`aria-pressed="${s.marked.includes(k)}"`):''}${b(r,{type:'remove-outcome',key:k},`${L.remove}: ${outcomeLabel(k)}`)}</div></li>`).join('')}</ul>`;}
 function combinationRoute(t,r,s){
  const attributes=t.seed.attributes;
  const choices=attributes.map((vs,i)=>select(t,r,'choose',s.draft[i],`choice-${i}`,`${L.choice} ${i+1}`,vs.map(v=>[v,w(v)]),{index:i})).join('');
  let board='';
  if(r==='combination-table'){
   const rows=attributes.length===3?combinations(attributes.slice(0,2)):attributes[0].map(v=>[v]),cols=attributes.at(-1);
   board=`<div class="dlc-combination-table" style="grid-template-columns:minmax(0,1fr) repeat(${cols.length},minmax(0,1fr))"><span></span>${cols.map(v=>`<strong>${e(w(v))}</strong>`).join('')}${rows.map(row=>`<strong>${e(row.map(w).join(' / '))}</strong>${cols.map(v=>{const k=[...row,v].join('|');return b(r,{type:'table-outcome',key:k},s.entries.includes(k)?`${outcomeLabel(k)} ✓`:`${L.choose}: ${outcomeLabel(k)}`,`aria-pressed="${s.entries.includes(k)}"`);}).join('')}`).join('')}</div>`;
  }else board=`${choices}${b(r,{type:'add-outcome'},L.addOutcome)}${r==='outcome-tree'||r==='classification-tree'?tree(s.entries.map(k=>k.split('|'))):''}`;
  return `${board}<h4>${e(L.outcomes)}</h4>${outcomeList(t,r,s)}${answer(t,r,s,L.outcomeCount)}${t.typeId==='G3-CHANCE-SEQUENCE'?fraction(t,r,s):''}`;
 }
 const fraction=(t,r,s)=>`<fieldset class="dlc-fraction"><legend>${e(L.fraction)}</legend>${numeric(t,r,'numerator',s.numerator,'numerator',L.favorable)}${numeric(t,r,'denominator',s.denominator,'denominator',L.possible)}</fieldset>`;
 function readGraph(t,r,s){
  const seed=t.seed,barStep=seed.key/2;
  return `${r==='pictograph'?pictures([seed.pictures*2],seed.key,[seed.name]):barGraph([seed.pictures*seed.key],[seed.name],barStep,{every:2,marker:s.marker,title:L.plantTitle})}${r==='bar-graph'?numeric(t,r,'marker',s.marker,'marker',L.marker):''}${numeric(t,r,'keyAnswer',s.keyAnswer,'keyAnswer',r==='pictograph'?L.keyAnswer:L.key)}${answer(t,r,s,L.plantCount)}`;
 }
 function stacks(t,r,s){
  const seed=t.seed,k=seed.key,next=t.routes.find(x=>x!=='data-strips'&&x!=='paper');
  return `<p>${e(format(L.stackIntro,{n:k}))}</p><div class="dlc-data-rows">${seed.categories.map((category,i)=>`<section class="dlc-data-row"><h4>${e(category)}: ${s.units[i]}</h4><div class="dlc-controls">${b(r,{type:'unit',index:i,delta:1},`${L.addUnit} ${category}`)}${b(r,{type:'unit',index:i,delta:5},`${L.bundle} ${category}`)}${b(r,{type:'unit',index:i,delta:-1},`${L.removeUnit} ${category}`,'',s.units[i]===0)}</div><div class="dlc-unit-bundles">${Array.from({length:Math.ceil(s.units[i]/k)},(_,j)=>`<span>${cubePile(Math.min(k,s.units[i]-j*k))}</span>`).join('')}</div></section>`).join('')}</div>${next?`<p><button type="button" class="bq-button bq-button--secondary" data-action="route" data-route="${e(next)}">${e(format(L.toGraph,{name:C.routes[next]}))}</button></p>`:''}`;
 }
 function buildGraph(t,r,s){
  if(r==='data-strips')return stacks(t,r,s);
  const seed=t.seed,k=/^\d+$/.test(s.key)&&Number(s.key)>0&&Number(s.key)<=20?Number(s.key):0;
  const values=r==='data-strips'?s.units:s.heights.map(v=>v*k/(r==='pictograph'?2:1));
  const display=r==='pictograph'?pictures(s.heights,k||'?',seed.categories):r==='data-strips'?`<div class="dlc-data-rows">${values.map((n,i)=>`<section class="dlc-data-row"><h4>${e(seed.categories[i])}</h4><div class="dlc-unit-bundles">${Array.from({length:Math.ceil(n/(k||1))},(_,j)=>`<span>${cubePile(Math.min(k||1,n-j*(k||1)))}</span>`).join('')}</div></section>`).join('')}</div>`:barGraph(values,seed.categories,k||1,{title:s.fields.title||L.modelValues});
  return `${numeric(t,r,'key',s.key,'key',L.key)}<figure class="dlc-figure"><figcaption>${e(s.fields.title)}</figcaption><p>${e(s.fields.yLabel)}</p>${display}<p>${e(s.fields.xLabel)} · ${e(s.fields.source)}</p></figure><div class="dlc-controls">${seed.categories.map((category,i)=>`<div class="dlc-step-control"><strong>${e(category)}</strong>${r==='data-strips'?`${b(r,{type:'unit',index:i,delta:1},`${L.addUnit} ${category}`)}${b(r,{type:'unit',index:i,delta:5},`${L.bundle} ${category}`)}${b(r,{type:'unit',index:i,delta:-1},`${L.removeUnit} ${category}`,'',s.units[i]===0)}`:`${b(r,{type:'height',index:i,delta:1},`${r==='pictograph'?L.addHalf:L.buildHeight} ${category}`)}${b(r,{type:'height',index:i,delta:-1},`${r==='pictograph'?L.removeHalf:L.lowerHeight} ${category}`,'',s.heights[i]===0)}`}</div>`).join('')}</div>${fields(t,r,s,['title','xLabel','yLabel','source'])}${b(r,{type:'apply-labels'},L.applyLabels)}`;
 }
 function compareRoute(t,r,s){
  const seed=t.seed,graphic=r==='bar-graph'?barGraph(seed.values,seed.categories,1,{every:5,marked:s.marked}):`<div class="dlc-table">${seed.categories.map((v,i)=>`<div class="dlc-table-row dlc-row2"><strong>${e(v)}</strong><span>${seed.values[i]}</span></div>`).join('')}</div>`;
  return `${graphic}<p>${e(t.kind==='argument'?L.evidence:L.equal)}</p><div class="dlc-controls">${seed.categories.map((v,i)=>b(r,{type:'mark',index:i},v,`aria-pressed="${s.marked.includes(i)}"`)).join('')}</div>${t.kind==='argument'?`${select(t,r,'decision',s.decision,'decision',L.decision,[['A','A'],['B','B'],['both',L.both]])}${fields(t,r,s,['claim','missing'])}`:answer(t,r,s,L.difference)}`;
 }
 function meanRoute(t,r,s){
  return `${r==='pool'?`<p>${e(L.pool)}: ${s.pool}</p>${cubePile(s.pool)}`:''}<div class="dlc-data-rows">${s.counts.map((n,i)=>`<section class="dlc-data-row"><h4>${String.fromCharCode(65+i)}: ${n}</h4>${cubePile(n)}<div class="dlc-controls">${r==='pool'?`${b(r,{type:'take',index:i},`${L.takeFrom} ${String.fromCharCode(65+i)}`,'',n===0)}${b(r,{type:'give',index:i},`${L.giveTo} ${String.fromCharCode(65+i)}`,'',s.pool===0)}`:`${b(r,{type:'from',index:i},`${L.chooseFrom} ${String.fromCharCode(65+i)}`,`aria-pressed="${s.from===i}"`,n===0)}${b(r,{type:'to',index:i},`${L.giveTo} ${String.fromCharCode(65+i)}`,'',s.from===null||s.from===i||s.counts[s.from]<1)}`}</div></section>`).join('')}</div>${answer(t,r,s,L.meanAnswer)}`;
 }
 function populationRoute(t,r,s){
  const p=s.prediction;
  const likelihoodChoices=[['impossible',L.likelihood[0]],['unlikely',L.likelihood[1]],['unknown',L.uncertain],['likely',L.likelihood[3]],['certain',L.likelihood[4]]];
  let result=`${select(t,r,'prediction-value',p.meanLikelihood,'predict-mean-likelihood',L.predictMeanLikelihood,likelihoodChoices,{key:'meanLikelihood'},s.locked)}${input(t,r,'prediction-value',p.meanReason,'predict-mean-reason',L.meanReason,s.locked?'readonly':'',{key:'meanReason'})}${select(t,r,'prediction-value',p.modeLikelihood,'predict-mode-likelihood',L.predictModeLikelihood,likelihoodChoices,{key:'modeLikelihood'},s.locked)}${input(t,r,'prediction-value',p.modeReason,'predict-mode-reason',L.modeReason,s.locked?'readonly':'',{key:'modeReason'})}${s.locked?`<p>${e(L.locked)}</p>`:b(r,{type:'lock-prediction'},L.lock)}${!s.revealed?`${b(r,{type:'reveal'},L.reveal,'',!s.locked)}<p>${e(L.hiddenB)}</p>`:''}`;
  if(!s.revealed)return result;
  const group=(key,label)=>{const original=t.seed[key],counts=s[key+'Counts'];return `<section class="dlc-population"><h4>${e(label)}</h4><p>${e(L.originalData)}: ${original.join(', ')}</p>${r==='statistics-counters'?`<div class="dlc-data-rows">${counts.map((n,i)=>`<section class="dlc-data-row"><strong>${i+1}: ${n}</strong>${cubePile(n)}${b(r,{type:'population-from',group:key,index:i},`${L.chooseFrom} ${i+1}`,`aria-pressed="${s.fromGroup===key&&s.from===i}"`,n===0)}${b(r,{type:'population-to',group:key,index:i},`${L.giveTo} ${i+1}`,'',s.fromGroup!==key||s.from===i||s.from===null||counts[s.from]<1)}</section>`).join('')}</div>`:`<div class="dlc-frequency-read">${[...new Set(original)].map(v=>`<p>${v}: ${tallies(original.filter(n=>n===v).length)}</p>`).join('')}</div>`}${numeric(t,r,'field',s.fields[key+'Mean'],key+'Mean',`${label}: ${L.mean}`,{key:key+'Mean'})}${input(t,r,'field',s.fields[key+'Modes'],key+'Modes',`${label}: ${L.modes}`,'',{key:key+'Modes'})}</section>`;};
  return result+group('a',L.groupA)+group('b',L.groupB)+area(t,r,'comparison',s.fields.comparison,L.comparison);
 }
 function likelihoodRoute(t,r,s){
  return `${r==='chance-experiment'?`<h4>${e(L.bag)}</h4><div class="dlc-data-rows">${t.seed.colors.map((v,i)=>`<section class="dlc-data-row"><h4>${e(w(v))}: ${s.bag[i]}</h4>${cubePile(s.bag[i])}${b(r,{type:'bag',index:i,delta:1},`${L.addUnit}: ${w(v)}`)}${b(r,{type:'bag',index:i,delta:-1},`${L.removeUnit}: ${w(v)}`,'',s.bag[i]===0)}</section>`).join('')}</div><p class="bq-muted">${e(L.deterministic)}</p>${b(r,{type:'draw'},L.draw,'',s.seen.length===16)}<p>${e(L.draws)}: ${s.seen.map(i=>e(w(t.seed.colors[i]))).join(', ')}</p>`:''}<div class="dlc-likelihood">${t.seed.colors.map((v,i)=>select(t,r,'likelihood',s.placements[i]<0?'':s.placements[i],`likelihood-${i}`,w(v),L.likelihood.map((label,value)=>[value,label]),{index:i})).join('')}</div>${note(t,r,s)}`;
 }
 function pairRoute(t,r,s){
  const choices=[0,1].map(slot=>`<section><h4>${e(slot===0?L.firstCard:L.secondCard)}</h4><div class="dlc-controls">${t.seed.cards.map((c,i)=>b(r,{type:'choose-card',slot,index:i},`${c[0]}: ${w(c[1])}`,`aria-pressed="${s.draft[slot]===i}"`,s.draft[1-slot]===i)).join('')}</div></section>`).join('');
  const pairLabel=k=>k.split('|').map(i=>t.seed.cards[Number(i)][0]).join(' → ');
  const groups=[...new Set(s.entries.map(k=>k.split('|').map(Number).sort((a,b)=>a-b).join('|')))];
  return `${choices}${b(r,{type:'add-pair'},L.addPair)}${r==='outcome-tree'?tree(s.entries.map(k=>k.split('|').map(i=>t.seed.cards[Number(i)][0]))):''}<ul class="dlc-outcomes">${s.entries.map(k=>`<li>${e(pairLabel(k))}${b(r,{type:'remove-outcome',key:k},`${L.remove}: ${pairLabel(k)}`)}</li>`).join('')}</ul>${r==='outcome-tree'?`${b(r,{type:'merge-pairs'},L.merge)}${s.merged?`<h4>${e(L.pairs)}</h4><ul>${groups.map(k=>`<li>${e(pairLabel(k))}</li>`).join('')}</ul>`:''}`:''}${answer(t,r,s,L.outcomeCount)}${fraction(t,r,s)}`;
 }
 function designRoute(t,r,s){
  const palette=['green','blue','red','yellow'];let diagram='';
  if(r==='spinner-builder'){
   const sectors=s.colors.map((v,i)=>{const a=i*Math.PI/4-Math.PI/2,bb=a+Math.PI/4;return `<path d="M100 100L${100+90*Math.cos(a)} ${100+90*Math.sin(a)}A90 90 0 0 1 ${100+90*Math.cos(bb)} ${100+90*Math.sin(bb)}Z" fill="${v?color(v):'#f1e9db'}" stroke="#61523e"/>`;}).join('');
   diagram=`<svg class="dlc-spinner" viewBox="0 0 200 200" role="img" aria-label="${e(L.routes?.[r]??C.routes[r])}">${sectors}</svg>`;
  }
  return `<p>${e(L.paint)}: ${e(w(s.selectedColor))}</p><div class="dlc-controls">${palette.map(value=>b(r,{type:'color',value},w(value),`aria-pressed="${s.selectedColor===value}"`)).join('')}</div>${diagram}<div class="dlc-sector-grid">${s.colors.map((v,i)=>b(r,{type:'sector',index:i},`${L.sector} ${i+1}: ${v?w(v):L.none}`,`style="border-bottom:5px solid ${v?color(v):'#a99b85'}"`)).join('')}</div>`;
 }
 function experimentRoute(t,r,s){
  const p=s.prediction,seriesTotals=r==='real-material'?s.real:s.observations.map(row=>[row.filter(v=>v===1).length,row.filter(v=>v===0).length]);
  return `<p class="bq-muted">${e(r==='real-material'?L.realBoundary:L.deterministic)}</p>${numeric(t,r,'prediction-value',p.heads,'predict-heads',L.predictHeads,{key:'heads'}).replace('<input ',`<input ${s.locked?'readonly':''} `)}${numeric(t,r,'prediction-value',p.tails,'predict-tails',L.predictTails,{key:'tails'}).replace('<input ',`<input ${s.locked?'readonly':''} `)}${input(t,r,'prediction-value',p.why,'predict-why',L.predictWhy,s.locked?'readonly':'',{key:'why'})}${s.locked?`<p>${e(L.locked)}</p>`:b(r,{type:'lock-prediction'},L.lock)}<h4>${e(L.series)} ${s.series+1}</h4><div class="dlc-controls">${r==='real-material'?`${b(r,{type:'real-trial',index:0},L.reportHead,'',!s.locked||sum(s.real[s.series])===t.seed.trials)}${b(r,{type:'real-trial',index:1},L.reportTail,'',!s.locked||sum(s.real[s.series])===t.seed.trials)}`:b(r,{type:'trial'},L.trial,'',!s.locked||s.positions[s.series]===t.seed.trials)}${b(r,{type:'next-series'},L.nextSeries,'',s.series===1||(r==='real-material'?sum(s.real[0]):s.positions[0])!==t.seed.trials)}</div><div class="dlc-table"><div class="dlc-table-row dlc-row3"><strong>${e(L.series)}</strong><strong>${e(w('heads'))}</strong><strong>${e(w('tails'))}</strong></div>${seriesTotals.map((xs,i)=>`<div class="dlc-table-row dlc-row3"><span>${i+1}</span><span>${xs[0]}</span><span>${xs[1]}</span></div>`).join('')}</div>${r==='chance-experiment'?`<ol>${s.observations.map((row,i)=>`<li>${e(L.series)} ${i+1}: ${row.map(v=>e(w(v?'heads':'tails'))).join(' · ')}</li>`).join('')}</ol>`:''}${note(t,r,s,L.comparison)}`;
 }
 function expectedRoute(t,r,s){
  const outcomes=combinations(t.seed.attributes);
  let board=r==='expected-groups'?`<p>${e(L.modelPlaces)}: ${t.seed.people} · ${e(L.remaining)}: ${t.seed.people-sum(s.groups)}</p><div class="dlc-data-rows">${outcomes.map((xs,i)=>`<section class="dlc-data-row"><h4>${e(xs.map(w).join(' + '))}</h4>${cubePile(s.groups[i])}<p>${s.groups[i]}</p>${b(r,{type:'group',index:i,delta:1},L.addUnit)}${b(r,{type:'group',index:i,delta:-1},L.removeUnit,'',s.groups[i]===0)}${b(r,{type:'table-outcome',key:xs.join('|')},L.choose,`aria-pressed="${s.entries.includes(xs.join('|'))}"`)}${s.entries.includes(xs.join('|'))?b(r,{type:'mark-outcome',key:xs.join('|')},L.markEvent,`aria-pressed="${s.marked.includes(xs.join('|'))}"`):''}</section>`).join('')}</div>`:combinationRoute(t,r,s);
  // The outcome-tree route asks for its count above; expected frequency is a distinct field below.
  if(r==='outcome-tree')board=board.replace(answer(t,r,s,L.outcomeCount),'');
  return `${board}${fraction(t,r,s)}${answer(t,r,s,L.expectedAnswer)}${select(t,r,'belief',s.belief,'belief',L.estimateQuestion,[['estimate',L.estimate],['guarantee',L.guarantee]])}${note(t,r,s)}`;
 }
 function given(task){
  const s=task.seed;let body='';
  switch(task.kind){
   case 'code-trace':body=`<p>${e(L.start)}: ${s.start}</p><ol>${s.ops.map(([op,n])=>`<li>${e(op==='add'?`${n<0?'−':'+'} ${Math.abs(n)}`:`× ${n}`)}</li>`).join('')}</ol>`;break;
   case 'code-create':body=`<p>${e(L.start)}: ${String.fromCharCode(65+s.start[0])}${s.start[1]+1}</p>`;break;
   case 'question':body=s.materials.map(tag).join(' ');break;
   case 'collect':body=`<div class="dlc-blocks">${s.colors.map((v,i)=>`<span>${cardView('square',v)}<span>${i+1}</span></span>`).join('')}</div>`;break;
   case 'tally':case 'mode':body=`<p>${s.values.map(v=>e(w(v))).join(', ')}</p>`;break;
   case 'sort':body=`<div class="dlc-bank">${(s.cards??s.numbers).map((_,i)=>`<span class="dlc-tag">${s.cards?cardView(s.cards[i][0],s.cards[i][1]):''}${e(cardLabel(s,i))}</span>`).join('')}</div>`;break;
   case 'combinations':case 'expected':body=s.attributes.map((vs,i)=>`<p>${e(L.choice)} ${i+1}: ${vs.map(tag).join(' ')}</p>`).join('');break;
   case 'build-graph':body=s.chart==='translate'?barGraph(s.values,s.categories,s.barKey,{title:L.modelValues}):`<p>${s.values.map((v,i)=>`${e(s.categories[i])} = ${v}`).join(' · ')}</p>`;break;
   case 'compare':case 'argument':body=barGraph(s.values,s.categories,1,{every:s.values.length>2?5:2});break;
   case 'mean':body=`<p>${e(L.originalData)}: ${s.values.join(', ')}</p>`;break;
   case 'population':body=`<p>${e(L.cubeUnit)}</p><p>${e(L.groupA)} · ${e(L.originalData)}: ${s.a.join(', ')}</p><p>${e(L.hiddenB)}</p>`;break;
   case 'likelihood':body=`<p>${s.colors.map((v,i)=>`${e(w(v))}: ${s.counts[i]}`).join(' · ')}</p>`;break;
   case 'noreplace':body=`<div class="dlc-bank">${s.cards.map(c=>`<span class="dlc-tag" style="border-bottom:4px solid ${color(c[1])}">${e(c[0])}: ${e(w(c[1]))}</span>`).join('')}</div>`;break;
   case 'experiment':body=`<p>${e(L.deterministic)}</p>`;break;
  }
  return `<div class="dlc-given"><p class="bq-muted">${e(L.synthetic)}</p>${body}</div>`;
 }
 function route(task,r,s){
  let body='';
  if(task.kind.startsWith('code-'))body=codeRoute(task,r,s);
  else switch(task.kind){
   case 'model':body=modelRoute(task,r,s);break;
   case 'question':case 'collect':body=collectionRoute(task,r,s);break;
   case 'tally':case 'mode':body=tallyRoute(task,r,s);break;
   case 'sort':body=sortRoute(task,r,s);break;
   case 'combinations':body=combinationRoute(task,r,s);break;
   case 'read-graph':body=readGraph(task,r,s);break;
   case 'build-graph':body=buildGraph(task,r,s);break;
   case 'compare':case 'argument':body=compareRoute(task,r,s);break;
   case 'mean':body=meanRoute(task,r,s);break;
   case 'population':body=populationRoute(task,r,s);break;
   case 'likelihood':body=likelihoodRoute(task,r,s);break;
   case 'noreplace':body=pairRoute(task,r,s);break;
   case 'design':body=designRoute(task,r,s);break;
   case 'experiment':body=experimentRoute(task,r,s);break;
   case 'expected':body=expectedRoute(task,r,s);break;
  }
  const paper=r==='real-material'?`<aside class="dlc-paper"><h4>${e(L.paperInstruction)}</h4><p>${e((C.types[task.typeId].paper??'').replace(/\{people\}/g,task.seed.people??''))}</p></aside>`:'';
  return `<section class="ll2-way bq-stack dlc-way" data-way="${r}" aria-labelledby="${id(task,r,'heading')}"><h3 id="${id(task,r,'heading')}">${e(C.routes[r])}</h3>${paper}${body}<p class="ll2-error" role="status">${s.error?e(C.feedback['dlc-'+s.error]):''}</p><div class="dlc-controls">${b(r,{type:'undo'},L.undo,'',!s.history.length)}${b(r,{type:'reset'},L.reset)}</div><button type="button" class="bq-button bq-button--primary" data-action="check" data-route="${r}">${e(task.kind==='model'?L.discussButton:L.check)}</button><div class="ll2-feedback" id="feedback-${r}" role="status" aria-live="polite"></div></section>`;
 }
 function worked(task){
  const s=task.seed,a=M.solution(task),lines=[];let body='';
  switch(a.kind){
   case 'code-trace':body=`<p>${a.trace.join(' → ')}</p><p>${e(L.traceReason)}</p>`;break;
   case 'code-create':body=`<p>${a.program.map(c=>e(L.directions[c])).join(' → ')}</p>${grid(task,a.path)}<p>${e(L.codeReason)}</p>`;break;
   case 'code-loop':case 'code-alter':body=`<p>${a.repeat} × (${e(L.forward)} ${s.side}; ${e(L.right)})</p>${a.original?turtlePath(a.original.path,L.originalPath):''}${turtlePath(a.path,L.newPath)}<p>${e(L.loopReason)}</p>`;break;
   case 'code-concurrent':body=`<p>${a.table.map((row,i)=>`${L.beat} ${i+1}: A ${row[0]}, B ${row[1]}`).map(e).join('<br>')}</p><p>${e(L.shared)}: ${a.sharedBeats} · ${e(L.serial)}: ${a.sequentialBeats}</p><p>${e(L.concurrentReason)}</p>`;break;
   case 'tally':body=`<div class="dlc-table">${s.categories.map((v,i)=>`<div class="dlc-table-row dlc-row3"><strong>${e(w(v))}</strong>${tallies(a.counts[i])}<span>${a.counts[i]}</span></div>`).join('')}</div>`;break;
   case 'mode':{
    const highest=Math.max(...a.counts),values=a.modes.join(lang==='de'?' und ':' and ');
    body=`<p>${e(L.workedMode)}</p><table class="dlc-worked-frequency"><caption>${e(L.workedOriginalFrequencies)}</caption><thead><tr><th scope="col">${e(L.workedOriginalValue)}</th><th scope="col">${e(L.workedTallies)}</th><th scope="col">${e(L.workedFrequency)}</th></tr></thead><tbody>${s.categories.map((v,i)=>`<tr class="${a.modes.includes(v)?'dlc-worked-mode':''}"><th scope="row">${e(w(v))}</th><td>${tallies(a.counts[i])}</td><td><strong>${a.counts[i]}</strong>${a.modes.includes(v)?`<span class="dlc-mode-badge">${e(L.workedHighestFrequency)}</span>`:''}</td></tr>`).join('')}</tbody></table><p>${e(format(a.modes.length===1?L.workedModeOne:L.workedModeMany,{values,frequency:highest}))}</p>`;break;
   }
   case 'sort':body=`<ul>${a.placements.map((region,i)=>`<li>${e(cardLabel(s,i))} → ${e((task.typeId==='G3-DATA-VENN'?L.vennRegions:[L.neither,L.onlyB,L.onlyA,L.both])[region])}</li>`).join('')}</ul><p>${e(L.sortingReason)}</p>`;break;
   case 'combinations':body=`${tree(a.outcomes)}<p>${e(L.outcomeCount)}: ${a.denominator}</p>${a.numerator!==null?`<p>${e(L.fraction)}: ${a.numerator}/${a.denominator}</p><p>${e(L.sequenceReason)}</p>`:`<p>${e(L.treeReason)}</p>`}`;break;
   case 'read-graph':body=`${pictures([s.pictures*2],s.key,[s.name])}<p>${new Intl.NumberFormat(lang==='de'?'de-DE':'en-US').format(s.pictures)} × ${s.key} = ${a.answer}</p><p>${e(L.readReason)}</p>`;break;
   case 'build-graph':body=`${barGraph(a.values,s.categories,a.barKey)}${pictures(a.pictureHalves,a.key,s.categories)}<p>${a.values.map((n,i)=>`${s.categories[i]} = ${n}`).join(' · ')}</p><p>${e(L.scaleReason)}</p>`;break;
   case 'compare':body=`<p>${a.equal.join(' = ')} · ${e(L.difference)}: ${a.difference}</p>`;break;
   case 'mean':{
    const values={values:s.values.join(' + '),total:a.total,groups:a.groups.length,mean:a.mean};
    body=`<p>${e(format(L.workedMeanTotal,values))}</p><section class="dlc-mean-pool"><p>${e(format(L.workedCollectCubes,values))}</p>${cubePile(a.total)}</section><div class="dlc-data-rows" role="group" aria-label="${e(L.workedEqualShares)}">${a.groups.map((n,i)=>`<section class="dlc-data-row dlc-worked-share"><h4>${e(format(L.workedShare,{group:String.fromCharCode(65+i),mean:n}))}</h4>${cubePile(n)}</section>`).join('')}</div><p>${e(format(L.workedMean,values))}</p><p>${a.total} ÷ ${a.groups.length} = ${a.mean}</p>`;break;
   }
   case 'population':body=`<p>A: ${s.a.join(', ')} · ${e(L.mean)} ${a.aMean} · ${e(L.modes)} ${a.aModes.join(', ')}</p><p>B: ${s.b.join(', ')} · ${e(L.mean)} ${a.bMean} · ${e(L.modes)} ${a.bModes.join(', ')}</p><p>${e(L.populationReason)}</p>`;break;
   case 'likelihood':body=`<p>${s.colors.map((c,i)=>`${w(c)}: ${L.likelihood[a.positions[i]]}`).map(e).join(' · ')}</p><p>${e(L.likelihoodReason)}</p>`;break;
   case 'noreplace':body=`<ul>${a.pairs.map(xs=>`<li>${e(xs.join(' + '))}</li>`).join('')}</ul><p>${e(L.fraction)}: ${a.numerator}/${a.denominator}</p><p>${e(L.noReplaceReason)}</p>`;break;
   case 'design':body=`<p>${a.colors.map(w).map(e).join(' · ')}</p><p>${e(L.designReason)}</p>`;break;
   case 'expected':body=`${tree(a.outcomes)}<p>${e(a.target.map(w).join(' + '))}: ${a.numerator}/${a.denominator}</p><p>${s.people} ÷ ${a.denominator} = ${a.expected}</p><p>${e(L.expectationReason)}</p>`;break;
   default:body=`<p>${e(L.workedOpen)}</p><p>${e(C.types[task.typeId].paper.replace(/\{people\}/g,s.people??''))}</p>${a.kind==='argument'?`<p>${e(L.argumentReason)}</p>`:a.kind==='experiment'?`<p>${e(L.trialReason)}</p>`:''}`;
  }
  return `<div class="dlc-worked">${body}</div>`;
 }
 const hintCount=task=>C.types[task.typeId].hints.length;
 const hint=(task,index)=>`<p>${e(C.types[task.typeId].hints[Math.max(0,Math.min(hintCount(task)-1,index))])}</p>`;
 function paper(task){
  if(task.typeId!=='G3-CODE-CONCURRENT')return task.paper?.[lang]||'';
  const [a,b]=task.seed.rates,unit=n=>lang==='de'?(n===1?'Feld':'Felder'):(n===1?'cell':'cells');
  return format(C.types[task.typeId].paper,{a,b,beats:task.seed.beats,unitA:unit(a),unitB:unit(b)});
 }
 function prompt(task){
  if(task.typeId==='G3-CODE-CONCURRENT'){
   const [a,b]=task.seed.rates,unit=n=>lang==='de'?(n===1?'Feld':'Felder'):(n===1?'cell':'cells');
   return task.prompt[lang].replace(lang==='de'?'Feld(er)':'cell(s)',unit(a)).replace(lang==='de'?`B geht ${b}.`:`B moves ${b}.`,lang==='de'?`B geht ${b} ${unit(b)}.`:`B moves ${b} ${unit(b)}.`);
  }
  return lang==='de'&&task.typeId==='G3-CHANCE-NOREPLACE'?task.prompt.de.replace(`zwei ${w(task.seed.target)} Karten`,`zwei ${L.cardAdjective[task.seed.target]} Karten`):task.prompt[lang];
 }
 return {given,route,worked,hint,hintCount,prompt,paper};
}
export const DATEN_LOGIK_STYLE = `
.dlc-mean-pool{border:1px solid #b8a98d;border-radius:10px;padding:10px;margin-block:10px}.dlc-worked-share{border:2px solid #946a0b;background:#fff8e4}.dlc-worked-frequency{width:100%;border-collapse:collapse;table-layout:fixed;margin-block:12px}.dlc-worked-frequency caption{text-align:left;font-weight:700;margin-block:6px}.dlc-worked-frequency th,.dlc-worked-frequency td{padding:8px 4px;border-bottom:1px solid #c8bba5;text-align:left;vertical-align:middle;font-size:.9em;overflow-wrap:normal;hyphens:auto}.dlc-worked-frequency th:first-child{width:22%}.dlc-worked-frequency th:nth-child(2){width:43%}.dlc-worked-mode{background:#fff0be}.dlc-worked-mode th[scope=row]{border-inline-start:4px solid #946a0b}.dlc-mode-badge{display:block;font-size:.85em;font-weight:700}
.dlc-way,.dlc-given,.dlc-worked{min-width:0;overflow-wrap:anywhere}.dlc-way *{box-sizing:border-box}.dlc-controls,.dlc-bank{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.dlc-controls .bq-button,.dlc-bank .bq-button,.dlc-sector-grid .bq-button,.dlc-plan-grid .bq-button{min-height:44px;white-space:normal;max-width:100%}.dlc-field{display:flex;flex-direction:column;gap:5px;min-width:0;margin-block:8px}.dlc-field input,.dlc-field textarea,.dlc-field select{width:100%;min-width:0;max-width:100%;min-height:44px}.dlc-tag{display:inline-flex;align-items:center;gap:4px;border:1px solid #c8b99f;padding:6px 9px;border-radius:9px;margin:3px;vertical-align:middle}.dlc-shape{width:32px;height:32px;flex:none}.dlc-graph,.dlc-path{display:block;width:100%;height:auto;max-width:420px;margin-inline:auto}.dlc-spinner{display:block;width:min(100%,260px);margin:12px auto}.dlc-figure{margin:10px 0}.dlc-grid-map,.dlc-plan-grid{display:grid;gap:3px;margin-block:10px}.dlc-grid-map>span{min-height:44px;border:1px solid #b5a990;text-align:center;padding:9px 2px}.dlc-visited{background:#d7e7ef;font-weight:800}.dlc-plan-grid .bq-button{padding:5px 2px;font-size:12px;overflow-wrap:anywhere}.dlc-picto-row{display:grid;grid-template-columns:minmax(54px,.3fr) minmax(0,1fr);gap:10px;align-items:center;margin-block:10px}.dlc-pictures{display:flex;flex-wrap:wrap;align-items:center;gap:5px}.dlc-picture{font-size:36px;line-height:1.1;color:#246eab;width:31px}.dlc-half-picture{width:16px;overflow:hidden}.dlc-cubes{display:flex;flex-wrap:wrap;gap:3px;margin-block:8px}.dlc-cubes i{display:inline-block;width:13px;height:13px;border:1px solid #946a0b;background:#e3bc4e;border-radius:2px}.dlc-unit-bundles{display:flex;flex-wrap:wrap;gap:7px}.dlc-unit-bundles>span{border:1px solid #a49980;padding:3px}.dlc-tallies{width:100%;max-width:170px;height:30px;stroke:currentColor;stroke-width:2;fill:none}.dlc-table{display:grid;gap:4px}.dlc-table-row{display:grid;align-items:center;gap:8px;border-bottom:1px solid #d5cab5;padding:6px 0;min-width:0}.dlc-row2{grid-template-columns:1fr 1fr}.dlc-row3{grid-template-columns:minmax(0,.6fr) minmax(0,1fr) minmax(0,1fr)}.dlc-data-rows{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:10px}.dlc-data-row{border:1px solid #cbbda5;padding:10px;border-radius:10px;min-width:0}.dlc-data-row h4{margin-block:0 7px}.dlc-program,.dlc-outcomes{padding-inline-start:22px}.dlc-program li,.dlc-outcomes li{margin-block:9px}.dlc-sort-table{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1fr) minmax(0,1fr);gap:6px;align-items:stretch}.dlc-region{border:1px solid #b8a98d;border-radius:9px;padding:7px;min-width:0}.dlc-region>strong{font-size:13px;overflow-wrap:normal;hyphens:auto}.dlc-region .bq-button{min-height:44px;font-size:13px;padding:5px;white-space:normal;width:100%}.dlc-sort-tree>section{border-inline-start:2px solid #b8a98d;padding-inline-start:10px;margin-block:10px}.dlc-sort-tree>section>div{display:grid;grid-template-columns:1fr 1fr;gap:8px}.dlc-venn>svg{display:block;width:100%;max-height:180px}.dlc-venn-regions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.dlc-venn-regions>.dlc-region:last-child{grid-column:1/-1}.dlc-combination-table{display:grid;gap:6px;align-items:center}.dlc-combination-table .bq-button{min-height:44px;padding:5px;white-space:normal;font-size:13px}.dlc-outcome-tree{padding-inline-start:20px;border-inline-start:1px solid #c8bba5}.dlc-outcome-tree li{margin-block:4px}.dlc-fraction{display:grid;grid-template-columns:1fr 1fr;gap:10px;border:1px solid #c8bba5;min-width:0;padding:10px}.dlc-fraction legend{max-width:100%;white-space:normal}.dlc-blocks{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.dlc-blocks>span{display:flex;flex-direction:column;align-items:center;text-align:center}.dlc-records{padding-inline-start:24px}.dlc-sector-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.dlc-step-control{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-block:6px}.dlc-test,.dlc-paper,.dlc-population{border:1px solid #c8bba5;border-radius:10px;padding:12px;margin-block:10px}.dlc-likelihood{display:grid;gap:8px}.dlc-way [aria-pressed=true]{outline:3px solid #946a0b;outline-offset:1px}.dlc-way button:focus-visible,.dlc-way input:focus-visible,.dlc-way textarea:focus-visible,.dlc-way select:focus-visible{outline:3px solid #246eab;outline-offset:2px}@media(max-width:430px){.dlc-controls .bq-button{font-size:14px;padding:8px}.dlc-venn-regions{grid-template-columns:1fr}.dlc-sort-table{grid-template-columns:minmax(0,.5fr) minmax(0,1fr) minmax(0,1fr)}.dlc-row3 .dlc-field{font-size:12px}.dlc-blocks{grid-template-columns:repeat(5,minmax(0,1fr));font-size:12px}.dlc-fraction{grid-template-columns:1fr}.dlc-outcome-tree{padding-inline-start:14px}}
`;
