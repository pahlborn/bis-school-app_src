# BQ:477:I02 R01 · Codex-Rückgabe · 19.12.2026

Atlas1-BQ → Codex `/root/codex_i02` → Atlas1-BQ. Native ChatGPT-Instanz mit direktem Arbeitsauftrag und Vorbefassung an den I02-Tests. Der Auftrag empfiehlt GPT-6.2 Sol mit hoher Denktiefe. Die Laufzeitzuordnung war für diese Instanz nicht separat belegbar. Auftragsübernahme im nativen Kanal vor Änderungen, erster beobachteter Zeitstempel im Arbeitsablauf 10:23:53 UTC. Entwicklungsbeitrag ohne unabhängiges Urteil.

Maßgeblich waren der Auftrag und V01 in #477, die Projektanweisungen und R06 am bereitgestellten Stand `ea193865`, ATLAS-EL R03 und Prozess/Rulebook 1.4 bei `6b321cdf`, die Rollen- und Prüfregeln R01, der Gesamtstyleguide R07.30, Leitbild und Textleitlinie. Codex R01 einschließlich Rollenreferenz war geladen. F-019/F-020 und N01 A01 wurden zusätzlich aus den Originalkommentaren gelesen. Zielbindung PI 03 E03, Kapitel 2, F-022 U02 US01–03 und F-018 US01–03 mit N01/N02 und D-06. Technischer Auftrag für Testpflege und Bestandsschutz.

## Ausgang, Rücksetzpunkt und Inhalt

| Stand | Commit | SHA-256 `index.html` |
|---|---|---|
| #478, Ausgang und Rücksetzpunkt | `0950d3b49ab1875939fa012a6770863e1f69c7dc` | `b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206` |
| #482, F-022 U02 | `be361a53fadf478b4a5e0a49f8583643f83c3b5f` | `4b15be1f2cb733eecec9fad40375e1f72ff261547c576be2fd505df0249de9c0` |
| #486, N02 | `c5b714636d9e21ff93d8cf8c62690c4bc7630df6` | `68603a4ac6fab5f04a67eaa74a0e7c707af799a048f0060d78f5995a33d144b5` |
| #499, vollständiger D-Zweig | `2b9339de696fd1146d98d5885503a94bad5e61d5` | `b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d` |
| Lokaler I02-Entwurf | Commit-Zuordnung durch Atlas1-BQ | `9ad513efd5a548dba7df3175fcdf8807e9bfe23f1226f5c0d7fd06462aedbbb3` |

N02-Modulstand im I02-Entwurf, `src/module/ableitung.mjs` `03fa87ffc7bfb6c78bbb30c2a890d1ef26d96e19f5c1ade5bdff9d0e001debeb`, `src/module/lesen.mjs` `d83e4bef0210a5ec903fec9381aed3a792849cf9d290ce2dbec39f3934bf0df8`. Das I02-Produkt lief im vorhandenen Simulator und in lokalem Chromium mit synthetischen Konten, Übungsdaten und Dateien. Die Produkt- und Workflowdateien lagen bei Atlas1-BQ.

## Konfliktentscheidungen

