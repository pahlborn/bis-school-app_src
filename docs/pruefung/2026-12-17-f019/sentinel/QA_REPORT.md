# [BQ:477:F019:QA:QA_REPORT:V1] Kinderbereich und Wissensbaum

**1 · Stand.** Sentinel (/root/sentinel_f019), 17.12.2026 UTC, Atlas1-BQ. Big Quest #477 · F-019 F01 · PI03-E03 · Ziel R01 unverändert · Z02/S02. Lokal aus pahlborn/bis-school-app_src, getrennte saubere Arbeitsbäume. Vergleich da1e834205db4a29328c2df27512e5c9053d151f → f999dc247747cf19a751ff27fac7a0e8d792b085. SHA-256 der Quellen und ausgelieferten Testseiten in lauf.json.

**2 · PASS_WITH_LIMITS.** Im geprüften Kinderweg blieben Verhalten, Lern- und Erfolgsdaten, sichtbarer Text und maschinenlesbare Beschriftungen erhalten. Die Dialogbilder waren in einzelnen Fällen an zwei Pixeln verschieden. Die Varianten traten auch am unveränderten Stand auf.

**3 · Umfang.** Lokaler Testserver mit synthetischem Schülerkonto, echte Anmeldung und Bedienung unter Linux, Chromium 141.0.7390.37, Playwright 1.56.1, Node 22.24.0, UTC. Zwei Bauarten live und test, DE und US, je 320 × 720 und 1024 × 768, hell und dunkel, Bewegung reduziert. Browserzeit 30.11.2026, 12 Uhr UTC. Keine externen Konten oder Bereitstellung.

**4 · Abgleich.** Alle folgenden Fälle prüfen Z02/S02.

| Fall | Status | Beobachtung und Beleg |
|---|---|---|
| K1 Start, Maths und Baum | passed | 16 Paare. Nach früherem M bzw. E folgen 6 von 10 gewerteten Erfolgen auf Stufe 2, entsprechend C. Keine einzelnen Versuchsprotokolle. 23 Sterne, Titel, Abzeichen und Bestwerte 6/8 und 7/8 blieben gleich. Fünf bedienbare Fächer, zwei Äste, Blatt, Frucht und Blüte. lauf.json |
| K2 Speicherung und Wiederkehr | passed | Reines Ansehen änderte keinen rohen Kinderschlüssel. Überraschung 2 öffnete sich, nach Neuladen stand 3 bereit. Nur treeLedger bzw. das neue Ereignis tree_open änderte die Kinderdaten. Erstdaten 20./21.11. und undatierter Bestand von Forces blieben erhalten. lauf.json |
| K3 Neuer Erfolg | passed | Vier Paare, 768 × 1024. Fünf gewertete richtige Antworten, dann in Rounding Road die 500 zu 470 gewählt. Das neue Blatt, Datum 30.11. und Anspruch 1 blieben nach Neuladen erhalten. zuwachs.json |
| K4 Zusätzlicher exakter PNG-Vergleich | failed | Drei von 16 Baumdialogpaaren wichen ab. Start und Fach identisch. Bei der Wiederholung über alle acht breiten Paare wichen sechs Dialogpaare ab. bild.json, pixel.json |

**5 · Ausführung.** Zeiten aus Node, 17.12. UTC. Hauptlauf 20:33:27–20:34:45 (78 s, Exit 1 wegen K4), Zuwachs 20:34:22–20:34:36 (14 s, Exit 0), Bildkontrolle 20:34:45–20:35:42 (58 s, Exit 1 wegen K4). Pixelanalyse 20:36:06, Python 3.12.14 und Pillow 13, Exit 0. Vorprüfung ohne das vom Server benötigte synthetische Erwachsenenkonto vor der Anmeldung abgebrochen, anschließend mit vollständigem Testkonto gelaufen. Nach dem Wechsel zum endgültigen Stand wurden alle Fälle neu ausgeführt. Die Beilage enthält nur diesen Vergleich.

Reproduktion aus diesem Ordner mit den Arbeitsbäumen vor und final unter ROOT, installiertem Playwright und Chromium. Die Python-Prozessaufsicht entspricht der verwendeten Datei /workspace/work/r433/reap.py. Frische Ausgabe außerhalb der Arbeitsbäume, erste zwei Bildvergleiche mit möglichem Exit 1. Die Vergleichsprogramme brechen beim falschen oder veränderten Stand ab.

```bash
ROOT=/workspace/work/u01/f019
export PATH=/workspace/work/tools/node_modules/.bin:$PATH PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers NODE_USE_ENV_PROXY=0
OUT=$(mktemp -d)
export TMPDIR="$OUT" BQ_BILDER="$OUT"
python3 reap.py node vergleich.mjs "$ROOT" "$OUT"
python3 reap.py node zuwachs.mjs "$ROOT" "$OUT"
python3 reap.py node bild.mjs "$ROOT" "$OUT"
python3 pixel.py .
```

**6 · Bildabweichung.** 1024 × 768, im Baum zuletzt Maths wählen. Die im Kontrolllauf erfassten PNGs in dialoge.tar.xz decken über SHA-256 alle abweichenden Hashpaare des Erstlaufs ab. pixel.py prüft die archivierten Messungen unabhängig. Bei jedem ungleichen Paar weichen exakt die Bildpunkte (530,374) und (542,374) von 740 × 744 ab, um höchstens 7 von 255 pro Kanal. US hell wechselte die Zuordnung zwischen Erstlauf und Wiederholung. Auch bei gleichem Commit traten beide Varianten auf. Die Ursache ist offen. Der technische Zusatzvergleich verlangt Bytegleichheit, das fachliche Kriterium die erhaltene Kinderfunktion.

**7 · Grenzen.** Andere Browser, Geräte, Eltern- und weitere Rollen sowie echte Server, CI und Veröffentlichung hier nicht geprüft. Weitere Rolle und Gestaltung separat bei Atlas1-BQ. Im Testbau verwendet der Projektserver den vorhandenen Ereignisleser. Innerhalb eines Laufs wurde der rohe Kinderspeicher vollständig verglichen. Zwischen Testläufen wurden Nutzwerte und Ereignisse ohne zufällige Kennungen verglichen. Die SHA-256-Werte der Rohdaten bleiben dokumentiert. ARIA-Schnappschüsse belegen keinen Screenreader-Lauf.

**8 · Integrität.** Vorher und nachher sauber, keine geteilten Dateien verändert, temporäre Browserprofile geschlossen und Prozessordner leer. Nur synthetische Daten. Keine Meldung an GitHub durch Sentinel.

**9 · Grundlage.** Auftrag [BQ:477:F019:QA:01], F019.md F01, ATLAS-EL R03 und Startregeln mit §3 @6b321cdf, 14 Prüfsummen bestätigt. BQ-AGENTS, Register R02 und Textleitlinie @236c22d5. Fachübergreifende Statusdarstellung, Schutz der Kinderansicht. S01 R01 trennt früheren Erfolg und aktuelle Leistung. S11 R02 bezieht die Entfernung der Doppelangabe auf die Elternansicht. Die Gegenprobe erhält die Baumzeichen und prüft neues Wachstum. Keine offenen Profile als geprüft gewertet. Keine fachliche Beurteilung einer neuen Aufgabe.

**10 · Übergabe.** Atlas1-BQ erhält die Ergebnisse zu f999dc24 und ordnet die Bildabweichung mit der Gestaltungsprüfung ein. Kein funktionaler Korrekturbedarf aus Z02/S02 belegt. Bei weiterem Produktwechsel den betroffenen Weg erneut prüfen. Keine Freigabe.
