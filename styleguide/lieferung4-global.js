window.bqL4Global=(()=>{
"use strict";
/* Lieferung 4 · Inhaltsabgleich G1–4, G7–9 und 1.1–1.5.
 * Texte: App f61022e, index.html 4271–4319, 4406, 4568, 4905–4923,
 * 5058–5066, 5437–5450, 5487–5495, 5650ff, 6067ff, 6086ff, 6159, 6564.
 * Ausschließlich statische Anschauung: keine Anmeldung, kein Passwortspeicher, keine Codes.
 */
const example=(id,html,state='')=>'<section class="bq-stack" data-l4-id="'+id+'"'+(state?' data-l4-state="'+state+'"':'')+'>'+html+'</section>';
const actions=(...html)=>'<div class="bq-actions">'+html.join('')+'</div>';
const inert=(ui,label,kind='secondary')=>ui.btn(label,kind,'data-demo-action');
const field=(label,value='',secret=false)=>'<label class="bq-field"><strong>'+label+'</strong><input class="bq-input" type="'+(secret?'password':'text')+'" value="'+(secret?'':value)+'"'+(secret?' placeholder="••••"':'')+' readonly autocomplete="off"></label>';
const status=(html)=>'<div role="status" class="bq-stack">'+html+'</div>';
function loadState(ui,state){
 const error=state==='error'||state==='fehler';
 const retry=inert(ui,'Erneut versuchen','secondary bq-button--small');
 return example('G1',status(ui.notice(error?'error':'info',error?'BQ-3001 · Lernstand konnte nicht geladen werden':'⏳ Der Lernstand Ihrer Kinder wird noch geladen …',actions(retry,error?ui.link('Meldungen und Lösungen ›','#seite-3','text'):''))),error?'error':'loading');
}
function recoveryCode(ui){
 return ui.card('Ihr Wiederherstellungscode',
  '<p><strong>✓ Passwort geändert. Sie sind jetzt angemeldet.</strong></p><p class="bq-muted">Bitte sichern Sie jetzt den neuen Wiederherstellungscode oder tippen Sie auf „Später“.</p>'+
  '<p class="bq-muted">Mit diesem Code wählen Sie ein neues Passwort, falls Sie Ihres vergessen. Er wird nur jetzt angezeigt. Bitte sichern Sie ihn – im Passwortspeicher und zusätzlich als Datei.</p>'+
  '<p><span class="bq-masked-code" aria-label="Verdeckter Wiederherstellungscode">••••-••••</span></p>'+
  field('Eintrag im Passwortspeicher','[benutzername] (Wiederherstellungscode)')+
  field('Wiederherstellungscode','',true)+
  actions(inert(ui,'🔑 Im Passwortspeicher sichern','primary'),inert(ui,'📄 Als Datei sichern'),inert(ui,'Später')));
}
function lostAccess(ui){
 return ui.card('BQ-2001 · Zugang verloren',
  '<h3>Was ist passiert?</h3><p>Sie kommen nicht mehr in den Elternbereich: Das Passwort ist vergessen, und der Wiederherstellungscode ist nicht mehr da.</p>'+
  '<h3>Was bedeutet das für Ihr Kind?</h3><p>Ihr Kind kann weiter üben. Der Lernstand bleibt erhalten.</p>'+
  '<h3>Was Sie tun können</h3><p>Suchen Sie den Wiederherstellungscode in Ihrem Passwort-Manager oder in Ihren Dateien. Big Quest hat ihn beim ersten Passwort als Datei angeboten. Ist er nicht mehr da, wenden Sie sich an den Admin. Der Admin prüft Ihre Anfrage und hilft Ihnen zu einem neuen Zugang.</p>'+
  '<p class="bq-muted">Diesen Hinweis finden Sie auch auf der Anmeldeseite unter „❓ Help“.</p>')+
  ui.card('Passwort vergessen?','<p class="bq-muted">Geben Sie Ihren Benutzernamen und Ihren Wiederherstellungscode ein. Danach wählen Sie ein neues Passwort. Sie sind sofort wieder angemeldet; den neuen Code sichern Sie im geöffneten Bereich.</p>'+
  field('Benutzername','[benutzername]')+field('Wiederherstellungscode','',true)+
  actions(inert(ui,'Weiter','primary'),inert(ui,'‹ Zurück','secondary bq-button--small')))+
  ui.card('Neues Passwort wählen','<p class="bq-muted">Wählen Sie ein neues Passwort. Es gilt danach auf allen Ihren Geräten. Sie sind sofort wieder angemeldet; den neuen Wiederherstellungscode sichern Sie im geöffneten Bereich.</p>'+
  '<div class="bq-row"><p>Vorschlag: <strong>••••</strong></p>'+actions(inert(ui,'Übernehmen','secondary bq-button--small'),inert(ui,'Anderer Vorschlag','secondary bq-button--small'))+'</div>'+
  field('Neues Passwort','',true)+field('Passwort wiederholen','',true)+
  actions(inert(ui,'Passwort speichern','primary'),inert(ui,'‹ Zurück','secondary bq-button--small')));
}
function globalStates(ui){
 return '<div class="bq-stack" data-l4-global>'+
  loadState(ui,'loading')+loadState(ui,'error')+
  example('G2',status(ui.notice('warning','Dieses Kind ist in dieser Ansicht nicht verfügbar. Wählen Sie ein Kind, auf das Sie Zugriff haben.')),'unavailable')+
  example('G2',status(ui.notice('warning','Der Lernstand dieses Kindes ist auf diesem Gerät nicht verfügbar. Sie können Meldungen und Lösungen prüfen.',ui.link('Meldungen und Lösungen','#seite-3','text'))),'no-content')+
  example('G3',ui.parentHeader('children'),'children')+
  example('G3',ui.parentHeader('nodata'),'nodata')+
  example('G4',ui.notice('warning','🧪 <strong>Hier stehen Testdaten.</strong>',actions(inert(ui,'▶ Als Testkind spielen','primary'),inert(ui,'Zurück zu echten Daten'))),'testdata')+
  example('G7',ui.parentHeader('lock'),'lock')+
  example('G8',recoveryCode(ui),'password-changed')+
  example('G9',lostAccess(ui),'lost-access')+
 '</div>';
}
function glance(ui,first){
 const date=first?'erster Besuch':'Mo, 23.11.2026';
 return ui.card('','<div class="bq-row"><h2 class="bq-title-large">Auf einen Blick · [Name]</h2><small class="bq-muted">Ihr letzter Besuch: '+date+'</small></div>'+
  (first?'':'<p>🌱 Seit Ihrem letzten Besuch wurde nicht geübt.</p>')+
  '<p>🧭 <strong>Titel: Explorer</strong> · Nächstes Ziel: Investigator · Noch 3 sichere Quests '+ui.dots(['na','na','na'])+'</p>');
}
function overviewStates(ui){
 return '<div class="bq-stack" data-l4-overview>'+
  example('1.1',ui.notice('warning','⚠️ Datenumzug nicht abgeschlossen',ui.link('Ansehen','#seite-11','secondary bq-button--small')))+
  example('1.2',ui.notice('info','👋 Neu hier?',ui.link('Erste Schritte','#seite-3','secondary bq-button--small')))+
  example('1.3',ui.notice('info','📄 Blatt 3 · 22.11.2026 ist noch offen. Ihr Kind trägt die Antworten selbst ein: Startseite → „My sheets“.',ui.link('Stand ansehen','#seite-4','secondary bq-button--small')))+
  example('1.4','<div class="bq-quiet-lines"><p>🎯 Aufgaben wählen Sie selbst · '+ui.inlineLink('Anpassen ›','#seite-4')+'</p></div>')+
  example('1.5',glance(ui,true),'first-visit')+
  example('1.5',glance(ui,false),'no-practice')+
 '</div>';
}
return {globalStates,overviewStates,loadState};
})();
