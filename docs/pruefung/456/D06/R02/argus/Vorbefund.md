# [BQ:456:D-06:R02:RA:RA_REVIEW:V1] · QP04 · Vorherprobe

**FAIL für die beiden Kriterien am Ausgangsstand.** Übergabe an Atlas1-BQ zur Nacharbeit. Keine Gesamtabnahme.

## Stand und Umfang

18.12.2026 · Atlas1-BQ an /root/argus_d06 · BQ-UI-010 D, PI 07 Orientierung und Hilfe, BQ-PI07-E01 Navigation, D-06 R02, D06-01/03/04/05, A01-02 und A01-03. Ziel unverändert nach #456 [R01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7849572043), [R02](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850049067), [A01](https://github.com/pahlborn/bis-school-app_src/pull/493#issuecomment-7850044866), [Profile](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850612016). Eltern sollen bei nicht erreichbarem Lernstand selbst über den nächsten Schritt entscheiden und ihre Eingaben behalten.

pahlborn/bis-school-app_src · #493 atlas1-bq/d06-meldungen-r01 laut Auftrag · lokaler abgetrennter Stand f472468c36d8c74da803605ded60cfc5d11d6b3c auf #492 f12f53c5f8c950f94196edbdff2444e2b3e5b872. Paket 0.166.12-beta. SHA-256 index.html 31df56faf593d2d4440c3b7846f8271f8cf7633cf229a16043e94641b37eca0c. Start und Ende gleich. D06-R01-Dokumentation und Tests geprüft. R07.30, SHA-256 84ed10ceea5298e10aa3d704bbf97ec29488ba109be759a1d094bdf0abe00a12, PI 07, Seite 19 Nr. 6/7 und Seite 3 Meldungen. D06-Ergänzung in docs/pruefung/456/D06/R07.30-D06.diff separat, insbesondere kein automatischer Wechsel und Entscheidung nach nachgewiesener Ursache. Kein eigenes Gestaltungsurteil.

Empfang 19:12:43 UTC. Alle 20 Referenzprüfsummen korrekt. review-agent-argus mit review-contract (16./21.10.2026), bq-argus Skillrevision 1, BQ-QP04 R01, Register R05 ac537987 mit R03 e079b456 verglichen. Startregeln 1–4 und §3, ATLAS-EL R03, Rollen-R01a, BQ-AGENTS, Textleitlinie und fünf Prüfregeln angewandt. Navigation für Eltern ohne Lerninhaltsredaktion. Keine frühere Beteiligung dieser Instanz bis zum Auftrag. Nun vorbefasst für R02, keine unabhängige A02-Prüfinstanz.

## Befunde

1. **A01-02 · P1 · BLOCKER · confirmed.** index.html 7106–10, 7198–7209, 7270–96, 8296–8305. Eltern öffnen die Evaluation für alt0 und tippen einen synthetischen Titel. Bei unveränderter Berechtigung und Hashwechsel auf `#eltern?x=?&kind=dead` geht der Entwurf verloren und die Übersicht von alt0 bleibt ausgewählt (R01). Nach Entfernen von alt0 aus der simulierten Familienliste unmittelbar vor demselben Aufruf öffnet sich ohne Nachfrage alt1 (R15, DE Zeile 17 der Rohdaten). Kein Beleg für unbefugten Zugriff. Mit `x=&kind=dead` erscheint BQ-2007 ohne ausgewähltes Profil. Nach Wiederfreigabe und Rückkehr sind Titel, Autor, Kind und Revisions-ID erhalten (R16, Zeile 18). Die getrennte Funktionsprobe R12 über `navigateParent` verwirft den Entwurf auch bei korrekt verarbeitetem `x=&kind=dead` schon vor der Zielprüfung. R13 zeigt eine verkürzte ID bei gleicher neutraler Meldung. Ursache ist die Beschränkung auf den Abschnitt zwischen erstem und zweitem Fragezeichen, zusammen mit vorzeitigem Verwerfen. **Atlas1-BQ / Entwicklung** muss Parameter bei Erzeugung und Auswertung vollständig halten und unaufgelöste Ziele vor dem Verwerfen abfangen. Gültige Ziele, Zustimmung, Abbruch, Überprüfung und Rückkehr getrennt erhalten. Auch die Auswertung zum Entfernen von Zuordnungen in Z. 10586 verwendet dieselbe Trennannahme, dort nur statisch geprüft.

