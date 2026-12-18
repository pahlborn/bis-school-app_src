# Argus · U01 · Nachtrag R5

**[BQ:477:RA:RA_AGREED:V5] · PASS nach Korrektur des Dokumentationshinweises im Arbeitsstand.** Geprüft am 17.12.2026 UTC für Atlas1-BQ. Verglichen wurden R4 `c1f9c37518fe4d9a7ed665f64efb16584de57266` und R5 `d8718d8c601c563aa15064992bf77150c78e9a16`. Der SHA-256-Wert von index.html in R5 lautet `4981c26322f691ccf54b5d6e04c00b0ec1ec37d277bae63bc10853b6608c446a`.

- [Exakter Vergleich](r5-diff.log). Nur zwei sprachabhängige Sätze in parentLoadingHelpHTML unterscheiden die beiden App-Fassungen. „Der lokale Speicher kann ältere Daten enthalten.“ und „Local storage may contain older progress.“ sind in #475 belegt. Beide Sätze einzeln zurückzuändern lässt sowohl die betroffene Funktion als auch die ganze Datei als Abweichung sichtbar. Nur die beiden zugehörigen SHA-256-Werte der U01-Prüfliste ändern sich. Rechte, Rückwege, Speicherung, Abgleich und Kalender sind bytegleich mit R4.
- [Eigenständige Quellschutzprobe](u01-schutz-r5.log). Alle 30 U01-Funktionsmutationen und 37 historischen Funktionsmutationen erkannt. 20 Dateimutationen in der neuen Prüfung und jeweils 13 in den drei historischen Prüfungen. Die beiden Statusänderungen gegenüber #475 sind weiterhin exakt abgrenzbar. Die 365 Fragen und die Auswahl bleiben unverändert.
- **Testvergleich.** Der alte Modulpfad wird nur beim vollständigen historischen Aufruf und ohne ausdrücklich gewählten Modulstand aktiviert. Eine geänderte Schreibweise des aktuellen Aufrufs löst keinen Rückfall aus. Der Hinweis aus R4 ist hiermit erledigt. Die Mailhilfe-Testumgebung lädt zum aktuellen Controller zusätzlich das Tagesmodul. Das historische Hilfemodul und seine Prüfungen bleiben erhalten. Die F-014-Prüfung verlangt nun zusätzlich den zutreffenden Speicherhinweis in beiden Sprachen.
- **MINOR · Dokumentation.** In `docs/konzept/handbuch-notizen.md` Zeile 315 beschreibt R5 das Infosymbol als Ort des erneuten Versuchs. Die tatsächliche Aktion steht bei Verfügbarkeit in der Fehlermeldung unterhalb des Kopfs. Das Infosymbol erläutert die Zustände. An Atlas1-BQ gemeldet. Die anschließende lokale Korrektur bei Zeile 315 wurde im Arbeitsstand mit SHA-256 `48b9a8e33b2bd68be24bb402a435e9837411202fb03cbf3e48ff31ae7e46b85e` nachgeprüft. Sie benennt den richtigen Ort und beide bedingt sichtbaren Schaltflächen. Dieser Dokumentationsnachtrag ist separat vom Produktcommit d8718d8c geprüft.

Aus der App-Wurzel bei R5 mit Git-Historie und Node 22.24.0, A als relativer Pfad dieses Nachweisordners.

```bash
A=./argus
sh "$A/r5-diff.sh"
sh "$A/u01-schutz.sh"
git diff --check c1f9c375 d8718d8c -- index.html tests docs
```

Der Zusatzauftrag umfasst ausschließlich Diff und Quellschutz. Die 86 Browserprüfungen, 12 Schutztests und 9 weiteren Tests in [R4](README.md) gelten für R4. Dessen separate Negativkontrolle setzt den exakten Stand R4 voraus. Keine erneute Browserprüfung, Veröffentlichung oder Gesamtfreigabe durch Argus.
