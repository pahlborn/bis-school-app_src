# Reproduktion

Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37, Python 3. Im Belegordner mit python3 pruefen.py die archivierten Messungen prüfen. Für neue Läufe Arbeitsverzeichnis mit drei sauberen Git-Checkouts vor, worker, nach, zwei vollständigen Referenzdateien unter ref und diesem Belegordner als abgabe anlegen. Die exakten Commits und SHA-256 der Quelldateien stehen je Lauf unter roh/*/run.json. Playwright muss für Skripte und Tests der drei Checkouts auflösbar sein. Browser wie in der Testumgebung installieren.

    node abgabe/k01.mjs vor vor lauf
    node abgabe/k01.mjs worker worker lauf
    node abgabe/k01.mjs nach nach lauf 594d8b75a77bbb8c13b5beb51f081e9bdad9e375 4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2
    node abgabe/k01.mjs R07.25 ref/R07.25.html lauf
    node abgabe/k01.mjs R07.13 ref/R07.13.html lauf
    node abgabe/css-probe/probe.mjs nach experiment
    python3 abgabe/pruefen.py lauf experiment
    node abgabe/bilder.mjs lauf experiment bilder

D0 bis D3 bilden die Zahl der Vormerkungen ab. D1 enthält ungerade Zahlen, D2 zusätzlich die Stelle der 6. D3 ergänzt eine ältere Aufgabe. Die im Guide genannte 4.053 ist für diese Generatoraufgabe keine Option. Im App-Vergleich gilt durchgehend die echte Option 4.062. M1 prüft diese Aufgabe einzeln. C1 prüft die Uhr. X1 fehlt der passende Aufgabenbezug, X2 hat einen neueren Blattfehler ohne belegbare Zuordnung. N0 bis N2 wiederholen die ersten drei Fälle ohne Namen. Aufgabengeneratoren mit festem Seed, vereinheitlichte Reihenfolge ihrer unveränderten Optionen, unveränderte Aufgaben-ID. Fixierte Testzeit am 13.12.2026. Hashes der identischen App-Eingaben und Ziehungen in run.json. Die Guide-Beispiele werden gesondert über die dortigen Bedienelemente gewählt. Sie sind keine App-Eingaben.

DE per Berührung und US per Eingabetaste beim Öffnen, danach 320/390/820/1280 px, hell/dunkel, 100/150 %. Für den Ausschnitt 9000 px Höhe, in der getrennten CSS-Probe 950 px. Kein vollständiger Navigations- oder Gerätetest. Die Dateien matrix.tsv.gz lassen sich mit gzip -dc ausgeben. Die kurzen Hexwerte verweisen auf text.tsv.gz derselben Reihe. rest ist der SHA-256 der kopierten Themenkarte ohne Hilferubrik und mit normalisiertem Kind-Link. helpDOM ist der SHA-256 der Hilfe, png der SHA-256 der jeweils neu erzeugbaren Originalaufnahme. Die Beilage enthält ausgewählte Tafeln in Originalgröße. Die Ausschnitte von 04.1 beziehen sich auf die dokumentierten Bildabmessungen. Beim Wechsel der Schriftumgebung sind die Ausschnitte zu kontrollieren.
