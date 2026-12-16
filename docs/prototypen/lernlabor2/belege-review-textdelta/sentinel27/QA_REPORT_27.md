# [BQ-LL-G3:BQ-LL-G3-MOCK-20261216-27:QA:QA_REPORT:V1]

## 1. Auftrag, Empfang und Version

Tatsächlicher unabhängiger nativer Codex-Sentinel `/root/sentinel_ll2_full_20261216`, Empfänger Atlas `/root`, gleicher technischer Owner `/root/dev_lernlabor2_owner_20261216`. Kein Claude-/Forge-Lauf. Ziel V2 unverändert, Epic BQ-LL-G3-E1. Datum16.12.2026; Modell-/Kosten-/Hostfelder unbekannt.

Den [veröffentlichten vollständigen Auftrag27 V1](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7788318200) einschließlich Regeln/Rulebook§3, R03@6b321cdfbfd12bd53513593101fe8397f84bbdff vollständig erneut selbst gelesen; Sentinel-Skill angewandt, QA-Vertrag erneut geladen. Tatsächlichen Empfang und maßgebliche Regel an Atlas bestätigt: ausschließlich enger Text-/Anzeige-/Exportdelta, keine Umdatierung alter Urteile, keine Fix-/Fremdfreigabe.

Exakter geprüfter ROOT **411533255ea4ae2c1c93da5d4ff53181321e0c7c**, HTML **3,393,919 Byte**, SHA256 **b222fbdc25b010699a5f6341a785fa62f4c38c470fc32214396863eccf983d28**. Vergleichsbasis61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9 / HTML214904b0…a71b. Eingaben ausschließlich per git show im Speicher; keine neue vollständige HTML-/Quellkopie.

## 2. Urteil

**PASS im beauftragten engen Delta.** Vier Kontexte bestanden, keine neuen Produktbefunde. Die beiden kleinen Sprachkorrekturen erscheinen tatsächlich in Anzeige, Papier und betroffenem Export. Keine erneute Gesamt-, Geräte-, Wirkungs- oder vollständige129-WAY-Abnahme.

## 3. Umfang und vier echte Kontexte

| F01-Variante | Sprache/Breite | Beobachteter Auftrag / unveränderte Parameter | Status |
|---|---|---|---|
| 0 | DE390 | A1 Feld, B2 Felder;3 gemeinsame Takte | PASS |
| 0 | EN1280 | A1 cell, B2 cells;3 shared beats | PASS |
| 1 | DE1280 | A2 Felder, B3 Felder;2 gemeinsame Takte | PASS |
| 1 | EN390 | A2 cells, B3 cells;2 shared beats | PASS |

In jedem frischen Kontext F01-Hauptansicht, Papier-Einleitung, fünfteiliger Papierauftrag, echte JSON-Datei und eigene Notiz geprüft. Anschließend derselbe Sprach-/Variantenkontext für den F02-Papierbegriff. Keine19-/25-/708-/1376-Wiederholung.

## 4. Kriterienmatrix

| Kriterium im Auftrag27 | Status | Beobachtung / Beleg |
|---|---|---|
| LL2-TEXT: beide F01-Einheiten und F02-Papierwort | PASS | Vier Kontexte; DE Eingabe-Ausgabe-Tabelle, EN unverändert. `result.json`. |
| Betroffene UI-/Papierdarstellung | PASS | Sichtbarer Papiertitel/Fokus, normaler Textfluss statt Promptoverlay, kein horizontaler Überlauf in diesen Kontexten. Acht Bilder selbst angesehen. |
| Betroffene STATE-/E2E-Exportregression | PASS | Sichtbarer Auftrag=Papier-Einleitung=echter JSON task.prompt; paper.instruction identisch zum sichtbaren Fünfschritttext. Literalnotiz unverändert, keine automatische Realprüfung. |
| Modelle/Steuerung/CSS/Quelle/BQ-/Hinweisbestand invariant | PASS | Dateihashes und exakter kompilierter Daten-/Skriptabgleich gegen61bb, `source-artifact-result.json`. |
| Enge negative Gegenprobe | PASS | Tatsächliche alte Rendererfassung an allen vier unveränderten Tasks liefert alte Klammer-/fehlende B-Einheit; dieselbe neue Erwartung erkennt alle vier Gegenfälle. |
| Neuer vollständiger Buildlauf | NOT_TESTED | Für diesen engen Auftrag nicht wiederholt; Source→HTML exakt abgeglichen, alter21-Buildbeleg bleibt an61bb gebunden. |
| Vollständige129-WAY-/Geräte-/Kind-/Wirkungsabnahme | NOT_TESTED | Außerhalb dieses begrenzten Auftrags. |
| file:-Öffnung | BLOCKED | Bekannte unveränderte verwaltete Policy; keine neue Probe/Umgehung. |

## 5. Eigene Ausführung und Soll/Ist

Vorhandenes Node24.22.1, Playwright1.56.1 und echter Chromium156.0.8078.79. Je Kontext frischer Offline-Kontext/Seite, exakt eingefrorene HTML-Bytes per setContent, alle Requests protokolliert und gesperrt. Kein FakeDOM. Tatsächliche Zeitstempel/Einzelwerte in `result.json`.

Die neuen F01-Anzeigeaufträge enthalten weder Feld(er) noch cell(s); A und B haben jeweils die zutreffende Einheit. Die Ausgangsdaten/Wege/Taskinstanz blieben erhalten. Der Papiertitel wurde tatsächlich fokussiert und lag im Viewport; während des Panels war der kompakte Hauptauftrag position:static. Rückkehr stellte Auslöser und vorherigen Scrollwert wieder her.

