window.bqL2_5614=(()=>{
"use strict";
/* Delivery 2: Evaluations, Settings, and additional focus states.
   All examples are static placeholder data; navigation and controls are local. */
const back5614=(ui,t,hash,meta='')=>'<div class="bq-row">'+ui.link(t,hash)+(meta?'<span class="bq-muted">'+meta+'</span>':'')+'</div>';
const shell5614=(n,ui,title,back,hash,body,meta='')=>'<div class="bq sg-preview bq-stack" data-bq-page="'+n+'">'+ui.parentHead(n)+back5614(ui,back,hash,meta)+'<h1>'+title+'</h1>'+body+'</div>';
const stepCards5614=()=>'<div class="bq-step-cards">'+[
 ['1 · Text holen','Text der Evaluation aus Toddle einfügen; auf dem iPad auch „Aus Toddle“.'],
 ['2 · Vor dem Senden prüfen','Namen ersetzt Big Quest selbst. Mit Ihrer Erlaubnis geht der Text an Claude.'],
 ['3 · Vorschau prüfen','Big Quest ordnet das Fach zu und zeigt jeden Standard mit Stufe und der Quest, die es übt.'],
 ['4 · Bestätigen','Erst jetzt wird gespeichert. Fokus und „Practice your skills“ passen sich an.']
].map(([title,body])=>'<section class="bq-step-card"><strong>'+title+'</strong><p>'+body+'</p></section>').join('')+'</div>';
const importCard5614=ui=>ui.card('','<div class="bq-row"><div><h2>Evaluation übernehmen</h2><p class="bq-muted">Zuletzt übernommen: 05.11. (Maths)</p></div>'+ui.link('Evaluation übernehmen','#seite-9','primary')+'</div>'+stepCards5614(),'bq-card--accent');
const settingsLink5614=(ui,title,desc,hash,action='Ändern')=>'<div class="bq-row"><p><strong>'+title+'</strong>'+desc+'</p>'+ui.link(action,hash)+'</div>';
const radio5614=(label,choices,selected)=>'<fieldset class="bq-radio-group"><legend>'+label+'</legend><div class="bq-actions">'+choices.map((choice,i)=>'<label class="bq-radio-option"><input type="radio" name="story-level" value="'+i+'"'+(i===selected?' checked':'')+'><span>'+choice+'</span></label>').join('')+'</div></fieldset>';
const settingSection5614=(title,body,open=true)=>'<details class="bq-disclosure bq-disclosure--flush"'+(open?' open':'')+'><summary>'+title+'</summary><div class="bq-disclosure__body">'+body+'</div></details>';
const focusRow5614=(ui,name,subject,pills,actions='')=>'<div class="bq-focus-row"><div><strong>'+name+'</strong><p class="bq-muted">'+subject+'</p></div><div class="bq-focus-details">'+pills+'</div>'+(actions?'<div class="bq-focus-actions">'+actions+'</div>':'')+'</div>';
const focusGroup5614=(title,rows,subtitle='')=>'<section class="bq-focus-group"><div class="bq-focus-heading"><span class="bq-mini-title">'+title+'</span>'+(subtitle?'<span class="bq-muted">'+subtitle+'</span>':'')+'</div>'+rows+'</section>';
const noEvaluation5614=ui=>'<div class="bq-row"><div><h2>Evaluations</h2><p class="bq-muted">Noch keine Evaluation übernommen.</p></div>'+ui.link('Evaluation übernehmen','#seite-9','primary')+'</div>';

const evalTextLink5614=(ui,text)=>ui.inlineLink(text,'#seite-2');
const countBadges5614=(ui,counts)=>'<div class="bq-actions">'+counts.map(([s,n])=>ui.badge(n+' × '+s.toUpperCase(),s+' bq-badge--assessment')).join('')+'</div>';
const evalSummary5614=(ui,name,date,counts,impact,kind,details,open,subject,recent,low)=>'<section class="bq-card" data-eval-subject="'+subject+'" data-eval-recent="'+recent+'" data-eval-low="'+low+'"><div class="bq-row"><div><h2>'+name+'</h2><p class="bq-muted">'+date+'</p></div>'+countBadges5614(ui,counts)+'</div><div class="bq-evaluation-impact bq-evaluation-impact--'+kind+'"><strong>Wirkt in Big Quest:</strong> '+impact+'</div><details class="bq-disclosure bq-disclosure--soft"'+(open?' open':'')+'><summary>Details</summary><div class="bq-disclosure__body">'+details+'</div></details></section>';
const detailBox5614=(t,body)=>'<div class="bq-detail-box"><h3 class="bq-mini-title">'+t+'</h3>'+body+'</div>';
const detailTable5614=(name,heading,rows)=>'<section><h4>'+name+'</h4><div class="bq-detail-table"><div></div><strong class="bq-table-label">'+heading+'</strong><strong class="bq-table-label">IN BIG QUEST</strong>'+rows.map(([text,status,result,kind])=>'<div>'+text+'</div><strong class="bq-detail-grade'+(kind?' bq-detail-grade--'+kind:'')+'">'+status+'</strong><div>'+result+'</div>').join('')+'</div></section>';
const opinionDetails5614=ui=>detailBox5614('FINAL REMARKS','<h4>Strengths</h4><p>• States the opinion clearly at the start and at the end.</p><p>• Gives several good reasons that matter to many people.</p><h4>Areas of Development</h4><p>• Make the examples more specific and personal. → <strong>Specific Examples</strong></p><p>• Use capital letters at the start of every sentence and check the punctuation. → <strong>Capital Letters &amp; Full Stops</strong></p>')+
 detailBox5614('LEARNING GOALS',detailTable5614('Learner Profile Attributes','EARLY YEARS',[
 ['Communicators','Independent (Ind.)','nur angezeigt'],
 ['Reflective','Observed (Obs.)','nur angezeigt']])+detailTable5614('Key Concept','EARLY YEARS',[['Perspective','Independent (Ind.)','nur angezeigt']])+detailTable5614('Standards','STUFE',[
 ['Thinking about the perspective of our audience helps us to communicate more effectively and appropriately.','Consolidating (C)','keine passende Quest','c'],
 ['Expresses thoughts, ideas and opinions and discusses them, respecting contributions from others','Meeting expectations (M)','Opinion Writing · nicht extra','m']
 ])+'<p class="bq-muted">Early Years: ES = Emerging with Support · Obs. = Observed · Ind. = Independent</p>')+
 '<div class="bq-detail-footer"><p class="bq-muted">Titel in Toddle: „G3 WWA 2026-27 Opinion Writing“ · abgegeben 30.09., bewertet 01.10.</p><div class="bq-actions">'+ui.btn('Korrigieren','secondary','data-demo-action')+ui.btn('Zurückziehen','secondary','data-demo-action')+'</div></div>';
const detailActions5614=ui=>'<div class="bq-actions">'+ui.btn('Korrigieren','secondary','data-demo-action')+ui.btn('Zurückziehen','secondary','data-demo-action')+'</div>';
const additionDetails5614=ui=>detailBox5614('LEARNING GOALS',detailTable5614('Standards','STUFE',[
 ['Selects appropriate mental and written strategies to solve real life addition problems to 9999, including two-step problems','Requires support (RS)','Word Problems · wird extra geübt','rs'],
 ['Uses place value to add and subtract 4-digit numbers','Consolidating (C)','Time &amp; Numbers · kommt danach dran','c'],
 ['Checks answers using estimation','Meeting expectations (M)','Rounding Road, Number Combinations · nicht extra','m']
 ]))+'<div class="bq-detail-footer"><p class="bq-muted">Titel in Toddle: „G3 2026-27 Mastering Addition &amp; Subtraction Milestone“</p><p><strong>Areas of Development (Lehrkraft):</strong> „Explore different ways to make the same number.“ → Number Combinations</p>'+detailActions5614(ui)+'</div>';
const forcesDetails5614=ui=>'<div class="bq-detail-box"><h4>Strengths</h4><p>• Plans a fair test and changes only one thing at a time.</p><h4>Areas of Development</h4><p>• Explain with the word “friction” why the car stops sooner on the carpet. → <strong>Forces &amp; Friction</strong></p>'+detailTable5614('Standards','STUFE',[
 ['Plans and carries out a fair test','Meeting expectations (M)','Forces &amp; Friction · nicht extra','m'],
 ['Uses scientific understanding to explain observations','Meeting expectations (M)','Forces &amp; Friction · nicht extra','m']
 ])+'</div>'+detailActions5614(ui);
const roundingDetails5614=()=>'<p>„Rounds whole numbers to 9999 to the nearest 10, 100 and 1000“ · Consolidating (C) → Rounding Road</p>';
const filterBar5614=ui=>'<div class="bq-filter-row" role="group" aria-label="Evaluations filtern"><label class="bq-inline-field">Fach<select class="bq-select" data-eval-filter="subject"><option value="all">Alle</option><option value="maths">Maths</option><option value="science">Science</option><option value="english">English</option><option value="deutsch">Deutsch</option><option value="library">Library &amp; Reading</option></select></label><label class="bq-inline-field">Zeitraum<select class="bq-select" data-eval-filter="period"><option value="school">Dieses Schuljahr</option><option value="recent">Letzte 8 Wochen</option><option value="all">Alle</option></select></label>'+ui.check('Nur mit C oder RS','false','data-eval-filter="low"')+'</div>';
function page5(ui){
 const cards=[
 evalSummary5614(ui,'Addition &amp; Subtraction Milestone','05.11. · Maths · 3 Standards',[['rs',1],['c',1],['m',1]],'Learning goal (RS) → '+evalTextLink5614(ui,'Word Problems')+', wird extra geübt · Areas of Development → '+evalTextLink5614(ui,'Number Combinations')+' · Learning goal (C) → '+evalTextLink5614(ui,'Time &amp; Numbers')+', kommt danach dran','warning',additionDetails5614(ui),false,'maths',true,true),
 evalSummary5614(ui,'Forces Investigation','28.10. · Science · How the world works (HTWW) · 2 Standards',[['m',2]],'Areas of Development → Forces &amp; Friction','area',forcesDetails5614(ui),false,'science',true,false),
 evalSummary5614(ui,'Rounding Check-in','12.10. · Maths · 1 Standard',[['c',1]],'Learning goal (C) → '+evalTextLink5614(ui,'Rounding Road')+' · <strong>gehalten – abgeschlossen</strong>','success',roundingDetails5614(),false,'maths',true,true),
 evalSummary5614(ui,'Opinion Writing','bewertet 01.10. · English · Where we are in place and time (WWA) · 2 Standards',[['c',1],['m',1]],'Areas of Development → Specific Examples, Capital Letters &amp; Full Stops · Learning goal „perspective of our audience“ (C) wird in Big Quest nicht geübt – Tipp dazu unter „So können Sie [Name] helfen“','area',opinionDetails5614(ui),true,'english',false,true)
 ].join('');
 return shell5614(5,ui,'Evaluations','‹ Evaluations &amp; Aufgabensteuerung','#seite-4',importCard5614(ui)+'<div class="bq-stack" data-eval-list>'+filterBar5614(ui)+cards+'<section class="bq-card bq-card--dashed" data-eval-subject="deutsch" data-eval-recent="true" data-eval-low="false"><strong>⏳ Awaiting evaluation</strong><p>20.11. · Deutsch · Anleitung schreiben – abgegeben, die Lehrkraft bewertet noch. Danach hier übernehmen.</p></section></div><p class="bq-muted">Welche Quest übt welchen Standard? '+ui.inlineLink('In der Hilfe ›','#seite-3')+'</p>','[Name]');
}
const settingToggle5614=(ui,name,desc,content='')=>'<div class="bq-setting-toggle"><div class="bq-row"><p><strong>'+name+'</strong> · <span class="bq-muted">'+desc+'</span></p>'+ui.sw(name,'true')+'</div>'+content+'</div>';
const settingsCard5614=(title,description,sections)=>'<section class="bq-card"><details class="bq-disclosure bq-disclosure--flush bq-disclosure--major" open><summary><span class="bq-major-title">'+title+'</span><span class="bq-muted">'+description+'</span></summary><div class="bq-disclosure__body">'+sections+'</div></details></section>';
const optional5614=(text)=>' <span class="bq-muted">'+text+'</span>';
function page6(ui){
 const personal=settingSection5614('Persönliche Einstellungen',
 settingsLink5614(ui,'Profil: ','[Name] [Nachname] · Geburtstag: 14. März · Emoji: 🦊','#seite-8')+
 settingsLink5614(ui,'Schule und Klasse: ','Jahrgangsstufe 3 · Klasse 3B','#seite-8')+
 '<p class="bq-muted">Nach der Jahrgangsstufe richten sich die Aufgaben.</p>');
 const extras=settingSection5614('Extras','<p class="bq-muted">Was [Name] neben den Aufgaben bekommt, meist zur Auswahl nach einer Runde mit Stern („Choose your treat“).</p>'+
 settingToggle5614(ui,'Pisolala-Geschichten','🌙 Pisolala','<div class="bq-inset">'+radio5614('So spannend dürfen sie höchstens sein:',['gemütlich','ein bisschen spannend','abenteuerlich'],1)+'<p class="bq-muted">Jede Stufe bleibt freundlich und geht gut aus.</p></div>')+
 settingToggle5614(ui,'Jokes','😄 Joke, auch zur Begrüßung')+
 settingToggle5614(ui,'Word of the Day','📖 ein neues englisches Wort')+
 settingToggle5614(ui,'Mystery Question','🔍 eine Frage zum Knobeln')+
 settingToggle5614(ui,'Explain it to me','eine Frage für ein Gespräch mit [Name], für Sie auf der Übersicht'));
 const calendar=settingSection5614('Kalender-Erinnerung'+optional5614('(freiwillig)'),'<p>Wochentage und Uhrzeit wählen, Kalenderdatei herunterladen. Die Erinnerung kommt aus Ihrem eigenen Kalender.</p>',false);
 const backup=settingSection5614('Sicherung &amp; Daten <span class="bq-warning-text">· noch nie gesichert</span>','<p><strong>Lernstand von [Name]:</strong> noch nie gesichert</p><div class="bq-actions">'+ui.btn('Jetzt sichern','primary','data-demo-action')+ui.btn('Zurückspielen','secondary','data-demo-action')+'</div><p class="bq-muted">Sichert Antworten, Sterne, Abzeichen, Übungsblätter, Einstellungen und Aufnahmen als Datei. '+ui.inlineLink('Mehr ›','#seite-11')+'</p>',false);
 const access=settingSection5614('Zugriff &amp; Freigaben'+optional5614('(nur mit Konto)'),'<div class="bq-row"><p>Bisher hat niemand Einblick.</p>'+ui.link('Freigabe erteilen','#seite-10','primary')+'</div><p class="bq-muted">Eine Lehrkraft oder der Admin sieht [Name] nur mit Ihrer Freigabe – befristet, nur lesend, jederzeit beendbar.</p>',false);
 const family=settingSection5614('Familie'+optional5614('(nur mit Konto)'),'<div class="bq-row"><p>Kind hinzufügen, zweiten Elternteil einladen</p>'+ui.link('Öffnen','#seite-7','text')+'</div>');
 const devices=settingSection5614('Meine Geräte'+optional5614('(nur mit Konto)'),'<div class="bq-row"><p>3 verbunden</p>'+ui.textButton('Weiteres Gerät verbinden')+'</div>',false);
 return shell5614(6,ui,'⚙️ Einstellungen','‹ Übersicht','#seite-1',settingsCard5614('Einstellungen für [Name]','gilt nur für dieses Kind',personal+extras+calendar+backup+access)+settingsCard5614('Einstellungen für die Familie','gilt für alle Kinder und Geräte',family+devices));
}
function page16(ui){
 const description=ui.card('','<p>Big Quest ist ein spielerisches Übungsangebot für Kinder im Grundschulalter. Es begleitet die Inhalte des Schuljahres und lädt ein, zwischendurch und überall freiwillig zu üben – ergänzend zum Unterricht und zu den Hausaufgaben, nie an ihrer Stelle.</p>');
 const principles=ui.card('Leitgedanken','<p>Be curious. Be brave. Keep growing.</p><p>Big Quest unterstützt Familien beim Üben. Die Entscheidungen bleiben bei Schule, Eltern und Kindern.</p><div>'+ui.textButton('Leitgedanken lesen ›')+'</div>');
 const version=ui.card('','<p><strong>Aufgaben für:</strong> Grade 3</p><p><strong>Version:</strong> 0.160.0 (Betaversion) · '+ui.inlineLink('Nach neuer Version suchen')+'</p>');
 const links='<div class="bq-about-links"><div class="bq-actions">'+['Datenschutz','Impressum','Hinweis zu Big Quest'].map(ui.textButton).join('')+ui.link('Daten exportieren und löschen ›','#seite-11','text')+'</div></div>';
 return '<div class="bq sg-preview bq-stack" data-bq-page="16">'+ui.parentHead(16)+'<div class="bq-row">'+ui.btn('‹ Zurück','secondary','data-styleguide-back')+'</div><h1>Über Big Quest</h1>'+description+principles+version+links+'</div>';
}

const sectionNumber5614=(n,title)=>'<div class="bq-numbered-heading"><strong>'+n+'</strong><span>'+title+'</span></div>';
const segment14=(ui,mode,id)=>'<div class="bq-segments" role="group" aria-label="Fokusmodus">'+ui.btn('Automatisch','secondary','data-state14-request="auto" data-state14-target="'+id+'" aria-pressed="'+(mode==='auto')+'"')+ui.btn('Manuell','secondary','data-state14-request="manual" data-state14-target="'+id+'" aria-pressed="'+(mode==='manual')+'"')+'</div>';
const focusHead14=(ui,mode,id)=>'<div class="bq-row"><div><h2>Practice your skills</h2><p class="bq-muted">8 Aufgaben je Runde · eine Einstellung für alle Fächer</p></div>'+segment14(ui,mode,id)+'</div>';
const autoBody14=ui=>'<div class="bq-empty bq-empty--compact">Noch keine Evaluation übernommen: Big Quest wählt den Fokus nach dem Übungsstand.</div>'+
 focusGroup5614('1 · Fokusthemen',[
 ['Word Problems','Maths','Übungsstand RS'],['Number Combinations','Maths','Übungsstand C'],['Opinion Writing','English','Übungsstand C'],['Time &amp; Numbers','Maths','noch nicht geübt']
 ].map(([n,s,p])=>focusRow5614(ui,n,s,ui.focusBadge(p))).join(''))+'<p class="bq-muted">Learning goals entstehen aus Evaluations. Sobald Sie eine übernehmen, erscheinen sie hier.</p>';
const manualBody14=ui=>focusGroup5614('1 · Fokusthemen',[
 ['Word Problems','Maths'],['Number Combinations','Maths'],['Opinion Writing','English']
 ].map(([n,s])=>focusRow5614(ui,n,s,ui.focusBadge('von Ihnen gewählt','done'))).join('')+'<p class="bq-muted">Ändern unter „Quests manuell auswählen“.</p>','· von Ihnen gewählt')+
 focusGroup5614('2 · Learning goals',[
 ['Word Problems','Maths'],['Time &amp; Numbers','Maths']
 ].map(([n,s])=>focusRow5614(ui,n,s,ui.focusBadge('Learning goal · pausiert'))).join('')+'<p class="bq-muted">Bei Manuell übt Big Quest Learning goals nicht extra. Ihr Stand bleibt gespeichert und läuft weiter, wenn Sie zurück auf Automatisch stellen.</p>');
const state14= (ui,mode,id,evalHead=false)=>ui.card('','<div class="bq-mode-stack" data-state14-box="'+id+'" data-state14-current="'+mode+'">'+(evalHead?noEvaluation5614(ui):'')+focusHead14(ui,mode,id)+'<div class="bq-stack" data-state14-body="auto"'+(mode==='auto'?'':' hidden')+'>'+autoBody14(ui)+'</div><div class="bq-stack" data-state14-body="manual"'+(mode==='manual'?'':' hidden')+'>'+manualBody14(ui)+'<div>'+ui.btn('Zu Automatisch wechseln','secondary','data-state14-request="auto" data-state14-target="'+id+'"')+'</div></div></div>');
const confirmation14=(ui,to)=>'<section class="bq-question bq-question--raised" data-state14-question="'+to+'"><span class="bq-question__chrome">Big Quest · Rückfrage</span><h2>Sind Sie sich sicher?</h2><p>'+(to==='manual'?'Mit Manuell wählen Sie die Fokusthemen selbst. Big Quest passt sie nicht mehr an und übt Learning goals nicht extra.':'Ihre Auswahl wird verworfen, Big Quest übernimmt die Aufgabenverwaltung und -steuerung.')+'</p><div class="bq-actions">'+ui.btn(to==='manual'?'Manuell wählen':'Ja, automatisch','primary','data-state14-confirm="'+to+'"')+ui.btn('Abbrechen','secondary','data-state14-cancel="'+to+'"')+'</div></section>';
function page14(ui){
 return shell5614(14,ui,'🎯 Aufgabensteuerung','‹ Evaluations &amp; Aufgabensteuerung','#seite-4','<div class="bq-stack" data-state14-root>'+sectionNumber5614(1,'Noch keine Evaluation übernommen')+state14(ui,'auto','first',true)+sectionNumber5614(2,'Rückfragen beim Umschalten')+'<div class="bq-two-up">'+confirmation14(ui,'manual')+confirmation14(ui,'auto')+'</div>'+sectionNumber5614(3,'Fokus auf Manuell')+state14(ui,'manual','last')+'</div>');
}
function applyState14(box, mode) {
 if(!box)return;
 box.dataset.state14Current=mode;
 box.querySelectorAll('[data-state14-body]').forEach(e=>e.hidden=e.dataset.state14Body!==mode);
 box.querySelectorAll('[data-state14-request][aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state14Request===mode)));
}
function updateEvalFilter5614(t) {
 const list=t.closest('[data-eval-list]');if(!list)return false;
 const subject=list.querySelector('[data-eval-filter="subject"]').value;
 const period=list.querySelector('[data-eval-filter="period"]').value;
 const low=list.querySelector('[data-eval-filter="low"]').getAttribute('aria-checked')==='true';
 list.querySelectorAll('[data-eval-subject]').forEach(e=>e.hidden=(subject!=='all'&&subject!==e.dataset.evalSubject)||(period==='recent'&&e.dataset.evalRecent!=='true')||(low&&e.dataset.evalLow!=='true'));
 return true;
}
function handle5614Change(t){if(t?.matches('select[data-eval-filter]'))return updateEvalFilter5614(t);return false;}
function handle5614(t) {
 if(t?.dataset.evalFilter==='low'&&t.closest('[data-eval-list]')){t.setAttribute('aria-checked',String(t.getAttribute('aria-checked')!=='true'));updateEvalFilter5614(t);return true;}
 const root=t?.closest('[data-state14-root]'); if(!root)return false;
 if(t.dataset.state14Request){const box=root.querySelector('[data-state14-box="'+t.dataset.state14Target+'"]');const mode=t.dataset.state14Request;if(box?.dataset.state14Current===mode)return true;root.dataset.state14Pending=t.dataset.state14Target;const q=root.querySelector('[data-state14-question="'+mode+'"]');q?.querySelector('[data-state14-confirm]')?.focus();q?.scrollIntoView({block:'nearest'});return true;}
 if(t.dataset.state14Confirm||t.dataset.state14Cancel){
  const mode=t.dataset.state14Confirm||t.dataset.state14Cancel;
  const id=root.dataset.state14Pending||(mode==='manual'?'first':'last');
  const box=root.querySelector('[data-state14-box="'+id+'"]');
  if(t.dataset.state14Confirm)applyState14(box,mode);
  delete root.dataset.state14Pending;
  box?.querySelector('[data-state14-request][aria-pressed="true"]')?.focus();
  return true;
 }
 return false;
}
function catalog5614(ui){
 const ex=(t,c,h)=>'<section class="bq-card sg-example"><h2>'+t+'</h2><code>'+c+'</code>'+h+'</section>';
 return ex('Vier Schritte und hervorgehobene Karte','.bq-step-cards · .bq-card--accent',importCard5614(ui))+
 ex('Filter und Formularzeile','.bq-filter-row · .bq-inline-field',filterBar5614(ui))+
 ex('Aufklapper auf weicher Fläche','.bq-disclosure--soft','<details class="bq-disclosure bq-disclosure--soft"><summary>Details</summary><div class="bq-disclosure__body">Details der Evaluation</div></details><details class="bq-disclosure bq-disclosure--soft" open><summary>Details</summary><div class="bq-disclosure__body">Geöffnet</div></details><details class="bq-disclosure bq-disclosure--soft"><summary data-state="focus">Fokus</summary></details><details class="bq-disclosure bq-disclosure--soft"><summary data-state="active">Gedrückt</summary></details><details class="bq-disclosure bq-disclosure--soft"><summary aria-disabled="true" tabindex="-1">Deaktiviert</summary></details>')+
 ex('Wirkung in Big Quest','.bq-evaluation-impact',['warning','area','success'].map(k=>'<div class="bq-evaluation-impact bq-evaluation-impact--'+k+'"><strong>Wirkt in Big Quest:</strong> '+({warning:'Learning goal',area:'Areas of Development',success:'gehalten – abgeschlossen'}[k])+'</div>').join(''))+
 ex('Evaluationstabelle','.bq-detail-box · .bq-detail-table',detailBox5614('LEARNING GOALS',detailTable5614('Standards','STUFE',[['Beispiel','Consolidating (C)','keine passende Quest','c'],['Beispiel','Meeting expectations (M)','nicht extra','m']])))+
 ex('Einstellungsabschnitt und Radiowahl','.bq-disclosure--flush · .bq-radio-option',settingSection5614('Extras',radio5614('So spannend dürfen sie höchstens sein:',['gemütlich','ein bisschen spannend','abenteuerlich'],1))+'<div class="bq-actions"><label class="bq-radio-option"><input type="radio" disabled>Deaktiviert</label><label class="bq-radio-option" data-state="focus"><input type="radio">Fokus</label><label class="bq-radio-option" data-state="active"><input type="radio">Gedrückt</label></div>')+
 ex('Rückfrageflächen nebeneinander','.bq-two-up · .bq-question--raised','<div class="bq-two-up">'+confirmation14(ui,'manual')+confirmation14(ui,'auto')+'</div>');
}

return {page5,page6,page14,page16,handle5614Change,handle5614,catalog5614};
})();
