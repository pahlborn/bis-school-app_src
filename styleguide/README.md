# Big Quest · [Aktueller Gesamtstyleguide 8](../docs/styleguide/README.md)

[Freigegebene HTML-Datei](../docs/styleguide/stand-8/Big-Quest-Styleguide-8.html) · [Änderungsprotokoll](../docs/styleguide/stand-8/AENDERUNGEN.md)

## Archiv · [Gesamtstyleguide Stand 7](stand-7/index.html)

[Änderungsprotokoll](stand-7/AENDERUNGEN.md) · 13.12.2026. Start über `styleguide/stand-7/index.html`. Die Vorversion in diesem Verzeichnis bleibt als Referenz für bestehende App-Tests erhalten. Die gemeinsame Datei `bausteine.css` und die unveränderten Seitenmodule werden weiterverwendet. Stand 7 dokumentiert den damaligen Zielzustand.

# Big Quest Styleguide · Lieferungen 1–3

Freigegebener Auftrag: [Lieferung 1](../docs/konzept/auftrag-atlas-styleguide-lieferung1.md). Basis main nach PR #353: cb36cc5b8dbc8c677ff3239b774b38b4b8bf3a58. Die App und ihr Build sind nicht verändert.

## Lokale Benutzung

Den Repo-Ordner vollständig lokal öffnen und `styleguide/index.html` im Browser starten (kein Login, kein externer Dienst). Alternativ Repo-Wurzel mit `python3 -m http.server 8765 --bind 127.0.0.1` lokal ausliefern und `http://127.0.0.1:8765/styleguide/` öffnen. Die Referenzbilder liegen bereits unter `docs/styleguide/bilder/`; beide Ordner müssen relativ zueinander erhalten bleiben. Der private Klickdummy-Link wird ausschließlich im laufenden Browser in der dafür vorgesehenen Eingabe eingetragen, nicht im Repo oder im Einstellungsexport.

Zugang nach Auftrag Lieferung 2: Claude stellt den Stand nach Merge auf Peters private Seite; Atlas richtet keine Veröffentlichung oder automatische Auslieferung ein.

## Architektur

- `index.html`: Styleguide-Rahmen und Bedienfeld; `styleguide.js`: gemeinsame HTML-Baustein-Funktionen, Demo-Zustände, Auswahl/Export und Hash-Navigation. Keine realen Accounts, Evaluationsinhalte, Codes, API- oder Synchronisationsanfragen.
- `bausteine.css`: einzige Stilquelle; eingebettete, unveränderte Fredoka/Nunito aus dem bestehenden Repo (SIL Open Font License). BQ-Klassen haben den Präfix `bq-`, die Arbeitsoberfläche ist durch `.sg` gekapselt. In der App später CSS unverändert übernehmen und dieselben Klassen verwenden; keine CSS-Kopie anfertigen. Die tatsächlich nächste App-Integration bleibt eigener Auftrag.
- Änderungen am sichtbaren Zustand setzen ausschließlich Datenattribute und Laufzeit-CSS-Variablen. Die Voreinstellungen stehen im CSS. Speicherung optional in localStorage; alle Einstellungen bleiben auch ohne Storage in der aktuellen Sitzung funktionsfähig.
- Vergleich auf allen verfügbaren Seiten: Soll-JPEG und BQ haben beide eine feste Breite von 820 CSS-px, ohne Skalierung. „Klickdummy / BQ / Beide“ schaltet bei jeder Bildschirmbreite um; einzelne Ansichten beginnen an derselben Position. Desktop nebeneinander, Handy untereinander; bei weniger verfügbarem Platz den Vergleich seitlich wischen. „Alle BQ-Seiten“ bleibt responsiv und zeigt alle verfügbaren BQ-Seiten untereinander bis zur gewählten Breite 390/1280. Kein Skalieren echter Tippflächen unter 44px.
- Die Kontrastprüfung im Bedienfeld vergleicht die dort benutzten semantischen Text-/Flächen-Paare und meldet <4,5:1. Die automatische Prüfung misst zusätzlich sichtbare berechnete Vorder-/Hintergrundfarben, inklusive transparenten Vorfahren. Keine allgemeine WCAG-Zertifizierung.

