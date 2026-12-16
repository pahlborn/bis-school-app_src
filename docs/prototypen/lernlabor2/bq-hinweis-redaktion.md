# BQ-Hinweise · endliche Redaktion R1

Autor: LEXA, tatsächliche neue native Codex-Instanz `/root/lexa_bq_hint_audit_20261216` · 16.12.2026. Auftrag [BQ-LL-G3-MOCK-20261216-15](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7785682638), Initiative BQ-LL-G3, Epic BQ-LL-G3-E1. Ziel **V2 unverändert**, Bezug LL2-HELP und LL2-TEXT aus [lernlabor2-grade3.md am Basiscommit](https://github.com/pahlborn/bis-school-app_src/blob/13f900b1e0d36d622b03c1b2accce6d821ca7516/docs/konzept/lernlabor2-grade3.md).

R1 ist die erste Registerrevision dieser eigenen Instanz, keine Fortsetzung oder Abnahme einer früheren LEXA-Rückgabe. Anlass: nachgewiesene Hinweise, die Lösungen als offene Hilfe zeigten. Vor Arbeit vollständig selbst gelesen: dauerhafter Auftrag einschließlich Rulebook §3, edit-with-lexa samt BQ-Profil, [ATLAS-EL R03@6b321cdf](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), BQ-Textleitlinie@793b95c und kanonisches Ziel am Basiscommit. Die lokale R03-Kopie entsprach den Git-Bytes (SHA256 `c70de58cb4895e712181923ec382df3b2786a8eb369456dfd951ebba5fbca8b2`). Tatsächlichen Start, Lesebeleg und erreichte Portionen an Atlas zurückgemeldet; kein Monitorereignis erzeugt.

## Gebundener Stand und Ergebnis

- Arbeitsbasis `13f900b1e0d36d622b03c1b2accce6d821ca7516`, eigener Branch `mock/grade3-bq-hints-review-20261216`.
- BQ-Quelle `793b95c5291056023b617595c33992253082731e`, Version `0.166.12-beta` gemäß Exportmanifest.
- Einmaliger Input `/tmp/ll2-bq-hinweis-kandidaten-r3-20261216.json`: **1.279.629 Byte**, SHA256 `711ea02fda2e02f67b32a46dac8c580b7be5207dc722620aadb19cbdad4aef78` selbst bestätigt.
- Inventur `bq-bestand-main793b95c.json`: SHA256 `2a2abf4874391739e01c3dc4823417005d9ef8049512137f0a357b37448c7c61` selbst bestätigt.
- **708 eindeutige Fälle:** 674 vorhandene Hinweise tatsächlich gelesen, 34 bereits leere Hinweise. **307 open-safe**, **401 withhold**; darin 367 gelesene vorhandene Hinweise und alle 34 Nullfälle zurückgehalten. **Rest: 0 ungelesene Fälle.**

Das [Entscheidungsregister](bq-hinweis-freigaben.json) enthält jede ID, beide unveränderten Fingerprints, Einzelentscheidung und kurzen kontextbezogenen Grund. Es enthält keine Ersatzhinweise und keine zweite Fragensammlung.

## Tatsächliche Lektüre

Die folgenden Portionen beziehen sich auf die unveränderte Reihenfolge im oben gehashten Export (Positionen ab 1). Für jeden vorhandenen Kandidaten wurden Prompt, Antwortoptionen beziehungsweise Sortierelemente/Slots, aufgelöste richtige Antwort und Hinweis zusammen gelesen. Textliche Erzählkontexte, Tabellen und Punktdarstellungen aus `visual` wurden mitgelesen. SVG-Inhalte wurden für die Lektüre kompakt ausgeblendet; eine Sichtprüfung der Bilder fand nicht statt. Metadaten und nachgelagerte Lösungserklärungen wurden nicht als zusätzliche Hinweissicherheit ausgegeben.

| Portion | Exportpositionen | Vorhandene Hinweise gelesen | open-safe | withhold | Davon null |
|---|---|---:|---:|---:|---:|
| 1 | 1–40 | 40 | 20 | 20 | 0 |
| 2 | 41–80 | 28 | 17 | 23 | 12 |
| 3 | 81–120 | 40 | 24 | 16 | 0 |
| 4 | 121–160 | 40 | 20 | 20 | 0 |
| 5 | 161–200 | 40 | 3 | 37 | 0 |
| 6 | 201–240 | 38 | 20 | 20 | 2 |
| 7 | 241–280 | 36 | 13 | 27 | 4 |
| 8 | 281–320 | 40 | 8 | 32 | 0 |
| 9 | 321–360 | 40 | 14 | 26 | 0 |
| 10 | 361–400 | 40 | 1 | 39 | 0 |
| 11 | 401–440 | 40 | 2 | 38 | 0 |
| 12 | 441–480 | 28 | 11 | 29 | 12 |
| 13 | 481–520 | 40 | 35 | 5 | 0 |
| 14 | 521–560 | 40 | 39 | 1 | 0 |
| 15 | 561–600 | 40 | 12 | 28 | 0 |
| 16 | 601–640 | 39 | 22 | 18 | 1 |
| 17 | 641–680 | 40 | 30 | 10 | 0 |
| 18 | 681–708 | 25 | 16 | 12 | 3 |

Gleiche tatsächlich gelesene Kontexte wurden mit demselben Prüfkriterium beurteilt; jede ID behält eine eigene gebundene Entscheidung. Das temporäre Leseregister diente dem Festhalten dieser redaktionellen Urteile. Es gab keinen Klassifikator, keine automatische Regex-Freigabe, keine parallele Redaktion und keine ungelesenen Einzelurteile.

## Maßstab und Grenzen

Open-safe setzt einen sinnvollen nächsten eigenen Denk- oder Verfahrensschritt voraus. Weder Zielwert, fertige Auswahl noch Synonym, semantische Lösungsparaphrase, Ausschreibung oder Zählantwort dürfen vorweggenommen sein. Gegebene Daten und Rechenschritte dürfen vorkommen. Allgemeine Definitionen wurden im konkreten Kontext beurteilt: Ein Prüfraster kann offen bleiben, während dieselbe Definition bei einer Frage nach genau diesem Begriff bereits die Lösung liefert. Ein Rechenverfahren kann bei gesuchter Zahl offen sein und bei gesuchter Operation die Antwort verraten.

Unklare Passung, widersprüchliche oder themenfremde Tipps sowie bildabhängige Fälle ohne ausreichenden Textbezug bleiben withhold. Wo ein SVG nur zusätzlich zum vollständig lesbaren Text vorkam, stützt sich open-safe ausschließlich auf diesen Text; dies ist im Fallgrund bezeichnet. Withhold behauptet keine generelle Unbrauchbarkeit des Originalhinweises, sondern enthält auch konservativ gesperrte Unsicherheit und fehlende Bildprüfung. Es wird kein neu formulierter Ersatz angeboten.

Die bekannten Gegenfälle sind zurückgehalten: `BQ:forces:foundation:GRUNDLAGE:6@0` wegen der Paraphrase von „only one thing“ und `BQ:poetry:foundation:neuland@1` wegen „three lines“ für die Antwort 3. Für Nullkandidaten gibt es keine offene Freigabe.

Strukturell kontrolliert wurden das exakte Schema, alle 708 IDs ohne Doppelung, unveränderte Frage-/Hinweisfingerprints, gültige Entscheidungswerte, Gründe und die Nullsperre. Die Fingerprints aller Exportfragen wurden mit SHA256 der UTF-8-Bytes von `JSON.stringify(question)` und die vorhandenen Hinweisfingerprints mit SHA256 des unveränderten Texts nachgerechnet. Diese Kontrollen prüfen die Registerbindung; sie ersetzen kein semantisches Urteil.

Die Rückgabe ist eine endliche semantische Redaktion für diesen Exportstand. Sie ist keine Lernwirkungsprüfung, keine allgemeine Aufgabenfreigabe, keine Übersetzungs- oder Bildabnahme und keine App-, UI-, Funktions- oder Veröffentlichungsfreigabe. Originalfragen und -antworten wurden nicht geändert oder als fachlich abgenommen erklärt. Der technische Owner bindet ausschließlich die erlaubten Fälle fail-closed an Quelle, Inventur, ID und Fingerprints; Integration und unabhängige Prüfung bleiben getrennt. Kein Produktcode, keine Shell, CI, Quelle oder Infrastruktur geändert; kein Push oder Merge. Nach dem eigenen lokalen Commit endet dieser Auftrag.
