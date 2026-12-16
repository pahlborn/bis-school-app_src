# Lernlabor 2 · Grade 3 · Liefer- und Prüfnachweis

Initiative **BQ-LL-G3** · Epic **BQ-LL-G3-E1** · Zielrevision **V2 unverändert** · begonnen 16.12.2026 · Bericht durch Atlas. **Zwischenstand: Gesamtprüfung offen.**

Maßgeblich ist der [freigegebene Auftrag mit Abnahmekriterien](../konzept/lernlabor2-grade3.md). Dieser Bericht verknüpft tatsächliche Lieferungen und unabhängige Prüfungen; er ersetzt weder deren Rohbelege noch Peters spätere Anwenderabnahme. Keine App-Veröffentlichung und keine BQ-Änderung.

## Gegenstand und Abgrenzung

Ein eigenes exemplarisches Angebot je Aufgabenart aus Oxford PYP 3 und Ontario Grade 3, mit sinnvollen Bedienwegen, sowie der aktuelle BQ-Bestand. Eine zusätzliche Karte, Zahleneingabe oder Quellenzeile allein ist keine erfüllte Bedienabdeckung. Reales Messen, Erheben und Modellprüfen bleibt reale Tätigkeit; Text oder gespeicherte Klicks beweisen sie nicht. Verschiedene Wege liefern unterschiedliche Nachweise und werden nicht automatisch als gleicher Lernstand gewertet.

Der aktuelle BQ-Referenzstand wurde zuletzt per `git ls-remote origin refs/heads/main` bestätigt: `793b95c5291056023b617595c33992253082731e`, Version `0.166.12-beta`. Ältere Produktdateien des Mockzweigs sind keine aktuelle BQ-Referenz. V12 bleibt bytegleich am früheren Pfad; dessen historischer Vergleich ist keine aktuelle Aussage über BQ.

## Tatsächliche Lieferungen

| Beitrag | Unveränderliche Quelle / eigener Beleg | Aussage und Grenze |
|---|---|---|
| Scout/RKA, nativer Codex | Original `67839f6e88d696050d56482d8cf29f525782607d`; [eigene Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782771101); [Matrix](../konzept/lernlabor2-grade3-quellenmatrix.md) | 129 Arten, 32 Oxford-Themen/104 Facetten, 46 spezifische Ontario-Codes plus C4/A1/120 Facetten; eigene Struktur-/14 Seedchecks. Keine UI-Abnahme. |
| Scout/RKA, begrenzte R2 | Original `d4929a2b561efdb13ba15e55bbe304e671d98049`; [eigene Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7783434816) | Nur drei Seed-/Wegepunkte korrigiert, übrige 126 Arten/129 IDs/Quellfacetten/Parameter unverändert. Drei eigene gezielte Checks; Renderer-/unabhängige R2-Prüfung offen. |
| Nova, eigene getrennte Instanz | [Gestaltungsbeitrag](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781321104) | BQ-Bausteine und eine Auswahlfolge; tatsächliche Endsicht offen. |
| LEXA, eigene getrennte Instanz | [Erstredaktion L1](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781512921) | DE/EN-Auswahl, getrennte Hilfen und fünf konkrete Hilfsfolgen; tatsächliche Endredaktion offen. Brand auf Peters Wunsch auch in EN „Lernlabor 2“. |
| Technischer Codex-Owner, R1 | `d18f402b9a8600862724aabcbf04edfc44f69408`; [eigene Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782769829); [README](../prototypen/lernlabor2/README.md) | Zwei echte interaktive Proben, aktuelle BQ-Quelleninventur, modularer Vertrag. Kein fertiger 129-Arten-Mock. |
| Drei Codex-Modulentwickler | [vollständige tatsächliche Startbestätigungen](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782912966) | 60 Numerik/Geld/Muster, 40 Raum/Messen/Uhr, 29 Daten/Logik/Coding; Umsetzung und Endbelege noch offen. |
| Argus, unabhängige Codex-Instanz | [Auftrag mit Zweckfrage/§7a](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782900286), [eigene Endrückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7783246020) | PASS_WITH_NOTES am exakten Scout-R1: gesamte semantische Matrix und vollständige Verweisstruktur geprüft; Primärquerprobe aller zehn Oxford-Units und Ontario A–F, 20 Seiten selbst visuell. Zwei MINOR-Befunde für drei Seed-/Wegekorrekturen offen; keine UI-Abnahme. |

Die R1-EinzelHTML hat 284676 Byte, SHA256 `ee83f12f5ddf1b1f2a6dc15288e94c49278c19cd1cb90fc33e135212aea6d67a`. Nicht alle eigenen Erstprüfungen wurden auf diesen endgültigen Footerbytes wiederholt: Der Owner benennt getrennt ursprüngliche 25 Checks, fünf gezielte Nachprüfungen und den letzten gezielten JSON-Exportcheck. Atlas hat die vorherige Fassung `ed2020ef…2c4e4` tatsächlich auf 1280 und 390 Pixel gesehen und bedient; [genauer Umfang](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782475623). Kein unabhängiger Gesamtbeleg.

