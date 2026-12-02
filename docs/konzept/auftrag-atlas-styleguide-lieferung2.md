# Auftrag an Atlas 2: Big Quest Styleguide, Lieferung 2

**Status: von Peter am 02.12.2026 zur Umsetzung freigegeben.**

Zweck: Der Styleguide soll jede Seite des Klickdummys neben ihrem Gegenstück im Big-Quest-Stil zeigen (Peter 02.12.). Lieferung 1 (PR #355, #364) hat die Seiten 1 und 4, den Bausteinkatalog und das Bedienfeld gebracht. Lieferung 2 ergänzt die übrigen Seiten. Danach hält Peter seine Auswahl endgültig fest, und die App wird auf die Bausteine umgestellt (Fahrplan, Paket S, Teil 3).

Grundlagen: dieser Auftrag, `docs/konzept/auftrag-atlas-styleguide-lieferung1.md` (alle Grundregeln gelten weiter), `docs/styleguide/bestandsaufnahme.md` (Seitenzuordnung in Abschnitt D), Klickdummy „Elternbereich Entwurf“ **Version 197** (Link bei Peter), `docs/konzept/textleitlinie.md`, Backlog-Einträge vom 02.12. zu Peters Auswahl, zum Farbmodus und zum Kopf im Elternbereich.

## Was aus Lieferung 1 gelernt ist

1. **Gleicher Inhalt wie im Klickdummy.** Jedes Element, jede Hervorhebung, jedes Schild und jeder Balken der Klickdummy-Seite erscheint auf der BQ-Seite, in derselben Anordnung. Nichts weglassen, nichts durch die Optik der heutigen App ersetzen, nichts hinzufügen, was dort nicht steht.
2. **Fairer Vergleich von Anfang an.** Klickdummy-Bild und BQ-Seite je 820 px breit, ohne Skalierung. Klickdummy-Bilder als **ganze Seite**, einschließlich aufgeklappter Bereiche, die auf der Seite offen gezeigt werden.
3. **Selbstprüfung vor der Meldung:** Klickdummy und BQ-Seite nebeneinander durchgehen und jede verbleibende Abweichung im PR auflisten, mit Grund (z. B. Mindestgröße 44 × 44).

## A · Seiten

Je Seite links der Klickdummy, rechts die BQ-Seite, mit Umschalter „Klickdummy / BQ / Beide“ wie auf Seite 1 und 4.

**Teil A, Elternbereich (zuerst):**

| Seite | Inhalt |
|---|---|
| 2 | Fachansicht Maths |
| 3 | Hilfe |
| 5 | Evaluations |
| 6 | ⚙ Einstellungen |
| 7 | Familie |
| 8 | Profil und Schule |
| 9 | Evaluation übernehmen |
| 10 | Zugriff & Freigaben |
| 11 | Sicherung & Daten |
| 14 | Weitere Zustände der Aufgabensteuerung, mit Rückfrage als eigener Fläche |

**Teil B, Kinderbereich (danach):**

| Seite | Inhalt |
|---|---|
| 12 | My badges |
| 13 | Practice your skills |
| 15 | Fachansicht Kind / Ausblick |

Teil A und Teil B kommen in **zwei getrennten PRs**. Teil B beginnt erst, wenn Teil A gemergt ist.

Texte wie im Klickdummy (Deutsch bzw. Englisch, wo der Klickdummy Englisch zeigt). Aufklappen, Umschalten und Weiterblättern funktionieren; Daten und Abgleich nicht.

## B · Bausteine

1. Bausteine, die es schon gibt, werden wiederverwendet. Fehlende Bausteine (z. B. Schritte bei „Evaluation übernehmen“, Formularzeilen, Abzeichen) kommen nach `bausteine.css` und in den Katalog, mit allen Zuständen wie in Lieferung 1.
2. Keine Gestaltung nur für eine Seite. Wo eine Seite etwas braucht, das wie ein vorhandener Baustein aussieht, wird der vorhandene verwendet.
3. Wo der Klickdummy auf zwei Seiten dasselbe Element unterschiedlich zeigt, beide Fassungen im PR benennen und nicht selbst entscheiden.

## C · Voreinstellung „Auswahl Peter“

Im Bedienfeld eine dritte Voreinstellung neben „Klickdummy“ und „App heute“: **„Auswahl Peter (02.12.)“** mit Peters bisheriger Auswahl:

- alle Werte und Varianten wie „Klickdummy“, außer:
- Schatten: dezent
- Knopf: mit Schatten
- Fachzeilen: zwei Kacheln
- Kopf im Elternbereich: Titel „Big Quest“ mit Motto über der Kopfzeile (ersetzt G.4)
- Farbmodus: folgt dem Gerät

„Klickdummy“ bleibt die Voreinstellung beim Öffnen, damit der Vergleich mit dem Klickdummy fair bleibt.

## D · Zugang für Peter

Keine Veröffentlichung. Claude stellt den Stand nach jedem Merge auf Peters private Seite auf claude.ai.

## Nicht in dieser Lieferung

- Änderungen an der App (`index.html`, `src/module/`, App-Tests, Version, Release): Teil 3, eigener Auftrag.
- Neue Varianten im Bedienfeld, die Peter nicht verlangt hat.

## Abnahme

- Seiten aus Teil A bzw. Teil B wie oben; `bausteine.css` bleibt einzige Quelle der Gestaltung.
- Bildschirmfotos im PR: jede neue Seite in „Beide“, Voreinstellung „Klickdummy“, Desktop hell; dazu jede Seite in „Auswahl Peter“, hell und dunkel, 390 und 1280.
- Liste der verbleibenden Abweichungen je Seite mit Grund.
- Automatische Prüfung wie in Lieferung 1: Seiten laden ohne Fehler, Tippflächen ≥ 44 × 44 px, Kontrast ≥ 4,5 : 1 in „Klickdummy“ und „Auswahl Peter“, hell und dunkel.
- Eigener Zweig, PR gegen `main`, nur Dateien unter `styleguide/` und `docs/styleguide/`.
- **Reihenfolge beim Merge:** Erst prüft Claude und meldet „geprüft, in Ordnung“. Danach gibt Peter das Merge-Ja.
