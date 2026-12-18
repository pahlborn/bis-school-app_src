# [BQ:456:D-U01:QA:QA_REPORT:V1] N01 · Erstprüfung

## 1. Auftrag und Stand

Sentinel · native Instanz `/root/sentinel_du01` · Auftrag von und Rückgabe an Atlas1-BQ. Keine persönliche Vorbefassung dieser Instanz mit der Umsetzung. Eigener Prüfbericht, kein automatisches Hostprotokoll. Datum 18.12.2026. Übernahme 16:58:08 UTC, Referenzabgleich bis 16:58:41 UTC. Das sind Zeitpunkte der Befehle auf dem Prüfrechner. Modellkosten sind unbekannt.

Big Quest, PI 07 › BQ-PI07-E01 Navigation, Auftrag D-U01 R01 zu #456. Die Statusdaten kommen von PI 08. Maßgeblich sind die fünf Entscheidungen F01 am 18.12.2026. Der ältere Hinweis in R07.30, Zeile 3047, nennt nach Erfolg das Menü. D-01-T02 verlangt nun einen sichtbaren Nachfolger im selben Kapitel und schließt den ungewollten Menüsprung aus.

**N01-A01** · pahlborn/bis-school-app_src, #478, `atlas1-bq/u01-elternuebersicht-v1`, Commit `0950d3b49ab1875939fa012a6770863e1f69c7dc`, Version 0.166.12-beta. SHA-256 der Quelldatei index.html `b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206`. Exakte Arbeitskopie `/workspace/work/u01/app`. Geprüft wurde der lokal zusammengesetzte Testbau mit Beobachtungszugriff und lokalem Speicher.

## 2. Urteil

**FAIL auf N01.** Ein Abruffehler kann das aktive Tastaturziel aus dem Fenster verschieben. Die Wiederholung endet regelmäßig am Menü. Neue Daten unterbrechen eine bereits begonnene Einstellungsauswahl. Der Befund gilt für den Ausgangsstand. Ein geänderter Stand erfordert ein gesondertes Signal und eine Gegenprobe.

## 3. Abdeckung und Bezug

Die Prüfsummen aller mitgelieferten Referenzen wurden mit `sha256sum --quiet -c SHA256SUMS` verifiziert. SHA-256 des Manifests `07e92217ef4576fd91b74f9ecabae1a9ef3f530cadf83ad3dcda5f40f409c6c2`. Gelesen wurden Stand, Start, D-U01, F01 1–5, N01-A01 und A01 mit allen Ablaufbelegen, Agentarium AGENTS, Verantwortung, Process und Rulebook 1.4 und ATLAS-EL R03 bei 6b321cdf, #459 R03, Rollen R01 mit Nachtrag, #472 Register R02, Projektanweisungen und Textleitlinie bei 236c22d5 sowie R07.30 bei bab4dd58 zu PI 07, PI 08, Status, Fokuskontur und Bedienung. Vollständige Quellenkennungen in `Quellstand.txt`, `Kommentare.txt` und `Pruefsummen-Quellen.txt`. Die technischen Bedienhinweise für Eltern wurden entsprechend Register R02 mit Basisrolle und Textleitlinie auf Sprache und verfügbare Aktion geprüft. Kein Lerntextauftrag.

## 4. Prüffälle und Messwerte

