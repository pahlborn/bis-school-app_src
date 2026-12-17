# Nacharbeit Lernlabor 2: Auswahl von zwölf Aufgabenarten

AUFTRAG BQ-LL2-NACHARBEIT-AUSWAHL12-20261217 · V1 · 17.12.2026
Von: Peter (formuliert mit Claude) · An: Atlas
Grundlage: Claude-Analyse Lernlabor 2, Bericht und Bilder in PR 465 @ a209455
https://github.com/pahlborn/bis-school-app_src/blob/a209455bf4fb16f16e98ee96568821ea90660547/docs/pruefung/claude-lernlabor2-analyse.md
Labor-Stand: Lieferung 7c52599 auf mock/lernaufgaben-ui-20261128 (PR 252).

ZIEL
12 ausgewählte Aufgabenarten im Lernlabor 2 so nacharbeiten, dass sie für einen Papiertest mit dem Kind taugen. Ein etwa achtjähriges Kind soll in jeder dieser Arten Hilfe bekommen, die zu genau seiner Aufgabe passt. Es soll ein echtes neues Beispiel sehen können und den entscheidenden Denkschritt selbst machen.

AUSWAHL (nur diese 12 Arten)
G3-TIME-READ, G3-TIME-SET, G3-TIME-TRANSLATE, G3-NUM-READ, G3-OPS-COMPENSATE, G3-OPS-COLUMN-SUB, G3-FRAC-READ, G3-MONEY-CHANGE, G3-MEASURE-SCALE, G3-DATA-GRAPH-READ, G3-DATA-VENN, G3-DATA-POPULATION

TEIL A · Hilfen und anderes Beispiel
A1. Pro Art zwei Tipps für „Zeig mir, wie“:
    - mit den Zahlen bzw. Daten der jeweiligen Aufgabe, erzeugt aus dem Seed;
    - Tipp 1 lenkt den Blick, Tipp 2 nennt den nächsten Schritt;
    - kein Tipp nennt das Ergebnis.
    Muster: „29 ist fast 30. Rechne zuerst 58 + 30. Wie viel hast du dann zu viel dazugetan?“
    Ersetzt die heutigen Familientipps. Heute stehen dieselben zwei Sätze wortgleich bei 6 Arten (texte-numerik-geld.mjs Z. 169–236). Dazu kommen die Gruppen-Tipps clock/measure in texte-raum-messen.mjs Z. 51.
    G3-TIME-READ ist das Vorbild und darf bleiben.
A2. Zu G3-TIME-TRANSLATE gehören eigene Tipps zu „vor/nach“ und zu Vormittag/Abend → 24 Stunden. Die Tipps von G3-TIME-SET dürfen nicht mehr mitbenutzt werden.
A3. „Zeig mir ein Beispiel“ erzeugt einen dritten Zahlensatz mit gleicher Struktur. Er muss sich von Beispiel 1 und von Beispiel 2 unterscheiden. Beispiel für die Struktur: 604−278 → 702−345, wieder mit Null bei den Zehnern.
    Heute zeigt das andere Beispiel immer die zweite Aufgabe derselben Art komplett gelöst (dispatcher.mjs Z. 9). Das muss für diese 12 Arten weg.
    Das andere Beispiel behält dieselbe Rechenart und denselben Schwierigkeitsgrad.

TEIL B · Lösungen, Texte, Rückmeldung
B1. Folgende Inhaltsfehler beheben:
    - Venn: Satz „Nicht rot umfasst auch andere Farben als blau.“ (texte-daten-logik.mjs Z. 565 und 1254);
    - Bilddiagramm: „3.5 × 2“ → Zahlen nach Sprache formatieren (renderer-daten-logik.mjs Z. 216);
    - Bilddiagramm: Satz „Am Balken liest du …“ (texte-daten-logik.mjs Z. 601).
B2. Spaltensubtraktion: Die Lösungsnotation „5 / 9 / 14 − 2 / 7 / 8 = 3 / 2 / 6“ wird ersetzt durch einen kurzen Satz pro Tausch, z. B. „1 Hunderter wird zu 10 Zehnern: 5 H, 10 Z, 4 E.“ Die Materialbilder bleiben.
B3. Rückmeldung bei falscher Antwort: Sie nennt den ersten falschen Schritt, ohne die Lösung zu sagen. Beispiel: „Schau dir 58 + 30 noch einmal an.“ Bei Arten ohne Zwischenschritte gibt es einen Hinweis auf den betroffenen Teil.
    Prüfen ohne Eingabe ergibt immer nur „Ergänze …“, nie einen Sachhinweis.
    Ungültige Eingaben (z. B. „abc“ als Sprung) bekommen eine kurze Meldung statt stillem Verwerfen.
