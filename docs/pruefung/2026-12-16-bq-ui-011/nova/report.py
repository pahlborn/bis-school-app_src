import json,sys,html,difflib
from pathlib import Path
out=Path('nova')/sys.argv[1]
data=json.loads((out/'data.json').read_text())
with (out/'Vergleich.html').open('w') as f:
 def emit(s):print(s,file=f)
 emit('<!doctype html><meta charset=utf-8><title>#457 · Nova</title><style>body{font:16px system-ui;background:#f4f3f0;color:#242321}aside{display:flex;gap:12px}section{border-bottom:1px solid;padding:16px;margin:auto}figure{margin:0}img{display:block}mark{background:#ffdf91}</style><h1>Auf einen Blick · #457 · Synthetische Daten</h1><p>Links R06.1, rechts die isolierte App-Karte. Fensterbreite, Grundschrift, Modus, Sprache und Zustand im Fallnamen. Die Kartenbreite hängt vom umgebenden Layout ab. Orange zeigt Unterschiede im Text oder den Messwerten, kein automatisches Fehlerurteil.</p>')
 for key,(a,b) in data.items():
  emit(f'<section id="{key}"><h2>Seite {1 if key.endswith("practice") else 20} · {key}</h2>')
  for field in ['width','height','font','theme','title','icons','bar','header','links','values','overflow','spacing','linkStyle','divider','sameWidth']:
   if a.get(field)!=b.get(field):emit(f'<div><mark>{field}</mark> {html.escape(str(a[field]))} → {html.escape(str(b[field]))}</div>')
  if a['text'].split()!=b['text'].split():
   aa=a['text'].split();bb=b['text'].split()
   for op,i,j,k,l in difflib.SequenceMatcher(None,aa,bb,autojunk=False).get_opcodes():
    if op!='equal':emit('<div><mark>'+html.escape(' '.join(aa[i:j]) or '∅')+'</mark> → '+html.escape(' '.join(bb[k:l]) or '∅')+'</div>')
  emit('<aside>'+''.join(f'<figure><figcaption>{x}</figcaption><img loading="lazy" src="{key}-{x}.png"></figure>' for x in ('Soll','Ist'))+'</aside></section>')
