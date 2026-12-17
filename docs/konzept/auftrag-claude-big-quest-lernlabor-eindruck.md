# Auftrag an claude-big-quest: Lernlabor und Big Quest unabhängig beurteilen

**Auftraggeber:** Peter · **Vorbereitet von:** Atlas/Codex · **Stand:** 15.12.2026

**Auftrag:** `BQ-LL-CLAUDE-EINDRUCK-20261215` · **Ergebnis:** begründeter Eindruck mit konkreten Beispielen und Empfehlungen; keine Umsetzung.

## 1. Zweck und Leitfrage

**Hilft das Lernlabor einem Kind im Alter von ungefähr acht Jahren, Zusammenhänge zu verstehen und sein Denken sichtbar zu machen – und welche seiner Ansätze sind für Big Quest sinnvoll?**

Sieh dir das tatsächlich bedienbare Labor, seine fachlichen Annahmen und den aktuellen BQ-Code an. Gib deinen eigenen Eindruck wieder: Was überzeugt, was verwirrt, was ist didaktisch oder technisch fragwürdig, was fehlt? Eine Bestätigung der bisherigen Empfehlungen ist nicht das Ziel. Widersprich begründet, auch Atlas und diesem Auftrag, wenn eine Annahme nicht trägt.

Peter möchte eine verständliche Einschätzung als Grundlage für die weitere Arbeit. Dieser Auftrag startet keine Implementierung und ersetzt keine Erprobung mit einem Kind.

## 2. Zielsetzung und bisherige Entscheidungen

- Das unabhängige **Lernlabor** erprobt Aufgaben, digitale Bedienungen, Erklärhilfen und analoge Alternativen, bevor etwas in BQ übernommen wird. Der Name bleibt Lernlabor.
- Es soll mehr sichtbar werden als richtig/falsch: etwa Zerlegung, Stellenwertbeziehungen, gewählte Zwischenschritte, passende Textbelege oder kontrollierte Vergleiche. Eine aufwendigere Eingabe ist dafür nicht automatisch besser.
- „Show me how“ wird grundsätzlich gewünscht. Peters Kritik betraf die Verständlichkeit: Eine dichte Zahlen-/Zeichenfolge hilft einem achtjährigen Kind nicht automatisch beim Begreifen. Handlung, Darstellung, kurzer Erklärungssatz und Begründung sollen zusammenpassen.
- Mental Maths ist ein Strategierepertoire, kein Synonym für Geschwindigkeit oder Rechnen ohne Hilfsmittel: beispielsweise Zerlegen, Ergänzen, Ableiten, Umordnen, Ausgleichen und Gegenproben. Entscheidend sind Lernanforderung, Zahlenstruktur und Einsatzbedingung. Eine Familienkennung allein genügt nicht für dieselbe Erklärung aller Aufgaben.
- Digital, wenn es dem Verstehen sinnvoll hilft; andernfalls reales Material, reale Tätigkeit oder Übungsblatt mit begründetem Übergang. Messen, Zeichnen und Versuche werden nicht durch erfundene digitale Ergebnisse ersetzt.
- Bestehende Aufgabensteuerung, Practice of the day, Übungsblätter und schulische Evaluationen sind wichtiger Produktkontext. Benenne nötige Anschlussstellen; erfinde im Rahmen dieses Reviews keine zweite Lernstands- oder Aufgabensteuerung.
- Oxford und Ontario sollen Entwürfe begründen oder infrage stellen. Sie sind weder ein vollständiger Jahreskatalog aller BQ-Fächer noch Wirksamkeitsstudien dieser Oberfläche. Diskussionsideen sind keine automatisch beschlossenen Produktregeln.

## 3. Exakte Vergleichsstände – unbedingt auseinanderhalten