| Pfad unter `tests/` | Quellen, Umsetzung und Gegenprobe |
|---|---|
| `module/n01.test.mjs` | #482 behält getrennte LIVE-/TEST-Zugriffe auf Name und Sprache. N02 und D schließen über `withoutI02` an. Der alte SHA-, K01- und Funktionsvergleich gilt weiter. N01 LIVE und TEST jeweils 3/3, einschließlich Namenswechsel, maskiertem Markup sowie 288 beidsprachigen Uhrbeschriftungen. |
| `module/u01-guard.test.mjs` | Die eigenständigen #482-, #486- und D-Funktionsinversen gelten gemeinsam vor dem ursprünglichen U01-Funktionsvergleich. SHA-Pins, Fremdpfad und Quellmutationen des U01-Tests bleiben bestehen. |
| `n01-inversen.mjs`, `k01-inversen.mjs` | N01 bleibt als letzte Inverse vor K01. Die vorherigen F-022-, N02- und D-Prüfungen laufen auf den exakt passenden Ursprungsständen. Historische Folgeprüfungen behalten ihre Pins. I01/K01 5/5 nach Ergänzung der Originale. |
| `i02-inversen.mjs`, `module/i02-guard.test.mjs` | Der gemeinsame Volltext-Digest und der exakte Indexpfad sind Voraussetzungen für jede Projektion. Die Ziele werden per unveränderlicher Originalrevision und vorbestehendem Digest geprüft. Der Test spielt #482, #486 und den vollständigen D-Zweig durch Git-Merge in einem temporären Verzeichnis neu auf #478 und vergleicht alle resultierenden Bytes. Der eigenständige Gegenlauf prüft je ein zusätzliches Byte in Zielmarkierung, Blattwahl, elterlichem Zugang und Bewertung. Alle Projektionen geben diese Quellen unverändert zurück. Die drei gemeinsam geänderten Funktionskörper `parentHomeHTML`, `parentHelpBody`, `renderSheets` benötigen ihren eigenen vollständigen Funktionsdigest und fallen genau auf den vorhandenen #478-Bereich zurück. Ein zusätzliches Byte je Funktionskörper bleibt erhalten. 2/2. |
| `module/f022-guard.test.mjs`, `module/n02.test.mjs`, `module/d-u01.test.mjs`, `module/d06-guard.test.mjs`, `module/d06-r03-guard.test.mjs` | Jeder historische Quell- und Funktionsschutz prüft weiterhin seine vollständige zugelassene Fassung einschließlich Ausgangs-Pins und Gegenproben. Bei akzeptiertem I02-Quelltext wird gezielt #482, #486 oder #499 bereitgestellt. Funktionsvergleiche dieser Einzelzweige setzen deren eigenen Quelltext ein. Alle übrigen Verhaltenstests in diesen Dateien verwenden den gemeinsamen Produktstand. D-U01, D-06 R02, D-06 R03, F-022-Datei und -Funktionsvergleich sowie N02-Quellschutz lokal bestanden. |
| `titel.test.mjs` | Beide Quellbedingungen aufgenommen. Beobachtbarer Abschluss erfordert freigegebenes Dateifeld und beendete Statusaktivität sowie aktive Vorschau oder neue terminale Meldung. Deutsch/Englisch-Dateiprüfung bleibt ein Zwischenzustand. Bounded Wait 10 s. Synthetische Datei mit falschem Format ergab tatsächlich BQ-5001 ohne Vorschau und ohne Titeländerung. Gegenprobe hielt danach den echten Dateileser bis zur beobachteten Prüfung an. Die Bedingung blieb falsch und die Titeldaten blieben gleich. Nach Freigabe wurde die echte Vorschau bestätigt, Titel blieb erhalten und Sicherung/Neustart wurden geprüft. Separater TEST-Lauf bestätigte Vorschau ohne Schreibvorgang, Übernahme und einmaliges Undo. 2/2. |
| `module/ueh-browser.test.mjs` | F-020 vergleicht bei offener Hilfe und geöffneten Übungsdetails auf derselben Karte die vollständige Anzahl mit den konkreten Beispielen ausschließlich in der Hilfe. Bei 0 Vormerkungen ist auch eine fehlende Übungsrubrik gültig. Bei 3 Vormerkungen bleibt die Anzahl 3, während die Hilfe die späteren 2 belegten Beispiele darstellt. Zweite Rolle, Kindwechsel, Ersatzfall und Tastaturrückweg sind Teil der vorhandenen Fälle. 3/3 Chromium bei 390/1280 px DE/US. |

Die zusätzlichen Zusammenführungen von Atlas1-BQ in `eltern-styleguide-teil3.test.mjs` und `ui-korrektur-erhalt.test.mjs` habe ich per Dreifachvergleich #486 / #478 / #499 byteidentisch nachvollzogen. In Teil3 bleiben sowohl die zwei N02-Module als auch der D-Abgleich synchron bestätigter Karten erhalten. Im UI-Erhalt bleiben sowohl der N02-Modulvergleich als auch die D-Änderungen für die gemeinsame Uhrzeit und den Erstellungszeitpunkt der Geräteliste erhalten. Vollständige historische Browser- und Guide-Läufe lokal durch fehlende Altdateien begrenzt.

## Ergebnisse und Erstfehler

