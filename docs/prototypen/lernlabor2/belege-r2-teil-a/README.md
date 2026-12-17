# R2 Teil A: tatsächliche Lauf- und Bildnachweise

HTML3439943Byte, SHA256 `d0c926fe9930f10d6a50b457c0eef9979adace6a3d5133a6da506536c7ce2cb6`. Implementierung27f19d66a6cedeece39bbf4d4a9e8d0b22169df6.

[Vollständiger eigener lokaler Lauf](lauf-20261217T114842864Z/pruefergebnis.json):54 abgeschlossene Breiten-/Sprachkontexte,152 leere UI-Prüfungen,124 Bilder. Kein Überlauf bei390px und keine beobachteten Konsolenfehler. Ein einzelner vollständiger begrenzter Mauslauf, kein CI-/iPad-/Touch-/Kindtest.

## Geforderte acht Bilder (DE, 1280 px)

| Art | Beispiel1: anderes Beispiel | Beispiel2: anderes Beispiel |
|---|---|---|
|G3-TIME-SET|[Bild](lauf-20261217T114842864Z/G3-TIME-SET-v0-de-1280-other.png)|[Bild](lauf-20261217T114842864Z/G3-TIME-SET-v1-de-1280-other.png)|
|G3-MEASURE-SCALE|[Bild](lauf-20261217T114842864Z/G3-MEASURE-SCALE-v0-de-1280-other.png)|[Bild](lauf-20261217T114842864Z/G3-MEASURE-SCALE-v1-de-1280-other.png)|
|G3-DATA-VENN|[Bild](lauf-20261217T114842864Z/G3-DATA-VENN-v0-de-1280-other.png)|[Bild](lauf-20261217T114842864Z/G3-DATA-VENN-v1-de-1280-other.png)|
|G3-MONEY-CHANGE|[Bild](lauf-20261217T114842864Z/G3-MONEY-CHANGE-v0-de-1280-other.png)|[Bild](lauf-20261217T114842864Z/G3-MONEY-CHANGE-v1-de-1280-other.png)|

Alle acht Bilder wurden von Atlas tatsächlich angesehen. Die übrigen Hilfebilder sind im Rohresultat je Fall verzeichnet; keine vollständige Sichtprüfung aller124Bilddateien behauptet. Vollständige Elementaufnahmen verwenden eine höhere Browseransicht bei gleicher Breite; die Interaktionen/Überlaufprüfungen laufen bei900pxHöhe. Keine CSS-/Bildänderung.

## Unabhängige Stichprobe

[Sentinel-Originalbericht](sentinel-27f19d6/QA_REPORT.md):14 kritische Modellpaare und drei Maus-UI-Stichproben; kein Gesamturteil. [Erstes Rohresultat](sentinel-27f19d6/result.json) behält seinen ursprünglichen Status. Ein falsches Testorakel erwartete eine Venn-Zeile auch bei leerer Region; [gezielter Nachweis an vorhandenen Regionen](sentinel-27f19d6/venn-ui-result.json) korrigiert nur diese Erwartung, nicht das Produkt. Originalskript und FAIL erhalten.

## Geänderter Prüfvertrag

R2A1 fordert unterschiedliche entscheidende Werte, nicht nur unterschiedliche Roh-Seeds: Stunde/Minute; Waagenabstand, Zeigerort und fertige Masse; Venn-Region je Karte und disjunkte Karten; Diagrammlegende. Geldreihen werden als Multisets, Nennwerte und Summen geprüft, zusätzlich echte gerenderte Münzen und ausgeschriebene Plusreihen.

R2A3 ersetzt bei GRAPH-READ den bisherigen reinen Zahlen-im-Tipp-Test durch eine stärkere Schutzprüfung: Der Tipp fragt nach dem Ablesen und nennt die gesuchte Legende nicht. Ergebnis-/Leer-/Schrittprüfungen bleiben. Der historische Carryover-Modus wurde für R2 durch den vollständigen neuen Lauf ersetzt. Neue Touchläufe sind gemäß Peters R2 ausgeschlossen; frühere Touchbelege bleiben historisch.
