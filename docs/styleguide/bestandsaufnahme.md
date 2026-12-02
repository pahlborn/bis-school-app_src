# Styleguide und Gestaltung · Teil 1: Bestandsaufnahme

**Arbeitsstand A–F, noch nicht zur Abnahme.** Ausgangspunkt: main `01a998e1fc20453988b8a53641826ac83f0a27e5` (0.162.1-beta, PR #349), 02.12.2026. Auftrag: [Bestandsaufnahme](../konzept/auftrag-atlas-styleguide-bestandsaufnahme.md), [Fahrplan Paket S](../konzept/fahrplan.md), [Textleitlinie](../konzept/textleitlinie.md). Soll: Klickdummy „Elternbereich Entwurf“, Version 197, Seiten 1–15; Link von Peter: https://claude.ai/artifact/Hn51CGQa2eSZNuXjHGaGh5#page-dcb81aee8d83 (erneuter Aufruf am 02.12. erfolgreich: 15 nummerierte Artboards plus zusätzliche Handbuch-Bildfolge; Version 197 laut Peter, Nummer nicht in öffentlicher Ansicht angezeigt; sichtbarer Frame-Beleg: manifest.fb10e046a8974414.json). Bildvergleich Atlas 1: [PR #351, Stand 96ffc6ac69a501fcdb39cb9011a4d753a0a4f2cd](https://github.com/pahlborn/bis-school-app_src/blob/96ffc6ac69a501fcdb39cb9011a4d753a0a4f2cd/docs/styleguide/vorlagenabgleich-0162.md); auf dem eingefrorenen Ausgangscommit noch nicht vorhanden.

**Methode:** statische Sichtung, keine Entscheidungen. Der separate [CSS-Fundstellenindex](css-fundstellen.md) führt die Werte nach Bereich, Deklarationszahl, Selektor, Zeile und Variablenbezug auf; gemeinsame Werte gelten für beide Bereiche, sofern nicht überschrieben. Die Anzahl bezeichnet CSS-Deklarationen, nicht gerenderte Instanzen. Ein erster isolierter Browserdurchlauf mit Testkind lieferte Ausschnitte; DOM-Stichproben stehen in E; weitere nicht fotografierte Laufzeitzustände sind als solche gekennzeichnet. Soll-Stichproben stammen aus tatsächlich geladenen Artboards; Abweichungen sind beschreibend, Vorschlag bleibt getrennt.

## Zusammenfassung · zehn wesentliche Abweichungen

Erste priorisierte Übersicht nach sichtbarer Tragweite, **keine Festlegung von Gestaltungswerten**. P02/VA sind die IDs des Atlas-1-Berichts. Funktions-/Textbefunde sind getrennt gekennzeichnet; sie sind keine zusätzliche Freigabe.

| Nr. | Ist → Soll / dokumentierte Differenz | Beleg |
|---:|---|---|
| 1 | Aufgabensteuerung: laut Peter als gesamte Seite unübersichtlich und Tests zurückgestellt; Vorlage gruppiert Evaluations, Fokus und Questfreigabe deutlich. | P02-10, VA-01, S. 4 |
| 2 | Evaluations: App Schritteliste und Tabelle, Vorlage vier Schrittflächen mit getrennten Evaluationskarten und Details. | P02-11, VA-03, S. 5 |
| 3 | Fokusmodus: aktive und inaktive Modusflächen laut Atlas 1 visuell identisch; Vorlage blau/weiß vs. weiß/dunkel. | P02-08, VA-02, S. 4/14 |
| 4 | Schalter: App verwendet native Checkboxen in Quests freigeben, Dummy Spur ein/teils/aus; Schritt 3 G.3 ändert dies funktional. | index.html L5062–5064, S. 4 |
| 5 | Elternkopf: App enthält Markenkopf; Dummy beginnt mit Erwachsenen-Kopfzeile. G.4 entfernt den Kinder-Markenkopf; frühere Angleichungsforderung P02-02 ist überholt. | P02-02, S. 1, G.4 |
| 6 | Hinweise: Lademeldung oberhalb Markenkopf und zu wenig Trennung vor Last sync; Dummy zeigt eigenständige Hinweisflächen unter der Kopfzeile. | P02-03/04, S. 1 |
| 7 | Fächerkacheln laut Peter zu groß, gewünschte kompakte Anordnung zwei nebeneinander; Dummy hat kompakte Fachzeilen. | P02-05, S. 1 |
| 8 | Hilfekapitel optisch zu wenig getrennt; Vorlage bildet erkennbare Karten. | P02-07, S. 3 |
| 9 | Fokus-Rückfrage am oberen Bildschirmrand (Browser-Bestätigung); Dummy zeigt eigene Rückfragefläche. Zielposition/-technik nicht beschlossen. | P02-09, S. 14 |
| 10 | Haupt- und Nebenknopf unterscheiden sich: App Fredoka, 2px Rahmen, 16px Radius und Schatten; Vorlage Nunito, 10px Radius, meist flach. | B, S. 1/4 |

Weitere **Inhalt/Funktion**: P02-01 (englische Ladeansicht mit deutschem Fortschrittstext), P02-06 (Verschiebung beim Sprachwechsel). Beide sind im Bericht als nicht automatisch freigegebene Ergänzungen geführt. Nicht als reine Styling-Korrekturen einordnen.

## A · Grundwerte

### A1 · Farben

Soll-Stichprobe: berechnete CSS-Werte in den geladenen Artboards (820 CSS-px Breite, unabhängig von der Canvas-Zoomstufe). Gemessen an konkreten dargestellten Elementen, nicht am ungestalteten iframe-body. Farbangaben in Hex umgerechnet.

| Rolle | Ist – Eltern | Ist – Kinder | Fundstelle | Soll | Vorschlag |
|---|---|---|---|---|---|
| Text, gedämpfter Text | #172033 / #5D6B80 (beide var) | identisch | index.html L42, L76 | S. 1–6 Text #1B2333; Legende S. 1 #4A5568 | — |
| Hintergrund, Fläche | #EEF4FB / #FFFFFF | identisch | L42, L76 | S. 1–6 Karten #FFFFFF, S. 5 aufgeklappte Detailfläche #F7F9FD; Gesamthintergrund noch nicht gemessen | — |
| Rahmen, weiche Fläche | #D3DEEC / #E6ECFB | identisch | L42 | S. 1–6 Karte #D5DFEE; Nebenknopf #C9D5E8 | — |
| Akzent | #3B5BDB; Elternnavigation explizit accent | Weltfarbe über --world, Standard accent | L43,49,94,183 | S. 4 Hauptknopf #3B5BDB; S. 13 Kachel #3B5BDB | — |
| Erfolg / Fehler | #1FA971 / #E5484D; zusätzlich feste Bewertungsfarben | gleiche Tokens, Feedback mit good-soft #DDF5EA / bad-soft #FDE3E4 | L44,201 | S. 15 Asked #17663A; S. 2 gefülltes RS #D9534F | — |
| Warnung | --sun #FFB800; zusätzlich #FFF1DC / #8A4B00 | --sun z.B. Fokus | L44,201,219,327 | S. 1 Sicherungsknopf Text #7A4A00; S. 2 gefülltes C #E8A33B | — |
| Bewertung | RS #FDE8E8/#9B1C1C; C #FFF1DC/#8A4B00; M #E3F6EC/#0F6B43; E #E7E9FF/#2F3BA8; NA #EEF1F5/#4A5568; mix #F1EEFF/#4B3A9A | keine Gleichsetzung mit Kinderfeedback | L200–201, feste Werte | S. 2 C #E8A33B/#1B2333, RS #D9534F/#FFFFFF, E #3B5BDB/#FFFFFF; zusätzlich weiße Assessment-Schilder | — |

**Fächer-/Weltfarben:** die 19 --w-* Tokens stehen in L45–48 (hell), L57–59 und L68–70 (dunkel). Der Fundstellenindex nennt alle Einzelwerte und Deklarationszahlen. Die Fach-Zuordnung ist in SUBJECTS (L2262–2268) explizit festgelegt; die Elternübersicht L4226ff zeigt Bewertungs-Punkte, nicht die Kinder-Icons als primäre Fachfarbe. Die folgenden Werte gelten dort, wo der Fach-Token verwendet wird.

| Fach | Token (L2262–2268) | Hell | Dunkel | Soll |
|---|---|---|---|---|
| Maths | --w-numbers | #3B5BDB | #7B93FF | S. 15 einzelne Questfarben, keine einheitliche Fachpalette festgestellt |
| Science | --w-forces | #12A594 | #2AD1BF | kein direktes Kinder-Fachmuster |
| English | --w-words | #C2419A | #F06BC8 | kein direktes Kinder-Fachmuster |
| Deutsch | --w-anleitung | #C2255C | #F06595 | kein direktes Kinder-Fachmuster |
| Library & Reading | --w-library | #7A4FD8 | #A98BFF | kein direktes Kinder-Fachmuster |
| Me as a Learner | --w-grow | #AE3EC9 | #DA77F2 | kein direktes Kinder-Fachmuster |
| Events | --w-stage | #B7410E | #F0813F | kein direktes Kinder-Fachmuster |

### A2 · Schriften

| Eigenschaft | Ist – Eltern | Ist – Kinder | Fundstelle | Soll | Vorschlag |
|---|---|---|---|---|---|
| Familien | Nunito für Text, Fredoka für Überschriften und viele Knöpfe | dieselben | L50,76,79,90 | S. 1–15 gestaltete Elemente Nunito / Fredoka; S. 13 Kachel Nunito | — |
| Grundtext | 17px, 1.45; .about line-height 1.55, p/li .98rem | 17px, 1.45 | L76,246–249 | S. 1 Karte 16px Nunito, 400, line-height normal; S. 2 Artikel 16px | — |
| Überschriften | h1 2.4rem, h2 1.35rem, h3 1.1rem, 600, 1.15; .pcard h2 1.1rem | global, h1 bei <=380px 2rem, Home 1.6rem | L79–82,205,611 | S. 2–15 H1 28px Fredoka 600; H2 S. 1 22px, S. 3–6 20px, Dialoge S. 7–10 19px | — |
| Kleine Schrift | .paccuracy span .65rem, .pjourney-mini .72rem, .phdr-kid .85rem | .subject .sub .82rem, .world .sub .9rem | L20–21,272,121,326 | S. 2 Schild 12–13px; S. 4 Schaltertext 12px; S. 7 Nebenaktion 12px | — |
| Gewichte | 400,600,700,800 in Elternbausteinen | 600 für Display, 700 u.a. Kennzeichen | L19–21,197–220,118 | S. 2 H1 600, Text 400; S. 4 Hauptknopf 800, Navigation 700 | — |

### A3 · Abstände, Rundungen, Schatten und Rahmen

| Eigenschaft | Ist – Eltern | Ist – Kinder | Fundstelle | Soll | Vorschlag |
|---|---|---|---|---|---|
| Abstand | .playout 14px, .psubjects 10px, .pcard 12px 14px; .pnav 6px | .screen 18px, .worlds 12px, .subjects 10px, .world 14px 16px | L78,179–205,113–114,320 | S. 1 Karte Padding 20px/gap 12px; S. 2 Artikel 18px 20px/gap 6px; S. 4 Karte 18px/gap 10px; S. 13 Kachel 16px 18px/gap 14px | — |
| Rundung | Karten 16px, ptag/pst 999px, .about 22px, ptopic 12px | Kachel .subject 18px, .world 20px, .studio 22px, .btn 16px | L33,90,114,201–220,246,321,453 | S. 1 Karte 16px; S. 2 Questartikel 18px; S. 4 Hauptknopf 10px; S. 13 Kachel 18px | — |
| Schatten | .psubject und .btn nutzen --shadow; .pcard ohne | .world, .subject, .btn nutzen --shadow | L51,90,114,188,204,321 | S. 1 Karten ohne; S. 2 Artikel 0 1px 2px rgba(27,35,51,.04); S. 13 Kachel 0 4px 0 #2F4FB3 | — |
| Rahmen | .pcard 2px, ptopic 1px, .about 2px, phelpq.need 4px links | .btn und .world 2px; .studio oben 7px | L33,90,114,204,237,246,453 | S. 1–4 Karte 1px; S. 5 Übernahme-Karte 2px Akzent; S. 4 Hauptknopf 0px; S. 1 Navigationsknopf 1px | — |

### A4 · Breiten und Umbrüche

Gemeinsam: #app max 560px, horizontal 16px Padding; bei >=900px max 860px. Eltern .playout >=860px zweite Spalte 340px (L186), .passessment/.pstatus-row <=420px zweispaltig (L22); Eltern-Lernverlauf >=900px und Landschaft vier Spalten (L623–628). Kind <=480px Kacheln kompakter und horizontale Darstellung, >=900px drei Fächer-Spalten und zweispaltige Welten, Play/Results/Studio bleiben 560px (L330–331). Weitere Grenzwerte siehe L150,163,390,477,524,529,611. Soll: alle 15 nummerierten Artboards wurden mit 820px Innenbreite geladen; dies ist keine Aussage über responsive Umbrüche. Weitere Breiten nicht belegt.

### A5 · Hell-/Dunkelmodus

Gemeinsame Tokens: :root hell (L41–51), automatische Dunkelwerte per prefers-color-scheme, außer data-theme=light (L52–63); explizit dunkel L64–73. Hintergrund/Fläche/Text gedämpft dunkel #0F1626/#1A2338/#EEF3FA/#9DA9BE; accent #7B93FF, on-world #0F1626. Fest codierte Elternfarben (z.B. .pst, .phelp, .pgapjourney) haben in diesen Root-Regeln keine eigenen dunklen Varianten. Druck gesondert hell (L590–609). Soll: die betrachteten Artboards sind hell; kein Dunkelmodus in den geladenen Ansichten gemessen. Gerenderte Kontrolle App ausstehend.

## B · Bausteine

Zustände: globaler Fokus :focus-visible 3px outline accent mit 2px Offset (L87); summary/a 3px Offset (L29). Tabellen dokumentieren nur im Code gefundene Zustände; „offen“ heißt nicht „fehlt“. Erste Bilder siehe unten, weitere Zustandsbilder ausstehend. Quellen sind Selektoren im Ausgangs-index.html, genaue Deklarationen und Zählung im Fundstellenindex.

| Baustein | Ist (Fundstelle, Varianten, Zustände) | Soll | Abweichung | Vorschlag |
|---|---|---|---|---|
| Knopf | .btn L90–96: 52px Mindesthöhe, 16px Radius, 2px Rahmen; primary Weltfarbe, ghost transparent, small 44px/12px; active Verschiebung 3px, disabled Opazität .5; Fokus global. .pnav .btn.primary L183 eigene Akzentfarbe; .pquest-link L19 unterstrichen, hover Weltfarbe; .info-btn L179 44px; .iconbtn L335 rund. Gefahrrolle noch funktional zu prüfen. [Ausschnitt](bilder/eltern-aufgaben-zurueck-1280.jpg) | S. 4 „Evaluation übernehmen“: Nunito 16px/800, blau #3B5BDB, weiß, 10px Radius, 8px 14px, ohne Rahmen/Schatten; S. 1 Hilfe/Abmelden weiß, 1px Rand, 10px, 16px/700; S. 2 Freigeben 30px hoch, Rückgängig 26px; S. 7 Löschen; S. 3 Rückfrage. [Ausschnitt S. 4](bilder/soll-04.jpg) | App .btn ist Fredoka mit Mindesthöhe 52px, 2px Rahmen und Schatten; Dummy-Hauptaktion ist Nunito ohne Schatten. | — |
| Schalter | .psw L229–240: 46×26px Spur, 20px Knauf; aria-pressed=true grün, Knauf links 23px statt 3px. Keine literale .psw-Verwendung in class-Attributen gefunden; die CSS-Definition ist nicht als aktuell gerenderter Schalter belegt. Teilzustand im nativen Bulk-Häkchen JS L5075; gesonderte PSW-Teilvariante nicht belegt. Fokus global, disabled offen. [Ausschnitt](bilder/eltern-questschalter-1280.jpg) | S. 4 ein #3B5BDB, aus #C9D5E8, teils #9DB0EE; Gruppen 38×22px Radius 11px, Quest 32×18px Radius 9px. S. 6 Extras 38×22px. [Ausschnitt S. 6](bilder/soll-06.jpg) | App CSS definiert .psw 46×26px und grünes Ein, aber beobachtete Aufgabensteuerung verwendet native Häkchen (inkl. gemischt), nicht die gezeichnete Spur. | — |
| Häkchen | .focus-choice L578–579 (22×22px input innerhalb 44px Zeile); native Checkbox in Aufgabensteuerung, JS L5073–5075 inkl. indeterminate; deaktiviert/fokussiert im Browser noch prüfen. [Ausschnitt](bilder/eltern-questschalter-1280.jpg) | S. 5 Filter „Nur mit C oder RS“ native Checkbox; S. 10 Freigabeumfang mit Häkchen. [Ausschnitt S. 5](bilder/soll-05.jpg) | Beide haben native Checkboxen; genaue Geometrie des Filters noch offen. | — |
| Segmentauswahl | .plang L181–182: Rahmen 2px, Radius 999px; Knöpfe min-height 40px/min-width 44px; wird für Automatisch/Manuell verwendet (L5058). Fokusmodus aria-pressed und CSS-Farbabgleich siehe P02-08. Sprache: .flags/.flag L264–267, 48×44px Mindestmaß, 12px Radius, 2px Rand; .on Opazität 1 und Akzentrand; L5119 erzeugt Flaggen. [Ausschnitt](bilder/eltern-fokusmodus-1280.jpg) | S. 4 Automatisch/Manuell: 32px hoch, 7px 14px, 13px, ausgewählt 800/weiß/blau, nicht ausgewählt 700/dunkel/weiß; S. 1 Sprachflaggen getrennte 10px-Knöpfe. [Ausschnitt S. 4](bilder/soll-04.jpg) | Fokusmodus in beiden segmentiert, aber App laut VA-02 ohne sichtbaren aktiven Unterschied; Sprachflaggen in beiden getrennt, App hat größeren Mindestwert und 12px statt 10px Radius. | — |
| Eingabefeld | .field input/select L107–108 (14px/2px Rahmen), .pseval-document L361 (10px, 8px Padding), .psfilters select L376 (40px); Passwortsymbol .pw-toggle L111–114 (44×44px, pressed und Fokus). [Ausschnitt](bilder/eltern-freigabe-1280.jpg) | S. 1 Kindwahl 14px/700, Radius 10px, 1px Rand, 6px 10px; S. 5 Fachfilter 14px/400, 8px Radius, 1px Rand, 5px 8px. [Ausschnitt S. 5](bilder/soll-05.jpg) | App .phdr-kidsel 16px/700, 12px/2px, .psfilters 10px/2px. | — |
| Schild | .pst L200–201 Statusfarben, .ptag L218–220, .ptag.focus L20 und .focus L327; Emoji 🌱 🍃 🍎 🆕 🎯 anhand realer Ansicht zuzuordnen. [Ausschnitt](bilder/eltern-questkarte-1280.jpg) | S. 2 🌱 wächst #EEF7EF/#2E6B3A, 🆕 #EEF0FF/#3B3FA8, 🎯 #F3F6FC/#33415C, 999px/13px/800, 4px 10px. 🍎 Extending seit Datum sichtbar; 🍃 noch nicht gemessen. [Ausschnitt S. 2](bilder/soll-02.jpg) | App Status-Pills .pst nutzen andere Farbpaare und 700 statt 800; semantisch gleiche Zustände separat abgleichen. | — |
| Karte/Kachel | .pcard L204, .psubject L188, .pquest L20 und L212 (spätere Grundregel überschreibt identische Eigenschaften), .ptopic L33. Zustände nicht pauschal interaktiv. [Ausschnitt](bilder/eltern-questkarte-1280.jpg) | S. 1 Abschnitt weiß/1px #D5DFEE, Radius 16px, Padding 20px, ohne Schatten; S. 2 Artikel 18px, 18px 20px, dezenter Schatten; S. 13 blaue Kachel Radius 18px. [Ausschnitt S. 2](bilder/soll-02.jpg) | App .pcard 2px Rahmen und 12px 14px Padding; Questkarte 16px statt 18px. | — |
| Kopfzeile Eltern | .phdr L268–282 sticky, Zeilen und Kindwahl; .pbrand L34. [Ausschnitt](bilder/eltern-kopf-1280.jpg) | S. 1 Kindwahl [Name], zwei Flaggen, Hilfe, Evaluations & Aufgabensteuerung, Einstellungen, Abmelden. [Ausschnitt S. 1](bilder/soll-01.jpg) | App-Ausschnitt enthält zusätzlich eigenständige Big-Quest-Markenebene und Elternnamen. | — |
| Kopfzeile Kind | .topbar L334–337, .me/.profile-btn L127–130, chipstat L302. | S. 12,13,15 enthalten Titel/My badges, Practice your skills, Maths; keine komplette Startkopfzeile im beobachteten Ausschnitt. [Ausschnitt S. 15](bilder/soll-15.jpg) | Nicht direkt vergleichbar. | — |
| Navigation | .pnav L180, .ptopic L33, .phdr-act L275 und L562; native Links und Buttons; Fokus global. [Ausschnitt](bilder/eltern-kopf-1280.jpg) | S. 2–6 Zurücklink weiß, Rand #C9D5E8 1px, Radius 10px, Nunito 16px/700, 8px 12px. [Ausschnitt S. 1](bilder/soll-01.jpg) | App nutzt mehrere Navigationsmuster; genaue Zurücklink-Stichprobe fehlt. | — |
| Hinweisleiste/Meldung | .phow L184, .parent-preview-note L21, .kmeld/.kmeld-warn L312; parentLoadingHelpHTML L6343 (BQ-3001), .pissue L21. [Ausschnitt](bilder/eltern-freigabe-1280.jpg) | S. 1 Schulmeldung + Sicherungstipp; S. 2 Bestätigung mit Rückgängig; S. 3 Meldungen und Lösungen; S. 11 Sicherungserfolg und Fehler. [Ausschnitt S. 1](bilder/soll-01.jpg) | App und Dummy führen mehrere Hinweise; genaue Farbzuordnung noch offen. | — |
| Rückfrage/Dialog | native Dialoge und .profile-dlg L170; Fokuswechsel nutzt Browser-confirm (L2498), bei 1280/390 lokal beobachtet und jeweils abgebrochen. Native Browser-Rückfrage nicht als DOM-Foto erfasst. | S. 3 Weiter/Abbrechen, S. 9 Zurückziehen/Abbrechen, S. 14 Manuell wählen/Abbrechen. [Ausschnitt S. 14](bilder/soll-14.jpg) | Laufzeitbilder der App-Rückfragen fehlen noch. | — |
| Aufklapper | summary L24–31 global 44px Mindesthöhe; Marker › rotiert bei details[open]/aria-expanded=true, Fokus sichtbar. .psheet L258–263, .phelpq L235–238, .phelp-section L33, .pbasis L21. [Ausschnitt](bilder/eltern-aufklapper-1280.jpg) | S. 2 Details 14px/800, oberer Rand 1px, 10px oben; S. 3 FAQ 16px/800, 12px 0; S. 5 Details auf #F7F9FD, Radius 12px. [Ausschnitt S. 3](bilder/soll-03.jpg) | App hat global 44px Mindesthöhe; Dummy nutzt unterschiedliche Aufklappflächen. | — |
| Listenzeile mit Schalter | .pv-row L227 mit .psw L229; in Aufgabensteuerung native Checkbox-Zeilen, L562,5073–5075. [Ausschnitt](bilder/eltern-questschalter-1280.jpg) | S. 4 Fach/Gruppe/Quest mit ein/teils/aus und Pfeil; S. 6 Extras. [Ausschnitt S. 4](bilder/soll-04.jpg) | App nutzt im Quellstand für Aufgabensteuerung native Häkchen; Dummy zeigt Schalter. | — |
| Fortschritt | .pgapbar L225 (120×10px), .paccuracy L21 (30px Container/9px Balken), .pjourney-mini L20, .gjstations L616–628. | S. 2 Lernweg Evaluation–Übt–M erreichen–Gehalten und C 50%/M 80% Balken; S. 12 Abzeichenfortschritt. [Ausschnitt S. 12](bilder/soll-12.jpg) | Gleiche fachliche Funktion sichtbar, exakte Maße/Farben noch offen. | — |
| Leerer Zustand | Laufzeitsichtung für fehlende Daten und keine Auswahl ausstehend; nicht aus nicht belegter Klasse ableiten. [Ausschnitt](bilder/eltern-aufgaben-karte-1280.jpg) | S. 14 „Noch keine Evaluation übernommen“, S. 2 „Noch keine Aufgaben in dieser Quest“. [Ausschnitt S. 14](bilder/soll-14.jpg) | Direkte Ist-Stichprobe noch offen. | — |
| Warteseite | parentLoadingHTML L6339, Start L6325–6337, Fehlerhilfe L6343; Warteseite und verzögerter Ladehinweis reproduziert bei kontrolliert verzögerter Test-Speicher-Replica; Fortschritt im englischen Login „1 von 1 geladen …“ beobachtet (P02-01). Fehleransicht noch nicht fotografiert. | Zusätzliche unnummerierte Handbuch-Bildfolge Schritte 7–8: Lernstand laden / Almost ready. Keine nummerierte Soll-Seite 1–15 für diesen Baustein festgestellt. | Direkte Ist-Stichprobe noch offen. | — |

Nur Kinderbereich (vorläufige Liste): .world, .today, .subject, .opt, .ord, .chk, .timer, .twister, .progress, .tree-sign, .badge-chip, Advent-Tür, Aufgabenfeedback.

### B · Zustandsbelege

| Element/Zustand | 1280 px | 390 px | Beobachtung |
|---|---|---|---|
| Haupt-/Navigationsknopf normal | [Bild](bilder/knopf-normal-1280.jpg) | [Bild](bilder/knopf-normal-390.jpg) | tatsächlicher sichtbarer Knopf |
| Tastaturfokus | [Bild](bilder/knopf-fokus-1280.jpg) | [Bild](bilder/knopf-fokus-390.jpg) | Fokusrahmen sichtbar, Tastaturnavigation |
| Gedrückt | [Bild](bilder/knopf-gedrueckt-1280.jpg) | [Bild](bilder/knopf-gedrueckt-390.jpg) | :active true am Aufnahmezeitpunkt; Transform unmittelbar gemessen noch Identitätsmatrix |
| Deaktiviert | [Bild](bilder/knopf-deaktiviert-1280.jpg) | [Bild](bilder/knopf-deaktiviert-390.jpg) | #kontoNeuGo vor gültigem Passwort im synthetischen Konto, nur Knopf ausgeschnitten |
| Haken ein/teils/aus Gruppen | [Bild](bilder/eltern-questschalter-1280.jpg) | [Bild](bilder/eltern-questschalter-390.jpg) | native checked/indeterminate/unchecked, kein gezeichneter Switch |
| Fokuswahl | [Bild](bilder/eltern-fokuswahl-1280.jpg) | [Bild](bilder/eltern-fokuswahl-390.jpg) | Automatik-Zustand; optischer Einzelbefund VA-02 |
| Kind Kopf | [Bild](bilder/kind-kopf-1280.jpg) | [Bild](bilder/kind-kopf-390.jpg) | echte Kinderansicht mit Platzhalter |
| Fortschritt | [Bild](bilder/eltern-fortschritt-1280.jpg) | [Bild](bilder/eltern-fortschritt-390.jpg) | künstlich gesetzte Lernwerte 7/10 richtige Antworten; keine Evaluation |
| Warteseite | [Bild](bilder/eltern-warteseite-1280.jpg) | [Bild](bilder/eltern-warteseite-390.jpg) | erstes Laden, Test-Speichertransport verzögert |
| Ladehinweis | [Bild](bilder/eltern-ladehinweis-1280.jpg) | [Bild](bilder/eltern-ladehinweis-390.jpg) | tatsächlicher Hinweis nach Wartezeit; nach Freigabe des Transports verschwunden |

Die native Fokuswechsel-Rückfrage wurde in beiden Breiten als Browser-confirm mit dem tatsächlichen Text und Abbrechen beobachtet; Atlas 1s P02-09 belegt zusätzlich die Position im Kundentest. Ein DOM-Ausschnitt wäre kein Nachweis für native Browser-Position.

### B · Weitere Bildbelege

Isolierter lokaler Testserver mit künstlichem Testkind und Testeltern, keine Verbindung zum produktiven Speicher; Chromium, Viewport 1280×900 bzw. 390×900, JPEG-Qualität 75. Die Ausschnitte zeigen ausgewählte vorhandene Elemente (nicht Soll). Legacy-Testläufe mit eingebetteten Schriften und moderne Konten-Replica ohne beobachtete JavaScript-Seitenfehler. Moderne Testhelfer ohne Schrifteinbettung verwenden Systemschrift; daher Bilder Familie, Übernahme, deaktivierter Knopf und Warteseite nicht als typografischen Pixelnachweis bewerten. Vor Veröffentlichung Ausschnitte kontrolliert: nur synthetische Platzhalter testkind/testeltern bzw. Synthetic Child/synthetic-child sind sichtbar. Keine echten Namen, keine Bewertungstexte und keine Codes oder Passwörter.

| Ausschnitt | 1280 px | 390 px |
|---|---|---|
| Kopfzeile und Navigation Eltern | [Bild](bilder/eltern-kopf-1280.jpg) | [Bild](bilder/eltern-kopf-390.jpg) |
| Fächerübersicht Eltern | [Bild](bilder/eltern-faecher-1280.jpg) | [Bild](bilder/eltern-faecher-390.jpg) |
| Questkarte geschlossen | [Bild](bilder/eltern-questkarte-1280.jpg) | [Bild](bilder/eltern-questkarte-390.jpg) |
| Aufklapper geschlossen | [Bild](bilder/eltern-aufklapper-1280.jpg) | [Bild](bilder/eltern-aufklapper-390.jpg) |
| Fächerkacheln Kind | [Bild](bilder/kind-faecher-1280.jpg) | [Bild](bilder/kind-faecher-390.jpg) |

### B · Zustandsmatrix (Quellstand und belegte Stichprobe)

Legende: **CSS** = explizit deklarierte Gestaltung im CSS; **DOM** = tatsächlich im lokalen Test beobachtet; **allg.** = globaler Fokus/Browserstandard, keine spezifische Gestaltung belegt; **n. a.** = nicht als interaktives Element beurteilt; **offen** = nicht im Test erreicht oder nicht eindeutig aus Quelle zuzuordnen.

| Baustein | Normal | Gedrückt/ausgewählt/geöffnet | Deaktiviert | Fokus |
|---|---|---|---|---|
| Haupt-/Nebenknopf | DOM | CSS .btn:active, DOM :active | CSS .btn:disabled, DOM #kontoNeuGo | CSS global, DOM |
| Gefahraktion | DOM Familie, normal .btn.small | CSS allgemeiner .btn | offen | allg. |
| Textlink | DOM .pquest-link | CSS hover; pressed nicht separat | nicht als Link-Variante belegt | CSS a:focus-visible |
| Symbolknopf | DOM Kopfzeile | CSS .pw-toggle[aria-pressed=true] für Passwortsymbol | offen | CSS .pw-toggle:focus-visible/global |
| Schalter | CSS .psw, Nutzung nicht belegt | CSS aria-pressed true; derzeit native Checkbox-Zustände in Aufgabensteuerung | offen | allg. |
| Häkchen | DOM | DOM checked/indeterminate, unchecked | readonly in L5062–5063; DOM-Stichprobe offen | allg. |
| Segmente | DOM | DOM aria-pressed, VA-02 kein sichtbarer Aktivunterschied | readonly/disabled in L5058; DOM offen | allg. |
| Eingabefeld | DOM | Eingabe/Select Browserstandard; eigener pressed-Zustand n. a. | offen | allg. |
| Schild | DOM Neuland/Fokus | n. a. | n. a. | n. a. |
| Karte/Kachel | DOM | bei interaktiver Kinderkachel CSS :active; Elternkarte Aufklapper | offen | allg. bei Interaktion |
| Kopfzeilen | DOM | getrennter Zustand ihrer Bedienelemente | n. a. | Komponenten separat |
| Navigation | DOM | Sprachflagge .on, globaler Button active | offen | CSS a/global |
| Hinweis/Meldung | DOM laden/leer | n. a. | n. a. | in enthaltenen Aktionen separat |
| Rückfrage/Dialog | DOM Browser-confirm | Abbruch in beiden Breiten beobachtet, technisch nativer Dialog | n. a. | Browserstandard, nicht messbar in App-DOM |
| Aufklapper | DOM geschlossen/offen | CSS details[open] | nicht als Zustand belegt | CSS summary:focus-visible |
| Listenzeile mit Schalter | DOM Checkbox-Zeilen | siehe Häkchen | readonly CSS/HTML; DOM offen | allg. |
| Fortschritt | DOM 7/10 künstliche Antworten | n. a. | n. a. | n. a. |
| Leerzustand / Warteseite | DOM | Ladehinweis nach Wartezeit DOM | n. a. | Aktionen separat |

Ergänzende Ausschnitte: Aufgabensteuerung Titel [1280](bilder/eltern-aufgaben-titel-1280.jpg) / [390](bilder/eltern-aufgaben-titel-390.jpg), Zurückknopf [390](bilder/eltern-aufgaben-zurueck-390.jpg), Fokusbutton [390](bilder/eltern-fokusmodus-390.jpg), moderner Testkonten-Modus [1280](bilder/eltern-fokuswahl-modern-1280.jpg) / [390](bilder/eltern-fokuswahl-modern-390.jpg), Quests freigeben Aufklapper [1280](bilder/eltern-freigabe-quests-1280.jpg) / [390](bilder/eltern-freigabe-quests-390.jpg).

### B · Statische Verwendungszählung (Ergänzung)

Zahl der sichtbaren Quell-Referenzen in class-Attributen des HTML und generierter HTML-Templates, nicht Zahl der gerenderten Vorkommen. Dynamisch zusammengebaute Klassennamen können fehlen; gemeinsame Selektoren können in mehreren Zeilen verwendet werden. Die Zahlen sind Untergrenzen und werden noch durch DOM-Stichproben ergänzt.

| Klasse | Zahl | Fundstellen (Datei:Zeilen) |
|---|---:|---|
| `.btn` | 189 | index.html: 641, 647, 656, 661, 662, 663, 664, 665, 679, 681, 681, 694, 694, 704, 711, 711, 716, 726, 737, 738, 740, 762, 763, 777, 778, 810, 810, 811, 830, 831, 2430, 3331, 3389, 3417, 3576, 3632, 3634, 3635, 3664, 3684, 3685, 3707, 3707, 3719, 3723, 3729, 3729, 3733, 3759, 3770, 4232, 4265, 4265, 4267, 4268, 4269, 4292, 4302, 4314, 4322, 4363, 4374, 4419, 4473, 4482, 4489, 4490, 4492, 4527, 4527, 4617, 4618, 4889, 4908, 5021, 5021, 5031, 5036, 5042, 5042, 5047, 5053, 5056, 5057, 5058, 5069, 5225, 5225, 5225, 5225, 5226, 5226, 5375, 5388, 5395, 5395, 5395, 5430, 5430, 5430, 5430, 5451, 5453, 5454, 5563, 5563, 5563, 5845, 5845, 5845, 5863, 5863, 6126, 6128, 6129, 6132, 6341, 6354, 6354, 6402, 6402, 6402, 6403, 6404, 6405, 6406, 6411, 6412, 6417, 6421, 6423, 6429, 6430, 6431, 6432, 6433, 6445, 6445, 6445, 6450, 6452, 6453, 6453, 6456, 6456, 6456, 6460, 6460, 6461, 6462, 6463, 6710, 6710, 6710, 6735, 6949, 6979, 6983, 7031, 7044, 7044, 7045, 7049, 7049, 7068, 7094, 7101, 7102, 7109, 7110, 7111, 7146, 7158, 7160, 7168, 7184, 7185, 7193, 7461, 7970, 7970, 7976, 8018, 8058, 8058, 8117; src/module/tagesinhalte.mjs: 15, 21; src/module/inhaltsfeedback.mjs: 19 |
| `.psw` | 0 |  |
| `.focus-choice` | 1 | index.html: 7460 |
| `.plang` | 1 | index.html: 5058 |
| `.field` | 31 | index.html: 674, 674, 691, 691, 759, 760, 898, 3630, 3630, 3661, 3662, 3663, 4370, 4372, 5395, 5563, 5845, 5845, 5863, 6430, 6431, 6432, 6433, 6433, 6433, 6444, 6450, 6461, 6463, 6735, 7461 |
| `.pst` | 3 | index.html: 4151, 6920, 6978 |
| `.ptag` | 4 | index.html: 4263, 4265, 4265, 4265 |
| `.pcard` | 16 | index.html: 4222, 4236, 4267, 4269, 5057, 5058, 5060, 5066, 5068, 5159, 6878, 7044, 7045; src/module/tagesinhalte.mjs: 15, 31; src/module/inhaltsfeedback.mjs: 35 |
| `.pquest` | 1 | index.html: 4263 |
| `.psubject` | 1 | index.html: 4230 |
| `.phdr` | 1 | index.html: 5225 |
| `.topbar` | 5 | index.html: 771, 785, 794, 817, 837 |
| `.pnav` | 0 |  |
| `.ptopic` | 2 | index.html: 4766, 4770 |
| `.phow` | 23 | index.html: 2422, 3658, 3685, 3689, 3689, 4232, 4268, 4269, 4288, 4314, 4322, 4367, 4473, 4482, 4487, 4926, 4933, 5027, 5058, 5158, 6341, 7524, 7525 |
| `.kmeld` | 3 | index.html: 5929, 6399, 6676 |
| `.profile-dlg` | 6 | index.html: 671, 687, 699, 708, 715, 734 |
| `.phelp-section` | 6 | index.html: 4904, 4904, 4904, 4904, 4904, 4908 |
| `.psheet` | 1 | index.html: 4290 |
| `.pv-row` | 6 | index.html: 4267, 5042, 5047, 5049, 5058, 5063 |
| `.pgapbar` | 1 | index.html: 2381 |
| `.paccuracy` | 1 | index.html: 4256 |
| `.progress` | 1 | index.html: 7972 |
| `.iconbtn` | 5 | index.html: 772, 786, 795, 817, 838 |
| `.info-btn` | 15 | index.html: 655, 736, 798, 2446, 4285, 4288, 5058, 5058, 5058, 5339, 6137, 6710, 7391, 7396, 8018 |

## C · Doppelungen und Ausreißer

| Ist-Beobachtung | Fundstelle | Vorschlag |
|---|---|---|
| Questkarte wird zweimal gestaltet: früher 1px Rahmen/14px Radius/16px Padding, später 2px/16px/12px 14px; Medienregel ebenfalls vor späterer Regel. | L20,22,212 | — |
| Mehrere Kartenstile für Inhaltsrahmen: pcard, pquest, ptopic, about. | L33,204,212,246 | — |
| Aktionsfarben unterscheiden sich: Weltfarbe in primary, accent in Elternnavigation, feste weiße Schrift in plang und pnav. | L94,182–183 | — |
| Native Checkbox und PSW haben verschiedene Geometrie und Teilzustände; tatsächliche Nutzung separat prüfen. | L229–240,578–579,5075 | — |
| Segmenthöhe und Filterhöhe 40px gegenüber kleinem Button 44px/Standard 52px. | L96,182,376 | — |
| Mehrere feste Bewertungs-/Warnfarben statt globaler good/bad/sun-Tokens und parallele abweichende Farben für Statuspunkte. | L199–201,219–220 | — |
| Feste Progressfarben und Größen statt einheitlicher Variable: paccuracy, pgapbar, progress. | L21,225,467–468 | — |
| Inline-Gestaltung am generierten Checklist-Label und Balkenbreite. Dynamischer Prozentwert ist kein statischer Abstandsausreißer. | L7972 | — |
| Typografie teils rem, teils feste px (12px Status, 14–16px Lernverlauf). | L19–21,615–622 | — |

## D · Seitenübersicht

Quelle für Befunde: [Atlas 1, PR #351, exakter Stand](https://github.com/pahlborn/bis-school-app_src/blob/96ffc6ac69a501fcdb39cb9011a4d753a0a4f2cd/docs/styleguide/vorlagenabgleich-0162.md). Alle elf Kundenbefunde werden in dieser Erhebung aufgeführt: P02-01 betrifft die unnummerierte Handbuch-Warteseite (Inhalt/Funktion, lokal auch reproduziert: [1280](bilder/eltern-warteseite-1280.jpg) / [390](bilder/eltern-warteseite-390.jpg)); P02-02 bis P02-11 sind unten zugeordnet. P02-06 ist eine Funktionsbeobachtung, nicht ein optischer Messwert. „—“ bedeutet kein in Atlas 1s Bericht ausdrücklich zugeordneter Befund, nicht bestandene Prüfung.

App: lokale Testkind-Ausschnitte bei 1280 bzw. 390 px Viewport, soweit vorhanden. Vorlage: feste **820px-Artboard-Innenbreite**, in Fill-Ansicht ohne Editorleiste abfotografiert; nicht als responsive 390-/1280-px-Variante ausgegeben. Ausschnitte vermeiden Bewertungstexte, Codes und echte Namen. Die Zustände sind teils unterschiedlich und begründen keine Pixelgleichheitsmessung.

| App-Seite | Ist (1280 / 390) | Soll (nummerierte Vorlage) | Befund-ID / Grenze |
|---|---|---|---|
| Elternübersicht | ![Ist Elternübersicht](bilder/eltern-faecher-1280.jpg) [1280](bilder/eltern-faecher-1280.jpg) / [390](bilder/eltern-faecher-390.jpg) | ![Soll S. 1](bilder/soll-01.jpg) | P02-02,03,04,05,06: Kopf und Fächer; G.4 ändert Markenkopf. |
| Fachansicht Maths | ![Ist Fachansicht Maths](bilder/eltern-questkarte-1280.jpg) [1280](bilder/eltern-questkarte-1280.jpg) / [390](bilder/eltern-questkarte-390.jpg) | ![Soll S. 2](bilder/soll-02.jpg) | —: Zustände verschieden; nur Titel-/Kartenkopf direkt vergleichbar. |
| Hilfe | ![Ist Hilfe](bilder/eltern-aufklapper-1280.jpg) [1280](bilder/eltern-aufklapper-1280.jpg) / [390](bilder/eltern-aufklapper-390.jpg) | ![Soll S. 3](bilder/soll-03.jpg) | P02-07: Ausschnitt Aufklapper vs. offenes Kapitel; Öffnungszustand beachten. |
| Evaluations & Aufgabensteuerung | ![Ist Evaluations & Aufgabensteuerung](bilder/eltern-aufgaben-karte-1280.jpg) [1280](bilder/eltern-aufgaben-karte-1280.jpg) / [390](bilder/eltern-aufgaben-karte-390.jpg) | ![Soll S. 4](bilder/soll-04.jpg) | P02-08,09,10,11; VA-01/02: Atlas 1 zeigt zusätzlich Datenzustand; G.1–3 ändern Teilflächen. |
| Evaluations | ![Ist Evaluations](bilder/eltern-evaluations-1280.jpg) [1280](bilder/eltern-evaluations-1280.jpg) / [390](bilder/eltern-evaluations-390.jpg) | ![Soll S. 5](bilder/soll-05.jpg) | P02-11; VA-03: Testkind ohne Evaluation; keine Beurteilung der vollständigen Liste aus diesem Bild. |
| ⚙ Einstellungen | ![Ist ⚙ Einstellungen](bilder/eltern-einstellungen-1280.jpg) [1280](bilder/eltern-einstellungen-1280.jpg) / [390](bilder/eltern-einstellungen-390.jpg) | ![Soll S. 6](bilder/soll-06.jpg) | —: Schritt 3 noch offen. |
| Familie | ![Ist Familie](bilder/eltern-familie-1280.jpg) [1280](bilder/eltern-familie-1280.jpg) / [390](bilder/eltern-familie-390.jpg) | ![Soll S. 7](bilder/soll-07.jpg) | —: Schritt 3 noch offen; moderne Testkonten lokal repliziert. |
| Profil und Schule | ![Ist Profil und Schule](bilder/eltern-profil-1280.jpg) [1280](bilder/eltern-profil-1280.jpg) / [390](bilder/eltern-profil-390.jpg) | ![Soll S. 8](bilder/soll-08.jpg) | —: Schritt 3 noch offen; App-Bereich in Einstellungs-Aufklapper. |
| Evaluation übernehmen | ![Ist Evaluation übernehmen](bilder/eltern-evaluation-uebernehmen-1280.jpg) [1280](bilder/eltern-evaluation-uebernehmen-1280.jpg) / [390](bilder/eltern-evaluation-uebernehmen-390.jpg) | ![Soll S. 9](bilder/soll-09.jpg) | —: Nur Einstieg/Bild ohne Bewertungs- oder Sendetext. |
| Zugriff & Freigaben | ![Ist Zugriff & Freigaben](bilder/eltern-freigabe-1280.jpg) [1280](bilder/eltern-freigabe-1280.jpg) / [390](bilder/eltern-freigabe-390.jpg) | ![Soll S. 10](bilder/soll-10.jpg) | —: Schritt 3 noch offen. |
| Sicherung & Daten | ![Ist Sicherung & Daten](bilder/eltern-sicherung-1280.jpg) [1280](bilder/eltern-sicherung-1280.jpg) / [390](bilder/eltern-sicherung-390.jpg) | ![Soll S. 11](bilder/soll-11.jpg) | —: Schritt 3 noch offen. |
| My badges | ![Ist Abzeichen](bilder/kind-abzeichen-1280.jpg) [1280](bilder/kind-abzeichen-1280.jpg) / [390](bilder/kind-abzeichen-390.jpg) | ![Soll S. 12](bilder/soll-12.jpg) | —: Testkind mit künstlich gesetzten Abzeichen-Zählwerten; Details/Belohnungszustände nicht fotografiert. |
| Practise Today | ![Ist Practise Today](bilder/kind-practice-1280.jpg) [1280](bilder/kind-practice-1280.jpg) / [390](bilder/kind-practice-390.jpg) | ![Soll S. 13](bilder/soll-13.jpg) | —: Vorlage Practice your skills; Umbenennung erst Paket 5. |
| Weitere Zustände Aufgabensteuerung | ![Ist Weitere Zustände Aufgabensteuerung](bilder/eltern-fokuswahl-1280.jpg) [1280](bilder/eltern-fokuswahl-1280.jpg) / [390](bilder/eltern-fokuswahl-390.jpg) | ![Soll S. 14](bilder/soll-14.jpg) | P02-08,09,10; VA-02: Leer-/Automatikzustand; Rückfragebilder noch offen. |
| Fachansicht Kind / Ausblick | ![Ist Fachansicht Kind / Ausblick](bilder/kind-offene-quests-1280.jpg) [1280](bilder/kind-offene-quests-1280.jpg) / [390](bilder/kind-offene-quests-390.jpg) | ![Soll S. 15](bilder/soll-15.jpg) | —: Offene Quests im Ausschnitt; Coming up separat [1280](bilder/kind-ausblick-1280.jpg) / [390](bilder/kind-ausblick-390.jpg); Meldezustand noch offen. |


Die zwei Atlas-1-Bildpaare bei 1024px (mit künstlichen Evaluationen) stehen unverändert im [Quellbericht](https://github.com/pahlborn/bis-school-app_src/blob/96ffc6ac69a501fcdb39cb9011a4d753a0a4f2cd/docs/styleguide/vorlagenabgleich-0162.md#evaluations--aufgabensteuerung--1024-px). Sie werden nicht kopiert, da ihr Zustand vom hier abgebildeten Testkind ohne Evaluationsdaten abweicht.

## E · Barrierearmut heute

Statische Kontrastberechnung nach WCAG 2.2: sRGB -> linear über 0,04045-Schwelle, relative Leuchtdichte 0,2126 R + 0,7152 G + 0,0722 B; Verhältnis (Lhell + 0,05)/(Ldunkel + 0,05). Ziel Normaltext 4,5:1, großer Text 3:1 (mind. 24 CSS-px normal bzw. 18,67px fett). Gerundete Werte, keine Gesamt-WCAG-Abnahme. Nur explizit im CSS belegte, opake Paarungen; Transparenzen, Bilder und Überlagerungen nicht automatisch eingerechnet.

| Text / Fläche | Modus | Quelle | Verhältnis | 4,5:1 |
|---|---|---|---:|---|
| Grundtext (#172033/#EEF4FB) | hell | index.html L42,76 | 14.69:1 | ja |
| Grundtext Karte (#172033/#FFFFFF) | hell | index.html L42,204 | 16.27:1 | ja |
| Gedämpft Hintergrund (#5D6B80/#EEF4FB) | hell | index.html L42,76 | 4.89:1 | ja |
| Gedämpft Karte (#5D6B80/#FFFFFF) | hell | index.html L42,272 | 5.41:1 | ja |
| Primär Weiß (#FFFFFF/#3B5BDB) | hell | index.html L43,94,183 | 5.67:1 | ja |
| Grundtext (#EEF3FA/#0F1626) | dunkel | index.html L54,65,76 | 16.20:1 | ja |
| Grundtext Karte (#EEF3FA/#1A2338) | dunkel | index.html L54,65,204 | 14.04:1 | ja |
| Gedämpft (#9DA9BE/#0F1626) | dunkel | index.html L54,65,76 | 7.61:1 | ja |
| Akzent-Text auf Akzent (#0F1626/#7B93FF) | dunkel | index.html L55,66,94 | 6.41:1 | ja |
| Elternnav fest weiß (#FFFFFF/#7B93FF) | dunkel | index.html L55,66,183 | 2.82:1 | nein |
| RS (#9B1C1C/#FDE8E8) | fest | index.html L201 | 6.94:1 | ja |
| C (#8A4B00/#FFF1DC) | fest | index.html L201 | 6.11:1 | ja |
| M (#0F6B43/#E3F6EC) | fest | index.html L201 | 5.82:1 | ja |
| E (#2F3BA8/#E7E9FF) | fest | index.html L201 | 7.57:1 | ja |
| NA (#4A5568/#EEF1F5) | fest | index.html L201 | 6.64:1 | ja |
| Focus (#172033/#FFB800) | hell | index.html L44,327 | 9.38:1 | ja |
| Lernverlauf Text (#697784/#EDF0F3) | fest | index.html L20 | 4.02:1 | nein |
| Lernverlauf done (#2B6542/#E2EEE5) | fest | index.html L20 | 5.78:1 | ja |
| Kind Today (#172033/#D99A00) | hell | index.html L45,313 | 6.64:1 | ja |
| Kind Today (#172033/#F2C14E) | dunkel | index.html L57,313 | 9.69:1 | ja |

### Tippflächen und kleinste Schrift

Die CSS-Werte werden als CSS-px dokumentiert; das Auftragsziel 44×44 pt wird als 44×44 CSS-px Sollmaß für Web-Touch-Flächen geprüft, nicht als physische iOS-Punktmessung behauptet. Angegebene Mindesthöhen sind keine gemessenen DOM-Rechtecke.

| Element | CSS-Wert / Quelle | Abgleich 44×44 |
|---|---|---|
| .btn | min-height 52px, L90; Breite inhaltlich | Höhe ja, Breite offen |
| .btn.small | min-height 44px, L96 | Höhe ja, Breite offen |
| .info-btn | min-width/min-height 44px, L179 | deklarierte Mindestfläche ja |
| .iconbtn | 44×44px, L335 | ja |
| .pw-toggle | 44×44px, L111 | ja |
| .plang button | 40px min-height / 44px min-width, L182 | Höhe Mindestwert unter 44 |
| .phdr-kidsel | min-height 40px, L282 | Höhe Mindestwert unter 44 |
| .psfilters select | min-height 40px, L376 | Höhe Mindestwert unter 44 |
| .psw | min-height 44px; Spur 46×26px, L229–230 | Knopf und Spur unterscheiden; Breite offen |
| .focus-choice input | 22×22px; zugehörige Zeile 44px, L578–579 | Eingabefläche allein unter 44; Label-Wirkfläche offen |
| summary | min-height 44px, L24 | Höhe ja, Breite offen |
| .pquest-link | padding 2px, keine Mindestgröße, L19 | DOM-Messung offen |
| .paccuracy span | .65rem (bei 16px Root = 10,4px), L21 | kleine Schrift im Elternbereich; nur statischer Wert |
| .tree-sign | clamp(.68rem,2.3vw,1rem), L477 | min. 10,88px bei 16px Root; tatsächliche kleinste sichtbare Schrift noch prüfen |


### E · Gerenderte Stichprobe (Chromium, eingebettete Schriften)

Lokaler Legacy-Konten-Testserver mit Testkind, je 1280×900 und 390×900, Fredoka und Nunito in beiden Breiten geladen. Erfasst wurden sichtbare Kandidaten `button, a[href], input, select, textarea, summary` mit ClientRects, sichtbarem CSS-Status und ohne hidden-Vorfahre; Rechteckbreite/-höhe gerundet auf 0,1 CSS-px. Zur Auswertung nullgroße Rechtecke ausgeschlossen. Die tatsächliche betätigbare Fläche zugehöriger Labels, Überlagerungen (sticky), Scroll- und Fokusreihenfolge sind damit nicht vollständig gemessen. Keine iOS-Geräteprüfung.

| Ansicht | Breite | Kandidaten mit positivem Rechteck | davon eine Seite <44px | kleinste gemessene Textschrift |
|---|---:|---:|---:|---:|
| eltern-aufgaben | 1280 | 86 | 52 | 12.48px |
| eltern-aufgaben | 390 | 86 | 52 | 12.48px |
| eltern-evaluations | 1280 | 10 | 1 | 12.48px |
| eltern-evaluations | 390 | 10 | 1 | 12.48px |
| eltern-fach | 1280 | 42 | 3 | 12px |
| eltern-fach | 390 | 42 | 2 | 12px |
| eltern-hilfe | 1280 | 54 | 1 | 12.48px |
| eltern-hilfe | 390 | 54 | 1 | 12.48px |
| eltern-home | 1280 | 95 | 58 | 12px |
| eltern-home | 390 | 95 | 9 | 12px |
| eltern-quests | 1280 | 86 | 52 | 12.48px |
| eltern-quests | 390 | 86 | 52 | 12.48px |
| eltern-settings | 1280 | 50 | 10 | 12.48px |
| eltern-settings | 390 | 50 | 10 | 12.48px |
| kind-fach | 1280 | 12 | 0 | 12.8px |
| kind-fach | 390 | 12 | 0 | 12.8px |
| kind-home | 1280 | 44 | 0 | 11.2px |
| kind-home | 390 | 44 | 0 | 11.2px |


Konkrete Stichproben: Markenkopf-Link #pOverview 94,3×23px (1280 und 390); Fokuswahl Automatisch/Manuell 124,3×40 bzw. 87,9×40px; Checkbox in Aufgabensteuerung 24×24px; Checkbox in Einstellungen 22×22px; Quest-Textlink 238,5×30,3px. Beim Kinder-Home kleinste erfasste Textschrift #profileGrade 11,2px, in Eltern-Fachansicht .ptag.focus 12px. Der statische .paccuracy-Wert aus A/E ist nur bei passender Datenlage sichtbar und wurde in diesem Testkind-Leerzustand nicht gemessen.

## F · Technik heute

- index.html enthält drei Style-Blöcke (L14–35, L38 Schriftmarke, L39–629); der erste enthält neuere Paket-3-Regeln, der letzte allgemeine und später ergänzte Regeln. Reihenfolge, Spezifität und Medienbedingungen entscheiden den effektiven Stil. CSS-Fundstellenindex enthält 1.791 ausgewählte Deklarationen des Ausgangsstands, keine runtime-Bestandszahl.
- Gemeinsame Tokens in :root für Farben, Schriften und Schatten; Größen, Abstand, Radius und Rahmen überwiegend als Literale; zahlreiche feste Elternfarben. --world wird im Questen-Kontext gesetzt. Dark- und Print-Regeln separat.
- HTML statisch und über JavaScript-Templates in index.html; Elternbereich wird z. B. über body.innerHTML in L4947, practiceSettingsHTML L5053ff, Kopfzeile L5225ff und dynamische Evaluationsansichten L7103ff erzeugt. Dadurch ist Klassenverwendung nicht mit einem DOM-Zähler einer einzelnen Seite identisch.
- 14 lexikalische style-Attribut-Treffer und 14 .style.*-Treffer im index.html, 5 style-Attribut-Treffer in src/module/anmeldung.mjs (teilweise erzeugtes E-Mail-HTML); teilweise dynamische Werte, kein Automatismus zur Entfernung. Zählung: Regex auf Quelltext, keine AST.
- werkzeug/module.mjs setzt ES-Module aus src/module/module.json im Build an /*BQ_MODULE*/ ein. Ausgeliefert wird weiterhin eine HTML-Datei. werkzeug/schriften.mjs bettet Nunito und Fredoka WOFF2 mit geprüften Hashes an /*BQ_SCHRIFTEN*/ ein; App-Quelltests ohne Einbettung verwenden Systemschrift. Isolierte Testfotos im zweiten Lauf verwenden die eingebetteten Schriften.

| Thema | Vorschlag (ausschließlich Diskussionsskizze für Teil 3, nicht entschieden) |
|---|---|
| Grundwerte | Ein zentraler Satz CSS-Variablen mit ausdrücklich festgelegten Hell-/Dunkelwerten; Größen-/Abstandsskala erst nach Teil 2. |
| Bausteine | Pro Baustein eine zentrale CSS-Klasse plus klar benannte Varianten (Rolle, Status, Größe) und dokumentierte native Semantik. Dynamische Werte nur dort, wo sie tatsächlich Laufzeitdaten sind. |
| Lebende Musterseite | Alle vereinbarten Muster und Zustände nebeneinander in einer Test-/Entwurfsansicht mit Testdaten, 390/1280 und Hell/Dunkel. Identische Bausteine aus dem späteren Build statt parallel gepflegter Kopien. |
| Integration | Erst nach Teil-2-Freigabe separate Umsetzung und Bildvergleich gegen abgestimmte Vorlage. Bestehende Funktionen und ausdrücklich erst später geplante Texte nicht beiläufig ändern. |

**Paralleländerungen:** Paket 3 Schritt 3 verändert laut Auftrag ⚙️, Familie, Profil und Schule, Freigabe, Sicherung und „Quests freigeben“. Diese Erhebung ist ausdrücklich der eingefrorene Stand vor diesen Änderungen.

**Grenzen / offene Belege vor Abnahme:** Knopfzustände, native Checkbox-Zustände, Fortschritt und Warteseite sind stichprobenartig abgebildet; nicht jede Bausteinvariante in jedem Zustand. Fehler-Ladezustand, weitere Fortschritts- und Dialogvarianten sowie vollständige Gleichzustands-Bildvergleiche sind nicht fotografiert. Kein Bild für eine native Browser-Rückfrage (als confirm beobachtet). Version 197 ist von Peter benannt und der öffentliche Link geladen; numerische Anzeige nicht verfügbar. Dummy ist eine feste 820px-Zeichenfläche, nicht 1280/390-responsive Vorlage. Teil 2 entscheidet die Werte. Keine Vollständigkeit der Laufzeit-Stichproben behauptet.

**Prozessbeleg:** Monitor-Anstoß am 02.12.2026 nicht publizierbar: GitHub Issue #2 verweigert neue Kommentare (HTTP 403: mehr als 2500 Kommentare), auch REST. Keine Live-/Archivvollständigkeit behauptet.
