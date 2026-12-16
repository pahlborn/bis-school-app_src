# Nova · BQ-UI-011 · Sichtvergleich

ATLAS-EL R02 (0dfc6713), Zielrevision 1, Prüfungen 457-US1-S bis US5-S. Referenz [R06.1](https://github.com/pahlborn/bis-school-app_src/blob/1a78412fcc9177b9d14fd2301d99312c6c0812af/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R06.1.html), Seiten 1 und 20. Quellstand für die Karte `2f1a5e958a96f8f6a3b39b5ffc8db5b72454e5af`. Geprüft mit Node 24, Python Playwright 1.62.0 und Chromium 156.0.8078.79 unter Linux.

## Reproduktion

Vom Repository aus im Bash-Terminal starten. Dafür die Variable NOVA auf das Verzeichnis mit diesem Dokument setzen. Die Referenz muss in Git verfügbar sein. Der Lauf schreibt nur in den temporären Ordner.

```bash
tmp=$(mktemp -d)
ln -s "$PWD" "$tmp/bq"
mkdir "$tmp/nova"
cp "$NOVA"/{build.mjs,probe.js,check.py,report.py,join.sh,full.sh,analyse.py} "$tmp/nova/"
git show 1a78412fcc9177b9d14fd2301d99312c6c0812af:docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R06.1.html > "$tmp/ref.html"
cd "$tmp"
bash nova/full.sh lauf
python nova/analyse.py lauf
```

Der lokale Bericht liegt in `nova/lauf/Vergleich.html`. Er enthält 120 Bildpaare mit relativen Pfaden und markierten Abweichungen. Die Referenz wird per SHA-256 geprüft. Pro Fall zeigen die Bilder das tatsächliche Layout bei gleicher Fensterbreite. Zusätzlich misst die Prüfung beide Karten bei der jeweils kleineren Kartenbreite. Das Feld `sameWidth` erfasst Gesamtbreite, Gesamthöhe und die Positionen und Maße von Überschrift, Datumsangabe, Symbolzeilen und Tabellenzellen in CSS-Pixeln. Es handelt sich um eine zweite Messung nach der Bildaufnahme.

## Synthetische Prüfbedingungen

Die Referenz nutzt die interaktiven Seiten 1 und 20. Der App-Vergleich rendert die echte Kartenfunktion im #aboutBody mit eingebetteten Modulen, Styles und Schriften. Die isolierte Kopie erhält kontrollierte Eingänge laut probe.js. Die Fensterbreiten sind identisch, die Layouts bieten den Karten unterschiedlich viel Platz. 24 px wird in beiden Dokumenten über --bq-font-size gesetzt, da der Regler der Referenz nur bis 22 reicht. Je Fall ist die effektive Kartenschrift erfasst.

Mia, drei Übungstage bis 14.12., erreichtes M-N3, zwei Abzeichen, round und units sicher, wordprob zu M-N4 offen mit Prognose über zwei Aufgaben bei vier vorgegebenen richtigen Antworten auf Klassenniveau. Letzte Übung 12.9. mit und ohne offenes Ziel sowie Erstbesuch. Die Kartendarstellung übernimmt den isolierten Titelstand 3/6 und 1/2 aus R06.1. Diese Kombination mit round und units ist in der App fachlich nicht möglich, da sie zwei Fächer vertreten. Titel, Themen, Aktivität und Lernstand sind unabhängige synthetische Eingänge. Keine Aussage über die reguläre Berechnung dieser Eingänge, Zugriffsrechte, Start oder Speicherung. Die Anregung kommt aus der App bei Variantenindex 0.

## Ergebnis

Quelltext index.html vor und nach dem Lauf SHA-256 `c8aa775b87de281b4a584f64d2bc75efa38d0f174fe74c3c1236173577d39ba8`.

- 120 Paare im Prüfprotokoll Vergleich.csv. 457-US1-S bis US5-S gemeinsam an vier Zuständen in Deutsch und US-Englisch, 320/850/1366 px mit 16 px hell sowie 390/820/1280 px mit 16/24 px hell und dunkel. Jeweils identischer Text nach Leerraumnormalisierung. Die Prüfung umfasst Bezeichnungen, Symbole und Einzug, Prognose ohne Balken, sichtbare Tabellenwerte und Anregung am Schluss, soweit im jeweiligen Zustand vorgesehen.
- Alle 120 Kartenpaare stimmen bei gleicher Kartenbreite in den zusätzlich gemessenen Positionen und Maßen überein. Kein horizontaler Überlauf. Bei gleicher Fensterbreite führen unterschiedliche Rahmen in 88 Fällen zu abweichenden Höhen, in 48 Fällen zu unterschiedlichen Tabellenwertpositionen. Bei 820 und 850 px ist die App-Karte 524 px breit, die Referenz 752 bzw. 782 px. Dadurch stehen die Tabellenwerte in 30 Fällen in der App untereinander. Beide verwenden dieselbe 33-rem-Regel.
- Die Stilfelder der CSV erfassen Überschriftgröße, Grundschrift, Linktexte und Linkstil, Hintergrund, Absatzabstände, Symbole, Tabellenkopf und Balken. Bildpaare entstehen vor der Breitenangleichung. Keine Behauptung vollständiger Pixelgleichheit. Die zuvor unterschiedliche Farbe des senkrechten Tabellenstrichs ist im aktuellen Lauf zusätzlich im Breitenabgleich geprüft.