2. **A01-03 · P2 · MAJOR · confirmed.** index.html 7104, 7132–35, 7993–8006, 8284–93. Allein `grants: []` für p_a0 ändert bei erlaubtem Zugriff die Meldung BQ-2004 in eine leere Übersicht und fügt das Profil unter den erreichbaren Alternativen für eine unbekannte Ziel-ID hinzu (D01/D02, Rohdaten Zeilen 23–24 und 125–126). p_b0 besitzt in beiden Fällen einen eigenen Versuch. Die Entscheidung verwendet den Schlüsselpräfix, ungeachtet des Inhalts. Im Ereignisbau ist sogar nach neuerem Zurückspielen des leeren Zustands die Übersicht erreichbar, obwohl `kidRead` keine Übungsdaten mehr liefert (E06–08). Ein späterer Versuch lässt sich dagegen korrekt lesen (E09). Im lokalen Rohdatenbau führt die für Eltern verfügbare, bewertete Schulaufgabe allein zu BQ-2004 (D19 Zeile 143). Dies ist ein abgeleiteter Gegenfall zur Prüfung fachlicher Daten. **Atlas1-BQ / Entwicklung** muss bei konkreten Lernansichten und deren Alternativen Daten für die aktuelle ID und zulässige Sicht belegen. Die allgemeine Erreichbarkeit von Profilen für die erste Evaluation bleibt gesondert zu prüfen.

## Datenbezug und Gegenbelege

- Die fachliche Beobachtung steht in `ev[quest]` als Tag, Stufe und Ergebnis, optional Selbstständigkeit. Auch 0 ist ein Ergebnis (index.html 2474–83). Details stehen unter `attempts` (3472–87), Blätter und Ergebnisse unter `sheets` (4672–84). `tests/elternbereich-b5.test.mjs` 34–40 nutzt Versuche mit Tag, Thema, Stufe, Versuch und Ergebnis als vorhandene Daten. D05–08 prüfen diese Varianten, D17 widersprüchliche Ergebniswerte zum gleichen Thema. D17 prüft nur Verfügbarkeit. Eine Bewertung oder die Rekonstruktion einer gemeinsamen Originalaufgabe aus Altwerten ist damit nicht belegt.
- Im Elternkontext liest `kidRead` über `evKindSichtLog` den Stand des jeweiligen Profils ohne ausstehende Kinderereignisse (1535–46, 1590–94, 6531–34). `src/module/lesen.mjs` übernimmt Altdaten als Basis. In `src/module/ableitung.mjs` 516–525 kann ein späteres restore_state die Basis ersetzen. Ein beliebiger Speicherwert, die bloße Ereigniszahl und ein altes Ergebnis neben einer neueren leeren Projektion tragen daher keinen Nachweis. E12 enthält zwei Ereignisse für p_a0 zur selben Sekunde von d_test1 und d_test2, Versuch 1 mit 50/falsch und 40/richtig, beide in der Projektion. Die Kennungen und Antworten sind synthetisch.
- Erreichbare Schulaufgaben werden nach ID aus `SCHOOL_DATA[id]` oder `schoolFromAccount(id)` gelesen. Die Schulfreigabe bleibt maßgeblich (10726–39). Die Übersicht zieht bewertete, nicht zurückgezogene Aufgaben heran (6153–63, 6242–47). Ein Import mit widersprüchlichem asOf wird verworfen (ableitung.mjs 486–512). In D20 ist nur Lernen freigegeben, die im Prüfprotokoll aufgeführte Schulaufgabe wurde direkt an der Datenquelle ermittelt. Daraus folgt keine Offenlegung an den Betrachter.
- Nur Zugriffsdaten, Anmeldestatus und Profilangaben belegen für sich keine Übungsleistung. Der erlaubte Verwaltungsweg benötigt eine eigene Betrachtung. `tests/evaluation-eltern-browser.test.mjs` 145–211 öffnet nach der Anmeldung eines neuen Profils ohne vorherige Übung eine Evaluation. D25 belegt die Schaltfläche für den Einstieg bei einem Profil mit Namen. Eine globale Beschränkung von `kidChoices` kann diesen Weg, normale Einstellungen, Testkonten und den Migrationsrückfall betreffen. D13–16, D21–23, E11 und E13 sind Beobachtungen ohne eigenes Grundsatzurteil. E13 setzt außerhalb des regulären Erzeugungswegs einen synthetischen fremden Autor in ein lokales Log. Eine solche Eingabe belegt keinen Fehler bei der überprüften Übertragung.

## Prüfmatrix für Vor03

Je Kennung eine Zeile pro Bauart und Sprache in Vor03.jsonl. `fixture` nennt die Eingabe, `expected` das Soll, `actual` das sichtbare Ziel und den internen Zustand. `before`, `alerts`, `back` zeigen Entwurf und Bestätigung. `inspected` zeigt die Datenquelle. `unavailable` ist der zusätzliche Aufruf mit unbekannter ID zur Prüfung der Alternativen. `live` bezeichnet hier ausschließlich die lokal zusammengesetzte Modulvariante. Beide Varianten laufen im isolierten Browser.

