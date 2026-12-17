# Auftrag an den externen Claude-Agenten: Lernlabor 2 unabhängig analysieren

**Auftraggeber:** Peter · **Vorbereitet von:** Atlas/Codex · **Datum:** 17.12.2026 · **Revision:** V1

**Kennung:** BQ-LL2-CLAUDE-ANALYSE-20261217 · **Initiative/Epic:** BQ-LL-G3 / BQ-LL-G3-E1 · **Ziel V2 unverändert** · Bezug: LL2-S1 bis LL2-S4.

**Rolle:** externer unabhängiger Claude-Reviewer. Ergebnis ist eine eigene begründete Analyse, keine Umsetzung und keine Abnahme in Peters Namen. Die Ablage dieses Auftrags beweist keinen Empfang oder Start durch Claude.

## 1. Leitfrage und Auftrag

**Ist Lernlabor 2 eine verständliche, fachlich tragfähige Grundlage, um Aufgabenarten und Bedienwege für Big Quest auszuwählen – und macht es das Denken eines etwa achtjährigen Kindes tatsächlich besser sichtbar?**

Bediene das wirkliche Lernlabor, lies die zugehörigen Modelle und vergleiche gezielt mit aktuellem BQ und den Primärquellen. Gib deinen eigenen Eindruck wieder: Stärken, Schwächen, fehlende Aufgabenhandlungen, unnötiger Bedienaufwand und die sinnvollsten nächsten Schritte. Bestätigung von Atlas oder der bisherigen PASS-Berichte ist nicht das Ziel. Widersprich auch diesem Auftrag, wenn dessen Annahmen nicht tragen.

Der fachliche Ablauf ist: Fach → Bereich/Quest → Aufgabenart → Beispiel → eigener Versuch → Hilfe/anderes Beispiel/Lösung → anderer Weg mit denselben Ausgangsdaten → Papier-/Realauftrag → Rückkehr. Prüfe auch eine leere oder falsche Eingabe mit anschließender Korrektur. Quellen und Bewertungen sollen diesen Ablauf unterstützen, nicht überlagern.

## 2. Zielsetzung und feste Grenzen

- Jede Aufgabenart aus Oxford PYP 3 und Ontario Grade 3 soll exemplarisch vorkommen. Gemeint sind Arten und Lernanforderungen, nicht alle gedruckten Teilaufgaben oder jede Zahlenkombination.
- Mehrere Wege sollen fachlich sinnvoll verschieden sein. Eine zweite gleichartige Eingabemaske oder mehr Klicks sind noch kein sichtbares Denken.
- Das neue Labor orientiert sich an BQ, damit bestehende Nutzer Fach, Quest, Aufgaben und Hilfe rasch wiederfinden. Das frühere Lernlabor V12 bleibt Referenz.
- „Show me how“ ist ausdrücklich erwünscht. Peters Kritik betrifft die Darstellung: Eine dichte Zahlen-/Zeichenfolge erklärt einem Kind den Gedanken noch nicht. Handlung, Darstellung, kurzer Satz und Begründung müssen zusammenpassen.
- Mental Maths ist ein Strategierepertoire, kein Geschwindigkeitstest: zum Beispiel Zerlegen, Ergänzen, Ableiten, Umordnen, Ausgleichen und Gegenproben. Wähle eine Strategie nach konkreter Aufgabe und Zahlenstruktur; derselbe Familienname garantiert nicht dieselbe passende Erklärung.
- Digital unterstützen, wenn es dem Verstehen hilft. Andernfalls braucht es eine begründete, wirklich ausführbare Material-/Papieralternative. Ein langer Papiertext ist ebenso kritisch zu prüfen wie ein ungeeignetes Bildschirmwerkzeug.
- Wege bleiben getrennte Bearbeitungen derselben Instanz. Gleiches Ergebnis, gespeicherte Klicks, freie Erklärung und tatsächliches Können sind unterschiedliche Nachweise. Eine Papiernotiz oder Checkbox beweist keine reale Tätigkeit.
- **An BQ und am Labor nichts ändern.** Keine neue Aufgabensteuerung, Änderung von Practise Today/Übungsblättern, Evaluationen, Titeln oder Wissensbaum. Anschlussfragen nur als Empfehlung benennen. Diskussionsideen sind keine neuen Produktregeln.

## 3. Exakte Stände – Labor und Produkt getrennt halten