Produkt-Repo: **[pahlborn/bis-school-app_src](https://github.com/pahlborn/bis-school-app_src)**. Keine Code- oder Dokumentkopien in Agentarium oder Archiven.

| Gegenstand | Bei Auftragsvorbereitung überprüfter Stand | Bedeutung |
|---|---|---|
| Aktuelles BQ | `main@7ec01597e6a06b0aa4841ee8b0f19e99d4c1f3ef`, Paketversion **0.166.10-beta** | Maßgeblicher Produktcode für deinen Vergleich. |
| Lernlabor | `mock/lernaufgaben-ui-20261128@e0cbc185ee7d5f81d4d7f955a2f9da57a6432c14`, **V12**, [Draft PR #252](https://github.com/pahlborn/bis-school-app_src/pull/252) | Eigenständige Laborfassung einschließlich Original-PDFs; noch nicht in main. |
| Historischer Bestand im Labor | `b738edb93371f70ea4d9bda86b20c0a4a1b50f48`, **0.152.9-beta** | Eingefrorene Aufgabenbeispiele, keine Kopie des heutigen BQ. |
| Bisherige Standhinweise im Labor | Codeabgleich vom **10.12.2026** gegen `43874bf2ec99beb4a04fd9cdc344bc865ea4c2bb`, **0.165.2-beta** | Datiert; für den heutigen Vergleich erneut am aktuellen main prüfen. |

Prüfe zu Beginn den tatsächlichen main-Stand und nenne ihn im Bericht. Falls main inzwischen weiter ist, vergleiche gegen diesen neueren Stand und erkläre relevante Änderungen. Die aktuelle Produktversion darfst du **nicht aus dem alten Arbeitsbaum des Laborzweigs** ablesen. Halte die beiden Quellstände getrennt, beispielsweise durch getrennte Arbeitskopien oder `git show <ref>:<pfad>`. Die Zeilen unten gelten dem hier festgehaltenen main-Commit.

Das geprüfte Labor-HTML hat **3.743.133 Byte**, SHA256 `c7b5c1331b3b99c91f8a77d47a8155f5385d7934e314f6959babe1faa0bc792e`. Die PDF-Hinterlegung vom 15.12.2026 hat diese Bytes nicht verändert. Starte die lokale HTML-Datei bzw. lade sie mit einem vorhandenen Browserwerkzeug; die GitHub-Quelltextansicht allein ist keine Bedienprüfung. Kein veröffentlichter Webstand oder angemeldetes Kinderkonto ist als Prüfumgebung vorgegeben.

## 4. Unterlagen und Einstieg in den Code

### Labor – diese Unterlagen zuerst

1. [Programmvertrag, Ziele, Empfehlungen und Literatur](https://github.com/pahlborn/bis-school-app_src/blob/e0cbc185ee7d5f81d4d7f955a2f9da57a6432c14/docs/konzept/bedienlabor-digitale-lernaufgaben.md): besonders Abschnitte 1–3, die sieben Demonstratoren, Quellen und offene Integration.
2. [Bedienbares HTML herunterladen](https://raw.githubusercontent.com/pahlborn/bis-school-app_src/e0cbc185ee7d5f81d4d7f955a2f9da57a6432c14/docs/prototypen/lernaufgaben-ui-agnostisch.html).
3. [Prüfbericht mit V12-/V11-Nachweisen und Grenzen](https://github.com/pahlborn/bis-school-app_src/blob/e0cbc185ee7d5f81d4d7f955a2f9da57a6432c14/docs/pruefung/2026-11-28-lernaufgaben-ui-mock.md). Alte Prüfstände sind historisch, keine aktuelle Gesamtfreigabe.
4. [Ontario-/Oxford-Abgleich](https://github.com/pahlborn/bis-school-app_src/blob/e0cbc185ee7d5f81d4d7f955a2f9da57a6432c14/docs/konzept/lernlabor-ontario-oxford-abgleich-2026-12-10.json): Quellenregister, tatsächlicher Lesebereich, 58 Vermerke, genaue Bindungen, Seitenkonventionen und Quellenerratum.
5. [Datierter bisheriger BQ-Codeabgleich](https://github.com/pahlborn/bis-school-app_src/blob/e0cbc185ee7d5f81d4d7f955a2f9da57a6432c14/docs/konzept/lernlabor-umsetzungsstand-2026-12-10.json): Einordnung und konkrete Codebelege, deren heutige Gültigkeit du prüfst.
6. [Alle drei Original-PDFs und Verzeichnis](https://github.com/pahlborn/bis-school-app_src/tree/e0cbc185ee7d5f81d4d7f955a2f9da57a6432c14/docs/quellen/lernlabor). Nimm für deine Befunde gezielt passende Seiten hinzu; eine vollständige Neulektüre aller Buchseiten ist nicht verlangt.

Die [Laborquellen](https://github.com/pahlborn/bis-school-app_src/tree/e0cbc185ee7d5f81d4d7f955a2f9da57a6432c14/docs/prototypen) sind aufgeteilt:

| Pfad unter `docs/prototypen/` | Einstieg |
|---|---|
| `bedienlabor-digital.mjs` | Demos ab Zeile 20, Modelle ab 31, gemeinsame Runtime ab 70, HTML-Einbettung ab 184. |
| `lernlabor-hilfen.mjs` | Aufgabenabhängige Hilfeplanung; `buildHelpPlan` ab 451, Katalog ab 525, Visualisierung ab 541. |
| `lernlabor-fachhilfen.mjs` | Fachbezogene Erklärungen; `buildSubjectHelpPlan` ab 311. |
| `lernlabor-stellenwertmaterial.mjs` | Proportionale Materialien und sichtbarer Tausch, ab Zeile 3. |
| `lernlabor-umsetzungsstand.mjs`, `lernlabor-quellenvermerke.mjs` | Getrennte Umsetzungshinweise und Forschungsbefunde. |
| `bedienlabor-bestand-erzeugen.mjs` | Reproduzierbare Bestandsaufnahme/Einbettung mit festgeschriebener alter Produktquelle. Nicht gegen neuen main neu erzeugen, um die Vergleichsgrundlage zu verändern. |
| `bedienlabor-alternativen.mjs` | Frühere Literaturprofile und Arbeitskarten; Texte sind nicht automatisch zusätzliche bedienbare Funktionen. |

### BQ – tatsächlich aktuellen Code lesen

Ausgangspunkt ist [index.html am geprüften main](https://github.com/pahlborn/bis-school-app_src/blob/7ec01597e6a06b0aa4841ee8b0f19e99d4c1f3ef/index.html), ergänzt durch [src/module](https://github.com/pahlborn/bis-school-app_src/tree/7ec01597e6a06b0aa4841ee8b0f19e99d4c1f3ef/src/module). Lies die benötigten Bereiche statt pauschal nur die ganze große HTML-Datei als Modellpaket zu behandeln:

- Aufgabenbau: `buildNumbers` ab Zeile 1705, `buildWords` ab 1742, `buildGraphs` ab 1803, `buildFractions` ab 2126; zugehörige Generatoren/Banken in `zahlenfragen.mjs`, `rundungsfragen.mjs`, `sprachfragen.mjs`, `textfragen.mjs`, `aufgabenbanken.mjs`, `grundlage.mjs`, `neuland-grundlage.mjs`.
- Vorhandene Hilfen: `guidance` ab 2198, `showHint` ab 3504. Prüfe, was BQ bereits erklärt, bevor du etwas als vollständig neu einordnest.
- Tatsächliche Antwortbedienung: `mc`, `type`, `order` ab Zeile 3164. Ein allgemeiner Antworttyp belegt nicht jede damit gebaute konkrete Laborvariante.
- Reale Aktivitäten: `STUDIOS` ab 2852 und `openStudio` ab 10219. Vorhandene Checklisten, Aufnahme oder Stoppuhr sind von der genauen Laborbedienung zu unterscheiden.
- Übungsblätter: `printSheet` ab 4248, `sheetPdf` ab 4369; Auswahl-/Fokuskontext unter anderem in `src/module/practice-settings.mjs` und den tatsächlichen Aufrufern. Verfolge diese Wege nur so weit, wie eine Empfehlung Anschluss an BQ braucht.

Ergänzender Produktrahmen auf main, in dieser Reihenfolge: `docs/konzept/auftrag-atlas-evaluationen-ziel1.md` (besonders 5–8), `docs/konzept/evaluationen-ziel1-zusammenfassung.md`, `docs/konzept/evaluationen-ziel1-epics.md`, `docs/konzept/evaluationen-uebernahme.md`, `docs/pruefung/2026-11-17-atlas-abgleich-evaluationen.md`. Diese fünf Dateien sind seit dem früheren Abgleich unverändert; der November-Bericht ist **keine heutige Liste offener Arbeiten**. Sie erklären Grenzen und den Evaluationenkontext, nicht einen neuen EV-Umsetzungsauftrag.

## 5. Was vorhanden ist – und was die Zahlen nicht bedeuten

- **Bedienwege · 7:** sieben kuratierte Aufgaben mit A/B, keine sieben neuen Aufgabenfamilien. D1 Stellenwerttausch; D2 Uhrzeiger; D3 Ergebnis/Zahlensprünge; D4 Wortbausteine; D5 Textbelege; D6 Diagrammskalen; D7 qualitativer Versuchsvergleich.
- **BQ-Bestand · 177:** 177 technische Gruppen mit 708 eingefrorenen Beispielen über sieben Fächer. Die damaligen 154 regulären, 21 Vorschau- und zwei Archivgruppen sagen nichts über die aktuelle Freischaltung eines Kinderkontos aus.
- **Werkzeuge · 10:** einzelne Eingabebeispiele wie Auswahl, Zahl, Punktsetzen, Zuordnen, Färben, Balkenbau, freie Skizze, reale Messung und Reihenfolge. Überschneidungen sind beabsichtigt.
- **725 Aufgabenkontexte** besitzen Labor-Hilfen: 7 + 708 + 10. Das ist eine technische Abdeckung des aufgenommenen Bestands, kein Nachweis von Verständlichkeit, Jahresabdeckung oder pädagogischer Wirksamkeit.
- Umsetzung, Quellenstütze und persönliche Bewertung sind getrennt. „A“ bedeutet nicht „so ist BQ heute“; D6A kombiniert Kategorie und Zahlensumme und war beim datierten Abgleich selbst eine Laborvariante. BQ hatte bereits den Namen „Show me how“, Hinweise und Beispiele; die konkrete Labor-Schrittanzeige ist davon zu unterscheiden.
- Oxford/Ontario sind Mathematikquellen. 321 Kontexte sind im bestehenden Register fachlich gestützt, 60 teilweise, 344 außerhalb dieser Quellen eingeordnet. Diese Zahlen sind keine Abnahmen. Andere Fächer brauchen ihre eigenen Quellen; solche stehen in der Programmdokumentation.

## 6. Gewünschte Untersuchung

Formuliere zu Beginn die Zweckfrage in eigenen Worten und beantworte sie nach deiner Untersuchung. Bediene alle sieben A/B-Beispiele und ihre Hilfen. Ergänze eine überschaubare, begründet gewählte Stichprobe aus dem Bestand, darunter unterschiedliche Anforderungen innerhalb einer Familie, sowie Werkzeuge mit einem sinnvollen Papier-/Realweg. Berücksichtige DE/EN und eine schmale Ansicht, soweit mit deinen vorhandenen Werkzeugen möglich. Eine neue vollständige 725-Kontexte-Testsuite ist nicht verlangt.

Beurteile insbesondere:

1. **Verständlichkeit und sichtbares Denken:** Was kann ein Kind selbst tun und erkennen? Welche zusätzliche Information liefert B gegenüber A? Wo erzeugen Texte, Klicks, Symbole oder Bedienaufwand neue Hürden? Sind A und B faire Vergleiche desselben Lernziels?
2. **Erklärhilfen und Mental Maths:** Passen Strategie und Visualisierung zur konkreten Frage, statt nur zum Familientitel? Kann die Hilfe einen verständlichen nächsten Schritt zeigen, ohne sofort die ganze Antwort zu verraten? Wo wäre ein anderer Rechenweg günstiger? Mathematikmethoden nicht auf jedes Fach übertragen.
3. **Fachliche Tragfähigkeit:** Stimmen Darstellung, Einheiten, Schritte und Rückmeldung? Konkrete Proben sind etwa `2H + 3Z + 13E = 243` und Rücktausch, `24 + 18` mit eigenen positiven Sprüngen, gekoppelte Uhrzeiger und unveränderte Diagrammdaten 3/5/2 unter anderer Skala. D3 implementiert positive Sprünge; ein allgemeiner Quellenhinweis beweist noch keine bedienbare Ausgleichsstrategie.
4. **Quellen und analoger Weg:** Stützen die tatsächlich genannten Buch-/Lehrplanseiten die konkrete Empfehlung, oder nur ein allgemeines Prinzip? Wo ist reales Material/Übungsblatt fachlich überzeugender? Oxford: gedruckte Seite + 3 = PDF-Seite. Ontario-Teil-2-Seiten beginnen lokal wieder bei 1. Ein bekanntes fehlerhaftes Ontario-Zahlenbeispiel ist im Register erhalten, nicht als neues Lehrmuster übernehmen.
5. **Vergleich und Anschluss an BQ:** Was gibt es heute schon, was wäre eine kleine Erweiterung, was würde ein neues Antwort-/Hilfsmodell brauchen? Wie gut sind fachliche Logik, Hilfeplan, Darstellung, Antwortprüfung und Zustandsführung getrennt? Welche zwei oder drei nächsten Schritte haben den größten Nutzen und das geringste unnötige Risiko?

Die bekannte Einstiegshöhe sollst du selbst beurteilen: Bei V12 lagen bei 1280×800 die D3-Eingaben unterhalb des ersten Bildschirms. Das alte Kriterium ORIENT-03 wurde deshalb ausdrücklich nicht als bestanden behauptet. Auch die 13 gezeichneten Materialien mit zusätzlichem Mengenhinweis bei starkem Entbündeln sind eine bewusste Darstellungsgrenze, kein vollständiges Auslegen beliebig vieler Teile.

## 7. Erwartete Rückgabe und Grenzen

Liefere einen Bericht im Produkt-Repo unter `docs/pruefung/claude-big-quest-lernlabor-review.md`, in einem reinen Prüfzweig oder im vorhandenen Laborzweig. Nenne den Link in deiner Rückmeldung. **Nur diesen Bericht schreiben; BQ-Code, Labor, Quellen und Tests nicht ändern. Kein Merge, keine Veröffentlichung und kein neuer Infrastruktur-/CI-/Relay-Auftrag.**

Der Bericht soll enthalten:

- Für Peter zuerst höchstens zehn Zeilen Alltagssprache: Gesamteindruck, stärkster Nutzen, größtes Problem, Empfehlung. Beginne mit `erledigt / als Nächstes / brauche von dir`.
- Deine tatsächlich gelesenen Code-/Laborstände, Versionen, untersuchten Beispiele und verwendeten Werkzeuge. Sichtprüfung, Codebefund, bestehender Prüfbericht und didaktische Hypothese ausdrücklich unterscheiden.
- Wenige priorisierte Befunde mit konkretem Beispiel, Beobachtung, Bedeutung für das Kind, Beleg (`Commit/Pfad/Zeile` bzw. `Demo/Variante/Hilfeschritt` und passende PDF-Seite), Empfehlung und verbleibender Unsicherheit. Stärken ebenso nachvollziehbar benennen wie Schwächen.
- Eine knappe Zuordnung „bereits in aktuellem BQ / nur im Labor / Textvorschlag / ungeklärt“ für die von dir tatsächlich untersuchten Ansätze sowie zwei oder drei empfohlene nächste Schritte. Eine Integration ist damit noch nicht freigegeben.

Nutze tatsächliche Git-/Browserwerkzeuge und den vorhandenen Testzugang; installiere oder baue keine Infrastruktur für den Eindruck. Wenn visuelle Bedienung nicht möglich ist, liefere den erlaubten Code-/Quellenbefund und kennzeichne die fehlende Sichtprüfung. Nicht beobachtete Funktionen, Geräte, Tests, Starts anderer Agenten und Kinderverständnis bleiben unbekannt bzw. nicht getestet. Frühere technische PASS-Nachweise sind keine heutige Verbindung oder Lernerfolgsstudie. Keine Zugangsdaten, API-Schlüssel oder personenbezogenen Kinder-/Familieninhalte in Berichte übernehmen.

Bei drei Versuchen am selben Problem, zwei Runden ohne neuen Erkenntnisgewinn oder wachsendem Umfang den betroffenen Weg stoppen und mit gesichertem Zwischenstand eine kleine Alternative nennen. Keine automatische Umsetzung aus einem Befund ableiten. Peter startet diesen Claude-Auftrag selbst; diese Auftragsdatei ist kein Nachweis eines laufenden oder abgeschlossenen Claude-Einsatzes.
