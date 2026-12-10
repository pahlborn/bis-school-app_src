// Pure presentation and validation of authored source-review records.
// This module contains no research findings. The supplied record is authoritative.
// The factory is self-contained so the existing standalone lab can embed it.
export function sourceReviewTools(data){
 const own=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
 const record=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
 const ensure=(condition,message)=>{if(!condition)throw new Error(`Lernlabor source review: ${message}`);};
 const pair=value=>Array.isArray(value)&&value.length===2&&value.every(x=>typeof x==='string');
 const nonemptyPair=value=>pair(value)&&value.every(x=>x.trim().length>0);
 const languageIndex=language=>{ensure(language==='de'||language==='en','unsupported language');return language==='de'?0:1;};
 const text=(value,language)=>pair(value)?value[languageIndex(language)]:typeof value==='string'?value:'';
 const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 const words={
  de:{title:'Ontario & Oxford',status:{supported:'Lernprinzip fachlich gestützt',partial:'Teilweise fachlich gestützt',outside:'Außerhalb dieser Mathematikquellen'},details:'Einordnung und Fundstellen',supported:'Was die Quellen stützen',potential:'Weiterentwicklungsvorschlag',limit:'Grenze der Aussage',source:'Quelle',file:'Bereitgestellte Datei',section:'Abschnitt',pdf:'PDF-Seiten',printed:'Gedruckte Seiten',none:'Keine fachbezogene Fundstelle in diesen Mathematikquellen zugeordnet.',export:'Quellenabgleich zur ausgewählten Aufgabe · keine persönliche Einschätzung'},
  en:{title:'Ontario & Oxford',status:{supported:'Learning principle supported by the sources',partial:'Partly supported by the sources',outside:'Outside these mathematics sources'},details:'Assessment and source locations',supported:'What the sources support',potential:'Suggested improvement',limit:'Limit of this finding',source:'Source',file:'Provided file',section:'Section',pdf:'PDF pages',printed:'Printed pages',none:'No subject-specific reference in these mathematics sources is assigned.',export:'Source review for the selected task · not a personal rating'}
 };
 const statuses=['supported','partial','outside'];
 const sourceIds=['ontario1','ontario2','oxford'];
 function validPages(pages){return Array.isArray(pages)&&pages.length>0&&pages.every(page=>Number.isInteger(page)&&page>0)&&new Set(pages).size===pages.length;}
 function validateRecord(){
  ensure(record(data)&&data.schema==='lernlabor.quellenabgleich.v1','unsupported record schema');
  ensure(typeof data.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(data.date),'invalid record date');
  ensure(record(data.scope)&&record(data.coverage),'scope and coverage must be records');
  ensure(record(data.sources)&&record(data.profiles),'sources and profiles must be records');
  ensure(record(data.bindings)&&record(data.bindings.compare)&&record(data.bindings.stock)&&Array.isArray(data.bindings.legacy),'invalid binding structure');
  for(const [id,source] of Object.entries(data.sources)){
   ensure(record(source),`invalid source ${id}`);
   ensure(typeof source.title==='string'&&source.title.trim()||nonemptyPair(source.title),`missing source title ${id}`);
   ensure(typeof source.providedFile==='string'&&source.providedFile.trim(),`missing provided filename ${id}`);
  }
  ensure(Object.keys(data.profiles).length>0,'no authored profiles');
  for(const [id,profile] of Object.entries(data.profiles)){
   ensure(record(profile)&&statuses.includes(profile.status),`invalid profile status ${id}`);
   for(const field of ['topic','summary','limit'])ensure(nonemptyPair(profile[field]),`missing bilingual ${field} in ${id}`);
   for(const field of ['supported','potential'])ensure(pair(profile[field]),`invalid bilingual ${field} in ${id}`);
   ensure(Array.isArray(profile.refs),`missing references in ${id}`);
   ensure(profile.status==='outside'||profile.refs.length>0,`supported finding without a reference in ${id}`);
   for(const ref of profile.refs){
    ensure(record(ref)&&sourceIds.includes(ref.source)&&own(data.sources,ref.source),`unknown reference source in ${id}`);
    ensure(typeof ref.section==='string'&&ref.section.trim(),`missing reference section in ${id}`);
    ensure(validPages(ref.pdfPages),`invalid PDF pages in ${id}`);
    if(own(ref,'printedPages'))ensure(validPages(ref.printedPages),`invalid printed pages in ${id}`);
    const pageCount=data.sources[ref.source].pdfPageCount;
    if(Number.isInteger(pageCount)&&pageCount>0)ensure(ref.pdfPages.every(page=>page<=pageCount),`PDF page outside supplied source in ${id}`);
   }
  }
 }
 function resolve(group,id,variant=0){
  ensure(Number.isInteger(variant)&&variant>=0,'invalid sample index');
  let profileId;
  if(group==='compare'){
   ensure(variant===0&&own(data.bindings.compare,id),`missing comparison binding ${id}/${variant}`);
   profileId=data.bindings.compare[id];
  }else if(group==='stock'){
   ensure(own(data.bindings.stock,id)&&Array.isArray(data.bindings.stock[id])&&variant<data.bindings.stock[id].length,`missing stock binding ${id}/${variant}`);
   profileId=data.bindings.stock[id][variant];
  }else if(group==='legacy'){
   const index=typeof id==='number'?id:/^(0|[1-9]\d*)$/.test(String(id))?Number(id):NaN;
   ensure(variant===0&&Number.isInteger(index)&&index>=0&&index<data.bindings.legacy.length,`missing tool binding ${id}/${variant}`);
   profileId=data.bindings.legacy[index];
  }else throw new Error('Lernlabor source review: unknown context group');
  ensure(typeof profileId==='string'&&own(data.profiles,profileId),`unknown profile for ${group}/${id}/${variant}`);
  return {...data.profiles[profileId],id:profileId};
 }
 function referenceLines(ref,language){
  const l=words[language],source=data.sources[ref.source];
  return [`${l.source}: ${text(source.title,language)}`,`${l.file}: ${source.providedFile}`,`${l.section}: ${ref.section}`,`${l.pdf}: ${ref.pdfPages.join(', ')}`,...(ref.printedPages?[`${l.printed}: ${ref.printedPages.join(', ')}`]:[])];
 }
 function render(group,id,variant=0,language='de'){
  languageIndex(language);
  const l=words[language],profile=resolve(group,id,variant);
  const paragraph=(field,label)=>text(profile[field],language).trim()?`<p><strong>${esc(label)}:</strong> ${esc(text(profile[field],language))}</p>`:'';
  const refs=profile.refs.length?`<ol class="source-review-refs">${profile.refs.map(ref=>`<li>${referenceLines(ref,language).map(line=>`<span>${esc(line)}</span>`).join('')}</li>`).join('')}</ol>`:`<p class="source-review-no-ref">${esc(l.none)}</p>`;
  return `<section class="lab-source-review" data-source-review-group="${esc(group)}" data-source-review-id="${esc(id)}" data-source-review-variant="${variant}" data-source-review-profile="${esc(profile.id)}" data-source-review-status="${esc(profile.status)}" aria-label="${esc(l.title)}"><div class="source-review-heading"><h3>${esc(l.title)}</h3><span class="source-review-status">${esc(l.status[profile.status])}</span></div><p class="source-review-topic"><strong>${esc(text(profile.topic,language))}</strong></p><p class="source-review-summary">${esc(text(profile.summary,language))}</p><details class="source-review-details"><summary>${esc(l.details)}</summary>${profile.status==='outside'?'':paragraph('supported',l.supported)+paragraph('potential',l.potential)}${paragraph('limit',l.limit)}${refs}</details></section>`;
 }
 function exportLines(group,id,variant=0,language='de'){
  languageIndex(language);
  const l=words[language],profile=resolve(group,id,variant);
  return [l.export,`${l.title}: ${l.status[profile.status]}`,text(profile.topic,language),text(profile.summary,language),...(profile.status==='outside'?[]:['supported','potential'].filter(field=>text(profile[field],language).trim()).map(field=>`${l[field]}: ${text(profile[field],language)}`)),`${l.limit}: ${text(profile.limit,language)}`,...(profile.refs.length?profile.refs.flatMap(ref=>referenceLines(ref,language)):[l.none])];
 }
 function validate(stock,digital){
  validateRecord();
  ensure(record(stock)&&Array.isArray(stock.families),'invalid stock inventory');
  ensure(record(digital)&&Array.isArray(digital.demos)&&record(digital.legacy)&&Array.isArray(digital.legacy.tasks),'invalid demo/tool inventory');
  const uniqueIds=(items,label)=>{
   ensure(items.every(item=>record(item)&&typeof item.id==='string'&&item.id.trim()),`invalid ${label} IDs`);
   const ids=items.map(item=>item.id);ensure(new Set(ids).size===ids.length,`duplicate ${label} IDs`);return ids;
  };
  const exactKeys=(binding,ids,label)=>{
   ensure(Object.keys(binding).length===ids.length&&ids.every(id=>own(binding,id)),`${label} bindings do not match the inventory`);
  };
  const familyIds=uniqueIds(stock.families,'stock'),demoIds=uniqueIds(digital.demos,'comparison');
  exactKeys(data.bindings.stock,familyIds,'stock');exactKeys(data.bindings.compare,demoIds,'comparison');
  ensure(data.bindings.legacy.length===digital.legacy.tasks.length,'tool bindings do not match the inventory');
  const counts={compare:0,stockFamilies:familyIds.length,stockSamples:0,legacy:0,contexts:0,profiles:Object.keys(data.profiles).length,statusCounts:{supported:0,partial:0,outside:0}};
  const count=profile=>{counts.contexts++;counts.statusCounts[profile.status]++;};
  for(const id of demoIds){count(resolve('compare',id));counts.compare++;}
  for(const family of stock.families){
   ensure(Array.isArray(family.samples)&&family.samples.length>0,`missing source samples ${family.id}`);
   ensure(Array.isArray(data.bindings.stock[family.id])&&data.bindings.stock[family.id].length===family.samples.length,`sample bindings do not match ${family.id}`);
   for(let index=0;index<family.samples.length;index++){count(resolve('stock',family.id,index));counts.stockSamples++;}
  }
  for(let index=0;index<digital.legacy.tasks.length;index++){count(resolve('legacy',index));counts.legacy++;}
  return counts;
 }
 validateRecord();
 return {get:resolve,render,exportLines,validate};
}

export const SOURCE_REVIEW_STYLE=`
.lab-source-review{margin:12px 0;padding:12px 14px;border:1px solid #b8c5bd;border-radius:9px;background:#fafbf7;min-width:0;overflow-wrap:anywhere}.source-review-heading{display:flex;flex-wrap:wrap;align-items:center;gap:7px 12px}.source-review-heading h3{margin:0;font-size:15px}.source-review-status{display:inline-block;padding:3px 7px;border:1px solid #aeb9b1;border-radius:5px;font-size:12px;background:#f0f2ed;color:#30463d}.lab-source-review .source-review-topic{margin:9px 0 4px;font-size:14px}.lab-source-review .source-review-summary{margin:4px 0 8px;font-size:14px;line-height:1.45}.source-review-details{font-size:13px;line-height:1.5}.source-review-details summary{cursor:pointer}.source-review-refs{padding-left:22px}.source-review-refs li{margin:9px 0}.source-review-refs span{display:block}.source-review-details p{margin:10px 0}.lab-source-review p,.source-review-details li{max-width:95ch}
`;
