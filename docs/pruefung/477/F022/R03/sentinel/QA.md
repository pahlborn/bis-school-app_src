# [BQ:477:QA:QA_REPORT:V3] · Sentinel · Rückweg R03-1

## 1. Auftrag und Stand

PI 03 › BQ-PI03-E03 › 03.03 › 03-B, F-022-US02 T05/T08. Regression über #474 F-018-US03 U01 Z01–09. Ziel unverändert nach #477 Kommentar 7847452817 mit 7850611593. R07.30 als Auftragsreferenz, kein visueller Vergleich. PR #482 atlas4/f022-u02, lokaler abgetrennter Stand 671165a07a1c39c8d8b4f53a6c4981f429536c68 vom 18.12.2026. SHA-256 index.html 4b15be1f2cb733eecec9fad40375e1f72ff261547c576be2fd505df0249de9c0.

Instanz /root/sentinel_r03, ohne vorausgehende Entwicklung oder Prüfung dieses Stands. Vor Arbeit vollständig gelesen: qa-agent-sentinel (Nachweisrevision 16.10., Ergänzung 21.10.2026) mit QA-Vertrag, bq-sentinel Skillrevision 1, QP01 R01 nach Register R05 ac53798 (ersetzt den älteren R03-Verweis des Skills), ATLAS-EL R03 6b321cd, Projektanweisungen, Textleitlinie, Rollenvorlage mit fünf Prüfregeln. Auftrag von Atlas-4-WorkerBQ, Ergebnis an dieselbe Instanz. Eigener Beitrag ist die zeitliche Trennung von Tastaturweg, künstlichem Fokus und Tastenwiederholung.

## 2. Urteil

**FAIL für die zusätzliche Risikoprüfung R03-P01.** Der reguläre Rückweg bestand in 6/6 Fällen. Die zwei Wiederholungsfälle mit gehaltener Taste zeigten beide eine zusätzliche Anlage. Die sechs Gegenproben mit getrennten Tastendrücken oder vorgezogenem Fokus bestätigten den jeweils erwarteten Mechanismus. Damit 14/14 ausgeführt, 12 passed, 2 failed, keine blockierten, ausgelassenen oder ungültigen Fälle. Einzelurteile in verdicts.json.

## 3. Abdeckung

Nur Elternzugriff mit zwei synthetischen Konten für Kinder. Kind A ausgewählt, B als unveränderte Kontrolle. Tests bei 1280 × 900 in DE hell und US-Englisch dunkel. Für jeden Lauf frische Konten, drei Fehlversuche aus seed 474, leerer Blattbestand. Lokal bedienter Originalbau mit Testkonten. Keine Synchronisation zwischen Geräten, keine Netzwerkzurückweisung und kein Live-Dienst in diesem Pfad. Keine appweite Prüfung #483.

## 4. Akzeptanzmatrix

Jede Zeile entspricht einer Fall-ID aus Sprache und Modus. Zeitbasis ist performance.now() der jeweiligen Seite ab keydown auf Schließen. Die JSON-Dateien enthalten je Ereignis Route, Dialog, Fokus, Ziel, Zielknoten, Kind, Verfügbarkeit der Blattaktion, Blattnummer, Anzahl und IDs. Knotenkennungen sind pro Dokument eindeutig. Ein neues Element mit derselben HTML-ID hat eine eigene Kennung.

| Sprache | Fall | Schließen bis close / Rückfokus / nächstes Enter (ms) | Enter-Ziel | Blätter zuletzt |
| --- | --- | --- | --- | --- |
| de | normal | 81.1 / 84.4 / 542 | pBack | 2026-12-18-mxtdafk6 |
| de | fast | 48.3 / 48.8 / 432.5 | pBack | 2026-12-18-mxtdb134 |
| de | escape | 104.7 / 105.1 / 745.2 | pBack | 2026-12-18-mxtdbt5w |
| de | repeat | 45.0 / 46.3 / 64.7 | pWorksheet-numbers | 2026-12-18-mxtdc9yp, 2026-12-18-mxtdcac7 |
| de | early | 36.7 / 39.6 / 91.7 | pWorksheet-numbers | 2026-12-18-mxtdcods, 2026-12-18-mxtdcoqx |
| en | normal | 23.7 / 24.2 / 279.4 | pBack | 2026-12-18-mxtdczkr |
| en | fast | 12.9 / 15.2 / 142.8 | pBack | 2026-12-18-mxtdd8kz |
| en | escape | 21.4 / 22.1 / 152.2 | pBack | 2026-12-18-mxtddhiv |
| en | repeat | 15.4 / 18.6 / 22.3 | pWorksheet-numbers | 2026-12-18-mxtddo8s, 2026-12-18-mxtddod8 |
| en | early | 10.8 / 11.3 / 21.8 | pWorksheet-numbers | 2026-12-18-mxtddsym, 2026-12-18-mxtddt2h |
| de | held | 45.0 / 46.1 / 66.1 | pWorksheet-numbers | 2026-12-18-mxtdbw0p, 2026-12-18-mxtdbwit |
| de | double | 33.5 / 34.6 / 120.5 | pWorksheet-numbers | 2026-12-18-mxtdcblt, 2026-12-18-mxtdcc2t |
| en | held | 23.3 / 27.5 / 48.6 | pWorksheet-numbers | 2026-12-18-mxtdcqi4, 2026-12-18-mxtdcqsh |
| en | double | 45.8 / 51.1 / 109.9 | pWorksheet-numbers | 2026-12-18-mxtdd2fl, 2026-12-18-mxtdd2sw |