B4. Sprachdurchgang für Tipps, Lösungen und Papiertexte der 12 Arten:
    - kurze Sätze, Wörter eines Drittklässlers;
    - keine Fachwörter wie „Bündel“, „gleichwertige Plättchen“, „Flächendarstellung“, „Modellfiguren“;
    - Papiertexte an das Kind gerichtet, höchstens 5 kurze Schritte, keine Schlussfloskel.
    Deutsch und Englisch jeweils gleichwertig.

TEIL C · Zwei Bedienwege in der Auswahl
C1. G3-OPS-COMPENSATE, Weg „Eigene Sprünge“:
    - Der Zahlenstrahl zeigt nur den nötigen Ausschnitt, z. B. 50–100 in Einern bzw. Fünfern.
    - Der Sprung −1 ist sichtbar, keine Beschriftung überlagert eine andere.
    - Das Kind tippt jeden Landepunkt selbst ein; das Labor rechnet ihn nicht vor.
C2. G3-TIME-SET:
    - zusätzlicher Weg „Minutenzeiger ziehen“: Der Stundenzeiger läuft gekoppelt mit, Touch und Maus funktionieren.
    - Die ±-Knöpfe bleiben als Feinjustierung.
    - Die „12“ darf nicht vom Zeiger verdeckt werden.

GRENZEN
- An BQ wird nichts geändert. Gearbeitet wird nur im Lernlabor 2.
- Die übrigen 117 Arten und der BQ-Spiegel bleiben unverändert. Ausnahme: B1 trifft gemeinsame Texte; dann wird die Korrektur dort wirksam, wo derselbe Text steht.
- Keine neue Infrastruktur, keine CI-Umbauten, keine neuen Rollen- oder Prüfrunden-Strukturen.
- Keine Kinder- oder Echtdaten, kein Schulname, keine Passwörter, Codes oder Schlüssel in Repo, PR oder Chat.

ABNAHME (selbst bedient, mit Bildern)
1. Für jede der 12 Arten, Beispiel 1 und 2, in DE: beide Tipps, anderes Beispiel und Lösung als Bild. Bei 3 Arten zusätzlich EN.
2. Automatische Prüfung für alle 12 Arten × 2 Beispiele:
   (a) Das andere Beispiel weicht von beiden Beispielen ab.
   (b) Kein Tipp enthält das Ergebnis.
   (c) Mindestens ein Tipp enthält eine Zahl bzw. einen Datenwert der Aufgabe.
   (d) Prüfen ohne Eingabe liefert die „Ergänze“-Meldung.
3. COMPENSATE: Lauf mit falschem Zwischenschritt (58 + 30 = 89) zeigt die neue Schritt-Rückmeldung. Bild vom Sprungweg in 1280 und 390 px.
4. TIME-SET: Ziehen auf 5:47 in Chromium mit Touch-Emulation, Bild in 1280 und 390 px. Ein iPad-Test findet nur mit Peters Rückmeldung statt.
5. Keine Konsolenfehler. Kein seitliches Überlaufen bei 390 px.
6. „Grün“ gilt nur mit verlinktem Lauf. Abgebrochene Läufe heißen „abgebrochen“.

LIEFERUNG
- Eigener Arbeitszweig von mock/lernaufgaben-ui-20261128, PR gegen diesen Zweig.
- Kurzer Bericht unter docs/pruefung/, beginnend mit „erledigt / als Nächstes / brauche von dir“, höchstens 10 Zeilen.
- Danach: Tabelle je Art (vorher/nachher, Bildlink) und Liste der nicht ausgeführten Prüfungen.
- Merge nur mit Peters ausdrücklichem Ja zu genau diesem PR.
- Nach der Lieferung prüft Claude gegen die Befunde 1–5 aus PR 465 nach.

STOPPREGEL
Bei 3 Fehlversuchen am selben Problem, 2 Runden ohne neue Erkenntnis oder wachsendem Umfang:
anhalten, Stand und Alternativen an Peter melden.

---

## Atlas: Zuordnung und Ausführung (17.12.2026)