| Story und Kriterium | Versuch | Ergebnis | Beobachtung |
|---|---|---|---|
| D-US01 · D-01-T01 | focus / success | passed | 36/36 bei erfolgreicher Bestätigung mit zuvor ausstehender Prognose. Ziel und Kontur blieben sichtbar. |
| D-US01 · D-01-T01 | focus / retry | failed | Vor dem Abruffehler waren 36/36 Ziele sichtbar. Bei BQ-3001 lag in 14 Fällen ein Teil des Ziels oder seiner Kontur außerhalb des Fensters. In 12 Fällen lag das gesamte Ziel außerhalb. |
| D-US01 · D-01-T02 | focus / retry | failed | Beim Arbeitsstatus fehlte in 12 Fällen die vollständig sichtbare Kontur. Bei der zuvor über die Tastatur erreichten Wiederholtaste war in zwei Fällen der Rahmen angeschnitten. Nach Erfolg lag der Fokus 36-mal auf dem Menü, davon 14-mal vollständig außerhalb des Fensters. |
| D-US01 · D-01-T01/02 | focus-extra / delta, fallback | failed | Bei der zusätzlichen Antwort verlor der Elternbereich den Fokus an BODY. Nach vier Tabs ist das bisherige Thema Forces weiterhin vorhanden. Nach fünf Tabs entfällt Combos. In beiden Fällen erreicht das nächste Tab das Menü. |
| D-US01 · D-01-T03 | focus-extra / navigate, scroll | passed | Die Fachansicht blieb geöffnet. Nach eigener Rollbewegung von 1.028 auf 1.978 blieb der alte Link außerhalb. Nach Bestätigung lag scrollY bei 2.022. |
| D-US01 · D-01-T04 | focus-extra / child, role, rights | passed | Das Geschwisterkind, die Anmeldung als Kind sowie der Wegfall der bisherigen Familienzuordnung stellten das alte Ziel nicht wieder her. |
| D-US02 · MENÜ-T01/02 | menu / during-keyboard-delta | failed | In 36/36 Fällen verschwand das offene Menü nach Import der fünften Antwort. Enter erreichte das erlaubte Ziel in 0/36 Fällen. |
| D-US02 · MENÜ-T01/02 und D-US05 · QA-T03 | menu-pairs, recheck, content | failed | Der gepaarte Versuch unterscheidet den Austausch der Kopfzeile von einer reinen Statusänderung. Der Fehler trat bei den geprüften Paaren mit neuer Antwort auf. |
| D-US02 · MENÜ-T03 | context, recheck | passed | Bei Kindwechsel, Abmeldung mit Wechsel zum Kind und Wegfall der Berechtigung blieb die alte Auswahl wirkungslos. |
| D-US05 · QA-T05 | qa / offline, help1, help2 und rejection / kept, removed | passed | DE und US unterscheiden Verbindungsfehler, echte lokale Zurückweisung und bestätigte Wiederholung. Die getrennte Negativkontrolle mit rückläufiger Speicherfolge bestätigt weiterhin keinen Erfolg. |

## 5. Ausführung

Debian 13 x86_64, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 headless, Python 3.12.14, Git 2.56.1. Die 36 Kombinationen bestehen aus DE und US, hell und dunkel, 390×844, 820×1180 und 1280×900 CSS-Pixel sowie 16, 24 und 32 px Wurzelschrift und `--bq-font-size`. Lokale UTC-Uhr im Browser, pro Messung `now` und `last` in Unix-Millisekunden sowie `ms` relativ zum Seitenstart. Keine Angleichung von Uhren zwischen Ansichten. Die Datenprüfung erfolgt vor jedem Vergleich. Die lokalen Kommandos mit Reihenfolge der Varianten stehen in `Aufrufe.txt`. Die Reihen liefen teilweise gleichzeitig.

Für jede Familie wurden zwei synthetische Kinder angelegt. Derselbe verschlüsselte Ausgangsstand wird innerhalb einer Reihe vor jeder Anmeldung neu geladen. Pro Sprache und Reihe wurden eigene zufällige Schlüssel erzeugt. Die Nutzdaten bleiben vergleichbar. Die Ereigniskennungen der Antworten des Kindes werden vollständig gegen die Elternansicht geprüft. `eventMatch`, `data.base`, `data.delta`, `data.n`, `data.school`, `data.seq`, `stand`, `last`, `reported` und sichtbarer Text sind getrennte Belege. Ein Import allein begründet keine Bestätigung.

Die Fokusreihe enthält 34 richtige synthetische Antworten auf drei Tage verteilt und eine Schulbewertung. Die Menüreihe beginnt mit vier Antworten und der gleichen Bewertung. Der einzige Zuwachs ist eine weitere Antwort mit Kennung `synthetic-delta`. Die lokale Sperre hält den Transport bis zur jeweiligen Messung an. Bei Verbindungsfehler bricht Chromium den Transport ab. Bei echter Zurückweisung liest der reguläre Verschlüsselungs- und Prüfpfad ein absichtlich ungültiges synthetisches Paket aus dem lokalen Speicher. Die UI wurde dafür nicht auf einen angenommenen Fehlerzustand gesetzt.

