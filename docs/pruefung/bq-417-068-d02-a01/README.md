# BQ-417-068-D02-A01 · Unabhängige Prüfung

PI 03 E03 · 04.04 · Atlas-4-Test-BQ an Atlas0-BQ. [Verbindlicher Auftrag in #473](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7948514529). Keine Vorbefassung mit der Umsetzung und keine Weitervergabe.

## Ergebnis

| Artefakt | Geprüfte Stände | Ergebnis |
|---|---|---|
| App #506 | [e07e2a2f → a5843254](https://github.com/pahlborn/bis-school-app_src/compare/e07e2a2fb4eaea66729d407af424707a015cad16...a5843254fd67005cf599a9a652bb73e1cb2fd75e) | 4/4 Bild- und Funktionspaare bestanden |
| Styleguide #507 | [d783fd8d → c7f43672](https://github.com/pahlborn/bis-school-app_src/compare/d783fd8dc2ac522c26311669fd7f27032aa1b4a5...c7f43672324639a6ca18d48ff48fd72a7ef245b6) | 4/4 Bild- und Funktionspaare bestanden |

In jedem Paar sind die Original-PNGs von „Coming up“ sowie der Zeilen „Time Passes“ und „Fractions“ bytegleich. Die Vorher-/Nachher-Tafeln markieren die reguläre Freigabe mit Orange und Türkis. Sichtbarer Wortlaut, Position, Abmessungen sowie Text und vorhandene Tasten der Unterrichtsmeldung blieben je Paar unverändert.

| Artefakt | US · 390 px | US · 1024 px | DE · 390 px | DE · 1024 px |
|---|---|---|---|---|
| App | [Bildpaar](app-us-390.png) | [Bildpaar](app-us-1024.png) | [Bildpaar](app-de-390.png) | [Bildpaar](app-de-1024.png) |
| Styleguide | [Bildpaar](sg-us-390.png) | [Bildpaar](sg-us-1024.png) | [Bildpaar](sg-de-390.png) | [Bildpaar](sg-de-1024.png) |

### Zugängliche Namen

Chromium Accessibility.getFullAXTree und je Schaltfläche eingegrenzter ARIA-Auszug. Werte bei 390 und 1024 px jeweils gleich. [Browserausgaben und Messwerte](messungen.json).

| Artefakt · Sprache | Sichtbar vor und nachher | AX Time Passes · vorher → nachher | AX Fractions · vorher → nachher |
|---|---|---|---|
| App · DE | Freigeben | Freigeben → Freigeben: Time Passes | Freigeben → Freigeben: Fractions |
| App · US | Turn on | Turn on → Turn on: Time Passes | Turn on → Turn on: Fractions |
| Styleguide · DE | Freigeben | Freigeben: Time Passes → Freigeben: Time Passes | Freigeben: Fractions → Freigeben: Fractions |
| Styleguide · US | Turn on | Freigeben: Time Passes → Turn on: Time Passes | Freigeben: Fractions → Turn on: Fractions |

App nach Enter mit Fokus auf der regulären Schaltfläche. Die Quest wechselt zu den offenen Themen. Die Bestätigung enthält die Rücknahme für dieselbe Quest. Diese stellt die Sperre und die Zeile unter „Coming up“ wieder her. In der Styleguide-Vorlage wechselt der Tastenzustand nach Enter von unge­drückt auf gedrückt. Die Rücknahme setzt den Tastenzustand zurück.

### Zuordnung der Änderungen

- **BQ-417-068-D02-APP.** Ein Diff-Block in der einzigen geänderten Datei `index.html`. In `parentSubjectHTML` erhält die reguläre Freigabe in Maths den zugänglichen Namen aus der unveränderten DE-/US-Aktionsbeschriftung und `WORLDS[k].name`. Keine Änderung an den Meldeaktionen und ihren Handlern. Lokale HTML-Blobs `49022bc41f5d8e3f6d4fc6c5e319cc46284ab6a4` → `0e2785e158f8fee56f2ca49479909c86f81be0d8`. [Änderungsstelle](https://github.com/pahlborn/bis-school-app_src/blob/a5843254fd67005cf599a9a652bb73e1cb2fd75e/index.html#L6720-L6721)
- **BQ-417-068-D02-SG.** Ein Diff-Block in der einzigen geänderten Datei `Big-Quest-Styleguide-8-Doku-R07.32.html`. `lockedRow` nutzt für den Namenspräfix dieselbe Sprachwahl wie für den sichtbaren Text. Der Questname kommt weiterhin aus dem Vorlagendatensatz `q[0]`. Lokale HTML-Blobs `f913db9565d25a028be0c751bc4d31576c2455f3` → `e05b1c201018ffb63a51d048894740ed21bae7c0`. [Änderungsstelle](https://github.com/pahlborn/bis-school-app_src/blob/c7f43672324639a6ca18d48ff48fd72a7ef245b6/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.32.html#L1542)

## Entscheidungsbeleg zu den beiden zusätzlichen Tasten der Unterrichtsmeldung

US dunkel, 390 px, je Aktion frischer Zustand mit Meldung für `elapsed` (Time Passes). Gegenprobe an beiden App-Ständen. Die beiden US-390-Originalausschnitte sind jeweils bytegleich mit den vorhandenen R29-Aufnahmen. [App-Bildpaar](app-us-390.png) · [Vorlagen-Bildpaar](sg-us-390.png).

| Aktion in der App | Beobachtete Folge |
|---|---|
| „Turn on“ in der Meldung und reguläres „Turn on“ darunter | Beide geben `elapsed` über `setQuestAvailable(elapsed,true)` frei. Beide entfernen die Meldung, rufen dieselben Ereignisse für `elapsed` auf (`list_set` und `topic_resolved` mit `enable)) und zeigen dieselbe Bestätigung mit Rücknahme. Die Rücknahme sperrt die Quest wieder. Die erledigte Meldung kehrt dabei in beiden Fällen nicht zurück. |
| „Not now“ in der Meldung | Löscht die Meldung und ruft `topic_resolved` mit `notnow` auf. Time Passes bleibt gesperrt, die Freigabeliste bleibt unverändert und es erscheint keine Rücknahme. Die Kinderansicht rendert wieder „We did this at school!“ anstelle von „Asked“. |

Wenn beide Tasten innerhalb der Meldung entfielen und der untere Schalter bliebe, bliebe die Freigabe desselben Themas erreichbar. Entfallen würden der zusätzliche Freigabe-Einstieg in der Meldung und die eigenständige Möglichkeit in dieser Ansicht, die Meldung ohne Freigabe abzuräumen. Der Styleguide zeigt an dieser Stelle schon in beiden Ständen den Meldungshinweis und die reguläre Taste. Der Gegenfall ist ein Entscheidungsbeleg. [Regulärer Handler](https://github.com/pahlborn/bis-school-app_src/blob/a5843254fd67005cf599a9a652bb73e1cb2fd75e/index.html#L8458-L8466) · [Freigabe und Meldungsverarbeitung](https://github.com/pahlborn/bis-school-app_src/blob/a5843254fd67005cf599a9a652bb73e1cb2fd75e/index.html#L8526-L8545) · [Handler der Unterrichtsmeldung](https://github.com/pahlborn/bis-school-app_src/blob/a5843254fd67005cf599a9a652bb73e1cb2fd75e/index.html#L8628-L8634).

## Durchführung und Grenzen

Chromium 153.0.8010.0, Eltern → Maths → Coming up, DE/US, dunkel, 390/1024 × 900 CSS-Pixel, DPR 2, UTC 16.12.2026 12 Uhr. Isoliert mit synthetischen Konten und identischem Fall nv0 je App-Paar. Im Styleguide blieb das Elternbeispiel „Dummy“, normaler Ladezustand, konstant. Die Meldung für Time Passes datiert in beiden Artefakten auf den 26.11.2026. Die App-Messung beobachtet Aufrufe des vorhandenen Ereignishooks. Es wurde kein serverseitiges Ereignisprotokoll geprüft.

Die vier Perspektiven QP01–QP04 R01 wurden in derselben unabhängigen Prüfung angewandt. Je Perspektive 8/8 Paare bestanden, 0 fehlgeschlagen, 0 blockiert und 0 ungeprüft im beauftragten Umfang nach Berichtigung des Prüfverfahrens. Die separate US-Gegenprobe zur Unterrichtsmeldung bestand auf beiden Ständen. Keine Prüfung von Live-Synchronisation, Zurückweisung, echten Geräten, Safari, VoiceOver oder mit Familien. Keine Gesamtabnahme, Integration oder Bereitstellung.

**Erstfehler im Prüfverfahren.** Der direkte Lesezugriff auf das Ereignisprotokoll scheiterte in allen zwölf App-Sitzungen des Erstlaufs, weil `evProtokoll` im verwendeten Live-Modulsatz fehlt. Die Styleguide-Sitzungen bestanden. Für die Wiederholung wurden die Aufrufe des vorhandenen Ereignishooks beobachtet und weiterhin der sichtbare Zustand sowie lokale Quest- und Meldungsdaten geprüft. Die ursprüngliche App- und Styleguide-Quelle blieb unverändert. [Erstlauf](erstlauf.log) · [Ausschnitt aus dem Erstlauf](erstfehler-app-us-390.png) · [Wiederholung](wiederholung.log).
