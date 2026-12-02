# Big Quest Styleguide · Lieferung 1

Freigegebener Auftrag: [Lieferung 1](../docs/konzept/auftrag-atlas-styleguide-lieferung1.md). Basis main nach PR #353: cb36cc5b8dbc8c677ff3239b774b38b4b8bf3a58. Die App und ihr Build sind nicht verändert.

## Lokale Benutzung

Den Repo-Ordner vollständig lokal öffnen und `styleguide/index.html` im Browser starten (kein Login, kein externer Dienst). Alternativ Repo-Wurzel mit `python3 -m http.server 8765 --bind 127.0.0.1` lokal ausliefern und `http://127.0.0.1:8765/styleguide/` öffnen. Die beiden Referenzbilder liegen bereits unter `docs/styleguide/bilder/`; beide Ordner müssen relativ zueinander erhalten bleiben. Der private Klickdummy-Link wird ausschließlich im laufenden Browser in der dafür vorgesehenen Eingabe eingetragen, nicht im Repo oder im Einstellungsexport.

Vorschlag für Peter auf dem iPad: Nach separater Freigabe **eigenständige statische HTTPS-Adresse** neben der Testinstanz mit ausschließlich diesen vier Styleguide-Quelldateien (HTML/CSS/JS, Lizenz) und den beiden Referenzbildern, ohne Anmeldung, ohne Verknüpfung zur Kinder-App. Keine Einrichtung, Veröffentlichung oder automatische Auslieferung in diesem Auftrag.

## Architektur

- `index.html`: Styleguide-Rahmen und Bedienfeld; `styleguide.js`: gemeinsame HTML-Baustein-Funktionen, Demo-Zustände, Auswahl/Export und Hash-Navigation. Keine realen Accounts, Evaluationsinhalte, Codes, API- oder Synchronisationsanfragen.
- `bausteine.css`: einzige Stilquelle; eingebettete, unveränderte Fredoka/Nunito aus dem bestehenden Repo (SIL Open Font License). BQ-Klassen haben den Präfix `bq-`, die Arbeitsoberfläche ist durch `.sg` gekapselt. In der App später CSS unverändert übernehmen und dieselben Klassen verwenden; keine CSS-Kopie anfertigen. Die tatsächlich nächste App-Integration bleibt eigener Auftrag.
- Änderungen am sichtbaren Zustand setzen ausschließlich Datenattribute und Laufzeit-CSS-Variablen. Die Voreinstellungen stehen im CSS. Speicherung optional in localStorage; alle Einstellungen bleiben auch ohne Storage in der aktuellen Sitzung funktionsfähig.
- Vergleich auf Seite 1/4: Soll-JPEG und BQ haben beide eine feste Breite von 820 CSS-px, ohne Skalierung. „Klickdummy / BQ / Beide“ schaltet bei jeder Bildschirmbreite um; einzelne Ansichten beginnen an derselben Position. Desktop nebeneinander, Handy untereinander; bei weniger verfügbarem Platz den Vergleich seitlich wischen. „Alle BQ-Seiten“ bleibt responsiv und zeigt beide BQ-Seiten untereinander bis zur gewählten Breite 390/1280. Kein Skalieren echter Tippflächen unter 44px.
- Die Kontrastprüfung im Bedienfeld vergleicht die dort benutzten semantischen Text-/Flächen-Paare und meldet <4,5:1. Die automatische Prüfung misst zusätzlich sichtbare berechnete Vorder-/Hintergrundfarben, inklusive transparenten Vorfahren. Keine allgemeine WCAG-Zertifizierung.

## Abgleich und Abweichungen

Die Soll-Werte in der Bestandsaufnahme und die sichtbaren Vorlagen-Seiten 1 und 4 sind Ausgang. In der Bestandsaufnahme noch nicht gemessener Hintergrund wurde aus den beiden JPEGs als ungefähr #EEF2FB abgelesen (JPEG-Quantisierung); eine erneute Live-CSS-Abfrage lief in einen Timeout. Hinweisflächen sind aus den Soll-Farbrollen/pastelligen Bildflächen abgeleitete Entwurfswerte; Dunkelpalette ist eine AA-taugliche Ableitung, da kein dunkles Soll-Artboard belegt ist. Das sind **keine beschlossenen Werte**.

