// Dated code-status presentation. This is separate from research support and user ratings.
export function implementationStatusTools(data,stock,digital){
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const ensure=(ok,message)=>{if(!ok)throw Error('Lernlabor implementation status: '+message);};
 const pair=x=>Array.isArray(x)&&x.length===2&&x.every(t=>typeof t==='string'&&t.trim());
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tr=(p,language)=>{ensure(language==='de'||language==='en','unsupported language');return p[language==='de'?0:1];};
 const T={de:{title:'Umsetzungsstand',states:{principle:'Antwortprinzip in BQ vorhanden',lab:'Konkrete Variante nur im Lernlabor',proposal:'Textvorschlag – kein eigener zusätzlicher Bedienweg',open:'Abgleich offen'},proof:'Codebelege und Prüfgrenze',reference:'Codeabgleich',checked:'geprüft',snapshot:'BQ-Bestandsbeispiele eingefroren aus',publication:'Veröffentlichung und installierte Fassungen nicht geprüft.',historical:'Historisches Laborbeispiel. Die konkrete Formulierung, Darstellung und Ansicht sind keine bestätigte aktuelle BQ-Kopie.',edited:'Dieses Beispiel wurde im Lernlabor redaktionell neutralisiert.',response:{mc:'Auswahlantwort',type:'Zahleneingabe',order:'Reihenfolgeantwort'},principle:'Diese Antwortart ist im geprüften BQ-Aufgabenpfad vorhanden:',export:'Umsetzungsstand zur ausgewählten Aufgabe · getrennt von Quellenurteil und persönlicher Einschätzung',help:'Diese Show-me-how-Schrittanzeige',labRef:'Laborbeleg',mainRef:'BQ-Codebeleg'},en:{title:'Implementation status',states:{principle:'Response principle exists in BQ',lab:'Specific variant implemented only in the lab',proposal:'Text proposal – not an additional implemented interaction',open:'Comparison still open'},proof:'Code evidence and audit limits',reference:'Code comparison',checked:'checked',snapshot:'BQ inventory examples frozen from',publication:'Publication and installed versions were not checked.',historical:'Historical lab example. Its exact wording, display and screen are not a confirmed copy of current BQ.',edited:'This example was editorially neutralized in the lab.',response:{mc:'answer choices',type:'numeric input',order:'ordered response'},principle:'This response type exists in the audited BQ task flow:',export:'Implementation status for the selected task · separate from source support and personal ratings',help:'This Show-me-how step display',labRef:'Lab code evidence',mainRef:'BQ code evidence'}};
 const states=['principle','lab','proposal','open'];
 ensure(obj(data)&&data.schema==='lernlabor.umsetzungsstand.v1','unsupported record');
 ensure(/^\d{4}-\d{2}-\d{2}$/.test(data.checked)&&obj(data.references)&&obj(data.evidence),'missing audit reference');
 for(const name of ['main','snapshot','lab'])ensure(obj(data.references[name])&&/^[a-f0-9]{40}$/.test(data.references[name].ref)&&typeof data.references[name].version==='string','invalid '+name+' reference');
 ensure(pair(data.limits)&&obj(data.symbolProof)&&obj(data.worldProof)&&obj(data.changedFamilies)&&obj(data.comparisons)&&Array.isArray(data.legacy),'invalid audit structure');
 const date=data.checked.split('-').reverse().join('.');
 function validEntry(entry){
  ensure(obj(entry)&&states.includes(entry.state)&&pair(entry.summary)&&Array.isArray(entry.refs)&&Array.isArray(entry.responseKinds),'invalid status entry');
  ensure(entry.state==='open'||entry.refs.length>0,'status claim without code evidence');
  entry.refs.forEach(id=>ensure(own(data.evidence,id),'unknown code evidence '+id));
  if(entry.state==='principle')ensure(entry.responseKinds.length===1&&['mc','type','order'].includes(entry.responseKinds[0]),'combined or unsupported response cannot be called an existing response principle');
 }
 function get(group,id,variant=0,part='task'){
  ensure(Number.isInteger(variant)&&variant>=0,'invalid sample index');
  let entry,extra=[];
  if(group==='compare'){
   ensure(variant===0&&own(data.comparisons,id)&&['a','b'].includes(part),'missing exact comparison side');entry=data.comparisons[id][part];
  }else if(group==='stock'){
   const family=stock.families.find(f=>f.id===id);ensure(family&&family.samples[variant],'missing stock context');
   const q=family.samples[variant],kind=q.kind;ensure(['mc','type','order'].includes(kind),'unknown response kind');
   const sourceRefs=family.source.map(source=>{const key=source.path+'::'+source.symbol;ensure(own(data.symbolProof,key),'missing audited task source '+key);return data.symbolProof[key];});
   ensure(own(data.worldProof,family.world),'missing audited builder '+family.world);
   entry={state:'principle',summary:[`${T.de.principle} ${T.de.response[kind]}.`,`${T.en.principle} ${T.en.response[kind]}.`],responseKinds:[kind],refs:[kind,'worlds',data.worldProof[family.world],...sourceRefs]};
   extra.push([T.de.historical,T.en.historical]);if(q.edited)extra.push([T.de.edited,T.en.edited]);
   const changed=data.changedFamilies[id];if(changed){extra.push(changed.summary);entry.refs=[...entry.refs,...changed.refs];if(changed.variants.includes(variant))extra.push(changed.specific);}
  }else if(group==='legacy'){
   const n=typeof id==='number'?id:/^(0|[1-9]\d*)$/.test(String(id))?Number(id):NaN;
   ensure(variant===0&&Number.isInteger(n)&&n>=0&&n<data.legacy.length,'missing tool context');entry=data.legacy[n];
  }else throw Error('Lernlabor implementation status: unknown context group');
  validEntry(entry);return {...entry,extra,context:{group,id,variant,part}};
 }
 function proof(entry,language){
  const t=T[language];return `<details class="implementation-proof"><summary>${esc(t.proof)}</summary><p>${esc(tr(data.limits,language))}</p><p>BQ ${esc(data.references.main.version)} · ${esc(date)} · <code>${esc(data.references.main.ref)}</code></p><ul>${Array.from(new Set(entry.refs)).map(id=>{const e=data.evidence[id],ref=data.references[e.reference];return `<li>${e.reference==='main'?t.mainRef:t.labRef}: <a href="https://github.com/pahlborn/bis-school-app_src/blob/${ref.ref}/${esc(e.path)}#L${e.from}" target="_blank" rel="noopener noreferrer">${esc(e.path)}:${e.from}${e.to!==e.from?'–'+e.to:''}</a></li>`;}).join('')}</ul></details>`;
 }
 function present(entry,language,attributes=''){
  const t=T[language];ensure(t,'unsupported language');return `<section class="lab-implementation" ${attributes} data-implementation-state="${entry.state}" aria-label="${esc(t.title)}"><span class="implementation-badge">${esc(t.states[entry.state])}</span><p>${esc(tr(entry.summary,language))}</p>${(entry.extra||[]).map(p=>`<p class="implementation-boundary">${esc(tr(p,language))}</p>`).join('')}${proof(entry,language)}</section>`;
 }
 const render=(group,id,variant=0,part='task',language='de')=>present(get(group,id,variant,part),language,`data-implementation-group="${esc(group)}" data-implementation-id="${esc(id)}" data-implementation-variant="${variant}" data-implementation-part="${esc(part)}"`);
 function renderHelp(group,id,variant=0,language='de'){
  get(group,id,variant,group==='compare'?'a':'task');validEntry(data.help);
  return present({...data.help,extra:[]},language,`data-implementation-part="help" data-implementation-group="${esc(group)}" data-implementation-id="${esc(id)}" data-implementation-variant="${variant}"`);
 }
 const renderProposal=(language='de')=>{validEntry(data.proposal);return present({...data.proposal,extra:[]},language,'data-implementation-part="proposal"');};
 function reference(language='de'){
  const t=T[language];ensure(t,'unsupported language');return `<aside class="implementation-reference"><strong>${t.reference}: BQ ${esc(data.references.main.version)} · ${t.checked} ${date}</strong><p>${t.snapshot} ${esc(data.references.snapshot.version)} (${data.references.snapshot.date.split('-').reverse().join('.')}). ${t.publication}</p></aside>`;
 }
 function exportLines(group,id,variant=0,language='de'){
  const t=T[language];ensure(t,'unsupported language');const entries=group==='compare'?['a','b'].map(part=>({label:part.toUpperCase(),entry:get(group,id,variant,part)})):[{label:'',entry:get(group,id,variant)}];
  const lines=[t.export,`BQ ${data.references.main.version} · ${date} · ${data.references.main.ref}`,`${t.snapshot} ${data.references.snapshot.version} · ${data.references.snapshot.ref}`,t.publication];
  for(const {label,entry}of [...entries,{label:t.help,entry:data.help},{label:t.states.proposal,entry:data.proposal}]){
   lines.push(`${label?label+' · ':''}${t.states[entry.state]}`,tr(entry.summary,language),...(entry.extra||[]).map(p=>tr(p,language)));
   for(const id of new Set(entry.refs)){const e=data.evidence[id],ref=data.references[e.reference];lines.push(`${e.reference==='main'?t.mainRef:t.labRef}: ${ref.ref}/${e.path}:${e.from}–${e.to}`);}
  }
  return lines;
 }
 function validate(){
  ensure(data.references.snapshot.ref===stock.source,'wrong frozen inventory reference');
  ensure(obj(data.comparisons)&&Object.keys(data.comparisons).length===digital.demos.length,'comparison coverage mismatch');
  ensure(Array.isArray(data.legacy)&&data.legacy.length===digital.legacy.tasks.length,'tool coverage mismatch');
  let contexts=0,statuses=0;
  for(const d of digital.demos){for(const side of ['a','b']){get('compare',d.id,0,side);statuses++;}contexts++;}
  for(const family of stock.families)for(let index=0;index<family.samples.length;index++){get('stock',family.id,index);contexts++;statuses++;}
  for(let index=0;index<digital.legacy.tasks.length;index++){get('legacy',index);contexts++;statuses++;}
  validEntry(data.help);validEntry(data.proposal);
  return {contexts,variantStatuses:statuses,currentVersion:data.references.main.version,currentRef:data.references.main.ref};
 }
 return {get,render,renderHelp,renderProposal,reference,exportLines,validate};
}

