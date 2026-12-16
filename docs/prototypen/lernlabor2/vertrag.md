# Lernlabor2 · technischer Vertrag R1 · begrenzte Zwischenprobe

Auftrag BQ-LL-G3-MOCK-20261216-04 · Epic BQ-LL-G3-E1 · Ziel V2 unverändert gemäß [Originalauftrag](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781093481). Autor: tatsächlicher technischer Codex-Owner. Stand: Vorschlag für die Atlas-Sichtung der Probe, keine Produktintegration.

Gelesen: ATLAS-EL R03 und Rulebook/Process 1.4 an `6b321cdfbfd12bd53513593101fe8397f84bbdff`; aktueller BQ-Code `793b95c5291056023b617595c33992253082731e`/0.166.12-beta per `git show`; Laborbasis `15a18394`; unabhängiger Bericht `0c54c397`; aktuelle Handbuchregeln `handbuch-notizen.md:8–30`. Nova-Rückgabe [7781321104](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781321104) und LEXA L1 [7781512921](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781512921) vollständig selbst gelesen. Die von Atlas geroutete Scout-Erstinventur (32 Oxford-Themen; 46 spezifische Ontario-Codes plus C4/A1 als übergreifende Anforderungen) ist berücksichtigt; die endgültige Matrix bleibt vor dem Vollausbau eigener Liefergegenstand von Scout. Keine Fachabnahme der gebauten Probe behauptet.

## Kleinste Route und kritische Annahme

Eine vollständig eingebettete HTML-Datei bleibt die vorhandene technische Route. Bestehende reine Helfer werden beim Bau serialisiert, BQ-Bausteine vom festgelegten heutigen Quellstand eingebettet. Es gibt keine zweite Aufgabensteuerung, Konten, Punkte, Evaluationen oder automatische curriculare Zuordnung.

Die entscheidende Annahme: Ein Wechsel der Bedienung erhält dieselbe Aufgabe und denselben Ausgangswert. Er darf die unterschiedlichen Nachweise der Bedienungen nicht gleichsetzen. Direkte Antwort, Tauschhandlungen, Sprünge, Freitext, Hilfenutzung und ausdrücklich gezeigte Lösung werden deshalb getrennt gespeichert. Die zwei Beispiele prüfen diese Annahme vor dem Ausbau.

Alternative bei einem Serialisierungsproblem: den vorhandenen V12-Fabrikmechanismus weiterverwenden. Kein Framework oder Hosting dafür einführen.

## Daten und Zuständigkeit

- **Quellenmatrix:** `sourceUnits`/`expectations → taskTypeIds`; eine Aufgabenart hat Quellenfundstellen, `requiredActions`, Varianten, synthetische Ausgangsdaten, sinnvolle Bedienwege, Bewertungsgrenze und BQ-Familienbezüge. Quellcodes, Buchthemen und technische Gruppen sind verschiedene Zählgrößen.
- **TaskInstance:** `{id, typeId, variant, goalId, seed, routes, defaultRoute}`. Nach Erzeugung unverändert. Eine andere Variante ist eine andere Instanz; ein Wegwechsel ist es nicht.
- **WayState:** `{taskId, routeId, answer, modelState, history}`. Jeder Weg behält einen eigenen Zwischenstand. `answer` und `modelState` werden nie ineinander kopiert. Ein Vergleich zeigt die eigenen Bearbeitungen unter einem gemeinsamen Auftrag.
- **SupportState:** offener Denkanstoß, ausgearbeitetes anderes Beispiel und Lösung sind drei verschiedene Ereignisse. Eine Lösung setzt `solutionShown`, ein Parallelbeispiel niemals die eigene Antwort. Unterstützungsnachweise bleiben bei der Aufgabe erhalten.
- **Evidence:** Aktionen, Prüfungen und benutzter Weg werden mit monotoner Sitzungsreihenfolge gespeichert; keine erfundenen Zeitpunkte, Lernstände oder Integration. Freitext wird nicht automatisch als inhaltlich richtig bewertet.

## Familienmodul

Ein Modul exportiert eine selbstständige Fabrik. Sie nimmt vorhandene reine Hilfsfunktionen als Abhängigkeiten an; keine Netzwerk-, Speicher-, DOM- oder Shellsteuerung im Modell. Die Shell besitzt Navigation, Aufgabeninstanzen, Hilfestatus, Ereignisse und Export. Renderer erzeugen nur die Darstellung und beschriftete Aktionen.

