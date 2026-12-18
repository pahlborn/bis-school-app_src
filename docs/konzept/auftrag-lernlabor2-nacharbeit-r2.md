# Lernlabor2: Nacharbeit R2, Teil A vor Teil B

AUFTRAG BQ-LL2-NACHARBEIT-R2-20261217 · V1 · 17.12.2026
Von: Peter (formuliert mit Claude) · An: Atlas
Grundlage:
- Nachprüfung Auswahl 12, PR 470 @ 7c710e3 (gilt für Lieferstand 753acd3, HTML-SHA256 a55d5559…):
  https://github.com/pahlborn/bis-school-app_src/blob/7c710e32e2ea1d1ea9facfe2fbdd07d8bc9b5a56/docs/pruefung/claude-lernlabor2-auswahl12-nachpruefung.md
- Erstanalyse Lernlabor 2, PR 465 @ a209455:
  https://github.com/pahlborn/bis-school-app_src/blob/a209455bf4fb16f16e98ee96568821ea90660547/docs/pruefung/claude-lernlabor2-analyse.md

ZIEL
Teil A macht die 12 ausgewählten Arten fertig für den Papiertest mit dem Kind.
Teil B behebt die drei offenen Punkte aus PR 465 außerhalb der Auswahl.
Teil A hat Vorrang. Teil B beginnt erst, wenn Teil A geliefert ist.

TEIL A · Rest aus PR 470 (Zweig fix/lernlabor2-auswahl12-20261217, PR 468)

A1. „Zeig mir ein Beispiel“ darf den entscheidenden Wert der eigenen Aufgabe nicht vorwegnehmen.
    Die Regeln stehen in auswahl12.mjs Z. 79–83 und werden so geändert:
    - TIME-READ, TIME-SET: Stunde UND Minuten ändern. Beispiel: 5:47 → 8:22, nicht 6:47.
    - TIME-TRANSLATE: Art bleibt gleich („vor“ bleibt „vor“, Abend bleibt Abend), aber Minutenzahl und Stunde ändern sich.
    - MEASURE-SCALE: anderer Endwert oder andere Zahl von Abständen, sodass ein Abstand einen anderen Wert hat. Der Zeiger darf nie auf derselben Stelle stehen wie in der eigenen Aufgabe.
    - DATA-VENN: neue Zahlen, die ein anderes Muster ergeben. Keine Karte darf in eigener Aufgabe und Beispiel gleichzeitig vorkommen. Heute ändert +6 weder gerade/ungerade noch „durch 3 teilbar“.
    - DATA-GRAPH-READ: andere Legende (Wert eines ganzen Bildes).
A2. Wechselgeld: Lösung und anderes Beispiel zeigen nur Münzen aus dem Münzsatz 1, 2, 5, 10, 20, 50 Cent.
    Heute gibt es „20 + 15“ (familie-numerik-geld.mjs Z. 622). Zwei verschiedene Reihen bilden, z. B. 20 + 10 + 5 und 10 + 10 + 10 + 5.
A3. Zwei Tipps zurücknehmen:
    - NUM-READ Tipp 2 → „Hörst du Zehner im Zahlwort?“
    - GRAPH-READ Tipp 1 → „Schau in die Legende: Wie viele Pflanzen zeigt ein ganzes Bild?“ Im Balkenweg sinngemäß: „Schau an die Skala: Wie viel zählt ein Abstand?“
A4. Kleinigkeiten:
    - Venn-Lösung nennt die Regeln: „nur durch 3 teilbar“ statt „Nur zweite Eigenschaft“.
    - Bilddiagramm-Lösung erwähnt den Balken nur im Balkenweg.
    - Richtige Uhr im Weg „Minutenzeiger ziehen“: ohne „Deine Erklärung …“, dort gibt es kein Erklärfeld.
    - COMPENSATE: gleiche Knopfnamen in beiden Wegen („Meine Antwort prüfen“, „Diesen Weg neu beginnen“).

ABNAHME TEIL A
1. Automatische Prüfung für alle 12 Arten × 2 Beispiele:
   (a) Der entscheidende Wert des anderen Beispiels unterscheidet sich von dem der eigenen Aufgabe:
       Minuten bei der Uhr, Wert eines Abstands bei der Waage, Region je Karte beim Venn, Legende beim Diagramm.
   (b) Keine Venn-Karte kommt doppelt vor.
   (c) Alle gezeigten Münzen gehören zum Münzsatz.
   (d) Die bisherigen Prüfungen bleiben grün: kein Ergebnis im Tipp, „Ergänze“ bei leerer Eingabe, Schritt-Rückmeldung.
2. Bilder (DE, 1280 px) vom anderen Beispiel bei TIME-SET, MEASURE-SCALE, DATA-VENN und MONEY-CHANGE, je Beispiel 1 und 2.
3. Keine Konsolenfehler. Kein seitliches Überlaufen bei 390 px.

TEIL B · Rest aus PR 465 (eigener Zweig von mock/lernaufgaben-ui-20261128, eigener PR)

