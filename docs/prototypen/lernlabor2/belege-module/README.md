# Eigene Komponentenbelege der Modulentwickler

Atlas übernimmt hier die tatsächlich zurückgegebenen lokalen JSON-Belege unverändert in das Produkt-Repo. Das sind Selbstprüfungen der Autoren, keine unabhängige Gesamtprüfung. Temporäre Originalpfade in den Rohdaten bezeichnen die damalige Ausführungsumgebung; maßgeblich sind Commit, Datei-Hashes und die ausdrücklich genannten Grenzen.

## Daten/Logik

Autor: tatsächlicher nativer Codex-Entwickler `dev_ll2_daten_20261216`, Task `BQ-LL-G3-MOCK-20261216-08`, Ziel V2 unverändert. [Eigene Endrückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7783761352), Commit `d489266ff53fcc4019d50911361eb12d44687067`. Atlas hat alle vier Datei-Hashes gegen die übernommenen Module geprüft.

- [Commit-/Dateimanifest](daten-manifest.json)
- [Modellaktionen und Gegenfälle](daten-modell.json): 58 Instanzen, 116 Wege, 2182 Übergänge, isolierte Serialisierung.
- [Chromium-Belege](daten-chromium.json): tatsächliche Komponentenbedienung und 232 Initialansichten. Keine unabhängige UI-/Fach-/Textabnahme.
- [Letztes Papierparameter-Delta](daten-papier-delta.json): abschließende gezielte Prüfung beider Varianten auf 390 Pixel. Die breiteren Belege liegen vor dieser letzten isolierten Bindung von `task.paper`; kein umfassender Wiederholungslauf behauptet.

Kein iPad-, Safari-, Screenreader-, Kinder-, Realmessen- oder Lernwirkungsnachweis. `file:`-Öffnung durch Cloud-Policy blockiert; geprüft wurde echter Chromium mit `page.setContent` und gesperrtem Netzwerk. Die spätere Gesamtprüfung muss die Integration und den fachlichen Ablauf über die Modulgrenzen hinweg zusätzlich belegen.
