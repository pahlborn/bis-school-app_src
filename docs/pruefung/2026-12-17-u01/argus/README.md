# Argus · U01 · Endnachprüfung an R4

**Aktueller Nachtrag.** [Prüfung R6 am Commit 815dbf0](Nachtrag-R6.md) nach [R5 am Commit d8718d8c](Nachtrag-R5.md). Die nachstehenden Browserbefunde und die Negativkontrolle beziehen sich auf R4.

[U01 in #477](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7806262941) · 17.12.2026 UTC · unabhängige Code- und Rechteprüfung durch Argus für Atlas1-BQ. Ausgangspunkt #475 `3967a661cf022ccc6b5e02f78a620fac4f1bfd63`. [Vorprüfung](Vorpruefung.md) und [Zwischenprüfung R3](Stand-R3.md) enthalten Quellen, angewandte Registerprofile, Gegenproben und die unveränderten Prüfgrenzen. Maßgeblich für diese erneute Prüfung ist **`c1f9c37518fe4d9a7ed665f64efb16584de57266`**, SHA-256 von index.html `944271e66c86bbedd570a79dbd8ccaffc707d0c6f7cf940ea91c534e1cc50f81`.

## Ergebnis

**[BQ:477:RA:RA_AGREED:V4] · PASS für den geprüften Teilstand.** 86/86 eigene Browserprüfungen einschließlich zehn zusätzlicher Prüfschritte zum Fristablauf bestanden. Hinzu kommen [12/12 Schutztests](guard-serie-r4.log) sowie [9/9 zusätzliche Prüfungen von Bedienwegen und Styleguide](wege-v4-r4.log). Keine unabhängige Gesamtabnahme oder Bereitstellungsentscheidung. #474 verbleibt beim zuständigen Worker und dessen Abnahme.

## Nachträgliche Abweichung bei R3

**MAJOR · bestätigt und bei R4 behoben.** Bei zwei aktiven Lernfreigaben öffnet die Lehrkraft für Alpha `#eltern/fach/maths/numbers`, startet die Vorschau, geht zurück und wieder vorwärts. In der Vorschau läuft nun Alphas Recht ab. Betas Recht gilt weiterhin. Beim Zurückkehren wechselte R3 unaufgefordert zu Beta und zeigte Betas Lernverlauf. Die bis dahin grünen Proben prüften den Widerruf auf unqualifizierter Themen-URL vor Eintritt und im laufenden Vorschauweg mit Kindkennung. Diese Kombination fehlte.

[Negativkontrolle](negativ-r4.log) mit 2/10 erwarteten Abweichungen. Die beiden Funktionen startParentPreview und applyParentRoute wurden ausschließlich im Arbeitsspeicher durch ihre Fassungen von 3bf91a5b ersetzt. Dadurch entstand exakt die index.html-Prüfsumme von R3. Die erste Protokollzeile bezeichnet die geprüften Funktionen der Negativkontrolle, die zweite den unveränderten Arbeitsstand. Beide historischen Funktionen und die frühere Datei werden vom neuen Quellschutz als abweichend erkannt. Bei gleichem Ablauf zeigt [R4](ablauf-zurueck-r4.log) in DE nach Browser-Zurück und US nach Beenden den fokussierten Sperrhinweis. Vor dem Ablauf bleibt der Rückweg zur berechtigten Vorschau intakt. Nach dem Ablauf zeigt auch erneutes Vorwärtsgehen keine Daten. Erst der ausdrückliche Aufruf für Beta zeigt dessen Lernverlauf.

## Code und Prüfkette

- Der Produktunterschied seit R3 liegt ausschließlich in den zwei oben genannten Funktionen. Der auslösende Verlaufseintrag merkt die Kindkennung. Die Rückkehr ergänzt sie ausschließlich am passenden Eintrag ohne Kindparameter und durchläuft danach die aktuelle Berechtigungsprüfung. Ein ausdrücklich benanntes Kind hat Vorrang. Die Änderung erweitert keine Freigabe und schreibt keine dauerhafte Kennung.
- [Quellvergleich](u01-schutz-r4.log) mit #475 einschließlich der zwei isolierten Statusänderungen, unveränderter Tagesauswahl sowie Lern- und Speicherfunktionen. Alle 30 U01-Funktionsmutationen und 37 historischen Funktionsmutationen bleiben jeweils sichtbar. Je 13 Dateimutationen in drei historischen Prüfungen und 20 in der neuen Prüfung. Die Mengen überschneiden sich. [12/12 Schutztests](guard-serie-r4.log). [Uhren und Tageswerte](zeit-r4.log) erneut in Berlin und New York bestanden.
- Die neue Folgeprüfung in u01-wege.test.mjs simuliert zwei Kinder, acht Bewertungen mit sechs sichtbaren Einträgen, getrennte Erstversuche und Hilfen, beide Vorschauausstiege, Blatt und die Widerrufsfälle. V4 prüft jetzt die drei freigegebenen Eigenschaften der Themenaktion gemeinsam mit 15 px, 650 und 5 px / 3 px. Die historische Testhilfe verwendet für alte Quellen ohne neue Kinderschnittstelle die Module von #475 und respektiert einen explizit gewählten historischen Modulstand. Die Erkennung anhand des Textes `canChildRead:contentCanVote` ist formatabhängig. Beim späteren Umbenennen oder Umformatieren sollte die Testhilfe mitgeprüft werden.
- **Register**. U01 · #472 236c22d5eae27daf47ad4c161163e3b600901eb1 · F-018-US02 / F-016 · Eltern und Kind · Lernsignale und Gesprächseinstieg · Argus · R02 · BQ-S01 R01 und BQ-S11 R02 · automatische Hilfe belegt keine Anforderung, offene Frage ohne Pflichtantwort · Gegenprobe automatischer Hinweis und eigene Vermutung · Argus, Codebefund aus R3 unverändert · keine Familienbeobachtungen. Keine Änderung der pädagogischen Texte in R4.

## Wiederholung

Node 22.24.0, Chromium 141.0.7390.37, vollständige Git-Historie und Projektabhängigkeiten. Aus der App-Wurzel ausführen und A auf den relativen Pfad dieses Nachweisordners setzen. Die Skripte zusammen belassen. Die eigene Negativkontrolle ist als letzter, absichtlich roter Lauf getrennt.

```bash
A=./argus
for probe in ra5 rollen ablauf ohne-kind start rueckweg blatt ablauf-zurueck zeit u01-schutz
do
  sh "$A/$probe.sh" || exit 1
done
node --test --test-concurrency=1 tests/module/{u01,i01,f017,f018,ui-011,settings}-guard.test.mjs tests/module/eltern-styleguide-teil{1,2}-guard.test.mjs
node --test --test-concurrency=1 tests/module/u01-wege.test.mjs tests/styleguide-v4.test.mjs tests/eltern-styleguide-c20.test.mjs
# Erwartet werden zwei Abweichungen bei expired-return und Exit 1.
sh "$A/negativ.sh"
```

| Browserprotokoll | Bestanden |
|---|---:|
| [RA5 · Namen, Zugriff, Wechsel und Direktwege](ra5-r4.log) | 20/20 |
| [Eltern- und Schulrolle](rollen-r4.log) | 12/12 |
| [Widerruf und Ablauf vor Eintritt](ablauf-r4.log) | 8/8 |
| [Alter Link ohne Kindkennung vor Eintritt](ohne-kind-r4.log) | 4/4 |
| [Erstanmeldung der Lehrkraft und Widerruf in der Vorschau](start-r4.log) | 12/12 |
| [Rückweg, Glance-Fokus und Speicherfelder](rueckweg-r4.log) | 12/12 |
| [Blatt für beide Kinder und Rückweg](blatt-r4.log) | 8/8 |
| [Zurück, Vorwärts und Ablauf in der Vorschau ohne Kindkennung](ablauf-zurueck-r4.log) | 10/10 |

Nur synthetische Konten und Testwerte. DE 390 × 844 mit Touch-Emulation und US 1280 × 844. Die Zeitwerte in der Sandbox sind Prüfwerte. Erneute Rechteprüfung bei der Bedienung und beim Rückweg belegt, keine Aussage zur sofortigen Fernsperre. Keine Tests an echter Hardware, kein Druck, keine eigene Gesamt-CI. Die unabhängige Abnahme des gemeinsamen Stands liegt bei Atlas0-BQ.
