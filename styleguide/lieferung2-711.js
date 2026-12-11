window.bqL2_711=(()=>{
"use strict";
/* Lieferung 2 Teil A · Dialogabfolgen der Seiten 7–11 (Klickdummy 197).
 * All data is illustrative; no operation sends, stores, deletes or restores real data.
 */
const l2Action=(ui,label,target='',kind='secondary',small=false,extra='')=>ui.btn(label,kind+(small?' bq-button--small':''),(target?'data-l2-step="'+target+'"':'data-demo-action')+' '+extra);
const l2Actions=(ui,...children)=>'<div class="bq-actions">'+children.join('')+'</div>';
const l2Row=(label,actions='')=>'<div class="bq-table-row"><span>'+label+'</span>'+actions+'</div>';
const l4IdByStep={'7-1':'7.5','7-4':'7.2','7-5':'7.1','7-6':'7.3','7-7':'7.3-qr','7-8':'7.4','7-9':'7.4-delete','8-2':'8.1','8-5':'8.2','9-1':'9.2','9-4':'4.4-9','9-6':'9.1','9-7':'9.1-preview','9-8':'9.3','9-9':'9.3-preview','11-3':'11.2','11-5':'11.1'};
const l2Step=(n,step,label,content)=>'<section class="bq-dialog-step" data-l2-step-key="'+n+'-'+step+'"'+(l4IdByStep[n+'-'+step]?' data-l4-id="'+l4IdByStep[n+'-'+step]+'"':'')+'><h2 class="bq-step-label"><span>'+step+'</span> '+label+'</h2>'+content+'</section>';
const l2Shell=(ui,n,title,subtitle,content,back='‹ Einstellungen',target='#seite-6')=>'<div class="bq sg-preview bq-stack" data-bq-page="'+n+'">'+ui.parentHead(n)+'<div class="bq-flow-nav">'+ui.link(back,target)+'</div><h1>'+title+'</h1><p class="bq-muted">'+subtitle+'</p>'+content+'</div>';
const l2Card=(ui,title,content,back='')=>ui.card('',(back?'<div class="bq-flow-nav">'+l2Action(ui,'‹ Zurück',back,'secondary',true)+'</div>':'')+(title?'<h2>'+title+'</h2>':'')+content);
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
 const kid=(name,user)=>l2Row('👧 <strong>'+name+'</strong> <span class="bq-muted">· Benutzername '+user+'</span>',l2Actions(ui,A('🔑 Neues Passwort','7-6','secondary',true),A('📄 Daten','7-8','secondary',true),A('🗑️ Löschen','7-9','secondary',true)));
 const own=l2Inset('<h3>📱 Auf einem eigenen Gerät</h3>'+l2QRRow('Auf dem Gerät Ihres Kindes die Kamera auf den Code richten oder in Big Quest „📷 QR-Code scannen“ tippen.')+'<p class="bq-muted">Ohne Kamera: Benutzername <strong>[name]</strong> und Startcode '+l2Code()+' eintippen.</p>');
 const here=l2Inset('<h3>💻 Auf diesem Gerät</h3><p>Sie werden abgemeldet, und die erste Anmeldung von [Name] öffnet sich hier. Dieses Gerät ist schon verbunden.</p><div class="bq-flow-nav">'+A('Auf diesem Gerät anmelden','','primary')+'</div>');
 return l2Shell(ui,7,'👪 Familie','gilt für alle Kinder und Geräte · nur mit Konto',
 step(1,'Übersicht',card('',ui.notice('success','✓ [Name] ist angemeldet und gehört zur Familie.')+l3FamilyList(kid('[Name]','[name]')+kid('[weiteres Kind]','[name2]'))+l2Actions(ui,A('➕ Kind anlegen','7-2','primary'),A('➕ Zweiten Elternteil einladen','7-4'))+'<h2>Offene Einladungen</h2>'+l2Row('[Benutzername] – Elternteil, gültig bis 06.12., 18:00',A('Zurückziehen','','secondary',true))+l2PlainDisclosure('Mein Konto löschen',A('🗑️ Mein Konto löschen','','secondary',true))))+
 step(2,'Kind anlegen',card('➕ Kind anlegen',l3FamilyForm(ui),'7-1'))+
 step(3,'Kind anlegen · Wo übt Ihr Kind?',card('✅ [Name] ist angelegt','<p>Jetzt meldet sich Ihr Kind zum ersten Mal an und wählt ein eigenes Passwort. Wählen Sie, wo Ihr Kind übt.</p>'+l2Grid(own,here)+'<p class="bq-muted">Zeigen Sie den Startcode nur Ihrem Kind. Später finden Sie ihn unter Familie › „🔑 Neues Passwort“.</p><div class="bq-flow-nav">'+A('Fertig','7-1')+'</div>'))+
 step(4,'Zweiten Elternteil einladen · Benutzername',card('➕ Zweiten Elternteil einladen','<p>Die eingeladene Person sieht danach dieselben Kinder wie Sie und kann sie mitverwalten.</p>'+l2Field('Benutzername','[benutzername]',l2UsernameHelp)+l2Field('Anzeigename (optional)','[Name]')+l2Select('Einladungssprache','Deutsch',['Deutsch','English'])+'<div class="bq-flow-nav">'+A('Einladung erstellen','7-5','primary')+'</div>','7-1'))+
 step(5,'Zweiten Elternteil einladen · Einladung',card('📷 Einladung für [benutzername]',l2QRRow('Auf dem Gerät des anderen Elternteils die Kamera auf den Code richten (oder in Big Quest „📷 QR-Code scannen“). Danach wählt die Person ein eigenes Passwort. Nicht dabei? Die Einladung als Datei sichern oder über die Teilen-Funktion Ihres Geräts weitergeben. Ohne Kamera: Benutzername und Startcode eintippen.')+'<p class="bq-muted">Benutzername: <strong>[benutzername]</strong> · Startcode: '+l2Code()+'<br>Gilt einmal, bis 06.12., 18:00. Nur persönlich zeigen.</p><p class="bq-muted">⏳ Warte auf die erste Anmeldung …</p>'+l2Actions(ui,ui.exitAction('✉️ Einladung sichern','invite'),A('Zurückziehen'),A('Fertig','7-1'))))+
 step(6,'Jetzt neues Passwort für [Name]?',card('Jetzt neues Passwort für [Name]?','<p>Das Gerät ist entfernt. Bis [Name] ein neues Passwort hat, kann es noch lesen, was es schon hatte. Mit dem neuen Passwort ist auch das vorbei; der Lernstand bleibt erhalten.</p>'+l2Actions(ui,A('Ja, Start-QR-Code zeigen','7-7','primary'),A('Später','7-1'))))+
 step(7,'Neues Passwort für [Name]',card('📷 Neues Passwort für [Name]',l2QRRow('Auf dem Gerät von [Name] die Kamera auf den Code richten (oder in Big Quest „📷 QR-Code scannen“) und zusammen ein Passwort wählen. Der Lernstand bleibt erhalten. Ohne Kamera: Benutzername und Startcode eintippen.')+'<p class="bq-muted">Benutzername: <strong>[benutzername]</strong> · Startcode: '+l2Code()+'<br>Gilt einmal, bis 06.12., 18:00. Nur persönlich zeigen.</p><p class="bq-muted">⏳ Warte auf die erste Anmeldung …</p>'+l2Actions(ui,A('Zurückziehen'),A('Fertig','7-1'))+ui.notice('success','✓ [Name] hat ein neues Passwort.')))+
 step(8,'Daten von [Name]',card('📄 Daten von [Name]','<p class="bq-muted">Alles, was zu [Name] gespeichert ist – Stand nach dem letzten Abgleich. Die lesbare Seite öffnet jeder Browser; die Datei enthält dasselbe für Programme.</p>'+l2Actions(ui,A('📄 Lesbare Seite sichern','','primary'),A('🗂️ Datei (JSON) sichern')),'7-1'))+
 step(9,'[Name] löschen',card('🗑️ [Name] löschen','<p>Gelöscht wird alles von [Name]: Lernstand, Profil, Schulbewertungen, Freigaben, Geräte und Leseaufnahmen – im Speicher und auf diesem Gerät. Die anderen Geräte räumen beim nächsten Abgleich auf; [Name] kann sich danach nicht mehr anmelden. Das lässt sich nicht rückgängig machen.</p><p class="bq-muted">Tipp: vorher „📄 Daten“ sichern.</p><label class="bq-field bq-dialog-field"><span>Zur Bestätigung den Benutzernamen eintippen: <b>[benutzername]</b></span><input class="bq-input" type="text" data-demo-delete-name autocomplete="off" autocapitalize="off" spellcheck="false"></label><div class="bq-flow-nav">'+A('Endgültig löschen','','primary',false,'data-demo-delete-button disabled')+'</div>','7-1')));


}

function page8(ui){
 const A=(...args)=>l2Action(ui,...args), step=(...args)=>l2Step(8,...args), card=(...args)=>l2Card(ui,...args);
 const days=Array.from({length:31},(_,i)=>String(i+1)), months=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
 return l2Shell(ui,8,'Profil und Schule','Einstellungen für [Name] › Persönliche Einstellungen',
 step(1,'Übersicht',card('',l2Row('<strong>Profil:</strong> [Name] [Nachname] · Geburtstag: 14. März · Emoji: 🦊',A('Ändern','8-2','secondary',true))+l2Row('<strong>Schule und Klasse:</strong> Jahrgangsstufe 3 · Klasse 3B <span class="bq-muted">· Schuljahr 2026/27</span>',A('Ändern','8-3','secondary',true))+'<p class="bq-muted">Trägt Ihr Kind unter „My school“ ein – oder Sie hier. Nach der Jahrgangsstufe richten sich die Aufgaben. Eine Lehrkraft sieht Klasse und Schule nur mit Ihrer Freigabe.</p>'))+
 step(2,'Profil ändern',card('Profil ändern',l2Grid(l2Field('Vorname','[Name]'),l2Field('Nachname','[Nachname]','freiwillig'))+'<strong>Geburtstag</strong><div class="bq-actions">'+'<label class="bq-field bq-dialog-field"><strong>Tag</strong>'+l2InlineSelect('Tag','14',['–',...days])+'</label><label class="bq-field bq-dialog-field"><strong>Monat</strong>'+l2InlineSelect('Monat','März',['–',...months])+'</label>'+'<span class="bq-muted">nur Tag und Monat, für den Geburtstagsgruß</span></div><strong>Emoji</strong><div class="bq-language" role="group" aria-label="Emoji">'+ui.btn('🦊','secondary','data-l2-choice aria-pressed="true" aria-label="Fuchs"')+ui.btn('kein Emoji','secondary','data-l2-choice aria-pressed="false"')+'</div><p class="bq-muted">Das Emoji wählt Ihr Kind unter „My profile“; hier können Sie es entfernen.</p><p class="bq-muted">Jedes Feld lässt sich leeren. Alle Daten zusammen löschen Sie unter Familie › 🗑️ Löschen oder unter '+ui.inlineLink('Sicherung &amp; Daten › Daten exportieren und löschen','#seite-11')+'.</p><div class="bq-flow-nav">'+A('Speichern','8-1','primary')+'</div>','8-1'))+
 step(3,'Schule und Klasse ändern',card('Schule und Klasse ändern',l2Select('Jahrgangsstufe','3',['–','3','4'])+'<p class="bq-muted">Nach der Jahrgangsstufe richten sich die Aufgaben.</p>'+l2Grid(l2Field('Klasse','3B','freiwillig'),l2Field('Schule','–','freiwillig'))+'<div class="bq-flow-nav">'+A('Speichern','8-1','primary')+'</div>'+ui.notice('warning','Für Jahrgangsstufe 4 gibt es in Big Quest noch keine Aufgaben. Ihr Kind übt weiter mit den Aufgaben der Jahrgangsstufe 3.'),'8-1'))+
 step(4,'Neues Schuljahr · Hinweis auf der Übersicht',card('',l2Inset('<div class="bq-actions"><span>📅 <strong>Neues Schuljahr 2027/28:</strong> Ist Ihr Kind jetzt in Jahrgangsstufe 4?</span>'+A('Ja, Jahrgangsstufe 4','','secondary',true)+A('Nein, bleibt in 3','','secondary',true)+'</div>')))+
 step(5,'Schule und Klasse',card('Schule und Klasse','<p>Noch nicht eingetragen.</p><p class="bq-muted">Trägt Ihr Kind unter „My school“ ein – oder Sie hier. Nach der Jahrgangsstufe richten sich die Aufgaben. Eine Lehrkraft sieht Klasse und Schule nur mit Ihrer Freigabe.</p><div class="bq-flow-nav">'+A('Schule und Klasse ändern','8-3')+'</div>')));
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
/* L4: manuelle Evaluation und Korrektur, Auswahltexte aus f61022e standardkatalog.mjs. */
const manualAreaGroups={
 Maths:['Stellenwert, Zahlenschreibweise und Null als Platzhalter bis 9999','Zahlen vergleichen, sortieren und ordnen bis 9999','Runden auf Zehner, Hunderter und Tausender','Additionsstrategien und zweischrittige Sachaufgaben','Subtraktionsstrategien und zweischrittige Sachaufgaben','Überschlagen und Ergebnisse kontrollieren','Daten sammeln, Diagramme mit Skala und Beschriftung'],
 Science:['Längen schätzen, vergleichen und messen in cm und m','Kräfte und Anwendung naturwissenschaftlichen Verständnisses'],
 English:['Schreiben: logische Reihenfolge und verständliche Darstellung','Wortbildung und Textverständnis (Übungszuordnung)','Sprechen und Zuhören: an das Publikum denken · wird angezeigt, keine Übung in Big Quest','Sprechen und Zuhören: Meinungen äußern und besprechen'],
 Deutsch:['Anleitung schreiben (Lernziele aus der Unterrichtsaufgabe)'],
 'Library &amp; Reading':['Informationen aus verlässlichen Quellen finden und darstellen']
};
const manualExampleArea=manualAreaGroups.Maths[3];
const manualRatings=['Nicht angegeben / bitte prüfen','Requires support (RS)','Consolidating (C)','Meeting expectations (M)','Extending (E)'];
const manualText=(label,value='')=>'<label class="bq-field bq-dialog-field"><strong>'+label+'</strong><textarea class="bq-input bq-review-text">'+value+'</textarea></label>';
const manualAreas=(n,selected='')=>'<label class="bq-field bq-dialog-field"><strong data-criterion-label="Bereich in Big Quest · Kriterium">Bereich in Big Quest · Kriterium '+n+'</strong><select class="bq-select" data-manual-area aria-label="Bereich in Big Quest · Kriterium '+n+'"><option>Kein passender Bereich</option>'+Object.entries(manualAreaGroups).map(([subject,areas])=>'<optgroup label="'+subject+'">'+areas.map(area=>'<option'+(area===selected?' selected':'')+'>'+area+'</option>').join('')+'</optgroup>').join('')+'</select><small class="bq-muted" data-manual-area-info>'+(selected||'Kein passender Bereich')+'</small></label>';
const manualCriterion=(n,filled=false,source=null)=>'<fieldset class="bq-card bq-stack bq-fieldset" data-manual-criterion><legend data-criterion-title>Kriterium '+n+'</legend><label class="bq-field bq-dialog-field"><strong data-criterion-label="Kriterium">Kriterium '+n+'</strong><textarea class="bq-input bq-review-text" aria-label="Kriterium '+n+'">'+(source?source.text:filled?l2Standards[0][0]:'')+'</textarea></label><label class="bq-field bq-dialog-field"><strong data-criterion-label="Einstufung · Kriterium">Einstufung · Kriterium '+n+'</strong><select class="bq-select" aria-label="Einstufung · Kriterium '+n+'">'+manualRatings.map((r,i)=>'<option'+((source?source.rating===i:filled&&i===1)?' selected':'')+'>'+r+'</option>').join('')+'</select></label>'+manualAreas(n,source?source.area:filled?manualExampleArea:'')+(source?'<details class="bq-disclosure"><summary>Quellenbeleg</summary><div class="bq-disclosure__body"><p>'+source.evidence+'</p></div></details>':'')+'<div class="bq-flow-nav"><button type="button" class="bq-button bq-button--secondary bq-button--small" data-manual-remove'+(n===1&&!source?' disabled':'')+'>Kriterium entfernen '+n+'</button></div></fieldset>';
const claudeCriteria=[
 {text:l2Standards[0][0],rating:1,area:manualAreaGroups.Maths[3],evidence:l2Standards[0][0]+' · RS'},
 {text:l2Standards[1][0],rating:2,area:manualAreaGroups.Maths[0],evidence:l2Standards[1][0]+' · C'},
 {text:l2Standards[2][0],rating:0,area:manualAreaGroups.Maths[5],evidence:l2Standards[2][0]}
];
function manualForm(ui,filled=false,claude=false){
 const preview=claude?'9-7':filled?'9-9':'9-7';
 return '<div class="bq-stack" data-manual-eval><p><strong>Kind: [Name]</strong></p>'+l2Field('Titel der Evaluation',filled?'Addition &amp; Subtraction Milestone':'')+'<label class="bq-field bq-dialog-field"><strong>Evaluation-Datum</strong><input class="bq-input" type="date" value="2026-11-05"></label>'+l2Select('Fach',filled?'Maths':'Bitte auswählen',['Bitte auswählen','Maths','Science','English','Deutsch','Library &amp; Reading','Me as a Learner','Events'])+manualText('Learning goals')+manualText('Arbeitsanweisung')+manualText('Lehrkraft-Rückmeldung',filled?'Well done, [Name]! Next, explore different ways to make the same number …':'')+'<h2>Assessment Criteria</h2><div class="bq-stack" data-manual-criteria>'+(claude?claudeCriteria.map((c,i)=>manualCriterion(i+1,true,c)).join(''):manualCriterion(1,filled))+'</div><div class="bq-flow-nav">'+ui.btn('Kriterium hinzufügen','secondary bq-button--small','data-manual-add')+'</div>'+l2Actions(ui,l2Action(ui,'Vorschau anzeigen',preview,'primary'),l2Action(ui,'Abbrechen','9-1'))+'</div>'+(claude?'<p class="bq-notice bq-notice--info" role="status">Bitte Fach, Angaben und Einstufungen prüfen. Fehlende Einstufungen bleiben offen.</p>':'');
}
function manualPreview(ui,correction=false){
 return '<h3 class="bq-mini-title">Addition &amp; Subtraction Milestone</h3><p>05.11.2026 · Maths</p><h3 class="bq-mini-title">„Learning goals“</h3><p></p><h3 class="bq-mini-title">„Instructions“</h3><p></p><h3 class="bq-mini-title">„Teacher feedback“</h3><p>Well done, [Name]! Next, explore different ways to make the same number …</p><div class="bq-eval-mapping-row"><div>„'+l2Standards[0][0]+'“</div><div class="bq-evaluation-rating">'+ui.badge('Requires support (RS)','assessment bq-badge--rs')+'</div><span>'+manualExampleArea+' <strong class="bq-goal-mark bq-goal-mark--rs">→ Learning goal</strong></span></div><h3 class="bq-mini-title">Wirkung je Bereich</h3><ul><li><strong>M-N4: Requires support (RS)</strong> · Learning goal · Requires support (RS)</li></ul><h3 class="bq-mini-title">Wirkt in Big Quest</h3><p>Number Combinations · Learning goal</p><p>Word Problems · Learning goal</p><p class="bq-muted">Die Vorschau speichert nichts. Die Originalkriterien bleiben mit ihren Einstufungen erhalten.</p>'+l2Actions(ui,l2Action(ui,correction?'Korrektur bestätigen':'Evaluation bestätigen','9-4','primary'),l2Action(ui,'Bearbeiten',correction?'9-8':'9-6'),l2Action(ui,'Abbrechen','9-1'));
}
function page9(ui){
 const A=(...args)=>l2Action(ui,...args), step=(...args)=>l2Step(9,...args), card=(...args)=>l2Card(ui,...args);
 const toddle=l2Inset('<h3>📥 Aus Toddle</h3><p class="bq-muted">Big Quest übernimmt die in Toddle geöffnete Evaluation direkt.</p><div class="bq-flow-nav">'+A('Aus Toddle holen','9-2','primary')+'</div>');
 const paste=l2Inset('<h3>📋 Text einfügen</h3><p class="bq-muted">In Toddle die Evaluation öffnen, den Text kopieren und hier einfügen.</p><textarea class="bq-input bq-review-text" aria-label="Text aus Toddle" placeholder="Text aus Toddle hier einfügen …"></textarea><p class="bq-muted">Claude ist in der aktuellen iPad-Hülle verfügbar. Hier können Sie die Angaben lokal eingeben.</p><p class="bq-muted">Oder tragen Sie die Angaben unten selbst ein. Dabei wird nichts an Claude gesendet.</p>');
 const review='<p>Big Quest schickt diesen Text an <strong>Claude</strong> (Anthropic, USA). Claude ordnet ihn den Quests zu. Namen hat Big Quest schon durch <strong class="bq-redaction">[Name]</strong> ersetzt.</p>'+l2SampleReview()+'<p class="bq-muted">Sie können den Text hier noch ändern und löschen, was nicht mitgehen soll. Mehr dazu in der '+ui.inlineLink('Datenschutzerklärung')+'.</p>'+l2Actions(ui,A('Einverstanden, an Claude senden','9-3','primary'),A('Abbrechen','9-1'));
 const confirmed='<p><strong>Wirkt in Big Quest:</strong> Learning goal (RS) → Word Problems, wird extra geübt · Learning goal (C) → Time &amp; Numbers, kommt danach dran · Areas of Development → Number Combinations, Fractions</p>'+l2Inset('<div class="bq-actions"><span>Fractions ist noch nicht freigegeben. Erst nach der Freigabe übt Big Quest es mit.</span>'+A('Freigeben','','secondary',true)+'</div>','area')+l2Inset('<div class="bq-actions"><span>Der Fokus steht auf Manuell. Diese Evaluation ändert ihn nicht.</span>'+A('Zu Automatisch wechseln','','primary',true)+'</div>')+'<div class="bq-flow-nav">'+A('Fertig','9-1')+'</div>';
 const withdraw='<section class="bq-question bq-demo-question"><h2>Evaluation zurückziehen?</h2><p>Die Evaluation wirkt danach nicht mehr in Big Quest: keine Learning goals und kein Fokus mehr daraus. In der Liste bleibt sie als zurückgezogen sichtbar.</p>'+l2Actions(ui,A('Zurückziehen','9-1','primary'),A('Abbrechen','9-4'))+'</section>';
 return l2Shell(ui,9,'Evaluation übernehmen','[Name] · Evaluations &amp; Aufgabensteuerung › Evaluations',
 step(1,'Text holen',card('1 · Text holen',l2Grid(toddle,paste)+'<p class="bq-muted">Big Quest speichert Titel, Datum, Standards, Stufen und Übungsfokus im Bereich Ihres Kindes.</p><div class="bq-flow-nav">'+A('Weiter','9-2','primary')+'</div>'))+
 step(2,'Vor dem Senden prüfen',card('2 · Vor dem Senden prüfen',review,'9-1'))+
 step(3,'Angaben prüfen',card('Evaluation übernehmen',manualForm(ui,true,true)))+
 step(4,'Bestätigt',card('✅ Evaluation übernommen',confirmed))+
 step(5,'Zurückziehen · Rückfrage',card('',withdraw))+
 step(6,'Angaben der Evaluation · unter „Text holen“',card('Evaluation übernehmen',manualForm(ui)))+
 step(7,'Vorschau',card('Vorschau',manualPreview(ui),'9-6'))+
 step(8,'Evaluation korrigieren',card('Evaluation übernehmen',manualForm(ui,true)))+
 step(9,'Vorschau',card('Vorschau',manualPreview(ui,true),'9-8')),'‹ Evaluations','#seite-5');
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
 return l2Shell(ui,11,'Sicherung &amp; Daten','Einstellungen für [Name]',
 step(1,'Übersicht',card('','<p>Sichert den Lernstand von [Name] als Datei: Antworten, Sterne, Abzeichen, Übungsblätter, Einstellungen und Aufnahmen. Bewahren Sie die Datei zum Beispiel in „Dateien“ auf oder schicken Sie sie sich selbst. Sichern Sie am besten auf dem Gerät, auf dem Ihr Kind übt, in Big Quest vom Home-Bildschirm.</p><p><strong>Letzte Sicherung: <span class="bq-warning-text">noch nie</span></strong></p>'+l2Actions(ui,A('💾 Jetzt sichern','11-2','primary'),A('📂 Sicherung zurückspielen','11-3'))))+
 step(2,'Jetzt sichern',card('',ui.notice('success','✓ Gesichert: 312 Antworten · 54 Sterne · 6 Abzeichen · 3 Übungsblätter · 2 Aufnahmen')+'<p><strong>Letzte Sicherung:</strong> 29.11.2026</p>'))+
 step(3,'Sicherung zurückspielen',card('',restore+'<strong>Wenn die Datei nicht passt</strong>'+ui.notice('error','BQ-5001 · Das ist keine Sicherung von Big Quest.')+ui.notice('error','BQ-5002 · Diese Sicherung gehört zu einem anderen Kind.')+ui.notice('error','BQ-5003 · Die Datei ist beschädigt oder wurde verändert.')))+
 step(4,'Nach dem Zurückspielen',card('',ui.notice('success','✓ Zurückgespielt: 280 Antworten · 2 Übungsblätter · 2 Aufnahmen. Titel, Sterne und Abzeichen bleiben, wie sie waren.')+'<div class="bq-flow-nav">'+A('↩️ Zurückspielen rückgängig machen')+'</div>'+ui.notice('success','✓ Der Stand vor dem Zurückspielen ist wiederhergestellt.')))+
 step(5,'Daten exportieren und löschen',card('','<p>Eltern sichern und löschen die Daten eines Kindes unter ⚙ → „👪 Familie“ (📄 Daten, 🗑️ Löschen); dort steht auch „Mein Konto löschen“. Gelöscht wird im Speicher und auf allen Geräten der Familie, auch die Leseaufnahmen.</p><p>Ältere, verschlüsselte Stände bleiben in der Versionsgeschichte des Speichers bei GitHub; ohne Schlüssel sind sie nicht lesbar. Auf Wunsch entfernt der Admin auch sie: '+ui.inlineLink('Anleitung für den Admin')+'.</p><div class="bq-flow-nav">'+ui.link('Familie › Daten exportieren und löschen','#seite-7','text')+'</div>')));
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
 ex('Manuelle Evaluation · Kriterium, Einstufung, Bereich','.bq-field · .bq-input · .bq-review-text', '<div class="bq-stack" data-manual-eval><div class="bq-stack" data-manual-criteria>'+manualCriterion(1,true)+'</div>'+ui.btn('Kriterium hinzufügen','secondary','data-manual-add')+'</div>')+
 ex('Feldgruppe für Kriterien · auf Karte und ohne Karte','fieldset.bq-fieldset · legend','<fieldset class="bq-card bq-stack bq-fieldset"><legend>Kriterium 1</legend><label class="bq-field bq-dialog-field"><strong>Kriterium 1</strong><textarea class="bq-input bq-review-text" aria-label="Kriterium 1 auf Karte">Invented: explains place value</textarea></label></fieldset><fieldset class="bq-fieldset"><legend>Kriterium 1</legend><div class="bq-form-grid"><label class="bq-field">Kriterium 1<textarea class="bq-input bq-review-text" aria-label="Kriterium 1 ohne Karte">Invented: explains place value</textarea></label><label class="bq-field">Einstufung · Kriterium 1<select class="bq-select"><option>Consolidating (C)</option></select></label></div></fieldset>')+
 ex('Zuordnung Evaluation → Quest','.bq-eval-mapping-row · .bq-goal-mark',l2MappingRow(ui,...l2Standards[0])+l2MappingRow(ui,...l2Standards[1])+l2MappingRow(ui,...l2Standards[2]))+
 ex('Flacher Aufklapper und Berechtigung','.bq-plain-disclosure · .bq-permission-options',l2PlainDisclosure('Protokoll (1)','<ul class="bq-audit-list"><li>[Lehrkraft] · angesehen</li></ul>')+['focus','active','disabled'].map((state,i)=>'<details class="bq-plain-disclosure"><summary '+(state==='disabled'?'aria-disabled="true" tabindex="-1"':'data-state="'+state+'"')+'>'+['Fokus','Gedrückt','Deaktiviert'][i]+'</summary><div>Beispiel</div></details>').join('')+'<div class="bq-permission-options">'+ui.check('Lernstand · immer dabei','true','disabled data-required')+ui.check('Evaluations','true')+'</div>');
}

const normalUsername=value=>value.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
function setFamilyTaken(form,taken){
 const input=form.querySelector('[data-family-username]'), error=form.querySelector('[data-family-error]'), toggle=form.querySelector('[data-family-taken]');
 input.setAttribute('aria-invalid',String(taken));error.hidden=!taken;toggle.setAttribute('aria-pressed',String(taken));
}
function handle711Input(t){
 if(t.matches('[data-demo-delete-name]')){
  const section=t.closest('[data-l2-step-key]');
  const confirm=section?.querySelector('[data-demo-delete-button]');
  if(confirm)confirm.disabled=t.value.trim()!=='[benutzername]';
  return true;
 }
 if(t.matches('[data-manual-area]')){const info=t.closest('label')?.querySelector('[data-manual-area-info]');if(info)info.textContent=t.selectedOptions[0]?.textContent||'Kein passender Bereich';return true;}
 if(!t.matches('[data-family-firstname],[data-family-username]'))return false;
 const form=t.closest('[data-family-form]');if(!form)return false;
 if(t.matches('[data-family-username]')){form.dataset.usernameEdited='true';setFamilyTaken(form,false);}
 else if(form.dataset.usernameEdited!=='true'){form.querySelector('[data-family-username]').value=normalUsername(t.value);setFamilyTaken(form,false);}
 return true;
}
function syncManualCriteria(scope){
 const rows=[...scope.querySelectorAll('[data-manual-criterion]')];
 rows.forEach((row,i)=>{
  const n=i+1;row.querySelector('[data-criterion-title]').textContent='Kriterium '+n;
  row.querySelectorAll('[data-criterion-label]').forEach(label=>{const text=label.dataset.criterionLabel+' '+n;label.textContent=text;label.parentElement.querySelector('select,textarea')?.setAttribute('aria-label',text);});
  const remove=row.querySelector('[data-manual-remove]');remove.textContent='Kriterium entfernen '+n;remove.disabled=rows.length===1;
 });
}
function handle711(t){
 if(t.matches('[data-demo-delete-button]')){
  const section=t.closest('[data-l2-step-key]'), field=section?.querySelector('[data-demo-delete-name]');
  if(field?.value.trim()==='[benutzername]'){
   const target=t.closest('[data-bq-page]')?.querySelector('[data-l2-step-key="7-1"]');target?.scrollIntoView({block:'start'});const h=target?.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}
  }
  return true;
 }
 const manual=t.closest('[data-manual-eval]');
 if(manual&&t.matches('[data-manual-add],[data-manual-remove]')){
  const list=manual.querySelector('[data-manual-criteria]');
  if(t.matches('[data-manual-add]')){list.insertAdjacentHTML('beforeend',manualCriterion(list.children.length+1));syncManualCriteria(manual);list.lastElementChild.querySelector('textarea')?.focus();}
  else if(list.children.length>1){t.closest('[data-manual-criterion]')?.remove();syncManualCriteria(manual);manual.querySelector('[data-manual-add]')?.focus();}
  return true;
 }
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
return {page7,page8,page9,page10,page11,catalog711,handle711,handle711Input,handle711Change:handle711Input};
})();