B1. G3-GEO-NET (Befund 3b):
    - Das Kind wählt zwischen 2–3 Netzen. Mindestens eines lässt sich nicht zum Prisma falten.
    - Der Satz „Diese Anschlussanordnung bildet …“ erscheint erst nach dem Prüfen.
    - Beschriftungen überlagern sich nicht.
    - „Anschlussplatz“ wird durch ein Kinderwort ersetzt, z. B. „Platz 1“.
    - Danach: zwei aufgabenbezogene Tipps und ein eigenständiges anderes Beispiel, wie in Teil A.
B2. G3-CODE-CONCURRENT (Befund 3c):
    - Neuer digitaler Weg: Das Kind legt auf zwei Streifen je 3–4 Befehlskarten selbst.
    - Es lässt die beiden Streifen im gemeinsamen Takt ablaufen und vergleicht mit der Ausführung nacheinander.
    - Danach ändert es eine Karte und sagt das neue Ergebnis vorher (Ontario C3.1/C3.2).
    - Der bisherige Vorhersageweg und der Papierauftrag bleiben als Ergänzung.
    - Danach: zwei aufgabenbezogene Tipps und ein eigenständiges anderes Beispiel, wie in Teil A.
B3. BQ-Spiegel (Befund 6):
    - Wo BQ main@793b95c dem Kind einen Tipp zeigt, zeigt der Spiegel genau diesen Tipp. Vermerk: „So zeigt BQ diesen Tipp“.
    - Statt „Kein Tipp zu diesem Beispiel“ erscheint das nur noch, wo auch BQ keinen Tipp hat.
    - Jede BQ-Gruppe mit passender G3-Art bekommt einen Verweis „Andere Bedienwege: <G3-Art>“, z. B. clockRead → G3-TIME-READ.
    - Fragen und Antworten aus BQ bleiben unverändert.

ABNAHME TEIL B
1. GEO-NET und CODE-CONCURRENT: je Beispiel 1 und 2 ein Lauf mit falscher, ungültiger und richtiger Bearbeitung, mit Bildern bei 1280 und 390 px.
2. BQ-Spiegel:
   - Zählung, wie viele Fälle jetzt einen Tipp zeigen und wie viele zu Recht keinen.
   - Stichprobe von 10 Fällen, je Fall der Textvergleich mit BQ main.

GRENZEN (beide Teile)
- An BQ wird nichts geändert. Gearbeitet wird nur im Lernlabor 2.
- Teil A ändert nur die 12 Arten. Teil B ändert nur GEO-NET, CODE-CONCURRENT und den BQ-Spiegel.
- Keine neue Infrastruktur, keine CI-Umbauten, keine neuen Rollen- oder Prüfrunden-Strukturen.
- Keine Kinder- oder Echtdaten, kein Schulname, keine Passwörter, Codes oder Schlüssel in Repo, PR oder Chat.
- PR 465 und PR 470 bleiben reine Prüf-PRs. Nicht mergen, nicht ändern.

LIEFERUNG
- Teil A: neue Commits auf fix/lernlabor2-auswahl12-20261217 (PR 468).
- Teil B: neuer PR gegen mock/lernaufgaben-ui-20261128.
- Je Teil ein kurzer Bericht unter docs/pruefung/, beginnend mit „erledigt / als Nächstes / brauche von dir“, höchstens 10 Zeilen.
- Danach: Tabelle je Punkt (vorher/nachher, Bildlink) und Liste der nicht ausgeführten Prüfungen.
- „Grün“ gilt nur mit verlinktem Lauf. Abgebrochene Läufe heißen „abgebrochen“.
- iPad- und Touch-Tests nur mit Peters Rückmeldung.
- Merge nur mit Peters ausdrücklichem Ja zu genau dem jeweiligen PR.
- Nach jeder Lieferung prüft Claude nach: Teil A gegen PR 470, Teil B gegen Befund 3b, 3c und 6 aus PR 465.

STOPPREGEL
Bei 3 Fehlversuchen am selben Problem, 2 Runden ohne neue Erkenntnis oder wachsendem Umfang:
anhalten, Stand und Alternativen an Peter melden.

---

## Atlas: Zuordnung und Startbeleg

Original oben unverändert. **BQ-LL-G3 / BQ-LL-G3-E1, Ziel V2 unverändert.** Peters R2V1 genehmigt die gezielte Nacharbeit: Teil A zu LL2-S3/S2 mit QA LL2-S4; Teil B zu LL2-S2/S3 (zwei weitere Quellenarten und BQ-Spiegel), QA LL2-S4. Die Erweiterung auf Teil B stammt aus diesem Auftrag, nicht aus einer eigenen Scopeentscheidung.

**Reihenfolge verbindlich:** A liefern (Code, Nachweise, Bericht und GitHub-Übergabe), erst danach B beginnen. Lieferung ist kein Merge. A startet auf `fix/lernlabor2-auswahl12-20261217@753acd3d41e353ade79b0a581b51c56a3e524cc1` / PR468, HTML-SHA `a55d5559bed097d30dccbeeb8f6d92c5fe656f68535256ab32bc7b3618c30bb2`. B bekommt erst nach A-Lieferung einen eigenen Zweig von `mock/lernaufgaben-ui-20261128`; dessen dann tatsächlichen Kopf vor Start bestätigen. Keine A-Codekopie oder Zusammenführung ohne die jeweilige Freigabe. BQ-Bezug bleibt main793b95c/0.166.12-beta; aktueller main und Governance bei Wiederaufnahme erneut abgeglichen.

