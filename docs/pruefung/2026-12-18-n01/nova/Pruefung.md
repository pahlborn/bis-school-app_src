# N01 · Messweg zu T01, T02 und T03

| Stand | Commit | SHA-256 der HTML-Datei |
|---|---|---|
| K01 / A01 | 3b911a6b56adae6a566331e56f6b4e3c76630be4 | 4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2 |
| Zwischenstand | 851b72a8c67bce8dcdc8adf9c70f14a2732132b9 | 00772e0c8c38ee016d08073073e14a3c0a08d19c4d87578aee2068a1ca670c75 |
| N01 | 202c2f69c7a6bb92ba9a35cec6a79ea0178b5375 | b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206 |
| R07.25 | bdf38c2ae75421db8a304778752db7edca39eeb9 | cee0efeb46493cffb9c1d109c37dc63bf59f9b0f6cf54a30acb8c29ba7d61e03 |
| R07.25 mit zwei CSS-Ergänzungen | Nur lokale Probe | 45aec75e0883f4816240aaa3c47e4613cdbdab60a946c992925fcef8a337809f |

Das eingefrorene HTML wurde gegen 3b911a6b und den vorhandenen K01-Prüfstand 594d8b75a77bbb8c13b5beb51f081e9bdad9e375 abgeglichen. In beiden Commits hat index.html den Git-Blob 2fecdf2f29e7c9d1f61692825eaf3b683fc56338. Außerhalb der K01-Belege weicht nur tests/stand7-c.test.mjs ab, das hier nicht verwendet wird. Die Vorherläufe liefen in diesem früheren K01-Checkout, im Ordner roh/vor entsprechend verzeichnet. Der erste N01-Stand 851b72a8 ist unter roh/nach festgehalten. Für das Urteil zählt roh/ende bei 202c2f69.

**Ablauf.** Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 unter Linux. Synthetisches Schüler- und Elternkonto, Uhr auf den 13.12.2026 gestellt. Nur lokale Testdaten. Eltern › Maths › Time & Numbers › Übungsdetails und Hilfe geöffnet. Berührung oder Eingabetaste. 320, 330, 340, 390, 820 und 1280 CSS-px, DE/US, hell/dunkel, 100/150 % der errechneten Schriftgröße. Die hohe Zeichenfläche von 9000 px dient dem Bildausschnitt. Kein Browserzoom oder Gerätetest. SVG-Größen bleiben unskaliert. An ausgewählten Bildpaaren wurden Lesbarkeit und Zuordnung geprüft. Die übrigen Varianten beruhen auf Messungen im Browser.

**Fälle.** D2 aus K01 mit unverändertem Eingabehash in beiden App-Ständen. Die beiden sichtbaren Beispiele stammen aus den Generatoren mit Seed 477. 8.149 sowie die 6 in 4.605, erste Antwort 60, Lösung 600. Die Vorlage enthält dieselbe sichtbare Aufgabe über das Beispiel „Pause · Ziel offen“ mit zusätzlicher älterer Vormerkung. Die übrigen App- und Vorlagendaten sind getrennte Datensätze. Das Protokoll im Hauptfall nennt 14 Antworten an drei Tagen, davon 11 im ersten Versuch richtig. Die vier zusätzlichen Randfälle laufen separat durch dieselbe Elternansicht. Die ergänzenden Hilfetabellen und Uhren sind separat gerenderte Kontrollkarten im gemessenen Kartenkontext. Die drei Tabellen aus anderen Fächern wurden auf Gleichheit der Darstellung geprüft.

**Vorläufe.** Bei einem ersten lokalen Zuschnitt lag die Uhr der zusätzlich eingefügten Kontrollkarten außerhalb des Bildbereichs. Der ausgewertete Lauf verschiebt sie vor der Aufnahme in den sichtbaren Bereich. Die PNG-Hashes über unterschiedliche Stände dienen der Herkunft. Verglichen werden gemessene Zuordnungen, Größen, Koordinaten und ausgewählte Bilder.

**Wiederholung.** Für die archivierten Messungen im Belegordner python3 auswerten.py ausführen. Für einen frischen Browserlauf die oben genannten K01- und N01-Checkouts mit auflösbarem Playwright bereitstellen. R07.25.html und R07.27.html sind die vollständigen Dateien aus docs/styleguide/stand-8 mit dem jeweiligen Dateinamen Big-Quest-Styleguide-8-Doku-R07.xx.html. Python 3, GNU patch und Bash werden benötigt. Der Zielordner muss neu sein.

    bash repro.sh K01 N01 Vorlagenordner NeuerLauf

Die Auswertung prüft die Eingabehashes, alle Kombinationsschlüssel und die Hashes der Prüfskripte. Rohmessungen sind gzip-komprimierte JSON-Zeilen. Die Tabellenfingerabdrücke anderer Tabellen enthalten Text, Zellposition relativ zur Tabelle, Maße, Innenabstand und Schrift. Der sichtbare Vergleich der Vorlage bezieht sich allein auf den getrennten CSS-Patch. Ziel- und Verweisergänzungen durch Atlas1-BQ gehören nicht zu dieser Messreihe.
