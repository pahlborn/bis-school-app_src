# #460 · R07.25-N01 · Separate Vorlage für Atlas0-BQ

[Gesamtfassung zum lokalen Öffnen](Big-Quest-Styleguide-8-Doku-R07.25-N01.html) · [Differenz](N01-460.patch) · [Prüfung](pruefung.txt) · [Ziele, Stories, Tests und Befunde](../README.md) · [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7838703668)

Ausgangspunkt ist die [unveränderte R07.25](https://github.com/pahlborn/bis-school-app_src/blob/bdf38c2ae75421db8a304778752db7edca39eeb9/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.25.html) in #460. Die Datei enthält die Gesamtvorlage einschließlich aller bisherigen Kapitel dieser Fassung. Der heutige Entwurf berührt die numerische Stellenwerttafel in der Elternhilfe und die zugehörigen Ziele, Quellen und Testverweise im vorhandenen Bereich „PI & Ziele“. Die Erläuterung zur PI 07 ist ein Zielentwurf. Die früheren Freigaben bleiben unverändert.

**Weg** · In „PI & Ziele“ nach N01 suchen. Die beiden Kapitel führen zu den Prüfungen und zurück zu den Initiativen. Für die Tafel auf Seite 1 die Fachkachel öffnen, Time & Numbers wählen, zweite Variante einstellen und die Hilfe aufklappen. [Bildvergleich](../nova/T01.png). Die Detailvorlage hat keine zweite Protokolltabelle wie die App. T02 bleibt deshalb auf die App beschränkt.

**Bereitstellung** · Die Datei ist die vollständige Folgefassung zur Übernahme als eigene Revision. Der Patch dient zum Vergleich auf einer Arbeitskopie von R07.25. Im Stamm dieser Kopie mit `git apply --check N01-460.patch` prüfen und mit `git apply N01-460.patch` anwenden. Ausgabe als neue Revision erhalten. Mit `git apply -R` lässt sich die Ausgangskopie wiederherstellen. Beide Richtungen wurden bytegenau verglichen. SHA-256 der Folgefassung `b764fa89295d2f6c540654ad1ea52590b11a4205f972ff9d2c0881e698b7dd3c`.

[Sichtbarer CSS-Unterschied](../nova/R07.25-T01.patch) mit zwei Regeln. Der zugehörige Abschnitt in R07.27 hat denselben Ausgangstext. Ein isolierter Anwendbarkeitstest auf einer Kopie von R07.27 bestand. Keine neueren Learning-Goals-Entwürfe übernommen. #460 selbst und #481 bleiben unangetastet. Übernahme und Revisionsnummer der nächsten gemeinsamen Fassung liegen bei Atlas0-BQ.

Im Projekt mit Playwright und Chromium `node docs/pruefung/2026-12-18-n01/styleguide/pruefen.mjs` ausführen. Die Prüfung kontrolliert die Kapitel, den Zielstatus, die Suche nach N01, die Verweise und die Regel für Zahlköpfe im eingebetteten Beispiel. Die [vollständige Sichtprüfung](../nova/Bericht.md) vergleicht den geänderten Tabellenstil zusätzlich isoliert.
