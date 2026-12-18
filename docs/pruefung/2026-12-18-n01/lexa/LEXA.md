# LEXA · N01 R01 · T03 und T04 · 18.12.2026

**Ergebnis.** Die Beschreibungen nennen beide Zeigerstellungen in der Elternsprache, ohne die Uhrzeit zu verraten. Die Hilfetexte nennen nach jedem geprüften Kindwechsel die sichtbare Überschrift. R02 bleibt wortgleich. Offen bleibt die Wiedergabe durch einen echten Screenreader.

[Auftrag #477](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7838703668) · BQ:477:U01:K01:N01 · PI 03 R01 › BQ-PI03-E03 › 03.03 › 03-B › F-018-US02/03 und F-020 › N01-03/T03, N01-04/T04 mit Verweis auf BQ-PI07-E02. Eltern und freigeschaltete Lehrkräfte. Rückgabe an Atlas1-BQ.

**Rolle.** Codex-Instanz LEXA, edit-with-lexa und Big-Quest-Elternprofil. Bereits mit F-020 und K01 befasst. Diesmal Textentwurf und redaktionelle Nachprüfung, keine unabhängige Abnahme des eigenen Beitrags. Keine Produktänderung. Grundlage aus dem geprüften Übergabepaket mit 28 Prüfsummen, Start Regeln 1–4 und §3, Regelwerk 1.4 und ATLAS-EL R03 bei 6b321cdf, Rollen R01 bei 34546a6, #472 Projektanweisungen, Textleitlinie und Register R02 bei 236c22d5. S01 R01, S02 R01 und S11 R02 wie beauftragt angewandt. Beginn 11:17 UTC. Die Zeitstempel der Abschlussläufe stehen in den JSON-Dateien.

| Stand #478 | Commit | SHA-256 index.html |
|---|---|---|
| Vergleich und Rücksetzpunkt | 3b911a6b56adae6a566331e56f6b4e3c76630be4 | 4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2 |
| Zwischenstand | 851b72a8c67bce8dcdc8adf9c70f14a2732132b9 | 00772e0c8c38ee016d08073073e14a3c0a08d19c4d87578aee2068a1ca670c75 |
| Nachprüfung | 202c2f69c7a6bb92ba9a35cec6a79ea0178b5375 | b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206 |

## N01-03 · T03 · [Uhren.json](Uhren.json) und [Browser.json](Browser.json)

- **S01 R01.** Ziel ist, das Originalbild selbst zu lesen. „Welche Stunde zeigt der kurze Zeiger?“ bleibt der Einstieg für 01.1. Ein beobachtbares Zeichen wäre, dass das Kind fünf Minuten später selbst auf die 2 zeigt. Keine Folgerung aus einer einzelnen Erstwahl.
- **S02 R01.** Beispiel 01.1 mit synthetischer Erstwahl 1:50. Der kurze Zeiger hat die 10 gerade passiert. Von 12 bis 1 sind es fünf Minuten. Daher passt 10:05 aus 10:55, 11:05, 10:05 und 1:50. Bei 10:45 steht der lange Zeiger auf der 9 und der kurze näher an der 11. Auch 12→1 geprüft. R02 erklärt die Schrittweite und bei 01.2 die nächste Stunde. Bei 33.1/33.2 beschreibt das Bild die Ausgangszeit.
- **S11 R02.** Der neue Bildname lautet „Analog clock. The long hand points to 1. The short hand is just past 10.“ und „Analoge Uhr. Der lange Zeiger zeigt auf die 1. Der kurze Zeiger steht knapp nach der 10.“ Kurze beobachtbare Angaben. Keine vorweggenommene Lösung. Volle Stunde, knapp nach, näher an der ersten Zahl, Mitte, näher an der nächsten Zahl und knapp vor jeweils geprüft.
- **Grafik und Zugänglichkeit.** Zuvor hieß jedes Bild „Analogue clock“. Im Zwischenstand stand der neue Bildname neben zwölf einzelnen Ziffern im Zugänglichkeitsbaum. Am Ende bleiben die Ziffern sichtbar, nur der neue Name ist zugänglich. Im isolierten Chromium-Dokument je Stand 288 Bilder aus 144 Positionen × DE/US, 3.456 → 3.456 → 0 zusätzliche Ziffern. In der laufenden Anwendung 20 Bilder je Vergleichsstand, Rolle image, 184 px, abschließend de oder en-US. Die Kinderzeichnung bleibt unverändert.
- **Umfang.** Zeigerwinkel und Längen aus der Originalgrafik gegen die tatsächlichen Namen geprüft. 1.269 Aufgaben aus 144 numerischen, 48 ausgeschriebenen, 24 Grundlagen-, 330 Dauer-, 720 Endzeit- und drei Neulandfällen. Alle 2.538 Beschreibungen stimmig. Je 2.538 Ausschlüsse bei fehlendem Bild, anderen Zeigern, verändertem Bild, fehlender Antwort, fremder Kennung oder richtig markiertem Versuch. Weitere 16 Bildwahlproben blieben ausgeschlossen. Vier Browserfälle je Stand ohne Bild zeigten keine Erstwahl.

Quellenreichweite gemäß [Quellenregister](https://github.com/pahlborn/bis-school-app_src/blob/15a18394e37d24d6adcecf6ec0d1e30b6d5cecf2/docs/konzept/lernlabor-ontario-oxford-abgleich-2026-12-10.json), Abschnitt clock. The Ontario Curriculum, Grades 1–8, Mathematics 2020, Grade 3 Teil 2 E2.6, PDF S. 37–41, getrennte Skalen. A. Facchinetti, Oxford Mathematics Primary Years Programme 3, 2019, Time, PDF S. 85–88, beide Zeiger. Registerlektüre ohne eigene PDF-Prüfung. Das Erratum zu Teil 1 ist hier ohne Bezug. Wortlaut und Übertragung auf die Grafik sind eigene Arbeit.

## N01-04 · T04 · [Browser.json](Browser.json)

Eltern über das Handbuchkapitel „Steuerung und Übungsstand“ und den Link „Wie kann ich mein Kind unterstützen?“, Lehrkraft direkt über die FAQ. DE/US, Demo → leer → Sonderzeichen → nur Leerzeichen auf zwei wechselnden synthetischen Konten. 16 Durchgänge je Stand. Der fünfte Tipp ersetzt die alten Verweise „💡 So helfen Sie“ und „💡 How you can help“ durch die jeweilige Überschrift. Bei fehlendem Vornamen „So können Sie Ihrem Kind helfen“ bzw. „How you can help your child“. Weder Kontokennung noch Name des vorherigen Kindes erscheinen dort. Der ältere Dialog guidance wurde im selben Kontext über eine synthetisch ausgelöste Info-Schaltfläche separat geprüft. Auf dem untersuchten Weg gab es dafür keine sichtbare Schaltfläche.

Der geänderte Absatz und Listeneintrag sind auch im Zugänglichkeitsbaum lesbar. Die Namen der Steuerelemente bleiben gleich. Die Questüberschrift trägt weiterhin den Status „In Entwicklung“ bzw. „In development“. Dialogtitel, FAQ-Titel, erste vier Regeln, Kalenderlink nur für Eltern und geprüftes Handbuchkapitel blieben unverändert. Der bereits passende alternative FAQ-Text ist im Quellcode erhalten. Die Oberfläche zeigt an seiner Stelle supportGuideHTML. Keine Änderung an historischen Hinweisen oder #481. Gegen R07.25 und #459 R03 nur einen Ergänzungsentwurf für den Hilfeweg bei PI 07 und E02 übergeben. Keine Zielfreigabe.

## Reproduktion und Grenzen

[uhren.mjs](uhren.mjs) prüft zusätzlich 416 synthetische R02-Fälle am Beispielrenderer. Je Sprache 206 wortgleich, 02.1 q und 22.4 ohne Beispiel, 16.2 auf 16.1. Nach Abzug von Tabellenmarke und Änderungen der Uhrenzugänglichkeit identisches Markup. [browser.mjs](browser.mjs) prüft in der lokalen Anwendung 24 Fälle je Stand, darin die 16 Hilfewege. Eltern 820 px, Lehrkraft 390 px, Node 22.24.0 und Chromium 141.0.7390.37. Keine eigene vollständige Layoutmatrix, Gerätemessung, Familien- oder Blindprobe. Die separate unabhängige Prüfung führt Atlas im Register. F01 bleibt unter Vorbehalt.

Vom Belegordner mit APP als Pfad zum Repository mit den genannten Commits, installierten Testabhängigkeiten und verfügbarem Chromium ausführen. Die Skripte laden die jeweilige index.html aus Git und die unveränderten Module und Testhilfen aus dem lokalen Prüfstand. Nur synthetische Daten und lokale Verbindungen.

```sh
git -C "$APP" show 8accfbb713705ba037f2b984e08149517ba4ba3c:docs/konzept/entscheidungen/440/F-018-US03-Elterntexte-R02.md > /tmp/Elterntexte-N01-R02.md
node uhren.mjs "$APP" 202c2f69c7a6bb92ba9a35cec6a79ea0178b5375 /tmp/Elterntexte-N01-R02.md /tmp/N01-Uhren.json
node browser.mjs "$APP" /tmp/N01-Browser.json
```
