# Auftrag an Atlas 2: Big Quest Styleguide, Lieferung 5 · Stand und Umsetzungsstatus

**Status: von Peter am 07.12.2026 zur Umsetzung freigegeben.**

Zweck: Der Styleguide zeigt den geplanten Stand und ist der App damit absichtlich voraus. Heute steht nirgends, auf welchem Stand er ist und welche Seiten die App schon so umsetzt. Lieferung 5 macht beides sichtbar. Peter hat das am 07.12.2026 beschlossen.

Grundlagen:
- Styleguide nach Lieferung 4 (PR #390). **Beginn erst, wenn PR #390 gemergt ist.**
- `docs/konzept/auftrag-atlas-styleguide-lieferung1.md` bis `…-lieferung4.md`: Alle Grundregeln gelten weiter.

## Grundregeln dieser Lieferung

1. **Nur Rahmen, kein App-Inhalt.** Die Stand-Zeile und die Schilder gehören zum Styleguide-Rahmen (Hauptseite, Seitenkopf, „Alle Seiten“). Sie stehen nicht in der BQ-Vorschau und werden nicht gebaut.
2. **Keine Änderung an Seiteninhalten.** Texte, Zustände und Gestaltung der Seiten 1–18 bleiben wie nach Lieferung 4.
3. **Gestaltung aus `bausteine.css`.** Für die Schilder ein vorhandener Schild-Baustein; kein neues Gestaltungselement.
4. **Eine Quelle.** Stand und Status stehen in genau einer Datei (z. B. `styleguide/stand.js`). Hauptseite, Seitenkopf und „Alle Seiten“ lesen nur daraus.

## A · Stand-Zeile

Oben auf der Hauptseite und im Kopf jeder Seite eine Zeile:

„Styleguide Stand [N] · [TT.MM.JJJJ] · Grundlage App [Version]“

- **[N]:** Nummer der letzten gemergten Lieferung. Nach dieser Lieferung: 5.
- **[TT.MM.JJJJ]:** Datum dieser Lieferung.
- **[Version]:** App-Version, gegen die der Inhalt zuletzt abgeglichen wurde. Heute: 0.165.2 (Inhaltsabgleich 05.12.2026).

## B · Umsetzungsstatus je Seite

Jede Seite 1–18 trägt genau ein Schild, im Seitenkopf und in „Alle Seiten“:

| Schild | Bedeutung |
|---|---|
| „In der App umgesetzt · V [Version]“ | Claude hat bestätigt, dass die App diese Seite so zeigt. |
| „Geplant · noch nicht vollständig in der App“ | Die App zeigt diese Seite noch nicht oder nur teilweise so. |
| „Noch nicht mit der App abgeglichen“ | Für diese Seite gibt es keinen Inhaltsabgleich. |

Anfangswerte (von Claude festgelegt):
- **Seiten 1–11, 14, 16, 17, 18:** „Geplant · noch nicht vollständig in der App“. Lieferung 4 hat diese Seiten ergänzt; die App gleicht Atlas 1 erst nach Peters Abstimmung an.
- **Seiten 12, 13, 15 (Kinderbereich):** „Noch nicht mit der App abgeglichen“. Der Inhaltsabgleich vom 05.12. umfasst nur den Elternbereich.

**Wer den Status ändert:** Nach jeder Angleichung durch Atlas 1 bestätigt Claude je Seite, ob die App sie so zeigt. Danach stellt Atlas 2 das Schild in einem eigenen kleinen PR um. Atlas 1 ändert keine Styleguide-Dateien.

## C · README

`styleguide/README.md` bekommt einen kurzen Abschnitt „Stand und Umsetzungsstatus“ mit diesen Regeln.

## Nicht in dieser Lieferung

- Die Notiz in den Release-Notizen der App („setzt Styleguide-Stand [N] um“) gehört zur App. Sie kommt in den Auftrag an Atlas 1 zur Angleichung.
- Änderungen an Seiteninhalten, am Bedienfeld oder an den Voreinstellungen.

## Abnahme

- Stand-Zeile auf der Hauptseite und auf jeder Seite 1–18, Werte aus der einen Datei.
- Jede Seite 1–18 hat genau ein Schild mit dem Anfangswert aus B. Das Schild steht nicht in der BQ-Vorschau.
- Automatische Prüfung wie bisher: Seiten laden ohne Fehler, Tippflächen ≥ 44 × 44 px (Links im Fließtext ausgenommen), Kontrast ≥ 4,5 : 1 in „Klickdummy“ und „Auswahl Peter“, hell und dunkel. Neu: jede Seite genau ein Schild; Stand-Zeile überall gleich.
- Bildschirmfotos: Hauptseite und eine Seite je Schild, „Auswahl Peter“, hell, 390 und 1280.
- Ein PR, eigener Zweig gegen `main`, nur Dateien unter `styleguide/` und `docs/styleguide/`.
- **Reihenfolge beim Merge:** Erst prüft Claude in Peters Chat und meldet „geprüft, in Ordnung“. Eine Prüfung durch einen eigenen Prüfer von Atlas zählt dafür nicht. Danach gibt Peter das Merge-Ja. Claude stellt den geprüften Stand auf Peters private Seite.
- Bei Unklarheiten nicht raten, sondern nachfragen.
