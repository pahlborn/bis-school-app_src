# [BQ:456:D-U01:N01:RA:RA_AGREED:V1] · Leseposition am Stand #492

**PASS_WITH_NOTES ausschließlich für den [Messnachweis N01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7848859505).** PI 07 › BQ-PI07-E01 › D-US03 › LES-T01–03. Atlas1-BQ → /root/argus_d06, Eingang 18.12.2026 19:39:15 UTC. review-agent-argus mit Prüfvertrag und bq-argus QP04 R01, Skillrevision 1, Register R05, F01 und R07.30. Vorbefassung an D-06 R02, keine eigene Umsetzung an #492. Unabhängiger Quellen- und Rohdatenvergleich ohne eigenen Browserlauf.

**Revision.** Vorhandene Prüfsummen 810/810 bestätigt. Die historische Messung 512 → 555 gehört zu 0950d3b4, die 512 → 512 zu S02 06bacfa5. Entscheidend ist das jeweilige HTML, da der S02-Lauf zeitlich vor dem Lauf der Vorversion lag. Die vorhandenen S03-Prüfungen hatten andere Abläufe. S03 fe23ed11 und #492 f12f53c5f8c950f94196edbdff2444e2b3e5b872 liefern dasselbe index.html mit SHA-256 9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5. Beide neuen Erstläufe verwenden diesen Stand.

**Fallidentität.** Originale lesen.mjs, basis.mjs und s02-nav.mjs bytegleich geprüft. Sentinel begrenzt die Auswahl. Nova protokolliert ergänzend sichtbare Inhalte und Bilder. Die Aktionen und Erwartungen bleiben gleich. A → B → A, ausstehender Abgleich, vier Tab-Schritte, je nach Fall Mausrad oder Tastaturfokus, danach Bestätigung. Rekonstruierter Nutzdaten-Hash dea62178… aus einem Schulimport und 34 Antworten stimmt in allen vier Läufen überein. Je Fall 35 Einträge, 2 Bereiche, 0 Zurückweisungen, Prognose während des Abrufs abwesend, danach vorhanden. Neue IDs pro Anlage. Alle Stufen von [Nova](../nova/lesen-n01/lauf.jsonl) (52/52) und [Sentinel](../sentinel/lauf01/lauf.jsonl) (32/32) entsprechen S02 bis auf utc, seq und view.at.

| Fall bei 16 px | ScrollY ausstehend → bestätigt | Kartenanfang unverändert | Link „Rounding Road ›“ |
|---|---:|---:|---:|
| US dunkel 1280 × 900 · lesen | 512 → 512 | −19,84375 | 76,921875 → 76,921875 |
| US · eigene Bewegung | 512 → 662 → 662 | −169,84375 | −73,078125 → −73,078125 |
| US · Fokus | 512 → 512 | −19,84375 | 76,921875 → 76,921875 |
| DE hell 390 × 844 · lesen | 200 → 200 | 356,125 | 510,671875 → 490,65625 |
| DE · eigene Bewegung | 200 → 350 → 350 | 206,125 | 360,671875 → 340,65625 |
| DE · Fokus | 0 → 0 | 556,125 | 710,671875 → 690,65625 |

Karte und Link in CSS-Pixeln relativ zur Fensteroberkante nach der jeweiligen Bewegung. Beim Abrufstart in DE sinkt der Wert des Kartenanfangs bei ScrollY 0 von 597,1875 auf 556,125. Der spätere Linkversatz um −20,015625 innerhalb der Karte bestand bereits in der Vorversion. Die DE-Bilder vor Bestätigung unterscheiden sich gegenüber S02 an 17 bzw. 18 Pixeln am linken Rand, Ursache offen. Nach Bestätigung stimmen sie überein.

In US steigt beim Lesen die Scrollgrenze 1059 → 1102. Bei 662 liegt der Link bereits oberhalb des Fensters. Der teilweise sichtbare Absatz „Learning goal“ bleibt bei −40,328125, die folgende Überschrift rückt um 43,5 nach unten. In beiden Fokusfällen bleibt pGlance-round-0 einschließlich Kontur vollständig sichtbar und fokussiert, trotz neuem DOM-Knoten. Nova bestätigt zusätzlich den Anfang 0 → 0 und die jeweilige Endgrenze. Siehe [Sichtmessung](../nova/lesen-n01/sicht.jsonl).

[Abgleich](abgleich-01.log) mit [Prüfskript](pruefe.py) über die vier Rohläufe und historischen Git-Objekte, Aufruf im Argus-Ordner mit `python3 -B pruefe.py /workspace/work/du01/app`. Synthetische Daten, Chromium 141.0.7390.37, keine Aussage zu Geräten, Safari, VoiceOver oder Live-Diensten. Rückgabe an Atlas1-BQ samt DE-Restbewegung. Keine Gestaltungsentscheidung, keine Abnahme.
