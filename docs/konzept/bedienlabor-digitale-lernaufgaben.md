# Digitale Lernaufgaben: Empfehlung, Bedienung und Programmvertrag

Stand: 30.11.2026 · Dokumentrevision V6 · Auftrag: eigenständiges Bedienlabor erweitern und als spätere Programmdokumentation vorbereiten.

## 1. Status und Geltung

Dieses Dokument beschreibt die sieben digitalen Demonstratoren im [Bedienlabor](../prototypen/lernaufgaben-ui-agnostisch.html). Es verbindet Lernziel, Empfehlung, Quellen, Bedienverhalten und prüfbare Regeln. Die Empfehlungen sind **Entwurfsentscheidungen zur Erprobung**, keine von Peter beschlossene Integration in Big Quest.

| Gegenstand | Geltung |
|---|---|
| Sieben digitale Beispiele D1–D7 | Eigenständiger Offline-Prototyp mit erfundenen Aufgaben; keine laufenden Kinderkonten. |
| 177 Bestandsgruppen / 708 Beispiele | Quelleninventar aus V4; kein neuer pädagogischer Familienkatalog. Die ursprünglichen zehn Bedienideen und V5-Arbeitskarten bleiben erhalten. |
| Big-Quest-Produktstand | Gegen `main@b2918285f3c9b0c98671997573c1247534014e20` geprüft. Die relevanten Produktdateien sind gegenüber dem Inventurstand `b738edb93371f70ea4d9bda86b20c0a4a1b50f48` unverändert. |
| Arbeitslieferung | [PR #252](https://github.com/pahlborn/bis-school-app_src/pull/252), Zweig `mock/lernaufgaben-ui-20261128`. Exakte geprüfte HTML-Bytes und Laufgrenzen stehen im [Prüfbericht](../pruefung/2026-11-28-lernaufgaben-ui-mock.md). |
| Produktintegration | Offen. Dieses Dokument ändert weder Aufgabensteuerung noch Evaluationen, Fokus, Einstufungen, Belohnungen, Konten oder Speicherung. |

**Verwendung als Programmdokumentation:** Bei einer späteren Integration werden die stabilen IDs, fachlichen Invarianten und Abnahmekriterien übernommen. Geänderte Regeln erhalten eine dokumentierte neue Revision. Die hier ausdrücklich offenen Integrationsentscheidungen dürfen dabei nicht als bereits implementiert gelten.

## 2. Empfehlung

### REC-01 · D1 als erstes vertieft erproben

**Empfohlen wird die geführte Stellenwerttafel mit sichtbarer Zahl und echtem Bündeln/Entbündeln.** Ausgangspunkt ist beispielsweise `2 Hunderter + 3 Zehner + 13 Einer = 243`. Ein Tausch von zehn Einern ergibt `2 Hunderter + 4 Zehner + 3 Einer = 243`. Die Darstellung verändert sich, der Wert bleibt erhalten.

Warum diese Variante:

1. Sie macht eine mathematische Beziehung unmittelbar beobachtbar. Ein zusätzlicher Antwortknopf würde das nicht leisten.
2. Handlung, Darstellung und Zahl stehen nebeneinander. Das entspricht den methodischen Hinweisen zu Darstellungen und deren symbolischem Bezug [Q-NCETM, Q-MATH, Q-PLACE].
3. Der digitale Nutzen ist konkret: Tauschen ist rückgängig zu machen, der Wert wird zuverlässig neu berechnet, und unzulässige Tauschaktionen verändern nichts.
4. Ein passendes Erklärmodell ist bereits als Werkzeugfunktion dokumentiert: Number Pieces bietet Zerlegen und Zusammenfügen [Q-PIECES]. Das belegt die Funktion, nicht einen Lernerfolg unseres Entwurfs.
5. Der begrenzte Zahlenvertrag ist gut prüfbar. Die eigene Erklärung bleibt zusätzlich nötig, wenn Verständnis beurteilt werden soll.

Die zentrale Leitfrage stammt aus dem EEF-Leitfaden: **„Define a learning need first“** [Q-DIGITAL, gedruckte S. 6]. Unsere Empfehlung folgt daraus und aus dem konkreten Stellenwertziel; sie ist kein Studienergebnis über Big Quest.

### Vergleich der Varianten für dieses Lernziel

| Variante | Hilfreich für | Grenze / Empfehlung |
|---|---|---|
| Vorhandene Auswahl oder Zahleneingabe | Kurzen Abruf und Prüfung eines konkreten Ergebnisses. | Beibehalten, wenn genau dies geübt werden soll. |
| **Geführte digitale Tafel D1** | Bündelung, Entbündelung und Werterhaltung sichtbar verbinden. | **Bevorzugte Variante zur weiteren Erprobung dieses Verständnisses.** Keine Klickpflicht bei jeder späteren Aufgabe. |
| Offene digitale Werkzeugfläche | Eigene Darstellungen und ausführlichere Erkundung. | Mehr Freiheit, aber auch mehr Bedienaufwand. Keine offene Fläche nur um ihrer selbst willen bauen. |
| Reales Material / Papier | Gegenstände tatsächlich gruppieren, selbst zeichnen und erklären. | Gleichwertiger verfügbarer Lernweg im Entwurf; Werkzeughandhabung wird durch Bildschirmklicks nicht geprüft. |

**Kein allgemeiner Sieger für alle Fächer:** Uhrzeiger, Wortbausteine oder Textbelege brauchen andere Handlungen. Reales Messen, Musik und Zusammenarbeit bleiben reale Tätigkeiten. Bereits sichere Fakten dürfen weiterhin kurz abgerufen werden. Hilfen können nach Verständnis reduziert werden; eine Darstellung soll nicht dauerhaft unnötige Arbeit erzeugen.

## 3. Sieben digitale Varianten und ihre Empfehlung

Jeder Demonstrator ist ein **eigenes Beispiel**. Ein Einstieg aus einer Bestandsfamilie überträgt nicht automatisch deren Frage, Antwort oder Bewertung in das neue Werkzeug. Die globale Auswahl macht alle sieben Beispiele erreichbar; Profilverknüpfungen werden nur bei fachlicher Passung angeboten.

| ID / Laufzeit-ID | Lernziel und bevorzugte digitale Variante | Andere sinnvolle Variante / Grenze | Quellenbezug |
|---|---|---|---|
| D1 `place-value` | Geführte H/Z/E-Tafel: Stücke ergänzen, entfernen, bündeln, entbündeln; Wert gleichzeitig zeigen. | Papierkarten oder reales Material. Ein richtig dargestellter Wert beweist noch keinen erklärten Übertrag. | Q-NCETM, Q-MATH, Q-PIECES, Q-PLACE, Q-OXFORD S. 2–5. |
| D2 `clock` | **Gekoppelte Zeiger** mit Minuten-/Stundenschritten; digitale Zeit als zuschaltbare Hilfe. | Frei bewegliche Zeiger eignen sich für die Untersuchung unpassender Zeigerlagen, nicht als Standard dieser Zielaufgabe. Echte Uhr/Papier ergänzen Werkzeughandhabung. | Q-CLOCK, Q-OXFORD S. 82–85; DfE Measurement aus V5. |
| D3 `calculation` | Zwei eigene Additionswege mit positiven Zwischenschritten aufbauen und nebeneinander vergleichen. | Zahlenstrahl oder Papierweg. Zwei unterschiedliche Schrittfolgen sind nicht automatisch zwei grundsätzlich andere Strategien. | Q-MATH S. 14–15, Q-DIGITAL S. 12/16, Q-OXFORD S. 10–13. |
| D4 `word-builder` | Englische Bausteine verbinden und Bedeutung sowie Schreibänderung gemeinsam sehen. | Wortkarten und eigene Sätze. Ein kleines bekanntes Wortset ist keine allgemeine Sprachprüfung. | IES/WWC Recommendation 3/Table 6 und EEF Literacy aus V5. |
| D5 `evidence` | Vorgegebene Textstellen direkt markieren und einer Aussage zuordnen. | Unterstreichen auf Papier, danach eine eigene Begründung. Textbeleg und Ursache sind zu unterscheiden. | EEF Literacy Recommendation 3, AASL INQUIRE/CURATE aus V5. |
| D6 `chart-scale` | Dieselben Daten in zwei gültigen, gleichmäßigen Skalen vergleichen. Daten und Nullpunkt bleiben erhalten. | Eigene Diagramme auf Papier. Kein neuer freier Diagrammeditor und keine Beurteilung freier Skalenauswahl. | DfE Statistics aus V5; Q-OXFORD S. 114–117. |
| D7 `fair-test` | Vorhersage, eine veränderbare Größe und zwei qualitative Modellläufe gegenüberstellen. | Reales begleitetes Experiment für tatsächliche Beobachtungen. Das digitale Modell stellt weder Messwerte noch Streuung echter Wiederholmessungen bereit. | EEF Primary Science und DfE Working scientifically aus V5; Q-INQUIRY. |

Die Empfehlung je Variante nennt den **beabsichtigten Nutzen**, keine garantierte Wirkung. Die Programmlogik darf aus einer passenden Bedienung keinen Schulstand oder allgemeinen Kompetenznachweis ableiten.

## 4. Programmvertrag der Demonstratoren

### D1 · Stellenwerte

- Beispielziel: 243. Eine Tauschvorlage enthält `[2,3,13]` in der Reihenfolge H/Z/E.
- Wertfunktion: `100 × H + 10 × Z + E`. Zählwerte sind ganze Zahlen und niemals negativ.
- Bündeln tauscht zehn Einheiten gegen eine der nächsthöheren Stelle; Entbündeln ist die Umkehrung. **Jeder Tausch erhält den Wert.** Hinzufügen/Entfernen ändert ihn entsprechend der Stelle.
- Nicht ausführbare Aktionen dürfen die Zahlen nicht still verändern. Der Wertebereich ist **0–999**; Hinzufügen oberhalb dieser Grenze ist nicht ausführbar. Jede Stelle zeigt höchstens 30 einzelne Bausteine und danach die zusätzliche Anzahl. Die beschrifteten Symbole behaupten keine maßstäblichen Materialgrößen.
- Automatische Rückmeldung: Stimmt der dargestellte Wert mit 243 überein? Sie behauptet weder eine begründete Erklärung noch Beherrschung neuer Zahlen. Eine mögliche Erklärung wird menschlich besprochen.

### D2 · Uhr

- Beispielziel: 3:35 auf einer **12-Stunden-Uhr**, ohne AM/PM-Bewertung.
- Kanonischer Zustand: ganze Minuten `m` im Intervall 0 bis 719. Schritte werden zyklisch normalisiert.
- Minutenwinkel: `6 × (m mod 60)` Grad; Stundenwinkel: `0,5 × m` Grad. Dadurch wandert der Stundenzeiger auch zwischen vollen Stunden weiter.
- Bei 3:35 entsprechen die Winkel 210° und 107,5° ab zwölf Uhr im Uhrzeigersinn. Das ist ein prüfbarer Fachvertrag, unabhängig vom gewählten SVG-Drehpunkt.
- Digitale Schreibweise ist eine optionale Hilfe. AM/PM, Tagesablauf und eigenständige Zeitspannenberechnung werden durch diese Zielaufgabe nicht geprüft.

### D3 · Rechenwege

- Beispiel: `24 + 18`. Zwei unabhängige Schrittlisten beginnen bei 24.
- Jeder neue Schritt ist eine positive ganze Zahl. Die Summe einer Liste darf 18 nicht überschreiten. Ungültige, leere oder zu große Eingaben erzeugen keinen Rechenschritt.
- Sichtbar bleiben der aktuelle Zwischenwert und der noch fehlende Anteil. Schritte lassen sich zurücknehmen.
- Zwei vollständige unterschiedliche Schrittfolgen, etwa `[6,12]` und `[10,8]`, enden bei 42. Identische Folgen erfüllen die Vergleichsaufgabe nicht.
- Die Software prüft diese geschlossenen Eigenschaften. Ob ein Weg verständlich oder günstig ist und ob wirklich unterschiedliche Strategien vorliegen, braucht Erklärung.

### D4 · Wortbausteine

- Begrenztes englisches Beispielset: `happy`, `unhappy`, `happiness`, `unhappiness`. Präfix und Suffix werden tatsächlich zu-/abgewählt.
- Vor `-ness` wird `happy` zu `happi-`. Das Zusammenfügen darf keine Schreibweise `happyness` als korrekt ausgeben.
- Beispielziel: Wort und Bedeutung für den Zustand, nicht glücklich zu sein. Wortauswahl und Bedeutungszuordnung gehören gemeinsam zur geschlossenen Prüfung.
- Eine freie neue Wortbildung, Satzqualität oder deutsche Wortbildung ist hier nicht automatisch prüfbar. Das gilt auch bei einem Einstieg aus einer thematisch verwandten Familie.

### D5 · Textbelege

- Ein vollständig erfundener kurzer Vergleichstext enthält zwei ausdrücklich angegebene Strecken und weitere Informationen.
- Eine Aussage wird gewählt; Sätze werden einzeln ausgewählt und wieder abgewählt. Die Markierungen gehören sichtbar zum Text.
- Geprüft werden nur die definierte Vergleichsaussage und genau die beiden dafür nötigen Textstellen. Ein zufälliges Markieren aller Sätze ist keine vollständige Lösung.
- Aus dem Vergleich folgt hier **keine Ursache**. Eigene Begründungen können festgehalten werden, erhalten aber keine automatische Qualitätsnote.

### D6 · Diagrammskala

- Daten: drei Kreise, fünf Dreiecke, zwei Quadrate; Summe 10. Diese Werte ändern sich durch die Skala nicht.
- Jede angebotene Skala ist gleichmäßig, beginnt bei null und reicht mindestens bis zum größten Wert. Beide Vergleichsbilder tragen dieselben Kategorien und Einheiten.
- Ein Balken für Wert `v` hat bei Zeichenhöhe `H` und Achsenmaximum `S` die Höhe `H × v/S`. Absolute Bildhöhe und Datenwert werden nicht verwechselt.
- Zwei verschiedene Skalen werden festgehalten und nebeneinander verglichen. Größte Kategorie und Gesamthäufigkeit bleiben gleich.
- Kein abgeschnittener Nullpunkt und keine nichtlineare Achse werden unbemerkt als neutrale Darstellung eingeführt.

### D7 · Qualitativer Modellvergleich

- **Eigenes synthetisches Modell, keine gemessenen Daten, keine physikalische Simulation mit SI-Einheiten.** Feste Bedingungen: derselbe dargestellte Wagen und derselbe dargestellte Start.
- Veränderbar ist nur die Oberfläche. Modellannahme: glatt ergibt „weit“, rau ergibt „kurz“. Die grafische Endposition stellt nur diese qualitative Regel dar.
- Vor jedem Modelllauf ist eine Vorhersage nötig. Ein Oberflächenwechsel verwirft eine noch nicht verwendete Vorhersage.
- Zwei Läufe mit unterschiedlichen Oberflächen können verglichen werden. Zwei Läufe derselben Oberfläche erfüllen den Vergleichsauftrag nicht.
- Eine vom Modell abweichende Vorhersage wird nicht nachträglich als unzulässige Hypothese behandelt. Sie ist Anlass zum Vergleich und Besprechen.
- Die Rückmeldung bestätigt die Durchführung des Modellvergleichs, **nicht** die Wahrheit einer allgemeinen Naturregel. Ein realer Versuch kann andere Ergebnisse liefern; reale Messunsicherheit und Wiederholungsstreuung sind nicht modelliert.

## 5. Gemeinsame Bedien- und Zustandsregeln

| Regel | Erwartetes Verhalten |
|---|---|
| DIG-01 · Eigenständigkeit | Kein Import der BQ-Laufzeit in den Browser; keine Konten, produktiven Ereignisse oder Schulbewertungen. |
| DIG-02 · Ausgangspunkt | Neues Beispiel und zugehöriges Lernziel ausdrücklich sichtbar. Bestehende Frage und digitale Demonstration nicht als identische Aufgabe ausgeben. |
| DIG-03 · Korrigierbarkeit | Auswahlen, Schritte und Eingaben sind korrigierbar. Neu beginnen setzt Modell und Rückmeldung zurück; eigene Erklärung, Notiz und Einschätzung bleiben erhalten. Rückgängig betrifft Modellhandlungen, nicht die persönliche Einschätzung. |
| DIG-04 · Sprache | DE/EN für neue Bedienung und Aufgaben. Sprachwechsel erhält Bearbeitung und Einschätzung. Englische Wortbausteine bleiben als englischer Lerngegenstand erkennbar. |
| DIG-05 · Eingabe | Touch und Tastatur, kein Drag- oder Hover-Zwang. Sichtbare Fokusführung, beschriftete Regler/Knöpfe, ausreichend große Ziele. |
| DIG-06 · Rückwege | Original → digitale Demo → Papier/anderes Beispiel → zurück erhält Originalantworten und Reviews. Ein neuer Demozustand überschreibt keinen V5-Variantenreview. |
| DIG-07 · Speicherung | Nur Arbeitsspeicher dieses Dokuments. Keine automatische Netzwerkanfrage oder dauerhafte Speicherung; ausdrücklicher Download zum Aufbewahren. |
| DIG-08 · Papier | Papierweg erklärt Material, Handlung und Grenze; druckbare Vorlage ohne vorherige Antworten oder Einschätzungen. Bei D7 ein Versuchs-/Modellplan, keine vorgetäuschte Animation oder Messreihe. |
| DIG-09 · Rückmeldung | Leer/noch unvollständig, passende Teilhandlung, überprüfbarer Zielzustand und menschliche Besprechung werden unterschieden. Keine automatische allgemeine Könnensbehauptung. |
| DIG-10 · Begründung | Empfehlung, sinnvoller Anlass, Alternativen und genaue Quellenstelle an der Demo; empirischer Befund und eigener Entwurf getrennt. |

### Zustandsdaten und Export

Die sieben Laufzeit-IDs sind stabil. Jeder Demonstrator hält seinen Bearbeitungszustand unabhängig: Stellenzahlen; Uhrminuten und Hilfe; zwei Rechenpfade; Wortbausteine und Bedeutung; Textmarkierungen und Aussage; Skalenvergleiche und Antworten; Modellbedingungen, Vorhersage und Läufe. Einschätzung und eigene Notiz werden zusätzlich dem jeweiligen Demonstrator zugeordnet.

Der lesbare Inspektionszugang `window.BQ_LAB_DIGITAL` dient der Prüfung des Prototyps; er ist **keine beschlossene Produktionsschnittstelle**. Daten/Status können dort gelesen werden. Änderungen für die Bedienprüfung erfolgen über die sichtbaren Eingaben. Die konkrete Form von `getState()` sowie Selektoren und Modellfunktionen steht in der [Runtime-Quelle](../prototypen/bedienlabor-digital.mjs).

Ein Export muss Demo-ID, Beispiel, Empfehlung, Grenzen, Quellen und eigene Einschätzungen nachvollziehbar enthalten. Exportierte Nutzereingaben sind keine Literaturbelege und werden nicht ins Repo übernommen. Antworten und Markierungen früherer Bearbeitung dürfen nicht auf dem leeren Übungsblatt erscheinen.

## 6. Quellen, Belege und Grenzen

Quellenprüfung: 30.11.2026. Quellen aus V5 sind zusätzlich mit ihren Laufzeit-IDs in [Quellenregister und Profilzuordnung](../prototypen/bedienlabor-alternativen.mjs) dokumentiert. Fundstellen beziehen sich auf die genannte Ausgabe; Seitenzahlen sind gedruckte Seiten, sofern nicht ausdrücklich als PDF-Seiten bezeichnet.

### Bereits verwendete fachliche Grundlagen

| ID / Registerbezug | Quelle und verwendete Stelle | Was sie hier stützt |
|---|---|---|
| Q-NCETM / `ncetm` | [Five Big Ideas](https://www.ncetm.org.uk/teaching-for-mastery/mastery-explained/five-big-ideas-in-teaching-for-mastery/), Representation and Structure, Mathematical Thinking, Variation. | Zweckgebundene Darstellung und das Besprechen mathematischer Beziehungen. |
| Q-MATH / `eefMath` | [EEF, Improving Mathematics KS2/3](https://d2tic4wvo1iusb.cloudfront.net/production/eef-guidance-reports/maths-ks-2-3/EEF-Improving-Mathematics-in-Key-Stages-2-and-3-2022-Update.pdf), 2017 / Layout 2022, S. 10–15, insbesondere S. 14–15 zum Strategie-/Beispielvergleich. | Darstellungen mit Ideen verbinden und Strategien vergleichen; kein Nachweis unserer einzelnen Demo. |
| Q-OXFORD / `oxford2019` | Annie Facchinetti, *Oxford Mathematics Primary Years Programme 3*, Oxford University Press 2019, ISBN 9780190312220. Bereitgestelltes Buch gezielt nachgelesen: S. 2–5 Stellenwert, 10–13 mentale Addition, 82–85 Zeit, 114–117 Diagramme. In der bereitgestellten PDF entsprechen diese Abschnitte den PDF-Seiten 5–8, 13–16, 85–88 und 117–120. | Fachliche Handlungen wie Umbenennen, Strategien verbinden, Uhrdarstellungen und Diagramme vergleichen. Eigene Beispiele statt übernommener Buchaufgaben oder Grafiken. Das Buch ist keine digitale UI-Vorlage und kein Wirksamkeitsversuch. |

Für Sprache, Textbelege und Untersuchungen gelten die bereits gelesenen IES/WWC-, EEF-Literacy-, AASL-, EEF-Primary-Science- und DfE-Quellen mit den konkreten V5-Fundstellen weiter. Daraus werden keine neuen Bewertungsraster abgeleitet.

### Digitale Funktionen und didaktische Gestaltung

| ID / Registerbezug | Gelesene Quelle / Stelle | Zulässige Verwendung |
|---|---|---|
| Q-DIGITAL / `eefDigital` | [EEF, Using Digital Technology to Improve Learning](https://d2tic4wvo1iusb.cloudfront.net/production/eef-guidance-reports/digital/EEF_Digital_Technology_Guidance_Report.pdf), 2019, S. 6, 12, 16, 20. | Lernbedarf, Modellierung, gezielte Übung und handlungsleitende Rückmeldung. Das kurze Zitat in REC-01 stammt von S. 6. |
| Q-PIECES / `mlcPieces` | [MLC, Number Pieces – How To](https://apps.mathlearningcenter.org/number-pieces/info/info-how-to.html), Toolbar & Annotation Palette, Break Pieces / Join Pieces. | Funktionsbeleg für Zerlegen/Bündeln; keine Wirksamkeitsstudie. Kein Code oder Bildmaterial übernommen. |
| Q-CLOCK / `mlcClock` | [MLC, Math Clock](https://www.mathlearningcenter.org/apps/math-clock), App Features. | Gekoppelte/freie Zeiger, digitale Zeit, Minutenschritte als dokumentierte Werkzeugoptionen. Kein Nachweis, dass unsere Uhr besser lehrt. |
| Q-INQUIRY / `phetInquiry` | [PhET Professional Development Team, Guided Inquiry](https://phet.colorado.edu/files/guides/PhetGuideActivityDoc_v8-final_en.pdf), 20.11.2014, eine Seite, Punkte 1–4 und 7. | Lernziel, Vorwissen, begründetes Erkunden und Vorhersage/Prüfen. Kein Import einer PhET-Simulation und kein physikalischer Nachweis unseres qualitativen Modells. |

### Tatsächlich gelesene Studien

| ID / Registerbezug | Studie und Setting | Befund und Übertragungsgrenze |
|---|---|---|
| Q-VIRTUAL / `virtualStudy2013` | Moyer-Packenham et al. (2013), [A Study Comparing Virtual Manipulatives with Other Instructional Treatments in Third- and Fourth-Grade Classrooms](https://www.bu.edu/journalofeducation/files/2013/11/BUJOE.193.2.Moyer-Packenhametal.pdf), *Journal of Education* 193(2), 25–40. Methoden S. 28, Ergebnisse S. 31–33, Diskussion S. 35–37. N=350, 17 Klassen, innerhalb der Klassen zufällige Zuordnung; Bruchunterricht. | Kein signifikanter Gesamtunterschied zwischen virtuellen Werkzeugen und Texten plus physischem Material. Das beweist keine statistische Gleichwertigkeit. Gestaltung, Darstellungsnutzung und Aufgabentyp bleiben relevant. Kein Test unseres Stellenwertwerkzeugs. |
| Q-PLACE / `placeStudy2017` | Osana, Adrien & Duponsel (2017), [Effects of Instructional Guidance and Sequencing of Manipulatives and Written Symbols on Second Graders’ Numeration Knowledge](https://www.mdpi.com/2227-7102/7/2/52), *Education Sciences* 7(2), 52, DOI 10.3390/educsci7020052, §§2–4. N=87, Klasse 2 in Kanada; sechs randomisierte Bedingungen. | Unterricht mit **physischen** Zehnerblöcken und Symbolen; Bündelverständnis verbesserte sich, Stellenwertbefunde waren bedingungsabhängig. Bloßer Darstellungswechsel genügte nicht. Die Studie begründet die Aufmerksamkeit für Erklärung und symbolischen Bezug; sie belegt keinen Digitalvorteil. |
| Q-BLENDED / `mixedStudy2024` | Siller & Ahmad (2024), [The Effect of Concrete and Virtual Manipulative Blended Instruction on Mathematical Achievement for Elementary School Students](https://link.springer.com/article/10.1007/s42330-024-00336-y), *Canadian Journal of Science, Mathematics and Technology Education* 24, 229–266, DOI 10.1007/s42330-024-00336-y. Methods/Results/Limitations. N=87, Klasse 5 in Pakistan, zwölf Wochen. | Positiver Mathematiktest-Befund für kombinierten realen/virtuellen Unterricht gegenüber herkömmlichem Unterricht. Quasi-experimentell, eine Schule, unterschiedliche Lehrkräfte; der Digitalanteil wird nicht isoliert. Kein kausaler Nachweis für Big Quest. |

**Folgerung:** Sinnvolle digitale Varianten lassen sich begründen. Eine pauschale digitale Überlegenheit, ein Lernerfolgsversprechen oder eine Gleichwertigkeit aller Antwortformen folgt aus diesen Quellen nicht. Nicht zugängliche Volltexte und bloße Suchtreffer werden nicht als gelesene Hauptbelege geführt.

## 7. Abnahmematrix

| ID | Prüfkriterium |
|---|---|
| D1-A | Tausch `[2,3,13] → [2,4,3]` und Rücktausch erhalten 243. Entfernen aus leerer Stelle und nicht ausführbares Bündeln verändern nichts; Bereichsgrenzen sind wirksam. |
| D2-A | Ziel 215 Minuten = 3:35; Zeigerwinkel 210°/107,5°. Schritte über 11:59/12:00 und zurück bleiben konsistent. Hilfe und Sprache ändern die Zielzeit nicht. |
| D3-A | Leer, ungültige Eingabe, zu großer Schritt, identische Wege und zwei verschiedene vollständige Wege werden unterschieden; Zurücknehmen ist möglich. |
| D4-A | Alle vier Wortformen einschließlich `happi-` vor `-ness` korrekt; nur Zielwort plus passende Bedeutung erfüllt die geschlossene Aufgabe. |
| D5-A | Leere Auswahl, zusätzliche unpassende Markierungen, falsche Aussage und passende Aussage mit genau zwei Textbelegen unterscheiden sich. Keine Kausalitätsbehauptung. |
| D6-A | Daten 3/5/2 und Summe 10 bleiben bei jeder angebotenen Skala gleich; Nullpunkt und Abstände korrekt; zwei gleiche Aufnahmen erfüllen den Vergleich nicht. |
| D7-A | Lauf ohne Vorhersage erzeugt kein Ergebnis. Oberflächenwechsel verwirft die ungenutzte Vorhersage; zwei unterschiedliche Oberflächen erforderlich. Ergebnisse bleiben als Modellannahmen gekennzeichnet. |
| ALL-A | Alle sieben sind mit Tastatur und Touch bedienbar; neue Texte DE/EN, Sprache und Rückwege erhalten den Stand. Originaldaten bleiben erhalten. |
| ALL-B | Notizen/Entscheidungen getrennt, Export nachvollziehbar, neues Dokument ohne Vorzustand. Leere Papierausgabe enthält keine vorherigen Antworten oder Reviews. |
| ALL-C | Keine automatischen Requests, Konten oder dauerhafte Speicherung. Lokale HTML-Erzeugung reproduzierbar; aktive Wörterliste und begrenzter Dateiumfang geprüft. |

Tatsächliche Ergebnisse, genaue Prüfrevisionen und verbleibende Grenzen stehen im [fortgeschriebenen Prüfbericht](../pruefung/2026-11-28-lernaufgaben-ui-mock.md). Eine beschriebene Anforderung ist erst mit einem dort genannten Nachweis geprüft. Browserprüfung ersetzt weder echten iPad-/Safari-Test noch Screenreader-Abnahme oder Lernwirksamkeitsstudie.

## 8. Implementierungsorte und spätere Integration

| Datei | Verantwortung |
|---|---|
| [Dieses Dokument](bedienlabor-digitale-lernaufgaben.md) | Fachlicher Vertrag, Empfehlung, Quelleninterpretation, Status und Abnahmekriterien. |
| [bedienlabor-digital.mjs](../prototypen/bedienlabor-digital.mjs) | Wartbare Demo-Daten, geschlossene Modelle und eigenständige Oberfläche. |
| [bedienlabor-alternativen.mjs](../prototypen/bedienlabor-alternativen.mjs) | V5-Quellen-/Profilinventar und Zuordnungen zum vorhandenen Bestand. |
| [bedienlabor-bestand-erzeugen.mjs](../prototypen/bedienlabor-bestand-erzeugen.mjs) | Quellenprüfung und reproduzierbare Einbettung in das Einzel-HTML. |
| [lernaufgaben-ui-agnostisch.html](../prototypen/lernaufgaben-ui-agnostisch.html) | Auslieferbares, autarkes Artefakt; eingefrorene Daten plus eigene Bedienung. |
| [Prüfbericht](../pruefung/2026-11-28-lernaufgaben-ui-mock.md) | Tatsächlich ausgeführte Prüfungen und Grenzen, getrennt je Revision. |

Vor einer späteren BQ-Integration sind getrennt zu entscheiden und umzusetzen:

1. Welche konkrete Aufgabenfamilie und welches Lernziel die erste digitale Variante erhält; REC-01 empfiehlt hierfür zunächst D1 zur weiteren Erprobung.
2. Produktionsschema für Aufgaben, Antworten und Teilschritte sowie die Einbindung in die vorhandene Darbietung. Der Prototyp legt dafür keine neuen BQ-Ereignisse fest.
3. Welche geschlossene Antwort als einzelner Nachweis gelten darf und welche Erklärung/Handlung menschliche Rückmeldung braucht. Bestehende Evaluationslogik bleibt führend.
4. Umgang mit Hilfen, Übungsblättern und Rückmeldungen innerhalb der bereits vorhandenen Steuerung; keine unbemerkte zweite Lernstandsberechnung.
5. Produktionsprüfungen, reale Geräteabnahme und gegebenenfalls unterstützte Eingabehilfen. Die lokale Modellprüfung genügt dafür allein nicht.

## 9. Fortschreibung

| Revision | Anlass und Entscheidung |
|---|---|
| V4 · 29.11.2026 | Bestandsinventar und bedienbare repräsentative Aufgaben ergänzt. |
| V5 · 29.11.2026 | Quellenbegründete Arbeitskarten; digitale Gegenentwürfe überwiegend noch nicht bedienbar. |
| **V6 · 30.11.2026** | Auftrag für sieben zusätzliche digitale Beispiele, begründete Empfehlung und dieses wiederverwendbare Dokument. **REC-01 ist eine Empfehlung, keine Produktentscheidung.** |

Bei Änderungen werden betroffenes Lernziel, Programmvertrag, Quelleninterpretation und Prüfnachweise gemeinsam nachgeführt. Neue Diskussionsideen bleiben Vorschläge, bis eine Entscheidung ausdrücklich dokumentiert ist.
