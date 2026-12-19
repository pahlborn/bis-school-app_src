# LEXA · N02 R01 · Prüfnachtrag S02

**Empfang** am 18.12.2026 um 12:29:06 UTC. [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7840305101) und [fünf Regeln](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840277761) mit Rollen R01 bei a53a87970b83823be88b6f9bf255c033a8c36d72 gelesen. Drei Prüfsummen des Nachtrags bestätigt. Eigene Textmitarbeit wie in [LEXA.md](LEXA.md). Keine Selbstabnahme.

**1 · Datenstand.** [Datenstand.mjs](Datenstand.mjs) liest in jeder lokalen Ansicht die sechs Eingaben sheets, attempts, due, name, unlocked und ev vor dem Vergleich zurück. Basis und Gegenprobe verwenden dieselben Aufgaben 08.1 und 04.1, synthetische V1-Kennungen vom 18.12.2026 11:00 UTC und +1 ms, Testuhr 12:00 UTC. Jede Ansicht erfordert Tiefengleichheit und SHA-256-Gleichheit mit dem jeweiligen Fall. Die beobachteten Laufzeiten stehen getrennt als UTC in den Rohbelegen. Das PIN-Profil hat keine Serverbestätigung.

| Beleg | Commit | Laufzeit UTC | Bestätigte lokale Datenstände |
|---|---|---|---|
| [Vorher](Stand-Vorher.json) | 0950d3b49ab1875939fa012a6770863e1f69c7dc | 12:29:58–12:30:24 | 56 |
| [Nachher](Stand-Nachher.json) | 9e87bf941ae062e52b125d6fff3aebe2728bb8ae | 12:30:35–12:31:08 | 64 |

Vier Fälle je Bauart, je Fall beide Elternsprachen. Im Altstand hängt die 89 von der Reihenfolge der Blätter ab. Am Nachherstand erscheint in beiden Reihenfolgen die allgemeine Hilfe. Die neue 87 und die eindeutig zugeordnete 89 bleiben sichtbar. Im gemischten Fall stimmen Blatt 3, Dialogsprache, zugänglicher Name, Beschreibung und Fokus überein.

**2 · Phasen.** Kindliste → Elternübersicht → allgemeine oder konkrete Hilfe → Blattliste, je Sprache. Bei gemischtem Bestand zusätzlich geöffneter Dialog → Abbruch → unveränderte Auswahl. Diese lokale Prüfstrecke hat keinen Abruf. Ausstehender Abruf, Bestätigung und tatsächliche Zurückweisung einschließlich Aktionen fallen an Sentinel und Argus. Aus der Sprachprüfung folgt keine Aussage über diese Phasen.

**3 und 4 · Erstläufe und Untersuchung.**

- Z01 vor dem Nachtrag zeigte die alte 89. Im ersten Vorlauf fehlte beim Fall mit umgekehrter Reihenfolge zusätzlich Blatt 3. LEXA stellte den identischen Bestand bis auf die Reihenfolge her. Der Vorlauf wurde damals nicht separat archiviert. [Z01](Z01.json) ab 12:11:11 und die erneute kontrollierte Basisprüfung unten bestätigen den Reihenfolgeeffekt. Für die damalige Extraktion des Styleguides musste LEXA außerdem die Datenzeile genauer auswählen. Die erste Extraktion scheiterte am JSON-Anfang. Beides betraf das Prüfverfahren.
- [Z02](Z02-Auszug.json) zeigte das unklare „diesen Blättern“. [Zwei wortgleiche alte Schaltflächen](Altcode-4443.json) blieben erreichbar, sogar beide Aufgabenfragen waren identisch. Atlas1-BQ änderte Meldung und Auswahl. [Nachprüfung](Altcode-Z03.json) mit gleichen und unterschiedlichen Codes. Der [Dialogbefund](Nachtrag.md) vom 153e918f ist mit sichtbarem und zugänglichem Text auf 89899af0 geschlossen. Dort und bei neu erzeugten PDFs sind die Codes je Lauf zufällig. Nur innerhalb desselben Blatts wurde ihre Übereinstimmung geprüft.
- **S02-Prüfverfahren.** Der [erste Nachherlauf](Erstlauf-Stand.log) stoppte um 12:30:25 UTC vor der Browseröffnung. Der erwartete Stand b189a8e51f0d7e352d37032bd6920dbaf105e973 war während der Basisprüfung von 9e87bf941ae062e52b125d6fff3aebe2728bb8ae abgelöst worden. Die einzige Änderung betraf tests/ableitung-vergleich.test.mjs. LEXA verglich index.html, src, Modulwerkzeug, Testhilfen und Eingabedatei zusätzlich gegen 89899af0, ohne Änderung. Die Neuauflage prüft strikt die neue volle SHA. Der ursprüngliche Skriptstand mit alter Ziel-SHA hatte SHA-256 a0814b612c4b900193887bfca82bf7b25419694cc4c5afd1cbe533e6063fdf17.
- Der historische 13/14-Lauf bleibt ungeklärt. Die beobachteten Altbefunde belegen keine nachträgliche Ursache dieses Laufs.

**5 · Wartebedingungen.** Chromium wartet auf geladene Startseite, Sprachwechsel in der Elternansicht, geöffnete Hilfe, Blattliste und je nach Fall den eingeblendeten oder entfernten Dialog. Je Schritt höchstens 15 Sekunden ab Einrichtung der Testseite, Navigation gemäß App-Testhilfe. Keine pauschale Wartezeit. Abweichungen lösen einen Fehler aus.

Mit den beiden exakten Checkouts und installierten Testabhängigkeiten aus diesem Verzeichnis reproduzierbar.

```sh
node Datenstand.mjs "$VORHER" /tmp/LEXA-Vorher.json
node Datenstand.mjs "$NACHHER" /tmp/LEXA-Nachher.json /tmp/LEXA-Vorher.json
```
