window.bqL2_711=(()=>{
"use strict";
/* Lieferung 2 Teil A · Dialogabfolgen der Seiten 7–11 (Klickdummy 197).
 * All data is illustrative; no operation sends, stores, deletes or restores real data.
 */
const l2Action=(ui,label,target='',kind='secondary',small=false,extra='')=>ui.btn(label,kind+(small?' bq-button--small':''),(target?'data-l2-step="'+target+'"':'data-demo-action')+' '+extra);
const l2Actions=(ui,...children)=>'<div class="bq-actions">'+children.join('')+'</div>';
const l2Row=(label,actions='')=>'<div class="bq-table-row"><span>'+label+'</span>'+actions+'</div>';
const l2Step=(n,step,label,content)=>'<section class="bq-dialog-step" data-l2-step-key="'+n+'-'+step+'"><h2 class="bq-step-label"><span>'+step+'</span> '+label+'</h2>'+content+'</section>';
const l2Shell=(ui,n,title,subtitle,content,back='‹ Einstellungen',target='#seite-6')=>'<div class="bq sg-preview bq-stack" data-bq-page="'+n+'">'+ui.parentHead(n)+'<div class="bq-flow-nav">'+ui.link(back,target)+'</div><h1>'+title+'</h1><p class="bq-muted">'+subtitle+'</p>'+content+'</div>';
const l2Card=(ui,title,content,back='')=>ui.card('',(back?'<div class="bq-flow-nav">'+l2Action(ui,'← Zurück',back,'secondary',true)+'</div>':'')+(title?'<h2>'+title+'</h2>':'')+content);
const l2Field=(label,value,help='')=>'<label class="bq-field bq-dialog-field"><strong>'+label+'</strong><input class="bq-input" type="text" value="'+value+'" autocomplete="off">'+(help?'<small class="bq-muted">'+help+'</small>':'')+'</label>';
const l2Select=(label,selected,values,compact=false)=>'<label class="bq-field bq-dialog-field'+(compact?' bq-dialog-field--compact':'')+'">'+(label?'<strong>'+label+'</strong>':'')+'<select class="bq-select" aria-label="'+label.replace(/"/g,'&quot;')+'">'+values.map(v=>'<option'+(v===selected?' selected':'')+'>'+v+'</option>').join('')+'</select></label>';
const l2InlineSelect=(aria,selected,values)=>'<select class="bq-select" aria-label="'+aria+'">'+values.map(v=>'<option'+(v===selected?' selected':'')+'>'+v+'</option>').join('')+'</select>';
const l2Inset=(content,kind='')=>'<div class="bq-inset bq-inset--panel'+(kind?' bq-inset--'+kind:'')+'">'+content+'</div>';
const l2Grid=(...content)=>'<div class="bq-form-grid">'+content.join('')+'</div>';
const l2QR=()=>'<span class="bq-qr-placeholder" role="img" aria-label="Nicht scanbarer Code-Platzhalter"><span aria-hidden="true"></span></span>';
const l2QRRow=(text)=>'<div class="bq-qr-row">'+l2QR()+'<p>'+text+'</p></div>';
const l2Code=()=>'<span class="bq-masked-code" aria-label="Verdeckter Startcode">••••-••••</span>';
const l2UsernameHelp='3 bis 20 Zeichen: kleine Buchstaben, Ziffern, Punkt oder Bindestrich.';
const l3FamilyForm=ui=>'<div class="bq-stack bq-family-form" data-family-form><label class="bq-field bq-dialog-field"><strong>Vorname des Kindes</strong><input class="bq-input" type="text" data-family-firstname placeholder="[Name]" autocomplete="off"></label><label class="bq-field bq-dialog-field"><strong>Benutzername</strong><span class="bq-muted">Mit diesem Benutzernamen meldet sich Ihr Kind an. Sie können ihn ändern.</span><input class="bq-input" type="text" data-family-username placeholder="[name]" autocomplete="off" autocapitalize="none" spellcheck="false" aria-invalid="false"><span class="bq-error-text" data-family-error role="status" hidden>Dieser Benutzername ist schon vergeben. Bitte wählen Sie einen anderen.</span><small class="bq-muted">'+l2UsernameHelp+'</small></label><div class="bq-actions">'+ui.btn('Kind anlegen','primary','data-family-create')+ui.btn('Benutzername vergeben','secondary bq-button--small','data-family-taken aria-pressed="false" title="Beispielzustand ansehen"')+'</div></div>';
const l3FamilyList=(content)=>'<details class="bq-plain-disclosure bq-family-list" open><summary>Kinder <span aria-hidden="true">›</span></summary><div class="bq-stack">'+content+'</div></details>';
const l2PlainDisclosure=(title,body)=>'<details class="bq-plain-disclosure"><summary>'+title+' <span aria-hidden="true">›</span></summary><div>'+body+'</div></details>';

function page7(ui){
 const A=(...args)=>l2Action(ui,...args), step=(...args)=>l2Step(7,...args), card=(...args)=>l2Card(ui,...args);
 const kid=(name,user)=>l2Row('👧 <strong>'+name+'</strong> <span class="bq-muted">· Benutzername '+user+'</span>',l2Actions(ui,A('🔑 Neues Passwort','','secondary',true),A('📄 Daten','','secondary',true),A('🗑️ Löschen','','secondary',true)));
 const own=l2Inset('<h3>📱 Auf einem eigenen Gerät</h3>'+l2QRRow('Auf dem Gerät Ihres Kindes die Kamera auf den Code richten oder in Big Quest „📷 QR-Code scannen“ tippen.')+'<p class="bq-muted">Ohne Kamera: Benutzername <strong>[name]</strong> und Startcode '+l2Code()+' eintippen.</p>');
 const here=l2Inset('<h3>💻 Auf diesem Gerät</h3><p>Sie werden abgemeldet, und die erste Anmeldung von [Name] öffnet sich hier. Dieses Gerät ist schon verbunden.</p><div class="bq-flow-nav">'+A('Auf diesem Gerät anmelden','','primary')+'</div>');
 return l2Shell(ui,7,'👪 Familie','gilt für alle Kinder und Geräte · nur mit Konto',
 step(1,'Übersicht',card('',l3FamilyList(kid('[Name]','[name]')+kid('[weiteres Kind]','[name2]'))+l2Actions(ui,A('➕ Kind anlegen','7-2','primary'),A('➕ Zweiten Elternteil einladen','7-4'))+'<h2>Offene Einladungen</h2>'+l2Row('[Benutzername] – Elternteil, gültig bis 06.12., 18:00',A('Zurückziehen','','secondary',true))+l2PlainDisclosure('Mein Konto löschen',A('🗑️ Mein Konto löschen','','secondary',true))))+
 step(2,'Kind anlegen',card('➕ Kind anlegen',l3FamilyForm(ui),'7-1'))+
 step(3,'Kind anlegen · Wo übt Ihr Kind?',card('✅ [Name] ist angelegt','<p>Jetzt meldet sich Ihr Kind zum ersten Mal an und wählt ein eigenes Passwort. Wählen Sie, wo Ihr Kind übt.</p>'+l2Grid(own,here)+'<p class="bq-muted">Zeigen Sie den Startcode nur Ihrem Kind. Später finden Sie ihn unter Familie › „🔑 Neues Passwort“.</p><div class="bq-flow-nav">'+A('Fertig','7-1')+'</div>'))+
 step(4,'Zweiten Elternteil einladen · Benutzername',card('➕ Zweiten Elternteil einladen','<p>Die eingeladene Person sieht danach dieselben Kinder wie Sie und kann sie mitverwalten.</p>'+l2Field('Benutzername','[benutzername]',l2UsernameHelp)+'<div class="bq-flow-nav">'+A('Einladung erstellen','7-5','primary')+'</div>','7-1'))+
 step(5,'Zweiten Elternteil einladen · Einladung',card('📷 Einladung für [benutzername]',l2QRRow('Auf dem Gerät der eingeladenen Person die Kamera auf den Code richten oder in Big Quest „📷 QR-Code scannen“ tippen. Danach wählt die Person ein eigenes Passwort.')+'<p class="bq-muted">Ohne Kamera: Benutzername <strong>[benutzername]</strong> und Startcode '+l2Code()+' eintippen. Die Einladung gilt 7 Tage.</p>'+l2Actions(ui,ui.exitAction('✉️ Als E-Mail-Entwurf sichern','invite'),A('Fertig','7-1'))+'<p class="bq-muted">Nicht dabei? Sichern Sie die Einladung als E-Mail-Entwurf und schicken Sie sie selbst.</p>')));

}

function page8(ui){
 const A=(...args)=>l2Action(ui,...args), step=(...args)=>l2Step(8,...args), card=(...args)=>l2Card(ui,...args);
 const days=Array.from({length:31},(_,i)=>String(i+1)), months=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
 return l2Shell(ui,8,'Profil und Schule','Einstellungen für [Name] › Persönliche Einstellungen · gilt nur für dieses Kind',
 step(1,'Übersicht',card('',l2Row('<strong>Profil:</strong> [Name] [Nachname] · Geburtstag: 14. März · Emoji: 🦊',A('Ändern','8-2','secondary',true))+l2Row('<strong>Schule und Klasse:</strong> Jahrgangsstufe 3 · Klasse 3B <span class="bq-muted">· Schuljahr 2026/27</span>',A('Ändern','8-3','secondary',true))+'<p class="bq-muted">Das trägt Ihr Kind meist selbst ein (My profile, My school) – oder Sie hier. Der Name erscheint in der Begrüßung, zum Geburtstag gibt es einen Gruß, und nach der Jahrgangsstufe richten sich die Aufgaben. Eine Lehrkraft sieht diese Angaben nur mit Ihrer Freigabe.</p>'))+
 step(2,'Profil ändern',card('Profil ändern',l2Grid(l2Field('Vorname','[Name]'),l2Field('Nachname','[Nachname]','freiwillig'))+'<strong>Geburtstag</strong><div class="bq-actions">'+l2InlineSelect('Tag','14',['–',...days])+l2InlineSelect('Monat','März',['–',...months])+'<span class="bq-muted">nur Tag und Monat, für den Geburtstagsgruß</span></div><strong>Emoji</strong><div class="bq-language" role="group" aria-label="Emoji">'+ui.btn('🦊','secondary','data-l2-choice aria-pressed="true" aria-label="Fuchs"')+ui.btn('kein Emoji','secondary','data-l2-choice aria-pressed="false"')+'</div><p class="bq-muted">Das Emoji wählt Ihr Kind unter „My profile“; hier können Sie es entfernen.</p><p class="bq-muted">Jedes Feld lässt sich leeren. Alle Daten zusammen löschen Sie unter Familie › 🗑️ Löschen oder unter '+ui.inlineLink('Sicherung &amp; Daten › Daten exportieren und löschen','#seite-11')+'.</p><div class="bq-flow-nav">'+A('Speichern','8-1','primary')+'</div>','8-1'))+
 step(3,'Schule und Klasse ändern',card('Schule und Klasse ändern',l2Select('Jahrgangsstufe','3',['–','3','4'])+'<p class="bq-muted">Nach der Jahrgangsstufe richten sich die Aufgaben.</p>'+l2Grid(l2Field('Klasse','3B','freiwillig'),l2Field('Schule','–','freiwillig'))+'<div class="bq-flow-nav">'+A('Speichern','8-1','primary')+'</div>'+ui.notice('warning','Für Jahrgangsstufe 4 gibt es in Big Quest noch keine Aufgaben. Ihr Kind übt weiter mit den Aufgaben der Jahrgangsstufe 3.'),'8-1'))+
 step(4,'Neues Schuljahr · Hinweis auf der Übersicht',card('',l2Inset('<div class="bq-actions"><span>📅 <strong>Neues Schuljahr 2027/28:</strong> Ist Ihr Kind jetzt in Jahrgangsstufe 4?</span>'+A('Ja, Jahrgangsstufe 4','','secondary',true)+A('Nein, bleibt in 3','','secondary',true)+'</div>'))));
}

const l2SampleReview=()=>'<div class="bq-review-text bq-input" contenteditable="true" role="textbox" aria-label="Zu prüfender Evaluationstext" aria-multiline="true" tabindex="0">Addition &amp; Subtraction Milestone · 05.11.2026<br>Teacher: <span class="bq-redaction">[Name]</span><br>Assessment Criteria: Selects appropriate mental and written strategies to solve real life addition problems to 9999, including two-step problems – RS · Uses place value to add and subtract 4-digit numbers – C · Checks answers using estimation – M<br>Final remarks: Well done, <span class="bq-redaction">[Name]</span>! Next, explore different ways to make the same number …</div>';
const l2QuestValues=['Word Problems','Time &amp; Numbers','Rounding Road','Number Combinations','Fractions','keine passende Quest'];
const l2Standards=[
 ['Selects appropriate mental and written strategies to solve real life addition problems to 9999, including two-step problems','Requires support (RS)','rs','Word Problems','rs'],
 ['Uses place value to add and subtract 4-digit numbers','Consolidating (C)','c','Time &amp; Numbers','c'],
 ['Checks answers using estimation','Meeting expectations (M)','m','Rounding Road','']
];
function l2MappingRow(ui,text,rating,kind,quest,goal=''){
 return '<div class="bq-eval-mapping-row"><div>„'+text+'“'+(goal?' <strong class="bq-goal-mark bq-goal-mark--'+goal+'">→ Learning goal</strong>':'')+'</div>'+(rating?'<div class="bq-evaluation-rating">'+ui.badge(rating,kind)+' </div>':'')+l2InlineSelect('Quest für '+quest.replace('&amp;','&'),quest,l2QuestValues)+'</div>';
}
function page9(ui){
 const A=(...args)=>l2Action(ui,...args), step=(...args)=>l2Step(9,...args), card=(...args)=>l2Card(ui,...args);
 const toddle=l2Inset('<h3>📥 Aus Toddle</h3><p class="bq-muted">Big Quest übernimmt die in Toddle geöffnete Evaluation direkt.</p><div class="bq-flow-nav">'+A('Aus Toddle holen','9-2','primary')+'</div>');
 const paste=l2Inset('<h3>📋 Text einfügen</h3><p class="bq-muted">In Toddle die Evaluation öffnen, den Text kopieren und hier einfügen.</p><textarea class="bq-input bq-review-text" aria-label="Text aus Toddle" placeholder="Text aus Toddle hier einfügen …"></textarea>');
 const review='<p>Big Quest schickt diesen Text an <strong>Claude</strong> (Anthropic, USA). Claude ordnet ihn den Quests zu. Namen hat Big Quest schon durch <strong class="bq-redaction">[Name]</strong> ersetzt.</p>'+l2SampleReview()+'<p class="bq-muted">Sie können den Text hier noch ändern und löschen, was nicht mitgehen soll. Mehr dazu in der '+ui.inlineLink('Datenschutzerklärung')+'.</p>'+l2Actions(ui,A('Einverstanden, an Claude senden','9-3','primary'),A('Abbrechen','9-1'));
 const map='<div class="bq-actions"><span><strong>Titel:</strong> Addition &amp; Subtraction Milestone</span><span><strong>Datum:</strong> 05.11.2026</span><span><strong>Fach:</strong></span>'+l2InlineSelect('Fach','Maths',['Maths'])+'</div><h3 class="bq-mini-title">Standards · Stufe · übt in Big Quest</h3>'+l2Standards.map(x=>l2MappingRow(ui,...x)).join('')+'<h3 class="bq-mini-title">Areas of Development (Lehrkraft) · übt in Big Quest</h3>'+l2MappingRow(ui,'Explore different ways to make the same number.','','','Number Combinations')+l2MappingRow(ui,'Show fractions on a number line.','','','Fractions')+'<p class="bq-muted">Big Quest schlägt zu jedem Punkt eine Quest vor. Sie können den Vorschlag ändern oder „keine passende Quest“ wählen.</p><div class="bq-flow-nav">'+A('Evaluation bestätigen','9-4','primary')+'</div>';
 const confirmed='<p><strong>Wirkt in Big Quest:</strong> Learning goal (RS) → Word Problems, wird extra geübt · Learning goal (C) → Time &amp; Numbers, kommt danach dran · Areas of Development → Number Combinations, Fractions</p>'+l2Inset('<div class="bq-actions"><span>Fractions ist noch nicht freigegeben. Erst nach der Freigabe übt Big Quest es mit.</span>'+A('Freigeben','','secondary',true)+'</div>','area')+l2Inset('<div class="bq-actions"><span>Der Fokus steht auf Manuell. Diese Evaluation ändert ihn nicht.</span>'+A('Zu Automatisch wechseln','','secondary',true)+'</div>')+'<div class="bq-flow-nav">'+A('Fertig','9-1')+'</div>';
 const withdraw='<section class="bq-question bq-demo-question"><h2>Evaluation zurückziehen?</h2><p>Die Evaluation wirkt danach nicht mehr in Big Quest: keine Learning goals und kein Fokus mehr daraus. In der Liste bleibt sie als zurückgezogen sichtbar.</p>'+l2Actions(ui,A('Zurückziehen','9-1','primary'),A('Abbrechen','9-4'))+'</section>';
 return l2Shell(ui,9,'Evaluation übernehmen','[Name] · Evaluations &amp; Aufgabensteuerung › Evaluations',
 step(1,'Text holen',card('1 · Text holen',l2Grid(toddle,paste)+'<p class="bq-muted">Big Quest speichert Titel, Datum, Standards, Stufen und Übungsfokus im Bereich Ihres Kindes.</p><div class="bq-flow-nav">'+A('Weiter','9-2','primary')+'</div>'))+
 step(2,'Vor dem Senden prüfen',card('2 · Vor dem Senden prüfen',review,'9-1'))+
 step(3,'Vorschau prüfen',card('3 · Vorschau prüfen',map,'9-2'))+
 step(4,'Bestätigt',card('✅ Evaluation übernommen',confirmed))+
 step(5,'Zurückziehen · Rückfrage',card('',withdraw)),'‹ Evaluations','#seite-5');
}

function page10(ui){
 const A=(...args)=>l2Action(ui,...args), step=(...args)=>l2Step(10,...args), card=(...args)=>l2Card(ui,...args);
 const log='<ul class="bq-audit-list"><li>01.12. · [Lehrkraft] · angesehen · Lernstand + Evaluations</li><li>29.11. · [Lehrkraft] · erteilt · Lernstand + Evaluations</li><li>12.11. · [Admin] · abgelaufen</li><li>29.10. · [Admin] · erteilt · Lernstand</li></ul>';
 const fields=l2Field('Benutzername der Person','[lehrkraft]','Nur Lehrkräfte und der Admin können eine Freigabe bekommen.')+'<strong>Was die Person sehen darf</strong><div class="bq-stack bq-permission-options">'+ui.check('Lernstand <span class="bq-muted">· immer dabei</span>','true','disabled data-required')+ui.check('Evaluations <span class="bq-muted">· die übernommenen Bewertungen der Lehrkraft</span>','true')+'</div><label class="bq-field bq-dialog-field"><strong>Dauer in Tagen (1–90)</strong><input class="bq-input" type="number" min="1" max="90" value="14"></label>'+l2Inset('<p>Sie geben [lehrkraft] für 14 Tage Einblick in: Lernstand und Evaluations. [lehrkraft] sieht dabei Vor- und Nachnamen und den Geburtstag (Tag und Monat) Ihres Kindes (und Jahrgangsstufe, Klasse und Schule, falls eingetragen), aber nicht Emoji und Einstellungen. [lehrkraft] kann nichts ändern. Sie können das jederzeit beenden. Was [lehrkraft] bis dahin gesehen hat, kann man nicht ungesehen machen.</p>')+'<div class="bq-flow-nav">'+A('Freigeben','10-3','primary')+'</div><p class="bq-error-text">Zu diesem Namen gibt es keine Lehrkraft und keinen Admin.</p>';
 return l2Shell(ui,10,'Zugriff &amp; Freigaben','Einstellungen für [Name] · nur mit Konto',
 step(1,'Übersicht',card('','<p>Eine Lehrkraft oder der Admin sieht den Lernstand, Namen, Geburtstag, Klasse und Schule Ihres Kindes nur, wenn Sie es hier freigeben – befristet, nur lesend, jederzeit beendbar.</p>'+l2Row('<strong>[Lehrkraft]</strong> · Lernstand + Evaluations · läuft bis 13.12.',A('Beenden','','secondary',true))+l2Row('<strong>[Admin]</strong> · Lernstand · abgelaufen')+l2PlainDisclosure('Protokoll (4)',log)+'<div class="bq-flow-nav">'+A('Freigabe erteilen','10-2','primary')+'</div>'))+
 step(2,'Freigabe erteilen',card('Freigabe erteilen',fields,'10-1'))+
 step(3,'Nach dem Freigeben',card('',l2Row('<strong>[lehrkraft]</strong> · Lernstand + Evaluations · läuft bis 12.12.',A('Beenden','','secondary',true))+'<p class="bq-muted">Gibt es für dieselbe Person schon eine laufende Freigabe, ersetzt die neue sie.</p>')));
}

function page11(ui){
 const A=(...args)=>l2Action(ui,...args), step=(...args)=>l2Step(11,...args), card=(...args)=>l2Card(ui,...args);
 const restore=l2Inset('<p><strong>Sicherung vom 12.11.2026:</strong> 280 Antworten · 2 Übungsblätter · 2 Aufnahmen</p><p class="bq-muted">Der jetzige Stand wird ersetzt. Sie können das danach einmal rückgängig machen. Erreichte Titel, Sterne, Abzeichen und der Wissensbaum bleiben erhalten. Ein Erstbonus wird nicht erneut vergeben.</p>'+l2Actions(ui,A('Zurückspielen','11-4','primary'),A('Abbrechen','11-1')));
 return l2Shell(ui,11,'Sicherung &amp; Daten','Einstellungen für [Name] · gilt nur für dieses Kind',
 step(1,'Übersicht',card('','<p>Sichert den Lernstand von [Name] als Datei: Antworten, Sterne, Abzeichen, Übungsblätter, Einstellungen und Aufnahmen. Bewahren Sie die Datei zum Beispiel in „Dateien“ auf oder schicken Sie sie sich selbst. Sichern Sie am besten auf dem Gerät, auf dem Ihr Kind übt, in Big Quest vom Home-Bildschirm.</p><p><strong>Letzte Sicherung: <span class="bq-warning-text">noch nie</span></strong></p>'+l2Actions(ui,A('💾 Jetzt sichern','11-2','primary'),A('📂 Sicherung zurückspielen','11-3'))))+
 step(2,'Jetzt sichern',card('',ui.notice('success','✓ Gesichert: 312 Antworten · 54 Sterne · 6 Abzeichen · 3 Übungsblätter · 2 Aufnahmen')+'<p><strong>Letzte Sicherung:</strong> 29.11.2026</p>'))+
 step(3,'Sicherung zurückspielen',card('',restore+'<strong>Wenn die Datei nicht passt</strong>'+ui.notice('error','Das ist keine Sicherung von Big Quest.')+ui.notice('error','Diese Sicherung gehört zu einem anderen Kind.')+ui.notice('error','Die Datei ist beschädigt oder wurde verändert.')))+
 step(4,'Nach dem Zurückspielen',card('',ui.notice('success','✓ Zurückgespielt: 280 Antworten · 2 Übungsblätter · 2 Aufnahmen. Titel, Sterne und Abzeichen bleiben, wie sie waren.')+'<div class="bq-flow-nav">'+A('↩️ Zurückspielen rückgängig machen')+'</div>'+ui.notice('success','✓ Der Stand vor dem Zurückspielen ist wiederhergestellt.')))+
 step(5,'Daten exportieren und löschen',card('','<p>Hier können Sie die Daten Ihres Kindes exportieren oder löschen.</p><div class="bq-flow-nav">'+A('Öffnen')+'</div>')));
}

function catalog711(ui){
 const ex=(title,code,content)=>'<section class="bq-card sg-example"><h2>'+title+'</h2><code>'+code+'</code>'+content+'</section>';
 return ex('Dialogschritt und Inhaltskarte','.bq-dialog-step · .bq-step-label · .bq-flow-nav',l2Step('demo',1,'Übersicht',l2Card(ui,'Dialogüberschrift','<p>Inhalt des Dialogs</p>'+l2Actions(ui,l2Action(ui,'Weiter','','primary'),l2Action(ui,'Zurück')))))+
 ex('Kind anlegen · Benutzername automatisch / vergeben','.bq-family-form · [data-family-error]',l3FamilyForm(ui))+
 ex('Kinderliste offen / geschlossen','.bq-family-list · .bq-plain-disclosure',l3FamilyList('<p>👧 [Name] · Benutzername [name]</p>')+'<details class="bq-plain-disclosure bq-family-list"><summary>Kinder <span aria-hidden="true">›</span></summary><div><p>👧 [Name]</p></div></details>')+
 ex('Formularzeilen (auch zweispaltig)','.bq-form-grid · .bq-dialog-field',l2Grid(l2Field('Vorname','[Name]'),l2Field('Nachname','[Nachname]','freiwillig'))+l2Select('Jahrgangsstufe','3',['3','4'])+'<label class="bq-field">Deaktiviert<input disabled class="bq-input" value="[Name]"></label><label class="bq-field">Fokus<input class="bq-input" value="[Name]" data-state="focus"></label><label class="bq-field">Deaktivierte Auswahl<select disabled class="bq-select"><option>3</option></select></label><label class="bq-field">Fokus Auswahl<select class="bq-select" data-state="focus"><option>3</option></select></label>')+
 ex('Eingerückte Hinweisfläche','.bq-inset--panel · .bq-inset--area',l2Inset('<p>Allgemeiner Hinweis</p>')+l2Inset('<p>Fractions ist noch nicht freigegeben.</p>','area')+'<p class="bq-error-text">Fehlertext</p><p class="bq-warning-text">Warntext</p>')+
 ex('Maskierter Code und Platzhalter','.bq-qr-placeholder · .bq-qr-row · .bq-masked-code',l2QRRow('Hinweistext zum Code-Platzhalter')+'<p>Startcode '+l2Code()+'</p>')+
 ex('Evaluationstext und anonymisierte Namen','.bq-review-text · .bq-redaction','<div class="bq-input bq-review-text" contenteditable="true" role="textbox" aria-label="Beispieltext" aria-multiline="true" tabindex="0">Teacher: <span class="bq-redaction">[Name]</span></div><textarea class="bq-input bq-review-text" aria-label="Leerer Evaluationstext" placeholder="Text einfügen …"></textarea><textarea class="bq-input bq-review-text" aria-label="Deaktiviert" disabled>Deaktiviert</textarea>')+
 ex('Zuordnung Evaluation → Quest','.bq-eval-mapping-row · .bq-goal-mark',l2MappingRow(ui,...l2Standards[0])+l2MappingRow(ui,...l2Standards[1])+l2MappingRow(ui,...l2Standards[2]))+
 ex('Flacher Aufklapper und Berechtigung','.bq-plain-disclosure · .bq-permission-options',l2PlainDisclosure('Protokoll (1)','<ul class="bq-audit-list"><li>[Lehrkraft] · angesehen</li></ul>')+['focus','active','disabled'].map((state,i)=>'<details class="bq-plain-disclosure"><summary '+(state==='disabled'?'aria-disabled="true" tabindex="-1"':'data-state="'+state+'"')+'>'+['Fokus','Gedrückt','Deaktiviert'][i]+'</summary><div>Beispiel</div></details>').join('')+'<div class="bq-permission-options">'+ui.check('Lernstand · immer dabei','true','disabled data-required')+ui.check('Evaluations','true')+'</div>');
}

const normalUsername=value=>value.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
function setFamilyTaken(form,taken){
 const input=form.querySelector('[data-family-username]'), error=form.querySelector('[data-family-error]'), toggle=form.querySelector('[data-family-taken]');
 input.setAttribute('aria-invalid',String(taken));error.hidden=!taken;toggle.setAttribute('aria-pressed',String(taken));
}
function handle711Input(t){
 if(!t.matches('[data-family-firstname],[data-family-username]'))return false;
 const form=t.closest('[data-family-form]');if(!form)return false;
 if(t.matches('[data-family-username]')){form.dataset.usernameEdited='true';setFamilyTaken(form,false);}
 else if(form.dataset.usernameEdited!=='true'){form.querySelector('[data-family-username]').value=normalUsername(t.value);setFamilyTaken(form,false);}
 return true;
}
function handle711(t){
 const form=t.closest('[data-family-form]');if(!form)return false;
 if(t.matches('[data-family-taken]')){
  const taken=t.getAttribute('aria-pressed')!=='true';setFamilyTaken(form,taken);return true;
 }
 if(t.matches('[data-family-create]')){
  const input=form.querySelector('[data-family-username]');if(input.getAttribute('aria-invalid')==='true'){input.focus();return true;}
  const target=t.closest('[data-bq-page]')?.querySelector('[data-l2-step-key="7-3"]');if(target){target.scrollIntoView({block:'start'});const h=target.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}return true;
 }
 return false;
}
return {page7,page8,page9,page10,page11,catalog711,handle711,handle711Input};
})();
