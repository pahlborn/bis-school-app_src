## Nova · Gestaltungsprüfung zu BQ-UI-009 · 15. Dezember 2026

**Kein offener Gestaltungsbefund in den geprüften Ansichten.** Die drei Korrekturen am ersten Entwicklungsstand sind in der Bildserie von `745b8ccd` nachgewiesen. Die unabhängige Abnahme durch Atlas0-BQ steht aus.

### Grundlage und Umfang

Maßgeblich ist der vollständige [Styleguide 8 E3 bei 7d766684](https://github.com/pahlborn/bis-school-app_src/blob/7d7666847e64fd4f66c3a56de94ac0d3755602b4/docs/styleguide/stand-8/Big-Quest-Styleguide-8-E3.html) mit der Voreinstellung „Auswahl Peter“. Nova hat die Referenz ausgeführt und mit den synthetischen App-Aufnahmen und Messungen von Sentinel verglichen. 24 Kombinationen aus DE und EN-US, 390/820/1280 px, hell/dunkel und 16/24 px Grundschrift. Chromium 141.0.7390.37 mit Playwright 1.56.1, lokal und ohne Instanzzugriff.

- Vorher `d7643938` mit acht Ansichten je Kombination, insgesamt 192 Aufnahmen.
- Nachher `745b8ccd7c8e48623c788edf8e9d2136b342cad5` mit 19 Ansichten je Kombination, insgesamt 456 Aufnahmen und 456 zugeordneten E3-Referenzbildern.
- Prüfsummen aller zugeordneten Bilder abgeglichen, Messwerte aller Kombinationen ausgewertet und ausgewählte Ansichten visuell kontrolliert. E3 behält in den Einstellungsbeispielen auch nach dem Sprachwechsel deutsche Texte. Für EN-US wurden Aufbau, Umbruch und Rückziele mit den tatsächlichen App-Texten geprüft. Die unterschiedlichen Seitenrahmen von App und Vorschau wurden berücksichtigt.

### Ergebnis und Nachprüfung

| Bereich | Ergebnis |
| --- | --- |
| Menü und Seiten 21, 7, 6 | Drei eigenständige Einstiege vor den bisherigen weiteren Menüpunkten. Bei 390 px und großer Schrift bleiben „Hilfe“ und „Abmelden“ jeweils ungeteilt. Profil und Kind haben je eine abgesetzte Löschkarte am Ende. |
| Zeilen und Abstände | 120 Menüeinträge und 480 Einstellungszeilen füllen die verfügbare Breite. Die zuvor verkürzten Trennlinien und versetzten Pfeile sind korrigiert. „Extras“ misst bei 390 px jetzt 324 statt 87 px. Menüabstand 6 px, Karten- und Zeilenabstand 12 px. 1.056 Karten einschließlich Kopfzeilen entsprechen den geprüften Rahmen-, Radius- und Innenabstandswerten. |
| Geräte | Eigener Zugang und beide Kinder in getrennten Gruppen. Hinweise unmittelbar bei der Verwaltung und beim Verbinden. 96 Gerätezeilen mit 10 px vertikalem Innenabstand. |
| Kinderbereich und Rückwege | 432 Überschriften und Rückziele geprüft. Profil und Schule führt zu den Bearbeitungswegen von Seite 8. Vor Seite 10 stehen Status, Aktion und Erklärung wieder in der E3-Reihenfolge. Seite 11 zeigt Export und Profil als sekundäre Schaltflächen, die bei Bedarf umbrechen. |

Keine abgeschnittenen Bezeichnungen und kein horizontaler Seitenüberstand in den 456 Ansichten. Die Info-Schaltfläche am Abgleich ragt 6 px in den Karteninnenrand. Bei „Pisolala stories“ in EN-US mit 390 px und 24 px Schrift ragt ihre Fläche 4 px in den Zwischenraum. Beschriftung und Schalter bleiben frei. Die App behält die Kontokennung im Elternkopf, explizite Seitentitel für Profil und Familie sowie die eigene Karte bei noch fehlenden Schulangaben.

### Gültigkeit nach den Folgeänderungen

Der [Quellvergleich bis c5e644a](https://github.com/pahlborn/bis-school-app_src/compare/745b8ccd7c8e48623c788edf8e9d2136b342cad5...c5e644a83484f742735822d67c05e4e26013c8b6) zeigt keine Änderung der vermessenen Layouts. Der neue „Erste Schritte“-Direktlink betrifft einen zusätzlichen Hilfepfad. Das reguläre Formular wurde über „Meine Familie“ geöffnet. Der zusätzliche Wiederherstellungshinweis nach einem Kindwechsel setzt eine laufende Absicherung voraus. Die entfallenen alten Familienzweige waren in der geprüften Kontofassung inaktiv. `97d5d6a` änderte ausschließlich Prüffassungen. Die Bildserie belegt den Stand `745b8ccd`. Sie enthält weder einen sichtbaren Wiederherstellungscode noch den zusätzlichen Einstieg über die Hilfe.

Weitere Browser, physische Geräte und VoiceOver wurden in diesem Abgleich nicht geprüft.

SHA-256 der lokalen App-Datei `index.html` aus dem Testbau ist `5a9b919a1dab97845e9523c0b53b90149ee55af6a0fe46c1877b43352b23016a`. Das Sentinel-Protokoll hat die Prüfsumme `65beb7f191b22f2ad02cc04b03cb07b1c26a9acc216a14d804e2bb7ed206d5b7`, der Nova-Vergleich `b77c2967928ebd516a5b32e7f1a00a9cf2a3d3175bb7ccb3423e23b1173d36a8`.