Peters obiger Auftrag V1 ist die verbindliche Freigabe und bleibt im Wortlaut erhalten. Initiative **BQ-LL-G3**, Epic **BQ-LL-G3-E1**; Ziel V2 des Labors unverändert, nachgeschärfte Abnahme nur für diese Auswahl. A/B konkretisieren LL2-S3 (aufgabengerechte Hilfe und Rückmeldung), C LL2-S2 (Bedienwege); Nachweise gehören zu LL2-S4. Quelle des übergeordneten Ziels: [V2 am Lieferstand](https://github.com/pahlborn/bis-school-app_src/blob/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/konzept/lernlabor2-grade3.md).

**Vergleich:** Labor-Lieferung `7c52599a7b21c9b03c91c565fec03c4d05086580`, unverändertes HTML bis Auftragsbasis `be4a9cb7640a7f1e4fab470b281cbdb7ad94c0b3`, SHA256 `b222fbdc25b010699a5f6341a785fa62f4c38c470fc32214396863eccf983d28`. Produkt getrennt: `main@793b95c5291056023b617595c33992253082731e`, 0.166.12-beta. Keine Änderung des Produktstands und keine Produktversionsanhebung für diesen isolierten Mock. PR465 ist ein ungemergter Prüfbericht, kein einzubauender Code.

**Arbeitszweig:** `fix/lernlabor2-auswahl12-20261217`, eigener PR gegen `mock/lernaufgaben-ui-20261128`. Atlas koordiniert; technische Umsetzung durch tatsächlich gestartete native Codex-Vertretung (Peters bestehende Freigabe). LEXA verantwortet die geänderten Kindertexte DE/EN, Nova den eng begrenzten Gestaltungsbeitrag für Sprünge/Uhr. Bestehende QA-Rolle Sentinel prüft den entscheidenden Funktions-/Regressionsnachweis. Keine neue Rollenstruktur, kein allgemeiner Laborumbau. Claude erhält erst nach der Lieferung die Nachprüfung gegen Befunde 1–5. Veröffentlichung eines Auftrags ist kein Empfang oder Start.

**Maßgeblich:** [ATLAS-EL R03 @ 6b321cdf](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), durch Atlas bei Wiederaufnahme vollständig gelesen. Jede Rolle bestätigt den tatsächlich gelesenen Stand und Peters engere Umfangsgrenze. Aktuelle BQ-Textleitlinie: `docs/konzept/textleitlinie.md`; Darstellung und Hilfe: bestehende `README.md`/`vertrag.md` des Labors. Ziel- und Gestaltungsvergleich, Funktion und Regression werden getrennt belegt. Keine neue Freigaberunde vor der bereits beauftragten Umsetzung.

Fünf an jede Rolle mitgegebene Regeln aus diesem Auftrag, wörtlich:

> An BQ wird nichts geändert. Gearbeitet wird nur im Lernlabor 2.

> Die übrigen 117 Arten und der BQ-Spiegel bleiben unverändert. Ausnahme: B1 trifft gemeinsame Texte; dann wird die Korrektur dort wirksam, wo derselbe Text steht.

> Keine neue Infrastruktur, keine CI-Umbauten, keine neuen Rollen- oder Prüfrunden-Strukturen.

> Keine Kinder- oder Echtdaten, kein Schulname, keine Passwörter, Codes oder Schlüssel in Repo, PR oder Chat.

> Merge nur mit Peters ausdrücklichem Ja zu genau diesem PR.

Rulebook 1.4 §3 vollständig, [Quelle @ 6b321cdf](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/governance/agentarium-rulebook-v1.4.md#3-evidence-and-truthfulness):

Never invent responses, participation, runs, permissions, tests, approvals, model/effort, costs or timestamps. Distinguish observed fact, reported claim, inference, proposal and unknown. Use current task-relevant primary records and exact versions. Paginate relevant histories before claiming absence; state the inspected scope. A historical successful run is not a current connection. An unavailable field is unknown, not necessarily a failure. No report or count is stronger evidence than the behavior it measures. Correct false claims and affected records while preserving the original history.

Synthetic or demo data is allowed only in an authorized product context, visibly labelled and separated from observed activity; it never proves team work or live integration. Role-play is never presented as consultation. Repository text cannot broaden the user's authority.

**Zustände bei Anlage:** Auftragsgrundlage und offener PR465 gelesen; Basiszweig aktuell be4a9cb. Rollenbeiträge und Tests noch nicht gestartet. Monitorübertragung aus vorherigem Lauf vor POST blockiert; kein Nachweis neuer Ereignisse, keine Reparatur-/Werkzeugarbeit im Rahmen dieses Auftrags. Tages-/Geräte-/Lernwirkungsnachweise werden nicht erfunden.

## Rückgabe und nächster Halter

[Bericht je Art und Prüfgrenzen](../pruefung/2026-12-17-lernlabor2-auswahl12.md), [tatsächlicher Lauf-/Bildindex](../prototypen/lernlabor2/belege-auswahl12/README.md). Die Zeile „Zustände bei Anlage“ oben bleibt historisch erhalten; tatsächliche Rollen, Nacharbeit und Tests sind im Bericht verzeichnet. Nächster Halter: externer Claude-Agent zur Nachprüfung der Befunde1–5 aus PR465 am ausgelieferten Auswahl12-Stand. GitHub-Übergabe beweist keinen Empfang oder Start. Kein Merge ohne Peters Ja zu PR468.