## Kriterien und noch erforderliche Nachweise

| Kriterium | Tatsächlicher Zwischenstand | Nächster Nachweis / Halter |
|---|---|---|
| LL2-COV-1 | Argus-R1: Struktur/Traceability bestanden im genannten Umfang, keine zusätzlich fehlende Art festgestellt; begrenzte Seed-/Wegekohärenz ARGUS-LL2-01/02 durch Scout-R2 korrigiert | R2-Diff und Übernahme am Build unabhängig nachprüfen |
| LL2-COV-2 | 177 technische BQ-Gruppen / 708 Beispiele / 25 Quests / 7 Fächer / 3 Studios frisch erfasst | tatsächliche Zugänglichkeit im vollständigen Mock, Owner/Sentinel |
| LL2-WAY | Zwei Probeaufgaben bedienbar | alle 129 Arten mit konkreten sinnvollen Werkzeugen oder begründetem Real-/Papierauftrag; Owner und unabhängige Prüfung |
| LL2-HELP | Hilfe, anderes Beispiel und ausdrückliche Lösung in der Probe getrennt | gleiche Trennung und keine Antwortleaks am Gesamtstand, LEXA/Sentinel |
| LL2-STATE | Probe: gleiche Instanz, getrennte Wegzustände, JSON tatsächlich heruntergeladen | Normal-, Fehler-, Sprach-, Auswahl-, Vergleichs- und Rückwege am Gesamtstand, Sentinel |
| LL2-UI | Nova-Konzept geliefert, Atlas-Erstsicht tatsächlich erfolgt | Nova-Sichtprüfung breit/schmal am exakten Gesamtstand |
| LL2-TEXT | LEXA L1 von Owner und Entwicklern konsumiert | tatsächliche geänderte DE/EN-Aufgaben-/Hilfe-/Fehler-/Papiertexte, LEXA |
| LL2-E2E | Gesamtprüfung noch nicht begonnen | unabhängig tatsächlicher Gesamtablauf und aussagekräftige Gegenkontrollen, Sentinel |

Die Zahlen 129 Arten, 177 technische Gruppen und 708 Beispiele messen verschiedene Dinge. Zahlenräume, Einheiten und Schwierigkeitsvarianten sind dokumentierte Grenzen, kein Auftrag zur Implementierung jeder Parameterkombination. Die 64 semantischen Handlungsfamilien verlangen nicht 64 separate Softwarewerkzeuge. Die Mathematikbücher bestätigen keine BQ-Sprach- oder Science-Aufgaben.

## Umgebung, Prozess und Auslieferungsgrenzen

Chromium ist tatsächlich vorhanden; die verwaltete Browserpolicy blockiert `file:` mit `ERR_BLOCKED_BY_ADMINISTRATOR`. Die erlaubte lokale Prüfung lädt identische eingebettete HTML-Bytes mit `page.setContent` im echten Chromium und sperrt Netzwerkzugriffe. Das ist kein FakeDOM, aber auch kein bestandener Dateiöffnungs-, Safari-, iPad-, Screenreader- oder Kindernachweis. Kein Policyumbau, Server oder Installation dafür.

Der verpflichtende native Monitorproducer scheitert vor POST mit `ReferenceError: URL is not defined`; [eigener unabhängiger Prozessbefund](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781318582). Issue 147 ist aktiv, Issue 2 historisch; die frühere alleinige Kommentarlimit-Erklärung wurde korrigiert. Keine Monitorereignisse erfunden, keine Toolreparatur. Normale echte Rollen-Checkpoints werden im Produkt-PR gesichert. Cadence-Gesamtzähler/Journalcursor unbekannt, nicht null.

ATLAS-EL R03 wurde von allen tatsächlich beteiligten Rollen am Commit `6b321cdfbfd12bd53513593101fe8397f84bbdff` selbst gelesen und bestätigt. Vorübergehend unterbrochene Owner-/Scout-Läufe wurden aus gesicherten eigenen Worktrees fortgesetzt; keine Arbeit während der Unterbrechung behauptet. Nur ein technischer Owner für die Shell und je ein eigener Halter pro disjunktem Modul. Keine Hauptzweigübernahme oder App-Veröffentlichung durch diesen Auftrag.

Finale Commit-/HTML-Hashbindung, lokale und unabhängige Ergebnisse, erledigte Befunde und Restgrenzen werden am tatsächlich gelieferten vollständigen Stand ergänzt. Bis dahin bleibt die Gesamtfreigabe offen.