Vier echte JSON-Downloads `F01-v0-de-390.json`, `F01-v0-en-1280.json`, `F01-v1-de-1280.json`, `F01-v1-en-390.json`: Ausgewertet wurde jeweils der exakte aktuelle Taskrecord, nicht der erste Record desselben Typs. `task.prompt` stimmt exakt mit sichtbarem Auftrag und Papier-Einleitung überein. `paper.instruction` ist der sichtbare seedgebundene Fünfschrittauftrag ohne offene Platzhalter. Private Taskseeds werden nicht exportiert.

Die synthetische Nutzer-Notiz **“Synthetic QA note: Feld(er) and cell(s) must stay literal.”** bleibt exakt erhalten. Papier-Selbstbericht einmal an-/abgewählt: keine neuen Checks, keine Änderung eigener Modellwege; beim Export Papierstatus ausdrücklichfalse. Diese UI-Handlungen beweisen keine reale Durchführung oder Richtigkeit.

F02 im jeweiligen Papierweg und gemeinsamen Papierpanel gelesen: DE verwendet in beiden Varianten **Eingabe-Ausgabe-Tabelle**, die alte Ein-Ausgabe-Form fehlt. Der englische Text entspricht exakt der bisherigen Quelle. Keine neue Mathematik-/Regelphase ausgeführt oder behauptet.

## 6. Source→HTML, Invarianz und Gegenkontrolle

`source-artifact-check.mjs` bestätigt unabhängig:

- Der ausführbare neue HTML-Skripttext ist **exakt** der alte Skripttext mit Austausch allein der geänderten Daten-Rendererfabrik. Deren given/route/worked/hint/hintCount/paper-Funktionstexte sind unverändert; geändert ist nur prompt.
- Der gesamte eingebettete Datensatz ist nach Zurücknahme ausschließlich der zwei deutschen F02-Papierwerte und drei korrespondierenden Quellfingerprints exakt gleich der alten DATA-Struktur. Matrix, Seeds, Wege, BQ-Fragen/Studios/Freigaben bleiben dadurch unverändert.
- Alle Manifest-Quellfingerprints gegen echte Gitbytes kontrolliert; nur renderer-daten-logik.mjs, arten-numerik-geld.mjs und texte-numerik-geld.mjs sind geänderte App-Eingänge. Die Numerik-Dateien entsprechen der alten Version exakt mit je einer deutschen Wortersetzung. CSS ist auch im kompilierten HTML bytegleich.

Zusätzlich22 enge statische Checks in `result.json`, darunter sämtliche Modelle, Runtime, Dispatcher, Hilferendering-/Bindungsgrundlagen, SourceR2 und Roh-BQ-Daten. Vier reale Alt-Renderer-Gegenfälle werden erkannt; keine künstliche neue Produktdatei oder gelockerte Erwartung.

## 7. Bildsicht, Regression und Carry-over

Alle acht eigenen Bilder F01-v*-*-*-main.png und F01-v*-*-*-paper.png tatsächlich selbst angesehen: Hauptaufträge lesbar, passende A/B-Einheiten/Zahlen, eigene Literalnotiz erhalten, sichtbare Grenze zur menschlichen Realprüfung. Andere Rollen-/Ownerbilder wurden nicht als eigene Bildsicht ausgegeben. In den vier Kontexten0 Seitenfehler/0 automatische externe Requests.

Meine21-STATE-/E2E-/Build- und Hintbindungsbelege bleiben ausdrücklich an61bb/214904b0…a71b gebunden. Der exakte Kontroll-/Modell-/Datenvergleich trägt einen qualifizierten Carry-over für die dort unveränderten Funktionen; er ist keine neue Ausführung der damaligen19 Browserfälle. Der aktuelle Source→HTML-Abgleich ist neu, ein aktueller Buildlauf wird nicht behauptet.

## 8. Ausführungsintegrität und eigener Adapterabbruch

Erster eigener Adapter brach **vor jedem Browserkontext** ab: Er erwartete fälschlich manifest.moduleFiles statt des tatsächlichen Schlüssels moduleSourceHashes. `textdelta-check-v1.mjs` und `aborted-harness-v1.json` bewahren diesen INVALID-Abbruch/Exit1. Keine Produktänderung, keine als bestanden umgedeutete Probe. Schlüssel im eigenen Harness korrigiert; anschließend genau die vier geplanten Kontexte einmal ausgeführt und bestanden.

Root vor/nach clean; HTML-Bytes/Hash am Ende unverändert, `integrity.json`. Kein Rootbuild, keine ursprüngliche HTML-/Quellkopie, keine Installation/Server-/Policy-/CI-/Monitor-/Merge-/Publishaktion. Nur kleine eigene Harnesses, JSONs, acht Bilder und diese Rückgabe unter `/tmp/sentinel-ll2-27`; Browserkontexte geschlossen.

## 9. Fehler und Grenzen

Keine neuen Produktbefunde im geprüften Delta, somit kein Minimalfixauftrag. Keine vollständige Sprach-/Fachabnahme aller Inhalte, keine realen Partner-/Kind-/Gerätenachweise, kein Screenreader-/Safari-/iPad-/Lernwirkungsnachweis. Die Papiernotiz/Checkbox bleibt Selbstbericht. Das bekannte file:-Hindernis wurde nicht bearbeitet.

## 10. Rückgabe und Stop

Atlas erhält diese unveränderte eigene Rückgabe, `result.json`, `source-artifact-result.json`, `integrity.json`, die vier echten JSON-Downloads, eigenen Harness/INVALID-Beleg und acht ausgewählte Bilder. **Der eine begrenzte Durchgang ist beendet.** Keine Fixes und keine neue Schleife; keine fremde oder zusätzliche Freigabe im Namen Peters.
