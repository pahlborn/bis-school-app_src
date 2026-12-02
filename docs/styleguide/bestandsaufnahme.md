# Styleguide und Gestaltung · Teil 1: Bestandsaufnahme

**Arbeitsstand A–C, nicht zur Abnahme.** Ausgangspunkt: main `01a998e1fc20453988b8a53641826ac83f0a27e5` (0.162.1-beta, PR #349), 02.12.2026. Auftrag: [Bestandsaufnahme](../konzept/auftrag-atlas-styleguide-bestandsaufnahme.md), [Fahrplan Paket S](../konzept/fahrplan.md), [Textleitlinie](../konzept/textleitlinie.md). Soll: Klickdummy „Elternbereich Entwurf“, Version 197, Seiten 1–15; Link von Peter: https://claude.ai/artifact/Hn51CGQa2eSZNuXjHGaGh5#page-dcb81aee8d83 (erneuter Aufruf am 02.12. erfolgreich: 15 nummerierte Artboards plus zusätzliche Handbuch-Bildfolge; Version 197 laut Peter, Nummer nicht in öffentlicher Ansicht angezeigt; sichtbarer Frame-Beleg: manifest.fb10e046a8974414.json). Bildvergleich Atlas 1 noch nicht auf Ausgangscommit vorhanden.

**Methode:** statische Sichtung, keine Entscheidungen. Der separate [CSS-Fundstellenindex](css-fundstellen.md) führt die Werte nach Bereich, Deklarationszahl, Selektor, Zeile und Variablenbezug auf; gemeinsame Werte gelten für beide Bereiche, sofern nicht überschrieben. Die Anzahl bezeichnet CSS-Deklarationen, nicht gerenderte Instanzen. Ein erster isolierter Browserdurchlauf mit Testkind lieferte Ausschnitte; DOM-Anzahlen und nicht fotografierte Laufzeitzustände sind noch offen. Erste Soll-Werte stammen aus tatsächlich geladenen Artboards; Abweichungen sind beschreibend, Vorschlag bleibt getrennt.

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

**Fächer-/Weltfarben:** die 19 --w-* Tokens stehen in L45–48 (hell), L57–59 und L68–70 (dunkel). Der Fundstellenindex nennt alle Einzelwerte und Deklarationszahlen. Ob eine Weltfarbe einer bestimmten Fächerfarbe entspricht, wird anhand der tatsächlich gerenderten Kacheln geprüft, nicht aus dem Namen abgeleitet.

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
| Knopf | .btn L90–96: 52px Mindesthöhe, 16px Radius, 2px Rahmen; primary Weltfarbe, ghost transparent, small 44px/12px; active Verschiebung 3px, disabled Opazität .5; Fokus global. .pnav .btn.primary L183 eigene Akzentfarbe; .pquest-link L19 unterstrichen, hover Weltfarbe; .info-btn L179 44px; .iconbtn L335 rund. Gefahrrolle noch funktional zu prüfen. | S. 4 „Evaluation übernehmen“: Nunito 16px/800, blau #3B5BDB, weiß, 10px Radius, 8px 14px, ohne Rahmen/Schatten; S. 1 Hilfe/Abmelden weiß, 1px Rand, 10px, 16px/700; S. 2 Freigeben 30px hoch, Rückgängig 26px; S. 7 Löschen; S. 3 Rückfrage. | App .btn ist Fredoka mit Mindesthöhe 52px, 2px Rahmen und Schatten; Dummy-Hauptaktion ist Nunito ohne Schatten. | — |
| Schalter | .psw L229–240: 46×26px Spur, 20px Knauf; aria-pressed=true grün, Knauf links 23px statt 3px. Teilzustand im nativen Bulk-Häkchen JS L5075; gesonderte PSW-Teilvariante nicht belegt. Fokus global, disabled offen. | S. 4 ein #3B5BDB, aus #C9D5E8, teils #9DB0EE; Gruppen 38×22px Radius 11px, Quest 32×18px Radius 9px. S. 6 Extras 38×22px. | App .psw 46×26px und grünes Ein; gemischter Zustand in Checkbox statt gezeichneter Spur. | — |
| Häkchen | .focus-choice L578–579 (22×22px input innerhalb 44px Zeile); native Checkbox in Aufgabensteuerung, JS L5073–5075 inkl. indeterminate; deaktiviert/fokussiert im Browser noch prüfen. | S. 5 Filter „Nur mit C oder RS“ native Checkbox; S. 10 Freigabeumfang mit Häkchen. | Beide haben native Checkboxen; genaue Geometrie des Filters noch offen. | — |
| Segmentauswahl | .plang L181–182: Rahmen 2px, Radius 999px; Knöpfe min-height 40px, min-width 44px; .on Akzent + Weiß, aria-pressed via L7936. | S. 4 Automatisch/Manuell: 32px hoch, 7px 14px, 13px, ausgewählt 800/weiß/blau, nicht ausgewählt 700/dunkel/weiß; S. 1 Sprachflaggen getrennte 10px-Knöpfe. | App .plang zusammenhängende 999px-Hülle, im Dummy separate Flaggenknöpfe. | — |
| Eingabefeld | .field input/select L107–108 (14px/2px Rahmen), .pseval-document L361 (10px, 8px Padding), .psfilters select L376 (40px); Passwortsymbol .pw-toggle L111–114 (44×44px, pressed und Fokus). | S. 1 Kindwahl 14px/700, Radius 10px, 1px Rand, 6px 10px; S. 5 Fachfilter 14px/400, 8px Radius, 1px Rand, 5px 8px. | App .phdr-kidsel 16px/700, 12px/2px, .psfilters 10px/2px. | — |
| Schild | .pst L200–201 Statusfarben, .ptag L218–220, .ptag.focus L20 und .focus L327; Emoji 🌱 🍃 🍎 🆕 🎯 anhand realer Ansicht zuzuordnen. | S. 2 🌱 wächst #EEF7EF/#2E6B3A, 🆕 #EEF0FF/#3B3FA8, 🎯 #F3F6FC/#33415C, 999px/13px/800, 4px 10px. 🍎 Extending seit Datum sichtbar; 🍃 noch nicht gemessen. | App Status-Pills .pst nutzen andere Farbpaare und 700 statt 800; semantisch gleiche Zustände separat abgleichen. | — |
| Karte/Kachel | .pcard L204, .psubject L188, .pquest L20 und L212 (spätere Grundregel überschreibt identische Eigenschaften), .ptopic L33. Zustände nicht pauschal interaktiv. | S. 1 Abschnitt weiß/1px #D5DFEE, Radius 16px, Padding 20px, ohne Schatten; S. 2 Artikel 18px, 18px 20px, dezenter Schatten; S. 13 blaue Kachel Radius 18px. | App .pcard 2px Rahmen und 12px 14px Padding; Questkarte 16px statt 18px. | — |
| Kopfzeile Eltern | .phdr L268–282 sticky, Zeilen und Kindwahl; .pbrand L34. | S. 1 Kindwahl [Name], zwei Flaggen, Hilfe, Evaluations & Aufgabensteuerung, Einstellungen, Abmelden. | App-Ausschnitt enthält zusätzlich eigenständige Big-Quest-Markenebene und Elternnamen. | — |
| Kopfzeile Kind | .topbar L334–337, .me/.profile-btn L127–130, chipstat L302. | S. 12,13,15 enthalten Titel/My badges, Practice your skills, Maths; keine komplette Startkopfzeile im beobachteten Ausschnitt. | Nicht direkt vergleichbar. | — |
| Navigation | .pnav L180, .ptopic L33, .phdr-act L275 und L562; native Links und Buttons; Fokus global. | S. 2–6 Zurücklink weiß, Rand #C9D5E8 1px, Radius 10px, Nunito 16px/700, 8px 12px. | App nutzt mehrere Navigationsmuster; genaue Zurücklink-Stichprobe fehlt. | — |
| Hinweisleiste/Meldung | .phow L184, .parent-preview-note L21, .kmeld/.kmeld-warn L312; parentLoadingHelpHTML L6343 (BQ-3001), .pissue L21. | S. 1 Schulmeldung + Sicherungstipp; S. 2 Bestätigung mit Rückgängig; S. 3 Meldungen und Lösungen; S. 11 Sicherungserfolg und Fehler. | App und Dummy führen mehrere Hinweise; genaue Farbzuordnung noch offen. | — |
| Rückfrage/Dialog | native Dialoge und .profile-dlg L170; konkrete Dialogvarianten einschließlich Gefahr/Abbruch und Zustandsbilder offen. | S. 3 Weiter/Abbrechen, S. 9 Zurückziehen/Abbrechen, S. 14 Manuell wählen/Abbrechen. | Laufzeitbilder der App-Rückfragen fehlen noch. | — |
| Aufklapper | summary L24–31 global 44px Mindesthöhe; Marker › rotiert bei details[open]/aria-expanded=true, Fokus sichtbar. .psheet L258–263, .phelpq L235–238, .phelp-section L33, .pbasis L21. | S. 2 Details 14px/800, oberer Rand 1px, 10px oben; S. 3 FAQ 16px/800, 12px 0; S. 5 Details auf #F7F9FD, Radius 12px. | App hat global 44px Mindesthöhe; Dummy nutzt unterschiedliche Aufklappflächen. | — |
| Listenzeile mit Schalter | .pv-row L227 mit .psw L229; in Aufgabensteuerung native Checkbox-Zeilen, L562,5073–5075. | S. 4 Fach/Gruppe/Quest mit ein/teils/aus und Pfeil; S. 6 Extras. | App nutzt im Quellstand für Aufgabensteuerung native Häkchen; Dummy zeigt Schalter. | — |
| Fortschritt | .pgapbar L225 (120×10px), .paccuracy L21 (30px Container/9px Balken), .pjourney-mini L20, .gjstations L616–628. | S. 2 Lernweg Evaluation–Übt–M erreichen–Gehalten und C 50%/M 80% Balken; S. 12 Abzeichenfortschritt. | Gleiche fachliche Funktion sichtbar, exakte Maße/Farben noch offen. | — |
| Leerer Zustand | Laufzeitsichtung für fehlende Daten und keine Auswahl ausstehend; nicht aus nicht belegter Klasse ableiten. | S. 14 „Noch keine Evaluation übernommen“, S. 2 „Noch keine Aufgaben in dieser Quest“. | Direkte Ist-Stichprobe noch offen. | — |
| Warteseite | parentLoadingHTML L6339, Start L6325–6337, Fehlerhilfe L6343; Normal-, Lade- und Fehleransicht noch nicht fotografiert. | Zusätzliche unnummerierte Handbuch-Bildfolge Schritte 7–8: Lernstand laden / Almost ready. Keine nummerierte Soll-Seite 1–15 für diesen Baustein festgestellt. | Direkte Ist-Stichprobe noch offen. | — |

Nur Kinderbereich (vorläufige Liste): .world, .today, .subject, .opt, .ord, .chk, .timer, .twister, .progress, .tree-sign, .badge-chip, Advent-Tür, Aufgabenfeedback.

### B · Erste Bildbelege

Isolierter lokaler Testserver mit künstlichem Testkind und Testeltern, keine Verbindung zum produktiven Speicher; Chromium, Viewport 1280×900 bzw. 390×900, JPEG-Qualität 75. Die Ausschnitte zeigen ausgewählte vorhandene Elemente (nicht Soll). Zwei Durchläufe ohne beobachtete JavaScript-Seitenfehler. Vor Veröffentlichung OCR auf Namen/Codes geprüft: nur die synthetischen Platzhalter testkind/testeltern sind sichtbar. Keine Evaluationstexte.

| Ausschnitt | 1280 px | 390 px |
|---|---|---|
| Kopfzeile und Navigation Eltern | [Bild](bilder/eltern-kopf-1280.jpg) | [Bild](bilder/eltern-kopf-390.jpg) |
| Fächerübersicht Eltern | [Bild](bilder/eltern-faecher-1280.jpg) | [Bild](bilder/eltern-faecher-390.jpg) |
| Questkarte geschlossen | [Bild](bilder/eltern-questkarte-1280.jpg) | [Bild](bilder/eltern-questkarte-390.jpg) |
| Aufklapper geschlossen | [Bild](bilder/eltern-aufklapper-1280.jpg) | [Bild](bilder/eltern-aufklapper-390.jpg) |
| Fächerkacheln Kind | [Bild](bilder/kind-faecher-1280.jpg) | [Bild](bilder/kind-faecher-390.jpg) |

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

## D–F · Noch nicht bearbeitet

D: App ↔ Klickdummy-S. 1–15 mit Bildpaaren und elf Befunden von Atlas 1. Die Vorlage ist inzwischen lesbar; die elf Befunde waren bei der erneuten Prüfung von main am 02.12. weiterhin nicht verfügbar. E: Kontrast, Tippflächen und kleinste Schrift messen. F: Technik und getrennte Skizze. Zusammenfassung der zehn größten **Soll-Abweichungen** erst nach Vorlagenprüfung.

**Paralleländerungen:** Paket 3 Schritt 3 verändert laut Auftrag ⚙️, Familie, Profil und Schule, Freigabe, Sicherung und „Quests freigeben“. Diese Erhebung ist ausdrücklich der eingefrorene Stand vor diesen Änderungen.

**Prozessbeleg:** Monitor-Anstoß am 02.12.2026 nicht publizierbar: GitHub Issue #2 verweigert neue Kommentare (HTTP 403: mehr als 2500 Kommentare), auch REST. Keine Live-/Archivvollständigkeit behauptet.
