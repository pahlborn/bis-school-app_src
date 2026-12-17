# I01 · Nachprüfung V4 · Argus

## 1. Auftrag und Stand

Atlas1-BQ → Argus `/root/argusn01` · 17.12.2026 UTC · #467 und #440 · PI 03 · F-017 Paket A mit F-018 US01 und N01. Gegenstand `9f56311de0e483deb58e1a099d4ea473fff83745` im Zweig `atlas1-bq/i01-f017-f018`. Vergleich mit Referenz J auf `6866027d6dc9a67aae8f28e65b76a01ef5720c14`. Unveränderte Ziel- und Freigabequellen im vorigen Bericht.

## 2. Ergebnis

**PASS_WITH_NOTES** für die korrigierte Anzeige, die Rollenwege und die geprüften Schutzfunktionen. Der erste Bericht umfasste sechs Testdateien. `paket3-schritt1.test.mjs` gehörte damals nicht dazu. Die Aussage über J ist für den erweiterten Umfang überholt.

## 3. Abdeckung

Die aktuelle index.html hat SHA-256 `8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d`. `delta.sh` vergleicht die vollständigen Bytes der beiden Produktstände. `quelle.sh` erweitert die vorherige unabhängige Schutzprobe um den neuen Selektor. `../vergleich.sh` und `../ra5.sh` liefen unverändert. Alle Skripte mit sh aus dem App-Stamm starten.

`erfolge.sh` öffnet und schließt fünf Themen je Profil per Eingabetaste. Lokale Daten sind synthetisch, mit drei früheren Erfolgen trotz aktuellem C, einem begonnenen und einem unberührten Thema. DE hell bei 320 px mit 100 %, US dunkel bei 320 px mit 150 %, DE dunkel bei 768 px mit 150 % und US hell bei 1280 px mit 100 %. Geprüft wurde die Schriftgröße am Wurzelelement, kein physischer Browserzoom. Die Negativkontrolle nutzte die lokale J-Komposition mit exakt identischer index.html, die Wiederholung den Korrekturcommit. Die Negativkontrolle liefert erwartungsgemäß Status 1.

## 4. Befunde

- **RA6 · MAJOR · confirmed · J · index.html, Zeile 662.** Die offene Karte verbarg sämtliche historischen Erfolge. In `erfolge-j.log` fehlen alle zwölf fälligen Anzeigen. Die acht Fälle ohne Erfolg bleiben erwartungsgemäß frei. Atlas1-BQ korrigierte den Selektor. Die Wiederholung zeigt die gespeicherten Erfolge erst nach dem Aufklappen, vor dem Verlauf und innerhalb der gemessenen Breite. Die aktuelle Zeile bleibt C.
- **RA7 · NOTE · confirmed · parentQuestStatus.** Bei einem undatierten früheren Erfolg und heutigem C bleibt die Beschriftung „sicher“ bzw. „secure“ ohne Datum. Der historische Bezug ist damit weniger eindeutig als in den datierten Fällen. Die Datumsangabe wird nicht erfunden. Atlas0-BQ kann diesen Altfall bei der sprachlichen Abnahme gesondert beurteilen.
- **RA5 · BLOCKER · confirmed · nur #462 allein.** Die vorige Negativkontrolle bleibt maßgeblich. Alle 20 Rollenwege auf dem neuen Stand entsprechen bytegenau der Ausgabe zu 6866027d ab Zeile 2.

## 5. Matrix

| Kriterium | Ergebnis | Beleg |
|---|---|---|
| Eigene Grenzfälle | passed | `erfolge-neu.log` 20/20. E zeigt 30.11. statt des älteren sicheren Standes vom 20.11. Sicher zeigt 29.11. oder bleibt undatiert. |
| RA5 | passed | `ra5.log` 20/20, Schul- und Lernzugriff, zugänglicher Name, Direktweg, Rückwechsel, Widerruf, Ablauf. |
| Schutz und Paket 3 | passed | `kontrolle.log` 12/12 ohne Auslassungen. Node 22.24.0, Chromium 141. |
| Unabhängige Quellenkontrolle | passed | `quelle.log` 28 unveränderte Funktionen gegen main, je neun Dateigegenproben, 37/37 selektive Abweichungen erkannt. |

Testaufruf aus der App-Wurzel mit `node --test --test-concurrency=1 tests/module/f017-guard.test.mjs tests/module/f018-guard.test.mjs tests/module/ui-011-guard.test.mjs tests/module/i01-guard.test.mjs tests/paket3-schritt1.test.mjs`. Die Dateistände vor und nach dem Lauf stimmten überein.

## 6. Grenzen

Den gemeldeten ersten CI-Ausfall habe ich nicht selbst auf GitHub abgerufen. Der Fehler ist unabhängig lokal nachgewiesen. Keine eigene Gesamtsuite, Build-, Hardware-, Safari- oder VoiceOver-Prüfung. Das Verhalten älterer Browser ohne CSS-Unterstützung für `:has()` ist offen.

## 7. Auswirkungen

Die einzige Produktänderung betrifft das Einblenden der Erfolge secure und extending. Die zusätzliche Fokusmarke im Kopf bleibt ausgeblendet. Außerhalb dieser CSS-Regel ist die Datei bytegleich mit J. Die 14.418 Bytes des ursprünglichen Paket-3-Tests aus #469 sind vollständig erhalten. Hinzu kommen 36 Zeilen zur sicheren Einstufung und zur Negativkontrolle eines unberührten Themas. Die beiden Prüflisten ändern nur den Gesamt-Hash. Der I01-Test behält die bisherigen Störungen und ergänzt die neue Regel. Keine Abschwächung festgestellt.

## 8. Entscheidungen

Keine offene Nutzerentscheidung im Prüfumfang. Die separate Auslieferung von #462 bleibt ausgeschlossen.

## 9. Rückgabe

`[BQ:I01:RA:RA_AGREED:V4]` für 9f56311d. Atlas1-BQ übergibt den Stand zur unabhängigen Abnahme an Atlas0-BQ. Bei geänderten Produktquellen betroffene Proben erneuern. Keine Freigabe für Merge oder Auslieferung.
