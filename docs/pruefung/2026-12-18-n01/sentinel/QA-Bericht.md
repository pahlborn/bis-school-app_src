# [BQ:477:U01:K01:N01:QA:QA_REPORT:V1] · Sentinel · 18.12.2026

## 1. Auftrag und Stand

Atlas1-BQ → Sentinel, Codex-Instanz, Rolle QA wie bei K01. Keine Umsetzung, keine Selbstabnahme. [N01 R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7838703668) auf [A01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7838564286). PI 03 R01 › BQ-PI03-E03 › 03.03 › 03-B › F-018-US02/03 und F-020. Verweise PI 07 › E02. ATLAS-EL R03 und Regelwerk 1.4 bei 6b321cdf, Rollen R01 bei 34546a6, BQ-Register R02 und Textleitlinie bei 236c22d5, R07.25. Paket 28/28 Prüfsummen bestätigt. BQ-S01 R01 verlangt nachvollziehbare Belege, S02 R01 die fachliche Gegenrechnung, S11 R02 auffindbare, verständliche Hilfe.

pahlborn/bis-school-app_src · atlas1-bq/u01-elternuebersicht-v1 · Linux, Chromium 141.0.7390.37, Playwright 1.56.1, Node 22.24.0. Die Kürzel der Rohdateien kennzeichnen den Stand.

| Stand | Commit | SHA-256 index.html |
|---|---|---|
| v · K01 | 3b911a6b56adae6a566331e56f6b4e3c76630be4 | 4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2 |
| n · erste Änderung | 851b72a8c67bce8dcdc8adf9c70f14a2732132b9 | 00772e0c8c38ee016d08073073e14a3c0a08d19c4d87578aee2068a1ca670c75 |
| e · Nachtrag | 202c2f69c7a6bb92ba9a35cec6a79ea0178b5375 | b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206 |

## 2. Ergebnis

**PASS_WITH_LIMITS** für e im beauftragten Browserumfang. Jede geprüfte Elternuhr hat genau einen zutreffenden Bildnamen. Beide Zeiger werden ohne vorweggenommene Lösung beschrieben. Die aktive Hilfe nennt nach dem Kindwechsel den sichtbaren Titel. Eine tatsächliche Sprachausgabe bleibt ungeprüft.

## 3. Abdeckung

T03 und T04, F-019, F-020 einschließlich Entwicklungskennzeichen, Rechte und Rückwege. Die 48 Kombinationen umfassen 320, 330, 340, 390, 820 und 1280 px, hell/dunkel, DE/US und 100/150 % berechnete HTML-Schriftgröße. Je Sprache 237 Uhren am Standardbildschirm, davon 13 in allen Größen, plus 13 Negativfälle. Getrennte Aufträge betreffen T01, T02, T05, die 74er-Matrix, Gesamtregression, Testbau und CI.

## 4. Abnahmematrix

Alle Belegnamen enden auf `.jsonl.gz`. Die Zahl nach dem Kürzel kennzeichnet den Lauf.

| Kriterium | Beleg | Befund auf e |
|---|---|---|
| N01-03 T03 Bildname | t03-v2, t03-n2, t03-e1 | Bestanden. 474/474 lokalisierte Bildnamen. Winkel aus Bildschirmkoordinaten der Linien, Toleranz 0,12°. Vollständiger Chromium-AX-Baum auf e ohne weitere benannte Nachfahren. Vorher immer „Analogue clock“. |
| T03 Bildbeleg, CSS | dieselben Protokolle | Bestanden. Je Sprache sechs fehlende, sechs veränderte Grafiken und eine Bildauswahl ohne konkretes Beispiel oder Zeigerbehauptung. 624 Messungen mit Bild und 624 ohne. Alle gezeigten Uhren im Raster 184 × 184 px. Geometrie, normalisierte Zeichnung und 16 Bildhashes unverändert. |
| T03 Kind | child-v1, child-e1, pixel-*, eltern-1005.png | Bestanden. Aufgabe 01.1, Klick auf 10:55 für 10:05. Eltern sehen die richtige Zuordnung. Der Bildname enthält „Der lange Zeiger zeigt auf die 1. Der kurze Zeiger steht knapp nach der 10.“ Kinder-SVG, Frage, Optionen und Speicher unverändert. |
| N01-04 T04 | t04-v1, t04-n1, t04-e1 | Bestanden. Eltern und freigegebene Lehrkraft, Alpha → ohne Namen → Alpha. Aktiver FAQ-Verweis 0 → 12/12 korrekt, Ziel des Elternhandbuchlinks 0 → 6/6. Titel und FAQ je 288 Ansichten ohne Überbreite. Handbuchtext gleich. |
| T04 Zusatzhilfe | zusatz-v1, zusatz-e1 | Bestanden. FAQ-Quellzeilen unverändert. Die aktive FAQ bindet einen eigenen Hilfetext ein. Separater Infotext für beide Sprachen im App-Sandbox-Test mit DOMParser 0 → 8/8 passend, auch bei „Mira & Jo“. |
| F-019 und F-020 | k01-e1, weg-e1, rechte-e1 | Bestanden. 136/136 ohne Zusatzkennzeichnungen am Kopf, mit unverändertem Lernstand und passendem Entwicklungskennzeichen. 128 Detailansichten, 120 Zeilen zu offenen Wiederholungen, 0/1/2/4 Vormerkungen. 72 allgemeine Hilfen, je 32 mit einem oder zwei Beispielen. |
| Schutz und Bedienung | dieselben drei Reihen je Stand | Bestanden. Vier Rollenproben, acht Sperren bei Widerruf oder Ablauf. 20 Verläufe, darunter Fehlantwort plus Lösung und Lösung vor erster Antwort. 24 Rückwege über Vorschau, Zurück, Blatt oder Übersicht. Fokus wieder am Auslöser, Versatz 0 px. Alle fachlichen Datensätze wie v. |

