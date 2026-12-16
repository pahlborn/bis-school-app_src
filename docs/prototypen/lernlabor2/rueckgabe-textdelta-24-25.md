# Tatsächliche Owner-Rückgabe · Textabschluss 24/25

Gleicher tatsächlicher technischer Codex-Owner wie R1–R3, Ziel V2 unverändert. R03@`6b321cdfbfd12bd53513593101fe8397f84bbdff` und der begrenzte [24-Auftrag](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787855918) wurden bei Wiederaufnahme selbst gelesen. Die vollständigen unabhängigen R3-Berichte von Nova und LEXA wurden ebenfalls selbst gelesen. Die Arbeit bleibt auf den neuen Mock begrenzt; ROOT `61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9` wurde vom Owner nicht geändert.

Die [EinzelHTML](../lernlabor2.html) hat **3393919 Byte**, SHA256 **`b222fbdc25b010699a5f6341a785fa62f4c38c470fc32214396863eccf983d28`**. Das [Buildmanifest](build-manifest.json) bindet ihre Eingänge. Es bleiben 129 Quellenarten, 177 technische BQ-Gruppen mit 708 Beispielen und drei Studios; 309 bezeichnet Katalogeinträge.

## Integrierte Originale

| Beitrag | Original und zuvor gesicherte Autorenrückgabe | Konkretes Delta |
| --- | --- | --- |
| Daten 24 | `663c0f3d5f466f909c7a0af7bedc132262068cc8`, mit `45d99abd5a6114fa27c381cfc13051cdbd74181e` als Vorfahr · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7788089456) | Nur `renderer-daten-logik.mjs`: Der sichtbare F01-Auftrag wählt für beide unveränderten A/B-Schrittzahlen Feld/Felder beziehungsweise cell/cells. Die erste Autorenfassung behandelte A; die begrenzte Ergänzung nennt auch die passende B-Einheit. |
| Numerik 25 | `1ef7d6ca3bb2bb5c3ca91ab0e2be1c0b55ee2d00` · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787988419) | Je ein deutscher F02-Papierwert in Arten und Texten: „Eingabe-Ausgabe-Tabelle“. Englischer Text unverändert. |

Beide Originale wurden intern mit `merge --no-ff` übernommen, keine Dateien kopiert. Die beiden vorherigen Owner-Korrekturen `neighbors` in den Numerik-Arten bleiben erhalten. Auftrag, Zahlen, Varianten, Wege, Modelle, Quellenmatrix und Steuerung sind unverändert. Der vorhandene `Renderer.prompt(task)` liefert den korrigierten sichtbaren Auftrag für Kinderkarte, Papier-Einleitung und JSON; die unveränderten Modellvorlagen werden nicht pauschal umgeschrieben. Eigene Notizen werden nicht redaktionell ersetzt.

## Eigene begrenzte Endprobe

[Prüfskript](textdelta-pruefen.mjs) und [vollständiges Ergebnis](belege-textdelta-24-25/pruefergebnis.json) binden die tatsächlichen neuen HTML-Bytes. Vier integrierte Kontexte wurden einmal vollständig ausgeführt: Variante 0 DE/390 und EN/1280, Variante 1 DE/1280 und EN/390. Echter Chromium `156.0.8078.79`, vorhandenes Playwright, identische HTML-Bytes über `page.setContent`, frische Offline-Kontexte.

In allen vier Fällen wurden beide sichtbaren Einheiten, die unveränderten Seedwerte/Wege, gleiche Papier-Einleitung und tatsächlich heruntergeladener JSON-Auftrag geprüft. Eine synthetische Nutzer-Notiz mit den wörtlichen Klammerformen blieb unverändert; Papier blieb ausdrücklich nicht durchgeführt. Fokus auf den sichtbaren Papiertitel, Rückkehr und unveränderte Aufgaben-/Weg-/Prüfzustände bestanden. Der F02-Papierbegriff wurde in beiden Varianten und Sprachen geprüft. Kein horizontaler Überlauf, keine Pageerrors, keine externen Requests. Kein Abbruch dieses begrenzten Endlaufs.

Zwölf im Bericht genannte Dateien sind bytegleich zum eigenen R3-Commit `d8fcb7c49c937e2c9625c8feb6fa5a819a0cf105`, darunter beide betroffenen Modelle, Shell, Dispatcher, CSS, BQ-Modul und Hinweisbindung. Die beiden Numerik-Dateien entsprechen diesem Stand exakt mit jeweils der einen deutschen Ersetzung. Kompilierte Quellenmatrix und BQ-Inventur sind inhaltlich identisch zum alten HTML. Die drei ursprünglichen Moduldateien sind die einzigen geänderten App-Eingangsdateien seit diesem R3-Stand.

Alle acht neuen Bilder wurden vom Owner tatsächlich angesehen:

| Kontext | Kinderkarte | Papier-Einleitung |
| --- | --- | --- |
| v0 DE 390 | [Bild](belege-textdelta-24-25/f01-main-v0-de-390.png) | [Bild](belege-textdelta-24-25/f01-paper-v0-de-390.png) |
| v0 EN 1280 | [Bild](belege-textdelta-24-25/f01-main-v0-en-1280.png) | [Bild](belege-textdelta-24-25/f01-paper-v0-en-1280.png) |
| v1 DE 1280 | [Bild](belege-textdelta-24-25/f01-main-v1-de-1280.png) | [Bild](belege-textdelta-24-25/f01-paper-v1-de-1280.png) |
| v1 EN 390 | [Bild](belege-textdelta-24-25/f01-main-v1-en-390.png) | [Bild](belege-textdelta-24-25/f01-paper-v1-en-390.png) |

## Geltende Belegrenzen

**Lokal bestanden für dieses Textdelta**, keine neue unabhängige Freigabe. Die 25 eigenen R3-Fälle und die unabhängigen R3-Nachprüfungen bleiben exakt an ROOT `61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9` / HTML-SHA `214904b0f3f389a762f468db8df24a5635c5ccfdc257841219c856b4eef0a71b` gebunden; sie werden nicht auf die neuen Bytes umdatiert. Der damalige begrenzte Nova-PASS und LEXA-PASS mit zwei MINOR werden durch die Originalberichte beschrieben. Der historische R3-Rückgabetext unten im README bleibt erhalten.

Kein erneuter 25er-/708-Lauf, kein CI-Lauf, keine Geräte-/Kind-/Wirkungsabnahme und kein Nachweis einer tatsächlichen Partnerdurchführung. Die bereits beobachtete verwaltete `file:`-Sperre bleibt eine Umgebungsgrenze; sie wurde weder verändert noch erneut getestet. Kein Produkt-, V12-, Versions-, Hosting- oder Quellenumbau. Die angekündigte unabhängige LEXA-/QA-Nachsicht dieses kleinen Textdeltas bleibt Atlas vorbehalten; die technische Ownerverantwortung für tatsächliche Folgefunde besteht fort.