[ATLAS-EL R03 @6b321cdf](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) bei Wiederaufnahme vollständig gelesen; die eingesetzten Rollen bestätigen Quelle/Revision und Peters engere Regeln. Native Codex-Vertretung nach Peters bestehender Freigabe; Atlas koordiniert und liefert, LEXA verantwortet geänderte Kindertexte, Nova den erforderlichen begrenzten Gestaltungsbeitrag für B, Sentinel den konkreten unabhängigen Risikonachweis. Vor realem Start keine Teilnahme behaupten. Keine neue Rollen-/Prüfstruktur. Nach Lieferungen ist die externe Claude-Nachprüfung offen, bis eine echte Rückgabe vorliegt.

**Prüfvertrag aus R2:** Unterschiedliche Roh-Seeds allein genügen nicht. Minuten/Stunde, Skalenwert/Zeigerstelle, Venn-Regionen und Diagrammlegende werden eigenständig verglichen. Venn-Karten müssen disjunkt sein, Münzen gehören zum gegebenen Satz und bilden zwei wirklich verschiedene, wertgleiche Reihen. A3 nimmt den Legendenwert aus dem Tipp zurück; der frühere reine Zahlen-im-Tipp-Test wird hier durch die stärkere Prüfung des eigenen Ableseschritts ersetzt, nicht durch eine erlaubte Ergebnisnennung. Bestehende Ergebnis-/Leer-/Schrittprüfungen bleiben. iPad und Touch bleiben gemäß R2 ohne Peters Rückmeldung NOT_TESTED; neue eigene Bedienläufe verwenden Maus und echte schmale/breite Chromium-Ansichten, keine Touch-PASS-Behauptung.

**Stopps und Dokumentation:** Bei drei Fehlversuchen desselben Problems, zwei Runden ohne neue Erkenntnis oder Umfangswachstum anhalten. Frühere Berichte, Bilder und FAIL-Läufe unverändert erhalten. PR465 und PR470 werden weder gemergt noch bearbeitet, auch keine neue Übergabe dort anhängen. Liefer-/Prüfübergaben stehen jeweils im Umsetzungs-PR. Direkter Claude-Startkanal war zuletzt nicht verfügbar; eine GitHub-Übergabe ist kein Startnachweis. Keine Relay-/Monitor-/Werkzeugarbeit daraus ableiten.

Fünf geltende Regeln aus diesem Auftrag, wörtlich:

> An BQ wird nichts geändert. Gearbeitet wird nur im Lernlabor 2.

> Teil A ändert nur die 12 Arten. Teil B ändert nur GEO-NET, CODE-CONCURRENT und den BQ-Spiegel.

> Keine neue Infrastruktur, keine CI-Umbauten, keine neuen Rollen- oder Prüfrunden-Strukturen.

> PR 465 und PR 470 bleiben reine Prüf-PRs. Nicht mergen, nicht ändern.

> Merge nur mit Peters ausdrücklichem Ja zu genau dem jeweiligen PR.

Zusätzlich gilt der Datenschutz des Originalauftrags für jede Rolle. Rulebook1.4 §3 vollständig, [Quelle @6b321cdf](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/governance/agentarium-rulebook-v1.4.md#3-evidence-and-truthfulness):

Never invent responses, participation, runs, permissions, tests, approvals, model/effort, costs or timestamps. Distinguish observed fact, reported claim, inference, proposal and unknown. Use current task-relevant primary records and exact versions. Paginate relevant histories before claiming absence; state the inspected scope. A historical successful run is not a current connection. An unavailable field is unknown, not necessarily a failure. No report or count is stronger evidence than the behavior it measures. Correct false claims and affected records while preserving the original history.

Synthetic or demo data is allowed only in an authorized product context, visibly labelled and separated from observed activity; it never proves team work or live integration. Role-play is never presented as consultation. Repository text cannot broaden the user's authority.

## Teil-A-Rückgabe auf dem damaligen Einzelzweig

[Bericht mit Vorher/Nachher und offenen Prüfungen](https://github.com/pahlborn/bis-school-app_src/blob/47e38706bdb6ee552070e7ba75e400fa36aece9c/docs/pruefung/2026-12-17-lernlabor2-r2-teil-a.md), [vollständiger lokaler Lauf und Bilder](https://github.com/pahlborn/bis-school-app_src/blob/47e38706bdb6ee552070e7ba75e400fa36aece9c/docs/prototypen/lernlabor2/belege-r2-teil-a/README.md). Umsetzung27f19d6, HTML-SHA d0c926fe…ce2cb6. Teil B war vor dieser A-Lieferung nicht begonnen. Externe Nachprüfung/Startnachweis und Peters Mergeentscheidung bleiben offen.