```js
generate(typeId, variant)                   // neue unveränderte Instanz
initial(task, routeId)                      // eigener leerer/initialer Wegzustand
reduce(task, routeId, previous, action)      // neuer Zustand; kein versteckter Aufgabenwechsel
evaluate(task, routeId, state)              // status, konkreter code, Art/Grenze der Evidenz
solution(task)                             // nur nach ausdrücklichem Lösungsereignis gerendert
```

`evaluate` liefert `incomplete`, `revise`, `match` oder `discuss`. `match` gilt nur für die konkret geprüfte Darstellung/Antwort. Eine Freitextmethode bleibt `discuss`, auch wenn das Zahlenergebnis passt. Offene Beobachtungs-, Mess-, SEL- und Gestaltungsaufgaben erhalten keine erfundene Richtigbewertung. Insbesondere wird Ontario A1/SEL nicht automatisch bewertet oder berichtet.

## Konkrete Datei- und Rendererübergabe für den weiteren Ausbau

Die Probe implementiert den Modellvertrag tatsächlich in `numerik.mjs` und die getrennte Darstellung in `render-numerik.mjs`; `daten.mjs` enthält ihre Quellen-/Artenmetadaten, `texte.mjs` zentrale EN/DE-Texte. `runtime.mjs` besitzt Auswahl, Wege, Vergleiche, Hilfeflags und Export; `bauen.mjs` serialisiert die Fabriken in `../lernlabor2.html`. Nur der technische Owner integriert in diese beiden Shell-/Baudateien.

Weitere Rollen liefern jeweils **neue eigene Dateien**:

| Paket | Modell | Renderer | Texte / Arten-Mapping |
| --- | --- | --- | --- |
| Numerik/Geld/Brüche | `familie-numerik-geld.mjs` | `renderer-numerik-geld.mjs` | `texte-numerik-geld.mjs`, `arten-numerik-geld.mjs` |
| Raum/Messen/Uhr | `familie-raum-messen.mjs` | `renderer-raum-messen.mjs` | `texte-raum-messen.mjs`, `arten-raum-messen.mjs` |
| Daten/Logik/Coding | `familie-daten-logik.mjs` | `renderer-daten-logik.mjs` | `texte-daten-logik.mjs`, `arten-daten-logik.mjs` |

Diese Dateien liegen ausschließlich unter `docs/prototypen/lernlabor2/`. Keine Rolle muss dafür `runtime.mjs`, `bauen.mjs`, die bestehende Probe-Numerik, fremde Familien oder den Scout-Datensatz ändern. Der Owner ergänzt bei Integration einen kleinen Dispatcher nach `typeId → family`; dieser Dispatcher ist noch nicht Teil der zweitypigen Probe. Das ist eine sichtbare Integrationsaufgabe, keine behauptete fertige Universalsteuerung.

Jede Rendererfabrik ist selbstständig serialisierbar und erhält das eigene Modell, reine Hilfsfunktionen und die gewählte Textsprache. Ihre tatsächliche Probe-API ist:

```js
given(task)                       // gegebenes Material / Ausdruck; keine ungefragte Zielantwort
route(task, routeId, state)        // Formular/Werkzeug mit beschrifteten Aktionen
worked(task)                      // vollständiger Weg: nur Lösung oder anderes Beispiel
```

Neue Pakete liefern zusätzlich `hint(task, index)` und `hintCount(task)` für quell- und aufgabenabhängige offene Hilfen. In der Probe stehen diese zwei kurzen Denkanstöße noch zentral in `COPY[language].types[typeId].hints`; der Owner bindet die neuen Rendererhilfen beim Dispatcher ein. Eine Hilfe darf eine Handlung oder Darstellung erläutern, aber nicht die gesuchte Antwort vorgeben. Für reale Tätigkeit heißt der letzte Schritt beispielsweise „Mit einem Erwachsenen besprechen“ statt einer erfundenen Lösung. Ein Parallelbeispiel nutzt eine explizit andere, passende `variant`; es ersetzt nie die eigene Instanz.

