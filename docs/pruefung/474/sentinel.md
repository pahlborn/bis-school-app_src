# Sentinel · BQ-ÜH-001 U01 R01 · #474 · 17.12.2026

Agentarium 2 · PI 03 · BQ-PI03-E03 · F-018-US03 · Ziel R01 unverändert · #466 F01. ATLAS-EL R03 6b321cd. Ausgangsstand #475 3967a661cf022ccc6b5e02f78a620fac4f1bfd63. AGENTS, Register R02 und Textleitlinie bei 236c22d5. Elternhilfe für Time & Numbers, R02 Fall 08, Variante 1 im Kontext R07.13. Fachliche Funktion und Regression. Kein Urteil zur Familienverständlichkeit oder visuellen Freigabe.

## Anwendung und Gegenprobe

* S01 R01. Lernziel ist, gerade und ungerade Zahlen zu unterscheiden. Das Kind kann in einem geänderten Satz von Zahlen die entscheidende Stelle zeigen und seine Wahl erklären. Die erste Auswahl ist ein Beleg, keine Diagnose. Ein späterer richtiger Erstversuch verdrängt die ältere Fehlantwort.
* S02 R01. Originale Aufgaben und Optionen aus oddEven und rememberWrong mit Seed 474. Bei 223 endet genau eine der vier Zahlen auf eine ungerade Ziffer. Bei 1,068 ist die 8 für die gerade Zahl entscheidend. Jede Optionsmenge rechnerisch unabhängig gegen den Aufgabentext geprüft. Lehrwerksbezug aus #466 A01 R02 nur mittelbar, kein Zugriff auf Unterrichtsoriginale. Keine Zuschreibung zur Schule.
* S11 R02. Zum Einstieg fragen „Welche Ziffer steht ganz rechts?“ bzw. “What’s the last digit?” Für die Entscheidung reichen Endziffern. Kein Wechsel zur Punktedarstellung für diesen Zahlensatz. Die Prüfung erwartet die passende Gesprächsfrage im selben Block wie Originaloptionen, erste Wahl und Lösung. S03 und S04 bleiben offen.

## Ausgangsprüfung

In der Quelle auf 3967a661 bei UTC und BQ_SEED=474 mit Node 24.22.3, Playwright Chromium, 63/63 vorhandene Tests grün. tests/module/{glance,f018-argus,f018-rechte,f018-verlauf}.test.mjs und tests/sohelfen.test.mjs mit --test-concurrency=2, sentinel-base.log. Gegenprobe der vier neuen Browserfälle 4/4 rot am fehlenden Status, sentinel-red.log und sentinel-red-short.log. Die getrennte Navigationsprobe am Altstand ohne neue Produktanforderungen gelang einschließlich Übungsblatt und Fremdkind-Direktlink, sentinel-pre.log und sentinel-rights.log.

Geprüft wird lokal mit isoliertem Kontenserver, gesperrtem externem Transport, synthetischen Konten, echtem Login und vorbereiteten gespeicherten Zuständen. Wechsel des Namens und optionale Freischaltung per gespeicherter Testvorgabe. Übungsblatt bis zur sichtbaren Vorschau und Speicherung, ohne Druck oder Export. Stichprobe der genannten Lernfelder, kein Abgleich des gesamten Browserzustands. Chromium-Ansichten bei 390×844 und 1280×900. Keine echten Geräte, Apple-WebView oder Familienprobe.

## Integration und Nachprüfung

Erster Lauf Node 22.24.0 bei Start-SHA-256 3345dc48… mit den 63 Alt- und vier neuen Browserprüfungen, sentinel-run1.log. 63/67 grün. Drei eigene Prüfungen suchten die Optionen innerhalb der Aufgabenüberschrift. Die vier Optionen stehen in einem eigenen Absatz unmittelbar danach. Selektor berichtigt, alle vier Optionen samt Reihenfolge und Trennzeichen sowie Wahl und Lösung exakt geprüft. Die vierte Abweichung war die bisherige Quellenzeile in tests/sohelfen.test.mjs Zeile 57. Atlas hat die alte Anforderung an R06 angeglichen. Quelle intern erhalten, sichtbare Quellenzeile ausgeschlossen. Browserwiederholung Node 24 in sentinel-run2.log 4/4 grün.

