window.bqL6Meldungen=(()=>{
"use strict";
/* Seite 19 · Hinweise und Meldungen (Peter, 07.12.2026).
 * Texte und Orte: App 0.165.2 (main bd0d137), index.html
 * parentHeaderHTML 5436ff, kontoZeileHTML 6346ff, parentLoadingHTML 6562ff,
 * migrLine 4402ff, newHereLine 4565ff, Übungsblatt-Hinweis 4314, myKidsNote 5315ff,
 * Kind nicht verfügbar 5058/5066, kontoCodeHinweisBinden 6154ff., schoolYearLine 3761ff.
 * Jede Meldung erscheint dort, wo die App sie zeigt: Kopfzeile, darunter die Seite.
 */
/* Wie in der App: Text und Knopf als direkte Teile der Hinweiszeile (p.phow → .bq-notice). */
const appNotice=(kind,inner,tag='p',attrs='')=>'<'+tag+' class="bq-notice'+(kind?' bq-notice--'+kind:'')+'"'+attrs+'>'+inner+'</'+tag+'>';
const small=(ui,label,kind='secondary')=>ui.btn(label,kind+' bq-button--small','data-demo-action');
const info=ui=>ui.btn('ⓘ','icon bq-button--text bq-button--info','aria-label="Info" data-demo-action');
const syncLine=(ui,parts)=>'<p class="bq-row bq-muted" role="status" data-sync-line>'+parts.join(' · ')+' '+info(ui)+'</p>';
const lastSync='🔄 Letzter Abgleich: vor 5 Min.';
/* Kopfzeile wie in der App: Leiste, Testdaten-Zeile, Abgleichzeile (in dieser Reihenfolge, alles in der Karte). */
function head(ui,o={}){
 let h=ui.parentHeader(o.nodata?'nodata':'closed');
 if(o.child)h=h.replace(/<span data-parent-name>[^<]*<\/span>/,'<span>'+o.child+'</span>');
 const inside=(o.test||'')+syncLine(ui,o.sync||[lastSync]);
 h=h.replace(/<\/section>$/,inside+'</section>');
 return '<div class="bq-parent-head">'+(o.overview?'<div class="bq-parent-head-child">'+ui.childBrandHeader()+'</div>':'')+h+'</div>';
}
const quiet=ui=>'<div class="bq-quiet-lines"><p>🎯 Aufgaben wählt Big Quest automatisch · '+ui.inlineLink('Anpassen ›','#seite-4')+'</p></div>';
const entry=(n,label,place,content)=>'<section class="bq-stack" data-l6-entry="'+n+'"><h2 class="bq-step-label"><span>'+n+'</span> '+label+' · '+place+'</h2>'+content+'</section>';
function page19(ui){
 const e=[
  entry(1,'Datenumzug nicht abgeschlossen','Übersicht oben · wenn ältere Daten auf diesem Gerät nicht vollständig umgezogen sind',
   head(ui,{overview:true})+appNotice('','⚠️ Datenumzug nicht abgeschlossen '+ui.link('Ansehen','#seite-11','secondary bq-button--small'))+quiet(ui)),
  entry(2,'Neu hier?','Übersicht oben · bis ein Elternteil auf diesem Gerät „Das Konzept von Big Quest“ einmal geöffnet hat',
   head(ui,{overview:true})+appNotice('','👋 Neu hier? '+ui.link('Erste Schritte','#seite-3','secondary bq-button--small'))+quiet(ui)),
  entry(3,'Übungsblatt offen','Übersicht oben · wenn ein Übungsblatt noch nicht fertig eingetragen ist',
   head(ui,{overview:true})+appNotice('','📄 Blatt 3 · 22.11. ist noch offen. Ihr Kind trägt die Antworten selbst ein: Startseite → „My sheets“. '+ui.link('Stand ansehen','#seite-4','secondary bq-button--small'))+quiet(ui)+
   '<h3 class="bq-step-label" data-l6-variant>Bei mehreren offenen Blättern</h3>'+appNotice('','📄 3 Übungsblätter sind noch offen. Ihr Kind trägt die Antworten selbst ein: Startseite → „My sheets“. '+ui.link('Stand ansehen','#seite-4','secondary bq-button--small'))),
  entry(4,'Lernstand wird geladen','alle Elternseiten, unter der Kopfzeile · solange der Lernstand noch nicht da ist',
   head(ui,{overview:true})+appNotice('','⏳ Der Lernstand Ihrer Kinder wird noch geladen … '+small(ui,'Erneut versuchen'),'div',' role="status"')+quiet(ui)),
  entry(5,'Lernstand konnte nicht geladen werden','alle Elternseiten, unter der Kopfzeile · wenn das Laden fehlschlägt',
   head(ui,{overview:true})+appNotice('error','BQ-3001 · Lernstand konnte nicht geladen werden '+small(ui,'Erneut versuchen')+' <span>'+ui.inlineLink('Meldungen und Lösungen ›','#seite-3')+'</span>','p',' role="status"')+quiet(ui)),
  entry(6,'Kind in dieser Ansicht nicht verfügbar','statt der Seite · wenn ein Link zu einem Kind führt, auf das kein Zugriff besteht',
   head(ui)+appNotice('','Dieses Kind ist in dieser Ansicht nicht verfügbar. Wählen Sie ein Kind, auf das Sie Zugriff haben.','p',' role="status"')),
  entry(7,'Lernstand nicht auf diesem Gerät','statt der Übersicht · wenn der Lernstand des gewählten Kindes auf diesem Gerät fehlt',
   head(ui,{overview:true})+appNotice('','Der Lernstand von [Name] ist auf diesem Gerät nicht verfügbar. Sie können Meldungen und Lösungen prüfen.','p',' role="status"')+'<a class="bq-guide-link" href="#seite-3"><div><strong>Meldungen und Lösungen</strong></div><span aria-hidden="true">›</span></a>'),
  entry(8,'Testdaten','Kopfzeile · wenn ein Testkind ausgewählt ist',
   head(ui,{overview:true,child:'[Testkind]',test:appNotice('warning','🧪 <strong>Hier stehen Testdaten.</strong>'+ui.btn('▶ Als Testkind spielen','primary','data-demo-action')+ui.btn('Zurück zu echten Daten','secondary','data-demo-action'),'div')})+quiet(ui)),
  entry(9,'Kein Kind zugeordnet','statt der Übersicht · Elternteil ohne Kind',
   head(ui,{overview:true,nodata:true})+appNotice('','👧 Ihnen ist noch kein Kind zugeordnet.')+
   '<h3 class="bq-step-label" data-l6-variant>Lehrkraft oder Admin ohne Freigabe</h3>'+head(ui,{overview:true,nodata:true})+appNotice('','👧 Noch keine Freigabe: Den Lernstand eines Kindes sehen Sie, sobald die Eltern Ihnen Einblick geben. Das tun sie auf dem Gerät, auf dem ihr Kind übt.')),
  entry(10,'Meine Kinder','statt der Übersicht · Kinder zugeordnet, ihr Lernstand liegt nur auf dem Gerät des Kindes',
   head(ui,{overview:true,nodata:true})+ui.card('Meine Kinder','<p>👧 [Name] übt auf einem eigenen Gerät. Den Lernstand sehen Sie dort.</p>')),
  entry(11,'Passwort geändert','unter der Kopfzeile · nach „Passwort vergessen?“ und neuem Passwort',
   head(ui,{overview:true})+window.bqL4Global.recoveryCode(ui)),
  entry(12,'Meldungen der Abgleichzeile','Kopfzeile, alle Elternseiten · je nach Stand des Abgleichs',
   head(ui,{sync:['📴 Kein Netz – wird nachgeholt.',lastSync]})+
   head(ui,{sync:['🔑 Der Zugangscode dieses Geräts passt nicht mehr (abgelaufen oder ungültig). '+small(ui,'Gerät neu verbinden'),lastSync]})+
   head(ui,{sync:['⏳ Gerade zu viele Abgleiche – ab 14:30 geht es weiter.',lastSync]})+
   head(ui,{sync:['<b>⚠️ Dieses Gerät wurde entfernt. Bitte melden Sie sich hier neu an.</b> '+small(ui,'Neu anmelden','primary'),lastSync]})+
   head(ui,{sync:['<b>⚠️ Ihr Zugang wurde auf einem anderen Gerät neu abgesichert. Bitte melden Sie sich hier neu an.</b> '+small(ui,'Neu anmelden','primary'),lastSync]})+
   head(ui,{sync:['⏳ [Name]: Aufnahme noch offen. '+small(ui,'Familie öffnen'),lastSync]})+
   head(ui,{sync:['⚠️ [Name]: Aufnahme fehlgeschlagen. '+small(ui,'Familie öffnen'),lastSync]})+
   head(ui,{sync:['⏳ [Name]: Ein Elternteil muss die Aufnahme fertigstellen.',lastSync]})+
   head(ui,{sync:['⚠️ [Name]: Aufnahme fehlgeschlagen. Bitte Elternteil fragen.',lastSync]})+
   head(ui,{sync:[lastSync,'<span>BQ-3002 · 1 gespeicherte Zurückweisung '+ui.inlineLink('Details und Lösung','#seite-3')+'</span>']})),
  entry(13,'Neues Schuljahr','Übersicht oben · wenn ein neues Schuljahr begonnen hat und die Jahrgangsstufe noch aus dem alten stammt',
   head(ui,{overview:true})+appNotice('','📅 Neues Schuljahr 2027/28: Ist [Name] jetzt in Jahrgangsstufe 4? '+small(ui,'Ja, Jahrgangsstufe 4')+' '+small(ui,'Nein, bleibt 3'))+quiet(ui)+
   '<h3 class="bq-step-label" data-l6-variant>In der höchsten Jahrgangsstufe</h3>'+appNotice('','📅 Neues Schuljahr 2027/28: Bleibt [Name] in Jahrgangsstufe 6? '+small(ui,'Ja')))
 ];
 return '<div class="bq sg-preview bq-stack" data-bq-page="19">'+e.join('')+'</div>';
}
return {page19};
})();
