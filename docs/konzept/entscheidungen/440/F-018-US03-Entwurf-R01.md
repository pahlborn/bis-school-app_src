# F-018-US03 · Zum Wiederholen · Entwurf R01

16.12.2026 · PI 03 · BQ-PI03-E03 · [Ziel R01](https://github.com/pahlborn/bis-school-app_src/blob/1a7bb27080eebc00d695cd6ead9f6378835421e5/docs/konzept/entscheidungen/440/F-018-Ziel-R01.md) · Nova und LEXA. Isolierter Entwurf auf [R07.4](https://github.com/pahlborn/bis-school-app_src/blob/7dc86890be58481482228a03799856d333c40ff9/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.4.html). Keine Änderung des Gesamtstands, keine Freigabe und kein Entwicklungsauftrag.

Als Elternteil möchte ich erkennen, warum diese Aufgabe zur Wiederholung erscheint und wie ich sie mit meinem Kind besprechen kann.

## Muster

**Zum Wiederholen · Aus dem Übungsprotokoll**

**Gerade oder ungerade?**

Gesucht war eine ungerade Zahl. Mia hat beim ersten Versuch 8.150 gewählt.

Vergleichen Sie gemeinsam die letzten Ziffern.

8.15**0** ist gerade. 8.14**9** ist ungerade.

## Einordnung und Prüfvorgaben

- US03-Z01 · Nur ein passender Wiederholungseintrag mit zugehöriger falscher Erstantwort belegt das Beispiel. Keine Aussage zu aktueller Fälligkeit, einem anhaltenden Defizit oder dem Bezugszeitraum der Prozentzahl. [Vergleich mit #462](https://github.com/pahlborn/bis-school-app_src/blob/0424d0ea4ae18db1bcba8e50ac3ef53762384f34/index.html#L4642-L4672).
- US03-S01 · Innerhalb der Übungsdetails als eigener Block mit Herkunft vor der Aufgabenüberschrift. In den Mustern „M bestätigt“ und „Später C“ ist ein passender Beispieldatensatz hinterlegt. In den übrigen Fällen fehlt er. Pause oder Einstufung allein sind keine Ausschlusskriterien.
- US03-Z02/S02 · Gemeinsame Vergleichsfrage und markierte Endziffern prüfen. Nova hat die Darstellung mit und ohne Vornamen bei 390, 820 und 1280 px in DE hell und US dunkel geprüft. Unabhängige Abnahme des späteren Gesamtstands steht aus.

## Isolierte Änderung zur Reproduktion auf einer Kopie

```diff
--- a/Big-Quest-Styleguide-8-R07.4.html
+++ b/Big-Quest-Styleguide-8-R07.4.html
@@ -2679,0 +2680 @@
+  "\n    .review075 .source075{font:600 14px/1.35 Nunito;color:var(--sub);margin:0 0 5px}\n    .review075 p{font-size:16px;line-height:1.45;overflow-wrap:anywhere}\n    .review075 p + p{margin-top:10px}\n    .review075 .numbers075{display:flex;gap:6px 24px;flex-wrap:wrap;font-variant-numeric:tabular-nums}\n    .review075 .numbers075 span{white-space:nowrap}\n    .review075 strong{font-weight:750;text-decoration:underline;text-underline-offset:.14em}\n    "+
@@ -2783,0 +2785 @@
+  " // Synthetic example from the practice log. Status is independent of level and pause.\n const repeatData={0:{due:'numbers:odd8149',qid:'numbers:odd8149',attempt:1,first:8150,right:8149},1:{due:'numbers:odd8149',qid:'numbers:odd8149',attempt:1,first:8150,right:8149}};\n const repeatRow=repeatData[idx];\n const showReview=repeatRow?.due==='numbers:odd8149'&&repeatRow.qid===repeatRow.due&&repeatRow.attempt===1&&repeatRow.first===8150&&repeatRow.right===8149;\n"+
@@ -2818 +2820 @@
-  " <aside><h3>${t('Gerade oder ungerade?','Odd or even?')}</h3><p>${child('Gesucht war eine ungerade Zahl. @ hat zuerst 8.150 gewählt.','The question asked for an odd number. @ chose 8,150 on the first try.','Gesucht war eine ungerade Zahl. Die erste Antwort war 8.150.','The question asked for an odd number. The first answer was 8,150.')}</p><p>${t('Ein Blick auf die letzte Ziffer hilft. 8.15<strong>0</strong> ist gerade, 8.14<strong>9</strong> ist ungerade.','The last digit tells you which is odd. 8,15<strong>0</strong> is even, and 8,14<strong>9</strong> is odd.')}</p></aside>`)}\n"+
+  "${showReview?` <aside class=\"review075\" aria-labelledby=\"review075title\">\n    <p class=\"source075\">${t('Zum Wiederholen · Aus dem Übungsprotokoll','For review · From the activity log')}</p>\n    <h3 id=\"review075title\">${t('Gerade oder ungerade?','Odd or even?')}</h3>\n    <p>${child('Gesucht war eine ungerade Zahl. @ hat beim ersten Versuch 8.150 gewählt.','The question asked for an odd number. @ chose 8,150 on the first try.','Gesucht war eine ungerade Zahl. Die erste Antwort war 8.150.','The question asked for an odd number. The first answer was 8,150.')}</p>\n    <p>${t('Vergleichen Sie gemeinsam die letzten Ziffern.','Compare the last digits together.')}</p>\n    <div class=\"numbers075\">${t('<span>8.15<strong>0</strong> ist gerade.</span> <span>8.14<strong>9</strong> ist ungerade.</span>','<span>8,15<strong>0</strong> is even.</span> <span>8,14<strong>9</strong> is odd.</span>')}</div>\n    </aside>`:''}`)}\n"+
```
