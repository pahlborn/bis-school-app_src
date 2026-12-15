# Lernlabor: Aufgaben, Erklärhilfen und Programmvertrag

Stand: 10.12.2026 · Dokumentrevision V12 · Eigenständiges Lernlabor und Grundlage für spätere Programmdokumentation.

Quellenablage ergänzt am 15.12.2026: Die [drei Original-PDFs](../quellen/lernlabor/README.md) sind jetzt im Produkt-Repo hinterlegt. Fachlicher Stand und datierter Codeabgleich bleiben vom 10.12.2026.

## 1. Status und Geltung

**Ein Lernziel, eine gemeinsame Aufgabe, verschiedene Bedienungen.** Das [Lernlabor](../prototypen/lernaufgaben-ui-agnostisch.html) macht diesen Vergleich auf einer zusammenhängenden Arbeitsfläche möglich. Die Empfehlung gilt jeweils für das gewählte Lernziel. Quellen und technische Einzelheiten stehen hinter aufklappbaren Details.

Dieses Dokument beschreibt die aktuelle Ordnung und ihre fachlichen Regeln. Empfehlungen sind **Entwurfsentscheidungen zur Erprobung**, keine von Peter beschlossene Integration in Big Quest. Die früheren Funktionsprüfungen der V6 sind keine Nutzerabnahme ihrer Übersichtlichkeit; Peters Kritik führte zur vorliegenden Neuordnung.

