/* Lieferung 4 · G6 · PR #387 f61022e, index.html: administrationHTML,
   adminInviteHTML, accountsAdminHTML, kontoGeraeteHTML, kontoLoeschenInfoHTML,
   versionAdminHTML, releaseAdminHTML. All account/device values are synthetic.
   No actual account, invitation, device, credential, update or deletion operation. */
window.bqL4Admin=(()=>{
"use strict";
const section=(title,body)=>'<details class="bq-card bq-card-disclosure" data-l4-id="G6" open><summary><h2>'+title+'</h2></summary><div class="bq-stack">'+body+'</div></details>';
const nested=(title,body,open=false)=>'<details class="bq-inline-disclosure"'+(open?' open':'')+'><summary>'+title+'</summary><div class="bq-inline-body">'+body+'</div></details>';
const action=(ui,label,kind='secondary',target='')=>ui.btn(label,kind,target?'data-l2-step="'+target+'"':'data-demo-action');
const actionRow=(...parts)=>'<div class="bq-actions">'+parts.join('')+'</div>';
const field=(label,value='',readonly=false)=>'<label class="bq-field bq-dialog-field"><strong>'+label+'</strong><input class="bq-input" type="text" value="'+value+'" autocomplete="off"'+(readonly?' readonly':'')+'></label>';
const qr=()=>'<span class="bq-qr-placeholder" role="img" aria-label="Nicht scanbarer Code-Platzhalter"><span aria-hidden="true"></span></span>';
const masked=()=>'<span class="bq-masked-code" aria-label="Verdeckter Startcode">••••-••••</span>';

function invitation(ui){
 const form='<section class="bq-card bq-stack" data-l2-step-key="18-invitation"><div>'+action(ui,'‹ Zurück','secondary','18-invite-overview')+'</div><h2>➕ Elternteil einladen</h2><p class="bq-muted">Rolle fest: Elternteil. Kind, Lehrkraft und weiterer Admin sind hier nicht dabei. Familien- und Kindverwaltung laufen später im Elternkonto.</p>'+
 field('Benutzername','[benutzername]')+field('Anzeigename (optional)','[Name]')+
 '<label class="bq-field bq-dialog-field"><strong>Einladungssprache</strong><select class="bq-select"><option>Deutsch</option><option>English</option></select></label>'+
 '<div>'+action(ui,'Einladung erstellen','primary','18-invitation-created')+'</div></section>';
 const created='<section class="bq-card bq-stack" data-l2-step-key="18-invitation-created"><h2>📷 Elternteil-Einladung für [Name]</h2><p class="bq-muted">Auf dem Gerät dieses Elternteils den QR-Code mit der Kamera öffnen oder den Link verwenden. Danach legt die Person ihr eigenes Passwort fest. Kinder und Familie kommen später im Elternkonto dazu. Ohne Kamera: Benutzername und Startcode eintippen.</p>'+
 '<div class="bq-qr-row">'+qr()+'</div><p class="bq-muted">Benutzername: <b>[benutzername]</b> · Startcode: '+masked()+'<br>Gilt einmal, bis 12.12., 18:00. Nur persönlich zeigen.</p>'+
 field('Link','[Link]',true)+'<p class="bq-muted">Einladungssprache: <b>Deutsch</b></p><p class="bq-muted">⏳ Warte auf die erste Anmeldung …</p>'+
 ui.exitAction('✉️ Einladung sichern','invite')+actionRow(action(ui,'Zurückziehen'),action(ui,'Fertig','secondary','18-invite-overview'))+'</section>';
 return '<div data-l2-step-key="18-invite-overview" class="bq-stack"><p class="bq-muted">Hier legen Sie nur ein Elternkonto an. Kinder und Familienverwaltung laufen danach im Elternkonto. Lehrkraft, weiterer Admin oder Kind sind hier nicht dabei.</p><div>'+action(ui,'➕ Elternteil einladen','secondary','18-invitation')+'</div>'+
 '<h3>Offene Einladungen</h3><div class="bq-table-row"><span>[Name] – Elternteil, gültig bis 12.12., 18:00</span>'+action(ui,'Zurückziehen','secondary bq-button--small')+'</div></div>'+form+created;
}
function accountOverview(ui){
 const rows=[
  ['[benutzername]','Erwachsen','04.12.'],
  ['[benutzername2]','Kind','05.12.'],
  ['[lehrkraft]','Erwachsen, Lehrkraft','–'],
  ['[admin]','Erwachsen, Admin','05.12.'],
  ['[testkind]','Kind, Testkind','04.12.']
 ];
 return '<table class="bq-data-table"><thead><tr><th scope="col">Benutzername</th><th scope="col">Art</th><th scope="col">Zuletzt auf diesem Gerät</th></tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+ui.esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function devices(ui){
 const row=(icon,label,info,remove=false,strike=false)=>'<div class="bq-table-row"><div><p>'+icon+' '+(strike?'<s>':'')+'<strong>'+label+'</strong>'+(strike?'</s>':'')+'</p><p class="bq-muted">'+info+'</p></div>'+(remove?action(ui,'Entfernen','secondary bq-button--small'):'')+'</div>';
 return '<h3>Meine Geräte</h3>'+
 row('📍','[Gerät] (dieses Gerät)','seit 01.12., 09:00 · zuletzt 05.12., 09:00')+
 row('📱','[Gerät 2]','seit 01.12., 10:00 · zuletzt 04.12., 18:00',true)+
 row('📱','[Gerät 3]','seit 01.12., 11:00 · zuletzt 03.12., 09:00 · wird beim nächsten Abgleich entfernt')+
 row('📱','[Gerät 4]','seit 01.12., 12:00 · zuletzt 02.12., 09:00 · entfernt am 03.12., 12:00',false,true)+
 '<div>'+action(ui,'📲 Weiteres Gerät verbinden')+'</div><h3>Zugang neu absichern</h3>'+
 '<p class="bq-muted">Benutzen Sie das, wenn jemand Ihr Passwort kennen könnte. Sie setzen ein neues Passwort, sichern Ihren Zugang neu ab und bekommen einen neuen Wiederherstellungscode. Den sichern Sie danach bitte gleich. Auf anderen Geräten melden Sie sich danach mit dem neuen Passwort neu an.</p><div>'+action(ui,'🔑 Zugang neu absichern')+'</div>';
}
function deleteInfo(ui){
 return '<p>Eltern sichern und löschen die Daten eines Kindes unter ⚙ → „👪 Familie“ (📄 Daten, 🗑️ Löschen); dort steht auch „Mein Konto löschen“. Gelöscht wird im Speicher und auf allen Geräten der Familie, auch die Leseaufnahmen.</p>'+
 '<p>Ältere, verschlüsselte Stände bleiben in der Versionsgeschichte des Speichers bei GitHub; ohne Schlüssel sind sie nicht lesbar. Auf Wunsch entfernt der Admin auch sie: '+ui.inlineLink('Anleitung für den Admin')+'.</p>';
}
// Public release-note text from werkzeug/releases.mjs at f61022e, no account data.
// The version is the package version; unavailable build metadata stays a placeholder.
const releaseEntries=
[
  {
    "version": "V 0.165.2 (Betaversion)",
    "date": "[Datum]",
    "groups": [
      [
        "Bugfix",
        [
          "Abgeschlossene Hintergrundprüfungen ersetzen geöffnete Rückfragen nicht mehr unnötig. Wird eine Rückfrage beim Aktualisieren der Ansicht geschlossen, kehrt der Fokus zu ihrem aktuellen Auslöser zurück.",
          "Hilfe und die drei Menüziele sind echte Links für das ausgewählte Kind und kennzeichnen die aktuelle Seite. Kompakte Fachpfeile und die innere Aktionszeile der Quest-Details folgen ihren ursprünglichen gemeinsamen Bausteinen.",
          "Nebenaktionen, Häkchen, Quest-Schalter und die bestehende Kachel Practise Today behalten nach Aktualisierungen ihre gemeinsame Gestaltung. In Quest-Details stehen Herkunft, Übungsstand und Fortschritt in den vorgesehenen Zeilen.",
          "Die Hilfe gliedert ihre Antworten und die vollständige Zuordnung von Standards zu Quests für Eltern; Lehrkräfte und Admins mit Schulfreigabe finden die Zuordnung weiter unter den Evaluations. Evaluations-Details lassen sich mit der Tastatur aufklappen; ausstehende Evaluations folgen der bewerteten Liste. Beim Prüfen des Textes stehen Senden und Abbrechen nebeneinander.",
          "Die Übersicht zeigt den tatsächlichen Titelfortschritt und die letzten Inhaltsdaumen. Bei kompakten Learning-goal-Zeilen bleibt der ausführliche Verlauf in der bestehenden Fachansicht erreichbar. Familie und Abzeichen nutzen die gemeinsamen Bausteine."
        ]
      ]
    ]
  },
  {
    "version": "V 0.165.1 (Betaversion)",
    "groups": [
      [
        "Bugfix",
        [
          "Die Aufgabensteuerung gliedert Fokusthemen, zusätzliche und abgeschlossene Learning goals mit Fach, Herkunft und Aktionen. Moduswechsel nutzen eine zugeordnete Rückfrage. Evaluations haben kompakte Zusammenfassungen und gegliederte Details.",
          "Der Lernverlauf unterscheidet erledigte, aktuelle und zukünftige Schritte korrekt. Schulische Ausgangspunkte, Sechseranzeige, Statistik, Hilfethemen, Zusatzinhalte und Kinder-Questlisten verwenden die gemeinsamen Bausteine. Lernregeln und gespeicherte Daten bleiben gleich."
        ]
      ]
    ]
  },
  {
    "version": "V 0.165 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Der Elternbereich hat eine kompakte Kindauswahl, Hilfe und ein Menü mit ausgeschriebenen Sprachen. Die Übersicht zeigt, wer die Aufgaben wählt, und bietet ohne eingetragene Evaluation einen direkten Einstieg.",
          "Ein Kind wird auf einer Karte angelegt; der vorgeschlagene Benutzername bleibt änderbar. Erste Schritte, kurze Antworten, Über Big Quest und Informationen zum Exportieren und Löschen haben feste Orte. Vor dem Verlassen von Big Quest oder dem Öffnen unterstützter Teilen-Funktionen erklärt eine Rückfrage direkt am Auslöser, was geschieht."
        ]
      ]
    ]
  },
  {
    "version": "V 0.164 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Eltern- und Kinderbereich verwenden jetzt einheitliche Farben, Schriften, Karten und Bedienelemente. Hell und Dunkel folgen dem Gerät, auch beim Wechsel in der geöffneten Ansicht."
        ]
      ],
      [
        "Bugfix",
        [
          "Bedienelemente und eigenständige Links haben mindestens 44 × 44 Pixel große Tippflächen; Links im Fließtext behalten den normalen Zeilenabstand. Geschlossene Hilfekarten bleiben kompakt. Texte, Lernregeln und Navigation bleiben wie in 0.163; Elternmenü und Seitenaufbau folgen in einem getrennten Schritt."
        ]
      ]
    ]
  },
  {
    "version": "V 0.163 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Die Einstellungen sind nach Kind und Familie gegliedert. Fünf Extras lassen sich ausschalten. Familien können die erste Anmeldung eines neuen Kindes auf diesem Gerät öffnen; das Elternteil wird abgemeldet, ein Geschwisterkind bleibt verfügbar.",
          "Geburtstage verwenden nur Tag und Monat. Eltern können Profilfelder einzeln leeren, auch das Emoji. Beim Öffnen des Elternbereichs erhält ein aktueller alter Geburtstag mit Jahr einen neuen Eintrag ohne Jahr. Historische signierte Einträge bleiben bis zum Speicherwechsel unverändert.",
          "Sicherungen lassen sich im Ereignisbau zurückspielen und einmal rückgängig machen, einschließlich Ersetzen der Aufnahmen und Wiederherstellen der vorherigen Auswahl nach einem Neustart. Ungültige Aufnahmen und fehlgeschlagene Schreibvorgänge melden einen Fehler statt einen falschen Erfolg. Erreichte Titel, Sterne, höhere Abzeichenstände und der Wissensbaum bleiben; ein Erstbonus wird nicht erneut vergeben. BQ-5001, BQ-5002 und BQ-5003 erklären unpassende Sicherungsdateien."
        ]
      ],
      [
        "Bugfix",
        [
          "Gewählte Inhaltsdaumen sind hervorgehoben und zeigen kurz Thanks! Wiederholtes Tippen schreibt keinen weiteren Daumen. Kalenderdateien verweisen auf die laufende Big-Quest-Adresse. Einladungen verwenden neutrale Texte und Benutzername.",
          "Quest-Freigaben verwenden Schalter und die Anzahl freier Quests. Der Ladefortschritt folgt der gespeicherten Sprache, beim Sprachwechsel bleibt die Lesestelle erhalten und der aktive Fokusmodus ist sichtbar. Fachnamen entsprechen dem Kinderbereich; der Elternbereich beginnt mit seiner eigenen Kopfzeile. Die Lehrkraft-Ansicht zeigt den Lesezugriff mit Enddatum; die Rollenprüfung bleibt als eigener Sicherheitsauftrag offen. Das Finden neuer entfernter moderner Konten und die Zustellung bleiben eine bestehende Produktgrenze."
        ]
      ]
    ]
  },
  {
    "version": "V 0.162.1 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Jedes verfügbare Adventstürchen zeigt nach jeder Antwort eine bebilderte Folge von Nussknacker und Mausekönig. Beim erneuten Öffnen lässt sie sich direkt in der Lesesprache des Kindes lesen. Alle 24 mitgelieferten Bilder sind auch offline enthalten."
        ]
      ]
    ]
  },
  {
    "version": "V 0.162 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Evaluations & Aufgabensteuerung bündelt Evaluations, Fokus, Learning goals, Quest-Freigaben und Übungsblätter. Wechsel zwischen Automatisch und Manuell fragen nach. Ohne Evaluation folgt der Fokus dem Übungsstand oder dem ganzen Startpaket.",
          "Vor dem Senden einer Evaluation an Claude (Anthropic, USA) ersetzt Big Quest die Namen der Familienkinder auf diesem Gerät. Eltern prüfen den bearbeitbaren Text und erlauben den Versand für genau diese Evaluation. Dafür ist die aktualisierte iPad-Hülle erforderlich; manuelle Eingabe bleibt verfügbar.",
          "Kinder melden eine gesperrte Coming-up-Quest mit „We did this at school!“. Eltern erhalten die Meldung und können freigeben oder „Nicht jetzt“ wählen. Die Elternanmeldung wartet auf die Daten aller Kinder, mit Ladefortschritt, Wartehinweis und Hilfe bei Problemen."
        ]
      ]
    ]
  },
  {
    "version": "V 0.161.2 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Der Adventskalender zeigt 24 Weihnachtspäckchen mit festlichen Bildern und dem Nikolaus am 6. Dezember. Türnummern und Haken geöffneter Türchen bleiben sichtbar. Vertraute Fragen und Witze begleiten jedes verfügbare Türchen."
        ]
      ]
    ]
  },
  {
    "version": "V 0.161.1 (Betaversion)",
    "groups": [
      [
        "Bugfix",
        [
          "Der Elternbereich behält Lesepositionen und offene Abschnitte beim Zurückkehren und beim Sprachwechsel. Quest-Karten und Hilfeabschnitte starten geschlossen, mit einheitlichen Aufklapppfeilen und klaren Themenlinks. Big-Quest-Kopf und Motto erscheinen auch im Erwachsenenbereich.",
          "BQ-1001 bietet einen Wiederholungsversuch nur am aktuellen, berechtigten Fehlerhinweis. BQ-3002 erklärt gespeicherte Abgleichzurückweisungen mit gespeichertem Grund und Zeitpunkt, ehrlichem Status und manuellem Adminweg. Ablehnungsverlauf und Sicherheitsprüfungen bleiben erhalten."
        ]
      ]
    ]
  },
  {
    "version": "V 0.161.0 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Die Elternübersicht führt direkt zu einzelnen Quests. Fachseiten zeigen Assessment, Lernverlauf und festgehaltene Erfolge; Aufgaben lassen sich ohne gespeicherte Antworten ansehen. Die Hilfe bietet erste Schritte, kurze Antworten und Meldungen mit Lösungen; die bisherigen Übungssteuerungen bleiben im Übergang erreichbar."
        ]
      ],
      [
        "Bugfix",
        [
          "Der Adventskalender erscheint vom 1. bis 24. Dezember unter den Fächern. Danach wird er ohne leeren Kalenderkasten ausgeblendet."
        ]
      ]
    ]
  },
  {
    "version": "V 0.160.0 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Big Quest verwendet ein eigenes Motto, eigene Leitgedanken und Abzeichennamen. Übernommene Evaluationsüberschriften bleiben erhalten; ältere Evaluations zeigen eine neutrale Überschrift."
        ]
      ]
    ]
  },
  {
    "version": "V 0.152.9 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Quest-Karten zeigen ein Kennzeichen: 🧩 Learning goal, 🎯 Focus oder 🌱 New. So sieht das Kind direkt, wo Üben gerade lohnt."
        ]
      ]
    ]
  },
  {
    "version": "V 0.152.8 (Betaversion)",
    "groups": [
      [
        "User Story",
        [
          "Big Quest zeigt Evaluations, Learning goals und Einstufungen in den Originalbegriffen der Schule. Lehrkrafttexte bleiben im Wortlaut erhalten."
        ]
      ],
      [
        "Bugfix",
        [
          "Die Hilfe erklärt die Übernahme durch Eltern. Der Sicherungstipp lädt zum Sichern des Lernstands ein."
        ]
      ]
    ]
  },
  {
    "version": "V 0.152.7 (Betaversion)",
    "groups": [
      [
        "Bugfix",
        [
          "Offline bestätigte Schulbewertungen werden auch nach einem Wechsel des Kontoschlüssels auf weitere berechtigte Geräte übertragen.",
          "Beim Update werden zuvor übersprungene Schulbewertungen nachgelesen, ohne doppelte Fassungen anzulegen."
        ]
      ]
    ]
  },
  {
    "version": "V 0.152.6 (Betaversion)",
    "groups": [
      [
        "Epic",
        [
          "Die möglichen Sterne werden vor jeder Aufgabe angezeigt. Leichte und normale Aufgaben aus schon einmal sicheren Quests bringen bei direkter Wahl keine weiteren Sterne.",
          "Der vergrößerbare Wissensbaum wächst mit sicheren Quests, Stufe E und erstmals gelösten Neuland-Aufgaben."
        ]
      ],
      [
        "User Story",
        [
          "Neue Blätter, Blüten und Früchte schalten verlässlich eine Geschichte oder einen besonderen Witz frei.",
          "Ein Tageswort ergänzt den Kinderbereich; Eltern erhalten eine tägliche Gesprächsfrage. Witze, Pisolala und Tageswort lassen sich freiwillig mit 👍 oder 👎 bewerten.",
          "Beim Update bleiben erreichte Titel, gesammelte Sterne und gewachsene Baumzeichen erhalten."
        ]
      ],
      [
        "Bugfix",
        [
          "Neue Schulbewertungen aktualisieren nach dem Abgleich auch den automatischen Übungsfokus.",
          "Specific Examples vermeidet auch bei seltenen Auswahlkombinationen doppelte Aufgaben."
        ]
      ]
    ]
  },
  {
    "version": "V 0.152.5 (Betaversion)",
    "date": "20.11.2026 12:29",
    "groups": [
      [
        "Epic",
        [
          "Auf der Testinstanz können Eltern Schulevaluationen erfassen, korrigieren und zurücknehmen."
        ]
      ],
      [
        "User Story",
        [
          "Die Tagesrunde kann passende Subtraktions- und Rundungsaufgaben aufnehmen. Der Fassungsverlauf zeigt, ob der App-Speicher die Bewertung bestätigt hat."
        ]
      ],
      [
        "Bugfix",
        [
          "Bestätigte Einstufungen je Kriterium wirken auf Schullücken, automatischen Fokus und Startschwierigkeit.",
          "Nach dem Upgrade werden zuvor übersprungene Schulbewertungen beim Abgleich nachgeholt.",
          "Unter „Weiteres Gerät verbinden“ lässt sich der Verbindungslink mit „Link kopieren“ übernehmen."
        ]
      ]
    ]
  },
  {
    "version": "V 0.152 (Betaversion)",
    "groups": [
      [
        "Epic",
        [
          "Der Admin kann jetzt ein Elternkonto direkt in der App einladen."
        ]
      ],
      [
        "User Story",
        [
          "Unter Administration gibt es dafuer einen eigenen Bereich mit Link, QR-Code und offenen Einladungen.",
          "Der Admin legt dabei nur das Elternkonto an; Kind, Lehrkraft und Familienzuordnung bleiben ausserhalb dieses Pfads."
        ]
      ],
      [
        "Bugfix",
        [
          "Bereits vergebene Anmeldenamen werden beim Admin-Einladen direkt abgefangen."
        ]
      ]
    ]
  }
];
function versions(ui){
 const rows=releaseEntries.map((e,i)=>nested(ui.esc(e.version+(e.date?' · gebaut '+e.date:'')),e.groups.map(([name,items])=>'<h3>'+name+'</h3><ul class="bq-bullets">'+items.map(x=>'<li>'+ui.esc(x)+'</li>').join('')+'</ul>').join(''),i===0)).join('');
 return '<h3>Big Quest-Version</h3><p><strong>V 0.165.2 (Betaversion)</strong> · gebaut [Datum] · [Commit]</p>'+
 '<p class="bq-muted">Betafassungen tragen sichtbar „(Betaversion)“. Finale Freigaben erscheinen später als „V 1.0.0“.</p><div>'+action(ui,'Nach neuer Version suchen','secondary bq-button--small')+'</div>'+
 '<h3>Releasedokumentation</h3><p class="bq-muted">Nur für den Admin sichtbar. Je Fassung gegliedert nach Epic, User Story und Bugfix; kurz notiert ist, was sich für die Nutzung geändert hat.</p>'+rows;
}
function page18(ui){
 return '<div class="bq sg-preview bq-stack" data-bq-page="18">'+ui.parentHead(18)+'<div class="bq-row">'+ui.btn('‹ Zurück','secondary','data-styleguide-back')+'</div><h1>🛠 Administration</h1>'+
 section('Elternteil einladen',invitation(ui))+
 section('Kontenübersicht',accountOverview(ui))+
 section('Zugangsdaten und Geräte',devices(ui))+
 section('Daten exportieren und löschen',deleteInfo(ui))+
 section('Versions- und Releaseinformationen',versions(ui))+'</div>';
}
return {page18};
})();
