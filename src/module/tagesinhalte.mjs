// Canonical JSON is embedded by the existing single-file module build.
// These placeholders are resolved from docs/inhalte, never fetched at runtime.
export const DAILY_WORD_DATA=/*BQ_JSON:DAILY_WORD_DATA*/null;
export const DAILY_EXPLAIN_DATA=/*BQ_JSON:DAILY_EXPLAIN_DATA*/null;
export function dailyContent(items,day){
  const year=String(day).slice(0,4),ordinal=Math.floor((Date.parse(day+'T00:00:00Z')-Date.parse(year+'-01-01T00:00:00Z'))/864e5);
  return Array.isArray(items)&&items.length&&Number.isFinite(ordinal)?items[((ordinal%items.length)+items.length)%items.length]:null;
}

export const DAILY_TEXT={
 en:{word:'Word of the Day',open:'Explore today’s word',close:'Close',prompt:'What does this word mean?',correct:'Yes!',try:'Here is what it means:',example:'In a sentence',invitation:'A little word to explore.',explain:'Explain it to me',
  status:'In development',
  discover:'What do you wonder about? Explore on your own or with your family.',
  tip:'A place to start',
  idea:'What’s your guess? Think of a way to try it out or a place to look it up.',
  goal:name=>`The daily question invites you and ${name||'your child'} to get curious and explore together.`,
  conversation:name=>`“What comes to mind?” Give ${name?name+' time to share their ideas':'your child time to share ideas'}, then follow up on one that sparks your curiosity, too.`
 },
 de:{word:'Word of the Day',open:'Das heutige Wort entdecken',close:'Schließen',prompt:'Was bedeutet dieses Wort?',correct:'Ja!',try:'Das bedeutet es:',example:'In einem Satz',invitation:'Ein kleines Wort zum Entdecken.',explain:'Explain it to me',
  status:'In Entwicklung',
  discover:'Was möchtest du herausfinden? Geh auf Entdeckungsreise – allein oder mit deinen Eltern.',
  tip:'Eine Idee zum Start',
  idea:'Was vermutest du? Überlege, wie du deine Idee ausprobieren oder wo du nachschauen könntest.',
  goal:name=>{
   const curiosity=!name?'die Neugier Ihres Kindes':/\p{L}$/u.test(name)?name+(/[sßxz]$/i.test(name)?'’':'s')+' Neugier':'die Neugier von '+name;
   return `Die Tagesfrage soll ${curiosity} wecken und Sie beide zum gemeinsamen Entdecken einladen.`;
  },
  conversation:name=>`„Was fällt dir dazu ein?“ Lassen Sie ${name||'Ihr Kind'} erzählen und greifen Sie eine Idee auf, die Sie beide neugierig macht.`
 }
};
export function createDailyContentUI({day,language,parentLanguage,canParentRead,canChildRead,explainEnabled,childName,feedbackHTML,bindFeedback,escape:esc}){
 function wordHTML(id='dailyWord'){const T=DAILY_TEXT[language()];return `<section class="pcard" id="${id}"><h2>${T.word}</h2><p class="small">${T.invitation}</p><button type="button" class="btn small" data-open-word>${T.open}</button><div data-word-body hidden></div></section>`;}
 function bindWord(root){
  root.querySelectorAll('[data-open-word]').forEach(button=>button.addEventListener('click',()=>{
   const lang=language(),T=DAILY_TEXT[lang],w=dailyContent(DAILY_WORD_DATA.items,day()),box=button.parentElement.querySelector('[data-word-body]');
   if(!box.hidden){box.hidden=true;button.textContent=T.open;return;}
   button.textContent=T.close;box.hidden=false;
   box.innerHTML=`<h3 lang="en">${esc(w.word)}</h3><p>${T.prompt}</p><div class="word-options">${w.options.map((option,i)=>`<button type="button" class="btn small" data-word-option="${i}" lang="en">${esc(option)}</button>`).join('')}</div><div data-word-answer></div>${feedbackHTML('word',String(w.day),lang)}`;
   box.querySelectorAll('[data-word-option]').forEach(answer=>answer.addEventListener('click',()=>{
    box.querySelector('[data-word-answer]').innerHTML=`<p>${Number(answer.dataset.wordOption)===w.answer?T.correct:T.try} <b lang="en">${esc(w.options[w.answer])}</b></p><p>${T.example}: <span lang="en">${esc(w.example)}</span></p>`;
    box.querySelectorAll('[data-word-option]').forEach(b=>b.disabled=true);
   }));bindFeedback(box);
  }));
 }
 function explainQuestion(child,date){
  if(!(child?canChildRead():canParentRead())||!explainEnabled())return '';
  return dailyContent(DAILY_EXPLAIN_DATA.items,date)?.question||'';
 }
 function explainHTML(child=false){
  const date=day(),question=explainQuestion(child,date);
  if(!question)return '';
  const lang=child?language():parentLanguage(),T=DAILY_TEXT[lang],name=child?'':childName();
  return `<section class="bq-card bq-stack pcard daily-explain" id="${child?'dailyExplain':'pDailyExplain'}" lang="${lang==='en'?'en-US':'de'}" data-day="${date}">
   <div class="daily-explain-head"><h2>${child?'<span aria-hidden="true">🧭</span> ':'4 · '}${T.explain}</h2><span class="daily-explain-status">${T.status}</span></div>
   ${child?'':`<p class="bq-muted">${esc(T.goal(name))}</p>`}
   <div class="bq-explain-box"><strong lang="en">${esc(question)}</strong></div>
   ${child?`<p>${T.discover}</p><details><summary>${T.tip}</summary><p>${T.idea}</p></details>`:`<p>${esc(T.conversation(name))}</p>`}
  </section>`;
 }
 return{wordHTML,bindWord,explainHTML,explainQuestion};
}