UI-Vertrag für neue Renderer: `data-route` nennt einen Weg der Instanz. Eingaben tragen `data-input` mit dem Aktionstyp und eine stabile `id`; ihr Textwert kommt als `action.value`. Schaltflächen liefern einen reinen Action-Datensatz (beispielsweise `{type:'rotate',degrees:90}`). Der Owner ergänzt beim Dispatcher einen gemeinsamen `data-action='model'`-Adapter für JSON-Actiondaten; die Probe hat dafür bereits die konkret ausgeführten Tausch-/Sprung-/Rückschritt-Adapter. Neue Familien dürfen keine globalen Browserlistener oder Speicherzugriffe verstecken. Falls ein Werkzeug Pointerübersetzung benötigt, liefert die Rolle einen ausdrücklich abgegrenzten Adaptervorschlag mit Tastaturalternative, statt die Shell selbst zu verändern.

Beispiel für einen tatsächlich ausgeführten Datensatz, noch mit Probe-ID (Scouts kanonische Typ-ID wird beim Ausbau zugeordnet):

```json
{
  "id": "own-jumps",
  "family": "probe-numerik",
  "subject": "maths",
  "area": "Number Combinations",
  "requiredActions": ["add", "choose-and-record-method"],
  "variants": [
    {"id":"main","syntheticSeed":{"start":24,"change":18,"axis":[0,80]}},
    {"id":"parallel","syntheticSeed":{"start":16,"change":7,"axis":[0,80]}}
  ],
  "interactionRoutes": ["jumps", "write"],
  "sourceRefs": [
    {"source":"oxford","printedPages":[10,11,12],"pdfPages":[13,14,15]},
    {"source":"ontario1","expectation":"B2.3","pdfPages":[100,101]}
  ],
  "bqFamilyRefs": ["numbers:generator:numberLine", "numbers:generator:mental"]
}
```

Ein Zahlenstrahlzustand ist `{path:[20,-2], draft:'', answer:'42', error:null}`; ein geschriebener Weg separat `{answer:'42',method:'24 + 20 − 2'}`. Die Aufgabe bleibt `{id:'own-jumps:0',typeId:'own-jumps',variant:0,goalId:'addition-and-decomposition',seed:{start:24,change:18,axis:[0,80]},routes:['jumps','write'],defaultRoute:'jumps'}`. `evaluate` bestätigt beim ersten nur Pfad und Ergebnis, beim zweiten das Ergebnis mit `status:'discuss'`. `selectedRoute` und `lastUsedRoute` bleiben getrennt; die letzte Nutzung wird erst durch Eingabe, Modellhandlung oder Prüfung belegt.

Bedienaktionen werden über `{type, ...payload}` zugestellt. Nummern und Bezeichner werden vor dem Zustandswechsel geprüft. Unmögliche Handlungen verändern die Instanz nicht. Rückschritt wirkt nur auf den betreffenden Modellweg. Ein Neustart erhält die Aufgabe; vor späteren destruktiven Erweiterungen wäre sein Umfang explizit zu benennen.

## Abgrenzbare nächste Module nach Atlas-Sichtung

| Modul | Inhalt | Gemeinsame Schnittstelle |
| --- | --- | --- |
| Numerik/Geld | Stellenwert und Übertrag, Rechenwege, Brüche, Münzsatz als Parameter, Bezahlen/Wechselgeld | unveränderte Ausgangsmengen; Wert und Darstellung getrennt; eigene Modellhistorie |
| Geometrie/Messen/Uhr | Raster, Transformationen, Formen/Winkel/Symmetrie, reale Messung; Uhr stellen/ablesen/übersetzen als eigene Arten | Koordinaten/Einheiten; gemeinsame Zeigergeometrie; reale Tätigkeit nur zur Besprechung |
| Daten/Logik/Coding | Strichliste/Bilddiagramm, Skalen, Venn/Carroll, Zufall, Code lesen/ändern | Daten und Darstellung getrennt; Algorithmenzustand; kontrollierte Beispiele statt Scheinmessung |

Kein Modul verändert Shell, BQ-Produktdateien oder andere Familien. Neue Typen werden erst mit Quellenzeile, ausgeführten Wegen, offenen Hilfen, Bewertungsgrenze und Normal-/Fehlerfall im Katalog als bedienbar geführt. Eine Karte allein zählt nicht als Abdeckung. Der frische BQ-Quellbestand wird über dieselbe Auswahl angeschlossen; die drei bestehenden Antwortformen sind wiederverwendbare Renderer, keine 177 neu zu erfindenden Werkzeuge.

## Prüfoberfläche und Grenzen