## 5. Ausführung

Linux, Node 22.24.0, Playwright 1.56.1, Chromium Headless 141.0.7390.37. Auf dem sauberen Git-Stand mit auflösbarem Playwright und installiertem Chromium aus der Repositorywurzel starten. Ausgabe in ein neues Verzeichnis außerhalb des Repositories schreiben. Ohne BQ_BAUART läuft die lokale Bauart live. Die Skripte laden ausschließlich die Fixture-Funktionen des Originaltests vor dessen erster Testregistrierung, einschließlich Kontenserver auf Loopback. Beispiel mit bereits gesetztem absolutem Pfad QA zum Nachweisverzeichnis und OUT zum Ausgabeverzeichnis.

    node "$QA/run.mjs" "$OUT/first.json"
    node "$QA/held.mjs" "$OUT/held.json"
    cd "$OUT"
    python3 "$QA/matrix.py"

    python3 "$QA/verify.py" > verdicts.json

Erstläufe ohne Wiederholung, je Exitcode 0 für die Reproduktion. UTC-Zeiten laut Laufzeitumgebung inklusive Aufbau und Abbau bis zum letzten Fall, first 2026-12-18T19:13:58.858Z bis 2026-12-18T19:17:05.676Z (186.8 s), held 2026-12-18T19:14:56.564Z bis 2026-12-18T19:16:32.076Z (95.5 s). Die vorläufige Auswertung der noch laufenden Teilmenge meldete erwartungsgemäß fehlende Fälle. Die vollständige Auswertung der 14 Fälle bestand.

Die Sprachwahl und Anmeldung nutzen die Repositoryhelfer. Ab der Übersicht erfolgt die Navigation über Tab, Enter und Leertaste bis zur Vorschau, Beenden, Blattanlage und Schließen. Kontrollpunkt vor der ersten Blattanlage ist der vollständige Vergleich der zwölf U01-Felder mit dem Ausgangszustand. Die SHA-256-Werte created und result decken dieselben zwölf Felder einschließlich kompletter Blattdaten ab. Die IDs sind pro Durchlauf zeitabhängig. Nur innerhalb eines Falls werden dieselben Blätter erwartet.

- normal und escape beobachten das native close und den Fokus auf dem neuen Blattknopf, danach Shift+Tab bis Übersicht, Enter. Soll ist eine Rückkehr mit unverändertem Blatt. escape schließt per Escape.
- fast sendet direkt nach Enter ohne Zustandsabfrage die im Normallauf ermittelte Zahl Shift+Tab und Enter. Damit misst der Test auch eine mögliche Unterbrechung der Navigation.
- repeat sendet unmittelbar ein zweites separates Enter ohne Wartebedingung. double hält das erste Enter für 85 ms als definierte Eingabedauer, dann folgt ein separater Tastendruck. Bei Fokus auf dem Blattknopf wird eine zweite reguläre Aktion erwartet.
- early setzt ausschließlich als Gegenprobe innerhalb des Klicks auf Schließen vor dem nativen close den Fokus auf Übersicht. Erst nach erfolgter Fokusrückgabe folgt Enter. Erwartet wird die Reproduktion der fehlgeleiteten Aktion.
- held sendet Enter-down auf Schließen und nach beobachteter Rückgabe erneut Enter-down ohne zwischenzeitliches Loslassen, danach Enter-up. Der Test untersucht, ob ein einziger gehaltener Tastendruck eine zusätzliche Anlage bewirken kann. Ein reproduzierter zweiter Datensatz bestätigt den Risikofall. Das Feld status der Skripte bewertet bei den Gegenproben die Reproduktion, keine Produktfreigabe.

