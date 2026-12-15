// Voluntary content choices, never task ratings or learning evidence.
export function contentVoteState(votes,rejected,vote){
  const next={...(votes&&typeof votes==='object'&&!Array.isArray(votes)?votes:{})};
  // JSON preserves insertion order for these prefixed keys. Only a change
  // moves the item, both on this device and on replay of content_vote.
  const key=vote.kind+':'+vote.item;
  if(next[key]?.value!==vote.value){
    delete next[key];
    next[key]={kind:vote.kind,item:vote.item,value:vote.value};
  }
  let banned=Array.isArray(rejected)?rejected.slice():[];
  if(vote.kind==='joke'){
    if(vote.value==='down'&&!banned.includes(vote.item))banned.push(vote.item);
    if(vote.value==='up')banned=banned.filter(id=>id!==vote.item);
  }
  return{votes:next,rejected:banned};
}
export const FEEDBACK_TEXT={
 en:{up:'I like this',down:'Not for me',optional:'Your choice',hide:'👎 means this joke will not be shown again.',hidden:'This joke will not be shown again.',heading:name=>name?`What ${name} likes and dislikes`:'Ratings',
    recent:'The six most recent ratings are shown here.',empty:'There are no ratings to show yet.',liked:'Liked',disliked:'Disliked',
    kinds:{joke:'Joke',story:'Pisolala',word:'Word of the Day'},none:'There is no joke to show here. You can choose something else.'},
 de:{up:'Das gefällt mir',down:'Nicht so meins',optional:'Deine Wahl',hide:'Mit 👎 wird dieser Witz nicht noch einmal gezeigt.',hidden:'Dieser Witz wird nicht noch einmal gezeigt.',heading:name=>name?`Was ${name} gefällt – und was nicht`:'Bewertungen',
    recent:'Hier sehen Sie die letzten sechs Bewertungen.',empty:'Hier sind noch keine Bewertungen zu sehen.',liked:'Gefällt',disliked:'Gefällt nicht',
    kinds:{joke:'Witz',story:'Pisolala',word:'Word of the Day'},none:'Hier gibt es gerade keinen Witz. Du kannst etwas anderes wählen.'}
};

export function createContentFeedbackUI({store,eventHook,canVote,language,parentLanguage,canParentRead,visible=()=>true,jokes,stories,words,escape:esc}){
 const rejected=()=>{const v=store.get('jokeRejected',[]);return Array.isArray(v)?v:[];};
 function html(kind,item,lang=language(),thanks=false){
  if(!canVote()||!visible(kind))return '';
  const T=FEEDBACK_TEXT[lang],vote=store.get('contentFeedback',{})[kind+':'+item],hidden=kind==='joke'&&rejected().includes(item);
  return `<div class="content-feedback"><span class="small">${T.optional}</span> ${['up','down'].map(value=>`<button type="button" class="btn small${vote?.value===value?' primary':''}" data-content-vote="${value}" data-content-kind="${kind}" data-content-item="${esc(item).replace(/"/g,'&quot;')}" aria-label="${value==='up'?T.up:T.down}" aria-pressed="${vote?.value===value}">${value==='up'?'👍':'👎'}</button>`).join('')}<span role="status">${thanks?'Thanks!':''}</span>${kind==='joke'?`<p class="small">${hidden?T.hidden:T.hide}</p>`:''}</div>`;
 }
 function bind(root){
  root.querySelectorAll('[data-content-vote]').forEach(button=>{if(button.dataset.contentBound)return;button.dataset.contentBound='1';button.addEventListener('click',()=>{
   if(!canVote()||!visible(button.dataset.contentKind))return;
   const payload={kind:button.dataset.contentKind,item:button.dataset.contentItem,value:button.dataset.contentVote},votes=store.get('contentFeedback',{});
   if(votes[payload.kind+':'+payload.item]?.value===payload.value)return;
   const next=contentVoteState(votes,store.get('jokeRejected',[]),payload);store.set('contentFeedback',next.votes);store.set('jokeRejected',next.rejected);eventHook('content_vote',payload);
   button.closest('.content-feedback').outerHTML=html(payload.kind,payload.item,language(),true);bind(root);const status=root.querySelector('.content-feedback [role="status"]');if(status)globalThis.setTimeout(()=>{if(status.textContent==='Thanks!')status.textContent='';},4000);
  });});
 }
 function parentHTML(firstName=''){
  if(!canParentRead()||!['joke','story','word'].some(visible))return '';
  const lang=parentLanguage(),T=FEEDBACK_TEXT[lang];
  const label=v=>v.kind==='joke'?jokes.find(j=>j.id===v.item)?.q
    :v.kind==='story'?stories.find(s=>s.id===v.item)?.title[lang]
    :words.find(w=>String(w.day)===v.item)?.word;
  // Undated legacy exclusions still affect joke selection. They have no
  // position among recent votes. Filter before taking six, never trim storage.
  const rows=[];
  for(const v of Object.values(store.get('contentFeedback',{})).reverse()){
    if(!v||!Object.hasOwn(T.kinds,v.kind)||!visible(v.kind)||!['up','down'].includes(v.value))continue;
    const title=label(v);
    if(!title)continue;
    const up=v.value==='up',icon={story:'🌙',joke:'😄',word:'📖'}[v.kind];
    rows.push(`<p class="bq-interest"><span role="img" aria-label="${up?T.liked:T.disliked}">${up?'👍':'👎'}</span> <span aria-hidden="true">${icon}</span> <span class="bq-interest-label">${T.kinds[v.kind]}</span> ${esc(title)}</p>`);
    if(rows.length===6)break;
  }
  const heading=T.heading(firstName.trim());
  return `<section class="pcard" id="pContentFeedback"><h2>3 · ${esc(heading)}</h2>${rows.length?`<p class="bq-muted">${T.recent}</p>${rows.join('')}`:`<p>${T.empty}</p>`}</section>`;
 }
 return{html,bind,parentHTML};
}