Die externen Skripte und ihre Varianten liegen bei. `Auswertung.txt` nennt pro Lauf die über SHA-256 zugeordneten Skripte, Anfang und Ende, Exitcode und Rohurteile. `Ablauf.csv` enthält die Messungen je Fall, die Originaldaten in den Unterordnern jeweils `runs.json.gz`. Die Anhänge bewahren Erstfehler. `pilot.log` dokumentiert die erste Reproduktion. Der Pilot protokolliert nur und gab daher trotz beobachteter Fehler 0 zurück. Weitere Läufe liefern 0 für erfüllte Kriterien, 1 für gemessene Abweichungen und 2 bei ungültigen oder abgebrochenen Versuchen.

## 6. Reproduktion, Ursachen und Gegenproben

**Tastatur.** Mit Kind A starten, bestätigte Daten prüfen, B und anschließend A wählen. Viermal Tab, Abruf per Sichtbarkeitsereignis, bis zum Eingang der Antwort sperren. Im Fehlerpfad die lokale Verbindung trennen, viermal Umschalt+Tab und Enter, bei laufender Wiederholung erneut messen und erst dann freigeben. Keine Fokusanweisung im Test. DE 390×844 32 px hell, erster Link `pGlance-forces-0` während des Abrufs bei y 400,50–443,50, nach BQ-3001 derselbe Knoten bei 968,41–1.011,41. Arbeitsstatus −355,27 bis −256,08. Nach Bestätigung Menü −817,14 bis −754,11. Die Prognose fehlt während des Abrufs und erscheint erst bei Bestätigung. Siehe die sechs Bildschirmaufnahmen unter `focus`. Alle Fotos sind Fensteraufnahmen mit unverändertem scrollY. Geometrie, Zeilenrechtecke, Trefferprobe und CSS-Kontur wurden getrennt erhoben. In N01 wählt `parentLoadingAuffrischen` in index.html, Zeilen 9517–9540, nach Entfernen des Hinweises das Menü per preventScroll. Eine HTTP-429-Antwort mit einer Sekunde Wartefrist in der lokalen Testumgebung zeigte keine Wiederholtaste. Der automatisch ausgelöste Folgeabruf bestätigte ohne erneutes Fokussieren die Prognose und erhielt den sichtbaren Themenlink. Beim Verbindungsfehler mit anschließender Wiederaufnahme ohne Drücken der vorhandenen Taste verschwand das Ziel während BQ-3001 und wurde danach wieder sichtbar.

**Menü.** Freigaben öffnen, vier Antworten bestätigen. Vor oder während des nächsten Abrufs Menü öffnen. Entweder mit Tastatur zur Einstellung gehen und Enter nach der Antwort drücken, die Maustaste vor der Antwort drücken und danach loslassen, eine Touch-Berührung vor der Antwort beginnen und danach beenden oder das Menü offen lassen. Zusätzlich erst nach Bestätigung öffnen. DE 390×1100 mit 16 px. Mit Zusatzantwort war das Menü beim Öffnen vor und während des Abrufs jeweils in 4/4 Fällen unerwartet geschlossen. Keine der sechs begonnenen Auswahlen führte zum Ziel. Ohne abgeschlossene Eingabe erfolgte keine Navigation. Ohne neue Daten und bei Öffnung nach Bestätigung war jede Auswahl genau einmal wirksam. Die Prüfung umfasst Eingabeereignis, Zahl der Klicks, Pfad, neuen Verlaufseintrag und sichtbare Einstellungsseite. Der erste Paarversuch mit unverändertem Stand und früher Mausbetätigung fiel beim Start aus. Der gezielte Gegenlauf in `paired-before` vergleicht beide frühen Mauswege innerhalb einer neu erzeugten Familie mit identischem verschlüsseltem Ausgangsstand. Er bestätigt den Verlust bei der fünften Antwort und eine erfolgreiche Auswahl bei unverändert vier Antworten. In `content` ändert sich zudem die sichtbare Übungszeile von einem auf zwei Tage. Auslöser ist der Neuaufbau über `kontoNachAbgleich`, `kontoNeuZeichnen` und `renderSheets`, insbesondere index.html, Zeilen 9145 und 9166–9181. Eine reine Statusänderung erhält die Auswahl. Die Zuordnung zum einzelnen historischen Timeout bleibt offen.

**Testfehler und Ursache.** Drei anfängliche Mausurteile im Paarvergleich waren als Sprungprüfung ungültig. Der Vergleich nahm die Position vor dem Drücken und während des Drückens. `styleguide/bausteine.css`, Zeile 99, sieht beim Drücken 2 px Verschiebung vor. Die neue Messung vergleicht von Down bis unmittelbar vor Up bei gleicher Betätigung. Sie bestätigt y 203 statt y 201 vor dem Drücken. Die drei ursprünglichen Rohurteile, die korrigierte Zuordnung in der CSV und der Gegenlauf bleiben erhalten.

