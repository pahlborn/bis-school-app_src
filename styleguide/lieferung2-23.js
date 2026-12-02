window.bqL2_23=(()=>{
"use strict";
/* Teil A · Seiten 2 (Fachansicht) und 3 (Hilfe).
 * Statische Vorlagendaten der Version 197; keine App-Daten oder externen Aufrufe.
 */
const ratings = {c:'Consolidating (C)',rs:'Requires support (RS)',e:'Extending (E)',m:'Meeting expectations (M)',na:'noch nicht geübt'};
const actions = (s) => '<div class="bq-actions">'+s+'</div>';
const detail = (title,body,open=false,extra='') => '<details class="bq-inline-disclosure '+extra+'"'+(open?' open':'')+'><summary>'+title+'</summary><div class="bq-inline-body">'+body+'</div></details>';
const list = (arr,ui) => '<ul class="bq-bullets">'+arr.map(x=>'<li>'+ui.esc(x)+'</li>').join('')+'</ul>';
const paragraph = (x) => '<p>'+x+'</p>';
const muted = (x) => '<p class="bq-muted">'+x+'</p>';
const subcard = (title,body,wide=false,extra='') => '<section class="bq-soft-card'+(wide?' bq-soft-card--wide':'')+' '+extra+'"><strong class="bq-mini-title">'+title+'</strong>'+body+'</section>';
const labelRow = (label,body) => '<div class="bq-labeled-detail"><span class="bq-mini-title">'+label+'</span><div class="bq-detail-content">'+body+'</div></div>';
const ratingOutline = (state) => '<span class="bq-rating-outline bq-rating-outline--'+state+'">'+ratings[state]+'</span>';
const ratingBadge = (state,ui) => ui.badge(ratings[state],state==='na'?'not-practiced':state);
const learningTrack = (labels,marks) => '<div class="bq-learning-track" aria-label="Lernverlauf">'+labels.map((x,i)=>'<span class="bq-learning-step bq-learning-step--'+marks[i]+'">'+x+'</span>').join('')+'</div>';
const answerMeter = (count) => '<div class="bq-answer-meter"><span class="bq-answer-segments" role="img" aria-label="'+count+' von 6 Antworten">'+Array.from({length:6},(_,i)=>'<i class="'+(i<count?'bq-answer-segment--done':'')+'"></i>').join('')+'</span><span class="bq-muted">'+count+' von 6 Antworten – dann stuft Big Quest selbst ein</span></div>';
const skillMeter = (n,state) => '<div class="bq-threshold-progress bq-threshold-progress--'+state+'"><progress max="100" value="'+n+'" aria-label="'+n+' Prozent beim ersten Versuch richtig"></progress><span class="bq-threshold-tick bq-threshold-tick--c" aria-hidden="true">C 50 %</span><span class="bq-threshold-tick bq-threshold-tick--m" aria-hidden="true">M 80 %</span></div>';
const statGrid = (rows) => '<div class="bq-stat-grid">'+rows.map(([n,label])=>'<div class="bq-stat"><strong>'+n+'</strong><span class="bq-muted">'+label+'</span></div>').join('')+'</div>';
const moreLink = (ui,label='Mehr im Handbuch ›') => ui.textButton(label);
const navBack = (ui,name='') => '<div class="bq-row">'+ui.link('‹ Übersicht','#seite-1')+(name?'<span class="bq-muted">'+name+'</span>':'')+'</div>';
const tracks = {
 waiting:['done','future','future','future'],
 done:['done','done','done','done'],
 active:['done','done','current','future']
};
const quests = [
 {
  name:'Time & Numbers', desc:'Uhrzeit, Zahlenstrahl und Stellenwert bis 9999.', milestone:['🌱 wächst','grow'],
  date:'05.11.', assessment:'c', assessed:'„Uses place value to add and subtract 4-digit numbers“',
  goal:'Learning goal · kommt danach dran',goalKind:'neutral',track:'waiting',
  practice:'noch der Ausgangspunkt aus der Evaluation', practiceRating:'c', outline:true, answers:2,
  stats:[['2','Aufgaben an 1 Tag'],['2','selbst gelöst'],['0','mit Hilfe gelöst'],['0×','Lösung angesehen']],
  last:'vor 5 Tagen', estimate:'wenige Antworten – bis 6 gilt der Ausgangspunkt aus der Evaluation 05.11.',
  target:'Zahlen bis 9.999 in Stellen zerlegen und vergleichen; Uhrzeit auf die Minute.',
  helpful:['die Null als Platzhalter mitschreiben (4.006)','Zahlen nach Stellen vergleichen, von der größten Stelle aus','Uhrzeit und Zeitspanne unterscheiden','auch minutengenaue Uhrzeiten ablesen lassen, z. B. 7:23.'],
  home:['4.006 und 4.060 zerlegen: „Welche ist größer? Fang bei der größten Stelle an.“','An der Uhr: „Wie spät ist es in 8 Minuten?“'],
  source:'Standards der Schule (Lernplattform); Common Core 3.MD.1'
 },
 {
  name:'Rounding Road',desc:'Auf Zehner, Hunderter und Tausender runden – mit dem Zahlenstrahl und der Mitte.',milestone:['🍎 Extending seit 23.11.','milestone-extending'],
  date:'12.10.',assessment:'c',assessed:'„Rounds whole numbers to 9999 to the nearest 10, 100 and 1000“',
  goal:'Learning goal · abgeschlossen',goalKind:'done',track:'done',held:'Gehalten: 5 von 6 beim ersten Versuch richtig',
  practice:'Letzte 20 Aufgaben: <strong>20 beim ersten Versuch richtig (100 %)</strong>',practiceRating:'e',percent:100,practiceNote:'Challenge 6 von 6 · höchste Stufe',
  stats:[['38','Aufgaben an 9 Tagen'],['38','selbst gelöst'],['0','mit Hilfe gelöst'],['0×','Lösung angesehen']],
  trend:'stabil',last:'Montag',estimate:'bestätigt (ab 20 Antworten)',
  target:'Auf Zehner und Hunderter runden und erklären, woher man es weiß.',
  helpful:['die passenden Nachbar-Hunderter wählen (347 liegt zwischen 300 und 400)','die Mitte sicher einordnen (350 wird aufgerundet)','am Zahlenstrahl zeigen lassen, welcher Hunderter näher liegt – so wird die Regel „ab 5 aufrunden“ verständlich.'],
  questions:['Welche beiden Hunderter liegen direkt davor und danach?','Wo liegt die Mitte?','Wie weit ist deine Zahl von beiden Enden entfernt?'],
  school:'Zahlenstrahl mit Nachbar-Hundertern und Mitte: 120 zwischen 100, 150 und 200 eintragen, Abstände vergleichen.',
  schoolNote:'Unterrichtsaufgabe Lesson 4 (Lernplattform): Zahlenstrahl, Nachbar-Hunderter, Mitte und Abstände.',
  home:['300, 350, 400 markieren, 347 eintragen: „Welcher Hunderter ist näher – woher weißt du das?“','349, 350 und 351 vergleichen.'],
  source:'Unterrichtsaufgabe Lesson 4 (Lernplattform); Common Core 3.NBT.1'
 },
 {
  name:'Number Combinations',desc:'Eine Zahl auf mehreren Wegen bilden (z. B. 500 = 300 + 200).',focus:true,milestone:['🌱 wächst','grow'],
  date:'05.11.',area:true,assessed:'„Explore different ways to make the same number.“',
  practice:'Letzte 18 Aufgaben: <strong>12 beim ersten Versuch richtig (67 %)</strong>',practiceRating:'c',percent:67,practiceNote:'Ziel Meeting expectations (M): 80 %',
  stats:[['18','Aufgaben an 6 Tagen'],['12','selbst gelöst'],['4','mit Hilfe gelöst'],['0×','Lösung angesehen']],
  trend:'bleibt gleich',last:'Montag',estimate:'vorläufig (unter 20 Antworten)',
  target:'Eine Zahl auf mehreren Wegen zerlegen, mit Gleichung; ein zweiter Weg ist „Extending (E)“.',
  helpful:['verschiedene Zerlegungen finden, auch weniger naheliegende (503 = 250 + 253)','[Name] eigene Wege finden lassen – jeder richtige Weg zählt.'],
  home:['„Wie viele Wege findest du für 500?“ – jeden als Gleichung.','Mit Münzen oder Spielgeld legen.'],
  source:'Bewertungsraster der Schule zur Zahlenzerlegung; Common Core 3.NBT.2'
 },
 {
  name:'Word Problems',desc:'Sachaufgaben: die richtigen Zahlen finden, dann Schritt für Schritt rechnen; auch fehlende Teile (278 + ? = 503).',focus:true,milestone:['🌱 wächst','grow'],
  date:'05.11.',assessment:'rs',assessed:'„Selects appropriate mental and written strategies to solve real life addition problems to 9999, including two-step problems“',
  goal:'Learning goal · wird extra geübt',goalKind:'learning',track:'active',
  practice:'Letzte 10 Aufgaben: <strong>4 beim ersten Versuch richtig (40 %)</strong>',practiceRating:'rs',percent:40,practiceNote:'Ziel Meeting expectations (M): 80 %',
  stats:[['10','Aufgaben an 4 Tagen'],['4','selbst gelöst'],['3','mit Hilfe gelöst'],['1×','Lösung angesehen']],
  trend:'wird besser',last:'gestern',estimate:'vorläufig (unter 20 Antworten)',
  target:'Sachaufgaben bis 9.999, auch in zwei Schritten, lösen und mit Überschlag prüfen.',
  example:'<div class="bq-row"><strong>Zweischrittige Aufgaben</strong><span>2 von 6 beim ersten Versuch richtig</span></div><p class="bq-example-result">Beispiel: A shop had 2,000 pens. It sold 640 in the morning and 280 in the afternoon. How many are left?<br>richtig: <strong>1,080</strong> · erste Antwort: <strong>1,360</strong> (nur der erste Schritt)</p>',
  helpful:['gemeinsam prüfen, ob beide Schritte gerechnet sind','Minus auch als „Was fehlt?“ zu lesen','Sie können zuerst klären, was das Ganze und was die Teile sind, und dann am Zahlenstrahl springen; schriftlich in Spalten rechnen, wenn der Weg klar ist.'],
  questions:['Was ist das Ganze, was kennst du schon?','Wie habt ihr solche Aufgaben in der Klasse dargestellt?','Wie kannst du dein Ergebnis mit einer Gleichung prüfen?'],
  school:'Erst Ganzes und Teil klären, dann springen: 278 → 300 → 500 → 503. Bleiben Sie beim Weg der Klasse; die Spaltenrechnung kommt später dazu.',
  schoolNote:'Unterrichtsaufgabe zur Zahlenzerlegung (Lernplattform): Zerlegungen, Zahlenstrahl, Gleichungen. Die Sprunggrößen sind eine passende Übungsdarstellung, keine bestätigte schulweite Methode.',
  home:['Eine eigene Zwei-Schritt-Geschichte erfinden, aufmalen, rechnen: „Passt das ungefähr?“'],
  source:'Standards der Schule; Common Core 3.OA.8; IES-Leitfaden Mathematik 2021'
 },
 {
  name:'Data Detective',desc:'Tabellen lesen, schätzen, mit > und < vergleichen.',milestone:['🆕 Neuland','new'],
  practice:'Kommt als Neuland in „Practice your skills“.',practiceRating:'na',
  target:'Tabellen lesen, mit < und > vergleichen, „wie viel mehr?“ beantworten.',
  helpful:['bei „Wie viel mehr?“ den Unterschied ausrechnen','< und > richtig setzen: die Spitze zeigt zur kleineren Zahl','auch nach dem Unterschied fragen: „Um wie viel mehr?“'],
  home:['Zwei Preise vergleichen: „Was ist teurer – um wie viel?“','Abwechselnd nach Wert, Summe und Unterschied fragen.'],
  source:'Standards der Schule; Common Core 3.MD.3'
 }
];
function questCard(q,ui){
 const title='<div class="bq-row bq-card-head"><div><h2>'+ui.esc(q.name)+'</h2>'+muted(ui.esc(q.desc))+'</div>'+actions((q.focus?ui.badge('🎯 Im Fokus'):'')+ui.badge(...q.milestone))+'</div>';
 const assessment=q.date
  ? '<div class="bq-row">'+actions((q.area?'<strong>Areas of Development</strong>':'')+ui.link('Evaluation '+q.date+' ›','#seite-5','text'))+(q.assessment?ratingOutline(q.assessment):ui.badge('ohne Einstufung','not-practiced'))+'</div>'
   +'<p class="bq-muted bq-quote">'+ui.esc(q.assessed)+'</p>'
   +(q.goal?'<div>'+ui.focusBadge(q.goal,q.goalKind)+'</div>':'')
   +(q.track?learningTrack(['Evaluation','Übt',q.track==='done'?'M erreicht':'M erreichen','Gehalten'],tracks[q.track]):'')
   +(q.held?muted(q.held):'')
  : muted('Noch keine Evaluation zu diesem Thema.');
 const practice='<div class="bq-row">'+paragraph(q.practice)+(q.outline?ratingOutline(q.practiceRating):ratingBadge(q.practiceRating,ui))+'</div>'
  +(q.answers!==undefined?answerMeter(q.answers):'')
  +(q.percent!==undefined?skillMeter(q.percent,q.practiceRating):'')
  +(q.practiceNote?muted(q.practiceNote):'');
 const stats=q.stats
  ? statGrid(q.stats)+'<p class="bq-stat-caption bq-muted">'+(q.trend?'<span>Trend: <strong>'+q.trend+'</strong></span>':'')+'<span>Zuletzt geübt: <strong>'+q.last+'</strong></span><span>Einschätzung: <strong>'+q.estimate+'</strong></span></p>'
  : muted('Noch keine Aufgaben in dieser Quest.');
 const help='<div class="bq-advice-grid">'
  +subcard('🎯 Ziel',paragraph(ui.esc(q.target)),true)
  +(q.example?subcard('🔎 Hier übt [Name] noch',q.example,true,'bq-soft-card--warning'):'')
  +subcard('👀 Hilfreich ist oft',list(q.helpful,ui))
  +(q.questions?subcard('💬 Fragen, die weiterhelfen',list(q.questions,ui)):'')
  +(q.school?subcard('🏫 So zeigt es die Schule',paragraph(q.school)+muted(q.schoolNote)):'')
  +subcard('💡 Ideen für zu Hause',list(q.home,ui))+'</div>'+muted('Quelle: '+q.source);
 return '<article class="bq-card bq-detail-card">'+title
   +labelRow('Assessment',assessment)+labelRow('Übungsstand in Big Quest',practice)
   +detail('Details zum Übungsstand',stats,true)+detail('So können Sie [Name] helfen',help,true)
   +'<div class="bq-detail-footer">'+actions(ui.textButton('👀 Aufgaben ansehen')+ui.textButton('📄 Übungsblatt'))+'</div></article>';
}
const lockedQuests = [
 ['Times Tables','Malnehmen als gleich große Gruppen und Punktefelder.'],
 ['Fractions','Halbe, Drittel und Viertel.'],
 ['Time Passes','Zeitspannen: Wie lange dauert es? Minuten und Stunden.','[Name]: „We did this at school!“ · 26.11.'],
 ['Area & Perimeter','Fläche (Kästchen zählen) und Umfang (einmal rundherum).'],
 ['Mass & Capacity','Gewicht in g und kg, Rauminhalt in ml und l.']
];
function lockedRow(q,ui){return '<div class="bq-locked-row"><span class="bq-lock-symbol" aria-hidden="true">🔒</span><div class="bq-locked-copy"><strong>'+ui.esc(q[0])+'</strong>'+muted(ui.esc(q[1]))+(q[2]?ui.badge(q[2],'secure'):'')+'</div>'+ui.btn('Freigeben','primary bq-button--small','data-l2-unlock aria-pressed="false" aria-label="Freigeben: '+ui.esc(q[0])+'"')+'</div>';}
function page2(ui){
 return '<div class="bq sg-preview bq-stack" data-bq-page="2">'+ui.parentHead(2)+navBack(ui,'[Name]')+'<h1>Maths · 5 von 10 Quests frei</h1>'
  +quests.map(q=>questCard(q,ui)).join('')
  +'<details class="bq-card bq-card-disclosure" open><summary><h2>🔭 Coming up</h2><span class="bq-muted">· 5 Quests noch nicht freigegeben</span></summary><div class="bq-stack"><p>So sieht [Name] diese Quests: gesperrt, in derselben Reihenfolge. Mit „Freigeben“ übt Big Quest sie mit, auch wenn sie in der Schule noch nicht drankamen.</p>'+lockedQuests.map(q=>lockedRow(q,ui)).join('')+ui.link('Alle Fächer: Evaluations &amp; Aufgabensteuerung › Quests freigeben ›','#seite-4','text')+'</div></details>'
  +'<p class="bq-muted"><strong>Nach „Freigeben“</strong></p>'+ui.notice('success','✓ <span data-l2-unlock-message>Time Passes</span> ist freigegeben und steht jetzt bei den offenen Quests von [Name].',ui.btn('Rückgängig','secondary bq-button--small','data-l2-unlock-undo'))
  +ui.card('','<div class="bq-row"><span>🎯 <strong>Fokus · Automatisch</strong> <span class="bq-muted">· gilt für alle Fächer</span></span>'+ui.link('Anpassen unter Evaluations &amp; Aufgabensteuerung ›','#seite-4','text')+'</div>')
  +ui.legend()+muted('Learning goals stammen aus den Evaluations der Lehrkraft. Diese Einschätzung sehen Sie und, mit Ihrer Freigabe, eine Lehrkraft.')+'</div>';
}
const firstSteps=[
 ['Kind anlegen','','Legen Sie Ihr Kind an. Übt es auf einem eigenen Gerät, öffnen Sie dort den Start-QR-Code; übt es auf diesem Gerät, tippen Sie „Auf diesem Gerät anmelden“. Weitere Kinder legen Sie genauso an; bei Bedarf laden Sie den zweiten Elternteil ein.','Familie ›',7],
 ['Profil und Schule','freiwillig','Das trägt Ihr Kind meist selbst ein (My profile, My school). Der Name erscheint in der Begrüßung, zum Geburtstag gibt es einen Gruß, und nach der Jahrgangsstufe richten sich die Aufgaben. Klasse und Schule sind freiwillig; eine Lehrkraft sieht diese Angaben nur mit Ihrer Freigabe.','Persönliche Einstellungen ›',8],
 ['Evaluation übernehmen','freiwillig','Ihr Kind kann sofort loslegen. Wenn Sie eine Evaluation aus Toddle übernehmen, richtet Big Quest Schwierigkeit und Fokus nach der Bewertung der Lehrkraft aus.','Evaluations ›',5],
 ['Fokus ansehen','freiwillig','Hier sehen Sie, woraus „Practice your skills“ die meisten Aufgaben nimmt. Sie können weitere Quests freigeben und den Fokus auch selbst wählen.','Aufgabensteuerung ›',4],
 ['Kalender-Erinnerung','freiwillig','Sie wählen Wochentage und Uhrzeit, Big Quest erstellt daraus eine Kalenderdatei. Die Erinnerung kommt dann aus Ihrem eigenen Kalender.','Kalender-Erinnerung ›',6],
 ['Lehrkraft freigeben','freiwillig','Wenn eine Lehrkraft mitschauen soll, geben Sie der Lehrkraft Einblick: befristet, nur lesend und jederzeit beendbar. Das geht mit einem Konto.','Zugriff & Freigaben ›',10],
 ['Regelmäßig sichern','','Eine Sicherung als Datei schützt den Lernstand, zum Beispiel bei einem Gerätewechsel. Sichern Sie am besten auf dem Gerät, auf dem Ihr Kind übt.','Sicherung & Daten ›',11]
];
const stepRows = (ui,steps=firstSteps) => '<ol class="bq-step-list">'+steps.map(([title,note,body,label,page],i)=>'<li class="bq-step-row"><span class="bq-step-number">'+(i+1)+'</span><div><strong>'+ui.esc(title)+'</strong>'+(note?' <span class="bq-muted">('+note+')</span>':'')+paragraph(ui.esc(body))+'</div>'+ui.link(ui.esc(label),'#seite-'+page,'text')+'</li>').join('')+'</ol>';
const faqData=[
 ['Wie wählt Big Quest die Aufgaben aus?','„Practice your skills“ nimmt die meisten Aufgaben aus dem Fokus: aus den Areas of Development der Lehrkraft, dem aktuellen Learning goal und den Quests, in denen Üben hilft. Unter Evaluations & Aufgabensteuerung können Sie die Fokusthemen auch selbst wählen (Manuell). Dann passt Big Quest sie nicht mehr an und übt Learning goals nicht extra; Wiederholungen, Neuland und die Herausforderung stellt Big Quest weiter zusammen.'],
 ['Warum kann mein Kind manche Quests noch nicht üben?','Zum Start sind die ersten Quests jedes Fachs freigegeben. Weitere geben Sie unter Evaluations & Aufgabensteuerung › „Quests freigeben“ frei, wenn sie in der Schule drankommen. Ihr Kind sieht gesperrte Quests unter „Coming up“ und kann Ihnen mit „We did this at school!“ melden, dass ein Thema schon dran war.'],
 ['Was ist ein Learning goal?','Ein Standard, den die Lehrkraft mit Consolidating (C) oder Requires support (RS) bewertet hat. Big Quest übt immer eines davon gezielt mit, bis Ihr Kind es sicher kann und hält (5 von 6 Aufgaben selbst richtig).'],
 ['Wofür gibt es Sterne, Titel und Abzeichen?','Sterne gibt es für Aufgaben, bei denen Üben lohnt. Titel zeigen, wie viele Quests Ihr Kind sicher kann. Abzeichen würdigen Mut, Ausdauer und Neugier, auch wenn etwas nicht klappt. Der Wissensbaum wächst mit jeder sicheren Quest: Every quest makes you grow.','<p class="bq-muted">Gewürdigt werden Ausdauer, Mut und Wachstum. Erreichtes bleibt.</p>'],
 ['Wie übernehme ich eine Evaluation?','Unter Evaluations & Aufgabensteuerung › „Evaluation übernehmen“: Text aus Toddle einfügen oder auf dem iPad „Aus Toddle“ holen, Vorschau prüfen, bestätigen. Gespeichert wird erst beim Bestätigen. Korrigieren und zurückziehen können Sie jederzeit in den Details.','mapping'],
 ['Wie kann ich mein Kind unterstützen?','Oft und kurz wirkt am besten. Hilfreich ist oft, zuerst zu fragen, wie es in der Klasse gemacht wird, und genau dort weiterzuhelfen, zum Beispiel mit „Zeig mir deinen ersten Schritt.“ Ideen je Thema finden Sie in jedem Fach unter „So können Sie [Name] helfen“.'],
 ['Wie melde ich mich an?','„I’m a parent or teacher“, dann Benutzername und Startcode oder Startlink, danach ein eigenes Passwort. Ihr Kind meldet sich mit „I’m a student“ und dem eigenen Startcode an.'],
 ['Wie verbinde ich ein weiteres Gerät?','⚙️ Einstellungen › Einstellungen für die Familie › Meine Geräte › „Weiteres Gerät verbinden“. Dann den QR-Code scannen oder den Link auf dem neuen Gerät öffnen.'],
 ['Big Quest auf dem iPad mit Swift Playgrounds','Nach einem Update verbinden Sie das iPad einmal neu; danach bleibt die Verbindung erhalten. Nur in dieser iPad-Fassung kann Big Quest eine Evaluation direkt aus Toddle übernehmen.'],
 ['Wie sichere ich den Lernstand meines Kindes?','⚙️ Einstellungen › Einstellungen für Ihr Kind › Sicherung & Daten › „Jetzt sichern“. Die Datei können Sie zum Beispiel in „Dateien“ aufbewahren.'],
 ['Wer sieht den Lernstand meines Kindes?','Ihre Familie. Eine Lehrkraft oder der Admin sieht Ihr Kind nur mit Ihrer Freigabe – befristet, nur lesend, jederzeit beendbar: ⚙️ Einstellungen › Einstellungen für Ihr Kind › Zugriff & Freigaben.'],
 ['Passwort vergessen?','Tippen Sie auf der Anmeldeseite auf „Forgot your password?“ und wählen Sie mit Ihrem Wiederherstellungscode ein neues Passwort. Code nicht mehr da? Siehe BQ-2001 unter „Meldungen und Lösungen“. Für Ihr Kind: ⚙️ Einstellungen › Einstellungen für die Familie › Familie › „🔑 Neues Passwort“. Der Lernstand bleibt erhalten.']
];
const mapDetail = (ui) => detail('Welche Quest übt welchen Standard?','<strong>Maths</strong>'+list(['Runden auf Zehner, Hunderter und Tausender → Rounding Road, Data Detective','Additionsstrategien und zweischrittige Sachaufgaben → Number Combinations, Word Problems','Überschlagen und Ergebnisse kontrollieren → Rounding Road, Number Combinations'],ui)+muted('… vollständige Liste für alle Fächer'));
const faq = (ui) => detail('Was bedeuten die Farben?','<p>Sie zeigen den <strong>Übungsstand in Big Quest</strong>, in denselben Stufen wie die Evaluation: <strong class="bq-rating-text--e">Extending (E)</strong> · <strong class="bq-rating-text--m">Meeting expectations (M)</strong> · <strong class="bq-rating-text--c">Consolidating (C)</strong> · <strong class="bq-rating-text--rs">Requires support (RS)</strong> · <strong class="bq-muted">grau</strong> noch nicht geübt.</p><p>Umrandet ist der Ausgangspunkt aus der Evaluation, bis Ihr Kind in der Quest sechs Fragen beantwortet hat. Die Bewertung macht die Schule.</p>'+moreLink(ui),true)
 +faqData.map(([q,a,s])=>detail(ui.esc(q),paragraph(ui.esc(a))+(s==='mapping'?mapDetail(ui):s||'')+moreLink(ui))).join('');
const troubleshooting = [
 ['BQ-1001','Datenaktualisierung konnte nicht vollständig durchgeführt werden',
 'Big Quest ordnet die gespeicherten Daten auf jedem Gerät einmal neu. Dabei wird alles kopiert und Wert für Wert geprüft. Hat das nicht geklappt, macht Big Quest die Änderung vollständig rückgängig und arbeitet mit der bisherigen Ablage weiter.',
 'Es geht nichts verloren. Ihr Kind kann normal weiter üben; Übungsstand, Sterne, Abzeichen und Titel sind aktuell. Bis die Aktualisierung geklappt hat, ist auf diesem Gerät einiges eingeschränkt:',
 ['Im Elternbereich sehen Sie nur das Kind, das gerade angemeldet ist.','Freigaben für eine Lehrkraft lassen sich nicht nutzen.','Bei der Anmeldung fehlt die Auswahl „Who\'s here?“.'],
 ['Big Quest nur in einem Fenster öffnen und nicht im privaten Modus des Browsers.','Auf dem Gerät Speicherplatz freigeben, zum Beispiel nicht mehr benötigte Fotos oder Apps löschen.','Den Lernstand sichern: ⚙️ Einstellungen › Einstellungen für Ihr Kind › Sicherung & Daten › „Jetzt sichern“.','„Erneut versuchen“ tippen. Big Quest lädt dann neu und startet die Aktualisierung noch einmal.'],
 'Klappt es auch nach erneutem Versuch nicht, melden Sie es gern per E-Mail. Die E-Mail enthält die Nummer, die Version von Big Quest, Gerät, Browser und Datum – keine Daten Ihres Kindes. Sie sehen den Text, bevor Sie ihn absenden, und können beschreiben, was passiert ist.'],
 ['BQ-2001','Zugang verloren','Sie kommen nicht mehr in den Elternbereich: Das Passwort ist vergessen, und der Wiederherstellungscode ist nicht mehr da.','Ihr Kind kann weiter üben. Der Lernstand bleibt erhalten.',[],
 ['Suchen Sie den Wiederherstellungscode in Ihrem Passwort-Manager oder in Ihren Dateien. Big Quest hat ihn beim ersten Passwort als Datei angeboten.','Ist er nicht mehr da, wenden Sie sich an den Admin. Der Admin prüft Ihre Anfrage und hilft Ihnen zu einem neuen Zugang.'],
 'Diesen Hinweis finden Sie auch auf der Anmeldeseite unter „❓ Help“.']
];
function trouble(ui){return '<p>Zeigt Big Quest eine Meldung mit Nummer (BQ-…), finden Sie hier, was sie bedeutet und was Sie tun können.</p>'+troubleshooting.map(([code,title,what,impact,impactList,todo,comment],i)=>detail(ui.badge(code,'focus-neutral')+' '+title,'<strong>Was ist passiert?</strong>'+paragraph(ui.esc(what))+'<strong>Was bedeutet das für Ihr Kind?</strong>'+paragraph(ui.esc(impact))+(impactList.length?list(impactList,ui):'')+'<strong>Was Sie tun können</strong>'+list(todo,ui)+actions((i===0?ui.btn('Erneut versuchen','secondary','data-demo-action'):'')+ui.btn('✉️ Per E-Mail melden','secondary','data-l2-report'))+muted(ui.esc(comment)))).join('');}
const handbook=[
 ['Steuerung ›','Fokus, Learning goals, Übungsstand'],['Belohnungen ›','Sterne, Titel, Abzeichen, Wissensbaum'],['Evaluations ›','übernehmen, was Big Quest daraus macht'],['Daten und Sicherheit ›','Abgleich, Sicherung, Freigaben']
];
function handbookGrid(ui){return '<div class="bq-advice-grid">'+handbook.map(([title,desc])=>'<button type="button" class="bq-guide-tile" data-demo-action><strong>'+title+'</strong><span class="bq-muted">'+desc+'</span></button>').join('')+'</div>';}
function mailQuestion(ui){return '<section class="bq-question bq-question--compact" aria-label="Sie verlassen Big Quest"><h3>Sie verlassen Big Quest</h3><p>Ihre E-Mail-App öffnet sich mit dem vorbereiteten Text. Sie können ihn vor dem Absenden ändern.</p>'+actions(ui.btn('Weiter','primary','data-l2-mail-dismiss')+ui.btn('Abbrechen','secondary','data-l2-mail-dismiss'))+'</section>';}
function page3(ui){
 return '<div class="bq sg-preview bq-stack" data-bq-page="3">'+ui.parentHead(3)+navBack(ui)+'<h1>Hilfe</h1>'
 +ui.card('👋 Erste Schritte',stepRows(ui)+moreLink(ui,'Ausführlich im Handbuch ›'))
 +ui.card('Kurz beantwortet','<div class="bq-faq">'+faq(ui)+'</div>')
 +'<details class="bq-card bq-card-disclosure"><summary><h2>🛠️ Meldungen und Lösungen</h2></summary><div class="bq-stack">'+trouble(ui)+'</div></details>'
 +ui.card('','<div class="bq-row bq-row--start"><h2>Mehr erfahren</h2><span class="bq-muted">Anwenderhandbuch</span></div>'+handbookGrid(ui))
 +'<button type="button" class="bq-card bq-guide-link" data-demo-action><div><h2>📖 Leitgedanken von Big Quest</h2>'+muted('Be curious. Be brave. Keep growing.')+muted('Big Quest unterstützt Familien beim Üben. Die Entscheidungen bleiben bei Schule, Eltern und Kindern.')+'</div><span aria-hidden="true">›</span></button>'
 +'<p class="bq-muted"><strong>Nach „✉️ Per E-Mail melden“ · Rückfrage</strong></p>'+ui.card('',mailQuestion(ui),'bq-mail-demo')+'</div>';
}
/* Shared components as independent catalog examples. */
function catalog23(ui){
 const ex=(name,markup,code)=>'<section class="bq-card sg-example"><h2>'+name+'</h2>'+markup+'<code>'+code+'</code></section>';
 return ex('Lernverlauf · Schritte',learningTrack(['Evaluation','Übt','M erreichen','Gehalten'],tracks.active)+learningTrack(['Evaluation','Übt','M erreicht','Gehalten'],tracks.done),'bq-learning-track · bq-learning-step')
  +ex('Übungsstand · Schwellen und Ausgangspunkt',skillMeter(40,'rs')+skillMeter(67,'c')+skillMeter(100,'e')+answerMeter(2),'bq-threshold-progress · bq-answer-meter')
  +ex('Statistiken und Hilfekarten',statGrid([['2','Aufgaben an 1 Tag'],['2','selbst gelöst'],['0','mit Hilfe gelöst'],['0×','Lösung angesehen']])+subcard('🎯 Ziel','<p>Eine Aufgabe sicher lösen.</p>'),'bq-stat-grid · bq-soft-card')
  +ex('Gesperrte Quest',lockedRow(lockedQuests[2],ui),'bq-locked-row')
  +ex('Nummerierte Schritte',stepRows(ui,firstSteps.slice(0,2)),'bq-step-list · bq-step-row')
  +ex('Aufklapper · inline',detail('Was bedeuten die Farben?','<p>Sie zeigen den Übungsstand in Big Quest.</p>',true)+detail('Was ist ein Learning goal?','<p>Ein von der Lehrkraft bewerteter Standard.</p>')+['focus','active','disabled'].map((state,i)=>'<details class="bq-inline-disclosure"><summary '+(state==='disabled'?'aria-disabled="true" tabindex="-1"':'data-state="'+state+'"')+'>'+['Fokus','Gedrückt','Deaktiviert'][i]+'</summary><div class="bq-inline-body">Beispiel</div></details>').join(''),'bq-inline-disclosure')
  +ex('Handbuchkacheln',handbookGrid(ui)+'<div class="bq-advice-grid">'+['focus','active','disabled'].map((state,i)=>'<button type="button" class="bq-guide-tile" '+(state==='disabled'?'disabled':'data-state="'+state+'"')+'>'+['Fokus','Gedrückt','Deaktiviert'][i]+'</button>').join('')+'</div>','bq-guide-tile')
  +ex('Rückfrage · externer Wechsel',mailQuestion(ui),'bq-question · bq-question--compact');
}
/* Purely local, reversible demonstration buttons; no external transitions or data.
 * Call in main click handler before generic actions; true => event consumed.
 */
function handle23Click(event){
 const t=event.target.closest('button');if(!t)return false;
 if(t.hasAttribute('data-l2-unlock')){
  const page=t.closest('[data-bq-page="2"]');if(!page){t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')!=='true');return true;}
  const row=t.closest('.bq-locked-row'),name=row?.querySelector('.bq-locked-copy strong')?.textContent||'Time Passes';
  page.querySelectorAll('[data-l2-unlock]').forEach(x=>x.setAttribute('aria-pressed',String(x===t)));
  const message=page.querySelector('[data-l2-unlock-message]');if(message)message.textContent=name;
  return true;
 }
 if(t.hasAttribute('data-l2-unlock-undo')){
  const page=t.closest('[data-bq-page="2"]');page?.querySelectorAll('[data-l2-unlock]').forEach(x=>x.setAttribute('aria-pressed','false'));
  const message=page?.querySelector('[data-l2-unlock-message]');if(message)message.textContent='Time Passes';return true;
 }
 if(t.hasAttribute('data-l2-report')){
  const sample=t.closest('[data-bq-page="3"]')?.querySelector('.bq-mail-demo');if(sample){sample.hidden=false;sample.scrollIntoView({block:'center'});sample.querySelector('button')?.focus();}return true;
 }
 if(t.hasAttribute('data-l2-mail-dismiss')){
  const sample=t.closest('.bq-mail-demo');if(sample)sample.hidden=true;return true;
 }
 return false;
}

return {page2,page3,catalog23,handle23Click};
})();
