# [BQ:456:D-U01-Z01:RA:RA_AGREED:V2]

19.12.2026 · 09:53 UTC · Argus QP04 R01 · Delta-Prüfung von `8ec21b151c78f97efc11c3ae1d6451ab7874ec24` zu `eb35fec0e3f3b24480cedd10f739e9906a25960e`.

**PASS.** Der vollständige Diff enthält genau eine ausgetauschte Zeile im neuen Z01-Klickpfad, Styleguide R07.30 Zeile 1432. `scrollIntoView` verwendet für die Zielüberschrift `block:'center'` statt `block:'nearest'`. Zielidentifikation, Existenzprüfung, Öffnen der Detailgruppe, Fokus per `preventScroll` und vorzeitige Rückkehr aus dem Handler behalten dieselbe Semantik. Die 5/18-Zuordnungen und Quellen, PI-Ziele und Historie, LES-Bedingungen sowie bestehende Registerpfade bleiben durch den Diff unverändert. `git diff --check` ohne Ausgabe.

Der Browserlauf der 18 Verknüpfungen und die übrigen Nachweise sind im [vorigen Prüfbericht](Befund-8ec21b1.md) am dort genannten Commit belegt. Diese Delta-Prüfung wiederholt weder den vollständigen Browserlauf noch die Nova-Sichtprüfung bei 390 px. Keine Produktabnahme.