## 6. Erstfehler und Folgebefund

GitHub Actions Job 155137540035, Gruppe 3/6, Test 151, exakt derselbe SHA. Auszug in ci.txt. Der erste Lauf scheiterte nach 30 s Warten auf die sichtbare Mathematikkachel in tests/module/ueh-browser.test.mjs:141. 390 px bestand. Das Warten folgt allen vier Schleifenfällen beider Sprachen. Nur n=3 öffnet das Blatt. Das Protokoll enthält weder n noch Sprache, Fokus, Route, Dialogzustand oder IDs. Die konkrete Ursache bleibt offen. Der gemeldete grüne Wiederholungslauf schließt den Erstbefund nicht.

Der lokal belegbare Mechanismus folgt index.html:7870–7880. Nach der Anlage ersetzt die Darstellung den Blattknopf. Der native close-Handler fokussiert bei weiter bestehendem Zugriff den neuen Knopf mit derselben HTML-ID. Eine vorherige Fokussetzung auf Übersicht kann dadurch verloren gehen. Der Originaltest verwendet locator.focus() und locator.press(), die gezielte early-Gegenprobe dagegen ein unadressiertes keyboard.press(). Sie beweist keine identische Ausführung in CI.

**R03-P01, hohe Priorität vorgeschlagen.** Siehe gesonderten Produktbefund R03-P01.md. Ohne erzwungenen Fokus erzeugt die Wiederholung der noch gehaltenen Schließtaste im Browser ein zweites Blatt. Der reguläre Rückweg hatte bei Enter auf pBack keinen solchen Effekt. Die Zielroute wechselte dabei von #eltern/fach/maths auf #eltern, jeweils mit demselben Kind.

## 7. Regression und Kompatibilität

Chromium mit Browser-Tastaturereignissen. Kein physisches Gerät, kein Betriebssystem-Autorepeat, kein Safari oder VoiceOver. Keine Aussage zu anderen Breiten, Geräten, Rollen, Netzphasen oder CI-Lasten. Die Versuche ersetzen den vollständigen Originallauf nicht.

## 8. Integrität

Git-Status der verfolgten Dateien vor und nach den Läufen in before und after. Browserkontexte, Browser und lokale Server werden je Fall geschlossen. Keine Produktänderung, kein Schreibzugriff auf Projektunterlagen, keine Veröffentlichung.

## 9. Grenzen

Die Messung beeinflusst die Laufzeit. Zeitabstände sind Beobachtungen, keine garantierten Fristen. Die Abstände zwischen getrennten Tastenereignissen stammen vom Browser und seinem Automatisierungstreiber. Die echten Erstanmeldungen erfolgen nur mit synthetischen Konten. Keine Aussage zur Häufigkeit bei Familien.

## 10. Übergabe

Atlas-4-WorkerBQ erhält den Befund zur getrennten Weitergabe an Atlas0-BQ. Testpflege auf den nativen Dialogschluss, Rückfokus und unveränderte Blattdaten absichern. Eine Produktentscheidung und eine Prüfung nach etwaiger Änderung bleiben getrennt. Keine Integration oder Selbstabnahme.

### Statische Ergänzung R03-2

Unabhängige Sichtung des noch uncommitteten Testdiffs gegen 671165a, tests/module/ueh-browser.test.mjs SHA-256 dbe00881b087a27cefcf5dd392dc511cc6a4ccc75a8a48d30fdf693259163146. Auftrag statisch erfüllt. Der Listener ist vor Schließen installiert. Die 5-s-Bedingung verlangt ein vertrauenswürdiges close, einen geschlossenen Dialog und den aktuellen Fokus auf dem Blattknopf. Erst danach setzt der Test den Fokus auf pBack, prüft ihn und erfasst das tatsächliche Enter-Ziel. Blattnummer, Anzahl und ID-Folge werden mit dem passenden Stand vor und nach Enter verglichen. Diagnose im Fehlerpfad, erneutes Werfen des Fehlers, keine pauschale Pause. Die gezielte Fokussetzung ist ein Testschritt. Die rein tastaturgesteuerten Versuche oben liefern den getrennten Bediennachweis auf der Ausgangsbasis. Keine eigene Ausführung der geänderten Datei durch diese Instanz.
