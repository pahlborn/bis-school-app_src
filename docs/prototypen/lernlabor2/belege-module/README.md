# Eigene Komponentenbelege der Modulentwickler

Atlas übernimmt hier die tatsächlich zurückgegebenen lokalen JSON-Belege unverändert in das Produkt-Repo. Das sind Selbstprüfungen der Autoren, keine unabhängige Gesamtprüfung. Temporäre Originalpfade in den Rohdaten bezeichnen die damalige Ausführungsumgebung; maßgeblich sind Commit, Datei-Hashes und die ausdrücklich genannten Grenzen.

## Daten/Logik

Autor: tatsächlicher nativer Codex-Entwickler `dev_ll2_daten_20261216`, Task `BQ-LL-G3-MOCK-20261216-08`, Ziel V2 unverändert. [Eigene Endrückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7783761352), Commit `d489266ff53fcc4019d50911361eb12d44687067`. Atlas hat alle vier Datei-Hashes gegen die übernommenen Module geprüft.

- [Commit-/Dateimanifest](daten-manifest.json)
- [Modellaktionen und Gegenfälle](daten-modell.json): 58 Instanzen, 116 Wege, 2182 Übergänge, isolierte Serialisierung.
- [Chromium-Belege](daten-chromium.json): tatsächliche Komponentenbedienung und 232 Initialansichten. Keine unabhängige UI-/Fach-/Textabnahme.
- [Letztes Papierparameter-Delta](daten-papier-delta.json): abschließende gezielte Prüfung beider Varianten auf 390 Pixel. Die breiteren Belege liegen vor dieser letzten isolierten Bindung von `task.paper`; kein umfassender Wiederholungslauf behauptet.

Kein iPad-, Safari-, Screenreader-, Kinder-, Realmessen- oder Lernwirkungsnachweis. `file:`-Öffnung durch Cloud-Policy blockiert; geprüft wurde echter Chromium mit `page.setContent` und gesperrtem Netzwerk. Die spätere Gesamtprüfung muss die Integration und den fachlichen Ablauf über die Modulgrenzen hinweg zusätzlich belegen.

## Raum/Messen/Uhr

Autor: tatsächlicher nativer Codex-Entwickler `dev_ll2_raum_20261216`, Task `BQ-LL-G3-MOCK-20261216-07`, Ziel V2 unverändert. [Eigene Endrückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7783869671), Commit `324c48e1e7ee272da5184d782553b7f69b22647e`. Atlas hat alle vier Datei-Hashes gegen die übernommenen Module geprüft.

- [Manifest und Grenzen](raum-manifest.json)
- [Modellprüfung](raum-modell.json): 208 Wege, 1193 Übergänge, 416 DE/EN-Renderings, isoliert serialisierte Fabriken.
- [Chromium-Komponentenprüfung](raum-chromium.json): 624 Initialansichten auf drei Breiten und tatsächliche Bedienketten. Kein Gesamt-HTML-Nachweis.
- [Netz-Delta](raum-netz-delta.json): zwölf gezielte Fälle nach der letzten Beschriftungskorrektur.
- [Polygon-Delta](raum-polygon-delta.json): vier normale und vier gekreuzte Kantenfolgen nach der letzten Kantendarstellungskorrektur.

Die breiteren Prüfungen liegen vor diesen letzten beiden isolierten Änderungen. Reine Werkzeugwege prüfen konkrete Modellhandlungen; eine zusätzliche Antworteingabe wird nur dort gefordert, wo die tatsächliche Aufgabe sie verlangt. Offene Erklärung, Realmessung und Tätigkeit bleiben menschlich zu besprechen. Keine Geräte-, Kinder- oder Wirkungsabnahme.

Spätere notwendige API-Ergänzung: `d1c0e0d2969ade3adc26e46e1ff14c56fadd37b2` ergänzt ausschließlich den Rendererexport `paper(task)` als lokalisierten Klartext aus dem vorhandenen Materialauftrag; auch die eigene Papierroute verwendet ihn. [Eigene tatsächliche Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7784689109) mit sechs gezielten DE/EN-Aufrufen. Die darüber aufgeführten breiten Belege bleiben an `324c48e` gebunden. Gemeinsames Papierpanel und endgültige Bytes werden durch den Owner und die unabhängige Gesamtprüfung zusätzlich geprüft.

## Numerik/Geld/Muster

Autor: tatsächlicher nativer Codex-Entwickler `dev_ll2_numerik_20261216`, Task `BQ-LL-G3-MOCK-20261216-06`, Ziel V2 unverändert. [Eigene Endrückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7784135174), Commit `55d92174ff6cf34360963cff3aea65fcfda0d589`. [Atlas-Dateimanifest](numerik-manifest.json) bindet die übernommenen vier Dateien und die unverändert kopierten Originalzusammenfassungen.

- [Isolation/Serialisierung/Initialzustände](numerik-audit.json)
- [Normal- und Undo-Fälle](numerik-normal.json)
- [Fachliche Fehler-/Grenzfälle](numerik-error.json)
- [Chromium-Bedienung](numerik-browser.json)
- [Gezielte späte Änderungen](numerik-focused.json)

Das sind eigene zusammengefasste Prüfergebnisse, kein vollständiger Rohaktionslog. Zwei frühere temporäre Browseradapterläufe waren abgebrochen; erst der nachfolgende Bedienlauf wurde beendet. Die letzte API-/Fact-family-/Paritätskorrektur ist im eigenen Handback als gezielt nachgeprüft abgegrenzt. Keine unabhängige oder integrierte Gesamtprüfung daraus ableiten. Zwei feste Varianten je Art sind kein universeller Generator.
