# Lernlabor2 · begrenzte Zwischenprobe R1b

Tatsächlicher technischer Codex-Owner · Auftrag BQ-LL-G3-MOCK-20261216-04 · Epic BQ-LL-G3-E1 · Ziel V2 unverändert. [Originalauftrag](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781093481), [ATLAS-EL R03@6b321cdf](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), [Nova](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781321104) und [LEXA L1](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781512921) wurden tatsächlich gelesen. Keine Claude-/Forge-Identität, Fachabnahme oder Monitorveröffentlichung behauptet.

**Ergebnis:** [Eigenständige EinzelHTML](../lernlabor2.html), 284676 Byte, SHA256 `ee83f12f5ddf1b1f2a6dc15288e94c49278c19cd1cb90fc33e135212aea6d67a`. Zwei bedienbare Beispiele: Materialtausch ↔ Stellenwerttafel; eigene Sprünge ↔ geschriebener Rechenweg. Kein Ausbau weiterer Arten vor Atlas-Sichtung und der konkreten Scout-Matrix-/Modulaufteilung.

Die neue Datei bettet die unveränderten gemeinsamen BQ-Bausteine von `main793b95c` ein, einschließlich Honig/Fredoka/Nunito. Sie nutzt den vorhandenen V12-Tauschreducer und die vorhandenen proportionalen Materialzeichnungen. Alle neuen Quellen und Belege liegen hier oder in `../lernlabor2.html`; Produktdateien und altes Labor sind unverändert.

## Beobachteter Stand und Belegrenzen

| Soll | Ist / Beleg |
| --- | --- |
| Zwei echte Beispiele, mehrere Wege, gleiche Instanz beim Wechsel | Lokal in Chromium bedient; Modelle, Ergebnisfelder und geschriebene Wege bleiben getrennt. Auch `+20 −2` ist ausführbar. |
| Offene Hilfe, anderes Beispiel, angeforderte Lösung | Jeweils getrennt geprüft; D1-Parallelbeispiel 131, D3-Parallelbeispiel 16+7. Keine automatische Übernahme in die Antwort. |
| Unverratene Ausgangsaufgabe | D1 zeigt keine 243; leerer D3-Strahl enthält nur 10/20/30/40/50/60/70 und Start 24, keinen Zielmarker 42. Endpunkte aus eigenen Handlungen dürfen sichtbar sein. |
| 390/820/1280 px | Echte Chromium-Bilder und Bedienung, kein horizontaler Überlauf in der vollständigen Funktionsprobe; 44-px-Schaltflächen. |
| Sichtbare Arbeit statt Erwachsenenkonsole | Kinderkarte sofort; Quellen, technische Gruppen, Beurteilung und Notiz unter geschlossenem „Für Erwachsene“. Auswahl breit links offen, schmal darüber geschlossen. |
| Aktueller BQ-Bestand | Neu ausgeführt aus `main793b95c`/0.166.12-beta: 177 technische Gruppen, 708 reproduzierbare Beispiele, 25 Quests, 7 Fächer, 3 Studios. 154 regulär, 21 Vorschau, 2 Archiv. Keine pädagogische Artenzahl und keine Abdeckungsbehauptung. |
| Download | HTML der gesichteten R1a über die echte Browser-Downloadfunktion erzeugt und gespeichert. Gespeicherte Browserfassung: 284637 Byte, SHA256 `d317d3b76164a6b34ffafac2f836b841155f169b0ab85ddb0d74d480ff0233a0` (Browser serialisiert den DOM). |
| Öffnung als lokale Datei | **BLOCKIERT:** `/usr/bin/chromium` meldete `ERR_BLOCKED_BY_ADMINISTRATOR`; verwaltete URL-Policy erlaubt kein `file:`. Keine Policyänderung, kein Hosting. Darstellung erfolgte über exakt erzeugte HTML-Bytes in `page.setContent`, frische Offline-Kontexte. Kein allgemeiner Nachweis der Dateiöffnung auf Nutzergeräten. |

Eigene Prüfung, keine unabhängige Freigabe: Die erste vollständige Funktionsprobe bestand 25 lokale Checks mit 16 Bildern an HTML-SHA `193b9942…9bdaf`. Anschließend wurde ausschließlich die breite Auswahl von geschlossen auf offen korrigiert. Dafür wurden fünf begrenzte Nachprüfungen und fünf aktuelle Bilder am gesichteten R1a-SHA `ed2020ef…2c4e4` erstellt; keine weitere Vollserie. [Funktionsbericht](belege/pruefergebnis.json), [gezielte Nachprüfung](belege/nachpruefung.json). Danach präzisierte R1b ausschließlich den Footer: „Meine Wege als JSON speichern“ ist direkt erreichbar; der mehrdeutige Schließenhinweis entfällt. Ein gezielter echter JSON-Download an der endgültigen HTML-SHA `ee83f12f…a6d67a` bestätigte getrennt gespeicherte Material-/Antwortwerte und einen leeren anderen Weg: [Footer-/Exportbeleg](belege/footer-export.json), [Bild 390 px](belege/footer-json-390-r1b.png). Die Berichte nennen Prüfer, Soll, Ist, exakte Bytes und Grenzen. CI wurde für diesen isolierten Dokumentationsmock nicht ausgeführt.

