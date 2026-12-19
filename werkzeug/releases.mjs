import { versionText } from './version.mjs';

// Release notes shown only to the admin under "About the app".
// Keep the next published version under `current`; the build stamps in the
// real version and build time. Move older versions into `history` if they
// should stay visible in the list.

export const MARKE = '/*BQ_RELEASES*/null';

export const RELEASE_NOTES = {
  current: {
    epics: [],
    stories: [
      {en: "In the test version, parents can preview and confirm a school evaluation before bringing it into Big Quest.", de: "In der Testfassung können Eltern eine Evaluation vor der Übernahme in Big Quest in der Vorschau prüfen und bestätigen."}
    ],
    bugfixes: [
      {en: "The sync notice shows when Big Quest is still loading. If something is rejected, the warning and help show what you can do next.", de: "Die Abgleichmeldung zeigt, wenn Big Quest noch lädt. Bei einer Zurückweisung erklären der Warnhinweis und die Hilfe, was Sie als Nächstes tun können."}
    ]
  },
  history: [{
    version: "V 0.166.12 (Betaversion)",
    epics: [],
    stories: [
      {en: "In “At a glance,” you can see when your child last practiced and what has changed since your last visit. Select a topic to see the details in the subject view.", de: "Unter „Auf einen Blick“ sehen Sie, wann Ihr Kind zuletzt geübt hat und was sich seit Ihrem letzten Besuch verändert hat. Wählen Sie ein Thema, um die Einzelheiten in der Fachansicht zu sehen."},
      {en: "The card separates the school assessment from your child’s progress in Big Quest. It shows what your child needs for the next title and offers an idea for practicing at home when one is available.", de: "Die Karte zeigt die Einstufung der Schule getrennt vom Übungsstand in Big Quest. Sie sehen, was für den nächsten Titel noch nötig ist. Wenn es zum Thema eine passende Anregung gibt, finden Sie diese am Ende der Karte."}
    ],
    bugfixes: [
      {en: "“At a glance” now shows up to two of the most recently practiced topics rated Meeting expectations (M) or Extending (E). A single correct answer in a topic below those levels no longer replaces a secure topic.", de: "„Auf einen Blick“ zeigt jetzt bis zu zwei der zuletzt geübten Themen auf den Stufen Meeting expectations (M) oder Extending (E). Eine einzelne richtige Antwort in einem Thema unterhalb dieser Stufen verdrängt kein sicheres Thema mehr."}
    ]
  }, {
    version: "V 0.166.11 (Betaversion)",
    epics: [],
    stories: [],
    bugfixes: [
      {en: "Arrows now stay on the right even when a section heading wraps. They point down when the section is open.", de: "Die Pfeile zum Aufklappen bleiben jetzt auch bei mehrzeiligen Überschriften am rechten Rand. Ist der Abschnitt geöffnet, zeigen sie nach unten."},
      {en: "A question mark now appears next to “Quick answers” in the help section for teachers.", de: "In der Hilfe für Lehrkräfte steht jetzt ein Fragezeichen neben „Kurz beantwortet“."}
    ]
  }, {
    version: "V 0.166.10 (Betaversion)",
    epics: [],
    stories: [
      {en: "The Grown-ups menu now has separate entries for your profile, your family, and the selected child’s settings.", de: "Im Elternmenü gibt es jetzt eigene Einträge für Ihr Profil, Ihre Familie und die Einstellungen für das ausgewählte Kind."},
      {en: "To find your devices and your children’s devices, go to “My profile › Access and security › Devices.”", de: "Ihre Geräte und die Ihrer Kinder finden Sie unter „Mein Profil › Zugang und Sicherheit › Geräte“."}
    ],
    bugfixes: [
      {en: "If you switch between children while changing your password, Big Quest now shows your new recovery code once the password change succeeds.", de: "Wenn Sie während der Passwortänderung zwischen Kindern wechseln, zeigt Big Quest nach erfolgreicher Änderung jetzt Ihren neuen Wiederherstellungscode an."}
    ]
  }, {
    version: "V 0.166.9 (Betaversion)",
    epics: [],
    stories: [],
    bugfixes: [
      {en: "If you switch between children quickly, the learning goal forecast in “At a glance” now updates automatically once the sync succeeds.", de: "Wenn Sie schnell zwischen Kindern wechseln, aktualisiert sich die Prognose zum Lernziel unter „Auf einen Blick“ jetzt automatisch, sobald der Abgleich erfolgreich ist."}
    ]
  }, {
    version: "V 0.166.8 (Betaversion)",
    epics: [],
    stories: [
      {en: "“At a glance” shows the number of practice days recorded in the last seven days and the last recorded practice date.", de: "Unter „Auf einen Blick“ sehen Sie die Zahl der erfassten Übungstage in den letzten sieben Tagen und das letzte erfasste Übungsdatum."},
      {en: "The parent view shows up to six recent ratings for jokes, Pisolala stories, and Word of the Day. If your child changes a rating, it moves to the top.", de: "Im Elternbereich sehen Sie bis zu sechs der jüngsten Bewertungen für Witze, Pisolala-Geschichten und Word of the Day. Ändert Ihr Kind eine Bewertung, rückt sie an die erste Stelle."}
    ],
    bugfixes: [
      {en: "If your child changes a joke’s rating from thumbs down to thumbs up, Big Quest can show that joke again.", de: "Ändert Ihr Kind die Bewertung eines Witzes von „Daumen runter“ zu „Daumen hoch“, kann Big Quest den Witz wieder zeigen."}
    ]
  }, {
    version: "V 0.166.7 (Betaversion)",
    epics: [],
    stories: [
      {en: "In the Grown-ups menu, open “Evaluations & Practice Settings” to choose focus topics. Help links directly to chapters in the user manual.", de: "Im Elternmenü wählen Sie unter „Evaluations & Aufgabensteuerung“ die Fokusthemen aus. Die Hilfe führt direkt zu den Kapiteln im Anwenderhandbuch."},
      {en: "The quest card shows your child’s learning journey. You can open the practice details and the explanation of grade-level questions separately.", de: "Die Quest-Karte zeigt den Lernverlauf Ihres Kindes. Sie können die Übungsdetails und die Erklärung zum Klassenniveau getrennt öffnen."}
    ],
    bugfixes: [
      {en: "Big Quest counts first answers separately from hints, examples, and answers shown. After a break of more than 21 days, the last known practice date stays visible even if other topics fill the activity log.", de: "Big Quest zählt Erstantworten getrennt von Tipps, Beispielen und angezeigten Lösungen. Nach mehr als 21 Tagen Pause bleibt das letzte bekannte Übungsdatum sichtbar, auch wenn andere Themen das Protokoll füllen."}
    ]
  }, {
    version: "V 0.166.6 (Betaversion)",
    epics: [],
    stories: [],
    bugfixes: [
      {en: "The parent view shows when learning records are still loading, even if profiles are already visible. You can retry if the sync fails.", de: "Im Elternbereich sehen Sie, wenn die Lernstände noch geladen werden, auch wenn die Profile bereits sichtbar sind. Schlägt der Abgleich fehl, können Sie ihn erneut starten."},
      {en: "Automatic updates wait while answers are still pending.", de: "Automatische Aktualisierungen warten, solange Antworten noch ausstehen."},
      {en: "If your display name changes on another device while you edit it, Big Quest keeps your draft and lets you choose which name to use.", de: "Ändert sich Ihr Anzeigename während der Bearbeitung auf einem anderen Gerät, bleibt Ihr Entwurf erhalten. Sie entscheiden, welchen Namen Sie übernehmen."}
    ]
  }, {
    version: "V 0.166.5 (Betaversion)",
    epics: [],
    stories: [
      {en: "Parents, teachers, and admins can set or clear an optional display name under Menu › My profile. Children keep their existing profile names; clearing a name uses the user name as the display fallback. Your own name follows your account to your other devices.", de: "Eltern, Lehrkräfte und Admins können unter Menü › Mein Profil einen freiwilligen Anzeigenamen eintragen oder leeren. Kinder behalten ihre vorhandenen Profilnamen; ein leerer Name verwendet den Benutzernamen als Anzeige. Der eigene Name folgt dem Konto auf weitere Geräte."},
      {en: "Parent invitations can include a display name for the recipient’s own profile. Equal display names are welcome. Logins, family membership, grants, and access stay tied to the existing user names and identities.", de: "Elterneinladungen können einen Anzeigenamen für das eigene Profil der eingeladenen Person enthalten. Gleiche Anzeigenamen sind möglich. Anmeldung, Familienzugehörigkeit, Freigaben und Zugriffe bleiben an die vorhandenen Benutzernamen und Identitäten gebunden."}
    ],
    bugfixes: []
  }, {
    version: "V 0.166.4 (Betaversion)",
    epics: [],
    stories: [],
    bugfixes: [
      {en: "Evaluation criteria use the shared fieldset and legend component during entry, correction, and reassignment. Newly added criteria use the same component. Preview, ratings, source evidence, and confirmation keep their existing behavior.", de: "Evaluationskriterien verwenden beim Übernehmen, Korrigieren und Neu-Zuordnen den gemeinsamen Feldgruppen- und Legendenbaustein. Hinzugefügte Kriterien verwenden denselben Baustein. Vorschau, Einstufungen, Quellenbelege und Bestätigung behalten ihren bisherigen Ablauf."}
    ]
  }, {
    version: "V 0.166.3 (Betaversion)",
    epics: [],
    stories: [
      {en: "Settings, Family, Profile and school, Access & grants, and Backup & data use the shared Styleguide cards and controls. Grant access opens a separate form; Back and Cancel return to the overview without saving.", de: "Einstellungen, Familie, Profil und Schule, Zugriff & Freigaben sowie Sicherung & Daten nutzen die gemeinsamen Styleguide-Karten und Bedienelemente. Freigabe erteilen öffnet ein eigenes Formular; Zurück und Abbrechen führen ohne Speichern zur Übersicht."},
      {en: "A new password for your child starts with a confirmation. Device management, invitations, calendar reminders, birthday fields, backups, restore, and recovery keep their existing data and security rules.", de: "Ein neues Passwort für Ihr Kind beginnt mit einer Rückfrage. Geräteverwaltung, Einladungen, Kalender-Erinnerungen, Geburtstagsfelder, Sicherung, Zurückspielen und Wiederherstellung behalten ihre bisherigen Daten- und Sicherheitsregeln."}
    ],
    bugfixes: []
  }, {
    version: "V 0.166.2 (Betaversion)",
    epics: [],
    stories: [
      {en: "Practice settings, Evaluations, and evaluation entry use the shared Styleguide rows, cards, and controls. Manual focus keeps the completed group even when empty; evaluation lists stay in date order with the existing filters.", de: "Aufgabensteuerung, Evaluations und Evaluation übernehmen nutzen die gemeinsamen Styleguide-Zeilen, Karten und Bedienelemente. Der manuelle Fokus zeigt Abgeschlossen auch leer; Evaluations bleiben mit den vorhandenen Filtern nach Datum geordnet."},
      {en: "Manual entry, source review, corrections, revision history, mappings, and each worksheet result stay available through their existing actions. Preview and editing save nothing until confirmation; the existing permission for each evaluation and name replacement remain in place.", de: "Selbst eintragen, Quellenprüfung, Korrekturen, Fassungsverlauf, Zuordnungen und jedes Übungsblattergebnis bleiben über ihre vorhandenen Aktionen erreichbar. Vorschau und Bearbeiten speichern erst nach Bestätigung; die bestehende Erlaubnis je Evaluation und das Ersetzen von Namen bleiben erhalten."}
    ],
    bugfixes: []
  },{
    version: "V 0.166.1 (Betaversion)",
    epics: [],
    stories: [
      {en: "The grown-ups overview, subjects, Help, and Big Quest concept follow the shared Styleguide. The concept has its own page, and the complete support advice is in Help.", de: "Übersicht, Fächer, Hilfe und das Konzept von Big Quest folgen den gemeinsamen Styleguide-Bausteinen. Das Konzept hat eine eigene Seite; die vollständigen Hinweise zur Unterstützung stehen in der Hilfe."},
      {en: "Opened Quest cards show the complete learning journey, including six-answer evidence and earlier groups. Ratings, the teacher’s next steps, and further assessments remain available in Evaluation details.", de: "Geöffnete Quest-Karten zeigen den vollständigen Lernverlauf mit Sechsernachweis und früheren Gruppen. Bewertungen, nächste Schritte der Lehrkraft und weitere Einschätzungen bleiben in den Details der Evaluation erreichbar."}
    ],
    bugfixes: [
      {en: "PDF creation, sharing, saving, and error messages in the grown-ups area now use the selected language.", de: "Meldungen zum Erstellen, Teilen und Speichern eines PDFs sowie PDF-Fehler im Elternbereich erscheinen jetzt in der gewählten Sprache."},
      {en: "Parent task previews use the shared cards and question dots for actual generated tasks, with the existing answer, help, and round-completion controls. Back returns to the opened Quest; the child’s task controls keep their existing behavior.", de: "Die Aufgabenvorschau im Elternbereich nutzt gemeinsame Karten und Fragepunkte für die tatsächlich erzeugten Aufgaben; Antworten, Hilfen und Rundenabschluss bleiben bedienbar. Zurück führt zur geöffneten Quest; die Aufgabenknöpfe des Kindes behalten ihr bisheriges Verhalten."},
      {en: "Opened parent Quest cards start with practice details and advice open. Parent worksheets use inline help and the shared action recipe; child worksheets and learning data keep their existing behavior.", de: "Geöffnete Quest-Karten im Elternbereich zeigen Übungsdetails und Hilfe zunächst offen. Übungsblätter nutzen dort Inline-Hilfe und gemeinsame Aktionen; Kinderblätter und Lerndaten behalten ihr bisheriges Verhalten."},
      {en: "Help message codes stay on one line. Shared components respond to the available parent content width, and back links name their destination.", de: "Meldungsnummern in der Hilfe bleiben in einer Zeile. Gemeinsame Bausteine reagieren auf die verfügbare Inhaltsbreite im Elternbereich; Zurück-Links benennen ihr Ziel."}
    ]

  }, {
  "version": "V 0.166 (Betaversion)",
  "epics": [],
  "stories": [
    {
      "en": "Honig light mode uses warm Info notices and neutral Info badges. A child’s school-topic report appears as a green success notice in both themes; View keeps its existing action.",
      "de": "Honig im hellen Modus nutzt warme Info-Hinweise und neutrale Info-Kennzeichen. Die Schulmeldung eines Kindes erscheint in beiden Modi als grüner Erfolgshinweis; Ansehen behält seine bisherige Aktion."
    },
    {
      "en": "The grown-ups header keeps Menu, one other-language SVG flag, Help, and Log out visible. Child selection, sync status, and the authorized chapters keep their existing actions.",
      "de": "Die Kopfzeile im Elternbereich zeigt Menü, eine SVG-Flagge für die andere Sprache, Hilfe und Abmelden. Kindauswahl, Abgleichzeile und berechtigte Kapitel behalten ihre bisherigen Aktionen."
    },
    {
      "en": "Light mode uses the Honig colors for parents and children. Named notices and settings scopes follow Styleguide delivery 6; the overview keeps two subject tiles per row.",
      "de": "Der helle Modus nutzt die Honig-Farben für Eltern und Kinder. Hinweise mit Namen und die Geltungsbereiche der Einstellungen folgen Styleguide Lieferung 6; die Übersicht behält zwei Fachkacheln pro Zeile."
    }
  ],
  "bugfixes": [
    {
      "en": "Opening the grown-ups area has a 15-second deadline. If loading cannot finish, BQ-3001 explains the next step. Try again cancels the old attempt and starts a fresh one without losing your current settings view. A successfully checked empty child record no longer stays loading.",
      "de": "Das Öffnen des Elternbereichs hat eine Zeitgrenze von 15 Sekunden. Kann das Laden nicht abgeschlossen werden, erklärt BQ-3001 das weitere Vorgehen. Erneut versuchen beendet den alten Versuch und startet neu, ohne die aktuelle Einstellungsansicht zu verlieren. Ein erfolgreich geprüfter leerer Lernstand bleibt nicht mehr im Laden hängen."
    },
    {
      "en": "Input fields and checkboxes use the approved shared field borders in both themes. Browsers without container queries receive the narrow shared layouts; Info buttons retain their existing square touch target.",
      "de": "Eingabefelder und Kästchen nutzen die freigegebenen gemeinsamen Feldrahmen in beiden Modi. Browser ohne Container Queries erhalten die schmalen gemeinsamen Ansichten; Info-Knöpfe behalten ihre vorhandene quadratische Tippfläche."
    },
    {
      "en": "Parents see matching counts and lists only for unread rejections from the last observed sync. A later complete successful sync of the same area resolves its alert; Hide only hides the alert on this device; the entry remains saved for the admin. Older history and technical details are available only in the authorized Admin diagnosis. Security checks stay unchanged.",
      "de": "Eltern sehen übereinstimmende Zahlen und Listen nur für ungelesene Ablehnungen des zuletzt beobachteten Abgleichs. Ein späterer vollständiger erfolgreicher Abgleich desselben Bereichs erledigt dessen Meldung; Ausblenden bleibt eine lokale Lesebestätigung und behebt nichts; der Eintrag bleibt für den Admin gespeichert. Älterer Verlauf und technische Angaben stehen ausschließlich in der berechtigten Admin-Diagnose. Die Sicherheitsprüfung bleibt unverändert."
    }
  ]

}, {
  "version": "V 0.165.2 (Betaversion)",
  "epics": [],
  "stories": [],
  "bugfixes": [
    {
      "en": "Closed Learning goals explain your choice or the actual evaluation grade. The three “Switch to Automatic” return buttons use the primary style; existing quest disclosure state, manual groups and practice rules stay the same.",
      "de": "Geschlossene Learning goals nennen Ihre Wahl oder die tatsächliche Evaluationsstufe. Die drei Knöpfe „Zu Automatisch wechseln“ verwenden den Hauptknopf; bestehende Quest-Klappzustände, manuelle Gruppen und Übungsregeln bleiben gleich."
    },
    {
      "en": "Completed background checks no longer unnecessarily replace open confirmations. If refreshing a view cancels a confirmation, focus returns to its current trigger.",
      "de": "Abgeschlossene Hintergrundprüfungen ersetzen geöffnete Rückfragen nicht mehr unnötig. Wird eine Rückfrage beim Aktualisieren der Ansicht geschlossen, kehrt der Fokus zu ihrem aktuellen Auslöser zurück."
    },
    {
      "en": "Help and the three menu destinations use real links for the selected child and identify the current page. Compact subject arrows and the inner quest action row follow their original shared components.",
      "de": "Hilfe und die drei Menüziele sind echte Links für das ausgewählte Kind und kennzeichnen die aktuelle Seite. Kompakte Fachpfeile und die innere Aktionszeile der Quest-Details folgen ihren ursprünglichen gemeinsamen Bausteinen."
    },
    {
      "en": "Secondary actions, checkboxes, quest switches and the existing Practise Today tile now retain their shared styles after updates. Quest source and practice rows align their labels, ratings and progress.",
      "de": "Nebenaktionen, Häkchen, Quest-Schalter und die bestehende Kachel Practise Today behalten nach Aktualisierungen ihre gemeinsame Gestaltung. In Quest-Details stehen Herkunft, Übungsstand und Fortschritt in den vorgesehenen Zeilen."
    },
    {
      "en": "Help groups its answers and the complete standard-to-quest catalogue for parents; teachers and admins with school access retain the catalogue below evaluations. Evaluation details use keyboard-accessible native disclosures; pending evaluations follow the evaluated list. Review text has adjacent Send and Cancel actions.",
      "de": "Die Hilfe gliedert ihre Antworten und die vollständige Zuordnung von Standards zu Quests für Eltern; Lehrkräfte und Admins mit Schulfreigabe finden die Zuordnung weiter unter den Evaluations. Evaluations-Details lassen sich mit der Tastatur aufklappen; ausstehende Evaluations folgen der bewerteten Liste. Beim Prüfen des Textes stehen Senden und Abbrechen nebeneinander."
    },
    {
      "en": "The overview shows actual title progress and recent content choices. Compact Learning-goal rows retain the detailed history in the existing subject view. Family and badge rows use the shared components.",
      "de": "Die Übersicht zeigt den tatsächlichen Titelfortschritt und die letzten Inhaltsdaumen. Bei kompakten Learning-goal-Zeilen bleibt der ausführliche Verlauf in der bestehenden Fachansicht erreichbar. Familie und Abzeichen nutzen die gemeinsamen Bausteine."
    }
  ]
},{
  "version": "V 0.165.1 (Betaversion)",
  "epics": [],
  "stories": [],
  "bugfixes": [
    {
      "en": "Practice settings now group focus topics, extra Learning goals and completed goals with their subjects, sources and actions. Mode changes use a nearby confirmation. Evaluations use compact summaries and grouped details.",
      "de": "Die Aufgabensteuerung gliedert Fokusthemen, zusätzliche und abgeschlossene Learning goals mit Fach, Herkunft und Aktionen. Moduswechsel nutzen eine zugeordnete Rückfrage. Evaluations haben kompakte Zusammenfassungen und gegliederte Details."
    },
    {
      "en": "Learning journey steps now distinguish completed, current and future stages correctly. School starting points, the six-answer indicator, statistics, help topics, optional content and child quest lists use the shared design components. Learning rules and saved records stay the same.",
      "de": "Der Lernverlauf unterscheidet erledigte, aktuelle und zukünftige Schritte korrekt. Schulische Ausgangspunkte, Sechseranzeige, Statistik, Hilfethemen, Zusatzinhalte und Kinder-Questlisten verwenden die gemeinsamen Bausteine. Lernregeln und gespeicherte Daten bleiben gleich."
    }
  ]
}, {
  "version": "V 0.165 (Betaversion)",
  "epics": [],
  "stories": [
    {
      "en": "The grown-ups area has a compact child selector, Help and a menu with language words. The overview shows who chooses the tasks and offers a direct evaluation entry when none has been added.",
      "de": "Der Elternbereich hat eine kompakte Kindauswahl, Hilfe und ein Menü mit ausgeschriebenen Sprachen. Die Übersicht zeigt, wer die Aufgaben wählt, und bietet ohne eingetragene Evaluation einen direkten Einstieg."
    },
    {
      "en": "Add a child on one card with an editable user name suggested from the first name. First steps, quick answers, About Big Quest and export/delete information have clear places. Before leaving Big Quest or opening supported sharing options, a nearby question explains what happens.",
      "de": "Ein Kind wird auf einer Karte angelegt; der vorgeschlagene Benutzername bleibt änderbar. Erste Schritte, kurze Antworten, Über Big Quest und Informationen zum Exportieren und Löschen haben feste Orte. Vor dem Verlassen von Big Quest oder dem Öffnen unterstützter Teilen-Funktionen erklärt eine Rückfrage direkt am Auslöser, was geschieht."
    }
  ],
  "bugfixes": []
}, {
  "version": "V 0.164 (Betaversion)",
  "epics": [],
  "stories": [
    {
      "en": "The grown-ups and children’s areas now use consistent colors, fonts, cards and controls. Light and dark appearance follow the device, including changes while Big Quest is open.",
      "de": "Eltern- und Kinderbereich verwenden jetzt einheitliche Farben, Schriften, Karten und Bedienelemente. Hell und Dunkel folgen dem Gerät, auch beim Wechsel in der geöffneten Ansicht."
    }
  ],
  "bugfixes": [
    {
      "en": "Controls and standalone links have at least 44 × 44 pixel targets; links within prose keep the normal line spacing. Closed help cards remain compact. Existing text, learning rules and navigation stay as in 0.163; the parent menu and page structure are a separate next step.",
      "de": "Bedienelemente und eigenständige Links haben mindestens 44 × 44 Pixel große Tippflächen; Links im Fließtext behalten den normalen Zeilenabstand. Geschlossene Hilfekarten bleiben kompakt. Texte, Lernregeln und Navigation bleiben wie in 0.163; Elternmenü und Seitenaufbau folgen in einem getrennten Schritt."
    }
  ]
}, {
    version: 'V 0.163 (Betaversion)',
    "epics": [],
    "stories": [
        {
            "en": "Settings are grouped by child and family. Five optional extras can be turned off. Families can start a new child’s first login on this device after logging the parent out; an existing sibling remains available.",
            "de": "Die Einstellungen sind nach Kind und Familie gegliedert. Fünf Extras lassen sich ausschalten. Familien können die erste Anmeldung eines neuen Kindes auf diesem Gerät öffnen; das Elternteil wird abgemeldet, ein Geschwisterkind bleibt verfügbar."
        },
        {
            "en": "Birthdays use only day and month. Parents can clear individual profile fields, including the emoji. On parent entry, a current historical birthday with a year gets a new yearless entry. Historical signed records remain unchanged until the storage migration.",
            "de": "Geburtstage verwenden nur Tag und Monat. Eltern können Profilfelder einzeln leeren, auch das Emoji. Beim Öffnen des Elternbereichs erhält ein aktueller alter Geburtstag mit Jahr einen neuen Eintrag ohne Jahr. Historische signierte Einträge bleiben bis zum Speicherwechsel unverändert."
        },
        {
            "en": "Backups restore in the event build and can be undone once, including replacing recordings and restoring their previous set after a reload. Invalid audio and failed writes are reported without claiming skipped recordings were saved. Earned titles, stars, badge maxima and knowledge-tree growth stay; discovery bonuses are not awarded twice. BQ-5001, BQ-5002 and BQ-5003 explain unsuitable backup files.",
            "de": "Sicherungen lassen sich im Ereignisbau zurückspielen und einmal rückgängig machen, einschließlich Ersetzen der Aufnahmen und Wiederherstellen der vorherigen Auswahl nach einem Neustart. Ungültige Aufnahmen und fehlgeschlagene Schreibvorgänge melden einen Fehler statt einen falschen Erfolg. Erreichte Titel, Sterne, höhere Abzeichenstände und der Wissensbaum bleiben; ein Erstbonus wird nicht erneut vergeben. BQ-5001, BQ-5002 und BQ-5003 erklären unpassende Sicherungsdateien."
        }
    ],
    "bugfixes": [
        {
            "en": "Selected content thumbs are highlighted and briefly say Thanks! Repeated taps do not write another vote. Calendar files point to the running Big Quest address. Invitations use neutral wording and User name.",
            "de": "Gewählte Inhaltsdaumen sind hervorgehoben und zeigen kurz Thanks! Wiederholtes Tippen schreibt keinen weiteren Daumen. Kalenderdateien verweisen auf die laufende Big-Quest-Adresse. Einladungen verwenden neutrale Texte und Benutzername."
        },
        {
            "en": "Quest access uses toggles and available-quest counts. Loading progress follows the saved language, language changes retain the reading position, and the active focus mode is visible. Subject names match the child’s app, and the grown-ups area starts with its own header. Teacher views show read-only access and its end date; role verification remains open as a separate security task. Fresh remote modern-account discovery and delivery remain an existing product limitation.",
            "de": "Quest-Freigaben verwenden Schalter und die Anzahl freier Quests. Der Ladefortschritt folgt der gespeicherten Sprache, beim Sprachwechsel bleibt die Lesestelle erhalten und der aktive Fokusmodus ist sichtbar. Fachnamen entsprechen dem Kinderbereich; der Elternbereich beginnt mit seiner eigenen Kopfzeile. Die Lehrkraft-Ansicht zeigt den Lesezugriff mit Enddatum; die Rollenprüfung bleibt als eigener Sicherheitsauftrag offen. Das Finden neuer entfernter moderner Konten und die Zustellung bleiben eine bestehende Produktgrenze."
        }
    ]

  }, {
    version: 'V 0.162.1 (Betaversion)',

    epics: [],
    stories: [{
      en: 'Each available Advent door now reveals one illustrated episode of The Nutcracker and the Mouse King after either answer. Read it again directly in the child’s reading language. All 24 supplied illustrations are included for offline reading.',
      de: 'Jedes verfügbare Adventstürchen zeigt nach jeder Antwort eine bebilderte Folge von Nussknacker und Mausekönig. Beim erneuten Öffnen lässt sie sich direkt in der Lesesprache des Kindes lesen. Alle 24 mitgelieferten Bilder sind auch offline enthalten.'
    }],
    bugfixes: []
  }, {

    version: 'V 0.162 (Betaversion)',
    epics: [],
    stories: [{
      en: 'Evaluations & Practice Settings brings evaluations, focus, Learning goals, quest access and practice sheets together. Automatic and Manual changes ask first. Without an evaluation, focus follows your child’s practice progress or the full starter set.',
      de: 'Evaluations & Aufgabensteuerung bündelt Evaluations, Fokus, Learning goals, Quest-Freigaben und Übungsblätter. Wechsel zwischen Automatisch und Manuell fragen nach. Ohne Evaluation folgt der Fokus dem Übungsstand oder dem ganzen Startpaket.'
    }, {
      en: 'Before sending an evaluation to Claude (Anthropic, USA), Big Quest replaces family children’s names on this device. Parents review the editable text and give permission for that one evaluation. The updated iPad shell is required; manual entry stays available.',
      de: 'Vor dem Senden einer Evaluation an Claude (Anthropic, USA) ersetzt Big Quest die Namen der Familienkinder auf diesem Gerät. Eltern prüfen den bearbeitbaren Text und erlauben den Versand für genau diese Evaluation. Dafür ist die aktualisierte iPad-Hülle erforderlich; manuelle Eingabe bleibt verfügbar.'
    }, {
      en: 'Children can report a locked Coming up quest with “We did this at school!” Parents receive the request and can turn on the quest or choose Not now. Parent login waits for all children’s data, with loading progress, a pending notice and recovery help if needed.',
      de: 'Kinder melden eine gesperrte Coming-up-Quest mit „We did this at school!“. Eltern erhalten die Meldung und können freigeben oder „Nicht jetzt“ wählen. Die Elternanmeldung wartet auf die Daten aller Kinder, mit Ladefortschritt, Wartehinweis und Hilfe bei Problemen.'
    }],
    bugfixes: []
  }, {
    version: 'V 0.161.2 (Betaversion)',
epics: [],
    stories: [{
      en: 'The Advent calendar has 24 Christmas gift doors with festive illustrations and Saint Nicholas on December 6. Door numbers and opened checkmarks stay visible. Familiar questions and jokes accompany each available door.',
      de: 'Der Adventskalender zeigt 24 Weihnachtspäckchen mit festlichen Bildern und dem Nikolaus am 6. Dezember. Türnummern und Haken geöffneter Türchen bleiben sichtbar. Vertraute Fragen und Witze begleiten jedes verfügbare Türchen.'
    }],
    bugfixes: []
  }, {
    version: 'V 0.161.1 (Betaversion)',
    epics: [],
    stories: [],
    bugfixes: [{
      en: 'The grown-ups area keeps reading positions and open sections when navigating back or changing language. Quest cards and help sections start closed, with consistent disclosure arrows and clear topic links. The Big Quest heading and motto are also shown for grown-ups.',
      de: 'Der Elternbereich behält Lesepositionen und offene Abschnitte beim Zurückkehren und beim Sprachwechsel. Quest-Karten und Hilfeabschnitte starten geschlossen, mit einheitlichen Aufklapppfeilen und klaren Themenlinks. Big-Quest-Kopf und Motto erscheinen auch im Erwachsenenbereich.'
    }, {
      en: 'BQ-1001 offers a retry only at the current, authorized error notice. BQ-3002 explains saved sync rejections with their recorded reason and time, an honest status, and a manual admin route. Existing rejection records and security checks stay in place.',
      de: 'BQ-1001 bietet einen Wiederholungsversuch nur am aktuellen, berechtigten Fehlerhinweis. BQ-3002 erklärt gespeicherte Abgleichzurückweisungen mit gespeichertem Grund und Zeitpunkt, ehrlichem Status und manuellem Adminweg. Ablehnungsverlauf und Sicherheitsprüfungen bleiben erhalten.'
    }]
  }, {
    version: 'V 0.161.0 (Betaversion)',
    epics: [],
    stories: [{
      en: 'The grown-ups overview now links directly to individual quests. Subject pages show assessments, learning journeys and retained achievements, with task previews that do not save answers. Help has first steps, quick answers and messages with solutions; existing practice controls remain available during the transition.',
      de: 'Die Elternübersicht führt direkt zu einzelnen Quests. Fachseiten zeigen Assessment, Lernverlauf und festgehaltene Erfolge; Aufgaben lassen sich ohne gespeicherte Antworten ansehen. Die Hilfe bietet erste Schritte, kurze Antworten und Meldungen mit Lösungen; die bisherigen Übungssteuerungen bleiben im Übergang erreichbar.'
    }],
    bugfixes: [{
      en: 'The Advent calendar appears below the subjects from December 1 through December 24. After that, it disappears without leaving an empty panel.',
      de: 'Der Adventskalender erscheint vom 1. bis 24. Dezember unter den Fächern. Danach wird er ohne leeren Kalenderkasten ausgeblendet.'
    }]

  }, {
    version: 'V 0.160.0 (Betaversion)',
    epics: [],
    stories: [{
      en: 'Big Quest uses its own motto, guiding principles and badge names. Imported evaluation headings stay as supplied; older evaluations use a neutral heading.',
      de: 'Big Quest verwendet ein eigenes Motto, eigene Leitgedanken und Abzeichennamen. Übernommene Evaluationsüberschriften bleiben erhalten; ältere Evaluations zeigen eine neutrale Überschrift.'
    }],
    bugfixes: []
  }, {
    version: 'V 0.152.9 (Betaversion)',
    epics: [],
    stories: [{
      de: 'Quest-Karten zeigen ein Kennzeichen: 🧩 Learning goal, 🎯 Focus oder 🌱 New. So sieht das Kind direkt, wo Üben gerade lohnt.',
      en: 'Quest cards show one marker: 🧩 Learning goal, 🎯 Focus or 🌱 New, so children can see where practice helps now.'
    }],
    bugfixes: []
  }, {

    version: 'V 0.152.8 (Betaversion)',
    epics: [],
    stories: [{
      de: 'Big Quest zeigt Evaluations, Learning goals und Einstufungen in den Originalbegriffen der Schule. Lehrkrafttexte bleiben im Wortlaut erhalten.',
      en: 'Big Quest shows Evaluations, Learning goals and ratings in the school’s original terms. Teacher text stays verbatim.'
    }],
    bugfixes: [{
      de: 'Die Hilfe erklärt die Übernahme durch Eltern. Der Sicherungstipp lädt zum Sichern des Lernstands ein.',
      en: 'Help explains how parents add evaluations. The backup tip invites parents to save their child’s progress.'
    }]
  }, {
    version: 'V 0.152.7 (Betaversion)',
    epics: [],
    stories: [],
    bugfixes: [
      {
        de: 'Offline bestätigte Schulbewertungen werden auch nach einem Wechsel des Kontoschlüssels auf weitere berechtigte Geräte übertragen.',
        en: 'School evaluations confirmed offline also reach other authorized devices after an account key change.'
      },
      {
        de: 'Beim Update werden zuvor übersprungene Schulbewertungen nachgelesen, ohne doppelte Fassungen anzulegen.',
        en: 'After the update, previously skipped school evaluations are recovered without creating duplicate revisions.'
      }
    ]
  }, {

    version: 'V 0.152.6 (Betaversion)',
    epics: [
      {
        de: 'Die möglichen Sterne werden vor jeder Aufgabe angezeigt. Leichte und normale Aufgaben aus schon einmal sicheren Quests bringen bei direkter Wahl keine weiteren Sterne.',
        en: 'Each task shows its possible stars in advance. Easy and normal tasks from quests that were secure before give no further stars when chosen directly.'
      },
      {
        de: 'Der vergrößerbare Wissensbaum wächst mit sicheren Quests, Stufe E und erstmals gelösten Neuland-Aufgaben.',
        en: 'The knowledge tree can be enlarged and grows with secure quests, level E and first solved discovery tasks.'
      }
    ],
    stories: [
      {
        de: 'Neue Blätter, Blüten und Früchte schalten verlässlich eine Geschichte oder einen besonderen Witz frei.',
        en: 'New leaves, flowers and fruit reliably unlock a story or a special joke.'
      },
      {
        de: 'Ein Tageswort ergänzt den Kinderbereich; Eltern erhalten eine tägliche Gesprächsfrage. Witze, Pisolala und Tageswort lassen sich freiwillig mit 👍 oder 👎 bewerten.',
        en: 'A daily word joins the child area; parents get a daily conversation question. Jokes, Pisolala and the daily word have optional thumbs-up/down feedback.'
      },
      {
        de: 'Beim Update bleiben erreichte Titel, gesammelte Sterne und gewachsene Baumzeichen erhalten.',
        en: 'The update preserves earned titles, collected stars and existing tree growth.'
      }
    ],
    bugfixes: [
      {
        de: 'Neue Schulbewertungen aktualisieren nach dem Abgleich auch den automatischen Übungsfokus.',
        en: 'New school evaluations also refresh the automatic practice focus after sync.'
      },
      {
        de: 'Specific Examples vermeidet auch bei seltenen Auswahlkombinationen doppelte Aufgaben.',
        en: 'Specific Examples avoids duplicate tasks even in rare selection combinations.'
      }
    ]
  }, {
    version: 'V 0.152.5 (Betaversion)',
    date: '20.11.2026 12:29',
    epics: [
      {
        de: 'Auf der Testinstanz können Eltern Schulevaluationen erfassen, korrigieren und zurücknehmen.',
        en: 'On the test instance, parents can add, correct and withdraw school evaluations.'
      }
    ],
    stories: [
      {
        de: 'Die Tagesrunde kann passende Subtraktions- und Rundungsaufgaben aufnehmen. Der Fassungsverlauf zeigt, ob der App-Speicher die Bewertung bestätigt hat.',
        en: 'The daily round can include targeted subtraction and rounding exercises. The revision history shows whether the app storage has confirmed the evaluation.'
      }
    ],
    bugfixes: [
      {
        de: 'Bestätigte Einstufungen je Kriterium wirken auf Schullücken, automatischen Fokus und Startschwierigkeit.',
        en: 'Confirmed ratings for each criterion affect school gaps, automatic focus and starting difficulty.'
      },
      {
        de: 'Nach dem Upgrade werden zuvor übersprungene Schulbewertungen beim Abgleich nachgeholt.',
        en: 'After an upgrade, sync recovers previously skipped school evaluations.'
      },
      {
        de: 'Unter „Weiteres Gerät verbinden“ lässt sich der Verbindungslink mit „Link kopieren“ übernehmen.',
        en: 'Under “Connect another device”, the connection link can be copied with “Copy link”.'
      }
    ]
  }, {
    version: 'V 0.152 (Betaversion)',
    epics: [
      {
        de: 'Der Admin kann jetzt ein Elternkonto direkt in der App einladen.',
        en: 'The admin can now invite a parent account directly in the app.'
      }
    ],
    stories: [
      {
        de: 'Unter Administration gibt es dafuer einen eigenen Bereich mit Link, QR-Code und offenen Einladungen.',
        en: 'Under Administration there is now a dedicated area with link, QR code and open invitations.'
      },
      {
        de: 'Der Admin legt dabei nur das Elternkonto an; Kind, Lehrkraft und Familienzuordnung bleiben ausserhalb dieses Pfads.',
        en: 'This path creates only the parent account; child, teacher and family assignment stay outside this flow.'
      }
    ],
    bugfixes: [
      {
        de: 'Bereits vergebene Anmeldenamen werden beim Admin-Einladen direkt abgefangen.',
        en: 'Already-used login names are caught immediately during the admin invitation flow.'
      }
    ]
  }]
};