- Tippflächen: Mindestmaß 44×44 CSS-px; Vorlage teilweise 24–40px hoch (Schalterspur 38×22 bzw. 32×18 bleibt bewusst optisch klein). Auch Links/Segmente/Flaggen und symbolische Knöpfe haben größere Wirkflächen; dadurch mehr Höhe/Umbruch.
- Soll-RS #D9534F mit Weiß erreicht 3,96:1. Die gefüllte Variante verwendet #B53835 mit Weiß (mindestens 4,5:1), die kompakte Evaluations-Karte verwendet die weiche Signalfarbvariante.
- Seite 1 ohne Kinder-Markenkopf (G.4); Coming up auf Seite 1 nach korrigiertem Auftrag entfernt (nicht in der Vorlage); die Meldungsleiste bleibt erhalten. Seite 4 enthält wie im Soll lediglich den erklärenden Verweis auf Coming up. Keine eigene Fachansichts-Seite. Texte/Anordnung aus der am 02.12.2026 tatsächlich gelesenen sichtbaren Vorlage. Die vollständigen Inhaltsaufnahmen (820×1653 und 820×2993) wurden aus überlappenden Bildschirmaufnahmen ohne Reskalierung zusammengesetzt; der jeweils untere 67px-Rand ist wegen der überlagernden Claude-Anmeldeaufforderung nicht enthalten (keine Inhalte fehlen). Die ursprünglichen Bestandsaufnahme-Ausschnitte bleiben unverändert. In der öffentlichen Vorlage nicht aufgeklappte Questgruppen besitzen reine Beispielzeilen aus den Fach-/Questnamen; keine fremden Evaluationstexte.
- BQ-Seiten sind rein grafische interaktive Beispiele; Handbuch, Hilfe, Evaluationsübernahme, Abmelden usw. werden nicht mit Produktfunktionen verbunden. Ein ausgewählter Demo-Fokusmodus hat eine sichtbare Rückfrage. Die Browserfenster-Variante bleibt eine simulierte Darstellung.
- „App heute“ ist eine Vergleichsvoreinstellung für die gemeinsamen Werte (keine exakte Kopie der damaligen App-Implementierung). Mindesttippflächen bleiben in beiden Presets erhalten.

### Bausteine nach erneuter Claude-Durchsicht (02.12.2026)

- Questbalken mit einem gleich großen Marker je dargestellter freigegebener Quest: Maths RS/C/E/C umrandet/noch nicht geübt; Science 3× noch nicht geübt; English M umrandet und 3× noch nicht geübt; Deutsch und Library & Reading je 2× noch nicht geübt. Die Legende zeigt kleine Quadrate und erklärt den umrandeten Ausgangspunkt. Die Titel-Fortschrittspunkte bleiben davon unabhängig. „Questanzeige“ im Bedienfeld wählt Balken (Klickdummy) oder Punkte (App heute), mit identischen Zuständen, einschließlich Speicherung, Reset und Export. Farbzustände zusätzlich als zugängliche Textalternative.
- Kapitälchen für Gefallen-Etiketten und eigener Fragekasten für Explain it to me.
- Fokusthemen in drei Gruppen mit Learning-goal-, Areas-of-Development- und Übungsstand-Schildern, umrandeten Bewertungskürzeln und zugehörigen Aktionen. Meldungsschilder und farblich gekennzeichnete Questzeilen (neu, Areas of Development, Meldung) mit textlicher Bezeichnung. Übungsblätter mit echten Fortschrittsanzeigen 0/6, 3/6, 6/6 und Statusschildern. Die Komponenten sind jeweils auch im Katalog enthalten. Farben der nicht texttragenden Questmarker separat von AA-Textkontrasten; JPEG-Werte sind Näherungen, Dunkelfarben Ableitungen. Die 44px-Tippflächen lassen die BQ-Seiten weiterhin höher ausfallen als das Soll-Bild.

## Automatische Prüfung und Bildbelege

`CHROMIUM_PATH=/usr/bin/chromium node styleguide/pruefen.mjs --bilder` (oder vorhandenen Playwright-Chromium ohne CHROMIUM_PATH nutzen). Ausführung lokal mit temporärem HTTP-Server, ausschließlich Styleguide-Dateien und den zwei Soll-JPEGs. Die App wird nicht gestartet.

Eigencheck Atlas nach Katalogkorrekturen am 02.12.2026: 48 gerenderte Seitenkontexte, 3280 Tippflächen-Stichproben, keine unter 44×44; sichtbare Textpaare in Klickdummy hell/dunkel >=4,5; kein JavaScript-/HTTP-Fehler. Funktionsprüfungen zusätzlich: Presets, Warnung/Reset, Varianten und Navigation, Kopiertext, Umschaltung Desktop/Handy, gleiche 820px-Breiten, kein Wortumbruch in Segmenten, Fokusmodus/Rückfrage, Tastatur-Schalter, gesperrter Storage. 16 JPEG-Bilder mit geöffnetem Panel und acht zusätzliche Korrekturbelege (beide Seiten) (echte Viewports 390/1280; Vollseiten-Capture bei 900px Viewporthöhe); siehe [Bildmatrix](../docs/styleguide/lieferung1-bildmatrix.md). Physisches iPad/Safari nicht geprüft. Der geöffnete mobile Bedienbereich liegt absichtlich als schließbares Bedienfeld über dem unteren Viewport; die vollständige Seite kann gescrollt werden.

Unabhängige Prüfung: Sentinel bestätigte am ersten Liefercommit b16c01b2e9124ec021384e020a6ae7ca1c1c0f7a 48 automatische Fälle sowie separat 12 Browserfälle/956 Tippflächen-Stichproben, Kontrast, Gruppenlogik, Export und Storage-Ausfall. Argus fand dort fehlende Beispiele in Questschalter, Navigation, Aufklapper sowie Listen-/Fachzeilen; diese wurden im Folgecommit ergänzt, einschließlich tatsächlich blockiertem deaktivierten Aufklapper. Keine Claude- oder Kundenfreigabe daraus ableiten.
