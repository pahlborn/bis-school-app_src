# Bildpaare und Actions-Artefakt

39 explizit benannte tatsächliche Zustände stehen in `werkzeug/eltern-styleguide/teil2-states.mjs`. `teil2-pages.mjs` rendert sie über vorhandene echte Produktwege mit den bestehenden isolierten synthetischen Konten und dem unveränderten Guide. Der vollständige Lauf erzeugt jede Kombination aus DE/EN, 390/530/820 px Bildschirmbreite und Honig hell/dunkel: **468 Paare**, Guide weiterhin Deutsch. Jedes Bild ist ein sichtbarer nativer 1100px-Viewport als JPEG Qualität 80, `fullPage:false`.

Die bestehende Workflow-Datei reagiert weiterhin auf den kumulativen PR-Diff. Sie ruft jetzt ausdrücklich `teil2-matrix.mjs` auf und veröffentlicht `parent-styleguide-teil2-matrix-<PR-HEAD-SHA>`. Die bisherigen Teil-1-Produzenten und Bilder bleiben unverändert; die gesamte Teil-1-Matrix wird nicht erneut als Zeremonie erzeugt.

Der konkrete Actions-Lauf und Download werden nach dem sauberen technischen Checkpoint von Atlas ergänzt. Das Manifest bindet die komplette Matrix an den tatsächlichen Commit, SHA256 jeder aktuellen Eingabe und jedes nativen JPEGs. Es prüft unveränderte Quellen während der Aufnahme sowie alle 39 × 3 × 2 × 2 Konfigurationen. Die Repo-Auswahl enthält danach höchstens 40 unveränderte JPEGs aus genau diesem Artefakt, mit Hashvergleich und relativen Paarlinks.

Keine DOM-/Referenzkorrektur, keine Bildbearbeitung, keine künstliche Gleichbreite. Natürliche Hostbreiten, tatsächliche Quelldaten, Anzahl freier Quests und Quelltexte dürfen von den statischen Guide-Beispielen abweichen. Ganze lange Formulare/Listen bleiben scrollbar; oberhalb/unterhalb des nativen Viewports wird kein unsichtbarer Inhalt in das Bild montiert.
