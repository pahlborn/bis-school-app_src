// One shell for selection, shared task instances, distinct ways and support evidence.
export function mountLernlabor2(DATA,N,makeRenderer){
 let language='de',C=DATA.texts[language],R=makeRenderer(C);
 const esc=R.esc,root=document.getElementById('ll2-root');
 const records=new Map();let selected=DATA.types[0].id,navOpen=false,allOpen=false,origin='all',sequence=0;
 const type=()=>DATA.types.find(t=>t.id===selected);
 function record(){
  if(!records.has(selected)){
   const task=N.generate(selected,0);
   records.set(selected,{task,route:task.defaultRoute,ways:Object.fromEntries(task.routes.map(route=>[route,N.initial(task,route)])),checks:{},compare:false,support:{kind:null,hintIndex:0,hintUsed:false,exampleShown:false,solutionShown:false},events:[],note:'',judgment:'',adultOpen:false,lastUsedRoute:null});
  }
  return records.get(selected);
 }
 const event=(r,kind,route,data={})=>{if(['model-action','response-edited','check'].includes(kind))r.lastUsedRoute=route;r.events.push({sequence:++sequence,taskId:r.task.id,routeId:route,kind,...data});};
 const actionButton=(action,label,more='',primary=false)=>`<button type='button' class='bq-button bq-button--${primary?'primary':'secondary'}' data-action='${action}' ${more}>${esc(label)}</button>`;
 const pathLabel=()=>`Maths › ${type().area} › ${C.types[selected].title}`;
 function chooser(){
  const visible=DATA.types.filter(t=>origin==='all'||t.origins.includes(origin));
  return `<details class='ll2-chooser bq-card' id='task-chooser' ${navOpen||window.matchMedia('(min-width:1000px)').matches?'open':''}><summary><span>${esc(C.choose)}</span></summary><div class='ll2-chooser-body'><label class='bq-field'><span>${esc(C.subject)}</span><select class='bq-select' id='subject-choice'>${DATA.subjects.map(s=>`<option value='${s.key}' ${s.key==='maths'?'selected':'disabled'}>${esc(s.name)}${s.key==='maths'?'':` · ${esc(C.sourceInventoryOnly)}`}</option>`).join('')}</select></label><label class='bq-field'><span>${esc(C.area)}</span><select class='bq-select' id='area-choice'>${DATA.types.map(t=>`<option value='${t.id}' ${selected===t.id?'selected':''}>${esc(t.area)}</option>`).join('')}</select></label><div><span class='ll2-source-label'>${esc(C.taskType)}</span>${visible.map(t=>`<button type='button' class='bq-button bq-child-quest ll2-type-button' data-action='select' data-type='${t.id}' aria-current='${selected===t.id}'><span><strong>${esc(C.types[t.id].title)}</strong><small>${esc(t.area)}</small></span><span aria-hidden='true'>›</span></button>`).join('')}${!visible.length?`<p>${esc(C.noFilteredType)}</p>`:''}</div><label class='bq-field'><span>${esc(C.example)}</span><select class='bq-select' id='example-choice'><option>${esc(C.exampleOne)}</option></select></label><label class='bq-field'><span>${esc(C.originFilter)}</span><select id='origin-choice' class='bq-select'><option value='all' ${origin==='all'?'selected':''}>${esc(C.allOrigins)}</option>${['BQ','Oxford','Ontario'].map(x=>`<option ${origin===x?'selected':''}>${x}</option>`).join('')}</select></label>${actionButton('all-types',C.allTypes,`aria-expanded='${allOpen}' aria-controls='all-types-list'`)}${allOpen?`<div id='all-types-list' class='ll2-all-types'><p>${esc(C.probeScope)}</p>${DATA.types.map(t=>`<div><a href='#task-${t.id}' data-select-type='${t.id}'>${esc(C.types[t.id].title)}</a><p class='ll2-source-label'>${esc(t.sourceSummary)}</p></div>`).join('')}</div>`:''}<p class='bq-muted'>${esc(C.navigationBoundary)}</p></div></details>`;
 }
 function supportView(r){
  const s=r.support;if(!s.kind)return '';
  const title=s.kind==='hint'?C.hintTitle:s.kind==='parallel'?C.parallelTitle:C.solutionTitle;
  let content;
  if(s.kind==='hint'){
   const hints=C.types[selected].hints;
   content=`<p id='hint-text'>${esc(hints[s.hintIndex])}</p>${s.hintIndex<hints.length-1?actionButton('next-hint',C.nextHint):''}`;
  }else if(s.kind==='parallel'){
   const other=N.generate(selected,1);
   content=`<p class='bq-muted'>${esc(C.parallelBoundary)}</p>${R.given(other)}${R.worked(other)}`;
  }else content=`${R.worked(r.task)}<p class='bq-muted'>${esc(C.solutionBoundary)}</p>`;
  return `<aside class='ll2-support' id='support-panel' aria-labelledby='support-title'><h3 id='support-title'>${esc(title)}</h3>${content}${actionButton('close-support',C.returnToOwn)}</aside>`;
 }
 function evidenceObject(r){
  return {format:'lernlabor2-way-evidence-r1',context:'Synthetic local mock, no BQ integration or child assessment',task:r.task,selectedRoute:r.route,lastUsedRoute:r.lastUsedRoute,ways:r.ways,support:r.support,checks:r.checks,events:r.events};
 }
 function adultView(r){
  const t=type(),stock=DATA.inventory;
  const refs=t.bqFamilyRefs.map(id=>stock.families.find(f=>f.id===id)).filter(Boolean);
  return `<details class='ll2-adults bq-card' id='adult-details' ${r.adultOpen?'open':''}><summary>${esc(C.adults)}</summary><div class='ll2-adult-body'><p>${esc(C.adultScope)}</p><section class='bq-stack'><h3>${esc(C.sourceTitle)}</h3><ul>${t.sources.map(s=>`<li><a href='${esc(s.url)}' target='_blank' rel='noreferrer'>${esc(s.title)}</a> · ${esc(s.location)}</li>`).join('')}</ul><p>${esc(C.sourceBoundary)}</p></section><section class='bq-stack'><h3>${esc(C.bqTitle)}</h3><p>${esc(C.bqBoundary)}</p><ul>${refs.map(f=>`<li>${esc(f.name[0])}: ${f.source.map(s=>`<a href='https://github.com/pahlborn/bis-school-app_src/blob/${stock.source}/${s.path}#L${s.line}' target='_blank' rel='noreferrer'>${esc(s.path)}:${s.line}</a>`).join(', ')}</li>`).join('')}</ul></section><section class='bq-stack'><h3>${esc(C.assessmentTitle)}</h3><p>${esc(C.types[selected].assessmentBoundary)}</p><p>${esc(C.supportBoundary)}</p><label class='bq-field' for='adult-judgment'>${esc(C.judgmentLabel)}<select class='bq-select' id='adult-judgment'><option value=''>${esc(C.notJudged)}</option>${C.judgments.map((x,i)=>`<option value='${i}' ${r.judgment===String(i)?'selected':''}>${esc(x)}</option>`).join('')}</select></label><label class='bq-field' for='adult-note'>${esc(C.noteLabel)}<textarea class='bq-input' id='adult-note' rows='3'>${esc(r.note)}</textarea></label></section><section class='bq-stack'><h3>${esc(C.evidenceTitle)}</h3><pre id='way-evidence'>${esc(JSON.stringify({taskId:r.task.id,selectedRoute:r.route,lastUsedRoute:r.lastUsedRoute,modelRoutes:Object.keys(r.ways),support:r.support,checks:r.checks,actions:r.events.length},null,2))}</pre>${actionButton('download-evidence',C.downloadEvidence)}</section><details><summary>${esc(C.inventoryTitle)}</summary><p>${esc(C.inventoryBoundary)}</p><p>main ${stock.source.slice(0,8)} · 0.166.12-beta · ${stock.census.technicalGroups} ${esc(C.technicalGroups)} · ${stock.census.samples} ${esc(C.sourceExamples)} · ${stock.census.quests} Quests · ${stock.census.studios} Studios</p><table><thead><tr><th>${esc(C.subject)}</th><th>${esc(C.technicalGroups)}</th></tr></thead><tbody>${stock.subjects.map(s=>`<tr><td>${esc(s.name)}</td><td>${stock.census.bySubject[s.key]}</td></tr>`).join('')}</tbody></table><details><summary>${esc(C.groupListTitle)}</summary><ul>${stock.families.map(f=>`<li>${esc(f.subjectName)} › ${esc(f.quest)} › ${esc(f.name[0])} <small>(${esc(f.id)})</small></li>`).join('')}</ul></details></details><section class='bq-stack'><h3>${esc(C.environmentTitle)}</h3><p>${esc(C.environmentBoundary)}</p><p>${esc(C.researchBoundary)}</p></section><details><summary>${esc(C.licenseTitle)}</summary><pre>${esc(DATA.fontLicense)}</pre></details></div></details>`;
 }
 function updateFeedback(r,route){
  const box=document.getElementById(`feedback-${route}`),check=r.checks[route];if(!box)return;
  if(!check){box.textContent='';box.removeAttribute('data-status');return;}
  box.dataset.status=check.status;
  box.innerHTML=`${esc(C.feedback[check.code])}${check.support.solutionShown?`<small>${esc(C.withSolution)}</small>`:check.support.hintUsed||check.support.exampleShown?`<small>${esc(C.withSupport)}</small>`:''}`;
 }
 function render(focusId){
  const r=record(),ct=C.types[selected],routes=r.compare?r.task.routes:[r.route];
  root.innerHTML=`<div class='ll2-frame'><header class='ll2-header'><div class='ll2-brand'><svg viewBox='0 0 32 32' fill='none' stroke='currentColor' stroke-width='2' aria-hidden='true'><path d='M4 5h9a4 4 0 0 1 3 2 4 4 0 0 1 3-2h9v22h-9a4 4 0 0 0-3 2 4 4 0 0 0-3-2H4z'/><path d='M16 7v22M8 11h4M8 16h4M20 11h4M20 16h4'/></svg><div><h1>${esc(C.title)}</h1><p><span class='ll2-badge'>${esc(C.mock)}</span></p></div></div><div class='bq-language' aria-label='${esc(C.language)}'><button type='button' class='bq-button bq-button--small' data-action='language' data-language='de' aria-pressed='${language==='de'}'>Deutsch</button><button type='button' class='bq-button bq-button--small' data-action='language' data-language='en' aria-pressed='${language==='en'}'>English</button></div></header><div class='ll2-path' aria-label='${esc(C.currentPath)}'><span aria-hidden='true'>›</span><span>${esc(pathLabel())}</span></div><div class='ll2-layout' data-comparing='${r.compare}'>${chooser()}<main class='bq-stack'><article class='ll2-task bq-card' id='task-${selected}' aria-labelledby='task-title'><div class='ll2-task-title'><p class='ll2-goal'>${esc(ct.goal)}</p><h2 id='task-title' tabindex='-1'>${esc(ct.title)}</h2></div><p class='ll2-prompt' id='task-prompt'>${esc(ct.prompt)}</p>${R.given(r.task)}<div class='ll2-way-tools'><div class='bq-segments' aria-label='${esc(C.chooseRoute)}'>${r.task.routes.map(route=>`<button class='bq-button' id='route-switch-${route}' type='button' data-action='route' data-route='${route}' aria-pressed='${r.route===route}'>${esc(C.routes[route])}</button>`).join('')}</div>${actionButton('compare',r.compare?C.closeCompare:C.compare,`id='compare-ways' aria-pressed='${r.compare}'`)}</div><div class='ll2-ways'>${routes.map(route=>R.route(r.task,route,r.ways[route])).join('')}</div><div class='ll2-support-actions'>${actionButton('hint',C.help,`id='show-hint' aria-expanded='${r.support.kind==='hint'}'`)}${r.support.hintUsed||Object.keys(r.checks).length?`${actionButton('parallel',C.otherExample,`id='show-parallel'`)}${actionButton('solution',C.showSolution,`id='show-solution'`)}`:''}</div>${supportView(r)}</article>${adultView(r)}</main></div><footer class='ll2-footer'><span>${esc(C.memoryBoundary)}</span><div class='bq-actions'>${actionButton('download-evidence',C.downloadEvidence)}${actionButton('download-html',C.downloadHTML)}</div></footer></div>`;
  routes.forEach(route=>updateFeedback(r,route));
  if(focusId)document.getElementById(focusId)?.focus({preventScroll:true});
 }
 function download(content,mime,name){
  const url=URL.createObjectURL(new Blob([content],{type:mime})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 function selectType(id){
  if(!DATA.types.some(t=>t.id===id))return;
  selected=id;navOpen=false;render();document.getElementById('task-title')?.scrollIntoView({block:'start'});
 }
 root.addEventListener('click',e=>{
  if(e.target.closest('#task-chooser>summary')&&window.matchMedia('(min-width:1000px)').matches){e.preventDefault();return;}
  const link=e.target.closest('[data-select-type]');if(link){e.preventDefault();selectType(link.dataset.selectType);return;}
  const b=e.target.closest('[data-action]');if(!b)return;
  const action=b.dataset.action,route=b.dataset.route,r=record();let focusId=b.id;
  if(action==='select'){selectType(b.dataset.type);return;}
  if(action==='all-types'){allOpen=!allOpen;navOpen=true;}
  else if(action==='language'){language=b.dataset.language;C=DATA.texts[language];R=makeRenderer(C);document.documentElement.lang=language;}
  else if(action==='route'){r.route=route;event(r,'route-selected',route);}
  else if(action==='compare'){r.compare=!r.compare;event(r,'comparison',r.route,{open:r.compare});}
  else if(['exchange','append','undo'].includes(action)){
   const payload=action==='exchange'?{type:'exchange',operation:b.dataset.operation,index:Number(b.dataset.index)}:{type:action};
   r.ways[route]=N.reduce(r.task,route,r.ways[route],payload);delete r.checks[route];event(r,'model-action',route,{action:payload});
   focusId=action==='append'?'jump-draft':action==='exchange'?`route-switch-${route}`:b.id;
  }else if(action==='check'){
   const result=N.evaluate(r.task,route,r.ways[route]);r.checks[route]={...result,support:{hintUsed:r.support.hintUsed,exampleShown:r.support.exampleShown,solutionShown:r.support.solutionShown}};
   event(r,'check',route,{result:r.checks[route]});focusId=`answer-${route}`;
  }else if(['hint','parallel','solution'].includes(action)){
   r.support.kind=action;r.support[action==='hint'?'hintUsed':action==='parallel'?'exampleShown':'solutionShown']=true;
   if(action==='hint')r.support.hintIndex=0;event(r,`${action}-shown`,r.route);
  }else if(action==='next-hint')r.support.hintIndex=Math.min(C.types[selected].hints.length-1,r.support.hintIndex+1);
  else if(action==='close-support'){r.support.kind=null;focusId='show-hint';}
  else if(action==='download-evidence'){download(JSON.stringify(evidenceObject(r),null,2),'application/json;charset=utf-8','lernlabor2-meine-wege.json');return;}
  else if(action==='download-html'){
   const doc=document.documentElement.cloneNode(true);doc.querySelector('#ll2-root').textContent='';
   download('<!doctype html>\n'+doc.outerHTML,'text/html;charset=utf-8','lernlabor2.html');return;
  }else return;
  render(focusId);
 });
 root.addEventListener('input',e=>{
  const el=e.target,r=record();
  if(el.id==='adult-note'){r.note=el.value;return;}
  if(!el.dataset.input)return;
  const route=el.dataset.route,action={type:el.dataset.input,value:el.value};
  if(action.type==='count')action.index=Number(el.dataset.index);
  r.ways[route]=N.reduce(r.task,route,r.ways[route],action);delete r.checks[route];event(r,'response-edited',route,{field:action.type});updateFeedback(r,route);
  const error=document.getElementById('jump-error');if(route==='jumps'&&error)error.textContent='';
 });
 root.addEventListener('change',e=>{
  if(e.target.id==='area-choice')selectType(e.target.value);
  if(e.target.id==='origin-choice'){origin=e.target.value;navOpen=true;render('origin-choice');}
  if(e.target.id==='adult-judgment')record().judgment=e.target.value;
 });
 root.addEventListener('toggle',e=>{if(!e.target.isConnected)return;if(e.target.id==='task-chooser')navOpen=e.target.open;if(e.target.id==='adult-details')record().adultOpen=e.target.open;},true);
 root.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.id==='jump-draft'){e.preventDefault();document.getElementById('add-jump').click();}
  if(e.key==='Escape'&&navOpen){navOpen=false;render();document.querySelector('#task-chooser>summary')?.focus();}
 });
 window.LERNLABOR2={snapshot:()=>JSON.parse(JSON.stringify({selected,language,records:Object.fromEntries(records)})),evidence:()=>evidenceObject(record()),version:'R1-probe',boundary:DATA.texts.de.probeScope};
 render();
}
