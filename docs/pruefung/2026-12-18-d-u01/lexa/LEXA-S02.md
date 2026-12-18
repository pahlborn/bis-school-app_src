# LEXA · BQ:456:D-U01 · Gegenprobe S02

18.12.2026, Eingang 17:13:08 UTC · /root/lexa_du01 für Atlas1-BQ. Vorbefassung als Prüferin R01 auf N01, keine Mitwirkung am Produkt. Es gelten Ziel F01, PI 07 › BQ-PI07-E01, Quellen und Profilzuordnung aus LEXA-R01.md. Die unveränderten technischen Elternhinweise wurden mit dem BQ-Basisprofil und der Leitlinie in US-Englisch und Deutsch abgeglichen. Der Referenzordner und die früheren Belege wurden erneut per SHA-256 geprüft.

**Gegenstand.** N01 0950d3b49ab1875939fa012a6770863e1f69c7dc → 06bacfa5d22eb7e77a00e426e02053af611d12d8, 0.166.12-beta. Zielsumme index.html 19358a4717ea38a6b76e00b5a8c0f323fb474e369a4f3782edbc34d534214d25. Quellvergleich-S02.txt belegt sieben bytegleiche Fundstellen zu Menü, Extras, Sprache, Hilfe, Handbuch und Status sowie unveränderte Textleitlinie, Leitbild und Handbuchnotizen. Keine neue Formulierung eingeführt.

## D-US01 · Tastatur · Zusatzbefund K01

Im lokalen Chromium 141, 1024 × 768, bei gleichem Elternrecht und Kind bleibt nach einer tatsächlich zurückgewiesenen synthetischen Formatlieferung und dem anschließenden Ausblenden der Fokus beim nächsten bestätigten Abgleich auf der Überschrift des geöffneten BQ-3002-Artikels. N01 verlor ihn an BODY. Auf dem Prüfstand ist die Kontur von 3 px mit 2 px Abstand vollständig sichtbar. Kein Tab- oder weiterer Eingriff zwischen Ausblenden und Abgleich, kein künstlicher Wiederfokus.

| Sprache | Oberkante nach Ausblenden | Nach erfolgreichem Abgleich | Aktives Ziel |
|---|---:|---:|---|
| US | 6,55 px | 6,95 px | Sync entries not accepted |
| DE | 6,92 px | 6,33 px | Abgleicheinträge nicht übernommen |

Die Eingabe erfolgt über Tab und Enter am Verweis auf die Details und am Ausblenden. Bei der bewussten Linknavigation selbst ist wie zuvor BODY aktiv. Der folgende Tab erreicht die Artikelüberschrift. Die Gegenprobe betrifft den Fokus bei der Hintergrundaktualisierung. Belege in K01.jsonl und S02b-Tastatur.jsonl. Auch im separaten Mausweg bleibt nach Ausblenden und Bestätigung die Überschrift aktiv. Nach normalem Wiederholen landet der Fokus auf der Abgleichzeile, zuvor auf dem Menü.

## Verfahren und Grenzen

S02 scheiterte vor dem Browserstart bei allen fünf Skriptimporten an der im sparsamen Prüfbaum fehlenden Datei docs/lizenzen/advent-nussknacker.json. Start-S02.log und die ursprünglichen fünf S02-Quelldatensätze erhalten diesen Befund. Mein Prüfprozess liest die fehlenden Build-Dokumente im Folgelauf direkt aus den Git-Objekten von 06bacfa5. Docs-S02.mjs und Start-S02b.log dokumentieren dies. Keine Produktdatei oder Git-Information geschrieben. S02-Start.py leitet die Skripte von R01 ab. Start-S02b.sh ruft sie seriell auf. Keine parallelen Browserläufe dieser Rolle. Die lokalen Testdaten, die feste Vergleichsuhr 18:04 UTC und der bestätigte Zustand vor dem Vergleich entsprechen R01. Kein LIVE, TEST, reales Konto, Safari, VoiceOver oder physisches Gerät. Bild- und Textvergleich der Hilfen ersetzt keine Randtrefferprüfung oder Gesamtabnahme.

## D-US02 bis D-US05 · Z und S

**Zielvergleich.** Das kindbezogene Einstellungsmenü, Extras, Hilfedialoge, Erste Schritte, erfasste FAQ, Handbuchkapitel Daten und Sicherheit, Inhaltsverzeichnis und direkte Rückkehr zur Hilfe zeigen in beiden Sprachen dieselben Texte und geprüften Ziele. 72 Öffnungen über die Mitte bei 390, 820 und 1280 px, 16, 24 und 32 px Grundschrift, hell und dunkel, in DE und US für Abgleich und Pisolala. Jeder Dialog zeigt den passenden Inhalt und kehrt mit Escape zum Ausgangselement zurück.

Die sichtbaren Aktionen beim ausstehenden, bestätigten, abgebrochenen und wiederholten Abgleich sowie bei einer und zwei echten Formatzurückweisungen im synthetischen lokalen Transport stimmen mit N01 überein. BQ-3001 und BQ-3002 bleiben getrennt erreichbar. 401 und 503 mit anschließender Bestätigung sowie 429 ohne sofortige Wiederholung ergeben dieselben Hinweise. Die 24 zusätzlichen isolierten Ausgaben einschließlich Geräteentfernung und Neuanmeldung sind ebenfalls identisch. Bei Geräteereignissen nur die Ausgabe geprüft. Die Vergleichsbedingung schließt vom Testkonto abhängige Kindkennungen im URL-Parameter aus. Der Zielpfad und das bestätigte Kind sind getrennt protokolliert.

**Styleguidevergleich.** Die in R01 dokumentierte Einordnung nach R07.30 bleibt gültig. Vier unverändert aufgenommene Dialogbilder bei 390/32, hell, sind gegenüber H02 bytegleich. Die Aufnahme änderte keinen Scrollwert. Die Analyse in Kontrolle-S02.txt vergleicht auch die Dialogtitel, Texte, Sprache, Auslösernamen und Rückfokus bei allen Konfigurationen. S02b-*.jsonl sind die neuen Rohbelege.

**Zur Entscheidung.** Keine neue redaktionelle Abweichung im geprüften Umfang. Die beiden gleichzeitig sichtbaren Info-Tasten heißen weiterhin „Info“. Der deutsche Pisolala-Inhalt erbt weiterhin lang=en. Die offenen Hinweise aus R01 zu Kindwahl, Neuanmeldung, Unterscheidung Gerät/Freigabe, US-Uhrzeit, Sprachumfang des Abgleichdialogs und zustandsabhängigem BQ-3002-Artikel bleiben bestehen. Die Darstellungsentscheidung zu BQ-3001 und BQ-3002 bleibt separat. Keine eigenständige Freigabe.