| Fall | Ergebnis und Beleg |
|---|---|
| Historische Kerninversen aller drei Teilzweige, N01/U01, I01/K01 | Aktuelle grüne Fälle in `guards-final.tap`, `legacy-last.tap`, `n01-test.tap`. Frühere Importe/Originale zuerst fehlend in `first-run.tap`, `guards-first.tap`, `guards-next.tap`; Atlas1-BQ hat Module, Browserpaket und die erforderlichen historischen Objekte für diese Pfade ergänzt. |
| F-019 und benachbarte Wege | Zwei Browserprüfungen bei 320/768 px und U01-Livepfad mit zwei Kindern, Bewertungsdetails, Vorschau, Tastaturfokus und entzogenem Recht grün, `nearby-first.tap`. Zwei ergänzende F-019-Zielmarkerproben LIVE/TEST grün, `legacy-last.tap`. |
| F-020 | Erster Zusatzlauf `f020-browser.tap` wartete bei 0 Vormerkungen vergeblich auf eine berechtigt fehlende Übungsrubrik. Einstufung Prüfverfahren. Nullfall auf unmittelbare Abwesenheitsprüfung korrigiert, übrige geöffneten Zustände unverändert geprüft, 3/3 `f020-retest.tap`. |
| 21/22 Tage | `practice-age.mjs`/`.log`, acht Simulationen mit identischen sechs M-Erstversuchen von 27.11.2026, UTC-Stichtage 18. und 19.12.2026, #478 und I02, DE/US. Bis Tag 21 aktueller Übungsstand. An Tag 22 letzter Übungsstand mit Pausenhinweis, unveränderte Einstufung M und Belegdatum. |
| Wiederherstellung | `restore-first.tap` und nach expliziter Gegenprobe `restore-checked.tap` jeweils 2/2 Chromium. Echte Dateiannahme/-ablehnung, Status und Vorschau auf einem gemeinsamen Build. |
| N02 und F-022 | `feature-guards.tap` mit 37 positiven VM- und funktionsbezogenen Fällen. Zwei Browserfälle scheiterten initial beim Start ohne lokale Browserpfadvariable und bestanden mit der vorhandenen Chromium-Installation 2/2 in `feature-browser.tap`. N02 7/7 einschließlich identischer Millisekunde/+1 ms, beider Reihenfolgen, Wiederholung, Kollision, späterem Beleg und fehlender alter Antwort. |
| Ältere Guide-Schutzläufe | Teil1/Teil2-Quellläufe erreichen nach Ergänzung der historischen Blobs den Guidezugriff. `legacy-last.tap` dokumentiert fehlende `styleguide/lieferung2-5614.js`. Teil3/UI-Erhalt `retention-final.tap` zeigt fehlende Originale zum Aufrufzeitpunkt. Atlas1-BQ prüft den vollständigen Guide-Baum separat. Die ausgeführten Teilproben gehen nicht als Bestehen der gesamten historischen Browser-/Guide-Suite ein. |
| EP05 | `ep05-delta.mjs`/`.log` bestätigt gegen #478 und #486 alle 11 verglichenen Funktionskörper in I02. `showResults` erhält genau den genehmigten Blatt-Lookup. Eine absichtliche zusätzliche Änderung am Argument wurde zurückgewiesen. Die beiden Workflow-YAMLs ändern ausschließlich die Zielzweigliste, `child-first-start-release.yml` behält Vollhistorie bei. Der EP05-Test prüft App-/Modulbytes. Nach Ergänzung des historischen Modulbaums lief der unveränderte Test bei Atlas1-BQ 1/1, `../atlas/ep05.tap`. Der Erstblocker ist in `legacy-last.tap` erhalten. |

Vor und nach kontrollierter Dateiprüfung wurden identische synthetische Titelwerte verglichen. Die lokale Browserprobe umfasst einen tatsächlich ausstehenden Dateivorgang, eine echte Ablehnung und eine bestätigte Wiederholung. Die Daten-/Zeitvergleiche für die 21/22-Tage-Probe nennen ihre Stände. Hinweise zum integralen Synchronisations- und Entzugspfad führt Atlas1-BQ mit den gesonderten I02-Beiträgen zusammen. Erstläufe bleiben archiviert, Verzögerungen in den geänderten Tests sind zustandsgebunden und begrenzt.

## Übergabe

Codex-Änderungsliste unter `tests/`, 13 Pfade:

- `i02-inversen.mjs`, `k01-inversen.mjs`, `n01-inversen.mjs`, `titel.test.mjs`
- `module/i02-guard.test.mjs`, `module/n01.test.mjs`, `module/u01-guard.test.mjs`
- `module/f022-guard.test.mjs`, `module/n02.test.mjs`, `module/d-u01.test.mjs`
- `module/d06-guard.test.mjs`, `module/d06-r03-guard.test.mjs`, `module/ueh-browser.test.mjs`

Atlas1-BQ übernimmt den gemeinsamen Commit und ordnet die Belege dem Entwurfs-PR zu. Ungeprüft in diesem Beitrag bleiben physische Geräte, Safari, VoiceOver und die unabhängige Gesamtregression. Die gesammelten #495-Befunde bleiben im Zuständigkeitsbereich von Atlas1-BQ/Atlas0-BQ. Für die spätere unabhängige Abnahme ist diese Instanz vorbefasst. Rücksetzpunkt ist der Quellzweig #478 in der oben genannten Revision. Codex führte lokale Läufe aus. GitHub-Veröffentlichung und CI liegen bei Atlas1-BQ.
