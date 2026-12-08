# Lieferung 6 · Hinweisfarben · zweiter Nachtrag 08.12.2026

**Der unstrittige technische Teil ist umgesetzt und begrenzt geprüft. Die Abnahme bleibt blockiert:** Die warme kanonische Info-Fläche senkt den tatsächlichen äußeren Kontrast eines Evaluations-Textfelds auf **2,82498:1 statt mindestens 3:1**. Außerdem ist die Abgrenzung der kanonischen Explain-it-, Formular- und Einwilligungskästen mit ausdrücklich anderer Schriftfarbe noch offen. Daraus folgt kein vollständiges C-/C2-PASS und kein vollständiges AA-Urteil. Die vollständige Standard-CI folgt auf dem endgültigen Integrationsstand.

## Umsetzung und Quellenbindung

Der normale Merge `125c9e471c2bdd80231f7dd5c09f01d34f8cc5b9` besitzt genau die Eltern `9d60ca3c5dcd1cbe04ec6d1fc9005f0526f72294` und Main `6bad1bc1bf2ac7bdf72c4543c5db57720d61a6a5`. Kein Rebase. Alle **520 geschützten Dateien** in `styleguide/` und `docs/styleguide/` entsprechen bytegenau diesem Main. Im Feature wurden keine geschützten Dateien bearbeitet. Der bisherige [erste Nachtrag](../nachtrag-20261208/README.md) und seine Originale bleiben unverändert.

Die einzige zusätzliche Produktänderung ist die vorhandene kanonische Klasse **`bq-notice--success`** am tatsächlichen `[data-child-request-notice]` in der Elternübersicht. Einzelne und mehrere Meldungen verwenden denselben Renderer. Wortlaut, kleiner Knopf „Ansehen ›“/„View ›“, Fachziel, gespeicherte Anfragen und Berechtigungen bleiben erhalten. Tatsächliche Klicks belegen: Ansehen öffnet das Fach und löst keine Anfrage auf.

Die warmen Info-Tokens kommen ausschließlich aus dem unveränderten Main: `--bq-info: #4A3F2A`, `--bq-info-bg: #EFE5CF`, nur für Honig hell. Der nominelle Schriftkontrast ist **8,24269192:1**. Es wurden weder neue Farben noch zusätzliche Steuerelemente, Texte oder Layouts eingeführt. Die Version bleibt **0.166.0-beta**, derselbe unveröffentlichte Entwurf; englische/deutsche aktuelle Release-Hinweise und Handbuchnotizen sind ergänzt.

## Tatsächlich berechnete Farben

| Verbraucher | Honig hell: Schrift / Fläche | Dunkel: Schrift / Fläche | Ergebnis |
| --- | --- | --- | --- |
| „Neu hier?“, normaler Info-Hinweis in Zugriff & Freigaben, tatsächliche Eltern-Aufgabenvorschau, Ladehinweis | `#4A3F2A / #EFE5CF` | `#D5E0FF / #2A395A` | Kanonisches Info; Dunkel unverändert |
| Neutrales Info-Kennzeichen `.bq-badge--focus-neutral`, tatsächlich im Fach und in der Aufgabensteuerung | `#4A3F2A / #EFE5CF` | `#D5E0FF / #2A395A` | Kanonisches Info |
| Einzelne/mehrere Schulmeldungen | `#17663A / #EEF7EF` | `#B3F5CB / #173929` | Erfolg in beiden Modi |
| Tatsächlicher Sicherungstipp | `#7A4A00 / #FFF4E5` | `#FFE0A5 / #463219` | Warnung bleibt eigenständig |
| Tatsächlicher Ladefehler | `#A32C32 / #FDE8E8` | `#FFC8CC / #4B252B` | Fehler bleibt eigenständig |