Ungeprüft bleiben Kind, Safari/iPad, Screenreader, Lernwirkung und vollständige Aufgabenartenabdeckung. Atlas hat R1a tatsächlich bei 1280/390 px gesichtet und Materialtausch sowie +20−2 selbst bedient; die kritische Machbarkeitsroute wurde akzeptiert und der Vollausbau im unveränderten Ziel freigegeben. Nova-/LEXA-/unabhängige QA am gebauten Stand stehen aus. Das ist keine unabhängige QA-Freigabe. Die aktuelle Probe hat bewusst nur zwei bedienbare Arten; alle weiteren Fächer sind als Quellinventar gekennzeichnet. Die endgültige Scout-Matrix bleibt Voraussetzung des Vollausbaus.

## Konkrete Bilder des gesichteten R1a-Stands

- [Material, 390 px](belege/material-start-390-r1a.png)
- [Material, 820 px](belege/material-start-820-r1a.png)
- [Material mit offener Auswahl, 1280 px](belege/material-start-1280-r1a.png)
- [D3 ohne vorgezeichnetes Ergebnis, 1280 px](belege/jumps-start-1280-r1a.png)
- [Eigene Wege vergleichen, 1280 px](belege/ways-compare-1280-r1a.png)

R1b ändert nur die oben belegten Footertexte und ergänzt den sichtbaren JSON-Export. Auswahl, Modelle und Aufgabenbilder sind unverändert. Die weiteren 16 Bilder gehören zur vorherigen, funktional geprüften Fassung mit noch geschlossener Desktop-Auswahl. Sie sind erhalten und über ihren eigenen Bericht an diesen Stand gebunden.

## Nachvollziehen und weiterarbeiten

Im vorgesehenen Worktree, ohne Installation oder Server:

```bash
node docs/prototypen/lernlabor2/bq-inventar.mjs
node docs/prototypen/lernlabor2/bauen.mjs
```

Die vorhandene Chromium-/Playwright-Umgebung wird über `/usr/bin/chromium` und `/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs` benutzt. `pruefen.mjs` ist die vollständige zweitypige Funktionsprobe; `nachpruefen.mjs` prüft gezielt die Desktop-Korrektur und den leeren Zahlenstrahl. Diese Befehle sind reproduzierbare Werkzeuge, keine Aufforderung zu automatischen Wiederholungsschleifen.

Der [Familienvertrag](vertrag.md) beschreibt die tatsächliche reine Modell- und Renderertrennung, einen ausführbaren Datensatz, Support-/Evidenzgrenzen und konfliktfreie neue Dateien für Numerik/Geld/Brüche, Raum/Messen/Uhr und Daten/Logik/Coding. Der zweitypige Shelladapter ist vorhanden; der beschriebene allgemeine Dispatcher wird erst nach Atlas-Sichtung ergänzt. Keine fertige Universalsteuerung behauptet.

## Erhaltene frühere Befunde

1. Erster Inventurversuch: Node-Standardpuffer lieferte `ENOBUFS` beim Lesen des eingebetteten Adventgrafikmoduls. Nur der neue Inventurhelfer bekam einen passenden `maxBuffer`; aktueller Produktcode blieb unverändert. Danach war die Quellinventur ausführbar.
2. Tatsächlicher `file:`-Versuch: `ERR_BLOCKED_BY_ADMINISTRATOR`. Ursache nur gelesen: `URLBlocklist:["*"]` und Allowlist ohne `file:`. Kleinste erlaubte Alternative mit Atlas abgestimmt: echte Chromium-Darstellung über `setContent`, kein Policybypass.
3. Erste Materialansicht bei 390 px: Prüfassertion schlug fehl, die Einer-Bündeln-Aktion lag bei y=885.59375 und damit unter dem ersten 844-px-Fenster. Kompakterer Markenkopf und unabhängig hohe Materialspalten brachten diese Aktion in den ersten Bildschirm. Der vollständige Funktionstest bestand danach.
4. Eigene Bildsicht nach dieser Prüfung: breites natives `details` war trotz CSS geschlossen. Die breite Auswahl wird jetzt ausdrücklich geöffnet; die gezielte Nachprüfung und die fünf `-r1a`-Bilder belegen die Korrektur. Keine weiteren Darstellungskorrekturen oder Vollserien. Nach der tatsächlichen Atlas-Sichtung folgte nur die beauftragte Footer-/JSON-Präzisierung.

Monitor-Producer laut Originalauftrag bereits im Preflight `URL is not defined` blockiert. Von dieser Rolle wurden weder Ereignisse gepostet noch Monitor/Relay/CI geändert. Eigene echte Start-, Fortschritts- und Probe-Rückgaben gingen direkt an Atlas; Veröffentlichung des Checkpoints bleibt bei Atlas.
