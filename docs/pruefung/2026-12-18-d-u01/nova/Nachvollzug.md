# Nova · D-U01 · Prüfabläufe

Die nachfolgenden Befehle beschreiben die lokalen Einzellaufparameter. Die in der Abgabe vorliegenden Rohdaten sind die ursprünglichen Belege. Für eine erneute Ausführung werden ein leeres separates Prüfverzeichnis, die Skripte und die Verzeichnisstruktur des Auftrags mit den in Quellen.txt bezeichneten Quellen benötigt. Jeder Lauf erzeugt ein neues Verzeichnis und verweigert das Überschreiben des ersten Laufs. Die Python-Auswertung arbeitet mit den in der Abgabe vorhandenen Laufdaten. Für die Menüauswertung sind die unveränderten Belege von Sentinel zusätzlich erforderlich. Die externe Aufsicht über Kindprozesse ist kein Bestandteil der App.

## Browser und Quellen

```bash
export PATH=/workspace/work/tools/node_modules/.bin:$PATH
export PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers
export NODE_USE_ENV_PROXY=0
export npm_config_cache=/workspace/work/npm-cache
run_nova_browser() {
  python3 /workspace/work/r433/reap.py node "$@"
}
unset APP
run_nova_browser matrix.mjs vor-de-hell de light
run_nova_browser matrix.mjs vor-en-hell en light
run_nova_browser matrix2.mjs vor-de-dunkel de dark
run_nova_browser matrix2.mjs vor-en-dunkel en dark
run_nova_browser kontrollen.mjs kontrollen
run_nova_browser kontrollen2.mjs kontrollen2
run_nova_browser kontrollen3.mjs kontrollen3
run_nova_browser fotos.mjs bild-vor beide '390-32-retry'
run_nova_browser lesen.mjs lesen-vor
run_nova_browser rand.mjs rand-vor
export APP=/workspace/work/du01/probe
run_nova_browser --import ./sparse.mjs s02.mjs s02-de de
run_nova_browser --import ./sparse.mjs s02.mjs s02-en en
run_nova_browser --import ./sparse.mjs lesen.mjs lesen-s02
run_nova_browser --import ./sparse.mjs rand.mjs rand-s02
export APP=/workspace/work/du01/end
run_nova_browser s03.mjs s03-de de
run_nova_browser s03.mjs s03-en en
unset APP
```

Der erste Aufruf auf S02 endete bereits beim Laden des Testbaus. s02-de.log dokumentiert die in der Teilkopie fehlende Datei docs/lizenzen/advent-nussknacker.json. sparse.mjs vergleicht den Git-Baum docs mit der Basis und liest nur fehlende Dateien aus diesem identischen Baum. Die Prüfsumme lautet in beiden Ständen 2d55ffa6bce4007eb4c683d4eeda5be1aa80fccc. Der neue Lauf steht in s02-de-2.log. S03 enthält die benötigten Dokumente. Er läuft ohne diese Ergänzung.

basis.mjs wurde nach den ersten Basisversuchen für die Übergabe bereinigt. Der einzige Unterschied zum früheren Skript mit SHA-256 b3ab2889b35bd7725926bf391b90633ebb12d9c15acf335ff7f326307171b6ed ist die Ermittlung des synthetischen Testzugangs aus dem bereits vom projektspezifischen Testaufbau bereitgestellten Link zur Laufzeit. Kein Zugangswert ist im Paket enthalten. Die späteren Bildproben auf der Basis und die S02- und S03-Läufe verwenden diese Fassung. SHA-256 der Nutzdaten und die Bildbelege sind vergleichbar. Die tatsächlichen Browserzeitstempel in UTC stehen in den JSONL-Dateien. Die dargestellte Gerätezeit der eigenen App-Bedienungen ist davon unabhängig gesetzt.

Die Zusatzskripte css*.mjs sind isolierte Gestaltungsversuche auf der Basis. Die jeweils geprüften Regeln stehen im Kopf der eigenen lauf.jsonl. Ausschließlich matrix*, s02.mjs und s03.mjs tragen zur Hauptmatrix bei. fotos.mjs, lesen.mjs und rand.mjs ergänzen die Vorherbilder und Sonderfälle. Bei den in S03 wiederverwendeten Bildbelegen bleiben die ursprünglichen Messungen mit Stand S02 gekennzeichnet.

## Auswertungen

```bash
python3 -B Auswertung.py > Auswertung.txt
python3 -B Leseposition.py
python3 -B Menue.py > Menue.txt
python3 -B Bilder.py
python3 -B S03.py > S03.txt
python3 -B differenz.py
run_nova_browser vergleich.mjs
run_nova_browser Bildpruefung.mjs
sha256sum --quiet -c SHA256SUMS
```

Matrix.csv umfasst 2 Stände × 72 Bedienwege × 2 Infozugänge. Der Spaltenwert „vollständig“ beziehungsweise „ganz“ bezieht bei aktivem Fokus die Kontur mit ein. Bei der Basis steht für die Abgleichmaske das unkorrigierte Erstergebnis im Blatt. Die abweichende Zuordnung zu HEADER und der gesonderte Nachweis in kontrollen3 werden in Bericht.md erklärt. S03.csv enthält nur die 72 in der Nachprüfung gemessenen Pisolala-Wege. Leere Eingabefelder bezeichnen Fälle ohne zusätzliche Klickserie. Der Vergleich der Daten schließt die laufende Sequenznummer aus, da sie je synthetischer Familie neu erzeugt wird. Jeder Browserlauf prüft den Abschluss der Dienste gegen die jeweils eigene neue Folge.

Die isolierten CSS-Rohdaten sind für die Abgabe verlustfrei als CSS-Rohdaten.tar.gz verpackt. Nach dem Entpacken in ein eigenes Verzeichnis verifiziert dort sha256sum --quiet -c CSS-Rohdaten.sha256 die 249 Einzeldateien anhand der mitgelieferten Liste. Die Gesamtprüfsumme gilt für das unverändert übergebene Paket. Neu erzeugte Bild- und Protokolldateien können durch eigene Laufzeiten und Kennungen abweichen.