**Erste Startabbrüche.** Um 17:07:36–40 UTC erreichten drei gleichzeitige Aufbauten das erste Menü nicht in 7.500 ms. Noch keine Zielmessung, keine abgefangene Seitenexception. Betroffen waren Rollenwechsel, die Mausprobe ohne Änderung bei früher Öffnung und der Abruf mit Wartefrist. Zeitgleiche Last ist plausibel. Ein kausaler Nachweis fehlt. Die Einzelproben wurden mit derselben Grenze, bei weniger gleichzeitig laufenden Prozessen und ohne wiederholtes Öffnen der Zielauswahl angesetzt. Alle drei erreichten die vorgesehenen Prüfungen im Nachlauf. Die Ursachen der zeitlichen Unterschiede bleiben offen.

**Zurückweisung.** Beide Sprachen zeigen beim Transportabbruch BQ-3001 und „Erneut versuchen“ bzw. „Try again“. Die Bestätigung bleibt zunächst unverändert. Beim tatsächlichen Ablehnen durch den lokalen Empfangspfad meldet der Bericht `entschluesseln`, die Oberfläche eine aktuelle Zurückweisung, beide Hilfen und „Erneut prüfen“ bzw. „Check again“. Jede der vier Linkproben öffnet den gewünschten Artikel sichtbar. Mit unverändertem Datenbestand bestätigt die Wiederholung Folge 5 nach der Ablehnung in Folge 4. Die erste Erfolgsprobe entfernte das bereits gelesene fehlerhafte Paket. Damit sank der bisher bekannte Gerätestand. `src/module/github.mjs`, Zeilen 315–321, verwirft diesen Rückschritt. Die Gegenprobe in beiden Sprachen meldet `person.full=false` und `ungueltig`. BQ-3001 bleibt, BQ-3002 entfällt, die alte Uhrzeit bleibt. Diese erste rote Wiederholungsprobe ist als Erfolgsfall ungültig. Die App hat zu Recht keinen erfolgreichen Abgleich bestätigt.

## 7. Regression und Kompatibilität

Chromium mit echter Browser-Tastatursteuerung und Mausereignissen aus Playwright. Touch über emulierte Chromium-Eingaben. Menü-Stichproben zu Eingabeart und Zeitpunkt zusätzlich zur 36er-Reihe. Eigene Navigation und Scrollen wurden getrennt geprüft. Die gemessenen +44 px nach eigener Bewegung erklären den historischen Einzelfall +43 px nicht. Außerhalb des Abgleichs fiel beim anschließenden manuellen Tab in US 820/32 eine abgeschnittene Kontur am unteren Fensterrand auf. Die Unterkante des Folgelinks liegt bei 1.180,44 px in einem Fenster mit 1.180 px Höhe.

## 8. Integrität

Geprüfter Git-Stand und Quellsumme waren vor und nach jedem vollständig protokollierten Lauf identisch. Nur Loopback-Verbindungen. Die synthetische Familie, ihre Geräte und die lokale Speicherkopie wurden je Lauf geschlossen. Der Rechteversuch entfernt ausschließlich das eigens erzeugte Kind aus dem lokalen Nachbau. Keine gespeicherten Browserprofile, Kennwörter oder Zugriffsdaten in der Abgabe. Keine Änderungen an App, Repository, GitHub oder Instanzen.

## 9. Grenzen

Keine Prüfung von Hardware, Safari, VoiceOver, TEST, LIVE, TestFlight, CI oder Gesamtsuite. Keine Produktabnahme. D-US03, D-US04 und QA-T01/02/04 sind in dieser Rückgabe nicht bewertet. Status und Fokus sind anhand der tatsächlich durchlaufenen Schritte dokumentiert. Die Prüfung durch Bildschirmfotos ist stichprobenartig. Eine lückenlose optische Aufnahme jedes Browserframes liegt nicht vor.

## 10. Übergabe

Atlas1-BQ erhält die Erstbefunde zu D-US01 und D-US02 sowie die Nachweise zu QA-T03 und QA-T05. Er verantwortet die Korrektur und das Signal für die erneute unabhängige Prüfung auf eindeutigem Zielstand. Keine Freigabe zur Integration oder Auslieferung.