// Build-only source checks. The injected reader uses git show at the exact recorded refs.
export function validateImplementationSources(data,readAtRef,expectedMainRef){
 const ensure=(ok,message)=>{if(!ok)throw Error('Lernlabor implementation evidence: '+message);};
 ensure(data.references.main.ref===expectedMainRef,'unexpected current-main reference');
 for(const name of ['main','snapshot'])ensure(JSON.parse(readAtRef(data.references[name].ref,'package.json')).version===data.references[name].version,'version does not match '+name+' code');
 let checked=0;
 for(const e of Object.values(data.evidence)){
  ensure(data.references[e.reference]&&typeof e.path==='string'&&!e.path.startsWith('/')&&!e.path.includes('..'),'invalid source path/reference');
  const lines=readAtRef(data.references[e.reference].ref,e.path).split('\n');
  ensure(Number.isInteger(e.from)&&Number.isInteger(e.to)&&e.from>0&&e.to>=e.from&&e.to<=lines.length,'invalid code line range');
  ensure(typeof e.contains==='string'&&e.contains&&lines.slice(e.from-1,e.to).join('\n').includes(e.contains),'code anchor does not match');checked++;
 }
 for(const [path,audit]of Object.entries(data.modules))if(audit.unchanged)ensure(readAtRef(data.references.main.ref,path)===readAtRef(data.references.snapshot.ref,path),'claimed unchanged module differs: '+path);
 return {checkedCodeReferences:checked,mainVersion:data.references.main.version};
}

export const IMPLEMENTATION_STYLE=`
.implementation-reference{border:1px solid #bac5be;border-radius:8px;padding:10px 14px;margin:0 0 12px;background:#f8faf6;font-size:13px;line-height:1.45;overflow-wrap:anywhere}.implementation-reference p{margin:5px 0 0}.lab-implementation{margin:8px 0 14px;padding:9px 11px;border:1px solid #b9c4bd;border-radius:8px;background:#fbfcf9;min-width:0;overflow-wrap:anywhere}.implementation-badge{display:inline-block;font-size:12px;font-weight:600;line-height:1.4;padding:3px 6px;border:1px solid #aeb9b1;border-radius:5px;background:#f0f3ed}.lab-implementation p{font-size:13px;line-height:1.45;margin:6px 0}.lab-implementation .implementation-boundary{font-size:12px}.implementation-proof{font-size:12px;line-height:1.4;margin-top:6px}.implementation-proof summary{cursor:pointer}.implementation-proof ul{padding-left:18px}.implementation-proof li{margin:5px 0}.implementation-proof code{overflow-wrap:anywhere}.lab-implementation[data-implementation-part="help"]{margin-top:7px}.lab-implementation[data-implementation-part="proposal"]{margin:8px 0}
`;
