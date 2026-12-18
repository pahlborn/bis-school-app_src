from pathlib import Path
import json, hashlib, difflib, re
ref=Path('../../ref')
src=ref/'R07.30.html'
sha=hashlib.sha256(src.read_bytes()).hexdigest()
assert sha==next(x.split(' ')[0] for x in (ref/'SHA256SUMS').read_text().splitlines() if x.endswith('R07.30.html'))
base=src.read_text()
refs=dict(l.split() for l in (ref/'Quellen.txt').read_text().splitlines())
get=lambda key:(ref/(key+'.md')).read_text()
goal='Eine Hintergrundaktualisierung darf die laufende Bedienung nicht unterbrechen.'
assert goal in get('F01-1')
delta="""
// BQ:456:D-U01 · R01 · 18.12.2026 · Nova für Atlas1-BQ · separate Vorlage zu R07.30
// Nur die fünf Entscheidungen F01. Kein Beschluss zum Gesamtziel PI 07 oder zur Abnahme.
{
 const project=by('BQ-PI07'),chapter=by('BQ-PI07-E01');
 const order='"""+refs['D-U01']+"""';
 const result='"""+refs['A01-Bericht']+"""';
 const decisions=[
"""
for i,labels in enumerate(['D-01','MENÜ','LES','D-02','QA'],1):
 s=get('F01-'+str(i))
 cases=re.findall(r'^- (.+?-T[0-9]{2}) · (.+)$',s,flags=re.M)
 if i==5:
  cases=[('QA-T0'+str(n),'') for n in range(1,6)]
 assert len(cases)==[4,3,3,3,5][i-1]
 assert all(x[0]==labels+'-T0'+str(n) for n,x in enumerate(cases,1))
 data=['D-US0'+str(i),refs['F01-'+str(i)],[x[0] for x in cases]]
 delta+='  '+json.dumps(data,ensure_ascii=False)+',\n'
delta+="""
 ];
 for(const item of [project,chapter]){
  item.du01=true;
  item.goal='"""+goal+"""';
  item.recorded=true;
  item.url=decisions[0][1];
  item.sources.unshift(['D-U01 R01 · 18.12.2026',order],...decisions.map(([story,link])=>[story+' · F01',link]));
  item.history.unshift(['D-U01 R01 · Gegenprobe und Abnahme offen',order],['A01 R01 · Prüfbericht zum Ausgangsbefund',result]);
 }
 for(const [story,link,tests] of decisions){
  chapter.stories.push([story+' · D-U01 R01',order]);
  for(const test of tests)chapter.tests.push([story+' · '+test,test.startsWith('QA-')?order:link]);
 }
}
"""
updated=base.replace("const status=x=>", "const status=x=>x.du01?'Teilziel D-U01 · F01 vom 18.12.2026 · Zuordnung zur Freigabe':")
updated=updated.replace("const issues20=[",delta+"const issues20=[")
updated=updated.replace("(id==='BQ-PI08-E01'?'für F-014 im Epic'", "(x.du01?'für D-U01':id==='BQ-PI08-E01'?'für F-014 im Epic'")
updated=updated.replace(" targets20(id)+'<h3>Zur Gestaltung", """ (id==='BQ-PI07-E01'?'<h3>D-U01 · Extras</h3><button data-jump="6?weg=extras">D-US04 · Pisolala ›</button>':'')+targets20(id)+'<h3>Zur Gestaltung""")
updated=updated.replace("const role=change(v);if(role)", "const role=change(v.split('?')[0]);if(role)")
updated=updated.replace("const target='#'+(Number(v)?", "const target='#'+(Number(v.split('?')[0])?")
assert updated.count('du01')==3
name="Big-Quest-Styleguide-8-Doku-R07.30.html"
patch=''.join(difflib.unified_diff(base.splitlines(True),updated.splitlines(True),fromfile='a/'+name,tofile='b/'+name,n=1))
Path("R07.30-D-U01-R01.diff").write_text(patch)
print('R07.30',sha,'Vorschau nur im Speicher',hashlib.sha256(updated.encode()).hexdigest())
