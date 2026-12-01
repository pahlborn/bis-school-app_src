# Big Quest · Adventsgeschichte für Atlas 1

**Auftrag für den Einbau**

Zeige in jedem der 24 Türchen des bestehenden Adventskalenders die zugehörige Folge von „Nussknacker und Mausekönig“ samt Illustration. Es ist eine zusammenhängende Geschichte. Türchen 24 enthält ihren Abschluss.

**Langfassung vom 1. Dezember 2026.** Die Folgen umfassen auf Deutsch 191–214 Wörter und sind ungefähr doppelt so lang wie in der ersten Fassung. Verwende die Texte aus diesem Paket als redaktionelle Quelle für alle 24 Tage.

## Inhalt des Pakets

| Datei | Verwendung |
| --- | --- |
| `geschichte.json` | Redaktionelle Quelle in UTF-8. `episodes` enthält die Folgen 1–24 in Reihenfolge. Jede Folge hat einen Titel und ein Array von Klartextabsätzen jeweils unter `de` und `en`. |
| `bilder/` | WebP-Bilder nach Türchennummer. `illustration.src` verweist auf die Datei, `illustration.alt.de` und `illustration.alt.en` enthalten die Bildbeschreibung. |
| `Lesefassung-DE.html` | Lesefassung zur redaktionellen Kontrolle. Lässt sich aus dem entpackten Ordner lokal öffnen. |

Die Quellenangabe steht in `credit.de` und `credit.en`. Die Bilder sind für dieses Paket mit KI erzeugt. Die Nacherzählung verwendet heutige Sprache, mildert die Verletzung und die Kampfszenen und endet mit Maries Wiedererkennen des Neffen. Die Verlobung aus der Vorlage ist für diese Kinderfassung entfallen.

## Einbau in den vorhandenen Kalender

Der geprüfte Ausgangspunkt ist `index.html` in Big Quest, Hauptzweig zum Commit `a2caa4869cb1fb1d1c8ca375fb03e68720f8fe9d`. Prüfe vor dem Einbau den aktuellen Stand. Dort erzeugt `renderAdvent()` die Türchen und `openDoor(n)` zeigt beim ersten Öffnen die Frage. Nach einer Antwort erscheint bisher ein Witz. Beim erneuten Öffnen wird dieser sofort angezeigt. [Quellstand](https://github.com/pahlborn/bis-school-app_src/blob/a2caa4869cb1fb1d1c8ca375fb03e68720f8fe9d/index.html#L3326)

- Verwende `day` und die Türchennummer als Zuordnung. Binde den Text im Kalender ein. Für die Lesesprache verwende die Kindereinstellung, die der geprüfte Stand über `contentLanguage()` als `de` oder `en` liefert. Rendere Titel, Absätze und Bildbeschreibung als Text.
- Zeige die Folge zunächst nach der bestehenden Frage, unabhängig davon, ob die Antwort richtig war. Zeige die gleiche Folge beim erneuten Öffnen direkt. Das gilt auch für ein Türchen, das vor dem Einbau geöffnet wurde. Die Geschichte ersetzt den bisherigen Kalenderwitz. Die allgemeinen Witze und Pisolala-Geschichten haben eigene Aufrufpfade.
- Nutze die bestehende Freigabe nach lokalem Datum und den vorhandenen Öffnungsstand `advent<JJJJ>`. Das vorhandene Ereignis `advent_open` gehört zum ersten Öffnen. Erneutes Lesen soll es nicht erneut auslösen.
- Der reguläre Build bündelt Module in der App und veröffentlicht nur die festgelegten Ausgabedateien. Binde die Bilder über den vorhandenen Build so ein, dass sie in der veröffentlichten Fassung samt App verfügbar sind. Die Paketpfade sind Quellpfade. Prüfe die Bilder im erzeugten Build auf echte Verfügbarkeit, auch ohne externe Bildanfrage. [Build](https://github.com/pahlborn/bis-school-app_src/blob/a2caa4869cb1fb1d1c8ca375fb03e68720f8fe9d/werkzeug/bauen.mjs#L41)

## Abnahme des Kalenderinhalts

- 24 eindeutige Folgen mit beiden Sprachen und vorhandenem Bild. Türchen 1, 12 und 24 zeigen den jeweils richtigen Titel, Text und Alternativtext.
- Erstöffnung nach richtiger und falscher Antwort sowie erneutes Öffnen zeigen dieselbe Folge. Ein vor dem Update geöffnetes Türchen lässt sich lesen. Die bestehende Datumslogik wird am 1., 24. und 25. Dezember geprüft.
- Text und Bild bleiben auf einem schmalen Telefon und auf dem Tablet im Hoch- und Querformat lesbar. Die Türchen sind per Tippen sowie per Tastatur zu bedienen. Im erzeugten Build laden alle Bilder.

[Originaltext bei Projekt Gutenberg](https://projekt-gutenberg.org/authors/eta-hoffmann/books/nussknacker-und-mausekoenig/) · [Werk und Erstdruck im Hoffmann-Portal der Staatsbibliothek zu Berlin](https://etahoffmann.staatsbibliothek-berlin.de/portfolio-item/nussknacker-und-mausekoenig/)
