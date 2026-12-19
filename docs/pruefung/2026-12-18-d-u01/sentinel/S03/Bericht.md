# [BQ:456:D-U01:QA:QA_REPORT:V3] S03 · Unabhängige Abschlussprüfung

## 1. Auftrag und Stand

Sentinel · native Instanz `/root/sentinel_du01` im Auftrag von Atlas1-BQ für PI 07 › BQ-PI07-E01 Navigation im Elternbereich. Statusquelle PI 08. Datum 18.12.2026 UTC laut Prüfrechner. Vorbefassung als unabhängige Prüfung auf N01 (#478) und 06bacfa5. Keine Mitwirkung an Produkt oder Projekttests. Eigenbericht, Modellkosten unbekannt.

Produktstand pahlborn/bis-school-app_src, Zweig `atlas1-bq/d-u01-elternnavigation`, Commit `fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc`. Saubere lokale Arbeitskopie `/workspace/work/du01/end`. SHA-256 der index.html `9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5`. Der Ausgangs- und Rücksetzpunkt ist `0950d3b49ab1875939fa012a6770863e1f69c7dc`. Die erste Korrektur lag bei `06bacfa5d22eb7e77a00e426e02053af611d12d8`. Alle Dokumente und Laufdaten dieser beiden Stände bleiben unverändert unter den zugehörigen Versionen erhalten.

## 2. Urteil

**PASS für den vereinbarten Prüfbereich auf fe23ed11.** Sämtliche 160 Fälle bestanden im ersten S03-Durchgang. Die unter Abschnitt 7 dokumentierte Folgebeobachtung beim anschließenden manuellen Tab bleibt offen. Der alte Rechtekontext darf keine Auswahl ausführen. Eine anschließend neu begonnene Profilaktion muss möglich sein. Beides ist auf der geprüften Kindroute belegt.

## 3. Abdeckung und Bezug

Am 18.12.2026 um 17:22:20 UTC die Referenzen, den neuen Quellstand und den Inhalt der Arbeitskopie verifiziert und die Prüfung übernommen. Während der Prüfung und am Ende erneuter Abgleich der Referenzprüfsummen. Manifest `07e92217ef4576fd91b74f9ecabae1a9ef3f530cadf83ad3dcda5f40f409c6c2`. Vollständige Quellen und Lektüre gemäß S01. D-U01, F01 1–5, A01 mit Belegen, Agentarium 1.4, ATLAS-EL R03, R03 #459, Rollenauftrag R01, Register R02, Projektanweisungen, BQ-Textleitlinie und R07.30 zu Navigation, Fokus, Bedienung und Status. Technische Navigation für Eltern nach Basisprofil. F01 verlangt beim Wegfall des Ziels einen sichtbaren sinnvollen Nachfolger im selben Kapitel. Beim Wechsel der Rechte zählt der nun gültige Zugriff. Keine Neufassung von Texten oder Änderung der Gestaltungsentscheidung zu BQ-3001/3002.

## 4. Prüffälle und Messwerte

| Story · Kriterium | Prüfung | N01 | S02 | S03 |
|---|---|---:|---:|---:|
| D-US01 · D-01-T01 | Sichtbarer Themenlink nach direkter Bestätigung | 36/36 | 36/36 | 36/36 |
| D-US01 · D-01-T01 | Sichtbarer Themenlink samt Kontur bei BQ-3001 | 22/36 | 36/36 | 36/36 |
| D-US01 · D-01-T02 | Vollständig sichtbare Wiederholtaste nach Rückweg | 34/36 | 36/36 | 36/36 |
| D-US01 · D-01-T02 | Sichtbare Arbeitsmeldung nach Enter | 24/36 | 36/36 | 36/36 |
| D-US01 · D-01-T02 | Sichtbares Ziel im Abgleichkapitel nach Erfolg | 0/36 | 36/36 | 36/36 |
| D-US02 · MENÜ-T01, QA-T03 | Menü nach zusätzlicher Antwort offen und Auswahl sichtbar | 0/36 | 36/36 | 36/36 |
| D-US02 · MENÜ-T02 | Tastaturauswahl führt genau einmal zu Einstellungen | 0/36 | 36/36 | 36/36 |

| Ergänzender Prüfbereich in S03 | Ergebnis | Nachweis |
|---|---|---|
| D-01-T01–04 | passed · 9/9 | HTTP 429 ohne Taste, selbsttätige Wiederaufnahme bei vorhandener Taste, zusätzliche Antwort, Wegfall eines Themas, eigener Weg und eigene Bewegung, Kind-, Rollen- und Rechtewechsel. |
| MENÜ-T01/02 und QA-T03 | passed · 24/24 | Öffnen vor, während und nach dem Abruf mit und ohne Mehrantwort. Je sechs Tastatur-, Maus- und Touch-Auswahlen genau einmal wirksam. Sechsmal ohne Eingabe keine Navigation. |
| MENÜ-T01/02 | passed · 4/4 | Übersicht mit wechselndem Inhalt, unverändertem Inhalt und tatsächlicher Zurückweisung. |
| MENÜ-T03 | passed · 3/3 | Alte Auswahl bei Kind-, Rollen- und Rechtewechsel verworfen. |
| QA-T05 | passed · 8/8 und 4/4 | Abbruch, echte Zurückweisung, beide Hilfen sowie die Gegenprobe mit und ohne Rückschritt des Gerätestands in beiden Sprachen. |
| QA-T01/02/04 | not tested · Lesesicht | Geänderte Projektprüfungen unabhängig gelesen. Weitere Laufprüfung bei Atlas1-BQ. |

Weitere S03-Proben unter `focus-extra`, `menu-pairs`, `context`, `content`, `qa` und `rejection`. Bei der eigenen Rollbewegung von 1.202 auf 2.152 bleibt das alte Ziel nach Bestätigung außerhalb des Fensters. In der Fachansicht behält der neue Weg Vorrang. Weder der Kind- noch der Rollenwechsel noch der Rechteverlust aktiviert die alte Auswahl. Der Rollenversuch erfasst nach Abmeldung das Erreichen der Startseite des Kindes. Die Synchronisation des neuen Kinderkontos war an diesem Messpunkt noch nicht abgeschlossen. Bewertet wurde ausschließlich das Verwerfen des alten Elternkontexts.

## 5. Ausführung

Gleiche Umgebung wie S01 und S02, Debian 13 x86_64, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 headless, Python 3.12.14, Git 2.56.1, UTC, BQ_SEED 45601. Der Endstand enthält die erforderlichen Inhaltsdateien. `fixture4.mjs` baut die App direkt mit den vorhandenen Projektwerkzeugen und lokalem synthetischen Speicher zusammen. Die Prüfhilfe liest den Zustand über einen beobachtenden Zugriff. Keine ergänzende Dateiumleitung wie in S02. Höchstens zwei Browserinstanzen gleichzeitig.

Für die drei Hauptwege jeweils 36 Kombinationen. DE und US, hell und dunkel, 390×844, 820×1180 und 1280×900 CSS-Pixel sowie 16, 24 und 32 px Wurzelschrift und `--bq-font-size`. Pro Fall ein eigener Browserkontext. Die Familien besitzen zwei synthetische Kinder. 34 Antworten über drei Tage in den Fokusversuchen, vier Numbers-Antworten vom Vortag bei Menü und Fehlerproben, jeweils eine Schulbewertung. Die Gruppenliste im Protokoll dokumentiert die Gesamtvorlage. `answers` und die vor Ort tatsächlich abgeglichenen Ereigniskennungen belegen die gewählte Variante. Zeitbasis UTC, `now` und `last` in Millisekunden seit 1970, `ms` relativ zum Seitenstart.

`Aufrufe.txt` nennt die Kommandos. Je Unterordner die komprimierten Rohwerte in `runs.json.gz`. `Auswertung.txt` verknüpft die einzelnen Reihen mit dem verwendeten Skript, Start, Ende und Exitcode. `Ablauf.csv` erfasst die Prüfschritte, `Vergleich.csv` die erfüllten und verfehlten Kriterien der drei Hauptreihen über alle Stände. `vergleich.py` prüft die Quellstände, das Datum, den Browser, die identischen Varianten und die fachlich korrekten Daten vor dem Vergleich. Die zufälligen Ereigniskennungen sind innerhalb der jeweiligen lokalen Familie identisch zwischen der geprüften Ansicht und der Quelle. Zwischen getrennt erzeugten Familien unterscheiden sich die Kennungen. Zeitangaben werden immer innerhalb der jeweiligen Sitzung ausgewertet.

## 6. Reproduktion, Ursachen und Gegenproben

**Widerruf auf der laufenden Kindroute.** Auf Freigaben mit einem tatsächlich gebundenen Kind sind vier Antworten und der Zugriff bestätigt. Im gesperrten Abruf Menü und Einstellung über die Tastatur wählen. Die Zuordnung zu Kind A ausschließlich im lokalen Nachbau entfernen. Nach Freigabe des Abrufs ist die bisherige URL noch vorhanden, die Berechtigung erloschen, die Zahl der lokalen Antworten zu A null und das Menü geschlossen. `pRouteUnavailable` hat den sichtbaren Fokus. Die anschließend beendete alte Eingabe erzielt null Klicks. Eine neue, eigenständige Auswahl öffnet „Mein Profil“ ohne den alten Kindbezug. Die frühere Zugriffsmöglichkeit kehrt nicht zurück. Bei der alten ungültigen Adresse meldet der Kopf „keine Daten Ihrer Kinder auf diesem Gerät“. Erst die neue Profilansicht zeigt das weiterhin erreichbare Geschwisterkind Max. Dieser Übergang ist in den vier Bildern unter `context` dokumentiert. Die Prüfung umfasst die Erreichbarkeit des Profilbereichs. Es wurde kein Profil geändert.

**Abgrenzung.** Bei 06bacfa5 verlor die alte Auswahl ebenfalls ihre Wirkung. Der Fokus lag dort auf BODY. Die anschließende neue Profilaktion wurde dort nicht geprüft. Auf fe23ed11 ruft `refreshUnavailableRoute` bei weggefallenem Zugriff den vorhandenen Routenprüfer auf. Der aktuelle Hinweis erhält den Fokus. Das geschieht sowohl beim Neuaufbau als auch bei einer Änderung des Kontexts während einer Auswahl. Die vorliegende Probe prüft den Wirkungspfad beim eingegangenen Widerruf, keine isolierte Aufrufabdeckung sämtlicher Zweige.

**Tastaturfolge.** Bestätigte Übersicht A → B → A. Viermal Tab zum ersten Thema, lokale Antwort anhalten. Direkter Erfolg und Fehlweg getrennt. Bei BQ-3001 viermal Umschalt+Tab zur Wiederholtaste und Enter, dann den Folgeabruf ebenfalls anhalten. Im Fall DE 390×844, 32 px hell, liegt Forces während des Abrufs bei y 226,50–269,50, bei Fehler bei y 795,41–838,41. Die laufende Arbeitsmeldung liegt bei y 5,73–104,92, der neue Status kSync bei y 5,95–136,13. Die Messung schließt die 3 px breite Kontur mit 2 px Abstand ein. Fensterausschnitte unter `focus`. Die Erfassung der Bilder darf scrollY nicht verändern. Im Prüfskript erfolgt keine programmatische Fokuskorrektur.

**Menü.** Auf der Seite Freigaben vier Antworten bestätigen, den folgenden Abruf anhalten und bei offenem Menü eine fünfte Antwort eintreffen lassen. Bei der Hauptreihe die Einstellung über zwei Tab-Schritte auswählen, erst nach Ankunft Enter drücken. Das alte N01 baute den Menükopf neu auf. S02 und S03 erhalten den geöffneten Menübereich, solange Kontext und erlaubte Ziele fortbestehen. Eigene Methode zur Erfassung von Ereignissen und Positionsänderungen pro gerendertem Frame. Die Position der gedrückten Maustaste wird von Down bis unmittelbar vor Up verglichen. Der bei der Betätigung gewollte 2-px-Versatz bleibt in den Rohwerten sichtbar. Die Hintergrundänderung darf keine zusätzliche Verschiebung auslösen. Auf der Übersicht bestätigt die sichtbare Übungsangabe die Änderung von einem auf zwei Tage bei gleichbleibender Menülage.

**Zurückweisung.** Die echte synthetische Zurückweisung entsteht beim Einlesen eines verschlüsselten Pakets mit ungültigem Inhalt. Der lokale Empfänger meldet `entschluesseln`, in Folge 4 steht eine aktuelle Zurückweisung bei unverändertem Bestätigungszeitpunkt. Die beiden Hilfen öffnen jeweils das zutreffende Kapitel. Bei einem separaten Transportabbruch tritt keine Zurückweisung auf. Die Aktionen lauten „Erneut prüfen“ oder „Check again“ bei Zurückweisung und „Erneut versuchen“ oder „Try again“ beim Verbindungsfehler. Erst die erfolgreich abgeschlossene Folge 5 aktualisiert die Bestätigung. In der separaten Gegenprobe mit entferntem, zuvor gelesenem Paket sinkt der bekannte Gerätestand, es folgt `person · ungueltig` und die Bestätigung bleibt korrekt aus.

**Frühere Prüfabweichungen.** Der in S01 dokumentierte Vergleich vor und nach dem Drücken der Maus, der Rückschritt des Gerätestands und die drei ersten Aufbauabbrüche sind mit ihren Gegenproben und offenen Ursachen aufbewahrt. S02 vermerkte einen zusätzlichen ungültigen Test, der ausschließlich einen Link als Nachfolger akzeptierte. Die maßgebliche Folge in S03 verlangt beim Wegfall von Combos den exakten Kapiteltitel in H2 mit sichtbarer Kontur sowie mit einem Tab das erste neue Thema. Die vier zusätzlichen Varianten dieses Nachfolgers und der reguläre Zeitgeber ohne Sichtbarkeitswechsel wurden auf S02 geprüft. Diese Belege sind dort zugeordnet.

## 7. Regression und Kompatibilität

Nach dem Abschluss der Hintergrundänderung erreichte ein zusätzlicher bewusster Tab in 64/72 Fällen ein vollständig sichtbares Ziel mit Kontur. Zwei Anschnitte am unteren Rand bei US 820/32 auf dem Folgelink Combos nach Direkterfolg gab es auch auf N01. Sechs weitere Anschnitte am oberen Rand betreffen nach der Wiederholung die Info-Taste neben dem Status bei DE und US 1280/32 sowie US 390/24. Beide Farbschemata sind betroffen. Y der Info-Taste −0,05 bzw. −0,22 mit 5 px Konturabstand einschließlich Strichbreite. N01 führte nach Wiederholung fälschlich zum Menü. Der dortige weitere Tab begann deshalb an einem anderen Punkt und traf ein anderes Ziel. Die gesonderte Folgebeobachtung betrifft eine neue Tastatureingabe nach komplett sichtbarem Nachfolger. Sie bleibt zur Bewertung bei Atlas1-BQ. Die Ursachen der zeitlichen Unterschiede früherer Einstellungsprüfungen sind ohne deren vollständige Protokolle nicht rückwirkend beweisbar.

## 8. Integrität

Geprüfter Quellstand vor und nach jedem vollständig protokollierten Lauf gleich. Nur synthetische Anmeldungen im isolierten lokalen Speicher. Keine externe Verbindung der Prüfläufe, kein gespeichertes Browserprofil und keine Zugangsdaten in der Abgabe. Keine Änderungen am Produktbaum, an Git, GitHub oder Instanzen.

## 9. Grenzen

Touch über emulierte Chromium-Eingaben. Bildschirmfotos stichprobenartig, keine vollständige Videoaufzeichnung. Keine realen Geräte, Safari, VoiceOver, TEST, LIVE, TestFlight, CI oder Gesamtsuite durch diese Instanz. D-US03 und D-US04 sind getrennt beauftragt. Die statische Sichtung der Projektprüfungen in `Zusatzsicht.md` belegt die Inhalte der Änderungen. Für den projektspezifischen Stabilitätsnachweis sind die ausgeführten Gegenläufe von Atlas1-BQ maßgeblich.

## 10. Übergabe

An Atlas1-BQ mit den Belegen für D-US01, D-US02, QA-T03 und QA-T05 und der Zusatzsicht zu QA-T01/02/04. Zur Weitergabe an Atlas0-BQ im Rahmen der unabhängigen Gesamtabnahme. Keine eigene Integrations- oder Auslieferungsfreigabe.
