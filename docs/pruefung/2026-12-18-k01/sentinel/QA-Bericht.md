# [BQ:477:U01:K01:QA:QA_REPORT:V1] · Sentinel · Browser

**1. Stand.** Atlas1-BQ → /root/sentinel_f020, 18.12.2026 UTC. Beginn 10:30:53, Empfang 10:30:57 (Linux). Vorbefassung als Prüfer von Z01. Keine Mitentwicklung. Big Quest #477 K01 R01, PI03 R01 E03 03.03 03-B. [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7837709221). Geprüftes Regelpaket 21/21, Start 1–4 und §3, ATLAS-EL R03 @6b321cdf, Rollen R01 @34546a6, BQ-AGENTS, Register R02 und Leitlinie @236c22d5, K01, F020, U01 und Abnahme mit Hinweisen für #479.

| Vergleich | Commit |
|---|---|
| Details #478 | 282e0082fd0ab9bcaf782610d32a7aa04af31bcb |
| Elternhilfe #479 | 4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f |
| Gemeinsam | 594d8b75a77bbb8c13b5beb51f081e9bdad9e375 |

**2. Urteil.** **PASS für den beauftragten Browserumfang.** 136/136 Matrixansichten und separat 20/20 Ansichten über echte Klickfolgen stimmen für Details mit #478 und Hilfetext mit #479 überein.

**3. Umfang.** Lokaler Browser, synthetische Konten. 17 Zustände × Eltern und Lehrkraft mit Lernfreigabe × DE/US × 390 × 844 mit Touch und dunklem Design bzw. 1280 × 980 mit Tastatur und hellem Design. Beide Rubriken zusammen geöffnet, sofern Details vorliegen. Zusätzlich zehn Wege über die Kinderansicht in beiden Elternsprachen und vier direkte Rechteproben bei 820 × 1100. Gleiche Daten je Vergleich. Fallzahlen zählen Ansichten einschließlich Wiederholungen.

**4. Prüfmatrix.** Die Test-IDs stehen in den JSONL-Protokollen. Jede Zeile bezieht sich auf den gemeinsamen Stand.

| Kriterium und IDs | Ergebnis | Beobachtung |
|---|---|---|
| Z01 · ZERO, ONE, TWO, FOUR | passed | Über die gesamte Matrix 120 sichtbare Zählzeilen, 128 Detailblöcke wie in #478, 8 Fälle ohne Block. Bei 0 keine Zeile. Bei 1/2/4 stimmt die Anzahl. Keine konkreten Beispiele in den Details. #479 allein hatte dort noch 120 Beispiele. |
| Z02 · alle IDs | passed | 72 allgemeine Hilfen, 32 mit einem und 32 mit zwei Beispielen. In allen 136 Ansichten sichtbarer Entwicklungsstatus und identischer Hilfetext zu #479. Vier Vormerkungen zeigen die jüngsten zwei geeigneten Einträge in Listenfolge. |
| Beleg · NO_RESPONSE, CHANGED_TASK, PRIVACY, FILTER, SHEET_*, NEW_87 | passed | Fehlende Antwort, fremder Text und unklare Herkunft führen zur allgemeinen Hilfe. Zugeordneter Blattfehler sperrt nur die alte Antwort dieser Aufgabe. Neue Antwort und Nachrücken belegt. |
| F-019 und Kind | passed | 128 Wechsel über das Kindermenü. Kein zusätzlicher Status im Kopf. Bei bewerteten Fällen 10/12 M für Alpha und 8/12 C für Beta. |
| RETURN, revoked, expired | passed | Je achtmal Beenden und Browser-Zurück, je viermal Blatt und Übersicht, Fokus am Auslöser und 0 CSS-Pixel Abweichung bei maximal 2 erlaubt. Beide Rubriken nach Vorschau offen. Widerruf vor Start und Ablauf während Vorschau sperrten jeweils viermal den Zugriff. |
| Eingabe bis Hilfe · weg | passed | 20 DE/US-Ansichten. 08.1 zeigt 89 nach anschließender Lösung, nach erneutem Start mit Lösung vor eigener Antwort keine 89. Danach 87, nach korrekter 90 keine alte Antwort. Jeweils eine Vormerkung. |
| 02.1, 22.4, 16.2 · weg | passed | Aufwachen 6:50 und 305 ohne Gegenstand allgemein. Dinner 6:30 PM und 905 Aufkleber konkret. Bei 1.000 und 600 km führen 650 + 350 und 350 + 150 + 100 jeweils zur anderen Aufteilung mit R02 16.1. |
| Lernfreigabe · rechte | passed | In vier Prüfungen DE/US bleibt das zweite Kind per Direktlink gesperrt. Schulfreigabe allein zeigt keine Themen oder Vorschau. Die Lernfreigabe zeigt 89 zum richtigen Kind. |