## Abgleich und Abweichungen (historischer Stand Lieferung 1)

Die Soll-Werte in der Bestandsaufnahme und die sichtbaren Vorlagen-Seiten 1 und 4 sind Ausgang. In der Bestandsaufnahme noch nicht gemessener Hintergrund wurde aus den beiden JPEGs als ungefähr #EEF2FB abgelesen (JPEG-Quantisierung); eine erneute Live-CSS-Abfrage lief in einen Timeout. Hinweisflächen sind aus den Soll-Farbrollen/pastelligen Bildflächen abgeleitete Entwurfswerte; Dunkelpalette ist eine AA-taugliche Ableitung, da kein dunkles Soll-Artboard belegt ist. Das sind **keine beschlossenen Werte**.

- Tippflächen: Mindestmaß 44×44 CSS-px; Vorlage teilweise 24–40px hoch (Schalterspur 38×22 bzw. 32×18 bleibt bewusst optisch klein). Auch eigenständige Links, Segmente, Flaggen und symbolische Knöpfe haben größere Wirkflächen; dadurch mehr Höhe/Umbruch. Echte Fließtextlinks sind ausdrücklich ausgenommen (siehe Lieferung 2B).
- Soll-RS #D9534F mit Weiß erreicht 3,96:1. Die gefüllte Variante verwendet #B53835 mit Weiß (mindestens 4,5:1), die kompakte Evaluations-Karte verwendet die weiche Signalfarbvariante.
- Seite 1 in der Voreinstellung ohne Kinder-Markenkopf (G.4); Coming up auf Seite 1 nach korrigiertem Auftrag entfernt (nicht in der Vorlage); die Meldungsleiste bleibt erhalten. Seite 4 enthält wie im Soll lediglich den erklärenden Verweis auf Coming up. Die eigene Fachansichts-Seite folgt in Lieferung 2A. Texte/Anordnung aus der am 02.12.2026 tatsächlich gelesenen sichtbaren Vorlage. Die vollständigen Inhaltsaufnahmen (820×1653 und 820×2993) wurden aus überlappenden Bildschirmaufnahmen ohne Reskalierung zusammengesetzt; der jeweils untere 67px-Rand ist wegen der überlagernden Claude-Anmeldeaufforderung nicht enthalten (keine Inhalte fehlen). Die ursprünglichen Bestandsaufnahme-Ausschnitte bleiben unverändert. In der öffentlichen Vorlage nicht aufgeklappte Questgruppen besitzen reine Beispielzeilen aus den Fach-/Questnamen; keine fremden Evaluationstexte.
- BQ-Seiten sind rein grafische interaktive Beispiele; Handbuch, Hilfe, Evaluationsübernahme, Abmelden usw. werden nicht mit Produktfunktionen verbunden. Ein ausgewählter Demo-Fokusmodus hat eine sichtbare Rückfrage. Die Browserfenster-Variante bleibt eine simulierte Darstellung.
- „App heute“ ist eine Vergleichsvoreinstellung für die gemeinsamen Werte (keine exakte Kopie der damaligen App-Implementierung). Mindesttippflächen bleiben in beiden Presets erhalten.

### Bausteine nach erneuter Claude-Durchsicht (02.12.2026)