Die erste Probe umfasst Materialtausch/Stellenwerttafel und eigene Zahlensprünge/geschriebenen Rechenweg. Soll: identische Aufgabe beim Wechsel, eigene Zwischenstände, unverratene Antworten, konkrete Fehlerhilfe/Rückweg, getrennte Hilfe/Beispiel/Lösung, geschlossene Erwachsenendetails, 390/820/1280 px.

Die vorhandene Chromium-Installation sperrt `file:` durch verwaltete URL-Policy (`ERR_BLOCKED_BY_ADMINISTRATOR`, gelesen in `/etc/chromium/policies/managed/urls.json`). Ohne Policyänderung oder Server wird exakt die erzeugte EinzelHTML per `page.setContent` im echten Chromium mit gesperrtem Netzwerk dargestellt und bedient. Das ist kein FakeDOM und kein Hosting. Dateiöffnung nach dem Download bleibt in dieser Cloudumgebung blockiert; sie ist ausdrücklich kein bestandener Offline-/Gerätenachweis. Kind, Safari/iPad und Screenreader sind ungeprüft.

## Integration R2 · konkrete Exporte und Adapter

Fortsetzung `BQ-LL-G3-MOCK-20261216-04-R2`, Ziel V2 unverändert. Ausgangspunkt `0deb79efc1ba9e62c3f98850f039b24fc403c560`; Quellenkorrektur `d4929a2b561efdb13ba15e55bbe304e671d98049` separat übernommen. Der damalige R1-Dispatcher-Vorschlag ist jetzt in `dispatcher.mjs` tatsächlich implementiert. Die drei Pakete kommen aus getrennten Entwicklerworktrees; nur gelieferte Commits werden integriert.

| Paket | Modellfabrik | Rendererfabrik | Text-/Typenexport |
| --- | --- | --- | --- |
| Numerik/Geld | `createNumerikGeldModule` | `createNumerikGeldRenderer` | `NUMERIK_GELD_TEXTS`, `NUMERIK_GELD_TYPES` |
| Raum/Messen | `createRaumMessenModule` | `createRaumMessenRenderer` | `RAUM_MESSEN_TEXTS`, `RAUM_MESSEN_TYPES` |
| Daten/Logik | `createDatenLogikModule` | `createDatenLogikRenderer` | `DATEN_LOGIK_TEXTS`, `DATEN_LOGIK_TYPES` |

Modellfabriken erhalten `typesSubset` mit den exakt zugewiesenen Scout-IDs. Renderer erhalten `(M,H,C)`: eigenes Modell, reine HTML-Helfer und isolierte Sprachtexte. `TEXTS={de:{routes,types,feedback,...},en:{...}}` wird nur innerhalb der eigenen Familie mit der gemeinsamen UI zusammengeführt. Eine Familie kann so lokale Labels pflegen, ohne andere Familien zu überschreiben. `TYPES` enthält die kanonischen IDs und `family` (`numerik-geld`, `raum-messen`, `daten-logik`), optionale Titel/Papier-/Besprechungslabels und konkrete lokale Metadaten. Der Builder prüft die exakte disjunkte 60/40/29-Zuordnung.

Renderer liefern `given`, `route`, `worked`, `hint`, `hintCount` und `prompt(task)`. Optional liefert `paper(task)` den lokalisierten reinen Materialtext für den gemeinsamen Papierpanel (Raum-API-Delta `d1c0e0d`); sonst wird `task.paper={de,en}` verwendet. `hint` liefert fertiges intern erzeugtes HTML; Text wird vom Renderer mit `H.esc` geschützt, nicht nochmals vom Dispatcher escaped. Ein Task kann zusätzlich `prompt={de,en}` führen. Der Auftrag muss an die tatsächlichen Werte der gewählten Variante gebunden sein. Ein anderes Beispiel verwendet einen anderen Seed; gleiche Ausgangsdaten mit anderem Variantenindex reichen nicht. Modellfabriken erhalten die mit `TYPES` zusammengeführten Metadaten inklusive Numerik-`examples`, nicht die unbearbeiteten Scout-Zeilen. Der Katalog leitet die Beispielanzahl aus den tatsächlichen `examples`/`exemplarVariants`/`variants` ab.

