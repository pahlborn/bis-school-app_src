# [BQ:456-D-U01-N01:QA:QA_REPORT:V1] · Leseposition am Endstand

**PASS für den Messnachweis.** 6/6 ausgeführt, keine Auslassungen innerhalb von N01, keine Wiederholung, keine Laufzeitfehler. 26 Positionsmessungen und sechs Startzustände entsprechen den verglichenen Feldern der bisherigen S02-Fälle. Das DE-Bildpaar zeigt einen Linkversatz innerhalb der Karte. Keine Produktabnahme.

**Umfang und Herkunft.** Atlas1-BQ → /root/sentinel_d06, Sentinel QP01 R01, Skillrevision 1 mit qa-agent-sentinel samt qa-contract. Register R04 mit R05 abgeglichen. Eingang 18.12.2026 19:39:04 UTC laut Systemuhr. Vorbefassung an D06-Entwicklungsproben, keine eigene Produktarbeit an #492. PI 07 · BQ-PI07-E01 · D-US03 · LES-T01–03 · [Messauftrag N01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7848859505). Gesamtstyleguide R07.30 und F01-3. Prüfstand #492 f12f53c5f8c950f94196edbdff2444e2b3e5b872, index.html SHA-256 9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5. Arbeitsbaum vor und nach dem Lauf sauber.

| Elternansicht und Fall | ScrollY ausstehend → bestätigt | „Rounding Road ›“ Fenster-Y | Kartenanfang Y | Aktives Ziel vorher und nachher | Rohzeilen |
|---|---:|---:|---:|---|---:|
| US dunkel 1280 × 900 · lesen | 512 → 512 | 76,921875 → 76,921875 | −19,84375 | BODY | 19–22 |
| US · eigene Bewegung | 512 → 662 → 662 | −73,078125 → −73,078125 | −169,84375 | BODY | 24–28 |
| US · Tastatur | 512 → 512 | 76,921875 → 76,921875 | −19,84375 | pGlance-round-0 | 30–33 |
| DE hell 390 × 844 · lesen | 200 → 200 | 510,671875 → 490,65625 | 356,125 | BODY | 3–6 |
| DE · eigene Bewegung | 200 → 350 → 350 | 360,671875 → 340,65625 | 206,125 | BODY | 8–12 |
| DE · Tastatur | 0 → 0 | 710,671875 → 690,65625 | 556,125 | pGlance-round-0 | 14–17 |

Alle Koordinaten in CSS-Pixeln, Schriftgröße 16. Kartenanfang beim Abschluss jeweils unverändert. „A-B-A“ misst vor dem ausstehenden Abruf. „tab-4“ und „vor“ messen währenddessen, „nach“ nach Bestätigung. „vor-wechsel“ protokolliert die Position vor der eigenen Bewegung. In beiden Tastaturfällen bleibt der Fokus auf dem vollständig sichtbaren Link samt Kontur, obwohl der DOM-Knoten wechselt. Kein Eingriff in den Fokus.

**Erste Auffälligkeit.** Schon vor dem Scrollen wechselt in DE bei Start des Abrufs der Status von mehreren Zeilen auf eine. Die Kartenkante verschiebt sich von 597,1875 auf 556,125. Beim Abschluss bleibt sie im Lesefall auf 356,125. Der Einleitungsabsatz wechselt von drei Zeilen auf zwei, der Link rückt um 20,015625 nach oben. Siehe [vor](lauf01/de-light-390-16-lesen-vor.png) und [nach](lauf01/de-light-390-16-lesen-nach.png). In US steigt die maximale Scrollhöhe beim Lesen von 1059 auf 1102. Die historische ungewollte Bewegung 512 → 555 tritt nicht auf. Nach bewusstem Scrollen auf 662 liegt der US-Link oberhalb des Fensters und dient nur als Messpunkt. Die Karte selbst reicht vor dem Abschluss bis Y 159,84375 und danach bis 203,34375. Keine frühere Einzelursache aus dem Vergleich abgeleitet.

**Daten und Grenzen.** Synthetische Familie, lokaler Testdienst, 34 Antworten und ein Schulimport. Genau 35 Ereignisse je Ansicht, beide Bereiche im letzten bestätigten Stand, null Zurückweisungen, Prognose fehlt während des Abrufs und erscheint danach. Bei Abschluss steigt die Folge. Gemeinsamer SHA-256 der Nutzdaten mit S02 ist dea621780ef014e922cef6cd97cf6236a40aabcfc1ea5f985f2d1ff6dffc7ac7. Neue Ereignis-IDs und Folgennummern pro Lauf. Browserzeit 18.12.2026 22:00 UTC fest, Rohzeitstempel aus Node. Kein Test weiterer Größen, tatsächlicher Endgeräte, Safari, VoiceOver oder Live-Dienste. Keine Aussage zu anderen Kriterien.

**Ausführung.** 19:39:41–19:40:07 UTC laut Systemuhr, Exit 0. Linux, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37. Originale lesen.mjs, basis.mjs und s02-nav.mjs aus docs/pruefung/2026-12-18-d-u01/nova. Nur die Fallauswahl in Zeile 9 von n01.mjs auf N01 begrenzt. [Rohdaten](lauf01/lauf.jsonl) · [Vergleich](Vergleich.csv) · [Laufende](lauf01.log). Lauf01 beibehalten, zur Wiederholung neuen Ordnernamen wählen.

```bash
export APP=/workspace/work/du01/app PATH=/workspace/work/tools/node_modules/.bin:$PATH
export PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers NODE_USE_ENV_PROXY=0
python3 /workspace/work/r433/reap.py node n01.mjs lauf01
python3 -B vergleich.py
```

Messauftrag beendet. Übergabe an Argus zum Vergleich der Fallidentität und an Atlas1-BQ zur Rückgabe.