Mathematikhilfe für Eltern. S01 R01 bindet das Beispiel an die tatsächliche erste Antwort. S02 R01 prüft die Lösung, den Gegenstand und den Zeitanker. S11 R02 prüft den direkten Einstieg über die letzte Ziffer. Bei 89 und 87 zeigen 9 und 7 ungerade Zahlen an. Die Endziffer 0 begründet die Wahl 90. Die verwendeten Hilfetexte zu 02.1, 04.1, 07.1, 08.1, 09.1 und 16.1 wurden in DE und US zusätzlich gegen Elterntexte R02 @8accfbb7 geprüft.

**5. Ausführung.** Linux, Python 3.12.14, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 headless. Je Checkout lokale Bauart live über kontenServer. App-Uhr 16.12.2026 12 Uhr UTC. Matrix über vorbereitete lokale Lernstände. Bei weg.mjs nur Name und jeweils nächste Aufgabe über bridgeNext gesetzt. Protokoll und Vormerkungen entstanden durch Klicks. Zeitangaben und Laufdauern der Node-Uhr in Vergleich.txt. Vollständige Eingaben und Sollwerte in Skripten und der geprüften Datei tests/fixtures/ueh-r02.json aus #479. Auswertung mit `python3 vergleich.py`. Neu ausführen mit `ROOT=/pfad/zu/arbeitskopien bash /pfad/zur/beilage/start.sh` aus leerem Ordner, wenn vor, worker und nach dort unter ROOT mit den angeführten Commits sowie Playwright und Chromium wie oben vorliegen.

**6. Erstfehler und Wiederholung.** Alle sieben lokalen Browserläufe im ersten Anlauf mit Exit 0. Keine Pflichtfälle im Teilauftrag blockiert oder übersprungen. Browserabschluss 10:37:23 UTC, Abgleich 10:37:29 UTC.

**7. Regression.** F-019 und beide F-020-Teile im Browser. Keine physische Geräte-, Safari- oder vergrößerte Schriftprüfung durch Sentinel.

**8. Unversehrtheit.** Git-Status, HTML-SHA-256 sowie Skript-Prüfsummen in den Rohbelegen. Alle drei Arbeitskopien sauber. In der Matrix blieben Vormerkungen, Ergebnisse, Versuche und Baumdaten je Kind unverändert. Nach echten Antworten stimmten Vormerkungen, Ergebnisse und Versuche auf allen drei Ständen überein. Browser und lokale Testserver geschlossen. Keine externen Zugriffe oder Produktänderung.

**9. Grenzen.** Bei unbekanntem Blatt kann auch ein gültiger älterer Beleg entfallen. Dinner ist ein üblicher Zeitanker. 16.2 wird über 16.1 erklärt. Die Bedingung „andere“ steht in der Aufgabe. 22.4 bleibt allgemein. Keine vollständige Varianten-, Fach-, Bild-, CI- oder Nutzerabnahme. S03/S04/S10/S20 offen. Keine gemeinsame TEST-Instanz. Kosten unbekannt.

**10. Rückgabe.** Atlas1-BQ erhält die lokale Regression für 594d8b75. Gesamturteil bei Atlas0-BQ. Keine Veröffentlichungsfreigabe.
