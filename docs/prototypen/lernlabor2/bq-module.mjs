// Existing current BQ examples, not translated into Ontario/Oxford task types.
export function createBqModule(stock,studioData){
 const clone=x=>JSON.parse(JSON.stringify(x));
 const plain=s=>String(s??'').replace(/<[^>]*>/g,'').replace(/&[^;]+;/g,' ');
 const familyFor=id=>stock.families.find(f=>'BQ:'+f.id===id);
 function generate(typeId,variant=0){
  if(typeId.startsWith('BQ-STUDIO:')){
   const key=typeId.slice(10),studio=studioData.studios[key];if(!studio)throw new Error('Unknown BQ studio');
   return {id:typeId+'@0',typeId,variant:0,goalId:typeId,seed:{studio:clone(studio),key},routes:['bq-real','bq-plan'],defaultRoute:'bq-real',prompt:{de:studio.sub,en:studio.sub},paper:{de:'Papier und Stift sowie das Material deiner gewählten Tätigkeit. '+studio.checks.join(' · ')+' Zeige einem Erwachsenen, was du tatsächlich getan hast; Häkchen allein sind kein Richtigkeitsnachweis.',en:'Paper, pencil, and the materials for your chosen activity. '+studio.checks.join(' · ')+' Show a grown-up what you actually did; ticks alone are not evidence of correctness.'}};
  }
  const family=familyFor(typeId);if(!family)throw new Error('Unknown BQ group '+typeId);
  const index=((variant%family.samples.length)+family.samples.length)%family.samples.length,q=clone(family.samples[index]);
  return {id:typeId+'@'+index,typeId,variant:index,goalId:family.id,seed:{question:q,familyId:family.id},routes:['bq-answer'],defaultRoute:'bq-answer',promptHtml:q.prompt,prompt:{de:plain(q.prompt),en:plain(q.prompt)},paper:{de:'Papier und Stift. Bearbeite dieselbe Frage mit demselben Bild und denselben Antwortmöglichkeiten. Notiere zuerst deine Wahl oder Reihenfolge und erkläre deinen Schritt. Vergleiche erst danach ausdrücklich mit der Lösung.',en:'Paper and pencil. Work on the same question with the same picture and choices. Record your answer or order and explain your step. Only then explicitly compare with the answer.'}};
 }
 function initial(task,route){
  if(route==='bq-real')return {checked:task.seed.studio.checks.map(()=>false),note:''};
  if(route==='bq-plan')return {note:'',done:false};
  return {choice:null,answer:'',order:[]};
 }
 function reduce(task,route,previous,action){
  const s=clone(previous);if(action.type==='reset')return initial(task,route);
  if(action.type==='choice'&&Number.isInteger(action.index)&&task.seed.question.options[action.index]!==undefined)s.choice=action.index;
  if(action.type==='answer')s.answer=String(action.value);
  if(action.type==='order'&&Number.isInteger(action.index)&&task.seed.question.items[action.index]!==undefined){const i=s.order.indexOf(action.index);if(i<0)s.order.push(action.index);else s.order.splice(i,1);}
  if(action.type==='note')s.note=String(action.value);
  if(action.type==='tick'&&Number.isInteger(action.index)&&s.checked?.[action.index]!==undefined)s.checked[action.index]=!s.checked[action.index];
  if(action.type==='done')s.done=!!action.value;
  return s;
 }
 function evaluate(task,route,s){
  if(task.seed.studio)return {status:'discuss',code:'bq-discuss',evidence:'self-reported-activity-not-assessed'};
  const q=task.seed.question;
  const empty=q.kind==='mc'?s.choice===null:q.kind==='type'?!s.answer.trim():s.order.length!==q.items.length;
  if(empty)return {status:'incomplete',code:'bq-empty',evidence:'none'};
  const match=q.kind==='mc'?s.choice===q.answer:q.kind==='type'?s.answer.trim()===String(q.answer):JSON.stringify(s.order)===JSON.stringify(q.correct);
  return {status:match?'match':'revise',code:match?'bq-match':'bq-revise',evidence:'original-source-response-only'};
 }
 function solution(task){
  if(task.seed.studio)return {kind:'discussion',text:task.seed.studio.tips.join(' ')};
  const q=task.seed.question;
  return {kind:q.kind,answer:q.kind==='mc'?q.options[q.answer]:q.kind==='order'?q.correct.map(i=>q.items[i]):String(q.answer),explain:q.explain,html:!!q.htmlOptions};
 }
 function parallel(task){
  if(task.seed.studio)return null;
  const f=familyFor(task.typeId),fingerprint=q=>JSON.stringify([q.prompt,q.visual,q.kind==='mc'?q.options[q.answer]:q.answer,q.items]);
  const now=fingerprint(task.seed.question),next=f.samples.findIndex(q=>fingerprint(q)!==now);
  return next<0?null:generate(task.typeId,next);
 }
 return {generate,initial,reduce,evaluate,solution,parallel};
}

