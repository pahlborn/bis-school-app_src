// Shared mock shell: selection and evidence only, never the BQ product controller.
export function mountLernlabor2(DATA,registry){
 const N=registry.model,root=document.getElementById('ll2-root');
 let language='de',C=DATA.texts[language],R=registry.makeRenderer(language),selected=(DATA.types.find(t=>t.kind==='curriculum'&&registry.available(t.id))||DATA.types.find(t=>registry.available(t.id))).id;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const local=value=>typeof value==='object'&&value!==null?(value[language]??value.en??value.de??''):String(value??'');
 const records=new Map(),variants=new Map(),panelReturns=new Map();let navOpen=false,allOpen=false,subjectCardsOpen=false,areaCardsOpen=false,filtersOpen=false,origin='all',query='',status='all',sequence=0;
 const meta=()=>registry.meta(selected);
 const choices=createBq20Auswahl(DATA.types.filter(t=>t.kind==='curriculum').map(t=>t.id)),map=createZuordnung({DATA,registry,select:id=>selectType(id),store:choices});
 let subject=meta().subject,area=meta().areaKey;
 const typeText=t=>registry.available(t.id)?R.text(t.id).types?.[t.id]||{}:{};
 const title=t=>local(typeText(t).title||t.title||t.learningGoal||t.id);
 const button=(action,label,attrs='',disabled=false)=>`<button type='button' class='bq-button bq-button--secondary' data-action='${action}' ${attrs} ${disabled?'disabled':''}>${esc(label)}</button>`;
 const textButton=(action,label,attrs='')=>`<button type='button' class='bq-button bq-button--text ll2-text-button' data-action='${action}' ${attrs}>${esc(label)}</button>`;
 const freeze=x=>{if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.values(x).forEach(freeze);Object.freeze(x);}return x;};
 function record(){
  if(!registry.available(selected))return null;
  const v=variants.get(selected)||0,key=selected+'@'+v;
  if(!records.has(key)){
   const task=freeze(N.generate(selected,v));
   if(task.typeId!==selected||!Array.isArray(task.routes)||!task.routes.length||new Set(task.routes).size!==task.routes.length)throw new Error('Invalid task contract: '+selected);
   records.set(key,{task,route:task.chooseRoute?null:(task.defaultRoute||task.routes[0]),ways:Object.fromEntries(task.routes.map(route=>[route,N.initial(task,route)])),checks:{},compare:false,support:{kind:null,hintIndex:0,hintUsed:false,exampleShown:false,solutionShown:false,discussionShown:false},events:[],note:'',judgment:'',adultOpen:false,lastUsedRoute:null,paper:{open:false,note:'',done:false}});
  }
  return records.get(key);
 }
 function event(r,kind,route,data={}){if(['model-action','response-edited','check'].includes(kind))r.lastUsedRoute=route;r.events.push({sequence:++sequence,taskId:r.task.id,routeId:route,kind,...data});}
 function filtered(ignoreArea=false){
  const search=query.toLocaleLowerCase();
  return DATA.types.filter(t=>(!subject||t.subject===subject)&&(ignoreArea||!area||t.areaKey===area)&&(origin==='all'||t.origins.includes(origin))&&(status==='all'||(status==='available')===registry.available(t.id))&&(!search||[title(t),local(t.area),local(t.learningGoal),t.id,t.syntheticSeed?.prompt?.[language]].join(' ').toLocaleLowerCase().includes(search)));
 }
 function sourceTag(t){return t.kind==='curriculum'?`${C.originSource} ${t.origins.join(' / ')}`:t.kind==='studio'?C.originStudio:`${C.originBq} · ${C.status[t.bqStatus]||t.bqStatus}`;}
 let teacherOpen=false;
 function teacherView(r){
  const n=(DATA.teacherNotes||{})[r.task.typeId];if(!n)return '';
  const x=n[language]||n.de,seed=r.task.seed||{},all=Number.isInteger(seed.number)?String(seed.number).padStart(3,'0').split(''):[],d=all.slice(-3),m4=all.length===4?all[0]:'',fill=v=>String(v).replace(/\[\[(.*?)\]\]/g,(_,x)=>m4?x:'').replace(/\{(\w+)\}/g,(m,k)=>k==='m'?m4:k==='mv'?m4+'000':k==='h'?d[0]??m:k==='z'?d[1]??m:k==='e'?d[2]??m:k==='hv'?(d.length?String(d[0]*100):m):k==='zv'?(d.length?String(d[1]*10):m):seed[k]??m);
  return `<details class='ll2-teacher' id='teacher-notes' ${teacherOpen?'open':''}><summary>${esc(x.title)}</summary><div class='ll2-teacher-body'><p><strong>${esc(x.aboutLabel)}</strong> ${esc(fill(x.about))}</p>${x.ways?`<p><strong>${esc(x.waysLabel)}</strong> ${esc(fill(x.ways))}</p>`:''}<div><strong>${esc(x.childLabel)}</strong><ul>${r.task.routes.filter(route=>x.child?.[route]).map(route=>`<li ${route===r.route?"class='ll2-current'":''}>${esc(fill(x.child[route]))}</li>`).join('')}${x.child?.paperAll?`<li>${esc(fill(x.child.paperAll))}</li>`:''}</ul></div><p><strong>${esc(x.solutionLabel)}</strong> ${esc(fill(x.solution))}</p><p><strong>${esc(x.watchLabel)}</strong> ${esc(fill(x.watch))} <em>${esc(x.watchNote||'')}</em></p><div><strong>${esc(x.sourcesLabel)}</strong><ul>${(x.sources||[]).map(v=>`<li>${esc(fill(v))}</li>`).join('')}</ul></div></div></details>`;
 }
 function shortSource(t){return t.kind==='curriculum'?t.origins.join(' / '):t.kind==='studio'?C.originStudio:`Big Quest · ${C.status[t.bqStatus]||t.bqStatus}`;}
 function areaParts(t){const label=local(t.area),split=t.kind==='curriculum'&&label.includes('/');return {group:split?label.split('/')[0]:t.kind==='studio'?C.groupStudio:C.groupBq,label:split?label.split('/').slice(1).join('/'):label};}
 function subjectSub(s){return (C.subjectSubs||{})[s.key]||s.sub||'';}
 function navBar(){
  const list=filtered(),i=list.findIndex(t=>t.id===selected),prev=i>0?list[i-1]:null,next=i>=0&&i<list.length-1?list[i+1]:null,t=meta(),parts=areaParts(t);
  const where=[DATA.subjects.find(s=>s.key===t.subject)?.name,parts.group,parts.label].filter((v,k,a)=>v&&a.indexOf(v)===k).join(' › ');
  const step=(id,target,label,sign)=>`<button type='button' class='bq-button bq-button--secondary ll2-step' id='${id}' data-action='select' data-type='${esc(target?.id||'')}' aria-label='${esc(label)}' ${target?`title='${esc(title(target))}'`:'disabled'}>${sign}</button>`;
  return `<nav class='ll2-nav' aria-label='${esc(C.currentPath)}'>${step('prev-task',prev,C.prevTask,'‹')}<div class='ll2-where'><span>${esc(query?C.searchActive.replace('{q}',query):where)}</span><strong>${i>=0?esc(C.taskPosition.replace('{n}',i+1).replace('{total}',list.length)):''}</strong></div>${step('next-task',next,C.nextTask,'›')}</nav>`;
 }
 function chooser(){
  const matches=t=>(origin==='all'||t.origins.includes(origin))&&(status==='all'||(status==='available')===registry.available(t.id))&&(!query||[title(t),local(t.area),t.id,t.syntheticSeed?.prompt?.[language]].join(' ').toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  const catalogItems=DATA.types.filter(matches),items=filtered(),areaItems=filtered(true),groups=new Map();
  areaItems.forEach(t=>{const p=areaParts(t);if(!groups.has(p.group))groups.set(p.group,new Map());const g=groups.get(p.group),e=g.get(t.areaKey)||{label:p.label,count:0};e.count++;g.set(t.areaKey,e);});
  const areaIds=[...new Set(areaItems.map(t=>t.areaKey))];
  const pill=(id,action,attr,label,pressed,count)=>`<button type='button' class='ll2-pill' id='${id}' data-action='${action}' ${attr} aria-pressed='${pressed}'>${esc(label)}${count===undefined?'':`<span class='ll2-pill-count'>${count}</span>`}</button>`;
  return `<details class='ll2-chooser' id='task-chooser' ${navOpen?'open':''}><summary><span>${esc(C.changeTask)}</span></summary><div class='ll2-chooser-body'>
   <label class='bq-field ll2-search'>${esc(C.search)}<input class='bq-input' type='search' id='task-search' value='${esc(query)}' placeholder='${esc(C.searchPlaceholder)}'></label>
   <section class='ll2-choice-stage' aria-labelledby='subject-stage'><h3 class='ll2-stage-title' id='subject-stage'><span>1</span> ${esc(C.subject)}</h3><div class='ll2-pills'>${DATA.subjects.map(s=>pill('pick-subject-'+s.key,'choose-subject',`data-subject='${esc(s.key)}' title='${esc(subjectSub(s))}'`,s.name,subject===s.key)).join('')}${pill('pick-subject-all','all-subjects','',C.allSubjects,!subject)}</div></section>
   <section class='ll2-choice-stage' aria-labelledby='area-stage'><h3 class='ll2-stage-title' id='area-stage'><span>2</span> ${esc(C.area)}</h3><div class='ll2-pills'>${pill('pick-area-all','choose-area',"data-area=''",C.allAreas,!area,areaItems.length)}</div>${[...groups].map(([g,m])=>`<div class='ll2-area-group'><h4>${esc(g)}</h4><div class='ll2-pills'>${[...m].map(([id,e])=>pill('pick-area-'+areaIds.indexOf(id),'choose-area',`data-area='${esc(id)}'`,e.label,area===id,e.count)).join('')}</div></div>`).join('')}</section>
   <section class='ll2-choice-stage' aria-labelledby='type-stage'><h3 class='ll2-stage-title' id='type-stage' tabindex='-1'><span>3</span> ${esc(C.taskStage)} <small>${items.length}</small></h3>${items.length?`<ul class='ll2-task-list'>${items.map(t=>`<li><button type='button' class='ll2-task-item' data-action='select' data-type='${esc(t.id)}' aria-current='${t.id===selected}'><strong>${esc(title(t))}</strong><small>${esc(areaParts(t).label)} · ${esc(shortSource(t))}${registry.available(t.id)?'':' · '+esc(C.pending)}</small></button></li>`).join('')}</ul>`:`<p>${esc(C.noFilteredType)}</p>`}</section>
   <details class='bq-plain-disclosure' id='selection-filters' ${filtersOpen?'open':''}><summary>${esc(C.moreFilters)}</summary><div class='bq-stack'><label class='bq-field'>${esc(C.originFilter)}<select class='bq-select' id='origin-choice'><option value='all'>${esc(C.allOrigins)}</option>${['BQ','Oxford','Ontario'].map(s=>`<option ${origin===s?'selected':''}>${s}</option>`).join('')}</select></label>${button('all-types',C.allTypes,`aria-expanded='${allOpen}'`)}${allOpen?`<div class='ll2-all-types'><p>${esc(C.catalogBoundary)}</p><label class='bq-field'>${esc(C.statusFilter)}<select class='bq-select' id='status-choice'><option value='all'>${esc(C.allStatus)}</option><option value='available' ${status==='available'?'selected':''}>${esc(C.available)}</option><option value='pending' ${status==='pending'?'selected':''}>${esc(C.pending)}</option></select></label><p>${catalogItems.length} ${esc(C.allCatalog)}</p>${catalogItems.map(t=>`<div class='ll2-catalog-row'>${button('select',title(t),`data-type='${esc(t.id)}' aria-current='${t.id===selected}'`)}<small>${esc(DATA.subjects.find(s=>s.key===t.subject)?.name)} · ${esc(local(t.area))} · ${esc(sourceTag(t))} · ${esc(registry.available(t.id)?C.available:C.pending)}</small><small>${esc(t.sourceSummary)}</small></div>`).join('')}</div>`:''}</div></details>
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
 function paperText(r){return local(R.paper(r.task,r.route)||r.task.paper||meta().paper)||local(meta().analogRoute?.reason)||C.paperBoundary;}
 function paperView(r){return !r.paper.open?'':`<section class='ll2-support ll2-paper' id='paper-panel' aria-labelledby='paper-title'><h3 id='paper-title' tabindex='-1'>${esc(C.paperTitle)}</h3><p>${prompt(r.task)}</p>${R.given(r.task)}<h3>${esc(C.paperMaterials)}</h3><p>${esc(paperText(r))}</p><label class='bq-field'>${esc(C.paperNote)}<textarea class='bq-input' id='paper-note' rows='3'>${esc(r.paper.note)}</textarea></label><label class='ll2-check-label'><input type='checkbox' id='paper-done' ${r.paper.done?'checked':''}>${esc(C.paperDone)}</label><p class='bq-muted'>${esc(C.paperBoundary)}</p><div class='bq-actions'>${button('download-paper',C.paperDownload)}${button('close-paper',C.paperReturn)}</div></section>`;}
 function sourceDetails(t){
  if(t.kind!=='curriculum')return `<ul>${t.sourceRefs.map(ref=>`<li><a href='https://github.com/pahlborn/bis-school-app_src/blob/${DATA.inventory.source}/${ref.path}#L${ref.line}' target='_blank' rel='noreferrer'>${esc(ref.path)}:${ref.line}</a></li>`).join('')}</ul><p>${esc(C.originalLanguage)}</p>`;
  return `<ul>${t.sourceRefs.map(ref=>{const src=DATA.matrix.sources.find(s=>s.id===ref.sourceId);return `<li><a href='${esc(src.url)}#page=${ref.pdfPages[0]}' target='_blank' rel='noreferrer'>${esc(src.title)}</a> · ${esc(ref.sourceUnitId||ref.code||ref.expectationId)} · PDF ${ref.pdfPages.join(', ')}${ref.printedPages?' · '+esc(language==='de'?'Druck':'printed')+' '+ref.printedPages.join(', '):''}</li>`}).join('')}</ul><p>${esc(C.sourceBoundary)}</p><details><summary>${esc(C.constraintsTitle)}</summary><ul>${(t.domainParameters?.constraintRefs||[]).map(id=>{const constraint=DATA.matrix.sourceConstraints.find(c=>c.id===id);return `<li>${esc(id)}: ${esc(constraint?JSON.stringify(constraint):id)}</li>`}).join('')}</ul><p>${esc(local(t.domainParameters?.seedBoundary))}</p></details>`;
 }
 function boundary(t){const b=t.assessmentBoundary;if(typeof b==='string')return b;if(b?.[language])return b[language];return [b?.closedEvidence,b?.openEvidence].filter(Boolean).join(' ');}
 function adultView(r){
  const t=meta(),available=registry.available(t.id),neighbors=(t.bqFamilyRefs||[]).map(id=>DATA.matrix.bqFamilyReferences.find(f=>f.id===id)).filter(Boolean);
  return `<details class='ll2-adults bq-card' id='adult-details' ${r?.adultOpen?'open':''}><summary>${esc(C.adults)}</summary><div class='ll2-adult-body'><p>${esc(C.adultScope)}</p><section class='bq-stack'><h3>${esc(C.typeSourceTitle)}</h3><p>${esc(t.id)} · ${esc(sourceTag(t))}</p>${sourceDetails(t)}</section><section class='bq-stack'><h3>${esc(C.assessmentTitle)}</h3><p>${esc(boundary(t))}</p><p>${esc(C.supportBoundary)}</p>${r?`<label class='bq-field'>${esc(C.noteLabel)}<textarea class='bq-input' id='adult-note' rows='3'>${esc(r.note)}</textarea></label>`:''}</section>${neighbors.length?`<details><summary>${esc(C.bqNeighborTitle)}</summary><p>${esc(C.bqNeighborBoundary)}</p><ul>${neighbors.map(n=>`<li>${esc(JSON.stringify(n))}</li>`).join('')}</ul></details>`:''}<section class='bq-stack'><h3>${esc(C.coverageTitle)}</h3><p>129 ${esc(C.sourceKinds)} · ${DATA.inventory.census.technicalGroups} ${esc(C.bqGroups)} · ${DATA.inventory.census.samples} ${esc(C.sourceExamples)} · 3 ${esc(C.studios)}</p><p>${esc(available?C.available:C.pending)} · ${esc(t.family||'—')}</p><p>${esc(C.coverageBoundary)}</p></section>${r?`<section class='bq-stack'><h3>${esc(C.evidenceTitle)}</h3><p>${esc(C.exportBoundary)}</p><pre>${esc(JSON.stringify({taskId:r.task.id,selectedRoute:r.route,lastUsedRoute:r.lastUsedRoute,checks:r.checks,support:r.support,actions:r.events.length,paperDone:r.paper.done},null,2))}</pre>${button('download-evidence',C.downloadEvidence)}</section>`:''}<section class='bq-stack'><h3>${esc(C.environmentTitle)}</h3><p>${esc(C.environmentBoundary)}</p><p>${esc(C.researchBoundary)}</p><a href='${esc(DATA.oldLabUrl)}' target='_blank' rel='noreferrer'>${esc(C.oldLab)}</a><p>${esc(C.htmlDownloadBoundary)}</p>${button('download-html',C.downloadHTML)}</section><details><summary>${esc(C.licenseTitle)}</summary><pre>${esc(DATA.fontLicense)}</pre></details></div></details>`;
 }
 function updateFeedback(r,route){
  const el=document.getElementById('feedback-'+route),result=r.checks[route];if(!el)return;
  if(!result){el.textContent='';el.removeAttribute('data-status');return;}
  const tc=R.text(r.task.typeId),message=local(result.message)||tc.feedback?.[result.code]||C.feedback?.[result.code]||C.unknownFeedback;
  el.dataset.status=result.status;el.innerHTML=esc(message)+(result.support?.solutionShown?`<small>${esc(C.withSolution)}</small>`:result.support?.hintUsed||result.support?.exampleShown||result.support?.discussionShown?`<small>${esc(C.withSupport)}</small>`:'');
 }
 // Papierhinweis unter jedem Weg; Arten mit eigenem Hinweis im Weg (Zahlen lesen) bringen ihn selbst mit.
 function wayWithPaper(r,route,html){if(!r.task.paperInWays||html.includes('ll2-paper-hint'))return html;return html+`<div class='ll2-paper-hint' data-for='${route}'><p><strong>${esc(C.paperHintLabel)}</strong> ${esc(C.paperHint)}</p>${textButton('paper',C.paper,`id='open-paper-${route}'`)}</div>`;}
 function routeLine(r){
  const id=r.task.typeId,rules=DATA.wayRules,name=i=>R.routeLabel(r.task,r.task.routes[i]);
  if(rules.folge.includes(id))return C.routeSequence;
  if(rules.vergleich.includes(id))return r.task.routes.length>2?C.routeCompareAll:C.routeCompare;
  if(rules.schritte.includes(id))return C.routeSteps.replace('{a}',()=>name(0)).replace('{b}',()=>name(1));
  return C.routeQuestion;
 }
 function wayControls(r){
  const many=r.task.routes.length>1,showPaper=!r.task.paperInWays&&(!r.task.routes.includes('paper')||r.compare||r.route==='paper');
  return `<div class='ll2-way-tools'>${many?`<p class='ll2-label' id='route-question'>${esc(routeLine(r))}</p><div class='bq-segments' aria-labelledby='route-question'>${r.task.routes.map(route=>`<button class='bq-button' type='button' id='route-switch-${route}' data-action='route' data-route='${route}' aria-pressed='${r.route===route}'>${esc(R.routeLabel(r.task,route))}</button>`).join('')}</div>`:''}<div class='ll2-way-extras'>${many?textButton('compare',r.compare?C.closeCompare:C.compare,`id='compare-ways' aria-pressed='${r.compare}'`):''}${showPaper?textButton('paper',C.paper,`id='open-paper' aria-expanded='${r.paper.open}'`):''}</div></div>`;
 }
 // Lage halten: Der bediente Knopf bzw. das Eingabefeld bleibt nach dem Neuzeichnen an derselben Stelle im Bild.
 function keepSpot(el){
  if(!el||!el.isConnected||!el.closest('#task-card'))return null;
  const way=el.closest('.ll2-way'),sig={id:el.id||'',model:el.dataset.model||'',action:el.dataset.action||'',route:el.dataset.route||'',input:el.dataset.input||'',extra:el.dataset.extra||'',way:way?.dataset.way||''};
  return {sig,top:el.getBoundingClientRect().top,wayTop:way?way.getBoundingClientRect().top:null};
 }
 function findSpot(sig){
  if(sig.id){const e=document.getElementById(sig.id);if(e)return e;}
  const all=[...root.querySelectorAll('#task-card [data-route]')];
  return (sig.model&&all.find(e=>e.dataset.model===sig.model&&e.dataset.route===sig.route))||(sig.input&&all.find(e=>e.dataset.input===sig.input&&(e.dataset.extra||'')===sig.extra&&e.dataset.route===sig.route))||(sig.action&&!sig.model&&all.find(e=>e.dataset.action===sig.action&&e.dataset.route===sig.route&&!e.dataset.model))||null;
 }
 function restoreSpot(keep){
  if(!keep)return;const el=findSpot(keep.sig);let delta=null;
  if(el)delta=el.getBoundingClientRect().top-keep.top;
  else if(keep.wayTop!==null){const way=keep.sig.way&&root.querySelector(`.ll2-way[data-way="${keep.sig.way}"]`);if(way)delta=way.getBoundingClientRect().top-keep.wayTop;}
  if(delta!==null&&Math.abs(delta)>1)window.scrollBy(0,delta);
  if(el&&(document.activeElement===document.body||!document.activeElement))el.focus({preventScroll:true});
 }
 function render(focus){
  const t=meta(),r=record(),tc=typeText(t),routes=r?(r.compare?r.task.routes:r.route?[r.route]:[]):[],path=[DATA.subjects.find(s=>s.key===t.subject)?.name,local(t.area),title(t)].join(' › ');
  const taskBody=r?`<article class='ll2-task bq-card' id='task-card' data-panel-open='${!!(r.paper.open||r.support.kind)}'><div class='ll2-task-head'><div class='ll2-task-title'><p class='ll2-goal'>${esc(local(t.learningGoal)||'')}</p><h2 id='task-title' tabindex='-1'>${esc(title(t))}</h2></div>${(t.exampleCount||1)>1?`<div class='bq-segments ll2-examples' role='group' aria-label='${esc(C.example)}'>${Array.from({length:t.exampleCount},(_,i)=>`<button type='button' class='bq-button' id='example-${i}' data-action='example' data-variant='${i}' aria-pressed='${(variants.get(selected)||0)===i}'>${esc(C.selectedExample)} ${i+1}</button>`).join('')}</div>`:''}</div>${teacherView(r)}<div data-label='${esc(C.yourTask)}' class='ll2-prompt ${t.kind==='curriculum'&&String(R.prompt(r.task)).length<180?'ll2-prompt--compact':''}' id='task-prompt'>${prompt(r.task,r.route)}</div>${R.given(r.task,r.route)}${wayControls(r)}<div class='ll2-ways'>${routes.length?routes.map(route=>wayWithPaper(r,route,R.route(r.task,route,r.ways[route],r.checks[route]))).join(''):`<p class='ll2-choose-route' id='choose-route-hint'>${esc(C.chooseRoute)}</p>`}</div><div class='ll2-support-actions'><p class='ll2-label'>${esc(C.helpLabel)}</p>${button('hint',R.hintCount(r.task)?C.help:C.noHint,`id='show-hint'`,!R.hintCount(r.task))}${r.support.hintUsed||Object.keys(r.checks).length?`${button('parallel',codePredictionGate(r)?codeGateHint(r,true):parallel(r)?C.otherExample:C.noParallel,`id='show-parallel'`,!parallel(r))}${button(N.isDiscussion(r.task)?'discussion':'solution',local(tc.solutionLabel||t.solutionLabel)||C.showSolution,`id='show-solution' title='${esc(workedAllowed(r)?'':C.workedGate)}'`,!workedAllowed(r))}`:''}</div>${supportView(r)}${paperView(r)}</article>`:`<article class='ll2-task bq-card'><h2 id='task-title'>${esc(title(t))}</h2><p>${esc(C.unavailable)}</p><p>${esc(t.syntheticSeed?.prompt?.[language]||'')}</p></article>`;
  root.innerHTML=`<div class='ll2-frame'><header class='ll2-header'><div class='ll2-brand'><svg viewBox='0 0 32 32' fill='none' stroke='currentColor' stroke-width='2' aria-hidden='true'><path d='M4 5h9a4 4 0 0 1 3 2 4 4 0 0 1 3-2h9v22h-9a4 4 0 0 0-3 2 4 4 0 0 0-3-2H4z'/><path d='M16 7v22M8 11h4M8 16h4M20 11h4M20 16h4'/></svg><div><h1>${esc(C.title)}</h1><p><span class='ll2-badge'>${esc(C.mock)}</span></p></div></div><div class='ll2-header-tools'>${map.button(language)}<div class='bq-language' aria-label='${esc(C.language)}'>${['de','en'].map(l=>`<button type='button' class='bq-button bq-button--small' data-action='language' data-language='${l}' aria-pressed='${language===l}'>${l==='de'?'Deutsch':'English'}</button>`).join('')}</div></div></header><div class='ll2-layout' data-comparing='${!!r?.compare}'><section class='ll2-picker bq-card'>${navBar()}${chooser()}</section><main class='bq-stack'>${taskBody}${adultView(r)}</main></div><footer class='ll2-footer'><span>${esc(C.memoryBoundary)}</span></footer></div>`;
  if(r)routes.forEach(route=>updateFeedback(r,route));
  map.update({language,esc,local,title,areaParts,R,meta:t,record:r,variant:variants.get(selected)||0});
  if(focus?.id){let el=document.getElementById(focus.id);if(!el){el=document.getElementById('task-title');focus={...focus,scroll:null,reveal:true};}el?.focus({preventScroll:true});if(focus.selection)try{el.setSelectionRange(...focus.selection);}catch(_){}if(focus.reveal){const context=document.getElementById('task-prompt'),offset=context&&getComputedStyle(context).position==='sticky'?context.getBoundingClientRect().height+24:16;if(el)el.style.scrollMarginBlockStart=offset+'px';el?.scrollIntoView({block:'start'});}if(focus.scroll)window.scrollTo(focus.scroll.x,focus.scroll.y);}
  else if(focus?.model){const b=[...root.querySelectorAll('[data-model]')].find(el=>el.dataset.route===focus.route&&el.dataset.model===focus.model&&!el.disabled);b?.focus({preventScroll:true});}
  if(focus?.keep&&!focus.reveal&&!focus.scroll)restoreSpot(focus.keep);
 }
 function download(content,mime,name){const url=URL.createObjectURL(new Blob([content],{type:mime})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 function evidence(){return {format:'lernlabor2-way-evidence-r3',context:'Authorized synthetic mock; no BQ account or learning assessment',selected,language,records:Object.fromEntries([...records].map(([id,r])=>[id,{task:{id:r.task.id,typeId:r.task.typeId,variant:r.task.variant,goalId:r.task.goalId,prompt:local(R.prompt(r.task,r.route)),givenHtml:R.given(r.task,r.route)},selectedRoute:r.route,lastUsedRoute:r.lastUsedRoute,ways:r.ways,checks:r.checks,support:r.support,events:r.events,paper:{...r.paper,instruction:paperText(r)},adultNote:r.note}]))};}
 function panelEntry(r,kind,el){panelReturns.set(r.task.id+':'+kind,{id:el.id,scroll:{x:window.scrollX,y:window.scrollY}});}
 // Papier unter jedem Weg: Wurde inzwischen der Weg gewechselt, gehört der Rücksprung zum Papierknopf des aktuellen Wegs, nicht zum Knopf des alten Wegs.
 function paperReturn(r,el){const entry=panelReturn(r,'paper');if(!r.task.paperInWays||entry.id==='open-paper-'+r.route)return entry;const own='open-paper-'+r.route;return el.id===own?{id:own,keep:keepSpot(el)}:{id:own};}
 function panelReturn(r,kind){const entry=panelReturns.get(r.task.id+':'+kind)||{id:'task-title'};return {...entry};}
 function selectType(id){if(!registry.meta(id))return;selected=id;subject=meta().subject;area=meta().areaKey;if(!filtered().some(t=>t.id===id)){query='';origin='all';status='all';}navOpen=false;subjectCardsOpen=false;areaCardsOpen=false;render({id:'task-title',reveal:true});}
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
  const el=e.target.closest('[data-action]');if(!el)return;
  const a=el.dataset.action,route=el.dataset.route,r=record(),focus={id:el.id,route,model:el.dataset.model,keep:keepSpot(el)};
  if(a==='map'){map.toggle();return;}
  if(a==='select'){if(el.dataset.type)selectType(el.dataset.type);return;}
  if(a==='example'){variants.set(selected,Number(el.dataset.variant));render({id:el.id});return;}
  if(a==='subject-menu'){subjectCardsOpen=!subjectCardsOpen;areaCardsOpen=false;navOpen=true;}
  else if(a==='area-menu'){areaCardsOpen=!areaCardsOpen;subjectCardsOpen=false;navOpen=true;}
  else if(a==='choose-subject'){subject=el.dataset.subject;area='';reconcile();navOpen=true;}
  else if(a==='choose-area'){area=el.dataset.area;reconcile();navOpen=true;focus.id='type-stage';focus.reveal=true;}
  else if(a==='all-subjects'){subject='';area='';reconcile();navOpen=true;}
  else if(a==='all-types'){allOpen=!allOpen;navOpen=true;filtersOpen=true;}
  else if(a==='language'){language=el.dataset.language;C=DATA.texts[language];R=registry.makeRenderer(language);document.documentElement.lang=language;}
  else if(a==='download-html'){const doc=document.documentElement.cloneNode(true);doc.querySelector('#ll2-root').textContent='';doc.querySelector('#ll2-map')?.remove();doc.querySelector('body').classList.remove('ll2-map-open');download('<!doctype html>\n'+doc.outerHTML,'text/html;charset=utf-8','lernlabor2.html');return;}
  else if(a==='download-evidence'){download(JSON.stringify(evidence(),null,2),'application/json;charset=utf-8','lernlabor2-meine-wege.json');return;}
  else if(!r)return;
  else if(a==='model')applyModel(r,route,JSON.parse(el.dataset.model));
  else if(a==='route'){if(!r.task.routes.includes(route))return;r.route=route;event(r,'route-selected',route);}
  else if(a==='compare'){r.compare=!r.compare;event(r,'comparison',r.route,{open:r.compare});}
  else if(a==='check'){const result=N.evaluate(r.task,route,r.ways[route]);r.checks[route]={...result,support:{hintUsed:r.support.hintUsed,exampleShown:r.support.exampleShown,solutionShown:r.support.solutionShown,discussionShown:r.support.discussionShown}};event(r,'check',route,{result:r.checks[route]});}
  else if(['hint','parallel','solution','discussion'].includes(a)){if(a==='hint'&&!R.hintCount(r.task)||a==='parallel'&&!parallel(r)||(a==='solution'||a==='discussion')&&!workedAllowed(r))return;panelEntry(r,'support',el);r.support.kind=a;r.support[a==='hint'?'hintUsed':a==='parallel'?'exampleShown':a==='discussion'?'discussionShown':'solutionShown']=true;if(a==='hint')r.support.hintIndex=0;event(r,a+'-shown',r.route);focus.id='support-title';focus.reveal=true;}
  else if(a==='next-hint'){r.support.hintIndex=Math.min(R.hintCount(r.task)-1,r.support.hintIndex+1);event(r,'hint-step',r.route,{step:r.support.hintIndex});focus.id='support-title';focus.reveal=true;}
  else if(a==='close-support'){r.support.kind=null;Object.assign(focus,panelReturn(r,'support'));}
  else if(a==='paper'){if(!r.paper.open)panelEntry(r,'paper',el);r.paper.open=!r.paper.open;event(r,'paper-view',r.route,{open:r.paper.open});Object.assign(focus,r.paper.open?{id:'paper-title',reveal:true}:paperReturn(r,el));}
  else if(a==='close-paper'){r.paper.open=false;Object.assign(focus,paperReturn(r,el));}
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
  if(el.dataset.render==='true'){const start=el.selectionStart,end=el.selectionEnd;render({id:el.id,keep:keepSpot(el)});try{document.getElementById(el.id).setSelectionRange(start,end);}catch(_){}}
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
 root.addEventListener('toggle',e=>{if(!e.target.isConnected)return;if(e.target.id==='task-chooser')navOpen=e.target.open;if(e.target.id==='selection-filters')filtersOpen=e.target.open;if(e.target.id==='teacher-notes')teacherOpen=e.target.open;if(e.target.id==='adult-details'&&record())record().adultOpen=e.target.open;},true);
 root.addEventListener('keydown',e=>{if(e.key==='Escape'&&navOpen){navOpen=false;render();document.querySelector('#task-chooser>summary')?.focus();}});
 window.LERNLABOR2={version:DATA.integration.version,choices:choices.all,current:()=>JSON.parse(JSON.stringify(record())),snapshot:()=>JSON.parse(JSON.stringify({selected,language,variant:variants.get(selected)||0,filters:{subject,area,origin,query,status},records:Object.fromEntries(records)})),evidence,catalog:DATA.types.map(t=>({id:t.id,kind:t.kind,subject:t.subject,area:t.area,origins:t.origins,available:registry.available(t.id),examples:t.exampleCount,sourceRefs:t.sourceRefs})),select:selectType,model:N,metadata:DATA.integration};
 render();
}
