# [BQ:I01-Fokus:QA:QA_REPORT:V1]

Sentinel · 17.12.2026 · Zusatzprüfung zum Rückweg von „Auf einen Blick“ über Time & Numbers zum Ausgangslink. **FAIL für die Fokusrückgabe auf beiden Ständen.** Der direkte Vergleich belegt einen Altbefund. Die Scrollposition bleibt in allen vier Fällen erhalten. Dieser Link ist vom Fachrückweg und vom Rückweg aus der Aufgabenvorschau getrennt zu betrachten.

| Erstlauf | DE 390 hell | US 1280 dunkel | Fokus in beiden Sprachen | Exit |
|---|---|---|---|---|
| [main 793b95c5](main.json), 4727 ms | 208 → 208 | 77 → 77 | A → BODY | 1 |
| [I01 6866027d](I01.json), 4217 ms | 208 → 208 | 77 → 77 | A → BODY | 1 |

Synthetische Elternanmeldung im lokalen Chromium. Ersten sichtbaren Link in „Auf einen Blick“ zentrieren und fokussieren, mit Enter öffnen, dann Browser-Zurück. Soll sind der Fokus auf dem Ausgangslink und weniger als zwei CSS-Pixel Positionsabweichung. Die Position war exakt gleich. Der Fokus lag nach zwei Darstellungszyklen sowie weitere 300 ms später auf BODY. Der Ausgangslink erhielt ihn in keinem Fall zurück. Keine Browserfehler. Keine Änderung der geprüften Arbeitskopien. Von fa5f8f27 zu 6866027d änderte sich nur tests/styleguide-v4.test.mjs. Dieser Befund ist Atlas0-BQ separat zur Einordnung vorzulegen.

Wiederholung mit den angegebenen sauberen Arbeitskopien und installierten Projektabhängigkeiten. Die lokale Ausführung nutzte den Prozesshelfer `python3 /workspace/work/r433/reap.py` vor `node`. Die JSON-Dateien enthalten je Lauf die geprüften Versionen sowie alle Messwerte. Keine Aussage zu anderen Links, Geräten oder Browsern.

```sh
node fokus.mjs "$MAIN" 793b95c5291056023b617595c33992253082731e fokus-main
node fokus.mjs "$I01" 6866027d6dc9a67aae8f28e65b76a01ef5720c14 fokus-app
```
