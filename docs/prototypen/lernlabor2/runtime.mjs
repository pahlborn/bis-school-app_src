// Shared mock shell: selection and evidence only, never the BQ product controller.
export function mountLernlabor2(DATA,registry){
 const N=registry.model,root=document.getElementById('ll2-root');
 let language='de',C=DATA.texts[language],R=registry.makeRenderer(language),selected=(DATA.types.find(t=>t.kind==='curriculum'&&registry.available(t.id))||DATA.types.find(t=>registry.available(t.id))).id;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const local=value=>typeof value==='object'&&value!==null?(value[language]??value.en??value.de??''):String(value??'');
 const records=new Map(),variants=new Map(),panelReturns=new Map();let navOpen=false,allOpen=false,subjectCardsOpen=false,areaCardsOpen=false,filtersOpen=false,origin='all',query='',status='all',sequence=0;
 const meta=()=>registry.meta(selected);
 let subject=meta().subject,area=meta().areaKey;
 const typeText=t=>registry.available(t.id)?R.text(t.id).types?.[t.id]||{}:{};
 const title=t=>local(typeText(t).title||t.title||t.learningGoal||t.id);
 const button=(action,label,attrs='',disabled=false)=>`<button type='button' class='bq-button bq-button--secondary' data-action='${action}' ${attrs} ${disabled?'disabled':''}>${esc(label)}</button>`;
 const freeze=x=>{if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.values(x).forEach(freeze);Object.freeze(x);}return x;};
 function record(){
  if(!registry.available(selected))return null;
  const v=variants.get(selected)||0,key=selected+'@'+v;
  if(!records.has(key)){
   const task=freeze(N.generate(selected,v));
   if(task.typeId!==selected||!Array.isArray(task.routes)||!task.routes.length||new Set(task.routes).size!==task.routes.length)throw new Error('Invalid task contract: '+selected);
   records.set(key,{task,route:task.defaultRoute||task.routes[0],ways:Object.fromEntries(task.routes.map(route=>[route,N.initial(task,route)])),checks:{},compare:false,support:{kind:null,hintIndex:0,hintUsed:false,exampleShown:false,solutionShown:false,discussionShown:false},events:[],note:'',judgment:'',adultOpen:false,lastUsedRoute:null,paper:{open:false,note:'',done:false}});
  }
  return records.get(key);
 }
 function event(r,kind,route,data={}){if(['model-action','response-edited','check'].includes(kind))r.lastUsedRoute=route;r.events.push({sequence:++sequence,taskId:r.task.id,routeId:route,kind,...data});}
 function filtered(ignoreArea=false){
  const search=query.toLocaleLowerCase();
  return DATA.types.filter(t=>(!subject||t.subject===subject)&&(ignoreArea||!area||t.areaKey===area)&&(origin==='all'||t.origins.includes(origin))&&(status==='all'||(status==='available')===registry.available(t.id))&&(!search||[title(t),local(t.area),local(t.learningGoal),t.id,t.syntheticSeed?.prompt?.[language]].join(' ').toLocaleLowerCase().includes(search)));
 }
 function sourceTag(t){return t.kind==='curriculum'?`${C.originSource} ${t.origins.join(' / ')}`:t.kind==='studio'?C.originStudio:`${C.originBq} · ${C.status[t.bqStatus]||t.bqStatus}`;}
 function chooser(){
  const matches=t=>(origin==='all'||t.origins.includes(origin))&&(status==='all'||(status==='available')===registry.available(t.id))&&(!query||[title(t),local(t.area),t.id,t.syntheticSeed?.prompt?.[language]].join(' ').toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  const catalogItems=DATA.types.filter(matches),items=filtered(),areaItems=filtered(true),areas=[...new Map(areaItems.map(t=>[t.areaKey,t.area])).entries()];
  const subjectInfo=DATA.subjects.find(s=>s.key===subject),subjectName=subjectInfo?.name||C.allSubjects;
  const subjectCard=(s,action,current=false)=>`<button type='button' class='bq-subject-row ll2-subject-card' data-action='${action}' data-subject='${esc(s?.key||'')}' ${current?`id='current-subject' aria-expanded='${subjectCardsOpen}' aria-controls='subject-cards'`:''}><span class='ll2-subject-symbol' aria-hidden='true'>${s?.iconHtml||DATA.selectionIcon}</span><span><strong>${esc(s?.name||C.allSubjects)}</strong>${s?.sub?`<span class='bq-muted'>${esc(s.sub)}</span>`:''}</span><span aria-hidden='true'>›</span></button>`;
  const tint=id=>({'bq:numbers':'time','bq:round':'round','bq:combos':'combination','bq:wordprob':'word','bq:detective':'data'}[id]||(/Daten|Logik/.test(id)?'data':/Muster|Geld/.test(id)?'combination':'time'));
  const areaCard=(id,label,action,current=false)=>{const ts=areaItems.filter(t=>!id||t.areaKey===id),origins=[...new Set(ts.flatMap(t=>t.origins))].join(' / ');return `<button type='button' class='bq-child-quest bq-child-quest--${tint(id)} ll2-area-card' data-action='${action}' data-area='${esc(id)}' ${current?`id='current-area' aria-expanded='${areaCardsOpen}' aria-controls='area-cards'`:''}><span class='bq-child-quest__symbol' aria-hidden='true'></span><span class='bq-child-quest__content'><strong>${esc(local(label))}</strong><span class='ll2-card-detail'>${esc(origins||C.allOrigins)}</span></span><span class='bq-child-quest__status' aria-hidden='true'>›</span></button>`;};
  const areaLabel=areas.find(([id])=>id===area)?.[1]||C.allAreas;
  return `<details class='ll2-chooser bq-card' id='task-chooser' ${navOpen||matchMedia('(min-width:1000px)').matches?'open':''}><summary>${esc(C.choose)}</summary><div class='ll2-chooser-body'>
   <section class='bq-stack ll2-choice-stage' aria-labelledby='subject-stage'><h3 class='bq-step-label' id='subject-stage'><span>1</span> ${esc(C.subject)}</h3><div class='bq-subjects ll2-current-card'>${subjectCard(subjectInfo,'subject-menu',true)}</div>${subjectCardsOpen?`<div class='bq-subjects' id='subject-cards'>${DATA.subjects.map(s=>subjectCard(s,'choose-subject')).join('')}</div>`:''}</section>
   <section class='bq-stack ll2-choice-stage' aria-labelledby='area-stage'><h3 class='bq-step-label' id='area-stage'><span>2</span> ${esc(C.area)}</h3><div class='bq-child-quest-list'>${areaCard(area,areaLabel,'area-menu',true)}</div>${areaCardsOpen?`<div class='bq-child-quest-list' id='area-cards'>${areaCard('',C.allAreas,'choose-area')}${areas.map(([id,label])=>areaCard(id,label,'choose-area')).join('')}</div>`:''}</section>
   <label class='bq-field'>${esc(C.typeChoice)}<select class='bq-select' id='type-choice' ${items.length?'':'disabled'}>${items.length?items.map(t=>`<option value='${esc(t.id)}' ${selected===t.id?'selected':''}>${esc(title(t))}${registry.available(t.id)?'':' · '+esc(C.pending)}</option>`).join(''):`<option>${esc(C.noFilteredType)}</option>`}</select></label>
   <label class='bq-field'>${esc(C.example)}<select class='bq-select' id='example-choice'>${Array.from({length:meta().exampleCount||1},(_,i)=>`<option value='${i}' ${(variants.get(selected)||0)===i?'selected':''}>${esc(C.selectedExample)} ${i+1}</option>`).join('')}</select></label><p class='ll2-source-label'>${esc(sourceTag(meta()))}</p>
   <details class='bq-plain-disclosure' id='selection-filters' ${filtersOpen?'open':''}><summary>${esc(C.moreFilters)}</summary><div class='bq-stack'><label class='bq-field'>${esc(C.search)}<input class='bq-input' type='search' id='task-search' value='${esc(query)}' placeholder='${esc(C.searchPlaceholder)}'></label>${button('all-subjects',C.allSubjects)}<label class='bq-field'>${esc(C.originFilter)}<select class='bq-select' id='origin-choice'><option value='all'>${esc(C.allOrigins)}</option>${['BQ','Oxford','Ontario'].map(s=>`<option ${origin===s?'selected':''}>${s}</option>`).join('')}</select></label>${button('all-types',C.allTypes,`aria-expanded='${allOpen}'`)}${allOpen?`<div class='ll2-all-types'><p>${esc(C.catalogBoundary)}</p><label class='bq-field'>${esc(C.statusFilter)}<select class='bq-select' id='status-choice'><option value='all'>${esc(C.allStatus)}</option><option value='available' ${status==='available'?'selected':''}>${esc(C.available)}</option><option value='pending' ${status==='pending'?'selected':''}>${esc(C.pending)}</option></select></label><p>${catalogItems.length} ${esc(C.allCatalog)}</p>${catalogItems.map(t=>`<div class='ll2-catalog-row'>${button('select',title(t),`data-type='${esc(t.id)}' aria-current='${t.id===selected}'`)}<small>${esc(DATA.subjects.find(s=>s.key===t.subject)?.name)} · ${esc(local(t.area))} · ${esc(sourceTag(t))} · ${esc(registry.available(t.id)?C.available:C.pending)}</small><small>${esc(t.sourceSummary)}</small></div>`).join('')}</div>`:''}</div></details>
  </div></details>`;
 }
 function reconcile(){const next=filtered();if(next.length&&!next.some(t=>t.id===selected))selected=next[0].id;}

 function codePredictionGate(r){const s=r.ways['code-build'];return r.task.typeId==='G3-CODE-CONCURRENT'&&s?.predictionRequired&&!s.predictionLocked;}
 function codeGateHint(r,short=false){
  if(r.ways['code-build'].stage==='change-again')return language==='de'?'Ändere zuerst eine Karte.':'Change one card first.';
  if(short)return language==='de'?'Erst Vorhersage festhalten':'Save your prediction first';
  return language==='de'?'Schreibe zuerst deine Vorhersage zur geänderten Karte auf.':'Write your prediction about the changed card first.';
 }
 function parallel(r){
  if(codePredictionGate(r))return null;
  const other=N.parallel(r.task,r.route,r.ways[r.route]);
  return other&&JSON.stringify([other.seed,other.prompt,other.promptHtml])!==JSON.stringify([r.task.seed,r.task.prompt,r.task.promptHtml])?other:null;
 }
 function workedAllowed(r){if(codePredictionGate(r))return false;if(r.task.typeId==='G3-GEO-NET'&&(!r.checks.net||r.ways.net.choice===null))return false;if(r.task.typeId==='G3-CODE-CONCURRENT'){const s=r.ways['code-build'];if(s?.predictionRequired&&!s.revisionRun?.done)return false;if(r.route==='code-build'&&(!s.completed.together||!s.completed.serial))return false;}const required=registry.meta(r.task.typeId).syntheticSeed?.checkFixture?.releaseAfter?.allOf||[];return !required.length||Object.values(r.ways).some(state=>required.every(key=>state[key]===true));}
 function prompt(task,route){return task.promptHtml?task.promptHtml:esc(local(R.prompt(task,route)));}
 function supportView(r){
  const s=r.support;if(!s.kind)return '';if(codePredictionGate(r)&&s.kind!=='hint')return `<aside class='ll2-support' id='support-panel'><p>${esc(codeGateHint(r))}</p>${button('close-support',C.returnToOwn)}</aside>`;
  const tc=typeText(meta());let heading=s.kind==='hint'?C.hintTitle:s.kind==='parallel'?C.parallelTitle:local(tc.solutionTitle||meta().solutionTitle)||(s.kind==='discussion'?C.discussionTitle:C.solutionTitle),content='';
  if(s.kind==='hint')content=R.hint(r.task,s.hintIndex,r.route,r.ways[r.route])+(s.hintIndex+1<R.hintCount(r.task)?button('next-hint',C.nextHint,"id='next-hint'"):'');
  if(s.kind==='parallel'){const other=parallel(r);if(other?.typeId==='G3-GEO-NET')heading=language==='de'?'Gelöstes Beispiel':'Worked example';content=other?`<p class='bq-muted'>${esc(C.parallelBoundary)}</p><p>${prompt(other,r.route)}</p>${R.given(other,r.route)}${R.worked(other,r.route)}`:`<p>${esc(C.parallelMissing)}</p>`;}
  if(s.kind==='solution')content=(workedAllowed(r)?R.worked(r.task,r.route,r.ways[r.route]):esc(C.workedGate))+`<p class='bq-muted'>${esc(C.solutionBoundary)}</p>`;
  if(s.kind==='discussion')content=R.worked(r.task,r.route,r.ways[r.route])+`<p class='bq-muted'>${esc(C.discussionBoundary)}</p>`;
  return `<aside class='ll2-support' id='support-panel' aria-labelledby='support-title'><h3 id='support-title' tabindex='-1'>${esc(heading)}</h3>${content}${button('close-support',C.returnToOwn)}</aside>`;
 }
 function paperText(r){return local(R.paper(r.task)||r.task.paper||meta().paper)||local(meta().analogRoute?.reason)||C.paperBoundary;}
 function paperView(r){return !r.paper.open?'':`<section class='ll2-support ll2-paper' id='paper-panel' aria-labelledby='paper-title'><h3 id='paper-title' tabindex='-1'>${esc(C.paperTitle)}</h3><p>${prompt(r.task)}</p>${R.given(r.task)}<h3>${esc(C.paperMaterials)}</h3><p>${esc(paperText(r))}</p><label class='bq-field'>${esc(C.paperNote)}<textarea class='bq-input' id='paper-note' rows='3'>${esc(r.paper.note)}</textarea></label><label class='ll2-check-label'><input type='checkbox' id='paper-done' ${r.paper.done?'checked':''}>${esc(C.paperDone)}</label><p class='bq-muted'>${esc(C.paperBoundary)}</p><div class='bq-actions'>${button('download-paper',C.paperDownload)}${button('close-paper',C.paperReturn)}</div></section>`;}
 function sourceDetails(t){
  if(t.kind!=='curriculum')return `<ul>${t.sourceRefs.map(ref=>`<li><a href='https://github.com/pahlborn/bis-school-app_src/blob/${DATA.inventory.source}/${ref.path}#L${ref.line}' target='_blank' rel='noreferrer'>${esc(ref.path)}:${ref.line}</a></li>`).join('')}</ul><p>${esc(C.originalLanguage)}</p>`;
  return `<ul>${t.sourceRefs.map(ref=>{const src=DATA.matrix.sources.find(s=>s.id===ref.sourceId);return `<li><a href='${esc(src.url)}#page=${ref.pdfPages[0]}' target='_blank' rel='noreferrer'>${esc(src.title)}</a> · ${esc(ref.sourceUnitId||ref.code||ref.expectationId)} · PDF ${ref.pdfPages.join(', ')}${ref.printedPages?' · '+esc(language==='de'?'Druck':'printed')+' '+ref.printedPages.join(', '):''}</li>`}).join('')}</ul><p>${esc(C.sourceBoundary)}</p><details><summary>${esc(C.constraintsTitle)}</summary><ul>${(t.domainParameters?.constraintRefs||[]).map(id=>{const constraint=DATA.matrix.sourceConstraints.find(c=>c.id===id);return `<li>${esc(id)}: ${esc(constraint?JSON.stringify(constraint):id)}</li>`}).join('')}</ul><p>${esc(local(t.domainParameters?.seedBoundary))}</p></details>`;
 }
 function boundary(t){const b=t.assessmentBoundary;if(typeof b==='string')return b;if(b?.[language])return b[language];return [b?.closedEvidence,b?.openEvidence].filter(Boolean).join(' ');}
 function adultView(r){
  const t=meta(),available=registry.available(t.id),neighbors=(t.bqFamilyRefs||[]).map(id=>DATA.matrix.bqFamilyReferences.find(f=>f.id===id)).filter(Boolean);
  return `<details class='ll2-adults bq-card' id='adult-details' ${r?.adultOpen?'open':''}><summary>${esc(C.adults)}</summary><div class='ll2-adult-body'><p>${esc(C.adultScope)}</p><section class='bq-stack'><h3>${esc(C.typeSourceTitle)}</h3><p>${esc(t.id)} · ${esc(sourceTag(t))}</p>${sourceDetails(t)}</section><section class='bq-stack'><h3>${esc(C.assessmentTitle)}</h3><p>${esc(boundary(t))}</p><p>${esc(C.supportBoundary)}</p>${r?`<label class='bq-field'>${esc(C.noteLabel)}<textarea class='bq-input' id='adult-note' rows='3'>${esc(r.note)}</textarea></label>`:''}</section>${neighbors.length?`<details><summary>${esc(C.bqNeighborTitle)}</summary><p>${esc(C.bqNeighborBoundary)}</p><ul>${neighbors.map(n=>`<li>${esc(JSON.stringify(n))}</li>`).join('')}</ul></details>`:''}<section class='bq-stack'><h3>${esc(C.coverageTitle)}</h3><p>129 ${esc(C.sourceKinds)} · ${DATA.inventory.census.technicalGroups} ${esc(C.bqGroups)} · ${DATA.inventory.census.samples} ${esc(C.sourceExamples)} · 3 ${esc(C.studios)}</p><p>${esc(available?C.available:C.pending)} · ${esc(t.family||'—')}</p><p>${esc(C.coverageBoundary)}</p></section>${r?`<section class='bq-stack'><h3>${esc(C.evidenceTitle)}</h3><p>${esc(C.exportBoundary)}</p><pre>${esc(JSON.stringify({taskId:r.task.id,selectedRoute:r.route,lastUsedRoute:r.lastUsedRoute,checks:r.checks,support:r.support,actions:r.events.length,paperDone:r.paper.done},null,2))}</pre>${button('download-evidence',C.downloadEvidence)}</section>`:''}<section class='bq-stack'><h3>${esc(C.environmentTitle)}</h3><p>${esc(C.environmentBoundary)}</p><p>${esc(C.researchBoundary)}</p><a href='${esc(DATA.oldLabUrl)}' target='_blank' rel='noreferrer'>${esc(C.oldLab)}</a></section><details><summary>${esc(C.licenseTitle)}</summary><pre>${esc(DATA.fontLicense)}</pre></details></div></details>`;
 }
 function updateFeedback(r,route){
  const el=document.getElementById('feedback-'+route),result=r.checks[route];if(!el)return;
  if(!result){el.textContent='';el.removeAttribute('data-status');return;}
  const tc=R.text(r.task.typeId),message=local(result.message)||tc.feedback?.[result.code]||C.feedback?.[result.code]||C.unknownFeedback;
  el.dataset.status=result.status;el.innerHTML=esc(message)+(result.support?.solutionShown?`<small>${esc(C.withSolution)}</small>`:result.support?.hintUsed||result.support?.exampleShown||result.support?.discussionShown?`<small>${esc(C.withSupport)}</small>`:'');
 }
 function wayControls(r){
  const many=r.task.routes.length>1,showPaper=!r.task.routes.includes('paper')||r.compare||r.route==='paper';
  return `<div class='ll2-way-tools'>${many?`<div class='bq-segments' aria-label='${esc(C.chooseRoute)}'>${r.task.routes.map(route=>`<button class='bq-button' type='button' id='route-switch-${route}' data-action='route' data-route='${route}' aria-pressed='${r.route===route}'>${esc(R.routeLabel(r.task,route))}</button>`).join('')}</div>${button('compare',r.compare?C.closeCompare:C.compare,`id='compare-ways' aria-pressed='${r.compare}'`)}`:''}${showPaper?button('paper',C.paper,`id='open-paper' aria-expanded='${r.paper.open}'`):''}</div>`;
 }
 function render(focus){
  const t=meta(),r=record(),tc=typeText(t),routes=r?(r.compare?r.task.routes:[r.route]):[],path=[DATA.subjects.find(s=>s.key===t.subject)?.name,local(t.area),title(t)].join(' › ');
  const taskBody=r?`<article class='ll2-task bq-card' id='task-card' data-panel-open='${!!(r.paper.open||r.support.kind)}'><div class='ll2-task-title'><p class='ll2-goal'>${esc(local(t.learningGoal)||'')}</p><h2 id='task-title' tabindex='-1'>${esc(title(t))}</h2></div><div class='ll2-prompt ${t.kind==='curriculum'&&String(R.prompt(r.task)).length<180?'ll2-prompt--compact':''}' id='task-prompt'>${prompt(r.task,r.route)}</div>${R.given(r.task,r.route)}${wayControls(r)}<div class='ll2-ways'>${routes.map(route=>R.route(r.task,route,r.ways[route],r.checks[route])).join('')}</div><div class='ll2-support-actions'>${button('hint',R.hintCount(r.task)?C.help:C.noHint,`id='show-hint'`,!R.hintCount(r.task))}${r.support.hintUsed||Object.keys(r.checks).length?`${button('parallel',codePredictionGate(r)?codeGateHint(r,true):parallel(r)?C.otherExample:C.noParallel,`id='show-parallel'`,!parallel(r))}${button(N.isDiscussion(r.task)?'discussion':'solution',local(tc.solutionLabel||t.solutionLabel)||C.showSolution,`id='show-solution' title='${esc(workedAllowed(r)?'':C.workedGate)}'`,!workedAllowed(r))}`:''}</div>${supportView(r)}${paperView(r)}</article>`:`<article class='ll2-task bq-card'><h2 id='task-title'>${esc(title(t))}</h2><p>${esc(C.unavailable)}</p><p>${esc(t.syntheticSeed?.prompt?.[language]||'')}</p></article>`;
  root.innerHTML=`<div class='ll2-frame'><header class='ll2-header'><div class='ll2-brand'><svg viewBox='0 0 32 32' fill='none' stroke='currentColor' stroke-width='2' aria-hidden='true'><path d='M4 5h9a4 4 0 0 1 3 2 4 4 0 0 1 3-2h9v22h-9a4 4 0 0 0-3 2 4 4 0 0 0-3-2H4z'/><path d='M16 7v22M8 11h4M8 16h4M20 11h4M20 16h4'/></svg><div><h1>${esc(C.title)}</h1><p><span class='ll2-badge'>${esc(C.mock)}</span></p></div></div><div class='bq-language' aria-label='${esc(C.language)}'>${['de','en'].map(l=>`<button type='button' class='bq-button bq-button--small' data-action='language' data-language='${l}' aria-pressed='${language===l}'>${l==='de'?'Deutsch':'English'}</button>`).join('')}</div></header><div class='ll2-path' aria-label='${esc(C.currentPath)}'><span>› ${esc(path)}</span></div><div class='ll2-layout' data-comparing='${!!r?.compare}'>${chooser()}<main class='bq-stack'>${taskBody}${adultView(r)}</main></div><footer class='ll2-footer'><span>${esc(C.memoryBoundary)}</span><div class='bq-actions'>${button('download-evidence',C.downloadEvidence)}${button('download-html',C.downloadHTML)}</div><small class='ll2-download-note'>${esc(C.htmlDownloadBoundary)}</small></footer></div>`;
  if(r)routes.forEach(route=>updateFeedback(r,route));
  if(focus?.id){let el=document.getElementById(focus.id);if(!el){el=document.getElementById('task-title');focus={...focus,scroll:null,reveal:true};}el?.focus({preventScroll:true});if(focus.selection)try{el.setSelectionRange(...focus.selection);}catch(_){}if(focus.reveal){const context=document.getElementById('task-prompt'),offset=context&&getComputedStyle(context).position==='sticky'?context.getBoundingClientRect().height+24:16;if(el)el.style.scrollMarginBlockStart=offset+'px';el?.scrollIntoView({block:'start'});}if(focus.scroll)window.scrollTo(focus.scroll.x,focus.scroll.y);}
  else if(focus?.model){const b=[...root.querySelectorAll('[data-model]')].find(el=>el.dataset.route===focus.route&&el.dataset.model===focus.model&&!el.disabled);b?.focus({preventScroll:true});}
 }
 function download(content,mime,name){const url=URL.createObjectURL(new Blob([content],{type:mime})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 function evidence(){return {format:'lernlabor2-way-evidence-r3',context:'Authorized synthetic mock; no BQ account or learning assessment',selected,language,records:Object.fromEntries([...records].map(([id,r])=>[id,{task:{id:r.task.id,typeId:r.task.typeId,variant:r.task.variant,goalId:r.task.goalId,prompt:local(R.prompt(r.task,r.route)),givenHtml:R.given(r.task,r.route)},selectedRoute:r.route,lastUsedRoute:r.lastUsedRoute,ways:r.ways,checks:r.checks,support:r.support,events:r.events,paper:{...r.paper,instruction:paperText(r)},adultNote:r.note}]))};}
 function panelEntry(r,kind,el){panelReturns.set(r.task.id+':'+kind,{id:el.id,scroll:{x:window.scrollX,y:window.scrollY}});}
 function panelReturn(r,kind){const entry=panelReturns.get(r.task.id+':'+kind)||{id:'task-title'};return {...entry};}
 function selectType(id){if(!registry.meta(id))return;selected=id;subject=meta().subject;area=meta().areaKey;navOpen=false;subjectCardsOpen=false;areaCardsOpen=false;render({id:'task-title',reveal:true});}
 function applyModel(r,route,action){
  if(!r.task.routes.includes(route)||!action||typeof action.type!=='string')return;
  if(['timer-start','timer-stop'].includes(action.type))action={...action,at:performance.now()};
  r.ways[route]=N.reduce(r.task,route,r.ways[route],action);delete r.checks[route];event(r,'model-action',route,{action});
 }
 // The selected TIME-SET route uses Pointer Events for both mouse and touch.
 // Capture stays on the persistent root while the clock is redrawn during a drag.
 let clockDrag=null;
 const clockAngle=(e,rect)=>{const x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;return ((Math.atan2(x,-y)/(2*Math.PI)*60)%60+60)%60;};
 root.addEventListener('pointerdown',e=>{
  const handle=e.target.closest('[data-clock-handle]'),svg=handle?.closest('[data-clock-drag]'),r=record();
  if(!svg||!r||r.task.typeId!=='G3-TIME-SET'||svg.dataset.route!=='clock-drag'||e.button!==0)return;
  e.preventDefault();const rect=svg.getBoundingClientRect();clockDrag={id:e.pointerId,record:r,rect,last:clockAngle(e,rect),total:r.ways['clock-drag'].model.minutes};root.setPointerCapture(e.pointerId);
 });
 root.addEventListener('pointermove',e=>{
  if(!clockDrag||clockDrag.id!==e.pointerId)return;
  e.preventDefault();const d=clockDrag,angle=clockAngle(e,d.rect);let delta=angle-d.last;
  if(delta>30)delta-=60;if(delta< -30)delta+=60;d.last=angle;d.total+=delta;
  const minutes=((Math.round(d.total)%720)+720)%720;applyModel(d.record,'clock-drag',{type:'clock-drag',minutes});render();
 });
 const endClockDrag=e=>{if(!clockDrag||clockDrag.id!==e.pointerId)return;clockDrag=null;if(root.hasPointerCapture(e.pointerId))root.releasePointerCapture(e.pointerId);};
 root.addEventListener('pointerup',endClockDrag);root.addEventListener('pointercancel',endClockDrag);
 root.addEventListener('click',e=>{
  if(e.target.closest('#task-chooser>summary')&&matchMedia('(min-width:1000px)').matches){e.preventDefault();return;}
  const el=e.target.closest('[data-action]');if(!el)return;
  const a=el.dataset.action,route=el.dataset.route,r=record(),focus={id:el.id,route,model:el.dataset.model};
  if(a==='select'){selectType(el.dataset.type);return;}
  if(a==='subject-menu'){subjectCardsOpen=!subjectCardsOpen;areaCardsOpen=false;navOpen=true;}
  else if(a==='area-menu'){areaCardsOpen=!areaCardsOpen;subjectCardsOpen=false;navOpen=true;}
  else if(a==='choose-subject'){subject=el.dataset.subject;area='';reconcile();subjectCardsOpen=false;areaCardsOpen=true;navOpen=true;focus.id='current-area';focus.reveal=true;}
  else if(a==='choose-area'){area=el.dataset.area;reconcile();areaCardsOpen=false;navOpen=true;focus.id='type-choice';focus.reveal=true;}
  else if(a==='all-subjects'){subject='';area='';reconcile();navOpen=true;}
  else if(a==='all-types'){allOpen=!allOpen;navOpen=true;filtersOpen=true;}
  else if(a==='language'){language=el.dataset.language;C=DATA.texts[language];R=registry.makeRenderer(language);document.documentElement.lang=language;}
  else if(a==='download-html'){const doc=document.documentElement.cloneNode(true);doc.querySelector('#ll2-root').textContent='';download('<!doctype html>\n'+doc.outerHTML,'text/html;charset=utf-8','lernlabor2.html');return;}
  else if(a==='download-evidence'){download(JSON.stringify(evidence(),null,2),'application/json;charset=utf-8','lernlabor2-meine-wege.json');return;}
  else if(!r)return;
  else if(a==='model')applyModel(r,route,JSON.parse(el.dataset.model));
  else if(a==='route'){if(!r.task.routes.includes(route))return;r.route=route;event(r,'route-selected',route);}
  else if(a==='compare'){r.compare=!r.compare;event(r,'comparison',r.route,{open:r.compare});}
  else if(a==='check'){const result=N.evaluate(r.task,route,r.ways[route]);r.checks[route]={...result,support:{hintUsed:r.support.hintUsed,exampleShown:r.support.exampleShown,solutionShown:r.support.solutionShown,discussionShown:r.support.discussionShown}};event(r,'check',route,{result:r.checks[route]});}
  else if(['hint','parallel','solution','discussion'].includes(a)){if(a==='hint'&&!R.hintCount(r.task)||a==='parallel'&&!parallel(r)||(a==='solution'||a==='discussion')&&!workedAllowed(r))return;panelEntry(r,'support',el);r.support.kind=a;r.support[a==='hint'?'hintUsed':a==='parallel'?'exampleShown':a==='discussion'?'discussionShown':'solutionShown']=true;if(a==='hint')r.support.hintIndex=0;event(r,a+'-shown',r.route);focus.id='support-title';focus.reveal=true;}
  else if(a==='next-hint'){r.support.hintIndex=Math.min(R.hintCount(r.task)-1,r.support.hintIndex+1);event(r,'hint-step',r.route,{step:r.support.hintIndex});focus.id='support-title';focus.reveal=true;}
  else if(a==='close-support'){r.support.kind=null;Object.assign(focus,panelReturn(r,'support'));}
  else if(a==='paper'){if(!r.paper.open)panelEntry(r,'paper',el);r.paper.open=!r.paper.open;event(r,'paper-view',r.route,{open:r.paper.open});Object.assign(focus,r.paper.open?{id:'paper-title',reveal:true}:panelReturn(r,'paper'));}
  else if(a==='close-paper'){r.paper.open=false;Object.assign(focus,panelReturn(r,'paper'));}
  else if(a==='download-paper'){
   const css=document.querySelector('style').textContent;
   download(`<!doctype html><html lang='${language}'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>${esc(title(meta()))}</title><style>${css}</style></head><body class='bq'><main class='bq-card'><h1>Lernlabor 2 · ${esc(C.paperTitle)}</h1><h2>${esc(title(meta()))}</h2><p>${prompt(r.task)}</p>${R.given(r.task)}<p>${esc(paperText(r))}</p><p>${esc(C.paperBoundary)}</p><div style='height:200px;border-bottom:1px solid'>${esc(C.methodLabel)}</div></main></body></html>`,'text/html;charset=utf-8','lernlabor2-papierauftrag.html');return;
  }else return;
  render(focus);
 });
 function edit(e){
  const el=e.target,r=record();if(!r)return;
  if(el.id==='adult-note'){r.note=el.value;return;}
  if(el.id==='paper-note'){r.paper.note=el.value;return;}
  if(el.id==='paper-done'){if(e.type==='change'){r.paper.done=el.checked;event(r,'paper-self-report',r.route,{done:r.paper.done});}return;}
  if(!el.dataset.input)return;
  const changeOnly=el.tagName==='SELECT'||el.type==='checkbox'||el.type==='radio';if((e.type==='change')!==changeOnly)return;
  const action={...(el.dataset.extra?JSON.parse(el.dataset.extra):{}),type:el.dataset.input,value:el.type==='checkbox'?el.checked:el.value};if(el.dataset.index!==undefined)action.index=Number(el.dataset.index);
  applyModel(r,el.dataset.route,action);
  if(el.dataset.render==='true'){const start=el.selectionStart,end=el.selectionEnd;render({id:el.id});try{document.getElementById(el.id).setSelectionRange(start,end);}catch(_){}}
  else updateFeedback(r,el.dataset.route);
 }
 root.addEventListener('input',e=>{if(e.target.id==='task-search'){const selection=[e.target.selectionStart,e.target.selectionEnd,e.target.selectionDirection];query=e.target.value;area='';navOpen=true;render({id:'task-search',selection});return;}edit(e);});
 root.addEventListener('change',e=>{
  const id=e.target.id,value=e.target.value;
  if(['subject-choice','area-choice','origin-choice','status-choice'].includes(id)){
   if(id==='subject-choice'){subject=value;area='';}if(id==='area-choice')area=value;if(id==='origin-choice'){origin=value;area='';}if(id==='status-choice')status=value;
   reconcile();navOpen=true;render({id});return;
  }
  if(id==='type-choice'){selectType(value);return;}
  if(id==='example-choice'){variants.set(selected,Number(value));navOpen=false;render({id:'task-title',reveal:true});return;}
  edit(e);
 });
 root.addEventListener('toggle',e=>{if(!e.target.isConnected)return;if(e.target.id==='task-chooser')navOpen=e.target.open;if(e.target.id==='selection-filters')filtersOpen=e.target.open;if(e.target.id==='adult-details'&&record())record().adultOpen=e.target.open;},true);
 root.addEventListener('keydown',e=>{if(e.key==='Escape'&&navOpen){navOpen=false;render();document.querySelector('#task-chooser>summary')?.focus();}});
 window.LERNLABOR2={version:DATA.integration.version,current:()=>JSON.parse(JSON.stringify(record())),snapshot:()=>JSON.parse(JSON.stringify({selected,language,variant:variants.get(selected)||0,filters:{subject,area,origin,query,status},records:Object.fromEntries(records)})),evidence,catalog:DATA.types.map(t=>({id:t.id,kind:t.kind,subject:t.subject,area:t.area,origins:t.origins,available:registry.available(t.id),examples:t.exampleCount,sourceRefs:t.sourceRefs})),select:selectType,model:N,metadata:DATA.integration};
 render();
}
