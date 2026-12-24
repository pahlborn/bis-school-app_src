// Zuordnung der Labor-Themen zu Big-Quest-Quests, Vorschlag für BQ 2.0 (Lernlabor = Vorstufe). Ändert BQ nicht.
// quests: vorhandene BQ-Quests (key wie in WORLDS, Name kommt aus dem Bestand) und neue Vorschläge (neu:true).
// themen: areaKey ohne „source:“ → Quest; auch = zweite denkbare Quest.
export const ZUORDNUNG={
 quests:[
  {key:'numbers'},{key:'round'},{key:'combos'},{key:'wordprob'},{key:'detective'},{key:'times'},{key:'fractions'},{key:'area'},{key:'elapsed'},{key:'mass'},{key:'units'},{key:'graphs'},
  {key:'neu:written',neu:true,name:'Add & Subtract',why:{de:'Schriftliches Plus und Minus übt in BQ noch keine Quest.',en:'No BQ quest practices written addition and subtraction yet.'}},
  {key:'neu:money',neu:true,name:'Money',why:{de:'Mit Münzen bezahlen und wechseln übt in BQ noch keine Quest.',en:'No BQ quest practices paying with coins and making change yet.'}},
  {key:'neu:patterns',neu:true,name:'Patterns & Equations',why:{de:'Muster und Gleichungen haben in BQ keine eigene Quest. Nur zu zwei Aufgabenarten gibt es dort ähnliche Fragen.',en:'BQ has no quest for patterns and equations. It has similar questions for only two of these task types.'}},
  {key:'neu:shapes',neu:true,name:'Shapes & Solids',why:{de:'Formen, Körper, Winkel und Symmetrie fehlen in BQ.',en:'Shapes, solids, angles, and symmetry are missing in BQ.'}},
  {key:'neu:maps',neu:true,name:'Maps & Moves',why:{de:'Karten, Wege und Bewegungen im Raster fehlen in BQ.',en:'Maps, routes, and moves on a grid are missing in BQ.'}},
  {key:'neu:coding',neu:true,name:'Coding',why:{de:'Programmieren fehlt in BQ.',en:'Coding is missing in BQ.'}},
  {key:'neu:chance',neu:true,name:'Chance',why:{de:'Zufall und Wahrscheinlichkeit fehlen in BQ.',en:'Chance and probability are missing in BQ.'}},
  {key:'offen',offen:true,name:{de:'Noch ohne Quest',en:'No quest yet'},why:{de:'Hier geht es um ein ganzes Vorhaben mit Planen, Ausprobieren und Verbessern. Das passt zu keiner einzelnen Quest.',en:'This is a whole project with planning, testing, and improving. It does not fit any single quest.'}}
 ],
 themen:{
  'Numerik/Zahlen':{quest:'numbers'},'Numerik/Stellenwert':{quest:'numbers',auch:'combos'},'Numerik/Gerade und ungerade':{quest:'numbers'},'Numerik/Zahlenstrahl':{quest:'numbers',auch:'neu:written'},'Geometrie und Messen/Uhr':{quest:'numbers',auch:'elapsed'},
  'Numerik/Runden':{quest:'round'},'Numerik/Rechenergebnisse schätzen':{quest:'round',auch:'wordprob'},
  'Numerik/Kopfrechnen':{quest:'combos',auch:'numbers'},'Numerik/Rechenwege':{quest:'combos',auch:'numbers'},'Numerik/Zahlenbeziehungen':{quest:'combos',auch:'wordprob'},
  'Numerik/Schriftliches Rechnen':{quest:'neu:written'},
  'Numerik/Einmaleins':{quest:'times'},'Numerik/Multiplikation':{quest:'times'},'Numerik/Division':{quest:'times',auch:'fractions'},'Numerik/Verhältnisse':{quest:'times'},
  'Numerik/Sachaufgaben':{quest:'wordprob'},'Numerik/Brüche':{quest:'fractions'},
  'Geld/Geldwerte':{quest:'neu:money'},'Geld/Zahlen im Alltag':{quest:'neu:money',auch:'round'},'Geld/Einkaufen':{quest:'neu:money',auch:'wordprob'},
  'Muster/Muster erkennen':{quest:'neu:patterns'},'Muster/Muster darstellen':{quest:'neu:patterns'},'Muster/Zahlenmuster':{quest:'neu:patterns',auch:'times'},'Muster/Wertetabellen':{quest:'neu:patterns'},'Muster/Muster begründen':{quest:'neu:patterns'},'Muster/Zahlenbeziehungen':{quest:'neu:patterns'},'Muster/Gleichungen':{quest:'neu:patterns',auch:'combos'},'Muster/Variable Größen':{quest:'neu:patterns'},
  'Daten und Logik/Coding':{quest:'neu:coding'},'Daten und Logik/Modellieren':{quest:'offen'},
  'Geometrie und Messen/Längen':{quest:'units'},'Geometrie und Messen/Messprinzipien':{quest:'units'},
  'Geometrie und Messen/Umfang':{quest:'area'},'Geometrie und Messen/Fläche':{quest:'area'},
  'Geometrie und Messen/Fassungsvermögen':{quest:'mass',auch:'units'},'Geometrie und Messen/Masse':{quest:'mass',auch:'units'},
  'Geometrie und Messen/Zeitdauer':{quest:'elapsed'},
  'Geometrie und Messen/Volumen':{quest:'neu:shapes',auch:'area'},'Geometrie und Messen/Formen':{quest:'neu:shapes'},'Geometrie und Messen/Körper':{quest:'neu:shapes'},'Geometrie und Messen/Winkel':{quest:'neu:shapes'},'Geometrie und Messen/Symmetrie':{quest:'neu:shapes'},
  'Geometrie und Messen/Bewegungen':{quest:'neu:maps',auch:'neu:shapes'},'Geometrie und Messen/Raster und Karten':{quest:'neu:maps'},'Geometrie und Messen/Wege':{quest:'neu:maps',auch:'neu:coding'},
  'Daten und Logik/Daten sammeln':{quest:'graphs',auch:'detective'},'Daten und Logik/Daten ordnen':{quest:'graphs'},'Daten und Logik/Diagramme':{quest:'graphs'},'Daten und Logik/Daten auswerten':{quest:'graphs',auch:'detective'},
  'Daten und Logik/Logikdiagramme':{quest:'detective'},'Daten und Logik/Mittelwert und Modalwert':{quest:'detective',auch:'graphs'},'Daten und Logik/Daten vergleichen':{quest:'detective',auch:'graphs'},
  'Daten und Logik/Zufall':{quest:'neu:chance'}
 },
 texte:{
  de:{open:'Übersicht',title:'Was gehört wohin?',close:'Übersicht schließen',here:'Du bist hier',
   subject:'Fach',section:'Bereich',quest:'Quest',topic:'Thema',type:'Aufgabenart',group:'Gruppe',studio:'Studio',example:'Beispiel',way:'Weg',
   subjectIs:'wie in der Schule',sectionIs:'großer Teil von Mathe, nur im Labor',questIs:'die Karte, auf die das Kind in Big Quest tippt; in Elterntexten dort auch „Thema“ genannt',topicIs:'kleiner Teil eines Bereichs, nur im Labor',typeIs:'was das Kind lernt oder tut',groupIs:'Fragen aus derselben Vorlage in Big Quest',studioIs:'freie Tätigkeit ohne richtig oder falsch',exampleIs:'eine Aufgabe mit festen Zahlen',wayIs:'wie das Kind sie löst',
   of:'{n} von {total}',noWay:'noch keiner gewählt',list:'Alle Zuordnungen',intro:'Vorschlag für Big Quest 2.0. Tippe auf eine Aufgabenart, um sie zu öffnen.',
   sum:'{topics} Themen: {have} passen zu Quests aus Big Quest, {fresh} brauchen eine neue Quest, {open} noch offen.',
   byQuest:'Nach Quest',bySection:'Nach Bereich',viewLabel:'Liste ordnen',
   tagHave:'in Big Quest',tagPreview:'in Big Quest, Vorschau',tagNew:'neu, Vorschlag',tagOpen:'offen',
   counts:'{topics} · {types}',topicOne:'1 Thema',topicMany:'{n} Themen',typeOne:'1 Aufgabenart',typeMany:'{n} Aufgabenarten',
   also:'Ginge auch: {q}',inSubject:'Steht in Big Quest unter {s}.',similar:'ähnlich in Big Quest',fresh:'neu',ways:'Wege',wayOne:'Weg',
   rest:'Diese Liste zeigt nur die 129 Mathe-Aufgabenarten nach Oxford und Ontario. Alles aus Big Quest findest du über „Andere Aufgabe wählen“.',
   legend:'„ähnlich in Big Quest“ heißt: Dort gibt es schon Fragen zum selben Lernschritt, oft leichter oder nur zum Auswählen.'},
  en:{open:'Overview',title:'What belongs where?',close:'Close overview',here:'You are here',
   subject:'Subject',section:'Area',quest:'Quest',topic:'Topic',type:'Task type',group:'Group',studio:'Studio',example:'Example',way:'Way',
   subjectIs:'as at school',sectionIs:'a big part of math, only in the lab',questIs:'the card a child taps in Big Quest; parent texts there also call it a “topic”',topicIs:'a small part of an area, only in the lab',typeIs:'what the child learns or does',groupIs:'questions made from the same template in Big Quest',studioIs:'an open activity with no right or wrong',exampleIs:'one task with fixed numbers',wayIs:'how the child solves it',
   of:'{n} of {total}',noWay:'none chosen yet',list:'All assignments',intro:'A proposal for Big Quest 2.0. Tap a task type to open it.',
   sum:'{topics} topics: {have} fit quests in Big Quest, {fresh} need a new quest, {open} still open.',
   byQuest:'By quest',bySection:'By area',viewLabel:'Sort the list',
   tagHave:'in Big Quest',tagPreview:'in Big Quest, preview',tagNew:'new, proposed',tagOpen:'open',
   counts:'{topics} · {types}',topicOne:'1 topic',topicMany:'{n} topics',typeOne:'1 task type',typeMany:'{n} task types',
   also:'Could also go in: {q}',inSubject:'Listed under {s} in Big Quest.',similar:'similar in Big Quest',fresh:'new',ways:'Ways',wayOne:'Way',
   rest:'This list shows only the 129 math task types based on Oxford and Ontario. Find everything from Big Quest under “Choose another task.”',
   legend:'“Similar in Big Quest” means it already has questions on the same learning step, often easier or multiple choice only.'}
 }
};
export const ZUORDNUNG_STYLE=`
.ll2-header-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#ll2-map{position:fixed;inset-block:0;inset-inline-end:0;z-index:20;width:min(400px,100%);overflow-y:auto;overscroll-behavior:contain;background:var(--bq-surface);border-inline-start:1px solid var(--bq-line);box-shadow:0 0 24px rgb(27 35 51 / .18);padding:0 16px 24px;font-size:15px;line-height:1.4}
.ll2-map-head{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--bq-surface);padding:12px 0;border-bottom:1px solid var(--bq-line)}
#ll2-map h2{font-size:21px;margin:0}#ll2-map h3{font-size:17px;margin:18px 0 8px}#ll2-map h4{font-size:15px;margin:0}#ll2-map p{margin:0}
#ll2-map small{font-size:13px;color:var(--bq-muted)}
.ll2-map-here{margin:0;display:grid;background:var(--bq-soft);border-radius:12px;padding:4px 12px}
.ll2-map-here>div{display:grid;grid-template-columns:92px minmax(0,1fr);gap:8px;padding:7px 0}.ll2-map-here>div+div{border-top:1px solid var(--bq-line)}
.ll2-map-here dt{font-weight:800}.ll2-map-here dd{margin:0;display:grid;gap:1px;overflow-wrap:anywhere}
.ll2-map-list{display:grid;gap:8px;margin-top:10px}.ll2-map-intro{display:grid;gap:6px;margin-bottom:10px!important}
.ll2-map-group{border:1px solid var(--bq-line);border-radius:12px}.ll2-map-group>summary{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;align-items:center;min-height:48px;padding:8px 36px 8px 12px;cursor:pointer;list-style:none}.ll2-map-group>summary::after{content:'▾';position:absolute;inset-inline-end:13px;top:50%;transform:translateY(-50%) rotate(-90deg);color:var(--bq-accent)}.ll2-map-group[open]>summary::after{transform:translateY(-50%)}
.ll2-map-group>summary::-webkit-details-marker{display:none}.ll2-map-group>summary small{grid-column:1/-1}.ll2-map-group[open]>summary{border-bottom:1px solid var(--bq-line)}
.ll2-map-body{display:grid;gap:14px;padding:10px 12px 14px}
.ll2-map-tag{display:inline-block;border-radius:999px;padding:2px 9px;font-size:13px;font-weight:800;background:var(--bq-success-bg);color:var(--bq-success);white-space:nowrap}
.ll2-map-tag[data-kind="new"]{background:var(--bq-new-bg);color:var(--bq-new)}.ll2-map-tag[data-kind="open"]{background:var(--bq-warning-bg);color:var(--bq-warning)}
.ll2-map-topic{display:grid;gap:4px}.ll2-map-topic ul{list-style:none;margin:2px 0 0;padding:0;display:grid;gap:5px}
.ll2-map-type{display:grid;gap:1px;width:100%;min-height:44px;text-align:start;border:1px solid var(--bq-line);border-radius:9px;background:var(--bq-surface);color:var(--bq-ink);padding:7px 10px;cursor:pointer}
.ll2-map-type strong{font-weight:800}.ll2-map-type[aria-current="true"]{border:2px solid var(--bq-accent);background:var(--bq-soft)}
.ll2-map-type:focus-visible,.ll2-map-group>summary:focus-visible{outline:3px solid var(--bq-focus);outline-offset:2px}
@media(min-width:1040px){body.ll2-map-open{padding-inline-end:418px}#ll2-map{box-shadow:none}}
@media(min-width:1040px) and (max-width:1439px){body.ll2-map-open .ll2-layout[data-comparing="true"] .ll2-ways{grid-template-columns:minmax(0,1fr)}}
@media print{#ll2-map,.ll2-header-tools{display:none!important}body.ll2-map-open{padding-inline-end:0}}
`;
// Eigenes Element neben #ll2-root: Neuzeichnen der Aufgabe verändert Rollstand und offene Gruppen nicht.
export function createZuordnung({DATA,registry,select}){
 const M=DATA.mapping,panel=document.createElement('aside'),wide=()=>matchMedia('(min-width:1040px)').matches;
 panel.id='ll2-map';panel.hidden=true;panel.setAttribute('aria-labelledby','ll2-map-title');document.body.append(panel);
 const lab=DATA.types.filter(t=>t.kind==='curriculum'),stock=DATA.types.filter(t=>t.kind==='bq'),similar=new Set(Object.values(DATA.bqG3Links).flat().map(l=>l.typeId));
 const quests=new Map(M.quests.map(q=>{const own=stock.find(t=>t.areaKey==='bq:'+q.key);return [q.key,own?{...q,name:own.area,subject:own.subject,preview:own.bqStatus==='preview'}:q];}));
 const topicOf=t=>M.themen[t.areaKey.replace(/^source:/,'')],ways=new Map(),opened=new Set();
 let ctx=null,view='quest',drawn='';
 const esc=s=>ctx.esc(s),fill=(s,v)=>s.replace(/\{(\w+)\}/g,(m,k)=>v[k]??m),many=(T,k,n)=>n===1?T[k+'One']:fill(T[k+'Many'],{n});
 const name=q=>ctx.local(q.name),tag=(q,T)=>`<span class='ll2-map-tag' data-kind='${q.neu?'new':q.offen?'open':'have'}'>${esc(q.neu?T.tagNew:q.offen?T.tagOpen:q.preview?T.tagPreview:T.tagHave)}</span>`;
 function wayNames(t){
  const key=ctx.language+t.id;if(!ways.has(key)){const task=registry.model.generate(t.id,0);ways.set(key,task.routes.map(r=>ctx.R.routeLabel(task,r)));}
  return ways.get(key);
 }
 function hereView(T){
  const {meta:t,record:r,variant}=ctx,parts=ctx.areaParts(t),subject=DATA.subjects.find(s=>s.key===t.subject)?.name,row=(k,value,extra='')=>`<div><dt>${esc(T[k])}</dt><dd><strong>${esc(value)}</strong>${extra}<small>${esc(T[k+'Is'])}</small></dd></div>`;
  const rows=[row('subject',subject)];
  if(t.kind==='curriculum'){const q=quests.get(topicOf(t).quest);rows.push(row('quest',name(q),`<span>${tag(q,T)}</span>`),row('section',parts.group),row('topic',parts.label),row('type',ctx.title(t)));}
  else if(t.kind==='studio')rows.push(row('studio',ctx.title(t)));
  else rows.push(row('quest',ctx.local(t.area)),row('group',ctx.title(t)));
  if(t.kind!=='studio'&&r){
   const n=r.task.routes.indexOf(r.route),total=r.task.routes.length;
   rows.push(row('example',fill(T.of,{n:variant+1,total:t.exampleCount||1})),row('way',r.route?ctx.R.routeLabel(r.task,r.route):T.noWay,r.route&&total>1?`<span>${esc(fill(T.of,{n:n+1,total}))}</span>`:''));
  }
  return `<h3>${esc(T.here)}</h3><dl class='ll2-map-here'>${rows.join('')}</dl>`;
 }
 function topicView(list,T){
  const t=list[0],m=topicOf(t),parts=ctx.areaParts(t),q=quests.get(m.quest);
  return `<section class='ll2-map-topic'><h4>${esc(parts.label)}</h4>${view==='quest'?`<small>${esc(T.section)}: ${esc(parts.group)}</small>`:`<span>${esc(q.offen?name(q):T.quest+': '+name(q))} ${tag(q,T)}</span>`}${m.auch?`<small>${esc(fill(T.also,{q:name(quests.get(m.auch))}))}</small>`:''}<ul>${list.map(x=>{const w=wayNames(x);return `<li><button type='button' class='ll2-map-type' data-map-type='${esc(x.id)}' aria-current='${x.id===ctx.meta.id}'><strong>${esc(ctx.title(x))}</strong><small>${esc(w.length>1?T.ways:T.wayOne)}: ${w.map(esc).join(' · ')}</small><small>${esc(similar.has(x.id)?T.similar:T.fresh)}</small></button></li>`;}).join('')}</ul></section>`;
 }
 function listView(T){
  const topics=new Map();lab.forEach(t=>{if(!topics.has(t.areaKey))topics.set(t.areaKey,[]);topics.get(t.areaKey).push(t);});
  const all=[...topics.values()],kind=list=>quests.get(topicOf(list[0]).quest),groups=view==='quest'
   ?[...quests.values()].map(q=>({key:q.key,q,title:name(q),lists:all.filter(l=>kind(l)===q)}))
   :[...new Set(all.map(l=>ctx.areaParts(l[0]).group))].map(g=>({key:'s:'+all.find(l=>ctx.areaParts(l[0]).group===g)[0].areaKey.split('/')[0],title:g,lists:all.filter(l=>ctx.areaParts(l[0]).group===g)}));
  const count=f=>all.filter(l=>f(kind(l))).length;
  return `<h3>${esc(T.list)}</h3><div class='ll2-map-intro'><p>${esc(T.intro)}</p><p><strong>${esc(fill(T.sum,{topics:all.length,have:count(q=>!q.neu&&!q.offen),fresh:count(q=>q.neu),open:count(q=>q.offen)}))}</strong></p></div><div class='bq-segments' role='group' aria-label='${esc(T.viewLabel)}'>${['quest','section'].map(v=>`<button type='button' class='bq-button' data-map-view='${v}' aria-pressed='${view===v}'>${esc(v==='quest'?T.byQuest:T.bySection)}</button>`).join('')}</div>
  <div class='ll2-map-list'>${groups.map(g=>{const subject=g.q?.subject&&g.q.subject!=='maths'?DATA.subjects.find(s=>s.key===g.q.subject).name:'',why=[g.q?.why?ctx.local(g.q.why):'',subject?fill(T.inSubject,{s:subject}):''].filter(Boolean).join(' ');
   return `<details class='ll2-map-group' data-map-group='${esc(g.key)}' ${opened.has(g.key)?'open':''}><summary><strong>${esc(g.title)}</strong>${g.q?tag(g.q,T):''}<small>${esc(fill(T.counts,{topics:many(T,'topic',g.lists.length),types:many(T,'type',g.lists.flat().length)}))}</small></summary><div class='ll2-map-body'>${why?`<p>${esc(why)}</p>`:''}${g.lists.map(l=>topicView(l,T)).join('')}</div></details>`;}).join('')}</div><p style='margin-top:12px'><small>${esc(T.legend)}</small></p><p style='margin-top:8px'><small>${esc(T.rest)}</small></p>`;
 }
 function draw(){
  if(panel.hidden||!ctx)return;const T=M.texte[ctx.language],key=ctx.language+view;
  if(drawn!==key){
   const top=panel.scrollTop;panel.innerHTML=`<div class='ll2-map-head'><h2 id='ll2-map-title' tabindex='-1'>${esc(T.title)}</h2><button type='button' class='bq-button bq-button--secondary' data-map-close aria-label='${esc(T.close)}'>✕</button></div><section id='ll2-map-here'></section><section id='ll2-map-all'>${listView(T)}</section>`;
   drawn=key;panel.scrollTop=top;
  }
  panel.querySelector('#ll2-map-here').innerHTML=hereView(T);
  panel.querySelectorAll('[data-map-type]').forEach(b=>b.setAttribute('aria-current',String(b.dataset.mapType===ctx.meta.id)));
 }
 function openCurrent(){if(ctx.meta.kind==='curriculum'){opened.clear();opened.add(topicOf(ctx.meta).quest);opened.add('s:'+ctx.meta.areaKey.split('/')[0]);}}
 function toggle(show=panel.hidden){
  if(show===!panel.hidden)return;
  if(show){openCurrent();drawn='';}
  panel.hidden=!show;document.body.classList.toggle('ll2-map-open',show);document.getElementById('open-map')?.setAttribute('aria-expanded',String(show));
  if(show){draw();panel.scrollTop=0;panel.querySelector('#ll2-map-title').focus({preventScroll:true});}else document.getElementById('open-map')?.focus({preventScroll:true});
 }
 panel.addEventListener('click',e=>{
  const type=e.target.closest('[data-map-type]'),v=e.target.closest('[data-map-view]');
  if(e.target.closest('[data-map-close]'))toggle(false);
  else if(v){view=v.dataset.mapView;const top=v.getBoundingClientRect().top;draw();const again=panel.querySelector(`[data-map-view="${view}"]`);panel.scrollTop+=again.getBoundingClientRect().top-top;again.focus({preventScroll:true});}
  else if(type){if(!wide())toggle(false);select(type.dataset.mapType);}
 });
 panel.addEventListener('toggle',e=>{const k=e.target.dataset?.mapGroup;if(k&&e.target.isConnected)e.target.open?opened.add(k):opened.delete(k);},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden&&panel.contains(document.activeElement))toggle(false);});
 return {toggle,update(next){ctx=next;draw();},button:language=>`<button type='button' class='bq-button bq-button--secondary bq-button--small' id='open-map' data-action='map' aria-expanded='${!panel.hidden}' aria-controls='ll2-map'>${M.texte[language].open}</button>`};
}
