// Display only. Transitions and assessment live in numerik.mjs.
export function createNumerikRenderer(N,materials,C){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const button=(route,action,label,more='',disabled=false)=>`<button type="button" class="bq-button bq-button--secondary" data-action="${action}" data-route="${route}" ${more} ${disabled?'disabled':''}>${esc(label)}</button>`;
 const format=(s,data)=>s.replace(/\{(\w+)\}/g,(_,key)=>String(data[key]??''));
 const pieces=(index,n)=>{
  const shown=Math.min(n,13);
  if(index===2)return `<div class="ll2-pieces ll2-ones">${Array.from({length:Math.ceil(shown/10)},(_,group)=>`<span class="ll2-ten-frame">${Array.from({length:Math.min(10,shown-group*10)},()=>materials.piece(index)).join('')}</span>`).join('')}</div>`;
  return `<div class="ll2-pieces">${Array.from({length:shown},()=>materials.piece(index)).join('')}</div>${n>shown?`<span class="bq-muted">${esc(format(C.morePieces,{n:n-shown}))}</span>`:''}`;
 };
 function material(task,state){
  return `<p class="bq-muted">${esc(C.materialInstruction)}</p><div class="ll2-place-board">${state.model.counts.map((n,index)=>`<section class="ll2-place-column"><h3>${esc(C.units[index])}<strong class="ll2-count">${n}</strong></h3><div role="img" aria-label="${n} ${esc(C.units[index])}">${pieces(index,n)}</div><div class="ll2-exchanges">${index>0?button('material','exchange',C.groupTen,`data-operation="group" data-index="${index}" aria-label="${esc(C.groupLabels[index-1])}"`,n<10):''}${index<2?button('material','exchange',C.splitOne,`data-operation="split" data-index="${index}" aria-label="${esc(C.splitLabels[index])}"`,n===0):''}</div></section>`).join('')}</div>${state.model.last?`<p class="ll2-exchange-note" role="status">${esc(state.model.last.action==='group'?C.exchangeGroup:C.exchangeSplit)}</p>`:''}${button('material','undo',C.undo,'id="undo-material"',!state.history.length)}`;
 }
 function table(task,state){
  return `<p class="bq-muted">${esc(C.tableInstruction)}</p><div class="ll2-table-entry">${state.counts.map((n,index)=>`<label class="bq-field">${esc(C.units[index])}<input class="bq-input" id="table-${index}" data-route="table" data-input="count" data-index="${index}" inputmode="numeric" autocomplete="off" value="${esc(n)}"></label>`).join('')}</div>`;
 }
 function numberLine(task,path,kind='own'){
  const points=path.reduce((out,n)=>[...out,out.at(-1)+n],[task.seed.start]);
  const axis=[Math.max(0,Math.floor(Math.min(...points)/10)*10-10),Math.min(80,Math.max(Math.ceil((task.seed.start+40)/10)*10,Math.ceil(Math.max(...points)/10)*10+10))];
  const width=480,left=24,right=456,y=145,sx=n=>left+(n-axis[0])/(axis[1]-axis[0])*(right-left);
  const pathText=path.map((n,i)=>`${n>0?'+':''}${n} → ${points[i+1]}`).join('; ');
  const ticks=Array.from({length:axis[1]-axis[0]+1},(_,i)=>axis[0]+i).map(n=>`<path d="M${sx(n)} ${y-(n%10===0?10:4)}v${n%10===0?20:8}" stroke="currentColor" stroke-width="${n%10===0?2:1}"/>${n%10===0?`<text x="${sx(n)}" y="${y+31}" font-size="19" text-anchor="middle">${n}</text>`:''}`).join('');
  return `<svg class="ll2-number-line" viewBox="0 0 ${width} 218" role="img" aria-label="${esc(`${C.start} ${task.seed.start}${path.length?'; '+pathText:''}`)}"><title>${esc(C.lineTitle)}</title><path d="M${left} ${y}H${right}" stroke="currentColor" stroke-width="2"/>${ticks}${path.map((n,i)=>{const a=sx(points[i]),b=sx(points[i+1]),h=44+(i%4)*22;return `<path d="M${a} ${y}Q${(a+b)/2} ${y-2*h} ${b} ${y}" fill="none" stroke="var(--bq-accent)" stroke-width="3"/><text x="${(a+b)/2}" y="${y-h-8}" font-size="20" text-anchor="middle" fill="var(--bq-accent)">${n>0?'+':'−'}${Math.abs(n)}</text>`}).join('')}${points.map((n,i)=>`<circle cx="${sx(n)}" cy="${y}" r="4" fill="currentColor"/><text x="${sx(n)}" y="${i%2===0?213:194}" font-size="19" text-anchor="middle" font-weight="800">${n}</text>`).join('')}</svg>${path.length?`<ol class="ll2-path-list" aria-label="${esc(C.myJumps)}">${path.map((n,i)=>`<li>${points[i]} ${n>0?'+':'−'} ${Math.abs(n)} = ${points[i+1]}</li>`).join('')}</ol>`:`<p class="bq-muted">${esc(format(C.lineStart,{start:task.seed.start}))}</p>`}`;
 }
 function jumps(task,state){
  return `${numberLine(task,state.path)}<div class="ll2-jump-entry"><label class="bq-field" for="jump-draft">${esc(C.jumpLabel)}<input class="bq-input" id="jump-draft" data-route="jumps" data-input="draft" autocomplete="off" inputmode="text" placeholder="${esc(C.jumpPlaceholder)}" value="${esc(state.draft)}" aria-describedby="jump-rule jump-error"></label>${button('jumps','append',C.addJump,'id="add-jump"')}</div><p class="bq-muted" id="jump-rule">${esc(C.jumpRule)}</p><p id="jump-error" class="ll2-error" role="status">${state.error?esc(C.feedback[state.error]):''}</p>${button('jumps','undo',C.undo,'id="undo-jumps"',!state.path.length)}`;
 }
 function route(task,route,state){
  const work=route==='material'?material(task,state):route==='table'?table(task,state):route==='jumps'?jumps(task,state):`<label class="bq-field" for="written-method">${esc(C.methodLabel)}<textarea id="written-method" class="bq-input" rows="3" data-input="method" data-route="write">${esc(state.method)}</textarea></label><p class="bq-muted">${esc(C.methodBoundary)}</p>`;
  return `<section class="ll2-way bq-stack" data-way="${route}" aria-labelledby="route-${route}"><h3 id="route-${route}">${esc(C.routes[route])}</h3>${work}<label class="bq-field ll2-answer" for="answer-${route}">${esc(C.answerLabel)}<input id="answer-${route}" class="bq-input" data-route="${route}" data-input="answer" inputmode="numeric" autocomplete="off" value="${esc(state.answer)}"></label><button class="bq-button bq-button--primary ll2-check" type="button" data-action="check" data-route="${route}">${esc(C.check)}</button><div class="ll2-feedback" id="feedback-${route}" role="status" aria-live="polite"></div></section>`;
 }
 function given(task){
  if(task.typeId==='place-exchange')return `<p class="ll2-given">${task.seed.counts.map((n,i)=>`${n} ${esc(C.units[i])}`).join(' · ')}</p>`;
  return `<p class="ll2-expression">${task.seed.start} + ${task.seed.change} = ?</p>`;
 }
 function worked(task){
  const result=N.solution(task);
  if(result.kind==='exchange')return `<p>${esc(C.exampleExchange)}</p><div class="ll2-worked-exchange" role="img" aria-label="${esc(C.exampleExchange)}"><span>${Array.from({length:10},()=>materials.piece(2)).join('')}</span><span aria-hidden="true">→</span>${materials.piece(1)}</div><div class="ll2-worked-counts">${task.seed.counts.map((n,i)=>`${n} ${esc(C.units[i])}`).join(' + ')}<br>↓<br>${result.counts.map((n,i)=>`${n} ${esc(C.units[i])}`).join(' + ')}<br>= <strong>${result.answer}</strong></div><p>${esc(C.valueStays)}</p>`;
  return `${numberLine(task,result.path,'worked')}<p>${esc(format(C.workedJumpReason,{start:task.seed.start,change:task.seed.change,result:result.answer}))}</p>${result.compensation?`<h3>${esc(C.anotherSolution)}</h3>${numberLine(task,result.compensation,'compensation')}<p>${esc(C.compensationReason)}</p>`:''}`;
 }
 return {route,given,worked,esc,format};
}