// Candidate text only: not an editorial approval or a runtime display decision.
// Text branches from guidance(q), main793b95c index.html:2205–2244.
export function candidateBqHint(q){
 const c=q.coach,de=q.world==='anleitung';let text;
 if(c&&['round','round-explain','benchmark'].includes(c.family)){
  const lo=Math.floor(c.n/c.step)*c.step,hi=lo+c.step,mid=lo+c.step/2;
  text=c.family==='benchmark'?`Find the neighbouring multiples of ${c.step}. Which one is immediately ${c.less?'below':'above'} ${c.n}?`:`Find ${c.n} between ${lo} and ${hi}. The halfway point is ${mid}. Which end is nearer?`;
 }else if(c&&c.family==='missing-part')text=`Keep the whole (${c.total}) separate from the known part${c.parts.length>1?'s':''} (${c.parts.join(' + ')}). Mark them on a number line. What needs to be added to reach the whole?`;
 else if(c&&c.family==='place-value')text='Match each digit with its column. A digit has a different value in each column. Start with the ones on the right.';
 else if(q.tip)text=q.tip;
 else{
  const hints={round:'Locate the number between its neighbouring tens or hundreds. Mark the halfway point before choosing.',numbers:/clock/i.test(q.prompt)?'Look at the short hand for the hour. Then count the long hand’s minutes in steps of five.':/odd|even/i.test(q.prompt)?'Try making pairs. Is anything left over?':'Check the place values and the direction of each jump. Work one step at a time.',wordprob:/calculation/i.test(q.prompt)?'Read what happens to the collection. Getting more means adding; giving away means taking away. Keep the starting amount.':'Read the first sentence again. Find the whole and the parts. What does this question ask you to count?',combos:'Add each combination carefully. Does it make the requested total, and is it different from the earlier combination?',detective:'Read the row labels and values together. Compare the numbers before drawing a conclusion.',units:'Choose the measurement tool first. Check whether its scale is in centimetres, metres or grams.',graphs:'Read the title, labels and scale. Match one bar to its label and follow it to the numbered scale.',sentences:/capital/i.test(q.prompt)?'Check the sentence beginning, names, places and days. Then check its ending.':'Does the sentence ask something, tell something, or show strong excitement?',examples:'A specific example says who did what, where or when. Look for details that support the reason.',opinion:'Use OREO: Opinion, Reason, Example, Opinion again. Ask whether this sentence says what someone thinks, why, or what happened.',words:'Find the base word. Read the part added at the front or end, or look for a clue in the text.',forces:'Think about one fair change at a time. Rougher surfaces rub more; compare distances to test your idea.',anleitung:'Prüfe den Satz Schritt für Schritt: Wer handelt? Was wird gemacht? Bei einem trennbaren Verb steht die Vorsilbe am Ende.',library:'Think about what you need: a book location, the language, or a reliable source for a fact.'};
  text=hints[q.world]||(de?'Lies die Frage noch einmal. Welche Information hilft dir beim ersten Schritt?':'Read the question again. Which information helps you with the first step?');
 }
 const plain=s=>String(s??'').replace(/<[^>]*>/g,'').trim().toLocaleLowerCase();
 const answer=plain(q.kind==='mc'?q.options[q.answer]:q.answer);
 const normalized=plain(text);
 // Conservative exact-answer guard, not a claim of complete semantic hint validation.
 if(answer&&answer.length>=3&&normalized.includes(answer))return null;
 if(q.kind==='type'&&new RegExp('(^|[^0-9])'+String(q.answer)+'([^0-9]|$)').test(normalized))return null;
 return text;
}

