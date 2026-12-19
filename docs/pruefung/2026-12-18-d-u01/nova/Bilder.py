from pathlib import Path
out=['''<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BQ D-U01 · Gegenüberstellung</title>
<style>
:root{color-scheme:light dark;font:17px/1.53 system-ui,sans-serif}
body{max-width:860px;margin:24px auto 80px;padding:0 12px}
h1,h2,h3{line-height:1.2}h1{font-size:1.85rem}h2{font-size:1.45rem;border-top:2px solid currentColor;padding-top:.7em;margin-top:1.9em}
figure{margin:0}figcaption{text-align:center;font-weight:650;padding-bottom:.5rem}nav{display:flex;flex-wrap:wrap;gap:.8em}nav a{min-height:44px}
div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:1.2em auto 2.4em}
img{display:block;max-width:100%;margin:auto;box-shadow:0 0 0 1px #80808075}img.detail{width:min(190px,100%);image-rendering:pixelated}
@media(max-width:480px){div{grid-template-columns:auto}}
@media print{div,figure{break-inside:avoid}h2,h3{break-after:avoid}}
</style>
<h1>Elternbereich · Vorher und nachher</h1>
<p>Nova · BQ:456:D-U01 R01 · 18.12.2026 · PI 07 › BQ-PI07-E01 · Chromium 141 · synthetische Daten. Links die Basis 0950d3b4, rechts S02 bei 06bacfa5. Auf schmalen Bildschirmen steht die Basis oben. Ein Klick öffnet das Originalbild.</p>
<nav><a href="#de-light">DE hell</a><a href="#en-light">US hell</a><a href="#de-dark">DE dunkel</a><a href="#en-dark">US dunkel</a><a href="#rand">Fensterrand</a><a href="#lesen">Leseposition</a><a href="#menue">Menü</a><a href="Matrix.csv">Messwerte</a></nav>
<p>Die Hauptreihe zeigt 390 × 844 CSS-Pixel bei 32 px Grundschrift. Für Sonderfälle stehen die Maße am Bildpaar. Die aufgenommenen Ansichten mit aktiver Kontur stammen aus der unveränderten Anwendung des jeweiligen Stands. Bei der Vergleichsaufnahme ohne Kontur ist nur die Rahmenfarbe zur Messung transparent. Keine Bildretusche. Menüaufnahmen von Sentinel, übrige Bilder von Nova.</p>''']
def pair(title,a,b,small=False):
 out.append('<h3>'+title+'</h3><div>')
 for label,path in [('Basis · 0950d3b4',a),('S02 · 06bacfa5',b)]:
  assert Path(path).exists(),path
  out.append(f'<figure><figcaption>{label}</figcaption><a href="{path}"><img loading="lazy" class="{"detail" if small else ""}" src="{path}" alt="{title} · {label}"></a></figure>')
 out.append('</div>')
for group in ('de-light','en-light','de-dark','en-dark'):
 lang,theme=group.split('-')
 label=('Deutsch' if lang=='de' else 'Englisch (US)')+' · '+('hell' if theme=='light' else 'dunkel')
 out.append(f'<h2 id="{group}">{label}</h2><p>D-02-T01 bis T03 · Die sichtbare Kontur folgt dem Symbol. Das Bild ohne Kontur und der Zeilenumbruch bleiben gleich. D-01-T01 und T02 · Vier Tabs ab Kindwahl, Fehler beim Abruf, Umschalt+Tab bis zur Wiederholung, Enter und Bestätigung.</p>')
 for suffix,prompt in [('storycap-fokus','Pisolala mit Tastaturfokus · vergrößert'),('storycap-symbol','Pisolala ohne Kontur · vergrößert'),('Pisolala','Extras · Pisolala-Hilfe im Fokus'),('ausstehend','Datenabruf läuft · erster Themenlink'),('BQ-3001','Fehler beim Abruf · Fokus auf demselben Link'),('wiederholen','Wiederholung läuft · Arbeitsstatus im Fokus'),('bestätigt','Bestätigt · Fokusziel nach der Wiederholung')]:
  file=group+'-390-32-retry-'+suffix+'.png'
  pair(prompt,'bild-vor/'+file,'s02-'+lang+'/'+file,suffix.startswith('storycap'))
out.append('<h2 id="rand">Unterer Fensterrand · DE hell 1280 × 900 bei 32 px</h2><p>D-01-T01 · Vor dem ersten Statuswechsel nach dem vierten Tab ist die untere Kontur in beiden Versionen angeschnitten. Bei einer Fehlermeldung bleibt der Link auf S02 einschließlich der Kontur sichtbar. In der Basis verlässt er das Fenster.</p>')
for stage,prompt in [('retry-ausstehend','Vierter Tab bei laufendem Abruf'),('retry-BQ-3001','Fehler beim Abruf'),('stay-bestätigt','Gegenfall · direkter Erfolg ohne Fehler')]:
 pair(prompt,'rand-vor/'+stage+'.png','rand-s02/'+stage+'.png')
out.append('<h2 id="lesen">Leseposition · US dunkel 1280 × 900 bei 16 px</h2><p>LES-T03 · Ohne Tastaturfokus bei 512 px. Auf der Basis springt der erste Link um 43 px nach oben. Auf S02 bleibt er an Ort und Stelle.</p>')
for key,label in [('en-dark-1280-16','US dunkel 1280 × 900 bei 16 px'),('de-dark-390-32','DE dunkel 390 × 844 bei 32 px')]:
 for stage,prompt in [('vor','Abruf ausstehend'),('nach','Abruf bestätigt')]:
  file=key+'-lesen-'+stage+'.png'
  pair(label+' · '+prompt,'rand-vor/'+file,'rand-s02/'+file)
out.append('<h2 id="lesen-klein">Leseposition · DE hell 390 × 844 bei 16 px</h2><p>LES-T01 bis T03 · Ohne Tastaturfokus, bei 200 px gescrolltem Inhalt. Überschrift und Kopfzeile stehen fest. Der erste Themenlink rückt durch einen veränderten Zeilenumbruch im Absatz darüber um 20 px nach oben.</p>')
for stage,prompt in [('vor','Abruf ausstehend'),('nach','Abruf bestätigt')]:
 file='de-light-390-16-lesen-'+stage+'.png'
 pair(prompt,'lesen-vor/'+file,'lesen-s02/'+file)
out.append('<h2 id="menue">Menü · DE hell</h2><p>MENÜ-T01 und T02 · Bildpaar aus Sentinels Tastaturversuch mit vier bestätigten Einträgen und einem neu eintreffenden Ereignis. Die Auswahl steht vor dem abschließenden Enter. Messwerte in <a href="Menue.csv">Menue.csv</a>.</p>')
for stage,prompt in [('started','Auswahl vor der Aktualisierung'),('arrived','Auswahl bei Eingang der neuen Daten')]:
 pair(prompt,'menue/vor-'+stage+'.png','menue/s02-'+stage+'.png')
out.append('<p><a href="#">Zum Anfang</a></p></html>')
Path('Gegenueberstellung.html').write_text('\n'.join(out))
