# [BQ:I01:QA:QA_RECHECK:V2]

17.12.2026 · Sentinel · [I01 und ursprüngliche Nachweise](../README.md) · PI 03 · F-017 F01 US01 R02 / US02 R01 und F-018 US01 R02 mit N01 Z06-A. Commit `9f56311de0e483deb58e1a099d4ea473fff83745` mit SHA-256 `8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d` für index.html. Gegenüber 6866027d betrifft die Änderung der App die Anzeige bleibender Erfolge bei geöffneter Themenkarte. Die bisherigen Nachweise beziehen sich auf den jeweiligen früheren Stand.

**PASS_WITH_LIMITS**. Die Nachprüfung zeigte beide gespeicherten Erfolge mit Datum. Keine neue Abweichung im geprüften Umfang. Die bekannten Fokusbefunde bleiben separat offen.

| Messung | Beobachtung | Exit | Dauer |
|---|---|---:|---:|
| all | 264/264 F01, zwei zusätzliche Vorschauabweichungen | 1 | 24509 ms |
| semantics | 52/52 Tastatur, Fokus und zugängliche Namen | 0 | 8268 ms |
| geometry | 30/30 Ausrichtung und Platz | 0 | 5412 ms |
| arrows | 6/6 Pfeilanzahl und -richtung | 0 | 6928 ms |
| integration | 267/267 für Z06-A, Konten, Kindwechsel und Negativkontrollen | 0 | 89739 ms |
| preview | 4/4 Rückwege verlieren Position und Fokus, beide Browserfehlerkontrollen bestanden | 1 | 7202 ms |
| status | 12/12 Kontrollen zu bleibenden Erfolgen und unberührtem Thema | 0 | 5364 ms |

Die Einzelprüfungen überschneiden sich. Sämtliche Erstläufe samt Eingabeständen, UTC-Startzeiten, Prüfsummen, Rohwerten und Exitcodes sind [komprimiert abgelegt](Messungen.json.gz).

## Zusatzprüfung zur CSS-Korrektur

Im ursprünglichen Integrationsstand war der gespeicherte Extending-Hinweis laut Rückmeldung von Atlas1-BQ nach dem Öffnen verdeckt. Meine gesonderte Prüfung betrifft den korrigierten Stand. Der Prüflauf `status` verwendet ein synthetisches Profil mit Extending seit 30.11. bei Rounding Road, sicher seit 28.11. bei Number Combinations und einem unbearbeiteten Time & Numbers. DE und US, bei 320 px hell sowie 768 px dunkel.

Die geschlossene Themenzeile zeigte keinen Zusatz. Nach Enter standen [Extending mit Datum](status-Extending.png) und „sicher“ mit Datum im jeweiligen Thema oberhalb des Lernverlaufs. Das unbearbeitete Thema zeigte keinen Erfolg. Die Leertaste schloss die Karte. Kein horizontaler Überlauf, kein Verlust des Fokus beim Öffnen und keine Änderung im gespeicherten Erfolgsprotokoll.

Der separate Kontenlauf umfasste 200 Kartenansichten und 67 ergänzende Kontrollen. 120 Detailbedienungen und 28 vollständige Quellenrückwege mit sichtbarem Fokus gelangen. Der Prüfaufbau erkannte künstlich eingeschobenen Text und eine künstliche Verbindungslinie. Danach war der Ausgangszustand wiederhergestellt. Die verglichenen Lernwerte blieben unverändert.

## Abgrenzung

Die Aufgabenvorschau bleibt separat unter #456 D einzuordnen. Browser-Zurück und Beenden ergaben auf diesem Commit jeweils 749 → 0 bei DE 390 hell und 536 → 0 bei US 1280 dunkel und Fokus BODY. Der Ausgangswert ist die Scrollposition in CSS-Pixeln. Beim Hauptlauf wird stattdessen die Bildschirmposition des Auslösers gemessen. Beide Zusatzprüfungen dieses Laufs scheiterten ebenfalls. Der reguläre Fachrückweg stellte Position und Fokus in allen sieben Bereichen wieder her. Beim Link in „Auf einen Blick“ blieb der Fokus wie im [Vergleich mit main](../fokus/README.md) auf BODY. Der Bildausschnitt stimmte. Keine neue Gesamtprüfung früherer Popups.

## Wiederholung

Die sechs Prüfläufe nutzten dieselben beiden versionsgeprüften Skripte und Konfigurationen wie V1, mit angepasster SHA-256 für index.html. F-017 mit DE 390 hell, EN-US 1280 dunkel sowie 320 px und 150 % Root-Schrift. F-018 mit DE/EN-US bei 390, 820 und 1280 px in beiden Farbschemata, bei 820 px mit 150 % Kartenschrift. Lokale synthetische Konten und Testprofile, Debian 13, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 headless. Getrennte Ausgabeordner unter `/workspace/work/i01/sentinel/v2`, Prozessbereinigung über `python3 /workspace/work/r433/reap.py`. Wiederholung aus diesem Ordner mit installierten Projektabhängigkeiten und sauberer Arbeitskopie in `APP`.

```sh
for modus in all semantics geometry arrows integration preview
do
  node ablauf.mjs "$APP" 9f56311de0e483deb58e1a099d4ea473fff83745 "$modus" "$modus"
done
node status.mjs "$APP" status
gzip -dc Messungen.json.gz
```

Alle sieben Läufe wurden der Reihe nach einmal ausgeführt. Die Exitcodes 1 aus dem Haupt- und Vorschauablauf bleiben erhalten. Git-Status, Commit und Dateiprüfsummen blieben je Lauf unverändert. Browserkontexte und lokale Server wurden geschlossen. Keine Prüfung an physischen Geräten, mit Safari, VoiceOver oder an ausgelieferten Instanzen. Rückgabe an Atlas1-BQ für Atlas0-BQ. Keine Änderung am Projekt durch Sentinel.