// Only exact, editorially approved finite fixtures receive this field at build time.
export function currentBqHint(q){return typeof q.mockOpenHint==='string'?q.mockOpenHint:null;}

export function originalBqHint(q,task,binding){const row=binding?.byId?.[task?.id];return row&&typeof row.text==='string'?row.text:null;}

export function createBqRenderer(M,H,C,hintFunction,g3Links={}){
 const {esc,button,input}=H,de=H.language==='de';
 const q=task=>task.seed.question;
 const text=(a,b)=>de?a:b;
 function given(task){
  if(task.seed.studio){const s=task.seed.studio;return `<p>${esc(s.recorder?text('Wähle eine Seite aus deinem Lesebuch. Lies sie mehrmals laut. Wenn du dich aufnehmen möchtest, nutze dein eigenes Aufnahmegerät und besprich die Aufnahme mit einem Erwachsenen.','Choose a page from your reading book. Read it aloud several times. To record, use your own recording tool and discuss it with a grown-up.'):s.intro)}</p>`;}
  const links=g3Links[task.seed.familyId]||[];
  const related=links.length?`<aside class='bqs-g3-links'><p>${esc(text('Hier öffnest du ein anderes Beispiel. Deine BQ-Aufgabe bleibt erhalten.','This opens a different example. Your BQ task stays as it is.'))}</p>${links.map(link=>`<button type='button' class='bq-button bq-button--secondary' data-action='select' data-type='${esc(link.typeId)}'>${esc(text('Andere Bedienwege: ','Other ways to work: ')+(link.title?.[de?'de':'en']||link.typeId))}</button>`).join('')}</aside>`:'';
  return `<div class='bqs-visual'>${q(task).visual||''}</div>${related}`;
 }
 function route(task,route,s){
  let work;
  if(task.seed.studio){
   const studio=task.seed.studio;
   work=route==='bq-real'?`<div class='bq-stack'>${studio.checks.map((item,i)=>button(route,{type:'tick',index:i},`${s.checked[i]?'☑':'☐'} ${item}`,`aria-pressed='${s.checked[i]}'`)).join('')}</div>`:`<p>${esc(text('Wähle einen konkreten nächsten Schritt. Beschreibe, woran ein Erwachsener deine Tätigkeit erkennen kann.','Choose a concrete next step. Describe how a grown-up can observe the activity.'))}</p>`;
   work+=`<label class='bq-field'>${esc(text('Meine Beobachtung / mein Plan','My observation / plan'))}<textarea class='bq-input' rows='3' id='${route}-note' data-route='${route}' data-input='note'>${esc(s.note)}</textarea></label><p class='bq-muted'>${esc(text('Eigene Angaben; kein automatisches Richtigurteil.','Self-reported activity; no automatic correctness judgment.'))}</p>`;
  }else{
   const question=q(task);
   if(question.kind==='mc')work=`<div class='bqs-options ${question.grid||question.htmlOptions?'bqs-options-grid':''}'>${question.options.map((option,i)=>`<button type='button' class='bq-button bq-button--secondary bqs-option' data-action='model' data-route='${route}' data-model='${esc(JSON.stringify({type:'choice',index:i}))}' aria-pressed='${s.choice===i}' ${question.htmlOptions?`aria-label='${esc(text('Bild','Picture'))} ${i+1}'`:''}>${question.htmlOptions?option:esc(option)}</button>`).join('')}</div>`;
   else if(question.kind==='type')work=`<label class='bq-field' for='bq-number'>${esc(text('Meine Zahl','My number'))}${input(route,'answer',s.answer,'bq-number',`inputmode='numeric'`)}</label>`;
   else work=`<p class='bq-muted'>${esc(question.slots?.join(' → ')||text('Wähle die Schritte in deiner Reihenfolge.','Choose the steps in your order.'))}</p><div class='bq-stack'>${question.items.map((item,i)=>button(route,{type:'order',index:i},`${s.order.includes(i)?s.order.indexOf(i)+1:'·'} · ${item}`,`aria-pressed='${s.order.includes(i)}'`)).join('')}</div>`;
  }
  return `<section class='ll2-way bq-stack' data-way='${route}'><h3>${esc(C.routes[route])}</h3>${work}${button(route,{type:'reset'},text('Diesen Weg neu beginnen','Restart this way'))}<button type='button' class='bq-button bq-button--primary' data-action='check' data-route='${route}'>${esc(task.seed.studio?text('Zur Besprechung festhalten','Keep for discussion'):C.check)}</button><div class='ll2-feedback' role='status' id='feedback-${route}'></div></section>`;
 }
 function worked(task){
  const s=M.solution(task);
  if(s.kind==='discussion')return `<p>${esc(s.text)}</p><p>${esc(text('Zeige deine tatsächliche Tätigkeit. Eine Liste ersetzt diese Beobachtung nicht.','Show the actual activity. A list cannot replace observing it.'))}</p>`;
  const answer=Array.isArray(s.answer)?`<ol>${s.answer.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:s.html?s.answer:`<p><strong>${esc(s.answer)}</strong></p>`;
  return `${answer}<p>${esc(s.explain)}</p>`;
 }
 function hint(task){
  if(task.seed.studio)return `<p>${esc(task.seed.studio.tips[0])}</p>`;
  const value=hintFunction(q(task),task);
  if(value===null)return `<p>${esc(text('BQ zeigt zu diesem Beispiel keinen Tipp.','BQ does not show a hint for this example.'))}</p>`;
  // The pinned BQ hint renderer returns a number line, card or table for these coaches.
  const hasVisual=['round','round-explain','benchmark','missing-part','place-value'].includes(q(task).coach?.family);
  const note=hasVisual?`<p class="bq-muted bqs-hint-visual-note">${esc(text('BQ zeigt dazu zusätzlich ein Bild','BQ also shows a picture with this hint.'))}</p>`:'';
  return `<p class="ll2-badge bqs-original-hint-badge">${esc(text('So zeigt BQ diesen Tipp','This is how BQ shows this hint'))}</p><p class="bqs-original-hint">${esc(value)}</p>${note}`;
 }
 const hintCount=task=>task.seed.studio||hintFunction(q(task),task)?1:0;
 return {given,route,worked,hint,hintCount};
}

export const BQ_TEXTS={
 de:{routes:{'bq-answer':'Meine Antwort','bq-real':'Tatsächlich bearbeiten','bq-plan':'Planen und besprechen'},feedback:{'bq-empty':'Ergänze deine Antwort oder die vollständige Reihenfolge.','bq-match':'Deine Antwort passt zu diesem Quellbeispiel.','bq-revise':'Prüfe die Frage und deinen Schritt noch einmal. Du kannst deine Antwort ändern.','bq-discuss':'Zur Besprechung festgehalten. Ob die Tätigkeit gelungen ist, wird gemeinsam beobachtet.'}},
 en:{routes:{'bq-answer':'My answer','bq-real':'Do the activity','bq-plan':'Plan and discuss'},feedback:{'bq-empty':'Add your answer or complete the order.','bq-match':'Your answer matches this source example.','bq-revise':'Check the question and your step again. You can change your response.','bq-discuss':'Kept for discussion. Observe together whether the activity worked.'}}
};
export const BQ_STYLE=`:root{--ink:var(--bq-ink);--surface:var(--bq-surface);--soft:var(--bq-soft);--world:var(--bq-accent);--sun:#f4c45e;--display:var(--bq-heading)}.bqs-visual{min-width:0;text-align:center}.bqs-visual:empty{display:none}.bqs-visual svg,.bqs-option svg{max-width:100%;height:auto}.bqs-visual .quote{text-align:left;line-height:1.6;padding:14px;background:var(--bq-soft);border-radius:10px}.bqs-visual .itemcard{font-family:var(--bq-heading);font-size:24px;padding:14px;background:var(--bq-soft);border-radius:10px}.bqs-visual .tablewrap{max-width:100%;overflow:auto}.bqs-visual .dt{width:100%;border-collapse:collapse;font-size:14px}.bqs-visual .dt th,.bqs-visual .dt td{padding:7px;border:1px solid var(--bq-line)}.bqs-visual .dt .num{text-align:right;font-variant-numeric:tabular-nums}.bqs-options{display:grid;gap:9px}.bqs-options-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.bqs-option{justify-content:start;text-align:left;min-height:52px}.bqs-option[aria-pressed=true]{outline:2px solid var(--bq-accent);background:var(--bq-soft)}.bqs-option>svg{margin:auto}`;