Die Tests messen die tatsächlichen Kaskaden einschließlich vorhandener Knopf-/Linknachkommen. Ein gezielt eingesetzter App-Farb-Override bei unverändert richtigen Tokens wird erkannt und anschließend entfernt. Die ursprünglichen Source-/CSS-Inversen bleiben vollständig bytegebunden; nur die exakt freigegebene zusätzliche Honig-Zeile und die einzelne Erfolgsklasse werden eng zurückgerechnet. Frühere Gegenproben bleiben erhalten.

`.bq-badge--not-practiced` ist laut kanonischer Regel ein eigener Status „Noch nicht einschätzbar“ mit `--bq-muted / --bq-disabled-bg`, kein neutrales Info-Kennzeichen. Diese Quelle und ihre Semantik bleiben unverändert. Ebenso bleiben Warnungs-, Fehler-, Erfolgs-, Entwicklungs- und Lernstandsvarianten getrennt.

**Offene Schriftabgrenzung:** `.bq-explain-box` und `.bq-inset--panel` schreiben kanonisch `color: var(--bq-ink)` vor, obwohl sie `--bq-info-bg` verwenden. Tatsächlich bleiben etwa Explain-it-Frage und Einwilligungstext hell `#1B2333`; bestehende `.small.bq-muted`-Nachkommen verwenden `#4A5568`. Das widerspricht einer pauschalen Anwendung der gewünschten Info-Schrift `#4A3F2A`. Eine Entscheidung über diese Abgrenzung liegt noch nicht vor. Kein App-Override umgeht die kanonischen Regeln; dies ist keine genehmigte Ausnahme und kein PASS.

## Neuer tatsächlicher Feldkonturfehler · FAIL/OPEN

Evaluation öffnen → „Text holen“ → ursprüngliches `textarea[name="source"]` im `.bq-inset--panel`: sichtbar **234 × 88px**, **1px solid `#9C8650`**. Die unmittelbar angrenzenden Flächen wurden tatsächlich ermittelt; die Nachhermessung wurde zusätzlich unabhängig reproduziert.

| Nachbarschaft | Vorher | Nachher | Verhältnis |
| --- | --- | --- | --- |
| Innen | `#FFFCF1` | `#FFFCF1` | unverändert **3,44245694:1** |
| Außen | `#F3F6FC` | `#EFE5CF` | **3,26610472:1 → 2,82498192497:1** |

Die neue Außenfläche unterschreitet 3:1. Der frühere C2-Nachweis darf deshalb nicht auf diesen Stand übertragen werden. [Messwerte, Quellenhashes und Originalhashes](field-conflict/metadata.json), [Original vorher](field-conflict/evaluation-text-before.png), [Original nachher](field-conflict/evaluation-text-after.png). Es wurde keine vorlagenwidrige Feld- oder Palettenkorrektur vorgenommen; die Lösung benötigt eine entsprechende Quellenentscheidung.

## Originale und tatsächliche Zustände

Die tatsächliche Übersicht zeigt unverändert höchstens **zwei optionale Hinweise**. Deshalb gibt es zwei echte Anfangszustände: zuerst „Neu hier?“ + Schulmeldung; nach dem vorhandenen Klick auf „Erste Schritte“ und Rückkehr zur Übersicht Schulmeldung + berechtigter Sicherungstipp. Ein künstlicher Dreifachzustand wurde nicht gebaut. Die Sicherungsberechtigung und echte Übungsdaten entstehen durch den vollständigen ursprünglichen Acht-Fragen-Kind-Round und lokalen verschlüsselten Abgleich. Einzelne und mehrere Schulmeldungen entstehen durch die echten Kind-Knöpfe einschließlich Bestätigung und Abgleich.

**24 geprüfte Vorher-/Nachher-Paare**, jeweils 390/820px und hell/dunkel, zeigen sechs tatsächliche Szenen: Übersicht mit einzelner Meldung und „Neu hier?“, Übersicht mit Sicherungstipp, Übersicht mit mehreren Meldungen, Fach, Einstellungen mit Info sowie Explain-it zur offenen Abgrenzung. Die zusätzliche echte Eltern-Aufgabenvorschau und neutrale Info-Kennzeichen werden funktional und anhand berechneter Farben geprüft.

