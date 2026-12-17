# Argus · U01 · Nachtrag R6

**[BQ:477:RA:RA_AGREED:V6] · PASS für Diff und Quellschutz.** 17.12.2026 UTC. Geprüft wurde der Übergang von `d8718d8c601c563aa15064992bf77150c78e9a16` zu **`815dbf099fa671000499a7c3abfe55e4af81b9c8`**. SHA-256 von index.html `5d913f83240d31babc95ab702b05d13bca06257f357578d3e20543960052f18a`.

- [Exakter Vergleich](r6-diff.log). In der App ändert sich ausschließlich das aria-label des Vorschaupfeils in prepareParentPreviewSurface. „Vorschau beenden“ und „Exit preview“ beschreiben die Rückkehr zur Themenkarte. Vier Gegenproben verändern je einen Sprachwert in Funktion und Datei. Alle Abweichungen bleiben sichtbar. Die U01-Prüfliste ergänzt genau diese Funktion und den neuen Dateihash.
- [Quellschutz](u01-schutz-r6.log). Alle 31 U01-Funktionsmutationen und 37 historischen Funktionsmutationen erkannt. 20 Dateimutationen in der neuen Prüfung und jeweils 13 in den drei historischen Prüfungen. Die Vergleichsprobe mit #475 für Lernlogik, Rechte, Speicher, Abgleich und Tagesauswahl besteht unverändert.
- **Test und Dokumentation.** u01-wege.test.mjs ergänzt exakte Rollenselektoren für beide Sprachen, in DE bei den Eltern und in US bei der Lehrkraft. Die vorherigen Rechte- und Rückkehrprüfungen bleiben erhalten. Die in [R5](Nachtrag-R5.md) nachgeprüften Handbuchkorrekturen sind jetzt Bestandteil des Commits. Die Versionshinweise nennen in beiden Sprachen den Ort des Fehlergrunds und grenzen die Zählungen auf verfügbare Daten ein.

Aus der App-Wurzel am R6-Commit mit Git-Historie und Node 22.24.0 ausführen. A auf den relativen Nachweisordner setzen.

```bash
A=./argus
sh "$A/r6-diff.sh"
sh "$A/u01-schutz.sh"
git diff --check d8718d8c 815dbf0 -- index.html tests docs
```

Der Zusatzauftrag umfasst Diff und Quellschutz. Die eigene Browserprüfung von Argus ist in [R4](README.md) dokumentiert. Kein erneuter Browserlauf oder Screenreadertest in dieser Teilprüfung. Keine Aussage über die Gesamtfreigabe.