Mit der übersetzten Aufgabenfrage und Kontrolle des wirksamen hellen bzw. dunklen Themas je 73/73 in sentinel-run3.log und sentinel-run4.log bei Node 22.24.0. Zusätzlich zu obiger Auswahl tests/elternbereich-e1.test.mjs und tests/elternbereich-e2.test.mjs. Während beider Läufe wechselte index.html. Diese Nachweise belegen nur den Entwicklungsverlauf. Der anschließende gezielte Altvergleich mit 8b26c9ea schlug in tests/paket-s-teil3-schritt1.test.mjs Zeile 125 fehl, siehe sentinel-historical.log. Genau der sichtbare Status und die entfernte Quellenzeile unterschieden den Text nach Abgleich der beiden #446-Ideen. Den Altvergleich sowie die bisherige Behandlung der alten Fußzeile in helpRecipeSlots an Atlas gemeldet.

sentinel-negative.mjs prüft pro Sprache 20 Zustände im Sandbox-Aufruf von helpHTML, darunter 199 und 200 neuere Protokollzeilen, alleiniger Blatteintrag, spätere richtige Erstantwort, Hilfen, fehlende Antwort, Fremdtext, falsche Stufe/Familie/Fach, doppelte Vormerkung, manipulierte Grafik und doppelte Optionen. 40/40 in sentinel-negative.log und sentinel-neg2.log. Je Fall Entwicklungsstatus vorhanden und Eingabedaten unverändert. Kein Eingriff in die benachbarte Übungsstandsanzeige.

## Abschlussstand

