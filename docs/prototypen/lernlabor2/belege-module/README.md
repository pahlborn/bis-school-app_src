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

## Begrenzte Korrekturbelege nach den unabhängigen R1-Befunden

Diese Original-JSONs sind unverändert gesichert; frühere breite Belege bleiben an ihre früheren Bytes gebunden. Kein erneuter Gesamt-PASS.

| Eigener Beitrag | Dauerhafter Rohbeleg | Byte / SHA256 |
|---|---|---|
| Daten-Hilfefix `1853aee6`, [eigene Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7786888447) | [Modell-/Text- und Gegenfälle](daten-r2-results.json) | 2991 / `c7dec2ec9686b13c8c9875b751411e3704e8a93f9fe43d94e98147ae18faa78f` |
| Derselbe Daten-Hilfefix | [16 Chromium-Mean-/Modefälle und vier Populationfälle](daten-r2-browser-results.json) | 4497 / `2140fdd22a00ba46da78ba113b98b145fb66a108a0437be0dcf6e8d2b596d792` |
| Raum-Hilfefix `e544e355`, [eigene abschließende Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7786965392) | [16 READ-/SCALE-Komponentenfälle und gezielte Regression](raum-r3-results.json) | 23686 / `841e28d2b09227b835c16aa359bc0c4f1c1a50277bf7646c33f184831a311f7f` |
| Numerik F02 `b93a288c`, [eigene vollständige Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787167021) | [acht Alt-/Neufälle,44 Modellchecks und begrenzte Regression](numerik-f02-results.json) | 6942 / `3a83c831013a21b1c4458e7f4e89a00716cd387a412a62232d81fb9858bbec01` |
| Daten F01 `7c73ab74`, [eigene vollständige Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787211707) | [vier gebundene Partneraufträge und alte Gegenfälle](daten-f01-results.json) | 3240 / `77f7d242bcc3ad607848205af41298ffba9cd061532bcd9e04427981a43b93d3` |
| Derselbe Daten-F01-Fix | [vier echte Panel-/Zustandsfolgen und offene Überlagerung](daten-f01-browser-results.json) | 12386 / `2a0e52df88c0a132bbad7ade6023cf62725d9b0dca229681db94d8dce51b4827` |
| Derselbe Daten-F01-Fix | [gescheiterter erster Prüfaufbau und Diagnose](daten-f01-browser-failure.json) | 440 / `9d412756c998f92fd9405e64bc4574a4902d2cc3ddf4e071f453cc59721ad462` |

Temporäre HTML-/Bildpfade in diesen Rohdaten sind nicht als dauerhafte Archive ausgegeben. Die Module und Hashes liegen im Produkt-Repo, die tatsächlichen integrierten Auslieferungsbytes prüft der technische Owner und danach die unabhängige Nachprüfung. Keine `file:`-, Geräte-, Screenreader-, Kinder-, Realhandlungs- oder Lernwirkungsabnahme.

F02 prüft eine passende Additionsregel, keine universelle Eindeutigkeit aus endlich vielen Paaren. Richtige Zahlen mit freiem Erklärungstext werden besprochen (`discuss`), dessen Inhalt wird nicht automatisch bewertet. Im Root-Renderer bleiben die bereits vor diesem Fix dokumentierten drei CSS-Variablenkorrekturen des Integrators zusätzlich erhalten; der originale Autorenhash ist daher kein Hash des integrierten Renderers. Das neue Buildmanifest bindet dessen wirkliche Bytes. F01 prüft ausdrücklich keine reale Durchführung; ein synthetisch gesetztes Häkchen beweist sie nicht. Die Bilder seiner Teilprobe zeigen den offenen Shell-Sichtbefund (angehefteter Auftrag verdeckt Papier-Schritt1), den der Gesamtowner außerhalb dieses Modulcommits korrigiert.