- Questbalken mit einem gleich großen Marker je dargestellter freigegebener Quest: Maths RS/C/E/C umrandet/noch nicht geübt; Science 3× noch nicht geübt; English M umrandet und 3× noch nicht geübt; Deutsch und Library & Reading je 2× noch nicht geübt. Die Legende zeigt kleine Quadrate und erklärt den umrandeten Ausgangspunkt. Die Titel-Fortschrittspunkte bleiben davon unabhängig. „Questanzeige“ im Bedienfeld wählt Balken (Klickdummy) oder Punkte (App heute), mit identischen Zuständen, einschließlich Speicherung, Reset und Export. Farbzustände zusätzlich als zugängliche Textalternative.
- Kapitälchen für Gefallen-Etiketten und eigener Fragekasten für Explain it to me.
- Fokusthemen in drei Gruppen mit Learning-goal-, Areas-of-Development- und Übungsstand-Schildern, umrandeten Bewertungskürzeln und zugehörigen Aktionen. Meldungsschilder und farblich gekennzeichnete Questzeilen (neu, Areas of Development, Meldung) mit textlicher Bezeichnung. Übungsblätter mit echten Fortschrittsanzeigen 0/6, 3/6, 6/6 und Statusschildern. Die Komponenten sind jeweils auch im Katalog enthalten. Farben der nicht texttragenden Questmarker separat von AA-Textkontrasten; JPEG-Werte sind Näherungen, Dunkelfarben Ableitungen. Die 44px-Tippflächen lassen die BQ-Seiten weiterhin höher ausfallen als das Soll-Bild.

### Option „Kopf im Elternbereich“ (Peter, 02.12.2026)

„Kopfzeile Elternbereich“ bleibt Voreinstellung (S. 1 bisherige Elternkopfzeile, S. 4 bisheriger Rücklink/Titel wie im Klickdummy). „Kopf wie im Kinderteil“ ergänzt auf beiden Seiten nur den frei stehenden, linksbündigen Markenblock oberhalb der Elternkopfzeile. Die Navigation und Kind-Auswahl bleiben darunter erhalten; S. 4 erhält sie in dieser Variante zusätzlich. Katalog zeigt beide Bauformen gleichzeitig. Einstellung ist unabhängig vom übrigen Preset, speicherbar und exportierbar; Reset stellt den Elternkopf wieder her.

Quelle: App 0.163.0-beta, main `78f01992e26dab210a11eec42edc0da5afd9d5f6`, `index.html` L76–82, L103, L474, L611, L635–638, L3275. Bestandsaufnahme: Kinderkopf-Bilder 390/1280. Fredoka 600, Titel 38,4px (≤380px 25,6px), Motto 13,6px mit .04em Zeichenabstand; Markenblock ohne Karte und 8px Titel/Motto-Abstand, Adventsymbol 🕯️ wie zuvor. Nach Peters Korrektur vom 02.12.2026 entfallen Begrüßung und Kinderinformationszeile einschließlich ihrer CSS-Bausteine und Katalogbeispiele. Die eigentliche Elternkopfzeile bleibt unverändert. Außerhalb dieser Kopfvariante gelten weiterhin die gewählten Styleguide-Farb-/Gestaltungstokens.

## Automatische Prüfung und Bildbelege

`CHROMIUM_PATH=/usr/bin/chromium node styleguide/pruefen.mjs --bilder` (oder vorhandenen Playwright-Chromium ohne CHROMIUM_PATH nutzen). Ausführung lokal mit temporärem HTTP-Server, ausschließlich Styleguide-Dateien und den zwei Soll-JPEGs. Die App wird nicht gestartet.

Eigencheck Atlas nach Katalogkorrekturen am 02.12.2026: 64 gerenderte Seitenkontexte, 4310 Tippflächen-Stichproben, keine unter 44×44; sichtbare Textpaare in Klickdummy hell/dunkel >=4,5; kein JavaScript-/HTTP-Fehler. Funktionsprüfungen zusätzlich: Presets, Warnung/Reset, Varianten und Navigation, Kopiertext, Umschaltung Desktop/Handy, gleiche 820px-Breiten, kein Wortumbruch in Segmenten, Fokusmodus/Rückfrage, Tastatur-Schalter, gesperrter Storage. 44 JPEG-Bilder: ursprüngliche 16 mit geöffnetem Panel, acht Korrekturbelege sowie 20 Kopfvarianten-Belege (16 Kombinationen aus Seite, Kopf, Breite, Farbmodus plus vier 1720px-Gleichmaßstabsvergleiche); siehe [Bildmatrix](../docs/styleguide/lieferung1-bildmatrix.md). Physisches iPad/Safari nicht geprüft. Der geöffnete mobile Bedienbereich liegt absichtlich als schließbares Bedienfeld über dem unteren Viewport; die vollständige Seite kann gescrollt werden.