| Kriterien und Belege | Ergebnis |
|---|---|
| R01, R03–09, R11–15, R19 · vollständige Parameter, ungültige, mehrdeutige und gültige Ziele, Entwurf, kein impliziter Wechsel | failed 28/40 |
| R02, R10, R16–18, R20 · ungekürzte Kontrollform, kodiertes Fragezeichen, Zustimmung und Abbruch, erneute Freigabe | passed 12/40 |
| D02–04, D09–10, D18, D20, D26 · Verwaltung, leere Werte, unbekannter Schlüssel, Zugriff ohne anzeigbare Daten | failed 32/106 |
| D19 · bewertete Aufgabe allein | failed 2/106 im Rohdatenbau, passed 2/106 im Ereignisbau |
| D01, D05–08, D11–12, D17, D24–25, D27 · leer, Übung, Blatt, Rechte, Zuordnung und Erstevaluation (D25 nur Ereignisbau) | passed 42/106 |
| D13–16, D21–23 · Sitzung, Profil, Sterne, fremdes Thema, offenes Blatt | observed 28/106 |
| E03–08, E10 · leeres, inkonsistentes oder ausstehendes Log, neueres Zurückspielen, inkonsistenter Schulimport | failed 14/26 |
| E01–02, E09, E12 · Antwort, Antwort nach Zurückspielen, gleicher Zeitpunkt | passed 8/26 |
| E11, E13 · nur Profilereignis, fremder Autor in lokalem Rohlog | observed 4/26 |

172/172 Fälle ausgeführt, davon 140 gewertet. 64 bestanden, 76 fehlgeschlagen, 32 beobachtet ohne festgelegtes Soll. Keine blockierten Testfälle dieser lokalen Matrix. Die 76 Abweichungen sind Varianten der Kriterien. Keine 76 eigenständigen Fehler.

## Reproduktion und Nachweisgrenzen

Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37, 960 × 750, simulierte Zeit 18.12.2026 12:00 UTC, Daten vom 17.12.2026, DE/US, synthetische Konten und Einträge. Browser offline, sämtliche Anfragen lokal abgefangen, Service-Worker gesperrt. App-Module über werkzeug/module.mjs, reguläre Darstellung, Hashwechsel mit Browserereignis, echte Klicks und Eingabe in der Evaluation. Nur R11/12 prüfen den internen Navigationsaufruf. Boot und Anmeldung übersprungen, Familienzuordnung bei der Konto-Variante synthetisch vorgegeben. Die Kontrolle wartet auf das Browserereignis und verwendet endliche Playwright-Zeitgrenzen. Direkte Datenfälle nutzen den synchronen Aufruf von applyParentRoute. Kein eigener Abgleich. E05 ist eine ausstehende lokale Eingabe. Übertragung, Wartephase, Bestätigung und Zurückweisung einer Synchronisation bleiben ungeprüft. Keine realen Geräte, Konten, Safari, VoiceOver, Bildprüfung, TEST/LIVE-Instanz, Gesamtregression oder Abnahme.

Vor01 19:16:27 UTC scheiterte vor dem ersten Fall. Der Einhängepunkt der Prüffunktion traf zuerst die gleichlautende Zeile in snapshot. Der qualifizierte Zeilenanfang trifft den Startblock. Dieser Fehler im Prüfwerkzeug ist Argus zugeordnet. Vor02 19:16:38–46 UTC hatte 150 Fälle mit 52 bestandenen, 68 fehlgeschlagenen und 30 ungewerteten. Vor03 19:17:35–46 UTC ergänzt den Rechtewechsel, weitere Daten und die Prüfung der Alternativen. Alle 150 überlappenden Urteile sind identisch. Erstläufe und ihre Skripte erhalten. Kein JS-Seitenfehler und keine nicht zugeordnete Netzanforderung in Vor03. Keine Testauslassung durch Wiederholung.

Reproduktion im Ordner der Belege mit neuem Ausgabenamen und vollständigem Quellordner einschließlich docs/inhalte und docs/lizenzen. Der erwartete Exitcode der Vorherprobe ist 1.

```sh
PATH=/workspace/work/tools/node_modules/.bin:$PATH PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers BQ_CHROMIUM=/workspace/work/browsers/chromium_headless_shell-1194/chrome-linux/headless_shell python3 /workspace/work/r433/reap.py node pruefung.mjs ../vor VorNeu
```

SHA-256 pruefung.mjs f693a704d1b29036fbc3b29c355f47506993d2cb6533be86efc559bbd54d726e · Vor03.jsonl 28b6407a8041987417097b34189a1356274c908a44072475903f903ce6ec6e46. Ausgangsskript und App-Prüfsumme stehen in der ersten Zeile jedes Laufs, die Modul- und Testfassungen je im Kopf der Bauart.

## Auswirkungen und nächste Übergabe

Betroffen sind Zielzuordnung, Entwurf im Speicher, Sichtbarkeit der Lernübersicht und Alternativen. Keine Änderungen an App, gespeicherten Nutzerdaten, Rechten, Abgleich, Git oder externen Unterlagen. Keine Migration. Eine verbindliche Erweiterung des Lernstandbegriffs auf Sonderfälle ohne Übung wäre eine Entscheidung von Peter über Atlas0-BQ. Die beauftragten Befunde sind unabhängig davon belegt. RA_REVIEW an Atlas1-BQ für den geprüften Ausgangsstand. Nacharbeit und getrennte Gegenprobe auf neu festgelegtem Stand ausstehend. Hier Stopp vor Endstand, N01 und jeder Gesamtabnahme.
