# 04.1 · Lokale CSS-Gegenprobe für Atlas0-BQ

[DE und US, je 320 px und 150 %](04.1-Probe.png) · [Unveränderte Stände](../04.1-Bestand.png)

Zuordnungsproblem bei der 6 in 4.605. Im isolierten Browser wurde bei genau einer geprüften Stellenwerttafel der horizontale Innenabstand aller acht Zellen verkleinert. Nur die vier numerischen Kopfzellen erhielten white-space nowrap. Die Darstellung wurde jeweils zurückgesetzt und erneut vermessen. Sämtliche Eingaben entsprechen D2. App-Datei und Prüfstand vor und nach dem Versuch identisch, siehe run.json. Keine Änderung im Produkt.

- 18.12.2026, 10:36:22 bis 10:37:22 UTC. DE/US, hell/dunkel, 100 und 150 %, 320, 330, 340, 350, 360, 375, 390, 820 und 1280 px. Je Variante 72 Kombinationen.
- Bei 10 px je Seite im Original brechen drei Köpfe bei 150 % und 320, 330 sowie 340 px um. 12/72 Fälle. Bei allen getesteten größeren Breiten und bei 100 % ungeteilt.
- Bei 6, 4, 3, 2, 1 und 0 px je Seite erscheinen alle Zahlen in einer Zeile. Keine horizontale Überschreitung gemessen. 6 px reichen in dieser Umgebung. Das Bild zeigt 4 px. Die Tabelle ist bei 320/150 % 196 px breit und sinkt von 146,61 auf 111,58 px Höhe.
- Der Text rückt näher an den Zellrand. Der geringste gemessene Abstand sinkt von 11 auf 7,67 px bei 6 px bzw. 6,72 px bei 4 px. Bei 0 px bleiben nur 4,13 px. Auch auf breiten Geräten änderte eine pauschale Reduktion die Zellaufteilung. Eine spätere Änderung sollte auf die schmale Tafel begrenzt bleiben. Bei noch schmaleren Flächen, anderen Schriftarten oder höherer Vergrößerung kann erzwungene Einzeiligkeit Überlauf verursachen. Die beiden CSS-Eingriffe wurden zusammen erprobt, ihre Einzelwirkung bleibt offen.
