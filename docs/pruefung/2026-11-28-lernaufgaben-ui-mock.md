# Lernlabor · aktueller Stand und Prüfnachweise

## Quellenablage ergänzt am 15.12.2026

**Auftrag und Ergebnis:** Peter beauftragt zusätzlich die Hinterlegung der Original-PDFs auf GitHub. Atlas/Codex `/root` legt die drei tatsächlich verwendeten Dateien unverändert unter [docs/quellen/lernlabor](../quellen/lernlabor/README.md) ab und verknüpft sie aus der bestehenden Programmdokumentation. Ausgangsstand des Laborzweigs: `57c882e8d660a9a11910ecb285d633c468279634`. Keine neue Delegation oder unabhängige QA behauptet.

**Gezielte Dateiüberprüfung:** Alle drei SHA256 stimmen mit dem seit V11 bestehenden kanonischen Quellenregister überein: Ontario Teil 1 mit 148 Seiten / 16.774.125 Byte, Ontario Teil 2 mit 143 Seiten / 15.764.984 Byte, Oxford 2019 mit 160 Seiten / 14.865.738 Byte. Die PDFs lassen sich ohne Passwort öffnen; erste und letzte Seite können geladen werden. Die Kopien wurden erneut auf identische Bytes geprüft. Die nachfolgend dokumentierten Softwareprüfungen gelten weiterhin ihren exakten V11-/V12-Artefakten; die Dateiablage erzeugt keine neue fachliche Quellenprüfung oder Geräteabnahme.

Das Labor-HTML und seine eingebetteten Daten, der BQ-Produktcode und die App-Version werden für die Hinterlegung nicht geändert. Die Originalanhänge bleiben erhalten. Die drei Quellen liegen einmal im Produkt-Repo, ohne Agentarium-/Archivkopie. Die frühere Aussage in den historischen V11-Nachweisen, dass die PDFs nicht im Repo liegen, beschreibt den damaligen Stand und wird durch diese ausdrücklich beauftragte Hinterlegung ergänzt. Kein main-Merge und keine App-Veröffentlichung.

## Aktuell: V12 · Umsetzungsstand je Aufgabe und Variante vom 10.12.2026

**Zweckfrage:** Peter möchte im Lernlabor erkennen, was jeweils schon in Big Quest umgesetzt ist. Ein A/B-Buchstabe, ein Literaturbeleg oder ein historischer Bestandsstatus konnte diese Frage bisher nicht beantworten. V12 ergänzt genau diesen getrennten Stand auf der bestehenden Arbeitsfläche; Big Quest selbst bleibt unverändert.