Unabhängige Prüfung: Sentinel bestätigte am ersten Liefercommit b16c01b2e9124ec021384e020a6ae7ca1c1c0f7a 48 automatische Fälle sowie separat 12 Browserfälle/956 Tippflächen-Stichproben, Kontrast, Gruppenlogik, Export und Storage-Ausfall. Argus fand dort fehlende Beispiele in Questschalter, Navigation, Aufklapper sowie Listen-/Fachzeilen; diese wurden im Folgecommit ergänzt, einschließlich tatsächlich blockiertem deaktivierten Aufklapper. Keine Claude- oder Kundenfreigabe daraus ableiten.

## Lieferung 2 · Teil A (02.12.2026)

Freigegebener [Auftrag](../docs/konzept/auftrag-atlas-styleguide-lieferung2.md), Basis main `b470880`. Seiten 2, 3, 5–11 und 14 ergänzen die verfügbaren Vergleichsseiten 1/4; Kinderseiten 12/13/15 bleiben für Teil B. Alle neuen Bausteine sind in derselben CSS-Datei und im Katalog. Die Seite „Alle BQ-Seiten“ bietet die responsive Ansicht; der direkte Soll/BQ-Vergleich bleibt 820px je Spalte. Die zusätzlichen JavaScript-Dateien liefern ausschließlich lokale HTML-Demos und Navigation, ohne App-, Konto- oder Datensynchronisationslogik.

Die dritte Voreinstellung **Auswahl Peter (02.12.)** übernimmt Klickdummy-Werte mit dezentem Schatten, Knöpfen mit Schatten, zwei Fachkacheln, freiem Big-Quest-Kopf und Farbmodus „Folgt dem Gerät“. Der Modus reagiert auf Änderungen am Betriebssystem; Hell/Dunkel sind manuell weiterhin auswählbar. Klickdummy ist der Startwert ohne gespeicherte Auswahl.

Prüfung: `CHROMIUM_PATH=/usr/bin/chromium node styleguide/pruefen-lieferung2.mjs --bilder`. [Bildmatrix und Abweichungen](../docs/styleguide/lieferung2-a-abgleich.md). Kein Deployment.

## Lieferung 2 · Teil B (02.12.2026)

Seiten 12, 13 und 15 ergänzen die übrigen Kinderseiten gemäß [Auftrag](../docs/konzept/auftrag-atlas-styleguide-lieferung2.md). Damit sind alle 15 Seiten als maßstabsgleiche Soll/BQ-Vergleiche verfügbar. Kinderseiten zeigen den dort dokumentierten warmen hellen Hintergrund und die gemeinsame abgeleitete Dunkelpalette. Keine Elternnavigation im Kinderteil.

**Fließtextlinks (WCAG 2.2, 2.5.8 – Inline-Ausnahme):** Nur ausdrücklich als `.bq-inline-link` gekennzeichnete Links mit tatsächlichem Textkontext verwenden die normale Inline-Typografie ohne Padding, künstliche Abstände oder 44px Mindesthöhe. Die 44×44-Regel bleibt für Knöpfe, Schalter, eigenständige Links und alle sonstigen Controls bestehen. Katalog zeigt beide Linkarten. Tests prüfen Kontext, Unterstreichung, Zeilenhöhe, Satzzeichenabstand und weiterhin Textkontrast. Historische Fotos aus Lieferung 1/2A bleiben unverändert; aktuelle Korrekturbelege sind in der 2B-Bildmatrix.

Prüfung: `CHROMIUM_PATH=/usr/bin/chromium node styleguide/pruefen-lieferung2-b.mjs --bilder`; [Bildmatrix und Abweichungen](../docs/styleguide/lieferung2-b-abgleich.md). Kein Deployment.