[Commit d216cbe](https://github.com/pahlborn/bis-school-app_src/tree/d216cbebaf20de293776c757446a95463fd0357a) · index.html SHA-256 e46e0ea209017035c19130c5d37426ed8f5f7eef6049d2080346a8e02a7777e9. [Vier Browserfälle](https://github.com/pahlborn/bis-school-app_src/blob/d216cbebaf20de293776c757446a95463fd0357a/tests/module/ueh-browser.test.mjs). UTC, BQ_SEED=474, Node 22.24.0, Playwright Chromium, zwei parallele Testdateien. Laufprotokolle lokal unter work/u.

* sentinel-neg-final.log 40/40 für die oben genannten Sandbox-Bedingungen. sentinel-historical-final.log 1/1 STEP1 real quest help über den gezielten Testnamen in tests/paket-s-teil3-schritt1.test.mjs. Alter Stand 8b26c9ea mit eigener Fußzeile, neuer Stand ohne diese und mit Badge. Die weiterhin interne Angabe aus HELP_Q und beide ursprünglichen Ideen stellen den erwarteten früheren Wortlaut vollständig wieder her. CSS-Gegenproben aktiv.
* Soll für die Browserwege. Je Breite DE hell und US dunkel über die Fachwahl in Time & Numbers. Ohne Namen und bei Namenswechsel, mit 0/1/2/3 passenden Vormerkungen jeweils 0/1/2/2 Beispiele. Richtige Reihenfolge, Werte, Aufgabenfrage, Gesprächseinstieg und eindeutiger sichtbarer Status geschlossen, geöffnet und wieder geschlossen. Enter, Leertaste, Tab in die Vorschau, Beenden, Übungsblatt mit sechs unbewerteten Aufgaben und Rückweg. Nur das bewusste Anlegen des Blatts verändert unter den geprüften Feldern Blattzähler und Blattliste. Zweites Kind mit eigenem anderen Beleg. Lernfreigabe erlaubt Vorschau ohne Blatt, reine Schulfreigabe sperrt die Themenkarte, fremder Direktlink wird abgewiesen. Über alle sieben Fächer 19 zugängliche Hilfen, fünf gesperrt, nach vorbereiteter Freigabe 24, das Archiv bleibt ausgenommen.
* 73/73 im Lauf sentinel-final.log. Der Quellstand wechselte von d216cbe auf 8d04a0f. Die Testdateien behielten alle ihre Prüfsummen. Kein einheitlicher Commitnachweis für diesen Lauf.

## Ergänzung · 8d04a0f

[8d04a0f2c72dfaa7e91ebdac4efe9c7e27b321b3](https://github.com/pahlborn/bis-school-app_src/tree/8d04a0f2c72dfaa7e91ebdac4efe9c7e27b321b3) · SHA-256 index.html 847965a2b4d1c14e00b6d18da8ffabd19f4b88952c55e616cc14c9768dc79eb1. In beiden geänderten CI-Filtern wurde die Basis atlas1-bq/i01-f017-f018 ergänzt und main erhalten. Diese Aussage stammt aus dem Versionsvergleich. Über die CI-Läufe berichtet Atlas separat.

sentinel-neg-8d.log 40/40. sentinel-lang.mjs und sentinel-lang.log 12/12 isolierte Chromium-DOM-Proben an der aus helpHTML erzeugten Hilfe mit dem dazugehörenden CSS bei 390 px, DE und US mit 01.1, 01.2, 08.2, 23.1, 30.1 und 31.1. Übersetzte deutsche Fragen tragen de, bei englischen Antwortoptionen gilt en-US für die gewählte und die richtige Antwort. Zahlen folgen der gewählten Sprache. Die Bildcontainer verwenden hier die englische Originalsprache. Für beide Rechtecke ist overflow in beiden Sprachen nachweislich visible. Keine Aussage zu Sprachsynthese oder pixelgenauer Darstellung.

sentinel-8d.log 5/5 grün ohne Auslassungen. Alle vier beschriebenen Browserwege samt Rechten und Kindwechsel sowie STEP1 real quest help mit historischer Gegenprobe erfüllen das Soll. Die SHA-256-Werte der App, Browserprüfungen, des historischen Tests und zugehörigen Helfers aus sentinel-8d.sha blieben während dieses gezielten Laufs identisch. **Sentinel PASS im geprüften Umfang.** Vollständige Regression, visuelle Abnahme, Nutzerabnahme und Bereitstellung separat.

## Delta · 5d5c67b gegen 8d04a0f

[5d5c67b3d32e0b5b4c8040e272d52ea570c43efb](https://github.com/pahlborn/bis-school-app_src/tree/5d5c67b3d32e0b5b4c8040e272d52ea570c43efb), index.html SHA-256 766e4a941f89371254d65b1daef1cdfa71fe9ec0a71d5725211e1701471bc930 vor und nach Prüfung. Node 22.24.0, Seed 474. Sentinel PASS für das Delta.

* sentinel-neg-5d.log 40/40 und sentinel-lang-5d.log 12/12. Beide Ausgaben bytegleich zu den vorigen Nachweisen.
* sentinel-delta.mjs und sentinel-delta.log. parentMathVariant stimmt nach Rückbenennung der 47 Fundstellen von matchChoice zu mc bytegenau mit 8d04a0f überein. Kein Unterschied am Rechenweg.
* 40.1 mit sechs über varCtrlQ erzeugten Originalkarten je Sprache, 12/12 mit richtigem Sachverhalt, beobachteter Auswahl Prediction und R02-Einstiegsfrage. Nach S01 und S11 muss erkennbar sein, was verändert wird. Im konkreten Versuch wechselt der Rampenbelag. Auto, Standort, Steigung, Loslassen und Messbezug bleiben gleich. Die englische Originalangabe ist mit der Lösung verbunden. Bei vertauschter, fehlender oder durch Fremdtext ergänzter Erklärung in 36/36 Gegenproben kein Einzelbeispiel. S04 bleibt offen.
* Vorbehalt zum Zahlenstrahl in der allgemeinen Themenhilfe für wordprob und combos in beiden Sprachen erhalten. Die Sprunggrößen sind ein Übungsmodell, keine bestätigte schulweite Methode. Bei round, opinion und anleitung fehlt dieser sachfremde Zusatz. Keine alte Quellenzeile. Alle zehn Prüfungen bestanden.

Die Browserwege aus ueh-browser und die weiteren Zieltests dieses Commits werden separat von Atlas geprüft. Keine neue visuelle oder Nutzerabnahme.