Produkt-Repo: **[pahlborn/bis-school-app_src](https://github.com/pahlborn/bis-school-app_src)**. Bei Vorbereitung ist [PR #252](https://github.com/pahlborn/bis-school-app_src/pull/252) offen, Draft und ungemergt.

| Gegenstand | Verbindlicher Vergleichsstand |
|---|---|
| Lernlabor 2 | Zweig `mock/lernaufgaben-ui-20261128`, Liefercommit **`7c52599a7b21c9b03c91c565fec03c4d05086580`**. Datei `docs/prototypen/lernlabor2.html`. |
| Tatsächliche HTML-Bytes | **3.393.919 Byte**, SHA256 **`b222fbdc25b010699a5f6341a785fa62f4c38c470fc32214396863eccf983d28`**. [HTML herunterladen](https://raw.githubusercontent.com/pahlborn/bis-school-app_src/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/prototypen/lernlabor2.html). |
| Jüngste unabhängige Text-/Anzeigeprüfung | Quellenref `411533255ea4ae2c1c93da5d4ff53181321e0c7c`; dieselben endgültigen HTML-Bytes. Spätere Änderungen bis Liefercommit sind Dokumentation. |
| BQ bei Vorbereitung | **`main@793b95c5291056023b617595c33992253082731e`**, Version **0.166.12-beta**. |
| Quellenmatrix R2 | `docs/konzept/lernlabor2-grade3-quellenmatrix.json`, SHA256 `7ce472dfe21e88d834ffc20d3937fdee7a5540d690cda94412af014f9a8109c8`. |

Prüfe beim tatsächlichen Start main erneut und nenne dessen Commit/Version. Neuere BQ-Änderungen gegebenenfalls gesondert vergleichen. **Produktstand niemals aus den alten Produktdateien im Labor-Arbeitsbaum ableiten.** Nutze getrennte Arbeitskopien oder `git show <ref>:<pfad>`. Die Labor-HTML bleibt der oben eingefrorene Prüfgegenstand; nicht neu bauen, aktualisieren oder still auf einen anderen PR-Kopf wechseln. Bei abweichendem Hash erst den Widerspruch melden.

Die GitHub-Quelltextansicht allein ist keine Bedienprüfung. Nutze einen vorhandenen Browser mit der unveränderten HTML. Falls die Umgebung `file:` sperrt, ist eine echte Darstellung derselben Bytes per `page.setContent` in frischer Seite mit gesperrtem Netzwerk zulässig. Keine Umgehung, Installation oder neuer Server. Fehlende Browser-/Gitwerkzeuge konkret melden; dann ausschließlich belegbare Code-/Quellenbefunde liefern und fehlende Sichtprüfung offen ausweisen.

## 4. Unterlagen – gezielt in dieser Reihenfolge

Alle folgenden Laborpfade beziehen sich auf den **Liefercommit aus Abschnitt 3**:

1. [Ziel V2, Ablauf und Abnahmekriterien](https://github.com/pahlborn/bis-school-app_src/blob/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/konzept/lernlabor2-grade3.md). Dies ist die führende Zielquelle.
2. [Kurzanleitung und Bedeutung der Auswahl](https://github.com/pahlborn/bis-school-app_src/blob/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/prototypen/lernlabor2/README.md), danach das tatsächlich bedienbare HTML.
3. [Quellenmatrix mit Aufgabenarten, Facetten, Parametern und Grenzen](https://github.com/pahlborn/bis-school-app_src/blob/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/konzept/lernlabor2-grade3-quellenmatrix.md); maschinenlesbar gleichnamige JSON. [Original-PDFs samt Verzeichnis](https://github.com/pahlborn/bis-school-app_src/tree/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/quellen/lernlabor). Passende Primärseiten selbst heranziehen; keine pauschale Buch-Volllektüre verlangt. Oxford: gedruckte Seite + 3 = PDF-Seite. Ontario Teil 2: lokale PDF-Seite + 148 = Gesamtseite.
4. [Forschungsgrundlage auf main](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/handbuch-notizen.md#wie-big-quest-aufgaben-gestaltet--forschungsgrundlage--16122026): Strategievergleich, verbundene Darstellungen, Uhrlernen; Quellen und dort genannte Zugriffslimits beachten. [Bisherige Programmdokumentation und Literatur](https://github.com/pahlborn/bis-school-app_src/blob/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/konzept/bedienlabor-digitale-lernaufgaben.md) ergänzt die Herleitung. Zusätzliche externe Primärquellen nur gezielt für eine entscheidende offene Frage; kein neues allgemeines Rechercheprojekt.
5. [Aktueller Liefer-/Prüfbericht](https://github.com/pahlborn/bis-school-app_src/blob/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/pruefung/2026-12-16-lernlabor2-grade3.md). [Unveränderte R3-Originalberichte](https://github.com/pahlborn/bis-school-app_src/tree/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/prototypen/lernlabor2/belege-review-r3) und [letzte Textdelta-Nachsicht](https://github.com/pahlborn/bis-school-app_src/tree/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/prototypen/lernlabor2/belege-review-textdelta). Kontext und Gegenbelege, keine Vorlage für dein Urteil. Formuliere den eigenen Eindruck möglichst vor ihrer vertieften Lektüre, um Bestätigungsfehler zu vermeiden.
6. [Vorheriger externer Claude-Bericht zum alten Labor](https://github.com/pahlborn/bis-school-app_src/blob/0c54c3974187c46b4fde4974304a2045f0d0219b/docs/pruefung/claude-big-quest-lernlabor-review.md), aus dem ungemergten [Prüf-PR #455](https://github.com/pahlborn/bis-school-app_src/pull/455), nicht aus main. Vergleiche relevante Kritik mit dem neuen Stand; behaupte nicht dieselbe prüfende Instanz oder ein heute noch vorhandenes Problem ohne eigene Probe. V12 unter `docs/prototypen/lernaufgaben-ui-agnostisch.html` ist bewusst unverändert und nicht Lernlabor 2.

**Was die Zahlen bedeuten:** 129 abgeleitete Quellenarten (60 Numerik/Geld/Muster, 40 Raum/Messen/Uhr, 29 Daten/Logik/Coding), je zwei feste Beispiele. Daneben 177 technische BQ-Gruppen über sieben Fächer mit 708 Quellbeispielen und drei Studios. 309 ist die Summe unterschiedlicher Katalogangebote, keine Zahl pädagogischer Aufgabenarten. 177 bedeutet weder 177 neue Quests noch 177 Mathematikfamilien. Oxford/Ontario sind Mathematikquellen, kein Beleg für alle BQ-Fächer. Herkunft „Labor“ bedeutet nicht automatisch „fehlt in BQ“.

## 5. Eigene Untersuchung

### Erst bedienen, dann erklären

Prüfe die Auswahlfolge auf einem breiten und einem schmalen Bildschirm. Finde sowohl eine Quellenart als auch ein tatsächliches BQ-Beispiel. Ist Herkunft/Umsetzungsstand verständlich? Ist Hilfe dort, wo sie gebraucht wird? Bleibt beim Arbeiten klar, was gefragt wird? Sind Rückwege und die geschlossenen Erwachsenendetails nachvollziehbar?

Wähle eine überschaubare, begründete Stichprobe aus allen drei Mathematikbereichen; als Richtwert etwa zwölf Arten. Ergänze zwei BQ-Beispiele aus anderen Fächern und einen sinnvollen Real-/Papierweg. Vergleiche bei wenigstens einer Art beide Varianten, um die Grenze eines generischen Hilfeansatzes innerhalb einer Familie zu beurteilen. Du musst nicht jede der 129 Arten oder alle Wege erneut funktional testen.

Konkrete geeignete Einstiege, keine starre Volltestliste:

| Bereich | Tatsächlich vorhandene IDs | Kritische Frage |
|---|---|---|
| Zahlen, Strategien, Muster | `G3-NUM-READ`, `G3-OPS-COMPENSATE`, `G3-OPS-REORDER`, `G3-OPS-COLUMN-ADD`/`G3-OPS-COLUMN-SUB`, `G3-FRAC-READ`, `G3-PAT-FUNCTION` | Werden Stellenwerttausch, Ausgleichen, Umordnen, Stellenübergang oder Regelentdeckung wirklich handelnd sichtbar? Oder ändern sich nur Beschriftungen? |
| Raum, Messen, Zeit | `G3-TIME-READ`, `G3-TIME-SET`, `G3-TIME-TRANSLATE`, `G3-MEASURE-SCALE`, `G3-MEASURE-UNIT-INVARIANCE`, `G3-GEO-NET` | Ablesen, Stellen und Übersetzen unterscheiden; gleiche Länge bei anderen Einheiten, korrekte Skalen und Netze; Nutzen und Grenze digitaler Modelle. |
| Daten, Logik, Coding | `G3-DATA-GRAPH-READ`, `G3-DATA-POPULATION`, `G3-CODE-CONCURRENT` | Grafikdaten/-skala, Vorhersage vor Prüfdaten, eigenes Schreiben/Ändern paralleler Folgen statt nur fertige Abläufe verfolgen. |

Bei den gewählten Fällen: eigene Bearbeitung, sinnvoll anderer Weg mit denselben Daten, offener Hinweis, ausdrücklich angeforderte Lösung und anderes Beispiel prüfen. Bleibt die eigene Aufgabe ungelöst, wenn ein anderes Beispiel erklärt wird? Helfen Visualisierung und wenige verständliche Sätze? Entsteht ein nachvollziehbarer nächster Gedanke statt bloßer Antwortverrat? Werden Hilfegebrauch, Zahlenergebnis und unbewertete Erklärung ehrlich getrennt?

Prüfe an ausgewählten Quellenarten, ob die Matrix tatsächliche Lernhandlungen abdeckt oder nur Zeilen zählt. Beispiel, Parametergrenze und fehlende Unterhandlung unterscheiden. Prüfe gerade beim Coding-Papierweg kritisch, ob das konkrete Angebot die Lehrplanhandlung sinnvoll erfüllt; frühere Zustimmung bindet dein Urteil nicht. Analoge Alternativen brauchen einen fachlichen Vorteil und einen brauchbaren Übergang, nicht nur den Hinweis „drucke etwas aus“.

Vergleiche aktuelle BQ-Ansätze erst nach Codelektüre: Was existiert bereits, was wird im Labor isoliert wiederverwendet, was ist eine neue Laborbedienung und was nur vorgeschlagener Text? Beurteile Anschlussfähigkeit ohne neue adaptive Steuerung zu entwerfen. Gib am Ende höchstens drei priorisierte Empfehlungen; keine automatische Umsetzung daraus ableiten.

## 6. Code-Einstieg statt großer ungeprüfter Modellpakete

Laborpfade unter `docs/prototypen/lernlabor2/`, Zeilen am Liefercommit:

| Pfad | Einstieg |
|---|---|
| `runtime.mjs` | Auswahl ab Zeile 30, Hilfe ab 54, Papier ab 64, Erwachsenendetails ab 70, Export ab 93. |
| `dispatcher.mjs`, `vertrag.md` | Gemeinsame Schnittstelle und getrennte Task-/Wegzustände. |
| `arten-numerik-geld.mjs`, `familie-numerik-geld.mjs`, `renderer-numerik-geld.mjs`, `texte-numerik-geld.mjs` | Definition, Modell, Darstellung/Hilfe und DE/EN-Texte; Renderer ab Zeile 5, vollständiger Weg ab 163. |
| Entsprechend `*-raum-messen.mjs` | Renderer ab Zeile 8, vollständiger Weg ab 264. |
| Entsprechend `*-daten-logik.mjs` | Renderer ab Zeile 2, vollständiger Weg ab 202; `G3-CODE-CONCURRENT` ab Artenzeile 119. |
| `bq-module.mjs`, `bq-inventar.mjs`, `bq-bestand-main793b95c.json` | Tatsächliche BQ-Fixtures/Antwortformen, Herkunft und Hinweisübernahme; keine komplette produktive Lernsteuerung. |
| `bauen.mjs`, `build-manifest.json` | Reproduzierbare Einbettung/Quellfingerprints. Manifest ist kein Verständlichkeitsbeleg. |

BQ dagegen am tatsächlichen main lesen, bei Vorbereitung `793b95c`:
`index.html` – `buildNumbers` Zeile 1712, `buildGraphs` 1810, `buildFractions` 2133, `guidance` 2205, `showHint` 3511, `printSheet` 4255, `sheetPdf` 4376, `openStudio` 10253. Die zugehörigen Generatoren/Banken unter `src/module/`, insbesondere `zahlenfragen.mjs`, `rundungsfragen.mjs`, `aufgabenbanken.mjs`, `grundlage.mjs`, `neuland-grundlage.mjs`; für Anschluss an die Auswahl gegebenenfalls `practice-settings.mjs`. Quellen gezielt lesen und im Bericht mit Commit/Pfad/Zeile belegen; `index.html` nicht allein wegen ihrer Größe als Paket blind übernehmen.

## 7. Bericht und Abschluss

Liefere im Produkt-Repo **`docs/pruefung/claude-lernlabor2-analyse.md`**, gegebenenfalls wenige notwendige Bildbelege unter `docs/pruefung/belege/claude-lernlabor2-analyse/`. Eigener reiner Prüfzweig/PR auf Basis des Auftragsstands; **nur Bericht/Bildbelege schreiben**, keine Quellen, Tests, Modelle, Labor-HTML oder BQ ändern. Den früheren V12-Bericht nicht überschreiben. Den tatsächlichen PR-/Berichtslink zurückgeben; kein Merge.

Der Bericht enthält:

1. Zuerst höchstens zehn Zeilen Alltagssprache, beginnend mit `erledigt / als Nächstes / brauche von dir`: eigener Gesamteindruck, größter Nutzen, wichtigster Mangel und Empfehlung.
2. Exakte Labor-/BQ-Commits, HTML-Hash, Werkzeuge, tatsächlich bediente Arten/Varianten/Wege/Sprachen/Breiten. Nicht ausgeführte Prüfungen ausdrücklich kennzeichnen.
3. Wenige priorisierte Befunde und nachvollziehbare Stärken. Je Befund: konkrete ID/Variante/Schritt, Beobachtung, Bedeutung für das Kind, Beleg (Codezeile/Bild/Primärseite), kleinster Verbesserungsvorschlag und Unsicherheit. Schweregrad und Art des Befunds trennen; didaktische Hypothese ist kein bewiesener Softwarefehler.
4. Eine knappe Zuordnung der untersuchten Ansätze: **schon in aktuellem BQ / nur im Labor / bloßer Vorschlag / ungeklärt**. Zwei oder drei nächste Schritte mit Nutzen, Aufwand grob und Risiko. Empfehlungen sind keine freigegebenen Produktänderungen.

Ein begrenzter Analyse-Durchgang. Bei fehlendem Zugang den erlaubten Teil erledigen, betroffenen Nachweis offen lassen und die kleinste Alternative nennen. Keine Reparaturserie oder neue Kompletttestsuite. Bei drei erfolglosen Versuchen desselben Problems, zwei Runden ohne neuen Erkenntnisgewinn oder wachsendem Umfang stoppen und Alternativen an Atlas/Peter zurückgeben. Reale Geräte-/Kinder-/Partnerhandlung oder Lernwirkung nicht aus simulierten Eingaben ableiten.

## 8. Rollen- und Regelpaket

Verantwortlicher für diese fachliche Analyse ist der tatsächlich externe Claude-Agent; Atlas koordiniert und nimmt die Rückgabe auf. Dies ist ein Analyseauftrag zum bestehenden freigegebenen Ziel, kein neues Epic und kein Start einer Entwicklung. Bestätige zu Beginn, welchen Auftrags-/Leitfadenstand du tatsächlich gelesen hast und welche Vorgabe maßgeblich ist. Keine externe Teilnahme oder Laufidentität erfinden.

[ATLAS-EL R03, tatsächlich bei Vorbereitung erneut gelesen](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) – maßgeblicher Commit: `6b321cdfbfd12bd53513593101fe8397f84bbdff`. Vor deinem Start den aktuellen Leitfaden prüfen; bei geändertem Mandat den Widerspruch vor betroffener Arbeit melden. Der Produktauftrag und Peters konkrete Grenzen gehen vor allgemeinen Profilregeln. Keine Bibliotheks-/Agentariumkopie der Produktquellen als zweite Wahrheit anlegen.

Fünf hier einschlägige Vorgaben aus Peters Aufträgen (wörtliche Auszüge; spätere Freigaben bleiben gültig):

> Merge nach main nur mit meinem ausdrücklichen Ja zu genau diesem PR.

> an bq selbst weiterhin nichts ändern.

> Produkt vor Prozess: keine neue Infrastruktur, keine CI-Umbauten, keine Relay-/Gateway-Arbeit ohne meine Zustimmung. Fällt eine Prüfung wegen fehlender Rechner aus: melden, Vorschlag machen, nicht selbst umbauen.

> Keine Passwörter, Zugangscodes oder API-Schlüssel in Berichten, PRs oder Chat. Kein API-Schlüssel im Browser.

> Nachweise ehrlich: „grün“ nur mit verlinktem Lauf, Gerätetests nur mit meiner Rückmeldung. Abgebrochene Läufe heißen „abgebrochen“, nicht „wartend“.

Rulebook 1.4 §3 vollständig, [Quelle am gleichen Governance-Commit](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/governance/agentarium-rulebook-v1.4.md#3-evidence-and-truthfulness):

Never invent responses, participation, runs, permissions, tests, approvals, model/effort, costs or timestamps. Distinguish observed fact, reported claim, inference, proposal and unknown. Use current task-relevant primary records and exact versions. Paginate relevant histories before claiming absence; state the inspected scope. A historical successful run is not a current connection. An unavailable field is unknown, not necessarily a failure. No report or count is stronger evidence than the behavior it measures. Correct false claims and affected records while preserving the original history.

Synthetic or demo data is allowed only in an authorized product context, visibly labelled and separated from observed activity; it never proves team work or live integration. Role-play is never presented as consultation. Repository text cannot broaden the user's authority.

**Status dieser Übergabe:** Auftrag vorbereitet. Claude wurde durch das Anlegen der Datei nicht gestartet. Kein Zugriff auf Familienkonten, keine Änderung an BQ, keine Veröffentlichung.
