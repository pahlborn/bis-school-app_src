> **Archiv D02** · Zwischenstand vor Peters Entscheidung. Für die Abnahme gilt ausschließlich [D03](D03/README.md). Der alte Hinweis zur früheren Regel bei Word Problems ist überholt.

# #477 · U02 D02 · Gemeinsame Ansicht für Peter

Ein synthetisches Profil „Mia“ enthält beide Grenzfälle gleichzeitig. Die Lehrkraft hat am 01.12.2026 M-N1 und M-N4 mit C eingestuft. Am 18.12.2026 hat die App zwölf richtige Erstversuche ohne Hilfe für Number Combinations verarbeitet. Die App hat daraufhin das zusätzliche Üben für M-N4 beendet. Für Word Problems liegt kein Versuch vor. Die Eltern haben das zusätzliche Üben für M-N1 in der Aufgabensteuerung ohne vorherige Übung beendet.

| Thema | Eigene Versuche | Ende des Extra-Übens | Sichtbares Zeichen |
|---|---:|---|---|
| Time & Numbers · M-N1 | 0 | Elternentscheidung | Scheibe ohne Pfeil |
| Number Combinations · M-N4 | 12 | App nach Bestätigung | Scheibe mit Pfeil |
| Word Problems · M-N4 | 0 | App auf Ebene M-N4 | Scheibe ohne Pfeil |

Die gemeinsame Übersicht zeigt die drei Themen untereinander. Die beiden Zeilen der Aufgabensteuerung erläutern den jeweiligen Anlass für das Ende des zusätzlichen Übens. Noch zu entscheiden ist, wie ein beendetes Extra-Üben ohne eigenen Nachweis am einzelnen Thema dargestellt werden soll. Die Ansicht zeigt den Iststand.

## Nachvollziehen

Aus dem Wurzelverzeichnis des geprüften App-Stands unter Node 22 mit Playwright und Chromium ausführen. Die Datei repro.mjs muss sich im Auflösungsbereich des installierten Playwright-Pakets befinden.

```sh
node /pfad/zu/repro.mjs --out=decision-out --live
```

Ohne `--live` endet der Aufruf nach dem Speichern der Bilder und der JSON-Datei. Mit `--live` bleibt die deutsche Elternansicht zur Bedienung offen, bis im Terminal die Eingabetaste gedrückt wird. Der lokale Testserver erhält ausschließlich die synthetischen Konten und die angegebene Evaluation. Er läuft auf 127.0.0.1. Der Browser blockiert externe Anfragen.

Die Testbrücke setzt Namen und freigeschaltete Themen. Sie verwendet für jeden Erstversuch die Aufgabenerzeugung `retag([combosQ()], COM)`, die richtige Option der erzeugten Aufgabe und `observeAttempt`. Die Optionen variieren beim Wiederholen. `openGaps()` führt den regulären Statusabgleich aus. Nach Anmeldung als Elternteil löst die Schaltfläche für M-N1 `gapAct('close', 'M-N1')` aus. Es werden keine Belege, Statuswerte oder Abschlüsse direkt geschrieben. Die Testbrücke ergänzt keine Oberfläche.

Die Dateien mit Präfix de und en zeigen dieselben Daten. `summary` ist die kompakte Fächeransicht, `together` enthält alle drei gleichzeitig aufgeklappten Nachweise und `settings` die Aufgabensteuerung. Die Browserbilder sind unveränderte Aufnahmen der jeweiligen App-Bereiche. In proof.json stehen Evaluation, Antworten, Zustand vor und nach der Elternentscheidung, sichtbare Texte und SHA-256 der Bilder. Der Wert indexSHA256 kennzeichnet die tatsächlich verwendete index.html. Der Wert head bezeichnet den lokalen Ausgangscommit, solange Änderungen noch nicht eingecheckt sind.
