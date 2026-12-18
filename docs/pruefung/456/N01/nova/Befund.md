# BQ:456:D-U01:N01 · Nova · D-US03 · LES-T01–03

**Auf #492 bleibt die US-Leseposition nach Bestätigung bei 512 CSS-px, auch mit aktivem Tastaturziel.** Nach eigener Bewegung von 512 auf 662 bleibt sie bei 662. In DE bleibt die Karte an ihrer Stelle, der sichtbare Link rückt um 20,016 px nach oben. Der Erstlauf lieferte 10 von 10 vollständigen Messreihen, keine blockierte Reihe und keine Browserausnahme.

PI 07 · BQ-PI07-E01 · [N01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7848859505) · [F01-3](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840049566) · [#492 f12f53c5](https://github.com/pahlborn/bis-school-app_src/tree/f12f53c5f8c950f94196edbdff2444e2b3e5b872) · R07.30. Atlas1-BQ → Nova `/root/nova_d06` → Atlas1-BQ. Übernahme 18.12.2026 19:38:57 UTC, Messprotokoll 19:39:57–19:40:15 UTC. Unveränderte vollständige Nova-Basis vom 16./21.10., bq-nova Revision 1 QP02 R01, Register R05 ac537987, ATLAS-EL R03 und fünf Prüfregeln. Vorbefassung D-06 R02, keine eigene frühere D-U01-Prüfung.

## Sichtbare Positionen im Lesefall

Koordinaten im Fenster ab Oberkante in CSS-px. Der Link heißt „Rounding Road ›“. Im Originalskript bezeichnet `vor` den angehaltenen Abruf unmittelbar **vor der Bestätigung**.

| Zeitpunkt | US dunkel 1280 × 900 · Scroll / Karte / Link | DE hell 390 × 844 · Scroll / Karte / Link |
|---|---|---|
| A → B → A, vor Abruf | 0 / 492,156 / 588,922 | 0 / 597,188 / 751,734 |
| Abruf läuft, vier Tabs | 0 / 492,156 / 588,922 | 0 / 556,125 / 710,672 |
| Eigene Radbewegung, Abruf läuft | 512 / −19,844 / 76,922 | 200 / 356,125 / 510,672 |
| Bestätigung | 512 / −19,844 / 76,922 | 200 / 356,125 / 490,656 |

- **LES-T01.** Beim Start des Abrufs wird in DE der Status kürzer. Karte und Link rücken bei Scrollposition null um 41,063 px hoch. Bei Bestätigung wird der einleitende Absatz innerhalb der Karte eine Zeile kürzer. Die Überschrift bleibt bei 371,125 px, der Link bewegt sich um −20,015625 px. [DE während](lesen-n01/de-light-390-16-lesen-vor.png) · [DE danach](lesen-n01/de-light-390-16-lesen-nach.png). In US bleibt der Link bei 76,921875 px und der Kartenanfang liegt knapp über dem Fenster. [US während](lesen-n01/en-dark-1280-16-lesen-vor.png) · [US danach](lesen-n01/en-dark-1280-16-lesen-nach.png).
- **LES-T02.** Kein Zurückscrollen nach eigener Bewegung. DE 200 → 350 → 350, Kartenanfang 206,125, Link 360,672 → 340,656. US 512 → 662 → 662. Der Link liegt bei −73,078 px außerhalb des Fensters. Oben bleibt die Schulbewertung sichtbar. Zwei neue Prognosezeilen verschieben die anschließende Überschrift von 200,844 auf 244,344 px. [US 662 während](lesen-n01/en-dark-1280-16-wechsel-vor.png) · [US 662 danach](lesen-n01/en-dark-1280-16-wechsel-nach.png). Im Tab-Fall bleibt der Fokus in beiden Sprachen vollständig sichtbar auf `pGlance-round-0`, trotz neuem DOM-Knoten 4 → 6. US Y 76,922 bleibt gleich, DE Y 710,672 → 690,656 bei Scrollposition null.
- **LES-T03.** Am Seitenanfang bleiben beide Ansichten bei null. Am Ende folgen sie dem neuen Maximum, US 1059 → 1102 und DE 1736 → 1824. Nur dort ergibt sich in US eine Änderung der Scrollposition um 43 px. Ein ungewollter Sprung 512 → 555 trat im gemessenen US-Lesefall nicht auf.

## Nachweis und Grenzen

[Falltabelle](Leseposition.csv) · [42 Positionsmessungen mit Zeilenangaben](Stufen.csv) · [Originalmesswerte](lesen-n01/lauf.jsonl) · [Sichtbare Inhalte](lesen-n01/sicht.jsonl) · [S02-Abgleich](Vergleich-S02.csv). index.html SHA-256 `9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5`. Gegenüber S02 06bacfa5, HTML 19358a47, stimmt die Nutzdatenprüfsumme dea62178 überein. Je Messpunkt 34 synthetische Antworten plus ein Schulimport, Kind A, 18.12.2026 22:00 UTC. Neue Ereignis-IDs je Lauf. 52/52 Stufen stimmen bis auf Zeitstempel, Browserlaufzeit und Abgleichfolge überein. Beim DE-Bild während des Abrufs unterscheiden sich 17 Pixel an den linken Rändern um bis zu drei Farbkanalstufen. Ursache offen. Nach Bestätigung bytegleich. [Erstabgleich](Auswertung.log).

Unveränderte Kopien von lesen.mjs, basis.mjs und s02-nav.mjs aus docs/pruefung/2026-12-18-d-u01/nova. [Messzusatz](messumfang.diff) beschränkt die Ausführung auf die beiden beauftragten Ansichten und ergänzt sichtbare Inhalte und Bildschirmbilder. Unveränderte Bedienfolge und Kriterien. Chromium 141.0.7390.37, Playwright 1.56.1, Node 22.24.0, 16 px, eine lokale synthetische Umgebung. Kein gesonderter Zurückweisungsversuch, keine echte Hardware, Safari, VoiceOver oder Live-Prüfung. Keine App-Änderung oder Abnahme.

```bash
export APP=/workspace/work/du01/app PATH=/workspace/work/tools/node_modules/.bin:$PATH
export PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers NODE_USE_ENV_PROXY=0 npm_config_cache=/workspace/work/npm-cache
python3 /workspace/work/r433/reap.py node n01.mjs lesen-n01
python3 -B auswerten.py
```

Für die Wiederholung ein neues Verzeichnis mit den Prüfskripten verwenden. Das Messskript überschreibt den ersten Lauf nicht.