function normText(v) {
  if (typeof v === 'string') {
    const s = v.trim();
    return s ? { de: s, en: s } : null;
  }
  if (!v || typeof v !== 'object') return null;
  const de = typeof v.de === 'string' ? v.de.trim() : '';
  const en = typeof v.en === 'string' ? v.en.trim() : '';
  return de || en ? { ...(de ? { de } : {}), ...(en ? { en } : {}) } : null;
}

const normList = (list) => (Array.isArray(list) ? list : []).map(normText).filter(Boolean);

function normEntry(entry, version = null) {
  if (!entry || typeof entry !== 'object') return null;
  const epics = normList(entry.epics);
  const stories = normList(entry.stories || entry.userStories);
  const bugfixes = normList(entry.bugfixes || entry.fixes);
  if (!epics.length && !stories.length && !bugfixes.length) return null;
  const versionLabel = typeof entry.version === 'string' && entry.version.trim()
    ? entry.version.trim()
    : version ? versionText(version) : '';
  const date = typeof entry.date === 'string' && entry.date.trim()
    ? entry.date.trim()
    : version && version.date ? version.date : '';
  return { version: versionLabel, date, epics, stories, bugfixes };
}

export function releaseEintraege(version, source = RELEASE_NOTES) {
  const notes = source && typeof source === 'object' ? source : {};
  const list = [];
  const current = normEntry(notes.current, version);
  if (current) list.push(current);
  for (const entry of Array.isArray(notes.history) ? notes.history : []) {
    const fixed = normEntry(entry);
    if (fixed) list.push(fixed);
  }
  return list;
}

export function releaseEinsetzen(app, version, source = RELEASE_NOTES) {
  const text = Buffer.isBuffer(app) ? app.toString('utf8') : String(app);
  const teile = text.split(MARKE);
  if (teile.length !== 2) throw new Error(`index.html muss die Release-Marke ${MARKE} genau einmal enthalten.`);
  const json = JSON.stringify(releaseEintraege(version, source));
  return Buffer.from(teile[0] + json + teile[1], 'utf8');
}