| Gegenstand | Geltung |
|---|---|
| Sieben Vergleichsbeispiele D1–D7 | Je eine gemeinsame erfundene Aufgabe mit unterschiedlichen Bedienvarianten; keine laufenden Kinderkonten. |
| 177 Bestandsgruppen / 708 Beispiele | Eingefrorener technischer Quellenbestand im selben Auswahlbereich. Er wird nicht als durch sieben Vergleichswerkzeuge abgedeckt ausgegeben. |
| Zehn weitere Bedienbeispiele | Vorhandene eigenständige Beispiele bleiben erreichbar. Ein Wechsel wird ausdrücklich als anderer ausgewählter Inhalt erkennbar. |
| Big-Quest-Quellenstand | Die Beispiele bleiben auf `b738edb93371f70ea4d9bda86b20c0a4a1b50f48` / **0.152.9-beta** eingefroren. Der getrennte Umsetzungsabgleich vom 10.12.2026 prüft Produkt-`main@43874bf2ec99beb4a04fd9cdc344bc865ea4c2bb` / **0.165.2-beta**. Er aktualisiert keine Aufgabenbeispiele und trifft keine Aussage über veröffentlichte oder installierte Fassungen. |
| Arbeitslieferung | [PR #252](https://github.com/pahlborn/bis-school-app_src/pull/252), Zweig `mock/lernaufgaben-ui-20261128`. Exakte geprüfte HTML-Bytes und Laufgrenzen stehen im [Prüfbericht](../pruefung/2026-11-28-lernaufgaben-ui-mock.md). |
| Produktintegration | Offen. Dieses Dokument ändert weder Aufgabensteuerung noch Evaluationen, Fokus, Einstufungen, Belohnungen, Konten oder Speicherung. |

**Verwendung als Programmdokumentation:** Bei einer späteren Integration werden die stabilen IDs, fachlichen Invarianten und Abnahmekriterien übernommen. Geänderte Regeln erhalten eine dokumentierte neue Revision. Die hier ausdrücklich offenen Integrationsentscheidungen dürfen dabei nicht als bereits implementiert gelten.

## 2. So ist das Labor aufgebaut

1. **Links auswählen:** „Bedienwege“, „BQ-Bestand“ oder „Werkzeuge“. Der Auswahlbereich erklärt den gewählten Zweck direkt unter der Auswahl; „Wie hängen die Bereiche zusammen?“ erläutert alle drei. Auf kleinen Bildschirmen ist die Auswahl zuklappbar.
2. **Eine Aufgabe lesen:** Lernziel und gemeinsame Aufgabenwerte stehen über der Bearbeitung. Beim Vergleichen wechseln weder Zahlen noch Ausgangstext unbemerkt.
3. **Bedienungen ausprobieren:** Bei den sieben Vergleichsbeispielen stehen A und B nebeneinander; auf schmalen Bildschirmen untereinander. Beide sind unmittelbar bedienbar, ohne erst eine weitere Seite öffnen zu müssen.
   Direkt bei A und B steht zusätzlich der **Umsetzungsstand**. Ein vorhandenes BQ-Antwortprinzip bedeutet nicht, dass die konkrete Laboraufgabe oder Ansicht so in BQ vorkommt. Bestandsbeispiele und Werkzeuge haben entsprechende eigene Vermerke.
   Direkt bei **jedem** Bedienweg stehen eine eigene Einschätzung und eine eigene Notiz: „Einschätzung zu Bedienweg A/B“ und „Notiz zu Bedienweg A/B“. Eine gemeinsame Bewertung unter beiden Wegen entfällt. Zusätzliche Beobachtungen zum gesamten Vergleich sind ausdrücklich so beschriftet.
4. **Empfehlung verstehen:** Eine kurze Begründung steht direkt beim Aufgabenrahmen. Sie nennt die bevorzugte Variante für dieses Ziel und den sinnvollen Zweck der anderen.
5. **Erklärung öffnen:** „Show me how“ bleibt bei der ausgewählten Aufgabe. Die Hilfe zeigt in selbst gesteuerten Schritten eine Handlung, ihre Darstellung und eine kurze Begründung. Die eigene Antwort wird dadurch nicht ausgefüllt oder bewertet.
6. **Bei Bedarf vertiefen:** Begründung, Quellen und Programmvertrag aufklappen, eine Notiz festhalten oder den Papierauftrag öffnen. Export bleibt eine feste Aktion.

Der Einstieg zeigt **24 + 18**. Links wird das Ergebnis eingegeben; rechts werden eigene positive Sprünge auf einem Zahlenstrahl aufgebaut. Die unterschiedlichen Bedienungen beantworten dieselbe Beispielrechnung. Bei Bestandsbeispielen bleiben die eingefrorene Frage und ihre Antwortart erhalten; die Oberfläche ist keine exakte Kopie des aktuellen BQ. Ein Literaturvorschlag steht ausdrücklich als Vorschlag in den aufklappbaren Details. Die Vergleichswege machen unterschiedliche Leistungsanteile sichtbar: das richtige Ergebnis beziehungsweise zusätzlich die gewählte Zerlegung.

Die frühere doppelte Rechenwegmaske ist kein Vergleich unterschiedlicher Bedienformen und wird dafür nicht weiterverwendet. Die früher getrennten Einstiege für Bedienideen, Bestand, Arbeitskarte und digitale Demo werden durch die gemeinsame Arbeitsfläche ersetzt.

### Die drei Bereiche zählen unterschiedliche Dinge

| Auswahl im Lernlabor | Was ist darin? | Wozu dient es? |
|---|---|---|
| **Bedienwege · 7** | Sieben ausgewählte gemeinsame Aufgaben mit je zwei Bedienvarianten. | Dieselbe Aufgabe etwa durch Ergebniseingabe und durch eigene Zahlenstrahlsprünge bearbeiten; beurteilen, was dabei sichtbar wird. Keine Liste von sieben neuen Familien. |
| **BQ-Bestand · 177** | 708 eingefrorene Beispiele aus 177 technischen Gruppen des BQ-Quellbestands über sieben Fächer. 154 Gruppen regulär eingeordnet, 21 Vorschau, zwei Archiv. | Bestehende Antwortformen und ihre zusätzlichen Erklärhilfen ansehen. Ein Generator oder eine Bankgruppe ist keine eigene Quest und nicht automatisch eine pädagogische Familie; Vorschau/Archiv sind keine Aussage über die Freischaltung im Kinderkonto. |
| **Werkzeuge · 10** | Zehn eigenständige Beispiele für Eingaben und Handlungen, etwa Bildwahl, Punktsetzen und Zeichnen. | Eine Bedienung einzeln ausprobieren. Weder zehn neue BQ-Familien noch ein vollständiger Jahresumfang. |

Die Zahlen **dürfen nicht als „177 vorhanden plus 17 neu“ addiert werden**. Inhalte und Lernhandlungen können sich überschneiden. „Familie“ bleibt ein fachlicher Begriff; im Bestandsauswahlfeld heißt die technische Einheit deshalb ausdrücklich **Aufgabengruppe**.

### Umsetzungsstand: BQ-Code, Laborvariante und Vorschlag

V12 ergänzt den von Peter gewünschten Stand **bei jeder gewählten Aufgabe und bei beiden Vergleichsseiten einzeln**. Die Referenzzeile nennt den geprüften BQ-Code, Version und Datum sowie die ältere Herkunft der Bestandsbeispiele. „Codebelege und Prüfgrenze“ öffnet die genauen Commit-, Datei- und Zeilenbezüge auf derselben Arbeitsfläche. Ein Codeabgleich beweist keine Veröffentlichung oder Verfügbarkeit im Kinderkonto.

| Sichtbarer Vermerk | Bedeutung |
|---|---|
| **Antwortprinzip in BQ vorhanden** | Auswahl, Zahleneingabe oder Reihenfolge ist im geprüften BQ-Aufgabenpfad implementiert. Die konkrete Laboransicht und kuratierte Vergleichsaufgabe sind damit nicht als aktuelle BQ-Kopie bestätigt. |
| **Konkrete Variante nur im Lernlabor** | Diese konkrete Bedienung ist im Labor ausführbar und im geprüften BQ-Aufgaben-/Studiopfad nicht vorhanden. Beispielsweise Materialtausch, gekoppelte Uhrzeiger, eigene Zahlensprünge oder die kombinierte Kategorie-/Summenaufgabe D6A. |
| **Textvorschlag – kein eigener zusätzlicher Bedienweg** | Eine Arbeitskarte oder ein Optimierungstext beschreibt eine Weiterentwicklung. Der Text allein implementiert keine zusätzliche Bedienung. Bereits an anderer Stelle erprobte Grundprinzipien werden dadurch nicht als fehlend erklärt. |

**A ist keine pauschale BQ-Markierung.** Sechs A-Seiten greifen vorhandene Antwortprinzipien auf; D6A kombiniert dagegen Kategorieauswahl und Zahlensumme in einer gemeinsamen Prüfung und ist selbst eine konkrete Laborvariante. Alle sieben B-Seiten sind konkrete Laborentwicklungen. Bei den zehn Werkzeugen verwenden Bild-/Textauswahl, Zahleneingabe und Reihenfolge vorhandene Antwortprinzipien; Punktsetzen, Mehrfachzuordnung, Färben, Balkenbau, freie Zeichenfläche und die genaue Maske zur realen Messung sind Laborbedienungen. Reales Messen und Arbeitschecklisten können in BQ bereits vorkommen, ohne diese Eingabemaske zu besitzen.

Die **708 Bestandsbeispiele** sind historische Aufgaben aus dem ausdrücklich genannten Quellenstand. Ihr Antwortprinzip ist am aktuellen Code geprüft; ihre Formulierung oder Darstellung wird nicht als unverändert aktuell ausgegeben. Eine seitdem geänderte Lernfähigkeiten-Frage erhält einen zusätzlichen historischen Hinweis. „Status im Ausgangsbestand“ mit regulär/Vorschau/Archiv bleibt eine Einordnung des eingefrorenen Inventars.

BQ enthält bereits den Namen **„Show me how“**, Hinweise und Beispiele. Die konkrete familienbezogene Schrittanzeige des Labors mit Vor/Zurück/Wiederholen und eigener Beurteilung ist als Laborentwicklung gekennzeichnet. **Umsetzungsstand, Ontario-/Oxford-Quellenstütze und persönliche Einschätzung sind drei verschiedene Angaben.** Keine davon bedeutet, dass eine Produktintegration oder pädagogische Abnahme erfolgt ist.

### Grade 3, Ontario und Oxford: Was ist abgedeckt?

**Die bestehenden Aufgaben sind gezielt abgeglichen; ein vollständiger Jahreskatalog ist das nicht.** Das bereitgestellte *Oxford Mathematics Primary Years Programme 3* (2019, ISBN 9780190312220) behandelt **Mathematik**. Der ergänzend bereitgestellte Ontario-Auszug enthält den allgemeinen Rahmen, Grade-3-Erwartungen mit Lehrerhilfen und ein Glossar. Diese Quellen bilden keinen Katalog sämtlicher Aufgaben aller Fächer für Grade 3. Das Oxford-Inhaltsverzeichnis (PDF-Seite 4) enthält 32 Themen in zehn Units; ein Buchthema ist weder automatisch eine Quest noch eine einzelne Aufgabenfamilie.

V11 erweitert die frühere Auswahl einzelner Oxford-Stellen um einen gezielten **Ontario-/Oxford-Abgleich der 725 vorhandenen Aufgabenkontexte**. Die tatsächlichen Fragen, Antwortformen und Erkläranforderungen wurden zugeordnet, auch innerhalb gemischter Fragenbanken. Die 58 wiederverwendeten Vermerke und ihre vollständigen Bindungen stehen in [lernlabor-ontario-oxford-abgleich-2026-12-10.json](lernlabor-ontario-oxford-abgleich-2026-12-10.json). Dort dokumentiert `coverage.sourceCoverage` die tatsächlich gelesenen Seiten und offenen Bereiche. Das ist keine neue vollständige Richtigkeitsprüfung aller Antworten und **keine vollständige Abdeckung aller Buchkapitel**.

Ein vollständiger Abgleich aller Buchthemen mit BQ-Familien, konkreten Aufgabenanforderungen, digitalen Werkzeugen und analogen Wegen liegt noch nicht vor. Beispiele für noch nicht vollständig zugeordnete Bereiche sind Geld (S. 56–59), 2D-/3D-Formen (86–93), Winkel (94–97), Symmetrie/Karten (98–109) sowie Zufall (126–133). Diese Einordnung sagt nicht, dass jeder Teilaspekt im BQ-Quellbestand fehlt. Das Vorhandensein eines Zeichenwerkzeugs oder Zahlenstrahls allein beweist keine fachliche Themenabdeckung.

V11 änderte die Stellenwertdarstellung und ergänzte den Quellenvermerk beim jeweils ausgewählten Inhalt. V12 ergänzt den getrennten Umsetzungsstand. Weitere Optimierungstexte bleiben Vorschläge; bereits ausführbare Varianten sind an ihrer eigenen Bedienung erkennbar. Es werden weder neue Buchfamilien noch weitere Aufgaben in Big Quest eingebaut oder ein vollständiger Jahreslehrplan vorweggenommen. Im Lernlabor steht die Quellenabdeckung unter „Grade 3: Was decken Ontario und Oxford ab?“ auf derselben Arbeitsfläche.

## 3. Welche Variante wird empfohlen?

**REC-02 · Empfehlung am Lernziel festmachen.** Für das Verstehen einer Zerlegung empfehlen wir beim Beispiel 24 + 18 die selbst aufgebauten Zahlenstrahlsprünge. Ein kurzer Ergebnischeck bleibt für das Abrufen oder Kontrollieren eines Ergebnisses sinnvoll. Das ist eine begründete Entwurfsentscheidung, kein allgemeiner Vorrang einer aufwendigeren Bedienung.

Die Leitfrage des EEF lautet **„Define a learning need first“** [Q-DIGITAL, gedruckte S. 6]. Die Empfehlung folgt dem konkreten Lernbedarf und den methodischen Quellen. Sie ist kein Studienergebnis über Big Quest.

| Lernziel | Bevorzugte Variante für das Verstehen | Wofür die knappere Variante sinnvoll bleibt | Quellen in Abschnitt 6 |
|---|---|---|---|
| D1 · Stellenwert und Bündelung | Die Tauschhandlung in der H/Z/E-Tafel macht Werterhaltung sichtbar. | Einen dargestellten Zahlenwert nennen oder kontrollieren. | Q-NCETM, Q-MATH, Q-PIECES, Q-PLACE; Q-OXFORD S. 2–5. |
| D2 · Zusammenhang der Uhrzeiger | Gekoppelte Zeiger selbst einstellen und ihre Beziehung beobachten. | Eine passende Uhrdarstellung erkennen. | Q-CLOCK; Q-OXFORD S. 82–85. |
| D3 · Addieren und Zerlegen | Eigene Sprünge ab 24 für den Summanden 18 bauen und beschriften. | Das Ergebnis 42 eingeben und prüfen. | Q-MATH S. 14–15; Q-DIGITAL S. 12/16; Q-OXFORD S. 10–13. |
| D4 · Wortbau und Bedeutung | Bausteine verbinden und Schreib-/Bedeutungsänderung beobachten. | Ein bekanntes Zielwort auswählen. | IES/WWC Recommendation 3/Table 6; EEF Literacy aus V5. |
| D5 · Aussagen mit Text belegen | Die tragenden Textstellen für die vorgegebene Vergleichsaussage markieren. | Eine durch denselben Text gestützte Aussage erkennen. | EEF Literacy Recommendation 3; AASL INQUIRE/CURATE aus V5. |
| D6 · Skalen verstehen | Unveränderte Daten in unterschiedlich skalierten Diagrammen vergleichen. | Werte und Gesamthäufigkeit eines vorgegebenen Datensatzes ablesen. | DfE Statistics aus V5; Q-OXFORD S. 114–117. |
| D7 · Kontrollierten Vergleich planen | Vorhersage, feste Bedingungen und qualitative Modellläufe selbst zusammenführen. | Einen bereits vorliegenden Modellvergleich lesen. | EEF Primary Science, DfE Working scientifically aus V5; Q-INQUIRY. |

Diese Varianten sind **keine automatisch gleichwertigen Kompetenzmessungen**. Reales Messen, Musik und Zusammenarbeit bleiben reale Tätigkeiten. Hilfen können nach Verständnis reduziert werden. Die V6-Empfehlung REC-01, D1 zuerst zu vertiefen, bleibt ein historischer Erprobungsvorschlag; sie erscheint nicht mehr als allgemeine Empfehlung vor jeder anderen Aufgabe.

Die sieben Vergleiche sind kuratierte Eigenbeispiele. Ihre Antwortwerkzeuge ersetzen nicht die 177 technischen Bestandsgruppen. Die zusätzlichen Erklärhilfen werden dagegen für jeden der 725 Aufgabenkontexte erzeugt. Bei einer Bestandsgruppe bleiben deren eingefrorene Frage, Antwortart und damaliger Bestandsstatus maßgeblich. Eine andere Beispielaufgabe darf nicht als bloßer Variantenwechsel untergeschoben werden.

Die Empfehlung je Variante nennt den **beabsichtigten Nutzen**, keine garantierte Wirkung. Die Programmlogik darf aus einer passenden Bedienung keinen Schulstand oder allgemeinen Kompetenznachweis ableiten.

### Quellenvermerk zur ausgewählten Aufgabe

Ein kurzer Bereich **„Ontario & Oxford“** steht beim aktuellen Aufgabenrahmen. Thema und Zusammenfassung bleiben sichtbar. „Einordnung und Fundstellen“ öffnet auf derselben Arbeitsfläche die fachlich gestützten Aspekte, das Optimierungspotenzial, die Grenze sowie Quelle, bereitgestellte Datei, Abschnitt und genaue PDF-Seiten. Gedruckte Seiten werden zusätzlich unterschieden. Der Vermerk ist von der persönlichen Einschätzung für A/B und von „Show me how“ getrennt.

| Einordnung | Bedeutung | Kontexte in V11 |
|---|---|---:|
| Lernprinzip fachlich gestützt | Die gelesenen Stellen stützen das betreffende Prinzip oder die Lernhandlung. | 321 |
| Teilweise fachlich gestützt | Beispielsweise passen Grundprinzipien, während Zahlenraum, konkreter Inhalt oder Beurteilungsform über die Quelle hinausgehen. | 60 |
| Außerhalb dieser Mathematikquellen | Für das fachliche Lernziel wurde in diesen Quellen kein entsprechender Beleg zugeordnet. Das ist keine negative Bewertung des Wegs; bisherige Fachquellen bleiben maßgeblich. | 344 |

Diese Zahlen zählen **Aufgabenkontexte**, keine Familien, Quests oder pädagogischen Abnahmen. Es gibt sieben Vergleichsaufgaben, 708 eingefrorene Bestandsbeispiele und zehn weitere Werkzeuge. Die 58 Vermerke bündeln tatsächlich gemeinsame Lernanforderungen; unterschiedliche Fragen derselben Bank können verschiedene Vermerke erhalten.

Konkrete Ergebnisse: Proportionales Stellenwertmaterial, Zahlenstrahl-/Ganzes-Teile-Modelle, passende Kopfrechenstrategien und der Vergleich gleicher Daten bei anderer Skala sind gestützt. Als sinnvolle Weiterentwicklung werden etwa Vorhersagen vor einer Handlung, eigene Konstruktionen anstelle bloßer Auswahl und reales Messen mit nachfolgender Besprechung genannt. Ein solcher Hinweis ist keine zusätzliche Implementierung für die ausgewählte Bestandsfrage. Einzelne Prinzipien sind bereits in Vergleichswegen oder Werkzeugen erprobbar; deren jeweiliger Umsetzungsstand wird gesondert angezeigt.

Unterschiede werden ausdrücklich benannt: Ontario arbeitet bei den formalen Grade-3-Zahlenerwartungen bis 1000 und rundet auf Zehner/Hunderter. Oxford erweitert andere Zahlenräume und behandelt ausdrücklich Zeitdauern sowie g/kg und mL/L. Daraus entsteht kein pauschales Urteil über unsere Klassenstufenpassung. Sprachdidaktik, Musik und naturwissenschaftliche Ursachen werden nicht durch bloße Ähnlichkeit einer Bedienung von Mathematikquellen bestätigt. Allgemeine Lernprozesse wie Erklären und Reflektieren erhalten allenfalls eine begrenzte Prozessstütze; eine richtige Quizantwort belegt kein tatsächliches Verhalten.

**Beleggrenze:** Lehrplan und Lehrbuch sind keine Vergleichsstudie zur Wirksamkeit dieser Oberfläche. Die Vermerke sind ein nachvollziehbarer Quellenabgleich und eine begründete Einschätzung. Ob ein Kind die konkrete Hilfe versteht, bleibt gemeinsam zu erproben. Ein konkretes Ontario-Quellenerratum ist in `coverage.sourceErrata` erhalten: PDF-Seite 101 in Teil 1 nennt beim Rückwärtszählen für 692 − 687 fälschlich 4 statt 5. Dieses Zahlenbeispiel wird nicht als Lehrmuster übernommen.

### „Show me how“ für alle Aufgaben

Peter beauftragt die Erklärhilfen ausdrücklich für das **Lernlabor**, nicht für die laufende App. Der Name bleibt Lernlabor. Der Umfang umfasst sieben gemeinsame Vergleichsaufgaben, 708 eingefrorene Bestandsvarianten und zehn weitere Bedienbeispiele: **725 Aufgabenkontexte**. Eine gemeinsame Hilfe bei einer A/B-Aufgabe erklärt deren Lerngegenstand; beide Antwortwege bleiben erhalten.

**HYP-01 · Zu prüfende Annahme:** Familienbezogene Erklärmuster können kindgerechte Hilfe erzeugen, wenn die konkrete Lernanforderung und die Zahlen-/Textstruktur berücksichtigt werden. Eine lückenlose technische Zuordnung ist kein Nachweis, dass ein achtjähriges Kind die Erklärung versteht.

| Ebene | Vertrag |
|---|---|
| Familie | Bezeichnet den mathematischen oder fachlichen Lerngegenstand; ein Questtitel allein ist zu grob. |
| Lernanforderung | Unterscheidet etwa Ergebnis bestimmen, fehlenden Teil finden, einen Weg begründen oder einen Fehler prüfen. |
| Einsatzbedingung | Zahlen, Größen, Ausgangstext und nötiges Vorwissen bestimmen die passende Strategie. Subtraktion mit kleinem Abstand kann anders erklärt werden als das Abziehen einer fast runden Zahl. |
| Erklärmuster | Verbindet eine sichtbare Handlung mit einem kurzen Satz und deren Grund. Schritte sind vor/zurück/wiederholbar; eine lange Symbolkette allein genügt nicht. |
| Eigener Schritt | Die Hilfe regt eine überschaubare eigene Handlung an. Sie behauptet aus bloßem Weiterklicken keinen Lernerfolg. |

Ein vorhandenes Literaturprofil liefert nur mögliche Ansätze. Die eigentliche Frage hat Vorrang vor beiläufigen Kontextwörtern: „Was ist ein Rhythmus?“ darf wegen des Wortes „komponiert“ im Vorsatz keine Kompositionsanleitung erhalten. Neue Frageformen und Lernanforderungen brauchen einen geprüften Adapter; eine bekannte Familienkennung allein ist kein pädagogischer Vollständigkeitsnachweis.

Mental Maths liefert für Rechenanteile beispielsweise Zerlegen, Ergänzen, bekannte Aufgaben ableiten, günstiges Umordnen, Ausgleichen und Gegenproben. Passende Zahlengeraden, Stellenwertmaterial oder Gruppenbilder zeigen die Beziehung zwischen Handlung und Rechnung. Schriftliche Notizen und reale Materialien bleiben zulässig. Für Sprache, Wissenschaft, Recherche, Musik und Zusammenarbeit werden fachlich passende Erklärmuster eingesetzt; ihre bloße Aufnahme in das Labor macht sie nicht zu Kopfrechenaufgaben.

**Darstellungsregeln:** Die Aufgabenrichtung bestimmt den Anfang: Ein bereits gegebenes Uhr- oder Bruchbild darf bei einer Lesefrage als Stimulus erscheinen. Bei Bildauswahl oder Aufbau soll die Hilfe zunächst eine passende Teil-/Leerdarstellung zeigen; das vollständige Zielbild folgt auf Anforderung. Anfang und Ziel bleiben verständlich, Zahl/Bild/Text beziehen sich auf dieselbe Handlung, ein Wechsel des Beispiels wird ausdrücklich gekennzeichnet. Reale Messdaten werden nicht erfunden; qualitative Modelle bleiben als solche markiert. Erste Hilfeschritte liefern nicht automatisch die endgültige Antwort. Eine spätere Lösungsdarstellung wird ausdrücklich angefordert und nicht in die Antwort übernommen. Unterschiedliche Rechenwege werden nicht voraussetzungslos gleichzeitig eingeführt.

**Inhaltliche Grenzen:** Ein schöner Zahlenstrahl behebt keine unpassende Strategie. Ein mathematisch zulässiger Weg ist nicht automatisch ein geeigneter Einstieg für jedes Kind. Zeitrechnungen beachten die 60er-Struktur, Bruchvergleiche dasselbe Ganze, Maße ihre Einheiten und Diagramme die Abstände der Skala. Bei fremden Texten darf die Erklärung nur aus dem tatsächlich vorliegenden Text folgern. Die Begründung einer gegebenen Antwort ist von einer automatisch ermittelten Fehlerursache zu unterscheiden.

Bei reinen Wissensfragen wird die Hilfe als **Begriffserklärung** ausgewiesen: Ein Begriff wird über ein passendes Unterscheidungsmerkmal verständlich gemacht und anschließend mit dem vorliegenden Lösungsbeleg verbunden. Es wird kein logisch herleitbarer Rechenweg vorgetäuscht.

Die Erprobung unterscheidet daher: **technisch vollständig zugeordnet**, **fachlich am konkreten Fall geprüft** und **mit einem Kind verständlich genutzt**. Der letzte Nachweis benötigt Peters Rückmeldung; Softwaretests ersetzen ihn nicht.

## 4. Programmvertrag der Demonstratoren

### D1 `place-value` · Stellenwerte

- Beispielziel: 243 in üblicher H/Z/E-Schreibweise. Eine Tauschvorlage enthält `[2,3,13]` in der Reihenfolge H/Z/E.
- Wertfunktion: `100 × H + 10 × Z + E`. Zählwerte sind ganze Zahlen und niemals negativ.
- Bündeln tauscht zehn Einheiten gegen eine der nächsthöheren Stelle; Entbündeln ist die Umkehrung. **Jeder Tausch erhält den Wert.** Hinzufügen/Entfernen ändert ihn entsprechend der Stelle.
- Nicht ausführbare Aktionen dürfen die Zahlen nicht still verändern. Der Wertebereich ist **0–999**; Hinzufügen oberhalb dieser Grenze und ungültige Stellenindizes sind nicht ausführbar.
- **Material statt gleich großer Wertkästchen:** Eine Hunderterfläche besteht aus 10 × 10 Feldern, eine Zehnerstange aus zehn Feldern, ein Einer aus einem Feld. Alle verwenden dieselbe Einheitsgröße; die Mengen sind proportional 100:10:1 dargestellt. Die tatsächliche Ausführung verwendet 80 × 80, 8 × 80 und 8 × 8 Pixel große SVG-Darstellungen. Das ist eine Materialdarstellung, keine maßstäbliche Abbildung eines realen Gegenstands.
- Die Anfangsdarstellung zeigt alle 13 Einer. Übersteigt eine Stelle 13 gezeichnete Materialien, nennt ein ausdrücklicher Hinweis die tatsächlich gezeigte Anzahl, die Gesamtanzahl und die zusätzlich gezählten, nicht gezeichneten Materialien. Die Darstellung darf keine Vollständigkeit der gezeichneten Stücke vortäuschen.
- **Sichtbarer Tausch:** Nach Bündeln oder Entbündeln stehen die tatsächlich getauschten Ausgangs- und Zielmaterialien nebeneinander, mit Vorher-/Nachher-Zerlegung und derselben Gesamtmenge. Beim Entbündeln wird der umgekehrte Tausch gezeigt. Eine kurze Markierung hebt das neue Material hervor. Bei reduzierter Bewegung bleibt dieselbe Information ohne Animation erhalten. Kein verzögerter Eingriff verändert den Modellzustand nachträglich.
- Bei einem Tausch hält `last` Aktion, gültigen Stellenindex, tatsächliche Vorher-/Nachher-Zählwerte und Gesamtwerte fest. Ein Rückweg darf keine fremde oder veraltete Tauschmarkierung auslösen. Ungültige Aktionen erzeugen keinen erfundenen neuen Tausch. Bedienung bleibt über Tastatur und Antippen möglich, ohne Hover oder Ziehpflicht.
- Automatische Rückmeldung für B: Ist 243 in die übliche H/Z/E-Schreibweise mit weniger als zehn Einheiten pro Stelle gebündelt? Sie behauptet weder eine begründete Erklärung noch Beherrschung neuer Zahlen. Eine mögliche Erklärung wird menschlich besprochen.

### D2 `clock` · Uhr

- Beispielziel: 3:35 auf einer **12-Stunden-Uhr**, ohne AM/PM-Bewertung.
- Kanonischer Zustand: ganze Minuten `m` im Intervall 0 bis 719. Schritte werden zyklisch normalisiert.
- Minutenwinkel: `6 × (m mod 60)` Grad; Stundenwinkel: `0,5 × m` Grad. Dadurch wandert der Stundenzeiger auch zwischen vollen Stunden weiter.
- Bei 3:35 entsprechen die Winkel 210° und 107,5° ab zwölf Uhr im Uhrzeigersinn. Das ist ein prüfbarer Fachvertrag, unabhängig vom gewählten SVG-Drehpunkt.
- Digitale Schreibweise ist eine optionale Hilfe. AM/PM, Tagesablauf und eigenständige Zeitspannenberechnung werden durch diese Zielaufgabe nicht geprüft.

### D3 `calculation` · Ergebnis und Zahlenstrahl

- Gemeinsames Beispiel: `24 + 18`. Variante A nimmt das Zahlenergebnis auf; Variante B baut eine eigene Folge von Sprüngen ab 24 auf.
- Jeder neue Schritt ist eine positive ganze Zahl. Die Summe einer Liste darf 18 nicht überschreiten. Ungültige, leere oder zu große Eingaben erzeugen keinen Rechenschritt.
- Sichtbar bleiben der aktuelle Zwischenwert und der noch fehlende Anteil. Schritte lassen sich zurücknehmen.
- A prüft das Ergebnis 42. B verlangt mindestens zwei positive Sprünge mit Summe 18, beispielsweise `[6,12]` oder `[10,8]`, und zeigt dadurch den Endpunkt 42. Ein einziger Sprung um 18 erfüllt diesen Darstellungsauftrag nicht.
- Die Software prüft diese geschlossenen Eigenschaften. Ob ein Weg verständlich oder günstig ist und ob wirklich unterschiedliche Strategien vorliegen, braucht Erklärung.

### D4 `word-builder` · Wortbausteine

- Begrenztes englisches Beispielset: `happy`, `unhappy`, `happiness`, `unhappiness`. Präfix und Suffix werden tatsächlich zu-/abgewählt.
- Vor `-ness` wird `happy` zu `happi-`. Das Zusammenfügen darf keine Schreibweise `happyness` als korrekt ausgeben.
- Beispielziel: Wort und Bedeutung für den Zustand, nicht glücklich zu sein. A erkennt das Zielwort; B baut es auf und ordnet die Bedeutung zu. Nur B verlangt beide Schritte gemeinsam.
- Eine freie neue Wortbildung, Satzqualität oder deutsche Wortbildung ist hier nicht automatisch prüfbar. Das gilt auch bei einem Einstieg aus einer thematisch verwandten Familie.

### D5 `evidence` · Textbelege

- Ein vollständig erfundener kurzer Vergleichstext enthält zwei ausdrücklich angegebene Strecken und weitere Informationen.
- A wählt eine vom Text gestützte Aussage. B bezieht sich ausdrücklich auf die vorgegebene erste Vergleichsaussage; ihre Textbelege werden einzeln ausgewählt und wieder abgewählt. Die Markierungen gehören sichtbar zum Text.
- A prüft nur die definierte Vergleichsaussage, B genau die beiden dafür nötigen Textstellen. Ein zufälliges Markieren aller Sätze ist keine vollständige Lösung.
- Aus dem Vergleich folgt hier **keine Ursache**. Eigene Begründungen können festgehalten werden, erhalten aber keine automatische Qualitätsnote.

### D6 `chart-scale` · Diagrammskala

- Daten: drei Kreise, fünf Dreiecke, zwei Quadrate; Summe 10. Diese Werte ändern sich durch die Skala nicht.
- Jede angebotene Skala ist gleichmäßig, beginnt bei null und reicht mindestens bis zum größten Wert. Beide Vergleichsbilder tragen dieselben Kategorien und Einheiten.
- Ein Balken für Wert `v` hat bei Zeichenhöhe `H` und Achsenmaximum `S` die Höhe `H × v/S`. Absolute Bildhöhe und Datenwert werden nicht verwechselt.
- Zwei verschiedene Skalen werden festgehalten und nebeneinander verglichen. Größte Kategorie und Gesamthäufigkeit bleiben gleich.
- Kein abgeschnittener Nullpunkt und keine nichtlineare Achse werden unbemerkt als neutrale Darstellung eingeführt.

### D7 `fair-test` · Qualitativer Modellvergleich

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
| DIG-06 · Zusammenhang | A und B werden im selben Aufgabenrahmen bearbeitet. Auswahlwechsel und Papier-Rückweg erhalten Antworten und Notizen getrennt je Beispiel/Familie/Variante. Kein Wechsel in eine verdeckt andere Aufgabe. |
| DIG-07 · Speicherung | Nur Arbeitsspeicher dieses Dokuments. Keine automatische Netzwerkanfrage oder dauerhafte Speicherung; ausdrücklicher Download zum Aufbewahren. |
| DIG-08 · Papier | Papierweg erklärt Material, Handlung und Grenze; druckbare Vorlage ohne vorherige Antworten oder Einschätzungen. Bei D7 ein Versuchs-/Modellplan, keine vorgetäuschte Animation oder Messreihe. |
| DIG-09 · Rückmeldung | Leer/noch unvollständig, passende Teilhandlung, überprüfbarer Zielzustand und menschliche Besprechung werden unterschieden. Keine automatische allgemeine Könnensbehauptung. |
| DIG-11 · Erklärhilfe | Jeder der 725 Kontexte besitzt einen fachlich passenden, schrittweise bedienbaren Hilfsweg im selben Arbeitsbereich. Antworten und eigene Bewertungen bleiben davon getrennt. |
| DIG-10 · Begründung | Empfehlung, sinnvoller Anlass, Alternativen und genaue Quellenstelle an der Demo; empirischer Befund und eigener Entwurf getrennt. |

### Zustandsdaten und Export

Die sieben Laufzeit-IDs sind stabil. A und B halten ihren Zustand getrennt: Ergebniseingabe beziehungsweise Stellenzahlen, Uhrminuten und Hilfe, Zahlenstrahlsprünge, Wortbausteine und Bedeutung, Textmarkierungen und Aussage, Skalenvergleiche sowie Modellbedingungen und Läufe. Bei Vergleichsbeispielen gehören eigene Notizen und Einschätzungen zusätzlich zum jeweiligen **Bedienweg**: `wayReviews = {a: {decision, note}, b: {decision, note}}`. Radios haben getrennte Gruppennamen, Notizfelder eindeutige Labels und IDs. Modellreset, Sprach-/Auswahlwechsel und Papier-Rückweg erhalten beide Beurteilungen; ein neues Dokument beginnt leer. Gemeinsame Beobachtungen bleiben getrennt von A/B. Bestandsantworten und Notizen sind zusätzlich nach Familien-ID und Beispielvariante getrennt.

Der lesbare Inspektionszugang `window.BQ_LAB_COMPARISON` dient der Prüfung des Prototyps; er ist **keine beschlossene Produktionsschnittstelle**. Die vorherigen getrennten Oberflächen werden nicht als zusätzliche Navigation beibehalten. Änderungen für die Bedienprüfung erfolgen über sichtbare Eingaben. Die konkrete Form von `getState()` sowie Selektoren und Modellfunktionen steht in der [Runtime-Quelle](../prototypen/bedienlabor-digital.mjs).

Je Kontext wird zusätzlich `help = {open, step, used, review, note}` geführt. Diese Felder gehören nur zur Erprobung der Erklärung. Sprach-, Auswahl- und Papierwechsel erhalten sie. Ein Aufgabenreset erhält persönliche Hilfe-/Alternativnotizen und Einschätzungen. Es gibt keine produktiven Lernstandsereignisse.

Der Quellenabgleich liegt getrennt davon im Schema `lernlabor.quellenabgleich.v1`: Quellenregister, zweisprachige Vermerke und explizite Bindungen für `compare`, jede tatsächliche `stock`-Beispielvariante und `legacy`. Der Erzeuger prüft vollständig passende IDs und Beispielzahlen, Statuswerte, zweisprachige Texte, Quellenkennungen und gültige Seiten. Ein fehlender Beleg wird nicht durch einen erfundenen Standardvermerk ersetzt. Das eigenständige HTML enthält dafür `source-review-data`; `sourceReviewTools` liest und rendert es ohne Netzwerkzugriff. Bei einer erfolglosen Suche erscheint kein alter Vermerk.

Der separate Datensatz `lernlabor.umsetzungsstand.v1` enthält den datierten Codeabgleich, die genauen Quellenbezüge sowie Einordnungen der Vergleichsseiten, Werkzeuge, Hilfe und Textvorschläge. `implementationStatusTools` bindet die 725 Kontexte mit **732 Aufgaben-/Seitenvermerken**; bei Vergleichen sind es jeweils zwei. Der Erzeuger prüft Versionen mit `git show`, gültige Zeilen und konkrete Codeanker an den festgeschriebenen Referenzen. Sechs unveränderte Quellmodule werden zusätzlich vollständig mit dem eingefrorenen Stand verglichen. Kein automatischer Abruf oder stilles Nachziehen von main; eine spätere Aktualisierung braucht einen erneuten datierten Abgleich. `implementation-data` bleibt getrennt von `source-review-data` und persönlichen Zustandsdaten.

Ein Export muss Demo-ID, Beispiel, Empfehlung, Grenzen, Quellen und eigene Einschätzungen sowie verwendete Hilfsstrategie, erreichten Schritt und die persönliche Beurteilung der Erklärung nachvollziehbar enthalten. Bei Vergleichsbeispielen nennt er **A und B mit der jeweiligen Bedienbezeichnung, Einschätzung und Notiz einzeln**; es gibt keine unzugeordnete gemeinsame Bewertung. Gemeinsame Vergleichsnotizen sind als solche gekennzeichnet. Exportierte Nutzereingaben sind keine Literaturbelege und werden nicht ins Repo übernommen. Antworten und Markierungen früherer Bearbeitung dürfen nicht auf dem leeren Übungsblatt erscheinen.

Der TXT-Export ergänzt Umsetzungsstand und Codebelege für die ausgewählten Seiten, die Hilfe und die Textvorschläge sowie den Quellenvermerk ausdrücklich getrennt von persönlichen Bewertungen und Notizen. Auf dem leeren Papierauftrag erscheinen weder diese Vermerke noch frühere persönliche Beurteilungen.

## 6. Quellen, Belege und Grenzen

Quellenprüfung: 30.11.2026. Quellen aus V5 sind zusätzlich mit ihren Laufzeit-IDs in [Quellenregister und Profilzuordnung](../prototypen/bedienlabor-alternativen.mjs) dokumentiert. Fundstellen beziehen sich auf die genannte Ausgabe; Seitenzahlen sind gedruckte Seiten, sofern nicht ausdrücklich als PDF-Seiten bezeichnet.

Die tatsächlich verwendeten [Ontario- und Oxford-Originaldateien mit Downloadlinks](../quellen/lernlabor/README.md) sind seit dem 15.12.2026 im selben Produkt-Repo abgelegt. Ihre Prüfsummen und Seitenzahlen stimmen mit dem bestehenden Quellenregister überein; die Quellen-PDFs und die selbst erstellte Laboroberfläche bleiben getrennte Dateien.

### Bereits verwendete fachliche Grundlagen

| ID / Registerbezug | Quelle und verwendete Stelle | Was sie hier stützt |
|---|---|---|
| Q-NCETM / `ncetm` | [Five Big Ideas](https://www.ncetm.org.uk/teaching-for-mastery/mastery-explained/five-big-ideas-in-teaching-for-mastery/), Representation and Structure, Mathematical Thinking, Variation. | Zweckgebundene Darstellung und das Besprechen mathematischer Beziehungen. |
| Q-MATH / `eefMath` | [EEF, Improving Mathematics KS2/3](https://d2tic4wvo1iusb.cloudfront.net/production/eef-guidance-reports/maths-ks-2-3/EEF-Improving-Mathematics-in-Key-Stages-2-and-3-2022-Update.pdf), 2017 / Layout 2022, S. 10–15, insbesondere S. 14–15 zum Strategie-/Beispielvergleich. | Darstellungen mit Ideen verbinden und Strategien vergleichen; kein Nachweis unserer einzelnen Demo. |
| Q-OXFORD / `oxford2019` / `oxford` | Annie Facchinetti, *Oxford Mathematics Primary Years Programme 3*, Oxford University Press 2019, ISBN 9780190312220. Frühere Basis u. a. gedruckte S. 2–5, 10–13, 82–85, 114–117. V11 ergänzt gezielt weitere Stellen zu den vorhandenen Aufgaben; die tatsächlich gelesenen Seiten stehen im Quellenabgleich unter `coverage.sourceCoverage`. In dieser PDF gilt: gedruckte Seite + 3 = PDF-Seite. | Fachliche Handlungen wie Umbenennen, Strategien verbinden, Uhrdarstellungen und Diagramme vergleichen. Eigene Beispiele statt übernommener Buchaufgaben oder Grafiken. Das Buch ist keine digitale UI-Vorlage und kein Wirksamkeitsversuch. |
| `ontario1` | *The Ontario Curriculum, Grades 1–8: Mathematics*, 2020; bereitgestellter Grade-3-Auszug, Teil 1, 148 PDF-Seiten. Seine Versionshistorie nennt u. a. ergänzte B-Beispiele vom Februar 2024. Quelldatei `Mathematics-Grade3-Teil1-S1-148.pdf`; relevante B1-/B2-Stellen und allgemeine Lernprozesse im Quellenabgleich einzeln nachgewiesen. | Lehrplanerwartungen und Lehrerhilfen; keine Studie zur Wirksamkeit des Lernlabors. Ein einzelnes fehlerhaftes Zahlenbeispiel bleibt als Quellenerratum erhalten und wird nicht übernommen. |
| `ontario2` | Derselbe bereitgestellte Auszug, Teil 2, 143 PDF-Seiten, Datei `Mathematics-Grade3-Teil2-S149-291.pdf`. Enthält u. a. Daten, Maße, Zeit, Fläche und Glossar. Angaben im Vermerk beziehen sich auf die einbasierte Seite in diesem Teil; die ursprüngliche Gesamt-PDF-Seite ist um 148 größer. | Genaue Erwartung und Beispiel werden von bloßer Glossarerklärung unterschieden. Das Glossar enthält Begriffe über Grade 3 hinaus; seine Definition allein begründet keine Klassenstufenerwartung. |

Für Sprache, Textbelege und Untersuchungen gelten die bereits gelesenen IES/WWC-, EEF-Literacy-, AASL-, EEF-Primary-Science- und DfE-Quellen mit den konkreten V5-Fundstellen weiter. Daraus werden keine neuen Bewertungsraster abgeleitet.

### Digitale Funktionen und didaktische Gestaltung

| ID / Registerbezug | Gelesene Quelle / Stelle | Zulässige Verwendung |
|---|---|---|
| Q-DIGITAL / `eefDigital` | [EEF, Using Digital Technology to Improve Learning](https://d2tic4wvo1iusb.cloudfront.net/production/eef-guidance-reports/digital/EEF_Digital_Technology_Guidance_Report.pdf), 2019, S. 6, 12, 16, 20. | Lernbedarf, Modellierung, gezielte Übung und handlungsleitende Rückmeldung. Das kurze Zitat in REC-02 stammt von S. 6. |
| Q-PIECES / `mlcPieces` | [MLC, Number Pieces – How To](https://apps.mathlearningcenter.org/number-pieces/info/info-how-to.html), Toolbar & Annotation Palette, Break Pieces / Join Pieces. | Funktionsbeleg für Zerlegen/Bündeln; keine Wirksamkeitsstudie. Kein Code oder Bildmaterial übernommen. |
| Q-CLOCK / `mlcClock` | [MLC, Math Clock](https://www.mathlearningcenter.org/apps/math-clock), App Features. | Gekoppelte/freie Zeiger, digitale Zeit, Minutenschritte als dokumentierte Werkzeugoptionen. Kein Nachweis, dass unsere Uhr besser lehrt. |
| Q-INQUIRY / `phetInquiry` | [PhET Professional Development Team, Guided Inquiry](https://phet.colorado.edu/files/guides/PhetGuideActivityDoc_v8-final_en.pdf), 20.11.2014, eine Seite, Punkte 1–4 und 7. | Lernziel, Vorwissen, begründetes Erkunden und Vorhersage/Prüfen. Kein Import einer PhET-Simulation und kein physikalischer Nachweis unseres qualitativen Modells. |

### Grundlage der Erklärhilfen

| ID | Gelesene Quelle / Stelle | Verwendung und Grenze |
|---|---|---|
| Q-MENTAL | [DfE/National Strategies, Teaching children to calculate mentally](https://dera.ioe.ac.uk/id/eprint/778/1/735bbb0036bed2dcdb32de11c7435b55.pdf), 2010, gedruckte S. 12–18, Strategieübersicht S. 26, Ausgleichen S. 40–42. | Erklären, Vormachen, Zahlenbeziehungen und kurze Notizen; historischer didaktischer Leitfaden, keine BQ-UI-Studie. |
| Q-MENTAL-Y3 | [NCETM, Securing mental strategies: calculation up to 999](https://www.ncetm.org.uk/classroom-resources/primm-119-securing-mental-strategies-calculation-up-to-999/), Year 3, Teaching points 1–4; gelesen 30.11.2026. | Zerlegen erweitern, äquivalente Rechnungen nutzen, Differenz als Ergänzen verstehen; konkrete Implementierung ist eigener Entwurf. |
| Q-HELP | [IES/WWC, Assisting Students Struggling with Mathematics: Intervention in the Elementary Grades](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/WWC2021006-Math-PG.pdf), März 2021, gedruckte S. 6–7, 14–15, 21–29, 40–50. | Systematische Anleitung, präzise Sprache, passende Darstellungen, Zahlenstrahl und Struktur von Sachaufgaben. Förderunterricht K–6; kein Nachweis unserer digitalen Umsetzung. |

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
| HELP-01 | Alle 725 Kontexte besitzen eine definierte Hilfe; unbekannte Zuordnungen werden nicht durch eine universelle Leerformel verdeckt. |
| HELP-02 | Fälle derselben Familie mit unterschiedlichen Anforderungen nutzen passende Strategien und unveränderte Ausgangswerte. |
| HELP-03 | Schrittwechsel, Zurückgehen, erneutes Öffnen, Sprach-/Auswahl-/Papierwechsel erhalten den passenden Hilfsstand; Antworten und Reviews bleiben unverändert. |
| HELP-04 | Zahl/Bild/Text passen zusammen; Einheiten, Zeitgrenzen, gleiches Ganzes und Textbelege bleiben fachlich gültig. |
| HELP-05 | Der Hilfsweg ist im Einstieg auffindbar, auf kleinen Bildschirmen bedienbar und taucht nicht mit früheren Lösungen auf dem leeren Papier auf. |
| ORIENT-01 | Lernziel, gemeinsame Aufgabe, A, B und Empfehlung sind ohne Unterseitenwechsel erkennbar. Der D3-Einstieg zeigt Ergebnisfeld und tatsächlich veränderbaren Zahlenstrahl, keine zwei gleichen Rechenwegformulare. |
| ORIENT-02 | Bei D3 bleiben 24, 18 und Zielwert 42 in beiden Varianten gleich. Auch die übrigen Vergleichsbeispiele wechseln beim Bedienen nicht unbemerkt ihren Ausgangspunkt. Zusätzliche Leistungsanteile werden erklärt. |
| ORIENT-03 | Default D3: gemeinsame Aufgabe, kurze Empfehlung sowie Kernkontrollen beider Varianten sind bei 1280×800 und 768×1024 sichtbar. Quellen-/Technikdetails sind zunächst zugeklappt. Auf kleinen Bildschirmen bleibt die Auswahl nachvollziehbar erreichbar. |
| ORIENT-04 | Alle 177 Bestandsgruppen/708 Varianten samt Status und die zehn weiteren Bedienbeispiele bleiben über denselben Auswahlbereich erreichbar. Keine Behauptung, die sieben Vergleiche seien Varianten jeder Bestandsfrage. |
| D1-A | Tausch `[2,3,13] → [2,4,3]` und Rücktausch erhalten 243. Entfernen aus leerer Stelle und nicht ausführbares Bündeln verändern nichts; Bereichsgrenzen sind wirksam. |
| D2-A | Ziel 215 Minuten = 3:35; Zeigerwinkel 210°/107,5°. Schritte über 11:59/12:00 und zurück bleiben konsistent. Hilfe und Sprache ändern die Zielzeit nicht. |
| D3-A | A prüft 42. B unterscheidet leer, ungültigen/zu großen Sprung, einen einzigen Sprung und mindestens zwei passende positive Sprünge bis 42. Zurücknehmen und Korrektur sind möglich. |
| D4-A | Alle vier Wortformen einschließlich `happi-` vor `-ness` korrekt; nur Zielwort plus passende Bedeutung erfüllt die geschlossene Aufgabe. |
| D5-A | A unterscheidet leere/falsche/passende Aussagewahl; B unterscheidet leere, zusätzliche unpassende und genau zwei passende Textbelege für die vorgegebene Aussage. Keine Kausalitätsbehauptung. |
| D6-A | Daten 3/5/2 und Summe 10 bleiben bei jeder angebotenen Skala gleich; Nullpunkt und Abstände korrekt; zwei gleiche Aufnahmen erfüllen den Vergleich nicht. |
| D7-A | Lauf ohne Vorhersage erzeugt kein Ergebnis. Oberflächenwechsel verwirft die ungenutzte Vorhersage; zwei unterschiedliche Oberflächen erforderlich. Ergebnisse bleiben als Modellannahmen gekennzeichnet. |
| ALL-A | Alle sieben sind mit Tastatur und Touch bedienbar; neue Texte DE/EN, Sprache und Rückwege erhalten den Stand. Originaldaten bleiben erhalten. |
| ALL-B | Notizen/Entscheidungen getrennt, Export nachvollziehbar, neues Dokument ohne Vorzustand. Leere Papierausgabe enthält keine vorherigen Antworten oder Reviews. |
| ALL-C | Keine automatischen Requests, Konten oder dauerhafte Speicherung. Lokale HTML-Erzeugung reproduzierbar; aktive Wörterliste und begrenzter Dateiumfang geprüft. |
| SRC-A | Jeder der 725 vorhandenen Kontexte hat genau den gebundenen Quellenvermerk für seine Gruppe, ID, Beispielvariante und Sprache. Eine Suche ohne Treffer zeigt keinen alten Vermerk. Fehlende oder ungültige Bindungen scheitern bei der Erzeugung. |
| SRC-B | Quellenprinzip, mögliche Optimierung und Beleggrenze bleiben unterscheidbar. Nichtmathematische Inhalte erhalten keine fachfremde Bestätigung. Exakte bereitgestellte Datei, Abschnitt und PDF-Seiten sind erreichbar, ohne automatische externe Abfrage. |
| SRC-C | Quellenvermerk und eigene A/B-/Hilfsbeurteilungen bleiben getrennt. Export ist eindeutig, Papier enthält keine vorherigen Bewertungen oder Quellenvermerke, die Aufgabenbearbeitung bleibt erhalten. |
| IS-1 | Alle 725 Kontexte / 732 Aufgaben- und Seitenvermerke unterscheiden vorhandenes BQ-Antwortprinzip und konkrete Laborvariante wahrheitsgemäß. A ist kein Synonym für BQ; D6A bleibt Laborvariante. Die genaue Show-me-how-Schrittanzeige wird vom bestehenden BQ-Hilfsangebot unterschieden. |
| IS-2 | Geprüfter Code, Version und Datum sowie eingefrorener Bestand sind sichtbar. Codeanker stimmen an den festgeschriebenen Referenzen. Veröffentlichung, installierte Fassung und Kontoverfügbarkeit werden daraus nicht abgeleitet. |
| IS-3 | Textvorschlag, tatsächlich ausführbare Bedienung, Quellenstütze und persönliche Bewertung bleiben getrennt. Die vier alten JSON-Blöcke bleiben roh bytegleich zur V11. |
| IS-4 | Vermerke passen nach Sprach-, Auswahl-, Varianten-, Filter-/Such-, Hilfe- und Papierwechsel. Kein alter Kontext bei leerer Trefferliste; Zustand erhalten, Export getrennt, Papier leer, auf schmalen Ansichten kein horizontaler Überlauf. |
| IS-5 | Gezielte Gegenkontrollen erkennen falsche Versions-/Codebelege oder eine falsche Einordnung von D6A. Ergebnis und Grenzen sind an exakte Artefakte gebunden. |

Tatsächliche Ergebnisse, genaue Prüfrevisionen und verbleibende Grenzen stehen im [fortgeschriebenen Prüfbericht](../pruefung/2026-11-28-lernaufgaben-ui-mock.md). Eine beschriebene Anforderung ist erst mit einem dort genannten Nachweis geprüft. Browserprüfung ersetzt weder echten iPad-/Safari-Test noch Screenreader-Abnahme oder Lernwirksamkeitsstudie.

V12 prüft gezielt IS-1 bis IS-5 und die betroffenen Rückwege. Die ältere Vorgabe ORIENT-03 ist beim Einstieg bei 1280×800 derzeit nicht vollständig erfüllt: Die Eingabekontrollen brauchen Scrollen. Dieser Befund steht im Prüfbericht offen; eine bestandene Statuskennzeichnung ist keine pauschale Abnahme der gesamten Matrix.

## 8. Implementierungsorte und spätere Integration

| Datei | Verantwortung |
|---|---|
| [Dieses Dokument](bedienlabor-digitale-lernaufgaben.md) | Fachlicher Vertrag, Empfehlung, Quelleninterpretation, Status und Abnahmekriterien. |
| [bedienlabor-digital.mjs](../prototypen/bedienlabor-digital.mjs) | Erhaltene Antwortmodelle und gemeinsame Oberfläche, Hilfsbedienung/-zustand, Notizen, Export und Papierweg. |
| [lernlabor-stellenwertmaterial.mjs](../prototypen/lernlabor-stellenwertmaterial.mjs) | Proportionale Mengenformen und sichtbarer Vorher-/Nachher-Tausch im bestehenden Stellenwertmodell. |
| [lernlabor-quellenvermerke.mjs](../prototypen/lernlabor-quellenvermerke.mjs) | Reine Validierung, Auswahl, Darstellung und Export des tatsächlich gelieferten Quellenabgleichs; keine erfundenen Standardvermerke. |
| [lernlabor-umsetzungsstand.mjs](../prototypen/lernlabor-umsetzungsstand.mjs) | Getrennte Auswahl, Darstellung und Export des datierten Umsetzungsstands sowie Prüfung der festgeschriebenen Versions- und Codebelege bei der Erzeugung. |
| [lernlabor-umsetzungsstand-2026-12-10.json](lernlabor-umsetzungsstand-2026-12-10.json) | Kanonischer datierter Abgleich mit aktuellem BQ-Code und historischem Bestand; Einordnung je Vergleichsseite/Werkzeug sowie Hilfe und Textvorschlag. |
| [lernlabor-ontario-oxford-abgleich-2026-12-10.json](lernlabor-ontario-oxford-abgleich-2026-12-10.json) | Kanonisches Quellenregister mit 58 eigenen zweisprachigen Vermerken, 725 expliziten Bindungen, geprüftem Lesebereich und Quellenerratum. Keine Buchkopie oder Runtime. |
| [lernlabor-hilfen.mjs](../prototypen/lernlabor-hilfen.mjs) | Parameterisierte Lernanforderungen/Erklärpläne, mathematische Modelle und der Renderer ihrer sichtbaren Schritte; vollständiger Hilfskatalog. |
| [lernlabor-fachhilfen.mjs](../prototypen/lernlabor-fachhilfen.mjs) | Fachbezogene Sprach-, Sach-, Recherche-, Musik- und Handlungshilfen; Begriffserklärungen und Schutz vor bekannten Fehlern alter Quellbegründungen. |
| [bedienlabor-alternativen.mjs](../prototypen/bedienlabor-alternativen.mjs) | V5-Quellen-/Profilinventar und Zuordnungen zum vorhandenen Bestand. |
| [bedienlabor-bestand-erzeugen.mjs](../prototypen/bedienlabor-bestand-erzeugen.mjs) | Quellenprüfung, separate Erfassung der tatsächlichen Argumente bekannter Abbildungshelfer und reproduzierbare Einbettung in das Einzel-HTML. Diese Zusatzmetadaten ändern die eingefrorenen Fragen nicht. |
| [lernaufgaben-ui-agnostisch.html](../prototypen/lernaufgaben-ui-agnostisch.html) | Auslieferbares, autarkes Artefakt; eingefrorene Daten plus eigene Bedienung. |
| [Prüfbericht](../pruefung/2026-11-28-lernaufgaben-ui-mock.md) | Tatsächlich ausgeführte Prüfungen und Grenzen, getrennt je Revision. |

Vor einer späteren BQ-Integration sind getrennt zu entscheiden und umzusetzen:

1. Welche konkrete Aufgabenfamilie und welches Lernziel eine digitale Variante erhält. REC-02 empfiehlt die Auswahl am jeweiligen Lernziel; eine Entscheidung über den Produktumfang ist damit nicht getroffen.
2. Produktionsschema für Aufgaben, Antworten und Teilschritte sowie die Einbindung in die vorhandene Darbietung. Der Prototyp legt dafür keine neuen BQ-Ereignisse fest.
3. Welche geschlossene Antwort als einzelner Nachweis gelten darf und welche Erklärung/Handlung menschliche Rückmeldung braucht. Bestehende Evaluationslogik bleibt führend.
4. Umgang mit Hilfen, Übungsblättern und Rückmeldungen innerhalb der bereits vorhandenen Steuerung; keine unbemerkte zweite Lernstandsberechnung.
5. Produktionsprüfungen, reale Geräteabnahme und gegebenenfalls unterstützte Eingabehilfen. Die lokale Modellprüfung genügt dafür allein nicht.

## 9. Fortschreibung

| Revision | Anlass und Entscheidung |
|---|---|
| V4 · 29.11.2026 | Bestandsinventar und bedienbare repräsentative Aufgaben ergänzt. |
| V5 · 29.11.2026 | Quellenbegründete Arbeitskarten; digitale Gegenentwürfe überwiegend noch nicht bedienbar. |
| V6 · 30.11.2026 | Sieben zusätzliche digitale Beispiele und erste Programmdokumentation. Technische Funktionen geprüft; Peter kritisierte die unübersichtlichen Einstiege und den fehlenden klaren Vergleich. Keine Nutzerabnahme daraus ableiten. |
| V7 · 30.11.2026 | Eine gemeinsame Arbeitsfläche, echte nebeneinander bedienbare Varianten derselben Aufgabe, Empfehlung pro Lernziel und eine Auswahl für alle Inhalte. Dieses Dokument wird entsprechend neu geordnet; **REC-02 bleibt eine Empfehlung, keine Produktentscheidung.** |
| **V8 · 30.11.2026** | Peters Auftrag: Name Lernlabor beibehalten und alle Aufgaben mit „Show me how“ ausstatten; generische Erklärmuster mit fallbezogener Strategie und Visualisierung erproben. Keine Änderung an Big Quest, keine vorweggenommene Nutzerabnahme. |
| V9/V10 · 30.11.2026 | Auswahlzwecke und Grade-3-Grenze erläutert; Einschätzung und Notiz jeweils A oder B zugeordnet. |
| V11 · 10.12.2026 | Proportionales Stellenwertmaterial mit sichtbarem Tausch sowie konkrete Ontario-/Oxford-Vermerke für den vorhandenen Laborbestand. |
| **V12 · 10.12.2026** | Peters Auftrag: Umsetzungsstand direkt je Aufgabe und Variante. Aktuellen BQ-Code, eingefrorene Beispiele, konkrete Laborbedienung und Textvorschlag unterscheiden; keine Produktintegration. |

Bei Änderungen werden betroffenes Lernziel, Programmvertrag, Quelleninterpretation und Prüfnachweise gemeinsam nachgeführt. Neue Diskussionsideen bleiben Vorschläge, bis eine Entscheidung ausdrücklich dokumentiert ist.