[Lernlabor öffnen](../prototypen/lernaufgaben-ui-agnostisch.html) · [Programmvertrag](../konzept/bedienlabor-digitale-lernaufgaben.md) · [datierter Codeabgleich](../konzept/lernlabor-umsetzungsstand-2026-12-10.json) · [Draft PR #252](https://github.com/pahlborn/bis-school-app_src/pull/252)

### Ergebnis und Referenzen

- **732 Aufgaben-/Seitenvermerke in 725 Kontexten:** jeder der sieben Vergleiche bei A und B einzeln, jedes der 708 Bestandsbeispiele und alle zehn Werkzeuge. Vorhandenes BQ-Antwortprinzip und konkrete Laborvariante werden unterschieden. D1A ist ausdrücklich ein kuratiertes Zahlenbeispiel; D6A bleibt eine Laborvariante, weil getrennte BQ-Auswahl-/Zahlenantworten keine gemeinsame Zweifeld-Aufgabe belegen.
- **Hilfe und Vorschlag:** BQ hat bereits „Show me how“, Hinweise und Beispiele. Die genaue familienbezogene Schrittanzeige mit eigener Beurteilung ist als Laborentwicklung gekennzeichnet. Textarbeitskarten und Optimierungshinweise bauen keinen zusätzlichen Bedienweg ein; bereits an anderer Stelle erprobte Prinzipien werden dadurch nicht pauschal als fehlend erklärt. Umsetzungsstand, Quellenstütze und persönliche Einschätzung bleiben getrennt.
- **Datiert:** Codeabgleich mit `main@43874bf2ec99beb4a04fd9cdc344bc865ea4c2bb`, Paketversion **0.165.2-beta**, geprüft am 10.12.2026. **Keine Prüfung einer Veröffentlichung oder installierten App.** Die Bestandsbeispiele bleiben auf `b738edb93371f70ea4d9bda86b20c0a4a1b50f48` / **0.152.9-beta** eingefroren. Eine seitdem geänderte Lernfähigkeiten-Frage wird zusätzlich als historisch erklärt; die Inventarfilter heißen „Status im Ausgangsbestand“.

| Gegenstand | Exakter Nachweis |
|---|---|
| Laborbasis | V11 `34d0a047b5ff098d3a25578d30838abc1726540f`. |
| Tatsächlicher Entwickler | Nativer Codex `dev_lernlabor_material_20261210`, neuer Auftrag `BQ-LL-UMSETZUNGSSTAND-20261210-01`; [Zuweisung](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7583081794), [eigener Start](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7583150130), [eigene Endmeldung](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7583497797) und unmittelbar folgende [eigene Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7583506404). |
| Code und erzeugtes HTML | Commit **`703293cb5c59a06ad1f9446099d56ffaa6ffdee8`**; HTML-SHA256 **`c7b5c1331b3b99c91f8a77d47a8155f5385d7934e314f6959babe1faa0bc792e`**, **3.743.133 Byte**. Atlas integrierte unverändert per Fast-forward. |
| Unabhängige QA | Tatsächlicher separater Sentinel `sentinel_lernlabor_material_20261210`, neuer Auftrag `BQ-LL-UMSETZUNGSSTAND-20261210-02`; [V1-Zuweisung IS-1 bis IS-5](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7583524608), [eigener Start](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7583542890), [eigene Endmeldung](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7583732480) und unmittelbar folgende [eigene QA-Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7583756086). **PASS_WITH_LIMITS für IS-1 bis IS-5** auf exakt dem oben bezeichneten Code/HTML. |

### Tatsächliche Prüfungen und bekannte Grenze

Der Entwickler berichtet eigene Codeankerprüfung aller **158** Bezüge mittels `git show`, 725 Kontexte / 732 Seitenvermerke, 725 Hilfsbindungen, sieben Gegenkontrollen sowie 200 responsive Ansichten. Diese eigenen Prüfungen sind **keine unabhängige QA**; ihre tatsächliche Rückgabe ist oben verlinkt.

Atlas sah die tatsächlich gerenderten D1- und D6-Ansichten der Zwischenprobe: unterschiedliche Seitenvermerke, genaue Beispielgrenze und D6A-Ausnahme waren sichtbar. Anschließend bestätigte der tatsächliche Erzeuger auf den integrierten Bytes erneut denselben HTML-SHA. Die vier alten Blöcke `stock-data`, `alternative-data`, `help-data` und `source-review-data` sind im Rohtext bytegleich zur V11. Syntax-/Diffprüfung lokal ohne Befund. Die aktuelle main-Referenz wurde per Remote-Abgleich bestätigt; Paketversion und Belege stammen aus dem genau bezeichneten Git-Code, nicht aus der absichtlich älteren Arbeitskopie.

**Unabhängige Ausführung:** Sentinel prüfte selbst 732 Statusfälle und **158 Codeanker, davon 156 am Produkt-main und zwei am V11-Laborstand** für Hilfe und Arbeitskarten. 126 tatsächliche Browser-Statusprüfungen, 40 erweiterte responsive Ansichten, Sprach-/Kontext-/Variantenwechsel, Filter/Nulltreffer, Hilfsbedienung, Bewertungen, Zustand, tatsächlicher TXT-Download, Papier-Rückweg und Materialtausch mit 243 bestanden. Falsche aktuelle Version, fehlender Codebeleg und eine falsche D6A-Einordnung wurden in isolierten Gegenfixtures erkannt. Keine JavaScriptfehler oder automatischen Requests offline. Vorhandenes Node **24.22.1**, Chromium **156.0.8078.79** und Playwright, `page.setContent` ohne Server oder Installationen. Atlas sah zusätzlich die tatsächlichen unabhängigen Bilder der geöffneten D6A-Belege mobil und D1A auf Englisch.

Sentinels abschließender Harnesslauf hatte Exit 0; SHA256 des temporären Prüfharnesses `d951fc36f0755929be57065c8044f8dde66ba9e54486e056bea1f8a3d43197a0`. Zwei ungültige Harnessannahmen bleiben ausdrücklich erhalten: Ein Locator erfasste verschachtelte `summary`-Elemente; eine Wortheuristik suchte „learning“ im Prompt statt in der tatsächlichen Antwort. Die Prüfwerkzeuge wurden korrigiert, ohne Produktcode, Eingangsdaten oder erwartetes Kriterium abzuschwächen. Kein Produktfehler und kein bestandener Erstlauf daraus konstruiert. Die komplette QA-Matrix steht in der verlinkten eigenen Rückgabe; alte Vollsuiten wurden nicht erneut gestartet.

**Ungültige eigene Prüfannahme:** Eine zusätzliche Wörterlisten-Fixture über sämtliche Erzeugerquellen meldete die bereits vorhandenen Literale des Neutralisierungswörterbuchs. Diese Fixture wurde als für eine verbotene neue Appformulierung ungeeignet eingeordnet; kein Produktfehler und kein bestandener Erstlauf behauptet. Die tatsächliche HTML-Wörterprüfung im Erzeuger bestand. Eine Prüfung gegen die Basis bestätigte keine zusätzlichen Vorkommen in den sieben betroffenen Dateien; weder Neutralisierung noch Kriterien wurden entfernt.

**Bekannte Einstiegshöhe:** Die alte Vorgabe ORIENT-03 ist bei 1280×800 derzeit nicht vollständig erfüllt. Atlas maß die D3-Sprungeingabe bereits in V11 unterhalb des ersten Bildschirms (y≈845); in V12 liegen Zahleneingabe bei y≈940 und Sprungeingabe bei y≈1066. Die sichtbaren Standhinweise erhöhen den Scrollbedarf. Dieser beobachtete Befund bleibt offen und wird nicht als bestandene Orientierung ausgegeben. Der aktuelle begrenzte QA-Auftrag prüft IS-1 bis IS-5, korrekte Zuordnung und Erreichbarkeit ohne horizontalen Überlauf; er autorisiert keinen neuen Seitenumbau und wiederholt keine vollständige App-/Mathematiktestsuite.

**Grenzen:** Kein aktueller Website-/Kontoabgleich, echter iPad-/Safari-/Screenreader-Test, Lernwirksamkeitsnachweis oder Kundenannahme. Keine Änderung an Produktcode, App-Version, Steuerung, Evaluationen, Hosting, CI oder Relay. Kein Merge nach main und keine App-Veröffentlichung.

### Steuerung und Ablage

Code und Dokumentation bleiben im Produkt-Repo, Arbeit und echte eigene Rückgaben im bestehenden PR #252; der feste Sammelstatus in PR #206 wird fortgeschrieben. Agentarium Issue #2 ist wegen des zuvor tatsächlich beobachteten GitHub-403-Kommentarlimits blockiert. Im aktuellen Auftrag wurde dieselbe erwiesen blockierte Route nicht blind erneut versucht. Gewöhnliche PR-Checkpoints sind keine Monitorereignisse, Empfangsbestätigungen oder Hostattestationen. Keine Claude-/Forge- oder Cadence-Ausführung, Kosten und Host-Metadaten erfunden.

Nach den echten Endrückgaben wurden beide zusätzlichen Entwicklungs-/QA-Worktrees sauber entfernt. 13 namentlich geprüfte temporäre Harness-, Bild- und Exportdateien wurden gelöscht; die oben genannten temporären Pfade sind historische Ausführungsbelege, keine dauerhaft verfügbaren Downloads. Der integrierte Laborzweig, die erzeugte HTML-Datei und die kanonischen Dokumente bleiben im Produkt-Repo erhalten. Bereitgestellte Quellen-PDFs wurden nicht verändert.

## Vorherige Prüfung: V11 · Stellenwertmaterial und Ontario-/Oxford-Vermerke vom 10.12.2026

**Zweckfrage:** Peter beauftragt erst die anschauliche Stellenwertdarstellung mit sichtbarem Bündeln/Entbündeln, danach den Abgleich anderer vorhandener Bereiche mit Ontario und Oxford samt Vermerk im Lernlabor. Der Auftrag betrifft ausdrücklich das unabhängige Lernlabor. Big Quest selbst bleibt unberührt.

[Lernlabor öffnen](../prototypen/lernaufgaben-ui-agnostisch.html) · [Programmvertrag und Einordnung](../konzept/bedienlabor-digitale-lernaufgaben.md) · [kanonischer Quellenabgleich](../konzept/lernlabor-ontario-oxford-abgleich-2026-12-10.json) · [Draft PR #252](https://github.com/pahlborn/bis-school-app_src/pull/252)

### Ergebnis und Umfang

- **D1:** Hunderterfläche mit 100 Feldern, Zehnerstange mit zehn Feldern und ein einzelner Einer verwenden dieselbe Einheitsgröße. 2 Hunderter + 3 Zehner + 13 Einer werden zu 2 Hundertern + 4 Zehnern + 3 Einern; die Umkehrung ist bedienbar. Vorher-/Nachher-Zerlegung, tatsächlich getauschte Materialien und `243 = 243` bleiben sichtbar. Eine kurze Markierung ersetzt keinen notwendigen Informationsschritt; reduzierte Bewegung erhält den vollständigen Inhalt.
- **Quellenvermerke:** Alle **725 Kontexte** haben eine konkrete Bindung: sieben A/B-Aufgaben, 708 eingefrorene Bestandsbeispiele und zehn Werkzeuge. **58** eigene zweisprachige Vermerke ergeben **321 fachlich gestützte, 60 teilweise gestützte und 344 außerhalb dieser Mathematikquellen liegende Kontexte**. Das sind weder neue Familien noch 725 pädagogisch abgenommene Aufgaben. Der Vermerk steht bei der gewählten Aufgabe; Details bleiben auf derselben Arbeitsfläche.
- **Analyse:** Zahlenstrahl-/Ganzes-Teile-Modelle, Materialtausch, passende Kopfrechenstrategien und gleiche Daten unter anderen Skalen werden gestützt. Eigene Konstruktion, Vorhersage vor der Handlung und reales Messen sind konkrete Optimierungsvorschläge. Außer dem ausdrücklich beauftragten Stellenwertmaterial wurden andere Bedienformen **nicht** umgebaut. Zahlenräume und Grade-3-Schwerpunkte werden differenziert, Sprach-/Musik-/Ursachenlehre nicht pauschal durch Mathematikquellen bestätigt.
- **Erhalten:** Alle alten Bestands-, Alternativ- und Hilfsdaten sind roh bytegleich zur V10. A/B-Bewertungen, Notizen, „Show me how“, persönliche Erklärungen und der Papierweg bleiben getrennt. TXT ergänzt den Quellenbefund mit Fundstellen, ohne ihn mit persönlichen Urteilen zu vermischen.

### Exakte Eingaben und tatsächliche Rollen

| Gegenstand | Nachweis |
|---|---|
| Ausgangsstand | V10 `d2e96d84c1fe82cfdb7dd284976ac23efe0b4e19`. Produkt-main zu Beginn `43874bf2ec99beb4a04fd9cdc344bc865ea4c2bb`; bestehender Laborbestand bleibt bewusst auf `b738edb…` eingefroren. |
| Phase 1 / Material | Tatsächlicher nativer Codex-Worker `dev_lernlabor_material_20261210`, Teilaufgabe …-01, Commit `6c91c723391a96e30dcaac8d5334fcd4ef1649d8`. [Originale eigene Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7580738664). |
| Quellenanalyse | Tatsächlicher Scout `scout_lernlabor_ontario_oxford_20261210`, Teilaufgabe …-02, Original `85cd6eb…`, integriert als `8ea420a…`. [Eigene Endmeldung und Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7581053061). Keine komplette Neulektüre aller Buch-/Lehrplanseiten oder neue Vollprüfung aller richtigen Antworten behauptet. |
| Darstellungsmodul | Derselbe tatsächliche Codex-Entwickler, neuer begrenzter Auftrag …-04, Commit `54d21ce4e21e1d9c59051ea89b4dc90cad64874c`. [Eigene Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7581034664). Seine synthetischen Modultests sind keine fachliche Quellenprüfung. |
| Integration / eigene Prüfung | Atlas `/root`: enge Einbindung des tatsächlich gelieferten Datensatzes in vorhandene Auswahl, Export und Erzeuger; Programmvertrag und Bericht fortgeschrieben. Code-/Datenstand `8bc9766ca7778b569154f1eb43bef96ed0faff45`. |
| Aktuelles HTML | SHA256 `9e90304d7bae8bd7572d7b2c0cad2ed55efc21c9bef358bb0b187618f88e7698`, **3.685.401 Byte**. |
| Rollenwahrheit | Ausschließlich tatsächliche native Codex-Ausführung. Keine Claude-/Forge-Ausführung, Cadence-Beteiligung, Hostattestation oder Kundenannahme erfunden. |

### Tatsächliche Prüfungen und Grenzen

Atlas hat die erste Materialfassung selbst in Chromium geöffnet und Bündeln sowie Entbündeln geklickt. Tatsächlich gemessene Materialmaße: 80×80 / 8×80 / 8×8 Pixel; der Wert blieb 243. Vorher-/Nachher-Bilder wurden tatsächlich angesehen. Der Entwickler berichtet zusätzlich 20.240 eigene Modell-/Aktionsfälle und 40 responsive Aktionsansichten; diese bleiben von der unabhängigen QA getrennt.

**Unabhängige Material-QA:** Sentinel `sentinel_lernlabor_material_20261210`, Teilaufgabe …-03, prüfte exakt `6c91c72…`, HTML-SHA `02269f00…`, 3.568.018 Byte, mit **PASS_WITH_LIMITS**. [Originale eigene Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7580870749). Er führte selbst alle 45 Zerlegungen von 243, 270 Tauschaktionen/Umkehrungen, 1.305 ungültige Fälle, acht Grenzen sowie 40 responsive Aktionsansichten aus. Tastatur/Fokus, Touch-Emulation, Rückgängig/Reset, Sprache/Auswahl, Notizen/Hilfe, Papier und tatsächlicher TXT-Download bestanden. Absichtlich verfälschte Stangenbreite und 9:1-Tausch wurden von unabhängigen Gegenkontrollen erkannt. Große Entbündelung wird ehrlich als 13 gezeichnete und zusätzliche nicht gezeichnete Materialien ausgewiesen. Kein JavaScriptfehler oder automatischer Request offline. Das Urteil gilt dem Materialstand; die spätere Quellenvermerk-Integration wird getrennt geprüft.

**Eigene Schlussprüfung der Quellenvermerk-Integration:** Atlas erzeugte alle **1.450 DE/EN-Vermerke** und durchlief im tatsächlichen Browser **alle 725 Auswahlkontexte**. Gruppe, ID, Beispielindex, Profil, Status und angezeigte Zusammenfassung stimmten mit dem kanonischen Datensatz überein. Alle drei Statuszahlen wurden unabhängig aus den Auswahlkontexten gezählt. Weitere **70 Ansichten** der sieben Vergleiche × DE/EN × fünf Breiten zeigten mit geöffneten Quellendetails keinen horizontalen Überlauf. Erfolgloses Suchen entfernt alten Vermerk und alte Hilfe. A/B-Notizen und Modellstand nach Sprachwechsel, getrennter Quellen-/Notizexport und leerer Papier-Rückweg bestanden. Tatsächliche Desktop- und mobile Darstellungen wurden angesehen. **0 JavaScriptfehler / 0 automatische Requests** offline mit vorhandenem Node 24, Chromium und Playwright, `page.setContent` ohne neuen Server. Zweimalige Erzeugung reproduzierte exakt den aktuellen HTML-SHA.

**Unabhängige Schlussprüfung der Vermerke:** Derselbe tatsächlich separate Sentinel erhielt den neuen begrenzten Auftrag …-05 auf einem eigenen sauberen QA-Worktree, exakt `8bc9766…` und aktuellem HTML-SHA `9e90304d…`. Urteil **PASS_WITH_LIMITS**, keine blockierenden Befunde. [Eigene Endmeldung und Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7581361543). Er prüfte unabhängig 725 Bindungen / 58 Profile / 102 Referenzeinträge, Dateinamen und Seitenbereiche, Oxford-Seitenversatz sowie die drei Statuszahlen. 113 tatsächliche Panelprüfungen, 40 geöffnete responsive Ansichten, Sprach-/Filter-/Variantenwechsel, gemischte Banken, leere Trefferliste, A/B-/Hilfszustand, Rückgängig/Reset/Papier und tatsächlicher TXT-Download bestanden. SVG-Proportionen und 243-Tausch wurden nach neuer Einbindung als Regression geprüft; die gesamte frühere Modellsuite wurde nicht unnötig wiederholt. Absichtlich verfälschte aktuelle Kontext-ID sowie eine fehlende Quellenbindung im tatsächlichen Erzeuger wurden erkannt; eine isolierte Schreibsperre blieb unberührt. Die erste Gegenproben-Fixture ließ notwendige erfasste Modelle weg und wurde deshalb verworfen; sie wurde durch die tatsächliche Erzeugung ersetzt, ohne ein Kriterium abzuschwächen oder einen Produktfehler zu behaupten. Wieder 0 JavaScriptfehler / automatische Requests offline und unveränderte alte JSON-Blöcke. Dieses Urteil betrifft Zuordnung, Darstellung und ausgewiesene Grenzen gegenüber dem Forschungsdatensatz, keine vollständige unabhängige Neulektüre aller Quellen.

D3 wurde zusätzlich im tatsächlichen Kontext auf eine mögliche Übertreibung geprüft: Der Quellenvermerk nennt das Strategie-Repertoire und Optimierungspotenzial; die Oberfläche verlangt weiterhin ausdrücklich positive Sprünge. Es wird nicht behauptet, dass Ausgleichen bereits als neuer Bedienweg umgesetzt sei. Eine optionale Formulierungspräzisierung wurde nicht zum Anlass für eine weitere Umbau-/Prüfrunde gemacht.

Die Quellenanalyse hält ihre gelesenen Seiten, Referenzversionen und Grenzen im Datensatz fest. Ein tatsächlich fehlerhaftes Ontario-Beispiel wurde von Scout gefunden und von Atlas zusätzlich auf der gerenderten PDF-Seite 101 geprüft: 692 − 687 ist 5; die Quelle überspringt 688 und nennt 4. Das fehlerhafte Beispiel wird nicht zum Lehrmuster. Eine Quellenempfehlung ist kein Beweis, dass die konkrete Oberfläche einem Kind bereits hilft.

**Weiter offen:** tatsächlicher iPad-/Safari-/Screenreader-Test und Lernerfolg mit einem Kind. Kein CI-Lauf oder vollständiger App-Test behauptet. Keine Änderung an App-Version, Produktsteuerung, Konten, Evaluationen, CI, Hosting oder Relay; kein Merge nach main und keine App-Veröffentlichung.

### Steuerung und Ablage

Arbeitsaufträge und eigene reale Rückgaben stehen im bestehenden Produkt-PR. Der feste Sammelstatus von PR #206 wird fortgeschrieben; seine historische Grenze bleibt unverändert. Der Anstoß an Agentarium Issue #2 wurde tatsächlich mit **GitHub 403** abgewiesen: `Commenting is disabled on issues with more than 2500 comments`. Weitere Monitorzustellung oder gerenderte Live-Anzeige wird nicht behauptet. Der Auftrag enthält keinen Infrastrukturumbau; es wurde kein neuer Meldeweg gebaut.

Alle Code-/Dokumentänderungen liegen im Produkt-Repo unter `docs`. Die drei zusätzlichen Worktrees für Entwicklung, Recherche und isolierte QA sind nach der abgeschlossenen Rückgabe entfernt. 26 überprüfte temporäre Prüf-/Auswertungsdateien wurden gelöscht; die Ergebnisse und Gegenfälle bleiben hier dokumentiert. Quellen-PDFs bleiben bereitgestellte Anhänge, keine Buchkopien im Repo. Historische Nachweise unten behalten ihre ursprüngliche Artefaktbindung. Produkt-main blieb im Schlussabgleich auf `43874bf2ec99beb4a04fd9cdc344bc865ea4c2bb`; die fünf vorgegebenen Konzept-/Auftragsdateien waren seit Beginn unverändert. Die tatsächlichen SHA256 der drei bereitgestellten PDFs wurden mit dem Quellenregister abgeglichen.

## Vorherige Prüfung: V10 · Einschätzungen eindeutig Bedienweg A oder B zuordnen

**Zweckfrage:** Peters Rückfrage „welche Variante ist gemeint (Bedienwege)?“ zeigt die fehlende Zuordnung der gemeinsamen Einschätzung. V10 behebt genau diese Unklarheit im unabhängigen Lernlabor; die frühere Antwort hatte die Änderung nur beschrieben, nicht ausgeführt.

Bei allen sieben Vergleichen stehen **direkt bei A und bei B jeweils eine eigene Einschätzung und eine eigene Notiz**. Getrennte Radiogruppen erlauben beispielsweise „A geeignet, B anderen Weg bevorzugen“. Die bisherige gemeinsame Einschätzung unter beiden Wegen entfällt. Gemeinsame Beobachtungen und Notizen bleiben ausdrücklich als solche beschriftet. Der Export nennt für beide Wege die konkrete Bedienbezeichnung, Einschätzung und Notiz einzeln. Bedienmodell-Reset löscht keine persönliche Einschätzung.

| Nachweis V10 | Ergebnis / Grenze |
|---|---|
| Ausgangsstand / Ausführender | `02ffe72b3d9ae7f260fae9440a0c61f8ab76cfec`, bestehender Draft PR #252. Tatsächlicher Bearbeiter und Prüfer Atlas/Codex `/root`, keine neue Delegation oder unabhängige Prüfung behauptet. |
| Auslieferungs-HTML | SHA256 `8516ca0be85ca58f2490c35b8d3bc48a7c32b9854024cb9f606cba5025c0b502`, **3.560.635 Byte**. |
| Normale Bedienung und Gegenfall | Alle sieben Vergleiche mit A=geeignet und B=anderen Weg bevorzugen bedient; unterschiedliche Notizen samt Sonderzeichen eingegeben. Beide Werte bleiben gleichzeitig erhalten. Keine gemeinsame Radiogruppe in den Vergleichsbeispielen; weiterhin zwei getrennte Felder direkt in den jeweiligen A/B-Panels. |
| Zustand / Export / Papier | Beide Einschätzungen und Notizen nach A-Reset, B-Reset, Sprachwechsel, Auswahlwechsel und Papier-Rückweg erhalten. DE/EN-Export mit sieben einzelnen A- und sieben B-Beurteilungen sowie allen zugehörigen Notizen geprüft. Gemeinsame Notizen bleiben separat. Papier enthält keine früheren Beurteilungen/Notizen. Neues Dokument beginnt unbewertet und ohne Notizen. |
| Bisherige andere Bereiche | Bestands- und Werkzeugbeispiele behalten ihre bisherigen eigenen Beurteilungen; dort erscheinen keine A/B-Felder. Bestands-, Alternativ- und Hilfsdaten sind jeweils **roh bytegleich zur V9**. |
| Darstellung / Laufzeit | **70 Ansichten:** sieben Vergleiche × DE/EN × 320/375/768/1024/1440 px, ohne horizontalen Überlauf. Tatsächliche Desktop-Darstellung von Atlas angesehen. **0 JavaScriptfehler / 0 automatische Requests** offline mit vorhandenem Chromium/Playwright und lokalen HTML-Bytes; kein Server aufgebaut. Ein Prüfskript-Locator traf zunächst beide vorgesehenen Hilfeknöpfe; nach präziser Auswahl bestand der Lauf. Das war kein Produktfehler und kein bestandener Erstlauf. |
| main / Umfang | Frisch geprüft `main@72632924f81d441ef5e608a6a34448ad18631eea`. Dort sind inzwischen Produkttexte geändert; der bewusst eingefrorene Laborbestand bleibt auf `b738edb…`, keine automatische Neu-Inventur oder Produktänderung. Die fünf vorgegebenen Konzept-/Auftragsdateien sind gegenüber dem vorherigen Abgleich unverändert. |
| Monitor / Autorität | Tatsächlicher neuer Anstoß [7288767213](https://github.com/pahlborn/agentarium/issues/2#issuecomment-7288767213). Ergebnis wird im selben Lauf zurückgegeben; keine rückwirkend erfundenen Agentenmeldungen. Kein Merge, keine App-Veröffentlichung und kein echter iPad-/Safari-Test. |

Syntax-, Wörterlisten- und Diffprüfung lokal; kein CI-Lauf oder pädagogischer Wirksamkeitsnachweis behauptet. Die bisherigen V8-/V9-Nachweise unten bleiben auf ihre exakten Artefakte begrenzt.

## Vorherige Prüfung: V9 · Auswahl erklären und Grade-3-Abdeckung abgrenzen

**Zweckfrage:** Peter kann die drei Auswahlbereiche und ihre Zahlen nicht sinnvoll einordnen und fragt nach der Abdeckung des bereitgestellten Grade-3-Buchs. Diese ausdrücklich beauftragte Orientierung wird im bestehenden Lernlabor ergänzt; keine Änderung an Big Quest.

- Kurze Auswahltexte **„Bedienwege · 7“**, **„BQ-Bestand · 177“**, **„Werkzeuge · 10“**; direkte Erklärung des ausgewählten Zwecks und aufklappbare gemeinsame Einordnung. Die Zahlen stehen nicht für „177 vorhanden plus 17 neu“. Die technische Bestandsauswahl heißt Aufgabengruppe, nicht pädagogische Familie.
- Direkt auf derselben Arbeitsfläche: **„Grade 3: Oxford bisher teilweise berücksichtigt“**. Das Mathematikbuch ist weder ein vollständiger Katalog aller Fächer noch bereits vollständig in Familien und Lernanforderungen des Labors übersetzt. Kein neuer Inhaltsbereich und keine neuen Buchaufgaben gebaut.
- Inhaltsverzeichnis der bereitgestellten PDF (PDF-Seite 4) nachgelesen: 32 Themen in zehn Units; dies ist keine Zahl von BQ-Quests oder pädagogischen Familien. Bisher gezielt herangezogene Buchstellen und Grenzen stehen im bestehenden Programmdokument. Die Inhaltsverzeichnisprüfung ist keine Vertiefungsprüfung aller Kapitel.

| Nachweis V9 | Ergebnis / Grenze |
|---|---|
| Ausgangsstand | Draft PR #252, `36947162019ba020ac0fd9a103f87133830be953`; Produkt-main frisch geprüft: `6efafa2be8d71c5dd7a07b2869c9e718cc046331`. Relevante Produkt- und fünf vorgegebene Konzept-/Auftragsdateien unverändert gegenüber dem letzten Abgleich. |
| Auslieferungs-HTML | SHA256 `9e8c688dfbe659155377a7da5d37f020a893b2ee64a66701a84ee0abdb786b2e`, **3.558.691 Byte**. |
| Tatsächlicher Ausführender | Atlas/Codex `/root`, ohne neue Delegation. Die unabhängige Argus-Prüfung weiter unten gilt V8; keine neue unabhängige V9-Prüfung behauptet. |
| Gezielte Browserprüfung | Vorhandenes Chromium/Playwright, lokale HTML-Bytes mit `page.setContent`, offline. **30 Ansichten:** drei Auswahlbereiche × DE/EN × 320/375/768/1024/1440 px, jeweils mit geöffneten Erläuterungen. Passender Beschreibungstext, drei Einordnungen, Buchgrenze, beschriftete Verknüpfung und kein horizontaler Überlauf. Kurze Auswahltexte zusätzlich auf Platz für Text und Pfeil geprüft. |
| Erhaltene Inhalte | `stock-data`, `alternative-data` und `help-data` **roh bytegleich zur V8**; weiterhin 177 Gruppen, 708 Bestandsbeispiele, **725 Hilfen**, keine offenen Hilfspläne. Keine erneute fachliche Vollprüfung unveränderter Erklärschritte behauptet. |
| Zustand und Rückwege | D3-Ergebnis eingegeben/geprüft, Hilfe weitergeschaltet und Notiz erfasst; Auswahl durch alle drei Bereiche erhält den Zustand. Papier-Rückweg und TXT-Inhalt geprüft. Die neue Orientierung erscheint nicht auf dem leeren Papierblatt. |
| Sichtkontrolle / Korrektur | Zu lange Auswahltexte wurden in der Sichtkontrolle erkannt und gekürzt; DE-Desktop und EN bei 1024 px tatsächlich angesehen. Keine echte iPad-/Safari-Abnahme. |
| Laufgrenzen | **0 JavaScriptfehler / 0 automatische Netzwerkanfragen** im abschließenden Lauf. Erzeuger, Syntax-, Wörterlisten- und Diffprüfung lokal; kein CI-Erfolg behauptet, keine volle App-Testsuite für diese reine Labor-Textänderung. |
| Monitor | Tatsächlicher Anstoß [7280262277](https://github.com/pahlborn/agentarium/issues/2#issuecomment-7280262277), Zwischenstand [7280360311](https://github.com/pahlborn/agentarium/issues/2#issuecomment-7280360311). Anstoß aus dem Originalkommentar zurückgelesen. Veröffentlichung ist keine Beobachtung der Monitoranzeige; fehlende historische Meldungen nicht nachgebaut. Vollabruf aller Issue-2-Kommentare scheiterte mit `Transport closed`; gezielter aktueller Abruf via bestehendem GitHub-CLI gelang. Globaler semantischer Cursor bleibt unbekannt. |

Der aktuelle Auftrag ist die verständliche Orientierung und ehrliche Abgrenzung. **Ein vollständiger Buch-zu-Familien-Abgleich und seine Umsetzung sind noch offen.** Keine App-Änderung, kein Merge und keine Veröffentlichung. Kinderverständnis und Jahresabdeckung werden nicht aus UI-Prüfungen abgeleitet.

## Vorherige Prüfung: V8 · „Show me how“ vom 30.11.2026

**Zweckfrage:** Taugen familienbezogene Erklärmuster und ihre Visualisierung als verständliche Hilfe zur jeweils konkreten Aufgabe? Peter beauftragt alle Aufgaben des unabhängigen **Lernlabors**; Big Quest selbst wird nicht geändert. Eine vollständige technische Zuordnung ist ausdrücklich kein Nachweis des Verstehens bei einem Kind.

[HTML herunterladen/öffnen](../prototypen/lernaufgaben-ui-agnostisch.html) · [Erklärvertrag und Quellen](../konzept/bedienlabor-digitale-lernaufgaben.md) · [bestehender Draft PR #252](https://github.com/pahlborn/bis-school-app_src/pull/252)

### Ergebnis und Umfang

Alle **725 Aufgabenkontexte** besitzen „Show me how“: kurze, selbst gesteuerte Schritte mit Begründung und passender Darstellung; Zurück, Wiederholen, ausdrücklich angeforderte Lösungsschritte und eine eigene Beurteilung der Hilfe. Die Parameterisierung unterscheidet die konkrete Lernanforderung innerhalb einer Familie. Sprachwechsel, Antworten, persönliche Notizen, Export und Papierweg bleiben getrennt erhalten. Die technische Vollständigkeit ersetzt keine Erprobung mit einem Kind.

Der Umfang umfasst sieben gemeinsame Vergleichsaufgaben, 708 eingefrorene Bestandsvarianten und zehn weitere Bedienbeispiele, zusammen **725 Aufgabenkontexte**. Das ist der im Lernlabor aufgenommene Bestand; keine Behauptung, alle künftig möglichen Aufgabenformulierungen automatisch erklären zu können. Der Name bleibt Lernlabor. Eine Hilfe bleibt in derselben Ansicht bei der ausgewählten Aufgabe, ohne weitere Startseite oder App-Anbindung.

Mathematische Hilfen berücksichtigen Lernanforderung, Zahlenstruktur und Einheiten. Unterschiedliche Aufgaben desselben alten Literaturprofils können unterschiedliche Strategien brauchen: etwa Subtraktion gegenüber Gegenprobe, Mengenanteil gegenüber Bruchvergleich oder Punktefeld gegenüber Zahlenfolge. Andere Fächer erhalten fachbezogene Hilfen. Reine Wissensfragen werden als Begriffserklärung ausgewiesen, ohne eine logisch herleitbare Lösung vorzutäuschen.

### Exakte Revision und Beteiligte

| Gegenstand | Nachweis |
|---|---|
| Auslieferung | `8a6a60914e107022c33427cfc73708136c717f4043f4b5dc9cce2e04e2dbd565` |
| Dateigröße | 3.553.987 Byte |
| Code-Revision | [`eaa54c5ac8b69d5487a330fd6324457e008d1bad`](https://github.com/pahlborn/bis-school-app_src/commit/eaa54c5ac8b69d5487a330fd6324457e008d1bad), entspricht dem geprüften Entwicklerdelta `da79f59ba7aa6d74d101347762efb58e97fed439` |
| Ausgangsartefakt | V7 `83ead470473ef844e6692f9a8289aed0fb201660`, HTML-SHA `30cf30645865e1d1bfcc7a2faea5b5e6162c7254220a28398d026f6ba33cbf94` |
| Produkt-main | Beginn `a60a8e3dd47cbe90adc64ca7e5b337acccabfe66`, Schlussabgleich `5333740f90729459437d146018b3c1abb2cebbcc`; `index.html`, `src/module` und die fünf vorgegebenen Auftrags-/Konzeptdateien blieben unverändert. Die zwischenzeitlichen main-Änderungen betreffen andere Planungsdokumente. |
| Tatsächliche Umsetzung | Codex `dev_lernlabor_showme_20261130`: Mathengine, Darstellung, Erzeuger, HTML. Codex `dev_lernlabor_fachhilfen_20261130`: ausschließlich neues Fachhilfenmodul. Keine Claude-Ausführung behauptet. |
| Gegencheck | Atlas: Integration, eigene Browser-/Inhaltsprüfungen und kohärente Dokumentation. Tatsächlicher unabhängiger Codex-Argus `argus_lernlabor_help_20261130`: Fachmodul, Mathematik/Renderer/Erzeuger und exakt begrenzte Delta-Nachprüfungen. |

### Erste Probe vor dem Vollausbau

Atlas sah die tatsächlichen D3-Bildschirmbilder bei **1280×800 und 768×1024**: ein kurzer Handlungssatz, ein einzelner +10-Sprung von24 nach34, passende Erklärung und selbst gesteuerte weitere Schritte. Eigene Browserklicks bestätigten außerdem600/420/? als Ganzes-Teile-Hilfe und `unhappy` als Wortbausteinaufgabe. Diese Zwischenprobe war keine Freigabe für einen Merge und keine Nutzerabnahme.

Zusätzliche eigene Zahlenfälle mit der reinen Erzeugungsfunktion:24+18 ergibt Zerlegung10/8;52−19 Ausgleich−20/+1;503−498 Ergänzen+2/+3. Die Gegenfälle19−19 und29−29 führen nach Korrektur der Einsatzbedingung zu keinen negativen Zwischenwerten. Der Zahlenstrahl behält über die Schritte denselben Bereich. Eine erste mobile Probe des Prüfskripts wartete erfolglos auf die zugeklappte Auswahl; nach Korrektur des Bedienwegs bestand die Gegenprobe. Daraus wird kein Produktfehler und kein bestandener Erstlauf erfunden.

### Abschließende Prüfung

Die erste unabhängige Prüfung fiel ausdrücklich **durch**. Ihre Ergebnisse werden nicht durch technische Abdeckungszahlen ersetzt:

| Prüfrevision | Ergebnis und Folge |
|---|---|
| Argus Fachmodul `ca9938856f665bad2728234d48f6c56dd082b0b3` | **FAIL:** Kontextwörter wählten teils die falsche Lernanforderung; direkte DE/EN-Tokenpaare wurden zerlegt; allgemeine Metasprache bot keinen konkreten nächsten Schritt. |
| Argus Fachdelta `9440b3c483baeded3d3938e0e994288c7d061f94` | **PASS_WITH_NOTES:** sieben benannte Fehlzuordnungen korrigiert; eigene Erzeugung/Strukturprüfung aller 371 Kontexte/1484 Schritte, gezielte semantische Gegenfälle, 116 auf alte Metasprache geprüfte Knowledge-Kontexte und vier tatsächliche Chromium-Sprachansichten. Bekannte Quellfehler nicht neu gelehrt. Kindertest weiterhin offen. |
| Argus Math/Shell/Erzeuger `7e353bf79d75895a891ad3fa0aeb61d9c1884df1` | **FAIL:** unvollständiger Sachaufgabenweg, falsche Neuland-Gruppen durch 2×2-Standard, Zahlenvergleich als Zerlegung der richtigen Antwort, ungültige SVG-Farben sowie vollständiges Zielbild bereits im ersten Hinweis bei Bildauswahl. |
| Atlas Browser-Gegencheck des kombinierten HTML `88ae446ff9d7b5ba939035f363ad5da9704127af41bee766a62dac6a862159d4` | Sprach-, Papier- und Exportzustand bestanden. Durchlauf aller Kontexte meldete ein leeres Erstmodell bei `numbers:generator:oddEven/0` mit 0 Einern. Die ungültigen Farb-Literale wurden zusätzlich im Quelltext bestätigt. Dieser Stand ist **nicht** die freigegebene Auslieferung. |

Die mathematischen Gegenfälle des ersten Reviews: `wordprob:generator:subtract4Q/0` überspringt −680; `wordprob:foundation:wordprobBaseQ:1/0` behandelt eine bereits gelöste Gegenprobe als Weg zum fehlenden Teil; `times:foundation:neuland/1` und `/2` zeigen vier statt sechs/acht; `numbers:generator:placeValue/3` zeigt nur die richtige kleinste Zahl statt des Vergleichs; `clockPick/0` und `legacy/0` zeigen das vollständige gesuchte Bild vor den erklärenden Schritten. Argus sah schwarze Ganzes-Teile-Flächen mit schwarzer Zahl sowie nicht gezeichnete Uhrzeiger tatsächlich in Chromium. Ursache der ungültigen Farbwerte war eine zu breit angewandte Lesbarkeitsnormalisierung in der Umsetzung, kein Geräteproblem.

Der gebündelte Mathdelta `fabfadb42b07649d2cc78fba9d81dfedc05b23de` schloss M1, M2, M4 und M5 sowie die Null-Einer-Darstellung. Persönliche Alternativnotizen bleiben nun wie vorhandene Hilfe-/Aufgabennotizen bei Legacy-Reset erhalten; neue Exportlabels sind lokalisiert. Argus bestätigte dies mit eigenen Gegenfällen und echten Komponentenansichten. **M3 blieb zunächst offen:** Zwei nach Hundertern verbleibende Kandidaten wurden noch nicht an den Zehnern weiterverglichen. Die vorhandene Hilfe war damit verbessert, aber noch nicht vollständig.

Die gezielte dritte Umsetzung desselben M3-Falls `da79f59ba7aa6d74d101347762efb58e97fed439` schließt den Gleichstand auf: **4415/4088/4105/4095 → Hunderter lassen 4088/4095 übrig → Zehner 8 < 9 → 4088**. Argus prüfte dies anhand Code, Plandaten und Chromium; die vorherige Fassung scheitert an derselben Gegenprobe. Neun Nachbarn einschließlich größter/kleinster Zahl, unterschiedlicher Gleichstände und vollständiger Gleichheit bestehen. Genau sieben Vergleichspläne änderten sich, 718 andere blieben identisch. Der konkrete Fall bestand innerhalb der Drei-Versuche-Grenze; kein vierter Versuch wurde begonnen.

**Unabhängiges Gesamtverdikt im geprüften Umfang: PASS_WITH_NOTES / RA_AGREED.** Keine Merge-, Veröffentlichungs-, Geräte- oder Kinderabnahme daraus ableiten.

### Atlas: Endlauf auf den Auslieferungsbytes

Alle folgenden abschließenden Zahlen gelten exakt dem oben genannten HTML-SHA `8a6a6091…`, nicht nur einem Zwischenstand. Vorhandenes Playwright und systemisches Chromium 156.0.8078.79; Laden der lokalen Bytes mit `page.setContent`, kein neuer Server. Netzwerk deaktiviert. Native Klick-/Eingabeproben werden durch programmgesteuerte DOM-Ereignisschleifen ergänzt; diese sind keine manuelle Geräteprüfung tausender Aufgaben.

| Prüfung | Tatsächlich ausgeführt / Ergebnis |
|---|---|
| Vollständige Hilfe | **725/725 Kontexte**, keine offenen Pläne; **2866 sichtbare Erklärschritte** im Browser durchlaufen. Strategie/Kontext, Schrittwechsel, vorhandenes Modell, endliche Werte und gültige HEX-Farbwerte geprüft; keine ungewollte Änderung an Antworten/Modellen/Reviews. |
| Bilinguale Modelle | Alle **5732 DE/EN-Renderer-Ausgaben** zusätzlich direkt mit `renderHelpVisual` erzeugt: nicht leer, keine NaN-/undefined-/Infinity-Ausgabe, gültige SVG-HEX-Werte. Titel, Text und Warum je Schritt zweisprachig vorhanden; kein erster Schritt als vollständige Lösungsanzeige markiert. |
| Orientierung und Responsive | Der geschlossene D3-Einstieg zeigt gemeinsame Aufgabe, Empfehlung und Kernkontrollen bei **1280×800 und 768×1024**. **110 Hilfeansichten** aus elf repräsentativen Kontexten × DE/EN × 320/375/768/1024/1440 px ohne horizontalen Überlauf. Weitere **70** Ansichten der sieben unveränderten A/B-Aufgaben ebenfalls bestanden. |
| Bestehende Aufgaben | Sieben A/B-Paare weiterhin richtig bedienbar; alle **708 Bestandsvarianten** mit leerer und richtiger Antwort geprüft: 603 Auswahl-, 89 Zahlen- und 16 Reihenfolgeaufgaben. Alle 177 Gruppen mit Status 154 vorhanden / 21 Vorschau / 2 Archiv erreichbar. |
| Weitere Bedienbeispiele | Alle zehn erfolgreich bedient, einschließlich Tastaturskizze und realer Messung. Freie Skizze/Messung werden nur zur Besprechung bereit gemeldet, nicht als mathematisch richtig benotet. |
| Persönlicher Zustand | Hilfe-Schritt, Öffnung, Nutzung, Einschätzung und Notiz über Sprach-/Auswahl-/Papierwechsel erhalten; Antworten getrennt. Legacy-Reset erhält Aufgaben-, Hilfe- und Alternativnotizen/Urteile. Suche ohne Treffer zeigt keine alte Hilfe mehr; Rückkehr erhält den Stand. Neues Dokument beginnt leer. |
| Export und Papier | Ausdrücklichen TXT-Download ausgelöst und Inhalt geprüft, einschließlich getrennter Hilfe-/Alternativnotizen. **15 PDF-Proben**: sieben Vergleichsaufgaben in DE/EN und direkter Druck bei geöffneter Hilfe. Alle mit Textinhalt; keine persönlichen Notizen oder früheren Hilfsantworten auf dem leeren Blatt. |
| Touch / tatsächliche Bilder | D3-Hilfe mit emuliertem Touch geöffnet und weitergeschaltet. Atlas sah tatsächliche Desktop-/768er-Einstiege sowie Ganzes-Teile-Balken, leere erste Auswahl-Uhr, Null-Einer-Modell und den entscheidenden Zehnervergleich. Kein echter iPad-/Safari-Test. |
| Laufzeit | In den abschließenden Browserläufen **0 JavaScriptfehler, 0 automatische Netzwerkanfragen** offline. Kein CI-Lauf oder reales Gerätetestergebnis erfunden. |
| Erzeugung und Quelldaten | Zweimalige Erzeugung mit `node docs/prototypen/bedienlabor-bestand-erzeugen.mjs` reproduziert exakt den Auslieferungs-SHA. `stock-data` und `alternative-data` roh bytegleich zu `83ead470…`. Aktive Wörterliste ohne Treffer; `git diff --check` ohne Befund. |

Der frühere vollständig funktionale Browserlauf auf `c04c8aa…` konnte den fachlich unvollständigen Gleichstandsvergleich nicht ersetzen. Deshalb wurde nach dem gezielten M3-Delta der vollständige Endlauf auf den neuen Bytes wiederholt. Die unabhängigen semantischen Prüfungen und die technische Vollständigkeit bleiben getrennte Nachweise.

Reproduktionszugänge sind der deterministische Erzeuger, die reine Plan-/Modellfunktion sowie `window.BQ_LAB_COMPARISON.data.help` und `getState()`. Die Browserprüfung öffnet pro Schlüssel `group/family/variant` die Hilfe, durchläuft alle Schritte und vergleicht den Antwortzustand davor/danach; gesonderte Eingabeproben prüfen Sprache, Notizen, Reset, Download und Papier. Die gezielten Gegenfälle und ihre Revisionsbezüge sind oben festgehalten. Temporäre Prüfskripte/-bilder sind keine zweite gepflegte Programmquelle.

### Fachliche Grenzen und unveränderte Originale

Beim Erarbeiten der Hilfen wurden vorhandene Quellgrenzen sichtbar. Originaldaten bleiben unverändert; die neue Erklärung übernimmt die problematischen Begründungen nicht:

- `forces:bank:SCI/15`, `CHAMP_MC/7`, `SCI_READ/1` und `team:bank:TEAM_MC/1`: Wiederholungen und vergleichbare Messbedingungen helfen beim Prüfen. Werte dürfen nicht so lange geändert werden, bis Einigkeit entsteht; gleiche Ergebnisse beweisen nicht den Ausschluss von Zufall.
- `anleitung:generator:zusammenQ:ZUSAMMEN/1–7`: Die alte Begründung wiederholt unabhängig vom tatsächlichen Wort die Kurbel. Die neue Hilfe bezieht Wortbau und Artikel auf die tatsächlichen Originalteile.
- `examples:bank:HYPO/9`: Der Ausgangssatz enthält „gravity pulls harder“. Die neue Hilfe stellt klar, dass eine steilere Rampe die Schwerkraft selbst nicht stärker macht.

Dies sind dokumentierte Befunde im unveränderten Ausgangsmaterial, keine ausgeführten Big-Quest-Fehlerbehebungen.

Die Hilfen sind eigene Entwürfe auf Grundlage der im Programmdokument genannten Quellen. Keine Lernwirksamkeitsstudie und kein echter Kindertest, kein neuer iPad-/Safari- oder Screenreader-Nachweis. Die Prüfung unterscheidet Struktur-/Bedienabdeckung von tatsächlich betrachteten fachlichen Fällen. Ungeprüfte Varianten oder Inhalte werden nicht pauschal als pädagogisch abgenommen bezeichnet.

### Umfang und Ablage

Nur das unabhängige Lernlabor, seine Erzeugungs-/Darstellungsquellen und zugehörige Dokumentation. Kein Produktcode, keine App-Version, keine Evaluation oder Lernstandssteuerung, keine Kontodaten, CI-, Hosting- oder Relayänderung. Kein Merge und keine App-Veröffentlichung. Beide auf Basis `83ead470…` angelegten Arbeitskopien sind nach Integration und abgeschlossener Prüfung gelöscht: `/workspace/work/bq-lernlabor-showme-dev-20261130` und `/workspace/work/bq-lernlabor-fachhilfen-dev-20261130`. Die integrierten Quellen und dieser Bericht bleiben ausschließlich im Produkt-Repo; keine Agentarium-/Archivkopie.

---

## Frühere Prüfstände (historisch)

<details>
<summary>Nachweise V1 bis V7 öffnen</summary>


Die folgenden V7- und älteren Nachweise gelten ihren ausdrücklich bezeichneten Revisionen. Aktuelle Bedienung und Grenzen stehen oben und im kanonischen Programmdokument.

### Lernaufgaben vergleichen · aktueller Stand und Prüfnachweise

#### Aktuell: V7 vom 30.11.2026

**Zweckfrage:** Kann man an derselben Aufgabe unmittelbar erkennen und ausprobieren, was zwei unterschiedliche Bedienungen sichtbar machen, und die Empfehlung verstehen, ohne zwischen Unterseiten zu springen?

Peter kritisierte an V6 die unübersichtliche Erweiterung und zwei gleiche Rechenwegformulare. V7 ersetzt die vier konkurrierenden Oberflächen durch **eine gemeinsame Arbeitsfläche**. Die früheren Softwareprüfungen belegen Funktionen; sie sind keine Nutzerabnahme des Aufbaus. Peter hat V7 noch nicht beurteilt.

[Bedienlabor herunterladen/öffnen](../prototypen/lernaufgaben-ui-agnostisch.html) · [Fachliche Regeln, Empfehlungen und Quellen](../konzept/bedienlabor-digitale-lernaufgaben.md) · [PR #252](https://github.com/pahlborn/bis-school-app_src/pull/252)

##### Aufbau und erhaltene Inhalte

- Ein fester Auswahlbereich enthält sieben Vergleichsbeispiele, alle **177 vorhandenen Bestandsgruppen mit 708 Varianten** und die zehn weiteren Bedienbeispiele. Auf kleinen Bildschirmen lässt sich die Auswahl ein-/ausklappen.
- Der Einstieg ist **24 + 18**: A nimmt das Ergebnis auf; B baut eigene Sprünge auf einem sichtbaren Zahlenstrahl auf. Es sind verschiedene Bedienungen derselben Rechnung. B verlangt zusätzlich eine Zerlegung in mindestens zwei positive Sprünge; die Leistungsanteile sind deshalb nicht automatisch gleichwertig.
- Die kurze Empfehlung steht direkt bei der Aufgabe. Quellen, ausführliche Begründung und Programmvertrag sind in derselben Ansicht aufklappbar. Es gibt keine zusätzliche Startseite, Arbeitskartenunterseite oder versteckte alte Laufzeit.
- Die übrigen Vergleiche betreffen Stellenwerttausch, gekoppelte Uhrzeiger, Wortbausteine mit Bedeutung, Textmarkierungen, Diagrammskalen und einen ausdrücklich synthetischen Modellvergleich.
- Vorhandene Bestandsfragen behalten ihre Antwortarten `mc`, `type`, `order` und ihren Status. Die sieben kuratierten Werkzeuge werden nicht als Abdeckung aller Familien ausgegeben. Literaturvorschläge zu Bestands-/Bedienbeispielen bleiben als Vorschläge mit eigenen Notizen und Quellen erreichbar; alle 56 vorhandenen Profile sind zugänglich.
- DE/EN, Korrigieren, eigene Einschätzungen und Notizen, ausdrücklicher TXT-Download und leere Papieraufträge bleiben erhalten. Notizen liegen nur im Arbeitsspeicher dieses geöffneten Dokuments. Erneutes Öffnen beginnt leer.

##### Exakt geprüfter Stand

| Gegenstand | Stand |
|---|---|
| Ausgelieferter HTML-SHA-256 | `30cf30645865e1d1bfcc7a2faea5b5e6162c7254220a28398d026f6ba33cbf94` |
| Ausgelieferte HTML-Größe | 1.463.465 Byte |
| Code-Revision | [`61ffed545539875f16f3dab83540c06f541070c3`](https://github.com/pahlborn/bis-school-app_src/commit/61ffed545539875f16f3dab83540c06f541070c3) |
| Vollständiger Funktionslauf | `89e8a2d345c41fe09be18455f776581854696056f7c8bb2304c5b9ed2d7231fc`, 1.463.243 Byte, übernommener Entwickler-Commit `5d560f0` / Original `acc355d60d85c043da6ac4dcd94b964cd6fec386` |
| Vergleichsbasis | PR #252, bisheriger V6-Kopf `612822c884f52882cceea7bf54cd84312a019f2f` |
| Produkt-main | `b2918285f3c9b0c98671997573c1247534014e20`; relevante Produktdateien gegenüber Inventurquelle `b738edb93371f70ea4d9bda86b20c0a4a1b50f48` unverändert |
| Beteiligte | Tatsächliche Codex-Entwicklungsvertretung `dev_digital_labor_v6_20261130`; Nova `nova_bedienlabor_orientation_20261130` las V6 und gerenderten DOM zur Orientierung; Atlas prüfte den fertigen Stand unabhängig von der Umsetzung. Keine Claude-Ausführung behauptet. |

Der vollständige Funktionslauf unten gilt dem ausdrücklich genannten SHA `89e8a2d…`. Danach wurden ausschließlich die deutschen/englischen D1-Aufgaben- und Grenztexte präzisiert: A prüft den Wert, B zusätzlich die übliche Bündelung. Ein struktureller Byte-/Datenvergleich bestätigt: außerhalb dieser vier Textfelder sind HTML, Laufzeit und sämtliche weiteren Daten unverändert. Die ausgelieferte Fassung `30cf3064…` wurde anschließend gezielt in DE/EN geöffnet: neue Erklärung sichtbar, ungebündelte Vorlage abgewiesen, gebündelte Darstellung akzeptiert, keine JavaScriptfehler. Der volle Lauf wird deshalb nicht fälschlich als für andere Bytes wiederholt ausgegeben. Dokumentations-Commits ändern das ausgelieferte HTML nicht.

##### Prüfung der Orientierung zuerst

Atlas hat die tatsächlich gerenderten Bildschirmbilder des vollständig funktionsgeprüften HTML bei **1280×800 und 768×1024** angesehen. Gemeinsame Rechnung, Empfehlung und Kernkontrollen beider Bedienungen stehen innerhalb des jeweiligen Einstiegsbildschirms. Quellen-/Technikdetails sind zunächst geschlossen. Bei der ersten Zwischenprobe lag die Empfehlung zu weit unten; dies wurde vor der weiteren Integration korrigiert.

Der Einstieg enthält ein Ergebnisfeld und einen tatsächlich veränderbaren Zahlenstrahl. Die doppelte Rechenwegmaske und die vier früheren Oberflächen sind aus dem generierten HTML entfernt. Die Programmquelle erzeugt das Dokument vollständig aus Daten und einer Laufzeit; sie hängt keine weitere Oberfläche an ein altes Dokument an.

**Grenze:** Diese Beobachtung bestätigt die sichtbare Anordnung und Bedienbarkeit. Ob Peter sie verständlich findet, kann nur seine Rückmeldung beantworten.

##### Unabhängige lokale Softwareprüfung durch Atlas

Vorhandenes Playwright und systemisches Chromium wurden verwendet; die exakten HTML-Bytes wurden ohne Server mit `page.setContent` geladen. Netzwerk war deaktiviert. Prüfhandlungen liefen über sichtbare Eingaben und DOM-Ereignisse, nicht über veränderte Modellzustände. Die vollständige Katalogschleife löste dieselben Auswahl-/Antwort-/Prüfereignisse programmgesteuert aus; sie ist keine manuelle Geräteprüfung von 708 Aufgaben.

| Prüfung | Tatsächlich beobachtet |
|---|---|
| Sieben A/B-Paare | Alle sieben mit passenden Antworten bedient. D3 zusätzlich leer, falsch, negative/gebrochene/zu große Sprünge; ein Sprung um 18 abgewiesen, 10+8 akzeptiert, Rücknahme möglich. D1 tauscht `[2,3,13]` zu `[2,4,3]`; D2 erreicht 3:35; D4 bildet `unhappiness` mit Bedeutung; D5 weist zusätzlichen unbelegten Satz ab; D6 verlangt verschiedene Skalen; D7 akzeptiert den durchgeführten Vergleich auch bei unzutreffenden Vorhersagen. |
| Vollständiger Bestand | **708/708** Varianten mit leerer und richtiger Prüfung bedient: 603 Auswahl-, 89 Zahlen- und 16 Reihenfolgeaufgaben. Alle 177 Gruppen erreichbar: 154 vorhanden, 21 Vorschau, 2 Archiv. Kein leerer Fall wurde als richtig gewertet. |
| Daten erhalten | `stock-data` und `alternative-data` sind gegenüber V6 **byte-identisch**. Bestehende Fragen, Profilzuordnungen und Quellen wurden nicht durch neue Beispielwerte ersetzt. |
| Auswahl, Notizen, Reviews | Statusfilter einschließlich zweier Archivgruppen; erfolglose Suche mit leerer Trefferliste; Rückkehr zu allen 177. Antworten, eigene Notizen und alternative Einschätzungen getrennt je Familie/Variante. Gruppen-, Sprach- und Papierwechsel erhalten den Stand. |
| Zehn weitere Bedienbeispiele | Alle zehn erfolgreich bedient: Bildwahl, Zahl, Bruchpunkt, Gerade/Ungerade-Zuordnung, Bruchfläche, Balken, freie Skizze, reale Messung, Textwahl, Reihenfolge. Skizze und reale Messung melden nur Besprechungsbereitschaft, keine mathematische Richtigwertung. Skizze zusätzlich per Tastatur ausgeführt. |
| Responsive Darstellung | **70 Ansichten**: sieben Vergleiche × DE/EN × 320/375/768/1024/1440 px, kein horizontaler Überlauf. Default D3 bei 1280×800 und 768×1024 mit sichtbarer Empfehlung und Kernkontrollen beider Varianten. |
| Papier | **14 PDF-Proben** für sieben Vergleiche in DE/EN erzeugt und Textinhalt geprüft. Keine eigenen Notizen oder vorherigen Antworten auf den leeren Blättern. Papier-Rückweg erhält digitale Bearbeitung. |
| Export | Ausdrücklichen Download ausgelöst; lesbare Aufgabe, Kontext, Bearbeitung, Empfehlung/Quellen und eigene Notizen enthalten. Getrennte Notizen zu zwei Bestandsvarianten und einer Literaturalternative erhalten; auch V5-Anregungsnotiz eines weiteren Bedienbeispiels enthalten. |
| Neustart und Touchprobe | Neu geladenes Dokument ohne vorherige Antworten. D3-Sprung in emulierter Touchumgebung tatsächlich über `tap` ergänzt. |
| Laufzeit | **0 JavaScriptfehler, 0 automatische Netzwerkanfragen** in beiden abschließenden Prüfläufen. |

Die Entwicklungsvertretung führte zusätzlich eigene gezielte Bedienproben der sieben Vergleiche, drei Bestandsantwortarten und zehn weiteren Beispiele aus. Der Hauptnachweis oben ist Atlas' eigener Gegencheck des finalen HTML. Ein erster Prüfskriptselektor öffnete irrtümlich die Studio- statt der Literaturdetails und lief beim Notizfeld in einen Timeout; der Selektor wurde korrigiert. Das war ein Prüfskriptfehler, kein verschwiegenes bestandenes Ergebnis.

##### Erzeugung, Begriffe und Umfang

`node docs/prototypen/bedienlabor-bestand-erzeugen.mjs` muss die festgehaltenen Bytes reproduzieren; Erzeuger und aktive Wörterliste prüfen den Inventarumfang und geschützte Begriffe. Zweimalige Erzeugung der Auslieferungsfassung: identischer SHA `30cf3064…`, 177/708, 25 Quests, sieben Fächer, drei Studios, 15 redaktionell neutralisierte Beispiele. Aktive Wörterliste im erzeugten HTML ohne Treffer. `git diff --check` ohne Befund.

Es wurden nur die unabhängige Entwurfsdatei, ihre Generator-/Darstellungsquellen und zugehörige Dokumentation geändert. Kein Produktcode, keine App-Version, keine Aufgabensteuerung, Evaluation oder Kontodaten; keine CI-/Hosting-/Relayänderung. Kein Merge und keine App-Veröffentlichung.

##### Verbleibende Grenzen

Kein echter iPad-/Safari-Test, keine Screenreader-Abnahme, kein physischer Ausdruck und keine Lernwirksamkeitsstudie. Die Touchprobe ist Browseremulation. Keine Produktionsintegration und keine fachübergreifende Kompetenzmessung beschlossen. Die vorhandenen Quellen stützen Gestaltungsentscheidungen; sie belegen keine pauschale digitale Überlegenheit.

---

#### Historische Stände V1–V6

Die folgenden Abschnitte dokumentieren frühere, jeweils bezeichnete Dateien und Prüfungen. Darin genannte Navigationen, Knöpfe und Empfehlungen beschreiben die damalige Revision, nicht die aktuelle Oberfläche. Die maßgebliche aktuelle Anleitung und Grenzen stehen oben; fachlicher Vertrag und Quellen sind im verlinkten Programmdokument gebündelt.

#### Prüfung des ersten Stands (V1, acht Beispiele)

**Historischer, fest geprüfter HTML-Stand:** `469dae2ce3ca1fedcb7854e6bc993dba3a3cd957`, Datei-SHA-256 `168308169310053423faa22f089e25f9e16c45ba6a427dea06e9e2c3a657dfbb`, 54.012 Byte. Berichtskopf dieses ersten Stands: `c076551eb60787d0d19dc6a1a33d5147736d4bee`. Die folgenden Zahlen gelten dieser V1; die spätere Erweiterung erhält eigene Ergebnisse.

Atlas prüfte selbst mit vorhandenem Playwright und systemischem **Chromium 156.0.8078.79**. Ergebnis: **58 gezielte Prüfungen bestanden**, einschließlich einer emulierten Touchprobe, sowie **80 Ansichten** aus 8 Typen × DE/EN × 320/375/768/1024/1440 px ohne horizontalen Überlauf und mit mindestens 44 × 44 px großen sichtbaren Schaltflächen. **0 JavaScriptfehler, 0 Netzwerkanfragen** im abschließenden Lauf bei deaktiviertem Netzwerk.

| Prüfung | Tatsächlich beobachtet |
|---|---|
| Leere, falsche und korrigierte Antworten | Alle acht leeren Typen ohne Richtigmeldung; richtige Fälle für die sechs automatisch prüfbaren Typen; gezielte falsche Auswahl, Zahl, Bruchfläche und Zuordnung abgewiesen. |
| Touch und Tastatur | Bildwahl mit Leertaste, Zahlentastatur/Enter, Zahlenstrahl mit Pfeiltasten und emuliertem Antippen, korrigierbare Zuordnung, Diagrammgrenzen, Freihandzeichnung und verbundene Tastaturpunkte samt Rückgängig/Leeren. |
| Zeichnung und reale Handlung | Eingaben werden zur Besprechung bereitgestellt; es erscheint keine automatische Behauptung mathematischer Richtigkeit. |
| Sprachwechsel und Export | Zahl, Skizze, Messung, Entscheidung und Notiz bleiben erhalten; TXT-Download enthält alle acht Typen und die Testnotiz einschließlich Sonderzeichen. Ein neues Dokument startet ohne Markierungen. |
| Papier | Acht separate PDF-Druckproben, jeweils eine A4-Seite. Keine Prüfnotiz, Bewertungsspalte, vorige Skizze oder zuvor eingegebene Mess-/Antworttexte; Zahlenstrahl ohne Antwortpunkt. |
| Produktgrenze | Ausschließlich die neue HTML-Datei und dieser Bericht. Keine BQ-Skripte, externen Ressourcen oder dauerhaften Speicherzugriffe im Mock; keine Änderungen an vorhandenen Produktdateien, Version oder Workflows. |

Zwei konkrete Darstellungsbefunde wurden vor Abschluss korrigiert: SVG-Koordinaten berücksichtigen jetzt das tatsächliche Bildschirm-/SVG-Verhältnis; der rechte Zahlenstrahl-Endpunkt ergab vorher bei breiter Ansicht 7/8 statt 1. Zwei Schrittknöpfe waren bei 320 px knapp schmaler als 44 px; ihre Mindestbreite wurde ergänzt, ohne die Prüfung zu lockern. Die abschließende Probe lief mit diesen Korrekturen.

**Prüfgrenzen:** Der direkte `file://`-Aufruf wird in dieser verwalteten Browserumgebung mit `ERR_BLOCKED_BY_ADMINISTRATOR` gesperrt. Dafür wurden weder Richtlinien umgangen noch neue Browser installiert. Die Browserprüfungen luden dieselben HTML-Dateibytes mit `page.setContent` in einen leeren Browserkontext; erneutes Öffnen wurde mit einem neuen Dokumentkontext geprüft. Eine tatsächliche direkte Dateiöffnung bei Peter, echte iPad-/Safari-Bedienung, Screenreader-Abnahme und Lernwirksamkeit bleiben ungeprüft. Die Papierproben sind Browser-PDFs, keine echten Ausdrucke. Es gibt keinen behaupteten CI- oder Gerätelauf.

Es wurde keine volle BQ-Testsuite als Ersatz für die Prüfung des unabhängigen Mockups ausgeführt. Keine neuen Abhängigkeiten, Workflows, Server oder Hostingkonfiguration wurden eingerichtet. Die Wörterliste hat im HTML keinen wörtlichen Treffer; Diff/Dateiumfang werden vor der PR geprüft.

#### Erweiterung: Familien und vorhandene Bedienformen (V2)

Peter bittet anschließend, passende Aufgabenfamilien je Bedienform zu zeigen und vorhandene BQ-Bedienformen einzubeziehen. Atlas hat dafür erneut den Produktstand `main@81b5a96e0075f12890cda3638ce96ac542e9ebda` und den genauen PR-252-Kopf geprüft. Es geht weiterhin nur um den unabhängigen Entwurf.

##### Was im BQ-Aufgabenablauf bereits implementiert ist

Der normale Renderer unterstützt drei Antwortarten: **Auswahl** mit Text- oder Bild/HTML-Antworten, **Zahleneingabe** und **Reihenfolge durch aufeinanderfolgendes Antippen**. Belege: `index.html:1239–1258`, `:2662–2694`, `:3024–3038`. Die Zifferntastatur nimmt dort bis zu vier Ziffern auf. Die Papierdarstellung bildet diese Arten als Auswahl, Antwortzeile oder Nummerierung ab (`index.html:3648–3651`). Das ist ein statischer Codeabgleich des Aufgabenablaufs, kein Audit sämtlicher Konten-, Einstellungs- oder Erwachsenenformulare und kein Nachweis einer installierten Fassung.

V1 zeigte Bildauswahl und Zahleneingabe. Ein eigenes Textauswahl- und Reihenfolgenbeispiel fehlten; diese sind in V2 ergänzt. Damit sind die drei vorhandenen Antwortarten des normalen BQ-Aufgabenablaufs als repräsentative Beispiele einbezogen. Es ist kein identischer Nachbau aller Eingabegrenzen, Hilfen und Bewertungsabläufe von BQ. Gruppen-Zuordnung ist eine andere Bedienung als Reihenfolge. Eine vorhandene Grafik ist ebenfalls kein Beleg für ein interaktiv veränderbares Diagramm oder einen beweglichen Zahlenstrahlpunkt.

##### Familien und Bedienformen getrennt beurteilen

Die angezeigten Familien sind fachliche **Beispiele**, kein vollständiger Katalog aller BQ-Aufgaben oder ein neuer Lehrplan. Die Kennzeichnung hat zwei Ebenen: Ist die **Bedienform** in BQ vorhanden? Und ist die **fachliche Familie** vorhanden, nur freischaltbare Vorschau, verwandt mit anderer Bedienung oder ein neuer Vorschlag? „Verwandt“ behauptet ausdrücklich keine Gleichwertigkeit der geforderten Handlung.

Die folgenden Primärquellen beziehen sich auf denselben Main-Commit. `I` bezeichnet `index.html`, `Z` `src/module/zahlenfragen.mjs`, `R` `src/module/rundungsfragen.mjs`.

| Bedienform im Entwurf | Codeabgleich und passende fachliche Beispiele |
|---|---|
| Bild auswählen | Bedienform vorhanden. Passendes Uhrbild wählen ist regulär belegt (`Z:45–54`, `I:1305`). Bruchanteile erkennen ist Vorschau (`Z:331–338`, `I:1726,2140`), dort allerdings Balken im Fragetext mit **Textantworten**; das Bruchbild-Auswahlbeispiel des Mockups ist eine neue Darstellungsvariante. |
| Zahl eingeben | Bedienform vorhanden. Fehlenden Summanden finden (`I:1437–1439`), Rest-/zweischrittige Sachaufgaben (`I:1490–1505`) und Strichlisten zählen (`I:1669`) sind regulär; Malfakten und Bruchteil einer Menge sind Vorschau (`I:1694–1726,2139–2140`). |
| Punkt platzieren | Neue Bedienform. Ganze Zahlen oder Brüche selbst platzieren sind Vorschläge. Zahlenstrahlsprünge ablesen ist verwandt, aber in BQ als Auswahlantwort umgesetzt (`Z:65–73`). |
| Gruppen zuordnen | Neue Bedienform. Gerade/ungerade unterscheiden ist regulär als einzelne Auswahlfrage belegt (`Z:122–127`); mehrere Zahlen in Gruppen einteilen ist eine andere Handlung. Formen nach Eigenschaften oder in zwei Merkmalen sortieren sind Vorschläge. |
| Fläche aufbauen | Neue Bedienform. Bruchteile selbst färben, Flächen zusammensetzen und Symmetriebilder ergänzen sind Vorschläge. Der vorhandene Vorschau-Balken wird abgelesen (`Z:331–338`), nicht vom Kind eingefärbt. |
| Balken bauen | Neue Bedienform. Daten aus Tabelle oder eigener Erhebung darstellen sind Vorschläge. Vorgegebene Balken, Skalen und Linien lesen ist regulär vorhanden (`Z:172–216`, `I:1403,2146`), kein Diagrammeditor. |
| Skizze zeichnen | Neue Bildschirmbedienung. Formen, Symmetrien und Netze selbst darstellen sind Vorschläge. Vorhandene freie Papierfelder für Rechenweg/Erklärung (`I:3623,3651–3674`) sind Arbeitsraum, keine automatisch bewertete Zeichenfamilie. |
| Messen und erklären | Die reale Handlung mit eigener Erfassung und Erklärung ist ein Vorschlag. Einheiten wählen oder eine vorgegebene Linealmarke ablesen ist regulär vorhanden (`Z:138–169`), aber belegt kein reales Anlegen und Messen. |
| Text auswählen | Bedienform vorhanden. Stellenwert (`Z:76–119`), gerade/ungerade (`Z:122–127`), Runden (`R:36–62,117–123`), Einheitenwahl (`Z:138–149`) und Diagrammlesen (`Z:172–216`) enthalten konkrete Auswahlfragen. |
| Reihenfolge bilden | Bedienform vorhanden. Versuchs-/Methodenschritte (`I:1270–1279`), OREO-Absatz (`I:1332–1335,1466`), Erzähl-/Anleitungssätze in Specific Examples (`I:1417–1431`) und deutsche Anleitung (`I:1523`) sind regulär belegt. Eine neue mathematische Zahlen-Sortierfamilie folgt daraus nicht automatisch. |

Die fünf Vorschauquests sind `times`, `fractions`, `area`, `elapsed`, `mass` (`I:2139–2143`); tatsächliche Freischaltungen einzelner Kinder bleiben unbekannt. Aus diesem Abgleich werden keine Standardcodes, Schulbewertungen oder produktiven Questzuordnungen erzeugt.

##### Prüfung der Erweiterung

**Fest geprüfter V2-HTML-Stand:** `e9be7a781664b53fea1d5a75a133103f18585163`; Datei-SHA-256 `5019e5b4cdb5e0c00e91a95213978f7c0794d333bb674d0a644a7d792a583419`, 72.672 Byte. Dieser Bericht ändert die geprüften HTML-Bytes nicht.

Atlas las alle 36 beispielhaften Familienzuordnungen und ihre getrennten Statusangaben gegen die oben genannten Main-Quellen. Das sind Zuordnungen einschließlich verwandter Inhalte, keine Behauptung von 36 unterschiedlichen oder vollständig implementierten Familien. Vorhanden/Vorschau/neue Bedienung werden nicht miteinander verrechnet.

Die eigene abschließende Browserprüfung mit Chromium 156.0.8078.79 ergab **89 bestandene gezielte Prüfungen** sowie **100 Ansichten** (10 Typen × DE/EN × 320/375/768/1024/1440 px) ohne horizontalen Überlauf und mit Schaltflächen ab 44 × 44 px. Beobachtet wurden:

- Alle zehn leeren Antworten ohne Richtigmeldung; passende Status- und Familiensektion für jeden Typ.
- Bisherige acht Bedienwege erneut geprüft. Textauswahl und Reihenfolge zusätzlich leer, falsch, unvollständig, richtig, per Tastatur und nach Korrektur; Reihenfolge auch mit emulierten Touch-Eingaben.
- Textantwort, Reihenfolge, Notiz und Entscheidung beim Sprachwechsel erhalten. Familien und Status auf Englisch; TXT-Export mit allen zehn Typen, Familien, Status, Notiz und Quellenstand.
- Zehn getrennte Browser-PDF-Druckproben, jeweils eine A4-Seite, ohne Familien-/Prüfspalte, Notiz oder vorherige Antwort. Die Reihenfolgeaufgabe bleibt auf Papier ungeordnet und unnummeriert.
- **0 JavaScriptfehler und 0 Netzwerkanfragen** im abschließenden Lauf mit deaktiviertem Netzwerk. Vorhandene Quellenlinks wurden nicht automatisch geöffnet. Wörterliste ohne wörtlichen Treffer im HTML; Diffumfang weiterhin nur die zwei Entwurfs-/Prüfdateien gegenüber Main.

Die oben beschriebenen Grenzen bleiben bestehen: `page.setContent` derselben HTML-Bytes wegen administrativ gesperrter Datei-Navigation; kein echter iPad-/Safari-/Screenreader-Test, kein Auslieferungsnachweis und keine volle BQ-Testsuite. Die V1-Zahlen werden nicht als neue Ausführung ausgegeben.

#### Erweiterung: begründeter Wechsel zwischen digital und analog (V3)

Peter legt für die nächste Fortschreibung fest: Digital arbeiten, wenn es für das Lernziel sinnvoll und erfolgversprechend ist; andernfalls Übungsblätter und reale Handlungen nutzen. Der Mock soll diese Wahl und den Ausweichweg begründen. Ausgangspunkt ist der geprüfte PR-Kopf `f3b3589236dc019b0a614dd0a26edc3304b2b778`; das Produkt-Main bleibt unverändert.

Die Empfehlungen sind **begründete Entwurfsentscheidungen**, keine gemessenen Wirksamkeitsnachweise oder von Oxford vorgegebenen digitalen Bedienregeln. Maßgeblich ist die geforderte Lernhandlung. Eine Zahl am Bildschirm kann ein Ergebnis zeigen; sie belegt nicht automatisch Rechenweg, eigene Konstruktion oder korrektes reales Messen.

Übungsblätter sind dabei ein regulärer Lernweg. Der Wechsel soll die Aufgabe auf Papier verständlich ausführbar machen, statt bloß eine Bildschirmansicht auszudrucken. Ohne Drucker kann das Kind die Aufgabe am Bildschirm lesen und auf einem Blatt oder im Heft bearbeiten. Ein reales Lineal oder andere Materialien lassen sich durch den Bildschirm nicht ersetzen.

Pro Beispiel sind Empfehlung, Nutzen der digitalen Variante, Gründe für Papier/reale Handlung, Material und Grenze der Ergebnisprüfung sichtbar. Der direkte Weg zum ausgewählten Übungsblatt und zurück erhält die bisherige digitale Antwort sowie Notizen und Markierungen. Das Blatt bleibt für die eigene Bearbeitung leer. Es wird weder eine Papierleistung automatisch als richtig gewertet noch eine BQ-Erledigung gespeichert.

| Gezeigte Beispiele | Empfehlung im Entwurf | Begründung und analoger Weg |
|---|---|---|
| Bild-/Textauswahl, vorgegebene Reihenfolge | Digital sinnvoll | Vorgegebene Antworten oder Schritte vergleichen. Für eigene Zeichnung, Rechnung, längere Texte und selbst formulierte Anleitungen bietet Papier freien Arbeitsraum. |
| Zahleneingabe | Kombination | Das Zahlenergebnis ist vergleichbar; der eigene Rechenweg und die Strategie werden auf Papier gezeigt und besprochen. |
| Zahlenstrahl, Bruchraster, Balkendiagramm | Kombination | Die digitale Vorlage unterstützt begrenzte Eingaben. Eigene Einteilung, gleichmäßiges Teilen oder freier Diagrammaufbau brauchen zusätzliche Konstruktion. Die vorhandenen Papierentwürfe geben Achtel bzw. Diagrammachsen/Skala weiter vor; sie behaupten keine Prüfung freier Skalierung. |
| Eigene Skizze | Übungsblatt bevorzugt | Eigenes Zeichnen und der Gebrauch von Lineal oder Geodreieck werden auf Papier sichtbar. Eine digitale erklärende Skizze bleibt mit passender Eingabe möglich. |
| Reales Messen | Reale Handlung nötig | Ein echtes Blatt und ein Lineal sind erforderlich. Bildschirm, Übungsblatt oder Heft können die Beobachtung dokumentieren; sie ersetzen das Anlegen und Ablesen nicht. |

Diese Empfehlungen gelten für die konkrete Beispielaufgabe und ihr Lernziel, nicht pauschal für jede Familie unter einer Bedienform. Beide Wege sind im Entwurf zugänglich. Bei Skizze und Messung ist der analoge Weg hervorgehoben; die digitale Gesprächsaktion bleibt zum Vergleich verfügbar.

##### Prüfung der Medienwege

**Fest geprüfter V3-HTML-Stand:** `c5c4d68b7fb8bb0ed96815b6ee2b1209a4b7c7ab`; Datei-SHA-256 `ec44ba77cf37878250b8f79287ce5daec2a1ba1f5fb0c584cb923e626d6a39fd`, 89.153 Byte. Dieser Bericht ändert die geprüften HTML-Bytes nicht. Die 36 Familienzuordnungen samt Quellenblock sind gegenüber V2 bytegleich.

Atlas hat die zehn Medienempfehlungen und Begründungen vollständig gelesen und die fertige Übergabe selbst mit Chromium 156.0.8078.79 geprüft: **174 gezielte Prüfungen bestanden**, **100 Bildschirmansichten** ohne Überlauf und mit Schaltflächen ab 44 × 44 px sowie **20 einseitige A4-PDF-Proben** (zehn Beispiele jeweils in DE/EN).

- Zehn unterschiedliche, auf die konkrete Aufgabe bezogene Begründungen samt digitalen/analogen Bedingungen, Material und Prüfgrenzen vorhanden. Der analoge Weg bei Skizze/Messen ist die hervorgehobene Aktion.
- Für alle zehn Beispiele in DE und EN: direkter Wechsel per Tastatur zum Blatt, Fokus auf der Papierüberschrift, Rückweg mit Fokus auf „Zum Übungsblatt“. Die vollständigen Antwort- und Reviewdaten blieben exakt erhalten, einschließlich Skizze, Zuordnung, Teilreihenfolge und Notizen/Markierungen. Eine zusätzliche emulierte Touchprobe bestätigte Hin-/Rückweg mit erhaltener Reihenfolge.
- Alle zwanzig Papieranweisungen sind analog formuliert; keine Anweisungen zum Tippen/Klicken und keine vorherigen Antworten oder Reviewnotizen. Druckausgaben enthalten weder Familien-/Prüfspalte noch Bildschirm-Eingabesteuerung. Material und der Weg ohne Drucker sind in der Vorschau sichtbar.
- TXT-Exporte in DE/EN enthalten Medienempfehlung und Begründung für alle zehn Beispiele. Zeichnung und reale Messung geben weiter keine automatische Richtigmeldung aus.
- 100 Bildschirmansichten aus zehn Typen × DE/EN × 320/375/768/1024/1440 px geprüft. **0 JavaScriptfehler und 0 automatische Netzwerkanfragen** bei deaktiviertem Netzwerk. Die Wörterliste hat im HTML keinen wörtlichen Treffer.

Die Prüfgrenzen bleiben dieselben: identische HTML-Bytes über `page.setContent` wegen administrativ gesperrter Datei-Navigation; keine echte iPad-/Safari-/Screenreader-Abnahme, keine physischen Ausdrucke und kein Lernwirksamkeitsnachweis. BQ-Code, BQ-Testsuite, Version, Speicherung und Veröffentlichungswege wurden nicht geändert. Frühere V1-/V2-Prüfungen bleiben getrennt dokumentiert.

#### Vollständiger Bestandsmodus (V4, 29.11.2026)

Peters Auftrag „vervollständigen und die bestehenden Familien kennzeichnen“ ergänzt eine zweite, getrennte Ansicht **„Alle Bestandsfamilien“**. Die bisherigen zehn Bedienformen, 36 beispielhaften Zuordnungen und ihre Medienbegründungen bleiben erhalten. Vorschläge und produktive Aufgaben werden nicht zu einer neuen Questliste vermischt. Big Quest selbst bleibt unverändert.

##### Definition und Quelle der Inventur

**177 technische Familieneinträge, 708 gezielt wählbare Beispiele, alle 25 fachlichen Quests in sieben Fächern; drei Studios separat.** Diese Zahl ist kein offizieller pädagogischer Familienkatalog: Ein Eintrag bezeichnet einen vorhandenen Generator, eine endliche Bankgruppe oder einen ausdrücklich nummerierten Grundlage-Index. Mehrere Lernhandlungen können innerhalb einer Bankgruppe liegen; deshalb ist jede eingefrorene Bankzeile einzeln auswählbar. Zufallszahlen, abweichende Antwortanordnungen und einzelne Übungsrunden zählen nicht als neue Familien. Die Einschätzung und Notiz gelten ausdrücklich für die ganze Familiengruppe, nicht für eine einzelne Variante.

Maßgeblicher Produktstand: [`main@b738edb93371f70ea4d9bda86b20c0a4a1b50f48`](https://github.com/pahlborn/bis-school-app_src/commit/b738edb93371f70ea4d9bda86b20c0a4a1b50f48). Die relevanten Produktdateien sind gegenüber `81b5a96` unverändert. Die prototypische V4 baut auf V3 samt diesem Main-Stand auf. Eine Aussage über die Freischaltung bei einem konkreten Kind folgt daraus nicht.

Der neue [Offline-Erzeuger](../prototypen/bedienlabor-bestand-erzeugen.mjs) enthält das vollständige, explizite Quellenmanifest. Er gleicht vor der Extraktion `index.html` sowie Zahlen-, Rundungs-, Sprachfragen-, Aufgabenbanken-, Textfragen-, Grundlage- und Neuland-Grundlage-Modul bytegenau mit dem genannten Commit ab. Jeder Eintrag trägt eine stabile ID und Quellpfad, Zeile, Symbol und gegebenenfalls Grundlage-Index; die Oberfläche verlinkt diese Quelle am gewählten Beispiel. Das eingebettete JSON (`#stock-data`) macht Umfang, Methode, Varianten und Zuordnung prüfbar.

Die Vollständigkeit wurde **statisch** gegen `WORLDS`, `SUBJECTS`, die direkten Quest-Builder, ihre Funktions-/Bankaufrufe und die Grundlage-Pfade abgeglichen. Sie beruht nicht darauf, oft genug eine zufällige Runde zu erzeugen. `numbersBaseQ` (6), `combosBaseQ` (5), `wordprobBaseQ` (4), `unitsBaseQ` (4), `graphsBaseQ` (3) sind ausdrücklich indexiert. `GRUNDLAGE` enthält fünf Bereiche mit je acht Indizes. `NEULAND_GRUNDLAGE` enthält zehn Bereiche mit je drei Zeilen; diese Einstiege werden auch dann erfasst, wenn sie nur im Heute-Pfad auftauchen. Variablen/Kontrollen sind mit allen sechs `VARCTRL`-Zeilen enthalten. Die gemeinsame Vollständigkeitsbank wird in Graphs und Finish als jeweils eigener Questkontext ausgewiesen.

Hilfsdatenfunktionen (z. B. Tabellenwerte), Mischungen und Heute sind keine zusätzlichen fachlichen Familien. Hilfebrücken verwenden verwandte Aufgabenhandlungen und werden nicht wegen ihrer Hilferolle doppelt gezählt; ausgearbeitete Beispiele sind Hilfen. Offene Studios (Lese-Studio, Arbeitscheckliste, Bühnenprobe) stehen mit Quellbeleg separat und werden nicht als automatisch bewertete Fragen ausgegeben. Tägliche Inhalte außerhalb dieses fachlichen Quest-Fragenkatalogs werden dadurch nicht in neue Fragefamilien umgedeutet.

| Fach laut Quelle | Familieneinträge | Beispiele |
|---|---:|---:|
| Maths | 79 | 279 |
| Science | 31 | 120 |
| English | 31 | 159 |
| Deutsch | 12 | 35 |
| Library & Reading | 12 | 40 |
| Me as a Learner | 8 | 40 |
| Events | 4 | 35 |
| **Gesamt** | **177** | **708** |

154 Einträge sind regulärer Bestand, 21 gehören zu den fünf Vorschauquests, zwei zum Archiv `trip`. Die Kennzeichnung lautet „In Big Quest vorhanden“, „Vorhanden · Vorschau/Freigabe nötig“ bzw. „Vorhanden · Archiv“. Neue Bedienideen stehen weiterhin im getrennten ursprünglichen Entwurfsbereich.

| Extraktionsmethode | Einträge | Beispiele |
|---|---:|---:|
| Zufallsgenerator, repräsentative Beispiele mit festem Startwert | 66 | 259 |
| Funktionsaufruf mit gezielt ausgewählten endlichen Quellzeilen | 15 | 140 |
| Endliche Auswahlbanken | 20 | 179 |
| Endliche Reihenfolgensätze | 4 | 16 |
| Ausdrückliche mathematische Grundlage-Indizes | 22 | 44 |
| Weitere Grundlage-Indizes | 40 | 40 |
| Neuland-Grundlagegruppen | 10 | 30 |

Die endlichen Banken und Reihenfolgensätze werden zeilenweise übernommen. Generatoren liefern repräsentative Beispiele, nicht jede mögliche Zahl oder zufällige Antwortanordnung. Bei Funktionen mit gefilterten Eingabepools werden die tatsächlich zulässigen Quellzeilen verwendet; identische resultierende Aufgaben erscheinen einmal. Die Extraktion nutzt die bestehende isolierte App-Sandbox nur zur Entwicklungszeit. Im fertigen HTML befinden sich eingefrorene Daten und kleine eigenständige Renderer, keine laufende BQ-App, Kontoanbindung oder Speicheranbindung.

##### Texte, Bedienung und Papier

Die Laborbedienung ist DE/EN, vorhandene Aufgaben behalten ihre Quellsprache. **15 Beispiele sind ausdrücklich als redaktionell angepasst markiert.** Geschützte Aufgaben-/Produktionstitel wurden durch neutrale Bezeichnungen ersetzt; eine institutionsbezogene Akronymfrage wurde im selben Themenbereich als neutrale Lernfähigkeiten-Frage formuliert. Antwortposition und Antwortstruktur bleiben erhalten; diese Beispiele sind keine Behauptung wortgetreuer Quellwiedergabe. Die ursprüngliche Quelle bleibt verlinkt. Keine Familie wurde wegen eines geschützten Begriffs ausgelassen. Der Erzeuger prüft alle Daten und das fertige HTML gegen die aktive Wörterliste; institutionsbezogene Kürzel werden zusätzlich geprüft. Es wurde kein neuer Produktfilter eingebaut.

Filter nach Fach, Quest, Bestandsstatus und Suche sowie eine Familien- und Variantenauswahl wechseln tatsächlich die Aufgabe. Auswahl, Zahleneingabe bis vier Ziffern und Reihenfolge lassen sich prüfen, korrigieren und neu beginnen. Diagramme, Tabellen, Uhren und weitere Quellbilder werden angezeigt. Die freie Skizze und reale Messung der ursprünglichen Ansicht behalten ihre menschliche Besprechung ohne automatische Richtigbehauptung.

Jeder Bestandseintrag hat einen begründeten Papierweg: Das vorgegebene Antwortformat kann digital verglichen werden; eigener Rechenweg, Skizze, Begründung und reales Handeln bekommen auf Papier Raum. Diese allgemeine Grenze ersetzt keine zusätzliche individuelle Medienempfehlung für jede Bankzeile. Das Übungsblatt zeigt die konkrete Aufgabe, ihre Grafik und leere Antwortmöglichkeiten; Bildschirm-„Tap“-Anweisungen werden für Papier angepasst. Zurück bleiben Antwort, Markierung und Notiz erhalten. Der Export enthält alle Familiengruppen, Quellen, Medienbegründungen, Status, redaktionell angepasste Variantennummern und eigene Einschätzungen. Alles bleibt bis zum ausdrücklichen Download nur im offenen Fenster; erneutes Öffnen startet ohne Eingaben.

##### Tatsächlich ausgeführte lokale Prüfungen

Umsetzung und eigene lokale Prüfung: freigegebene Codex-Vertretung `dev_bedienlabor_familien_v4_20261129`. Keine Claude-/Forge-Ausführung behauptet. Geprüfte HTML-Bytes nach gezielten Schlusskorrekturen: **1.021.904 Byte**, SHA-256 **`a294794bc3494f5579b4d00096932df32da440dc2d8b56ef439f46a4cbbfbc0d`**.

- `node docs/prototypen/bedienlabor-bestand-erzeugen.mjs` zweimal: 177/708, identischer SHA-256; Quelle, Questabdeckung, eindeutige IDs, unterstützte Antwortarten und geschützte Wörter werden dabei geprüft.
- Eigener Chromium-Lauf mit vorhandenem Playwright, offline und identischen HTML-Bytes über `page.setContent`: **alle 708 Varianten jeweils leer, falsch und richtig** durchlaufen; keine unberechtigte Richtigmeldung, Korrektur zur richtigen Antwort möglich. **177 Papier-Hin-/Rückwege** mit erhaltener Antwort und Reviewnotiz bestanden. **0 JavaScriptfehler, 0 automatische Netzwerkanfragen**.
- Nach kleinen Schlusskorrekturen gezielt erneut geprüft: Synchronisation DE/EN zwischen beiden Bereichen; analoge Reihenfolgeanweisung; Druck-CSS zeigt nur das leere Blatt; Export mit Sonderzeichen und Gruppenbezug; Notiz beim Sprachwechsel; vierstellige Zahl akzeptiert, ungültige Zahl abgewiesen; neues Dokument ohne gespeicherte Reviews. Wieder **0 JavaScriptfehler und 0 automatische Netzwerkanfragen**.
- Gezielte Zahleneingabeansicht bei 320/390/768/1440 px ohne horizontalen Überlauf. Dies ist keine Behauptung, alle 708 Varianten auf jeder Bildschirmgröße visuell geprüft zu haben.
- `git diff --check` ohne Befund. Nur eigenständige Prototypdateien und dieser Bericht geändert; keine App-, Versions-, Test- oder CI-Dateien.

Die breite Antwortprüfung lief vor den abschließenden Änderungen an Studio-Bezeichnungen, Sprachsynchronisation, Papierwortlaut und Exportangaben; diese Änderungen wurden mit dem zweiten gezielten Lauf nachgeprüft. Antwortdaten und Vergleichslogik blieben dabei unverändert.

##### Unabhängige Übernahmeprüfung durch Atlas

Geprüft wurden dieselben finalen HTML-Bytes mit SHA-256 `a294794bc3494f5579b4d00096932df32da440dc2d8b56ef439f46a4cbbfbc0d`. Atlas hat die Lieferung `0322166e51398689aa316f314947f095cefd6b9e` als `363f6ad` in den bestehenden PR-Zweig übernommen; das ist kein Merge nach main.

- Eigenständiger Quellenabgleich: 79 erwartete Generator-/Questkontexte, 30 endliche Bank-/Questkontexte samt Zeilenzahlen, 22 mathematische Grundlage-Indizes, 40 weitere Grundlage-Indizes und zehn Neuland-Gruppen mit je drei Zeilen vollständig im Datenbestand gefunden. Dabei wurde eine zunächst fehlende Versuchsplanungsfamilie erkannt und vor der Übergabe mit allen sechs Varianten ergänzt. Die Zahl 177 bezeichnet weiterhin die oben erklärte technische Gruppierung.
- 177 eindeutige IDs, 708 unterstützte Aufgaben, gültige Antwortindizes/Reihenfolge-Permutationen und Quellzeilen, sieben Fächer, 25 Quests sowie drei Studios unabhängig kontrolliert. Aktive Wörterliste im eingebetteten Bestand ohne wörtlichen Treffer; 15 redaktionell angepasste Beispiele explizit markiert. Der Erzeuger lieferte auch nach Integration identische HTML-Bytes.
- Alle 35 Fach-, Quest- und Statusfilter mit den tatsächlichen Bestandszahlen verglichen; Suche ohne Treffer und anschließende Rückkehr zu allen 177 Einträgen geprüft.
- 531 Bildschirmansichten: erste Variante jeder der 177 Familien bei 375, 768 und 1440 px ohne horizontalen Seitenüberlauf. Eine vollständige Science-Ansicht wurde zusätzlich visuell gelesen. Dies ist keine visuelle Prüfung aller 708 Varianten.
- Auswahl, Zahleneingabe und Reihenfolge unabhängig bedient: leere Antwort, vierstellige Zahl, ungültige Zahl und Zurücknehmen eines Ordnungsschritts geprüft. Für die drei Antwortarten blieben Antwort, Gruppenmarkierung und Sonderzeichen-Notiz bei DE/EN-Wechsel sowie Papier-Hin-/Rückweg exakt erhalten. Druck-CSS zeigt das leere Blatt ohne Antwortsteuerung oder Rückmeldung.
- TXT-Download mit allen 177 IDs, Quellstand und eigener Sonderzeichen-Notiz geprüft; alle zehn ursprünglichen Medien-Hin-/Rückwege und Sprachsynchronisation zwischen beiden Ansichten bestanden. Ein neues Dokument startet ohne die vorherigen Markierungen/Notizen. Abschließender Offline-Lauf: **0 JavaScriptfehler, 0 automatische Netzwerkanfragen**.

Ein Prüfaufbau mit erneutem `page.setContent` im selben Dokument verursachte zunächst eine globale JavaScript-Neudeklaration; das ist kein Browser-Neuladen. Die Prüfung des erneuten Öffnens wurde deshalb mit einem tatsächlich neuen Dokument wiederholt. Frühere fehlgeschlagene Prüfharnisch-Annahmen werden nicht als bestandene Läufe gezählt. Es wurde dafür kein Produktcode oder Prüfwerkzeug im Repo geändert.

**Grenzen:** Keine echte iPad-/Safari- oder Screenreader-Abnahme, kein physischer Ausdruck und kein Lernwirksamkeitsnachweis. Keine vollständige BQ-Testsuite, weil die Produkt-App unverändert bleibt. Keine neue Bibliothek, kein Hosting, kein produktiver Lernstand, kein neues Belohnungsmodell, kein Merge und keine Veröffentlichung.

#### Quellenbezogene Alternativen (V5, 29.11.2026)

Peter beauftragt anschließend sinnvolle Alternativen aus Literatur und pädagogischen Quellen für das Bedienlabor. V5 ergänzt **56 kuratierte Profile aus 14 externen Quellen**, ausdrücklich zugeordnet zu **allen 177 Bestandsgruppen / 708 eingefrorenen Varianten und den zehn ursprünglichen Bedienideen**. Der eigenständige Prototyp verändert weiterhin weder Big Quest noch seine Aufgabensteuerung, Bewertungen, Version oder Veröffentlichungswege. Das Bestands-JSON ist gegenüber der integrierten V4-Basis `68bbc492d27fa0e7918fc0c9308931cc263595ed` inhaltlich identisch. Die Quelleninventur bleibt deshalb auf `b738edb93371f70ea4d9bda86b20c0a4a1b50f48` bezogen; der aktuelle Main-Stand `f802b26` ist im Arbeitszweig integriert.

##### Didaktische Aussage und bewusste Grenzen

Die Literatur begründet eine **Lernhandlung oder ein methodisches Prinzip**, nicht die Wirksamkeit dieser HTML-Oberfläche. Alle Arbeitskarten sind eigene, aus den Quellen abgeleitete Diskussionsentwürfe; keine kopierten Buchaufgaben, kein Oxford-Original und kein nachgewiesener Lernerfolg. Lehrpläne und normative Rahmen sind ausdrücklich keine Wirksamkeitsstudien. EEF-Poster werden als einseitige Zusammenfassungen bezeichnet; daraus wird keine Lektüre des jeweiligen vollständigen Berichts behauptet. Die Recherche und die tatsächliche Quellenöffnung erfolgten durch Atlas und den Rechercheworker Scout; die freigegebene Codex-Vertretung setzte die Karten um.

Die Karten unterscheiden sichtbar **„Gleicher Lerngegenstand · anderer Weg“**, **„Ergänzt Anwendung oder Produktion“** und **„Bestehenden Wissenscheck beibehalten“**. Die 718 Zuordnungen verteilen sich auf 197 / 492 / 29 Fälle dieser drei Beziehungen. Eine selbst formulierte Meinung prüft mehr als das Erkennen eines Textbausteins; ein eigener Versuchsplan ersetzt nicht wortgleich den kurzen Begriffscheck. Bei Autoren-, Figuren-, Lied- oder Ereigniswissen bleiben eng passende Faktenchecks erhalten. Wo eine vorbereitete Quelle fehlt, wird sie nicht erfunden. Archivierte Reise- und Veranstaltungsvorgaben werden weder als heutige Regel noch als neue Sicherheitsanweisung ausgegeben.

##### Kuratierung und Nachvollziehbarkeit

Die kleine [Redaktionsdatei](../prototypen/bedienlabor-alternativen.mjs) enthält Quellenregister, Profile und **explizite vollständige ID-Zuordnungen ohne Fach-/Quest-Auffangprofil**. Heterogene Banken werden zeilenweise unterschieden. Beispielsweise erhält `graphs:bank:COMPLETE_MC` einen Arbeitsvollständigkeitsweg statt eines Diagrammprofils; Reibungswärme, Luftwiderstand, Wiederholmessungen und faire Vergleiche bekommen verschiedene Handlungen. Bibliotheksordnung, Quellenauswahl, Quellenbeleg und das Finden einer Buchsprache sind getrennt. Pluralbildung ist keine Vorsilbenübung. Runde-, Nachbarhunderter- und Mittelpunktfragen verzweigen nach dem tatsächlich gefragten Fall; eine angegebene Mitte wird nicht erneut als unbekannt behandelt.

Jede Karte zeigt die ausgewählte Originalfrage bzw. das ursprüngliche Ideenbeispiel, eine konkrete neue Handlung, sichtbares Denken, geeigneten Einsatz, Medienwahl samt Grund und Grenze sowie den weiterhin sinnvollen Teil des Originalformats. Der Quellenansatz ist kurz paraphrasiert; **direkter Link und genaue Abschnitts-/Seitenangabe** stehen sichtbar an der Karte. Antwortangebote sind am Bildschirm zunächst eingeklappt, unmarkiert und ausdrücklich als ursprüngliche Angebote ausgewiesen. Sie werden nicht als Begründungen ausgegeben. Ein Variantenwechsel ändert Ausgangspunkt und gegebenenfalls Profil oder Auftrag.

Die zehn Ideen bleiben genau an ihre ursprünglichen Beispiele gebunden: insbesondere Zahlenliste und Formenhäufigkeiten sind im Ausgangspunkt vollständig genannt; das Faltlinien-Beispiel wird nicht als naturwissenschaftlicher Ablauf ausgegeben. Die reale Blattmessung setzt kein nicht vorhandenes Linealbild voraus.

##### Quellenbasis

Abruf/Quellenprüfung jeweils 29.11.2026. Jede Quelle steht zusätzlich direkt in der Karte und im Export.

| Quelle | Für die Ableitung verwendete Stelle / Grenze |
|---|---|
| [NCETM · Five Big Ideas](https://www.ncetm.org.uk/teaching-for-mastery/mastery-explained/five-big-ideas-in-teaching-for-mastery/) | Representation and Structure, Mathematical Thinking, Variation, Fluency; didaktischer Rahmen. |
| [EEF · Improving Mathematics KS2/3](https://d2tic4wvo1iusb.cloudfront.net/production/eef-guidance-reports/maths-ks-2-3/EEF-Improving-Mathematics-in-Key-Stages-2-and-3-2022-Update.pdf) | Gedruckte S. 10–15 für zielbezogene Darstellungen; Strategie-/Beispielvergleich S. 14–15, nicht S. 20–22. |
| [DfE · Mathematics programme](https://www.gov.uk/government/publications/national-curriculum-in-england-mathematics-programmes-of-study/national-curriculum-in-england-mathematics-programmes-of-study) | Year 3/4 · Number, Measurement, Geometry, Statistics; Lehrplan, keine Interface-Evaluation. |
| [NRICH · Always, Sometimes or Never?](https://nrich.maths.org/problems/always-sometimes-or-never) | Teacher resources / Key questions: passende Beispiele und Gegenbeispiele. |
| [EEF · Primary Science](https://d2tic4wvo1iusb.cloudfront.net/production/eef-guidance-reports/primary-science-ks1-ks2/Improving-primary-science-ks1-ks2-recommendations-summary_2023-11-28-111114_bvtw.pdf) | Einseitige Empfehlungsübersicht, Empfehlungen 2–4: Begründen, angeleitet untersuchen, passende Kontexte. |
| [DfE · Science programme](https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study/national-curriculum-in-england-science-programmes-of-study) | Lower KS2 · Working scientifically; Year 3 · Forces and magnets; Lehrplan. |
| [IES/WWC · Effective Writers](https://ies.ed.gov/ncee/wwc/Docs/practiceguide/writing_pg_062612.pdf) | Recommendation 2, gedruckte S. 12–26/Table 3 S. 16; Recommendation 3, S. 27–32/Table 6 S. 29/Table 7 S. 31. Keine Validierung eines OREO-Interfaces. |
| [EEF · Literacy KS2](https://d2tic4wvo1iusb.cloudfront.net/production/eef-guidance-reports/literacy-ks2/EEF-KS2-lit-2nd-Recommendations-poster.pdf) | Einseitenposter 2021, Empfehlungen 1–5: Sprache, Lesen, Verstehen, Schreiben. Vollbericht hierfür nicht gelesen. |
| [KMK · Deutsch Primarbereich](https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2022/2022_06_23-Bista-Primarbereich-Deutsch.pdf) | S. 15–16 Anleitungen/Adressaten/Überarbeiten; S. 21 Wortbausteine, Komposition, finites Verb. Gilt nicht als Regelquelle englischer Großschreibung. |
| [AASL · Framework for Learners](https://standards.aasl.org/wp-content/uploads/2026/07/250918-AASL-framework-for-learners.pdf) | Zweite Auflage 2026, INQUIRE A.1/B.1, CURATE A.1–3/B.1–4, ENGAGE B.2–3; normativer Rahmen. |
| [EEF · Metacognition](https://d2tic4wvo1iusb.cloudfront.net/production/eef-guidance-reports/metacognition/metacognition-and-self-regulated-learning_guidance-report.v.2.4.0.pdf) | Zweite Auflage 2025, Empfehlung 2/PDF S. 6 und fachliche Einbettung PDF S. 38. Selbsteinschätzung beweist keine Beherrschung. |
| [EEF · Collaborative learning](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/collaborative-learning-approaches/) | Key findings / Applications / How secure: gemeinsame Ergebnisse und echte Beiträge; Evidenzsicherheit niedrig. |
| [EEF/EIF · Social and Emotional Learning](https://d2tic4wvo1iusb.cloudfront.net/production/eef-guidance-reports/primary-sel/EEF_SEL_Summary_of_recommendations_poster.pdf) | Einseitenposter 2019, Empfehlungen 1, 2 und 4: Kommunikation/Zuhören praktisch erproben. |
| [DfE · Music programme](https://www.gov.uk/government/publications/national-curriculum-in-england-music-programmes-of-study/national-curriculum-in-england-music-programmes-of-study#key-stage-2) | KS2: spielen, singen, gestalten, aufmerksam zuhören, gemeinsam aufführen; keine schulischen Liedvorgaben. |

##### Bedienung, Medien und Sicherung

„Arbeitskarte öffnen“ führt in einen getrennten Bereich. Originalfrage, eingegebene Antwort und bisherige Gruppenreview bleiben erhalten. Für die Alternative können eigene Texte, eine Bearbeitung auf Papier/mit Material, eine Einschätzung und eine Notiz festgehalten werden. Diese Daten gehören **zur konkreten Variante und ihrem Alternativprofil**; sie sind weder Kinderbewertung noch produktiver Lernstand. „Zur Besprechung bereitstellen“ bestätigt ausschließlich die Bereitschaft zur menschlichen Besprechung, niemals automatisch Richtigkeit von Zeichnung, Text, Musik oder realer Handlung.

Text formulieren, vergleichen und überarbeiten ist direkt als digitale Notiz möglich. Wo eine der zehn vorhandenen Bedienideen passt, wird sie ausdrücklich als **anderes Beispiel eines Bedienprinzips** verlinkt. Die aktuelle Quellaufgabe wird nicht in diesen Editor übertragen. Papier dient insbesondere freier Einteilung, Konstruktion, sichtbaren Rechenwegen und Materialhandhabung. Reales Messen, Musik und Zusammenarbeit werden nicht durch einen Klick ersetzt. Kein komplexer neuer Editor wurde gebaut.

Das leere Alternativenblatt enthält Kontext, Auftrag, Material/Grenze und Quellen, aber keine vorherigen Eingaben oder Reviewnotizen. Der Rückweg erhält die Daten. Ein eigener TXT-Export enthält alle 708 Varianten und zehn Ideen mit Beziehungen, Quellen, Medienangaben und Alternativnotizen. Er bleibt vom bestehenden Gruppen-/Bedienformenexport unterscheidbar. Erneutes Öffnen verliert die ausschließlich im Arbeitsspeicher gehaltenen Einträge. Die HTML-Datei bleibt autark und offline; nur ausdrücklich angeklickte Quellenlinks führen nach außen.

##### Lokale Prüfung und Befunde

**Schlussstand HTML:** 1.473.850 Byte; SHA-256 **`cd8ae972cb9810b4332cc7b472216c9310f33444827e08639c49313ff6d3f17e`**.

- `node docs/prototypen/bedienlabor-bestand-erzeugen.mjs`: 177 Bestands-IDs und alle 708 Varianten explizit gebunden, zehn Ideen, 56 tatsächlich verwendete Profile, 14 Quellen; keine unbekannten Profile/fehlenden DE-/EN-Felder/fehlenden Quellenstellen. Zweimalige Erzeugung identischer Bytes. Aktive Wörterliste ohne Treffer im HTML; `git diff --check` ohne Befund.
- Eigene Chromium-Probe gegen den früheren V5-Funktionsstand `c5e0a053…`: **708 neue Kartenwechsel** mit passendem Profil, Auftrag und sichtbarer Quelle; **177 Papier-Hin-/Rückwege**, eigene Texte/Notizen/Einschätzungen erhalten, Originalantworten und Gruppenreviews unverändert. Alle 55 Bestandsprofile DE/EN; zehn ursprüngliche Ideen mit vollständigem Kontext geöffnet. **0 JavaScriptfehler und 0 automatische Netzwerkanfragen.**
- Nach Schlusskorrekturen gezielt auf den genannten Schlussbytes: Prinziplink zum anderen Bedienbeispiel und zurück bis zur ursprünglichen Bestandsaufgabe samt Originaleingaben; getrennte Notizen zweier Varianten; Papier ohne frühere Texte/Notizen; Druck-CSS zeigt nur das Alternativenblatt; alle zehn Ideen auf EN; neues Dokument ohne gespeicherte Alternativdaten. Tatsächlicher TXT-Download: **1.238.404 Byte**, Sonderzeichen und Quellen enthalten. Wieder **0 JavaScriptfehler / 0 automatische Netzwerkanfragen**.
- Uhrkontext bei 375 px nach Korrektur ohne Überlauf; helles Uhrblatt und dunkle Zeiger tatsächlich geprüft. Die lokale Darstellung definiert die von den Quellgrafiken benötigten Farb-/Schriftvariablen; kein Produktstylesheet wird geladen.

Die unabhängige Atlas-Prüfung fand zwei echte Darstellungsprobleme: ein nicht umbrechender Commit und ein durch fehlende lokale Farbvariablen schwarzes Uhrblatt. Beide wurden im Prototyp korrigiert. Ein Timingproblem beim Prinziplink wurde ebenfalls behoben: nach dem Wechsel der ursprünglichen Ansicht wird deren Zusatzkarte nun synchron erzeugt, bevor die Rückkehraktion ergänzt wird. Die davor an dieser Stelle beendeten Funktionsproben waren **fehlgeschlagen bzw. abgebrochen**, kein bestandener Schlusslauf. Der gezielte Schlusslauf oben bestätigt den korrigierten Rückweg.

##### Unabhängige Schlussprüfung durch Atlas

Atlas hat die Literaturansätze und alle Profile selbst gelesen sowie die expliziten Zuordnungen und besonders die unterschiedlichen Bankzeilen gegengeprüft. Die tatsächliche Codex-Recherche `scout_bedienlabor_alternativen_20261129` öffnete die nichtmathematischen Primär-/Institutionenquellen; Atlas öffnete die mathematischen/naturwissenschaftlichen Quellen und prüfte zusätzlich zentrale Sprach-, Bibliotheks-, Musik- und Metakognitionsquellen. Die Quellen erlauben methodische Ableitungen; die konkreten Arbeitskarten bleiben unsere Entwürfe. Kein einzelner Quellenrahmen wird zum neuen Big-Quest-Lehrplan oder zum Nachweis einer identischen Messleistung erklärt.

- Daten unabhängig kontrolliert: 177 explizite Bestands-IDs, 708 zugehörige Varianten, zehn Ideen, 56 verwendete Profile, 14 Quellen mit direkten Links und genauen Stellen. Bedienung und pädagogische Profiltexte liegen in DE/EN vor; bibliographische Titel und Fundstellen bleiben als Quellenangaben sichtbar. Die konkreten Aufträge enthalten keine unaufgelösten Vorlagenmarker. Die 29 Beibehaltungsfälle sind bewusste Empfehlungen, keine Behauptung, dass die Literatur überhaupt keine Alternativen kenne. Das ursprüngliche Bestands-JSON ist gegenüber `4759430` bytegleich.
- Auf HTML-SHA `79591453caa1fd09affcb0af8d44d9b8ed6117826dd736d8edc86ba5c325d201`: je ein Vertreter aller 55 im Bestand verwendeten Profile sowie alle zehn Ideen bei 375/768/1440 px; bei 375 px zusätzlich Englisch. **260 Ansichten ohne horizontalen Seitenüberlauf**, mit passendem Auftrag und Quellen. **55 Druck-CSS-Prüfungen**: ausschließlich leeres Alternativenblatt sichtbar, keine Eingabesteuerungen oder Bestandsansicht. Das korrigierte Uhrblatt wurde visuell gelesen und seine helle Füllfarbe tatsächlich gemessen. **0 JavaScriptfehler / 0 automatische Netzwerkanfragen.**
- Auf den finalen Schlussbytes `cd8ae972…` nach dem einzigen zusätzlichen synchronen Kartenaufbau: drei Bestandsabläufe (Wärme, Runden, fairer Vergleich), alle zehn Ideen und zwei Wege über ein anderes Bedienbeispiel zurück. Originalantwort-/Gruppenreview-Zustand und eigene Varianten-Notizen blieben exakt erhalten. Leere Bearbeitung, Besprechungsfreigabe, DE/EN, Papier, erneutes Öffnen derselben Karte, TXT-Download samt Sonderzeichen und Produktquellpfaden, neues Dokument ohne Einträge sowie Tastatur und emulierter Touch bestanden. **0 JavaScriptfehler / 0 automatische Netzwerkanfragen.**
- Vier tatsächliche Browser-PDF-Proben auf den finalen Bytes: Uhr- und Science-Textaufgabe jeweils DE/EN, je eine A4-Seite. Textauslese bestätigte Quellenbezüge und das Fehlen zuvor eingegebener Arbeits-/Reviewtexte. Dies sind keine physischen Ausdrucke.

Die endgültige Lieferung `cf40bc9e448b5c632ab048a6ddbd4847186d0f3e` wurde als `e42c6c3` in den bestehenden PR-Zweig übernommen. Erneute Erzeugung nach Integration lieferte identische finale HTML-Bytes. Die einzige Änderung nach dem breiten Layoutlauf betrifft den nachgewiesenen Rückkehrfehler; Darstellung und Aufgabendaten blieben dabei unverändert. Vorher abgebrochene Prüfungen werden nicht zum Schlusslauf addiert. Keine BQ-Tests oder Prüfkriterien wurden abgeschwächt.

Die Grenzen aus V4 bleiben bestehen: identische HTML-Bytes über `page.setContent`, keine echte iPad-/Safari-/Screenreader-Abnahme, kein physischer Ausdruck, keine Lernwirksamkeitsprüfung. Die unveränderte BQ-Vollsuite wurde nicht erneut ausgeführt. Keine App-/Versions-/CI-/Hostingänderung, kein Merge und keine Veröffentlichung.

#### Bedienbare digitale Varianten (V6, 30.11.2026)

Peters Folgeauftrag ergänzt die bisher vor allem textlich beschriebenen Alternativen um **sieben tatsächlich bedienbare digitale Demonstratoren** und eine quellenbegründete Empfehlung. Die [kanonische Programmdokumentation](../konzept/bedienlabor-digitale-lernaufgaben.md) verbindet Lernziele, Entscheidung, Quellen, Zustandsregeln, Abnahmekriterien und offene Integrationsfragen. Sie ist ein Entwurf für spätere Weiterarbeit, keine freigegebene Produktintegration.

##### Ergebnis und Empfehlung

Die neue globale Auswahl **„Digitale Varianten · Digital alternatives“** eröffnet D1–D7: Stellenwerttafel mit echtem Bündeln/Entbündeln, gekoppelte Uhrzeiger, zwei selbst aufgebaute Additionswege, englische Wortbausteine, direkt markierte Textbelege, Diagrammskalenvergleich und ein qualitativer kontrollierter Modellvergleich. Passende eng gefasste Profileinstiege stehen zusätzlich an V5-Karten. Ein Einstieg überträgt ausdrücklich nicht ungeprüft die Bestandsfrage, Antwort oder Bewertung.

**Empfehlung zur weiteren Erprobung ist D1:** Die Tauschvorlage `2 H + 3 Z + 13 E = 243` lässt sich in `2 H + 4 Z + 3 E = 243` umformen und zurücknehmen. Darstellung und symbolischer Wert stehen nebeneinander; ein Tausch erhält den Wert, Hinzufügen/Entfernen verändert ihn nachvollziehbar. Der Bereich ist 0–999; statt mehr als 30 gleichen Einzelobjekten wird die weitere Anzahl gezeigt. Unausführbare Aktionen verändern den Modellzustand nicht. Diese Empfehlung ist eine begründete Entwurfsentscheidung für das konkrete Stellenwertziel, kein allgemeiner Sieger für alle Fächer oder vorgeschriebener Extra-Klick bei jedem späteren Faktenabruf.

D2 bewegt den Stundenzeiger kontinuierlich mit den Minuten; die 12-Stunden-Grenze ist sichtbar. D3 prüft zwei verschiedene vollständige **Schrittfolgen**, nicht automatisch zwei grundsätzlich unterschiedliche Strategien. D4 bildet ausschließlich `happy/unhappy/happiness/unhappiness` und die zugehörige begrenzte Bedeutungsauswahl ab. D5 trennt Textbeleg und Ursache; eigene Begründungen bleiben menschlich zu beurteilen. D6 erhält die Daten 3/5/2 und den Nullpunkt bei Skalenwechsel. D7 ist ausdrücklich ein **synthetisches qualitatives Modell** mit der deklarierten Annahme glatt→weit/rau→kurz, ohne reale Messwerte, SI-Einheiten oder Vorhersage für ein echtes Spielzeugauto. Eine vom Modell abweichende Vorhersage bleibt ein gültiger Anlass zum Besprechen, kein unzulässiger Versuch.

##### Quellen und wartbare Quelle

Die vorhandenen 14 Quellen bleiben erhalten. V6 ergänzt Funktionsbeschreibungen von MLC Number Pieces/Math Clock, den EEF-Digitalleitfaden, gezielt gelesene Oxford-Buchstellen, drei tatsächliche Studien und den PhET-Guided-Inquiry-Leitfaden. Im zentralen Empfehlungsbereich steht das kurze EEF-Zitat „Define a learning need first“ mit direktem Link und gedruckter Seite 6. App-Funktionen werden als Funktionsbelege bezeichnet; das Buch begründet Denkhandlungen und ist keine digitale UI-Vorlage. Keine Buchgrafik, Aufgabe oder App-Implementierung wurde kopiert.

Der Studienbereich nennt die Settings und Grenzen: Bruchunterricht in Klassen 3/4 ohne signifikanten Gesamtvorteil virtueller Materialien (Moyer-Packenham et al., 2013), physische Stellenwertmaterialien und Anleitung statt Digitalnachweis (Osana et al., 2017), sowie eine gemischte physische/virtuelle quasiexperimentelle Intervention ohne isolierbaren Digitalanteil (Siller & Ahmad, 2024). Daraus wird kein Wirksamkeitsversprechen für Big Quest oder dieses Labor abgeleitet. Vollständige Bibliographie und präzise Fundstellen stehen in der Programmdokumentation und im Artefakt.

[bedienlabor-digital.mjs](../prototypen/bedienlabor-digital.mjs) ist die einzige wartbare V6-Quellbasis: Quellen/Demodaten, reine serialisierbare Modellfunktionen `digitalModels()` sowie isolierte Darstellung/Bedienung. Der bestehende Erzeuger bettet daraus CSS, JSON und Runtime in das eine Offline-HTML ein; im Browser gibt es keinen Import dieser Module und keine Produktanbindung. Die stabilen Laufzeit-IDs und der lesende Prüfzugang `window.BQ_LAB_DIGITAL.data/getState()/exportText()` sind dokumentiert. V4-Bestands-JSON und V5-Alternativen-JSON sind gegenüber `b92cf80c303de45dec8fc5b2dbde4980fe455345` **bytegleich**.

##### Tatsächliche Entwicklerprüfung

Ausführung: freigegebene tatsächliche Codex-Vertretung `dev_digital_labor_v6_20261130` im eigenen Produkt-Worktree/Zweig `bq-ui-digital-dev-20261130` / `mock/bedienlabor-digital-v6-20261130` ab `b92cf80c303de45dec8fc5b2dbde4980fe455345`. Atlas recherchiert, dokumentiert, integriert und prüft unabhängig; der tatsächliche Rechercheworker liefert zusätzliche Quellen. Kein behaupteter Claude-/Forge-Lauf.

**Finale HTML-Bytes:** 1.534.353 Byte; SHA-256 **`214486ba4d82159eedd39cbe25a265321dcc43e1a24f9281241f0407b0c20764`**.

- `node docs/prototypen/bedienlabor-bestand-erzeugen.mjs` reproduziert die finalen Bytes. Aktive Wörterliste im gesamten HTML ohne Treffer; `git diff --check` ohne Befund.
- Reine Modellprobe auf finaler Quelle: 1.000 D1-Aktionen mit Bereich 0–999, nichtnegativen ganzen Stückzahlen und Werterhaltung aller Tausch-/Entbündelaktionen. Nicht ausführbare Aktionen erhalten den gesamten vorherigen Modellzustand. D2-Grenzwechsel 0↔719 korrekt. D6 weist wissenschaftliche Schreibweise `1e1` ab und akzeptiert dezimale `10`.
- Breiter eigener Offline-Chromium-Lauf auf HTML-SHA `e37a6a2bda3643b2f6c29c4f11a014ee2c4d7c517b3271e775b1fe2f43da895f`: alle sieben leeren Aufgaben ohne unberechtigte Richtigmeldung; gezielt falsche und korrigierte Zustände; D1-Tausch und Undo, D2-Zeigerwinkel 107,5° bei 3:35, D3-Wege 10+8 und 6+12, D4-Schreibwechsel, D5-Belege, D6-Skalen und Rückmeldungsinvalidierung, D7-Vorhersagepflicht und Vergleich trotz abweichender Vorhersage. Sieben Sprach-/Papierwege mit exaktem Zustandserhalt, TXT-Download mit sieben eigenen Notizen und Quellen, neues Dokument ohne Bearbeitungen. **42 Ansichten** aus sieben Demos × DE/EN × 375/768/1440 px ohne Seitenüberlauf. Original-Gruppenreview nach Rückkehr unverändert. **0 JavaScriptfehler / 0 automatische Netzwerkanfragen.**
- Nach den beiden letzten reinen Guard-Präzisierungen gezielt erneut auf den finalen Bytes: D1-Tausch per emuliertem Touch, D6 ungültige `1e1`/gültige `10` per Tastatur, Profil-Einstieg und Rückkehr mit erhaltenem Originalreview sowie ein tatsächliches A4-Browser-PDF ohne vorherige Arbeits-/Reviewtexte. **0 JavaScriptfehler / 0 automatische Netzwerkanfragen.** Die Darstellungs- und Datenstruktur blieb gegenüber dem breiten Lauf unverändert.

Eigene Texte und Einschätzungen bleiben getrennt von Modellantworten; Undo/Reset betrifft die Aufgabe, nicht die Reviewnotiz. Sprachwechsel erhält den Stand. Papier enthält einen leeren eigenen Arbeitsauftrag, bei D7 einen Versuchsplan; keine früheren Eingaben werden mitgedruckt. Alle Daten bleiben im RAM, bis ein ausdrücklicher Export erfolgt. Keine externe Laufzeit, Speicherung, neue Infrastruktur oder App-Integration.

##### Unabhängige Schlussprüfung und Programmdokumentation durch Atlas

Atlas erstellte die kanonische [Programmdokumentation V6](../konzept/bedienlabor-digitale-lernaufgaben.md): Status/Version, Empfehlung REC-01, Vergleich sinnvoller Varianten, Lernzielmatrix D1–D7, konkrete Programmverträge und Formeln, Zustands-/Rückmeldungsgrenzen, Quellenregister samt Studienpopulationen, Abnahmematrix und ausdrücklich offene Produktionsintegration. Die Entwicklungsvertretung las den Vertrag zusätzlich gegen ihre Umsetzung. Empfehlung und Erprobungsauftrag werden darin nicht als beschlossene BQ-Integration dargestellt.

Die tatsächliche Quellenrecherche erfolgte durch `scout_digital_labor_sources_20261130` und Atlas. Scout öffnete die drei Originalstudien sowie App- und Methodenquellen; Atlas öffnete die Studien zusätzlich, überprüfte EEF-Zitat und App-Dokumentationen und las die konkret genannten Oxford-Buchstellen der bereitgestellten Ausgabe. Nicht erreichbare Volltextmirrors und reine JavaScript-Hüllen von Appseiten werden nicht als geprüfte Funktions- oder Wirkungsbelege verwendet. Die Stellenangaben und die eigenständige Ableitung sind im Dokument nachvollziehbar.

Auf den **finalen HTML-Bytes `214486ba4d82159eedd39cbe25a265321dcc43e1a24f9281241f0407b0c20764`** führte Atlas unabhängig aus:

- Alle sieben Demos tatsächlich über die Oberfläche bedient: leer, gezielt unpassend, korrigiert sowie passende geschlossene Zustände; D7 bestätigt nur den Modellvergleich. D1-Tausch und Undo, gekoppelte Uhrzeit, eigene unterschiedliche Rechenschritte, Wortschreibwechsel, zusätzliche unpassende Textmarkierung, identische/unterschiedliche Skalen und Vorhersagepflicht sind geprüft. Sprache, eigene Erklärungen, Notizen, Einschätzung, Export aller sieben Demos, Papierweg, Rückkehr und neues Dokument bestanden. **0 JavaScriptfehler, 0 automatische Netzwerkanfragen** im abschließenden Offline-Funktionslauf.
- **70 Ansichten:** sieben Demos × DE/EN × 320/375/768/1024/1440 px ohne horizontalen Seitenüberlauf; Quellenstellen je Demo vorhanden. Stellenwert- und Rechenwegansicht zusätzlich visuell gelesen.
- **14 tatsächlich erzeugte A4-Browser-PDFs**, je Demo DE/EN. Textauslese bestätigte, dass zuvor eingegebene Erklärungs-/Reviewmarker nicht enthalten sind; keine Eingabe-/Reviewsteuerung auf dem leeren Papierauftrag. Keine physischen Ausdrucke behauptet.
- Gefüllte richtige Bestandsantwort samt Gruppenreview und eigene V5-Bearbeitung blieben über den neuen Digitalbereich exakt erhalten. Alle zehn bisherigen Medien-Hin-/Rückwege funktionieren weiter. Zusätzlich per emuliertem Touch: Einstieg aus dem Bestand, Bündeln, Papier-Druck-CSS bei aktivem Bestandsmodus und Rückkehr mit erhaltenem Originalzustand.
- Reine Modelle unabhängig kontrolliert: 1.000 D1-Aktionen mit nichtnegativen ganzzahligen Anzahlen, Wert 0–999 und unverändertem Wert bei Tauschaktionen; sieben konkrete Modell-/Grenzfallgruppen. Nach den letzten Guard-Präzisierungen gesondert: unzulässige D1-Aktionen bewahren den vollständigen Zustand; D6 lehnt `1e1` ab und akzeptiert `10`. Das ist Softwareprüfung, keine pädagogische Wirksamkeitsprüfung.

Die Lieferung `e512aa73dc96c921e17cffddf5774eb86f523136` wurde als `b703b91` in den bestehenden PR-Zweig übernommen. Der Erzeuger reproduzierte nach Integration dieselben finalen Bytes. Vorherige erfolgreiche Proben auf `a99c335…` und `e37a6a2…` sind keine Ersatzbehauptung für die genannten finalen Läufe. Diff/Dateiumfang sowie Wörterliste für HTML und neues Programmdokument wurden zusätzlich geprüft.

Die bisherigen Grenzen gelten weiter: identische HTML-Bytes mit `page.setContent` statt administrativ gesperrter direkter Datei-Navigation; kein echtes iPad/Safari, kein Screenreader-Abnahmelauf, kein physischer Ausdruck oder Lernwirksamkeitstest. Die unveränderte BQ-Vollsuite wurde nicht erneut ausgeführt.

#### Verantwortliche und nächster Schritt

Umsetzung: tatsächliche freigegebene Codex-Entwicklungsvertretung `dev_agnostic_ui_mock_20261128`, zuerst eigener Produktzweig `mock/lernaufgaben-ui-dev-20261128`; für die Familienfortschreibung neuer Worktree/Zweig `bq-ui-familien-dev-20261128` / `mock/lernaufgaben-familien-dev-20261128` ab PR-Kopf `c076551eb60787d0d19dc6a1a33d5147736d4bee`, HTML-Lieferung `49fa7cf5235d860175d4b4210adcffe2356b2725`. Atlas führt im unveränderten PR-Zweig `mock/lernaufgaben-ui-20261128` zusammen und prüft Quellen und Bedienung selbst. Es wurde kein Claude-/Forge-Lauf behauptet.

Medienwege V3: dieselbe tatsächliche Codex-Vertretung im neuen Worktree/Zweig `bq-ui-analog-dev-20261128` / `mock/lernaufgaben-analog-dev-20261128` ab `f3b3589236dc019b0a614dd0a26edc3304b2b778`, HTML-Lieferung `1fd66e22f76ce5744fbb8b9826ac89cf746cd796`. Atlas hat sie in denselben PR übernommen und wie oben beschrieben selbst geprüft.

Bestandsmodus V4: tatsächliche Codex-Vertretung `dev_bedienlabor_familien_v4_20261129`, Produkt-Arbeitskopie `bq-ui-familien-dev-20261129` / Zweig `mock/bedienlabor-familien-v4-20261129` ab `75ad55d`, Lieferung `0322166e51398689aa316f314947f095cefd6b9e`. Atlas hat unabhängig geprüft und in denselben PR übernommen. Die saubere zusätzliche Arbeitskopie wurde nach Übernahme entfernt; keine weitere Quelle oder Archivkopie wurde angelegt. Der bestehende PR-Arbeitszweig bleibt für die Besprechung erhalten.

Alternativen V5: dieselbe tatsächliche Codex-Vertretung mit eigenem Folgeauftrag im Produkt-Worktree `bq-ui-alternativen-dev-20261129`, Zweig `mock/bedienlabor-alternativen-v5-20261129` ab `68bbc492d27fa0e7918fc0c9308931cc263595ed`. Rechercheworker Scout arbeitete nur lesend ohne zusätzliche Kopie. Atlas integrierte, prüfte unabhängig und entfernte die saubere Entwickler-Arbeitskopie nach Übernahme. Temporäre Browser-PDFs und Bildschirmbilder wurden ebenfalls entfernt. Einzige dauerhafte Quelle bleibt das Produkt-Repo mit diesem PR-Zweig.

Digitale Varianten V6: tatsächliche Codex-Vertretung `dev_digital_labor_v6_20261130`, Produkt-Worktree/Zweig `bq-ui-digital-dev-20261130` / `mock/bedienlabor-digital-v6-20261130` ab `b92cf80c303de45dec8fc5b2dbde4980fe455345`. Rechercheworker `scout_digital_labor_sources_20261130` arbeitete nur lesend ohne weitere Arbeitskopie. Atlas schrieb das kanonische Programmdokument, integrierte und prüfte unabhängig. Die saubere Entwickler-Arbeitskopie und temporäre Browser-PDFs/Bilder wurden nach Übernahme entfernt. Der bestehende PR-Arbeitszweig bleibt zur Besprechung erhalten; keine Agentarium-/Archivkopie wurde angelegt.

Peter bespricht anschließend den Entwurf. Umfang und Freigabe einer späteren BQ-Integration werden getrennt festgelegt. Kein Main-Merge und keine App-Veröffentlichung aus diesem Auftrag.

</details>