- [390px · hell](vergleich-390-light.md)
- [390px · dunkel](vergleich-390-dark.md)
- [820px · hell](vergleich-820-light.md)
- [820px · dunkel](vergleich-820-dark.md)
- [Ursprüngliche Capture-Metadaten](metadata.json)
- [Gesonderte Fach-Aufnahmebindung](subject-supplement/metadata.json)

Der Produkt-/Test-/Capture-Stand der ersten Aufnahmen ist **`23a5084b5411ae8684f2d0398f556820d4a12b47`**. Die erste Fachaufnahme hatte bei gleicher Geometrie zufällig unterschiedliche sichtbare Übungsstatistik (vier statt drei Aufgaben auf Klassenniveau). Diese vier ursprünglichen Paare bleiben unverändert vorhanden und werden nicht als gültiger Textvergleich ausgegeben. Ausschließlich die vier betroffenen Fachpaare wurden auf **`aade861c42c996e681ff5d6eb057f6f85872fbff`** frisch aufgenommen. Dieser Stand ändert nur drei Harnessdateien; Produkt- und kanonische CSS-Bytes bleiben gleich. Der echte Fragengenerator erhält dafür identisch `Math.random`-Seed 16608; kryptografischer Zufall bleibt unberührt. Die Textgleichheit wurde vor der erneuten Aufnahme geprüft. Alte Aufnahmen wurden nicht auf den neuen Commit umbeschriftet.

Die 24 gültigen Paare haben **0 Unterschiede an Text, Elementgeometrie, Typografie, Padding, Rahmenbreite und Radius**. Die dunklen Fach-, Einstellungs- und Explain-it-Paare sind pixelidentisch; die dunklen Übersichten ändern die ausdrücklich freigegebene Schulmeldung zu Erfolg. Alle PNGs sind unveränderte Browseroriginale. Keine Ganzboxmasken, Bildbearbeitung oder nachträgliche Retusche.

Die zusätzliche [analytische Pixelprüfung](pixel-verification.json) zählt **777.995 geänderte Pixel**. Ihr konservatives Farb-/Antialiasmodell klassifiziert **1.212 Text-Rasterpixel nicht vollständig**. Diese bleiben ausdrücklich unklassifiziert: kein vollständiger Farb-Pixel-PASS und keine ausgeblendeten Pixel. Text-/Geometrieprüfung, berechnete echte Farben, Quellenbindung und Originalvergleich sind davon getrennt. [Ausführbarer Leser](../../../../tests/lieferung6-hinweisfarben-pixel.py).

## Begrenzte Tests und verbleibende Schritte

**36 verschiedene betroffene Fälle bestanden:** 30 ursprüngliche Fälle (Advent 7, L6-Browser 7, L6-Modul 3, UI-Erhalt 1, Version 12), drei bestehende Nachtragsfälle und drei neue Hinweisfarbenfälle. Nach der alleinigen Seed-/Harnesskorrektur wurden die drei neuen Fälle erneut vollständig geprüft: **3/3 grün**. Der Standardbefehl wurde ausschließlich um eine neue Testdatei ergänzt; keine alten Kriterien oder Skips wurden gelockert. [Exakte Befehle, Zählungen und erhaltene Fehlversuche](test-results.json), [weitere Vorbereitungsgeschichte](fail-history.json).

Das ist ein begrenzter technischer Nachweis und verdeckt den tatsächlichen **C2-FAIL** sowie die **offene Schriftentscheidung** nicht. Die vollständige Standard-CI auf dem abschließenden Integrationshead steht noch aus. E1/F-007 bleibt hinsichtlich tatsächlich gespeichertem Zeitpunkt und Grund weiterhin offen. Keine Veröffentlichung und kein Merge nach Main.