## 5. Ausführung

Regelübernahme ab 11:17 UTC. Browserläufe 11:20:17–11:29:53 UTC, teilweise gleichzeitig. Synthetische Konten und lokale Testserver der Bauart live. Feste App-Uhr 16.12.2026 12 Uhr UTC. Uhrengenerator mit Seed 477. Je Sprache 144 Fünfminutenstellungen, 48 Wortaufgaben, 24 Einstiegsuhren, acht R02-Belege, drei Einführungsgrafiken und zehn Zeitspannen. Die Winkel werden aus dem gerenderten SVG errechnet. Der Vergleich prüft daraus den Wortlaut, die Bildsprache und die Lage beider Zeiger. Alle gültigen Endläufe Exit 0. Die erste und letzte Zeile jeder Rohdatei enthalten Kennung, Zeiten, Dauer in ms und Exitcode.

Im Belegverzeichnis prüfen mit `sha256sum --check SHA256SUMS` und `python3 check.py`. Wiederholen mit `bash replay.sh /pfad/zum/repo /neuer/arbeitsordner [vorher.html]` bei installiertem Chromium und den Projektabhängigkeiten. Die optionale HTML-Datei muss mit v übereinstimmen. `prepare.py` übernimmt die drei K01-Prüfungen aus v und ersetzt die Standprüfung durch Dateimanifeste. K01-Feld `phase=nach` bezeichnet auf allen Ständen den K01-Erwartungssatz. Maßgeblich ist `start.pin`. Die Einzelläufe und der Rohdatenvergleich wurden ausgeführt, das zusammengefasste Startskript auf Syntax geprüft.

## 6. Erstfehler

- t03-v1 und t03-n1 brachen nach 245 Zeilen ab. Der Prüfer erwartete bei fehlendem Bild in 33.1 die lange Hilfe. Die zulässige Kurzfassung war sichtbar. Beide Läufe ungültig, Erwartung in `erstlauf.diff` korrigiert, beide vollständig wiederholt.
- child-n1 scheiterte beim ersten Elternbild 10:05. diag-n1 zeigt zwölf Ziffern mit je zwei benannten AX-Knoten. Die isolierte DOM-Gegenprobe probe-ax entzog nur die Ziffern der Elternkopie dem AX-Baum. Ergebnis null benannte Nachfahren bei gleichem Bild. Atlas1-BQ erhielt den Befund. Nachtrag e im Produkt erfolgreich nachgeprüft.
- Zwei frühe Kinderaufnahmen auf n hatten einen abweichenden PNG-Hash bei identischer Zeichnung. Ursache offen. Je drei Wiederholungen pro Stand sofort, nach 0,5 und 1 Sekunde lieferten neun identische Aufnahmen. Die Elternbilder blieben gleich.

## 7. Kompatibilität

K01 mit 390 px, Touch und dunkler Anzeige sowie 1280 px, Tastatur und heller Anzeige. Ergänzungen bei 820 px. DE und US. Weitere Browser, Hardware-Zoom und reale Geräte bleiben ungeprüft.

## 8. Integrität

Geprüft wurden getrennte lokale Git-Archive mit Dateimanifest vor und nach jedem gültigen Lauf. v mit der gelieferten vorher.html verglichen. Keine Schreibarbeit im App-Verzeichnis oder auf GitHub. Paralleler Testcommit 0e45acef hat dieselbe HTML-Prüfsumme und ändert ausschließlich Tests. Lokale Server und Browser beendet. Arbeitskopien verbleiben getrennt von der Beilage.

## 9. Grenzen

Orca und Speech Dispatcher waren nicht verfügbar. AX-Knoten belegen keine hörbare Ausgabe. Der FAQ-Abschnitt hatte keinen Zusatzinfo-Knopf. Dessen Text wurde separat geprüft. Zeitspannen sind Stichproben je Variante. Die Schriftvergrößerung betrifft HTML außerhalb des SVG. Die synthetischen Konten belegen keine Live-Integration.

## 10. Übergabe

Atlas1-BQ erhält die Nachweise zu e für die unabhängige Abnahme durch Atlas0-BQ. Tatsächliche Sprachausgabe auf Zielgeräten gesondert beurteilen. F01 bleibt unter Vorbehalt.
