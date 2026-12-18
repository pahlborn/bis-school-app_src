erledigt: Gemeinsamen Laborstand aus PR #484 (@5c6bf27, Labor wie b05d03b) selbst gebaut und bedient. Alle fünf Prüffälle sind im Kern erfüllt. Ein Rückmeldefehler beim Venn (G-1) und ein Absturz aller drei BQ-Studios (G-4, nachgetragen) stammen schon aus Teil A; ich hatte beide in #470 und #480 übersehen.
als Nächstes: Vor dem Kindtest G-1 und G-4 beheben lassen. Ein Papiertest kann sofort beginnen.
brauche von dir: nichts.

# Nachprüfung gemeinsames Lernlabor 2 (PR #484)

Prüfer: Claude-BQ, 18.12.2026. Auftrag: [auftrag-claude-lernlabor2-gemeinsam.md @5c6bf27](https://github.com/pahlborn/bis-school-app_src/blob/5c6bf27585b814099b7a68fdb5d2c33366e95184/docs/konzept/auftrag-claude-lernlabor2-gemeinsam.md). Vergleich mit meinen Berichten in [PR #480](https://github.com/pahlborn/bis-school-app_src/pull/480). Ich habe kein Urteil daraus ungeprüft übernommen: Jeder Punkt unten wurde am gemeinsamen Stand neu bedient.

**Zweckfrage:**
- Kann ein Kind die Regeln erkennen? Ja.
- Kann es ein gelöstes Beispiel von seiner Aufgabe unterscheiden? Ja.
- Kann es nach einem Fehler selbst neu vorhersagen? Ja. Abschreiben des gesehenen Ergebnisses ist nicht möglich.
- Bleiben A, B und die BQ-Originalhilfe erhalten? Ja, mit Ausnahme von G-1, einem Altfehler aus A.

## 0. Stand

| | Wert |
|---|---|
| PR | [pahlborn/bis-school-app_src#484](https://github.com/pahlborn/bis-school-app_src/pull/484), Entwurf, Kopf `5c6bf27585b814099b7a68fdb5d2c33366e95184` (vor Beginn per API festgestellt) |
| Labor | Zwischen `b05d03b8` und `5c6bf27` haben sich weder `lernlabor2.html` noch die `.mjs`-Dateien geändert, nur Belege und Texte. |
| HTML | 3.720.347 Byte, SHA256 `a09b5f8270f31c54b2f759d6ff4309bbfe02ba824934cbdadb5c39eb5d18294f`. Das ist der Auftragswert. |
| Eigener Bau | `node docs/prototypen/lernlabor2/bauen.mjs --require-all` im sauberen Arbeitsverzeichnis (Node 22.23) ergibt **byte-gleiches HTML**. `git status` danach leer. |
| Werkzeug | Chromium 158 / Playwright 1.63, `file://`, Netz gesperrt, Maus, 1280 und 390 px, DE und EN. Keine Touch-Emulation. |

## 1. Zusammenführung — **erfüllt**

- [Sicher] Ich habe die 12 Arten × 2 Beispiele automatisch abgelesen: Aufgabe, leere Prüfung, Tipps, anderes Beispiel, Lösung und Papiertext. Das Ergebnis ist **zeichengleich** mit meinem Lauf am Teil-A-Stand `47e3870`. Teil A ist also unverändert enthalten. Dazu gehören:
  - Uhr: 5:47 → 8:22
  - Wechselgeld nur aus Münzen des Satzes: 20+10+5 / 10+10+10+5
  - Diagrammlegende 2 → 6
  - Skala 25 → 75 g je Abstand
- [Sicher] Uhrziehen auf 5:47 ergibt „Deine Uhr zeigt die gesuchte Zeit.“ Der Balkenweg-Tipp lautet „Schau an die Skala …“. Bei COMPENSATE heißen beide Wege „Meine Antwort prüfen“.
- [Sicher] Ich habe in einer Sitzung gewechselt: COMPENSATE → Netz → Karten → BQ-Uhr → COMPENSATE → Geld → Netz. Jede Art zeigt ihren eigenen Tipp. Die COMPENSATE-Lösung ist vollständig. Die [Weiterleitung](https://github.com/pahlborn/bis-school-app_src/blob/b05d03b8720467cc4545e272dc95ea3cbc308be3/docs/prototypen/lernlabor2/dispatcher.mjs) legt `B.wrap(A.wrap(…))` um jede Familie. Nicht ausgewählte Arten reicht sie durch.
- [Sicher] Bei 390 px läuft keine der 12 Arten, das Netz oder die Karten über, in keinem Weg und in keinem anderen Beispiel. 0 Konsolenmeldungen außerhalb des BQ-Neuland-Falls (Abschnitt 5).

## 2. Venn — **behoben**, mit neuem Befund G-1

- [Sicher] Beide Wege, beide Beispiele, 1280/390, DE/EN ([01](belege/claude-lernlabor2-gemeinsam-nachpruefung/01-venn-kreise-390.png), [02](belege/claude-lernlabor2-gemeinsam-nachpruefung/02-venn-kreuztabelle.png)):
  - Die Kreise sind mit „gerade“ / „durch 3 teilbar“ beschriftet, im Englischen mit „even“ / „divisible by 3“.
  - Das Zeichen „∩“ kommt in der ganzen Seite nicht mehr vor.
  - Die Ablagen heißen „nur gerade“, „gerade und durch 3 teilbar“, „nur durch 3 teilbar“, „weder gerade noch durch 3 teilbar“. Tipp, Lösung und Papierauftrag verwenden dieselben Wörter.
- [Sicher] Zuordnung je Karte: 15 falsch abgelegt ergibt „Prüfe die Karte 15: Passt sie zur ersten Regel, zur zweiten, zu beiden oder zu keiner?“. Richtig ist 6 beide, 9 und 15 nur durch 3, 10 nur gerade, Zahl in der Mitte 1. Das andere Beispiel hat weiter neue Karten und andere Bereiche, gleich wie Teil A.

**G-1 · Venn: falsche Rückmeldung, wenn nur die Erklärung fehlt.** [Sicher]
- Reproduktion: Alle vier Karten richtig ablegen, „1“ eintragen, Erklärung leer lassen, „Meine Antwort prüfen“. Die Meldung lautet: „Lege jede Karte ab und ergänze die Zahl der Karten in der Mitte.“ Beides hat das Kind schon getan ([03](belege/claude-lernlabor2-gemeinsam-nachpruefung/03-venn-alles-richtig-falsche-rueckmeldung.png)).
- Bei falscher Zahl, etwa „2“, kommt derselbe Satz. Das Kind erfährt also nicht, ob die Zahl oder die Erklärung fehlt.
- Ursache: [`auswahl12.mjs` Z. 198–210](https://github.com/pahlborn/bis-school-app_src/blob/b05d03b8720467cc4545e272dc95ea3cbc308be3/docs/prototypen/lernlabor2/auswahl12.mjs#L198) ersetzt jede Rückmeldung außer „passt“ und „besprechen“ durch einen festen Satz je Art. Damit überschreibt er auch `need('explain')` und `revise()` aus [`familie-daten-logik.mjs` Z. 1493](https://github.com/pahlborn/bis-school-app_src/blob/b05d03b8720467cc4545e272dc95ea3cbc308be3/docs/prototypen/lernlabor2/familie-daten-logik.mjs#L1493).
- Mit Erklärung kommt richtig: „Die benannten Modellangaben passen. Besprecht deine Erklärung …“.
- Der Fehler steckt schon in `47e3870` (Teil A). Ich habe ihn in #470 und #480 nicht bemerkt.
- Unter den 12 Arten hat nur Venn ein Erklärfeld. Dort fällt der Fehler also auf.
- Vorschlag: Bei fehlender Erklärung „Schreibe noch einen Satz zu einer Karte.“, bei falscher Zahl „Zähle die Karten in der Mitte noch einmal.“
- Risiko im Kindtest: hoch. Genau das erfolgreiche Kind bekommt einen unpassenden Auftrag.

Hinweis, klein: In der Kreuztabelle heißen die Spalte „durch 3 teilbar: trifft nicht zu“ und die Zeile „gerade: trifft nicht zu“. „nicht durch 3 teilbar“ bzw. „ungerade“ wäre kindgerechter. Das Feld „Meine Erklärung · gemeinsam besprechen“ wirkt freiwillig, ist aber für „passt“ nötig.

## 3. Prismennetz — **behoben**

- [Sicher] Je Beispiel drei eigene Netze, genau eines passt (Beispiel 1: Netz 2, Beispiel 2: Netz 3). Ohne Wahl: „Wähle zuerst ein Netz.“ Beide Fehlergründe ausgelöst:
  - „Beide Dreiecke landen am selben Ende …“
  - „Ein Rechteckrand passt nicht zur Dreiecksseite …“
- Die Netzgeometrie ist unverändert, siehe meine Polygonprüfung in #480 ([04](belege/claude-lernlabor2-gemeinsam-nachpruefung/04-netz-eigene-wahl-richtig.png)).
- [Sicher] Die Flächen heißen jetzt A–E, die Maße stehen als „A: 3 × 4 · B: 4 × 4 · C: 5 × 4 / D und E: Dreiecksseiten 3, 4, 5“. Keine Zahl ist mehr doppelt belegt. Bei 390 px ist alles lesbar und nichts überlagert sich.
- [Sicher] Gelöstes Beispiel ([05](belege/claude-lernlabor2-gemeinsam-nachpruefung/05-netz-geloestes-beispiel-390.png)):
  - Überschrift „Gelöstes Beispiel“, Text „Dieses Netz passt zu dem Prisma mit den neuen Maßen.“
  - Andere Maße: 6/8/10, Länge 6 bzw. 5.
  - Kein Wahlauftrag, keine Netznummer, kein „.:“ mehr.
  - DE und EN gleich.
- [Sicher] Nach Öffnen und Schließen des Beispiels bleibt die eigene Wahl markiert. Die Lösung nennt „Netz 2 passt.“ bzw. „Netz 3 passt.“

## 4. Befehlsstreifen — **behoben**

Bedient: 3 Karten (1280 und 390) und 4 Karten (1280).

- [Sicher] Die Sperre hält:
  - Nach dem Lauf sind Vorhersagefelder und Karten des Versuchs gesperrt.
  - „Neue Vorhersage“ lässt alle Karten liegen. Neue Felder erscheinen erst, wenn genau eine Karte geändert ist.
  - Dieselbe Karte mit gleichem Wert neu zu legen zählt nicht als Änderung.
  - Leer oder „x“: „Trage für A und B eine ganze Zahl ein.“
  - Einen Lauf vor dem Festhalten verweigert der Weg mit „Schreibe zuerst deine Vorhersage zur geänderten Karte auf.“ ([06](belege/claude-lernlabor2-gemeinsam-nachpruefung/06-karten-lauf-ohne-festhalten.png)).
- [Sicher] Abschreiben ist nicht möglich. Jede neue Vorhersage verlangt eine weitere geänderte Karte, und die vier Kartenwerte (0, 1, 2, 3) sind verschieden. Damit ändert jede Änderung das Ergebnis. Mein Einwand vom 17.12. ist ausgeräumt.
- [Sicher] Ablauf mit zwei Fehlern und einem Treffer:
  - Versuch 1: 5/4 vorhergesagt, Ergebnis 4/3.
  - Versuch 2: 4/6 vorhergesagt, Ergebnis 4/4.
  - Versuch 3: 5/4, „Deine Vorhersage passt zu diesem Lauf.“
  - Versuch 1 und 2 bleiben mit Änderung, eigener Vorhersage und erreichtem Stand lesbar ([07](belege/claude-lernlabor2-gemeinsam-nachpruefung/07-karten-zwei-fehler-ein-treffer.png)). Nach einem Wegwechsel zur Takttabelle und zurück sind sie noch da.
  - „Alle Karten und Versuche zurücksetzen“ ist ein eigener, deutlich benannter Knopf.

Hinweise, klein:
- Beim aktuellen Versuch fehlt die Angabe, welche Karte geändert wurde. Nur frühere Versuche zeigen sie.
- „Probiere es mit einer anderen Karte.“ klingt nach Raten, gemeint ist eine neue Vorhersage.
- Mein Hinweis B-4 aus #480 gilt weiter: Die Vorhersage fragt nur Endstände ab, nicht den Takt. Er war nicht bestellt.

## 5. BQ-Spiegel — **behoben**, mit zwei kleinen Restpunkten

- [Sicher] Ich habe `guidance(q,null,false).text` aus `793b95c:index.html` Z. 2205–2245 selbst über alle 708 Spiegelbeispiele laufen lassen. Ergebnis: 708 von 708 gleich der Labortabelle. Der Hash des Fragments stimmt.
- [Sicher] Hinweis „BQ zeigt dazu zusätzlich ein Bild“:
  - Er hängt im Code an den Coach-Familien round, round-explain, benchmark, missing-part und place-value ([`bq-module.mjs` Z. 116](https://github.com/pahlborn/bis-school-app_src/blob/b05d03b8720467cc4545e272dc95ea3cbc308be3/docs/prototypen/lernlabor2/bq-module.mjs#L116)).
  - Das deckt sich mit BQ: `guidance()` liefert genau für diese Familien ein `visual`. Meine Nachrechnung zählt 53 Beispiele mit Bild und 655 ohne.
  - UI-Stichprobe, Text jeweils wortgleich, DE und EN ([08](belege/claude-lernlabor2-gemeinsam-nachpruefung/08-bq-bildhinweis.png)):
    - mit Hinweis: numberParts@1, roundThousandQ@2, benchmarkQ@0
    - ohne Hinweis: clockRead@0, subtract4Q@3, ANL_MC@2
- [Sicher] `graphs:bank:COMPLETE_MC`: Der Verweis „Andere Bedienwege: Ein Balkendiagramm bauen“ führt zu G3-DATA-BAR-BUILD. Nach Rückkehr zu Beispiel 2 ist die gewählte Antwort noch markiert.

**G-2 · Der Diagramm-Verweis steht bei allen sechs Beispielen der Gruppe.** [Sicher] Er erscheint auch unter „Which hypothesis is the most specific?“ oder „You finished 5 of 6 questions …“. Fachlich passt er nur zu Beispiel 2 („bars but no names“). Für ein Kind wirkt das wie ein Fehler. Diesen Verweis hatte ich selbst vorgeschlagen; die gruppenweise Zuordnung ist die Nebenwirkung davon. Vorschlag: Verweis nur je Beispiel, oder bei dieser gemischten Gruppe weglassen. Risiko: gering.

**G-3 · Kein Rückweg nach dem Verweis.** [Sicher] Nach dem Sprung gibt es keinen Knopf zurück zur BQ-Aufgabe. Ist noch Text im Suchfeld, zeigt die Auswahl „Keine Aufgabe passt zur Auswahl …“, während schon die neue Aufgabe zu sehen ist. Risiko: gering. Für den Kindtest sollte der Erwachsene den Rückweg zeigen.

**Die drei alten Uhrgrafiken.** [Sicher] Sie verhalten sich gleich wie am Basisstand `be4a9cb`: gleicher Ablauf, gleiche Zahl und gleicher Wortlaut der Meldungen `<svg> attribute width/height: Expected length, "undefined"`. Ursache bleibt BQ main: `src/module/neuland-grundlage.mjs` Z. 65 ruft `clockSVG(h, m)` ohne Größe auf. Das gemeinsame Labor ist daran unbeteiligt. Der Punkt gehört in `fehler-backlog.md` (deine Entscheidung). Eine Aussage „alle Konsolen fehlerfrei“ bleibt unzulässig.

## 5a. Nachtrag G-4 · Die drei BQ-Studios lassen sich nicht öffnen — **offen** (am selben Tag ergänzt)

[Sicher] Das habe ich erst bei der Gestaltungsarbeit bemerkt ([pahlborn/bis-school-app_src#491](https://github.com/pahlborn/bis-school-app_src/pull/491)), nicht im ursprünglichen Prüflauf.
- Am Stand 5c6bf27 wirft die Seite beim Auswählen von `BQ-STUDIO:read`, `:grow` oder `:stage` den Fehler `TypeError: R.prompt is not a function`. Die Anzeige bleibt dann auf der vorigen Aufgabe stehen.
- Ursache: `auswahl12.mjs` Z. 280 ruft `R.prompt(t)` ohne `?.` auf, und der BQ-Renderer hat keine Funktion `prompt`.
- Seit wann: Der Fehler steckt in Teil A (`47e3870`). An `be4a9cb` und `bb8966e` öffnen alle drei Studios.
- Fix: eine Zeile, `R.prompt?.(t)`.
- Risiko im Kindtest: hoch, falls Studios gezeigt werden sollen.

## 6. Nicht geprüft

- iPad, Touch, Safari/WKWebView, Kind, Papierfalten, Ausdruck, Lernwirkung: NOT_TESTED.
- Englisch nur stichprobenhaft: Venn, Netz, BQ-Hinweise. Die übrigen G3-Arten des Spiegels nicht erneut bedient.
- Atlas' Läufe und Belege nur als Gegenbelege gelesen, nicht wiederholt.
- BQ selbst nicht ausgeführt.

## 7. Empfehlung für Papier- und Kindtest

1. **Papiertest: sofort möglich.** Die Papieraufträge der 12 Arten, des Netzes und der Karten sind vollständig. Kein Befund betrifft sie.
2. **Kindtest am iPad: erst nach G-1 und G-4.** Die Venn-Rückmeldung ist eine Zeile Logik. Danach Venn nur kurz nachprüfen, kein neuer Gesamtlauf.
3. **G-2 und G-3 können warten.** Im Kindtest den BQ-Spiegel mit Begleitung zeigen, nicht allein.
4. **Für den Kindtest beobachten:**
   - Findet das Kind am Netz den Unterschied zwischen Netz 1 und 2 ohne Text?
   - Versteht es „Neue Vorhersage“ als neuen Versuch?
   - Nutzt es beim Uhrziehen den Minuten- oder den Stundenzeiger?
5. Merge nur mit deinem Ja zu genau PR #484.