## Lieferung 3 (Peter, 03.12.2026)

Die Entscheidungen aus dem freigegebenen Auftrag `docs/konzept/auftrag-atlas-styleguide-lieferung3.md` (PR #375) ersetzen an den bezeichneten Stellen den bisherigen Klickdummy. Referenzbilder 1–15 unverändert; Seite 16 hat bewusst kein Gegenstück. Alle bisher vorhandenen Voreinstellungen bleiben. „Klickdummy“ ist weiterhin der frische Startwert; die strukturellen Entscheidungen gelten in allen Voreinstellungen.

- Gemeinsame Eltern-Kopfzeile auf 1–11, 14, 16: Kinderwahl als Teil des Titels, Hilfe und Menü mit Sprachworten. Native Knöpfe mit aria-expanded/controls, Escape und Außentipp schließen die tatsächlich geöffneten Popups und setzen Fokus zurück. Titel/Motto nur auf Seite 1, wenn die Kopfvariante gewählt ist. Frühere Flaggen-Sprachwahl im Bedienfeld entfällt, da kein gültiger Aufbau mehr.
- Übersicht: ruhige Textzeilen, einziger neuer Regler „Übersicht: Evaluation“ mit/ohne; zeigt den vorgesehenen Hinweis als Beispieldarstellungszustand, keine vollständige Datensimulation.
- Hilfe, Familienformular, gemeinsame Verlassen-Rückfragen und „Über Big Quest“ nach Auftrag. Die Rückfragen haben keinerlei externe Wirkung, Daten bleiben Beispieldaten.

Prüfung: `CHROMIUM_PATH=/usr/bin/chromium node styleguide/pruefen-lieferung3.mjs --bilder`; [Bildmatrix/Abweichungen](../docs/styleguide/lieferung3-abgleich.md). Kein Deployment.

## Lieferung 4 (05.12.2026)

Der Inhaltsabgleich aus `docs/konzept/inhaltsabgleich-styleguide.md` ist die Grundlage; die tatsächlichen App-Texte stammen aus `f61022e` (PR #387), H01–H04 und die bestätigte Einladung haben Vorrang. Die unveränderten Sollbilder bleiben der Vergleich. Neue Seiten 17 und 18 ohne Klickdummy-Gegenstück. Im Bedienfeld: Eltern, Lehrkraft oder Admin sowie Normal, Laden oder Fehler. Administration ist nur in Admin sichtbar. Alle Daten und Abläufe sind Anschauungsbeispiele (keine Anmeldung, keine externen Datenaktionen).

## Stand und Umsetzungsstatus

`stand.js` ist die einzige Quelle für die Stand-Zeile (letzte gemergte Lieferung, Lieferdatum, zuletzt abgeglichene App-Version) und den Status jeder Seite. Hauptseite, Seitenkopf und „Alle BQ-Seiten“ lesen daraus; keine dieser Angaben gehört zur BQ-Vorschau oder in die App.

Die drei Schilder verwenden vorhandene Schild-Bausteine aus `bausteine.css`:

- **Geplant · noch nicht vollständig in der App:** Die App zeigt die Styleguide-Seite noch nicht oder erst teilweise. Anfangswert für 1–11, 14, 16–18.
- **Noch nicht mit der App abgeglichen:** Kein Inhaltsabgleich vorhanden; Anfangswert für 12, 13, 15.
- **In der App umgesetzt · V [Version]:** Erst wenn Claude die konkrete Seite in der App bestätigt hat. Atlas 2 setzt dann die tatsächliche Version in einem eigenen kleinen PR in `stand.js` (Seitenwert `{state:'implemented',version:'…'}`); Atlas 1 ändert keine Styleguide-Dateien.

Bei einer neuen Lieferung werden Standnummer und Lieferdatum in derselben Datei aktualisiert; die Grundlage App nur nach einem neuen Inhaltsabgleich. Die Auslieferung und die Statusbestätigung je Seite sind getrennte Entscheidungen.