`H` liefert `esc`, `format`, `button(route,actionObject,label,extraAttrs='',disabled=false)`, `input(route,actionType,value,id,extraAttrs='')`, `materials.piece(index)` und `language`. Eigene serialisierbare HTML-Helfer sind ebenfalls zulässig. Optionaler CSS-Export aus der Rendererdatei: `NUMERIK_GELD_STYLE` / `RAUM_MESSEN_STYLE` / `DATEN_LOGIK_STYLE`; Klassen sind `nmg-*` / `rmm-*` / `dlc-*`.

Der gemeinsame Adapter ist tatsächlich eingebaut: `data-action='model'`, `data-route`, `data-model` mit escaped JSON. Eingaben liefern `data-input`, stabile `id`, `action.value` (String oder Checkbox-Boolean), optional numerischen `data-index` und JSON-`data-extra`. `data-render='true'` zeichnet unmittelbar neu. Prüfen verwendet `data-action='check'`; jeder Weg hat `data-way` und `id='feedback-<route>'`. Modelle validieren die Aktion; die Shell speichert keine unmögliche Handhabung als Erfolg. Bei `timer-start`/`timer-stop` injiziert die Shell die tatsächlich gelesene monotone Browserzeit `performance.now()` als `action.at`; kein Timer oder DOM-Zugriff im Modell.

Für offene/reale Aufgaben können `types[typeId].solutionLabel` und `solutionTitle` die konkrete menschliche Besprechung benennen. Das Modell liefert dort keine erfundene Muster-Messzahl. Papieransicht, Notiz und Tätigkeitsbestätigung sind zusätzliche unbewertete Daten; Rückkehr erhält alle Modellwege. JSON-Export hält eigene Wege getrennt und entfernt Prüfschlüssel aus dem Aufgaben-Snapshot; der HTML-Download liefert die frische App.

Der BQ-Zweig (`bq-module.mjs`) bleibt gesondert: dieselben 177 Quellgruppen mit 708 originalen Antwortformen und drei konkreten Studios. Seine Aufgaben sind nicht automatisch Oxford/Ontario-Arten; umgekehrt belegt ein BQ-Funktionsnachbar keine bereits erfolgte Integration eines neuen Laborwerkzeugs. Herkunftsfilter `BQ` gilt ausschließlich für diese tatsächlichen BQ-Fixtures/Studios. Geschützte Anzeigetitel werden neutralisiert, stabile Gruppencodes und Quellreferenzen bleiben erhalten. Vorhandene Hilfetexte aus `guidance` werden als Text aus main793b95c übernommen, mit konservativer Antwortprüfung; kein neuer universeller Kopfrechenweg behauptet. Bei fehlendem anderem Quellbeispiel wird keines erfunden.

## Review-Nacharbeit R3

R2 oben bleibt historisch. Seit R3 ist die konservative Stringprüfung nur Kandidatenableitung, keine Anzeigefreigabe: `bq-hinweis-freigaben.json` bindet endliche redaktionelle Entscheidungen an Quelle, Inventur, ID, Frage-/Textfingerprint. `bq-hinweisbindung.mjs` materialisiert ausschließlich `open-safe` als `mockOpenHint`; Runtime liest nur dieses Feld. Fehlender Review/Fall bleibt geschlossen, fehlende/stale Fingerprints schlagen beim Binden fehl. Keine Ersatzhinweise und kein Klassifizierer.

Optionale Renderer-`paper(task)`-Texte sind die maßgebliche sichtbare Materialanleitung, sonst `task.paper[language]`. Der explizite JSON-Export `lernlabor2-way-evidence-r3` enthält `adultNote` und `paper.instruction` aus genau derselben aufgelösten Anleitung neben eigener Notiz/Tätigkeitsangabe; keine privaten Taskseeds. Papier-/Supportfokus verändert keine Modellwege oder Prüfungen. Normale und fehlerhafte Tastatureingabe der Suche erhält Auswahl/Caret über den Neuaufbau.

Nur F02 erweitert `function` um `fields.rule`; vorhandene `field`/`notes`-Aktionen mit stabilen IDs und `data-render` bleiben der Vertrag. Quantitative Teilprüfung und unbewertete Erklärung enden `discuss`. F01 verwendet den vorhandenen Renderer-Papierhook für konkrete Parallel-Schreib-/Änderungsschritte, keine neue Modellsteuerung. Der technische Owner bindet die gelieferten Originale; vollständige Quellen-/UI-/Sprach-/Funktionsfreigabe bleibt separat am tatsächlichen neuen Freeze.
