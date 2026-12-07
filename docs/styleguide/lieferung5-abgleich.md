# Lieferung 5 · Stand und Umsetzungsstatus

Integrationsbasis: main `7d5c07a5ae069f3a0567e425a3768ab4c799882b` (nach #390 und #391). Auftrag von Peter am 07.12.2026 freigegeben; App-Referenz 0.165.2 aus dem Inhaltsabgleich 05.12.2026.

**Eine Quelle:** `styleguide/stand.js` enthält Standnummer, Lieferdatum, App-Grundlage, die drei Statustypen und die Zuordnung aller 18 Seiten. Die Rahmendarstellung liest ausschließlich daraus. Auf der Hauptseite steht die Stand-Zeile oben und jede gelistete Seite trägt das Schild. Im Einzelvergleich und in „Alle BQ-Seiten“ stehen die Stand-Zeile und das Schild jeweils im Seitenkopf außerhalb von `.sg-preview`. S18 bleibt entsprechend Lieferung 4 ausschließlich in der Admin-Ansicht sichtbar. Die bisherige starre Lieferungszählung im Footer entfällt, damit die Stand-Zeile die einzige aktuelle Angabe ist.

| Seiten | Status |
|---|---|
| 1–11, 14, 16–18 | Geplant · noch nicht vollständig in der App |
| 12, 13, 15 | Noch nicht mit der App abgeglichen |
| Keine | In der App umgesetzt · V [Version] (erst nach Bestätigung durch Claude) |

Die bestehenden Schild-Bausteine `bq-badge--focus-learning`, `bq-badge--not-practiced` und `bq-badge--secure` bleiben unverändert. Die App, die Inhalte der BQ-Vorschauen, Bedienfeld und Voreinstellungen sind nicht Teil dieser Lieferung. Keine Veröffentlichung.

## Bildschirmfotos

Auswahl Peter, hell, Hauptseite und je eine Seite mit einem der beiden aktuell gesetzten Schilder. Das dritte Schild ist nur für spätere Bestätigung definiert und wird bewusst nicht gezeigt.

| Darstellung | 390 px | 1280 px |
|---|---|---|
| Hauptseite | [Bild](lieferung5-bilder/hauptseite-peter-390-light.jpg) | [Bild](lieferung5-bilder/hauptseite-peter-1280-light.jpg) |
| S1 Geplant | [Bild](lieferung5-bilder/seite-1-peter-390-light.jpg) | [Bild](lieferung5-bilder/seite-1-peter-1280-light.jpg) |
| S12 Noch nicht abgeglichen | [Bild](lieferung5-bilder/seite-12-peter-390-light.jpg) | [Bild](lieferung5-bilder/seite-12-peter-1280-light.jpg) |

## Prüfung

Vier fortgeführte Regressionstests (nur Lade-Whitelist um `stand.js` ergänzt): Lieferung 1 PASS 64 Kontexte / 10.448 Control-Vorkommen; Lieferung 2 A PASS 80 / 1.960; Lieferung 2 B PASS 24 / 96, zusätzlich 20 Fließtextfälle / 52 Links; Lieferung 3 PASS 136 / 2.808, davon 120 Inline-Links. Keine Browserfehler.
- Lieferung 4 (Hauptsuite ohne neue Bilder): PASS 403 Kontexte / 10.596 Control-Vorkommen, davon 651 Inline-Links. Keine Browserfehler.
- Sentinel unabhängige Abnahme: PASS 184 gemessene vollständige Rahmenkontexte, 13.504 Control-Vorkommen (392 Prosaanker ausgenommen, 13.112 reguläre Tippflächen ≥44 × 44 px); sämtliche Textkontraste ≥4,5 : 1; keine horizontale Seitenüberbreite, JS- oder HTTP-Fehler. 144 Einzelansichten mit Umschaltern, 16 Galerieansichten, 32 Hauptseitenprüfungen, 24 Admin-Gates, 16 Bedienfeld-/Preset-Gleichheitsprüfungen. Jede Seite genau ein korrekter Status, jede Stand-Zeile identisch. Kein Status/Stand im BQ-Inhalt.
- 424 exakte `.sg-preview.outerHTML`-Vergleiche gegen die isolierte main-Basis nach #391: gleich. CSS und Inhaltsmodule bytegleich. Lediglich vom Screenshot-Mechanismus erzeugte leere Style-Attribute werden beim Vergleich normalisiert. Das dritte Schild wurde ausschließlich mit einem synthetischen Wert in einem isolierten VM-Test geprüft; im Styleguide ist es nicht gesetzt.
- Reproduzierbar: `CHROMIUM_PATH=/usr/bin/chromium node styleguide/pruefen-lieferung5.mjs --bilder`. Sechs Bildschirmfotos. Die unabhängige Prüfung ersetzt nicht Claudes Durchsicht in Peters Chat.
