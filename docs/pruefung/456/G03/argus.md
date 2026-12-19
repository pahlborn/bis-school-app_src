[BQ:456-D06-A03:RA:RA_AGREED:V1]

### 1 · Auftrag und Stand

Atlas-4-Test-BQ → /root/argus · 19.12.2026 UTC 09:47–09:50 · PI 07 Orientierung und Hilfe › BQ-PI07-E01 › D-06 R03 · #456 [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7864842975). pahlborn/bis-school-app_src #499 atlas1-bq/d06-meldungen-r03 2b9339de696fd1146d98d5885503a94bad5e61d5, Ausgang #496 03049abe7029518dd2a8ded8fade35686468b18e. Keine Vorbefassung an Entwicklung, G01, G02 oder Entwicklungsprüfung. Argus Basis 16.10. mit Nachtrag 21.10.2026 und Prüfvertrag, bq-argus Rev. 1, QP04 R01 gemäß BQ-QA-002 und R06 ea193865. R03 e079b456 führt denselben QP04 R01. Leitbild 4/11/12, R07.30 plus D-06-Vorschlag, #456 und G02.csv. Kein eigener Modell- oder Aufwandnachweis.

### 2–3 · PASS_WITH_NOTES im Teilauftrag

116/116 synthetische Browser- und Funktionsfälle bestanden, 0 fehlgeschlagen, blockiert oder übersprungen. Zusätzliche Quellprüfungen separat. Keine Freigabe über diesen Umfang hinaus. Produktdiff vollständig von R03 zurückgeführt. SHA-256 index.html b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d → a555cea465220eb0dd64adb93c274d827c9b95ad4998f05e61550b3b92f5c7fc, entspricht R02. Keine Übernahme eines früheren Urteils.

### 4 · Befunde und Prüfgrenzen

- A03-RA-N1 · NOTE, confirmed. index.html 7104–7121, 7155–7157, 8348–8377. Lokal eingerichtetes Altprofil ohne Lernbeleg ist bei aktueller Berechtigung als reguläre Ansicht erreichbar, als Ersatz ausgeschlossen. Im Konto-Testbau zählt bereits ein gültiges, zum aktuellen Namen passendes profile_set/name aus dem regulären Log als Datenbeleg, auch für d06Choices. Das ist kein Nachweis einer gelösten Aufgabe. Bloßer Name, leere Verwaltung und passwortförmiger Eintrag allein sind keine Lernleistung. Atlas-4 sollte diese Unterscheidung beim Bericht beibehalten.
- A03-RA-N2 · NOTE, confirmed. tests/zwei-geraete.test.mjs G02-04/05 initialisiert ein Namensereignis nach Anmeldung durch das Kind. src/module/einladung.mjs:393 erzeugt es bei regulärer Einladung durch das Elternkonto. Der korrigierte Aufbau prüft die Ankunft bei null Antworten und erhält Konvergenz und Freigabezeitraum, deckt den Einladungsvorgang selbst nicht ab. Atlas-4 weist E4/E6 als Simulation aus.

### 5 · Akzeptanzmatrix

| Fall | Urteil und eigener Beleg |
|---|---|
| A03-RA-01 · D06-01/03, A01-02/03 | passed 40/40. A01.md a4arg.py erneut DE/US. Mehrdeutige und kodierte Ziele, Entwurf, 2003/04/06/07, abweichender Empfänger, ungültiges Thema und leere Werte, erfolgloser gültiger Versuch als Datenbeleg, 2/1/0 Alternativen nach Entzug. Fixture ersetzt Zugehörigkeit und Übersicht. |
| A03-RA-02 · D06-01 | passed 6/6. A01.md a4fam.py DE/US. Nur passende Person und passendes Kind ergeben BQ-2005, sonst BQ-2007. Simulierte Kontozuordnung. |
| A03-RA-03 · D06-03/05, G02-02/06/10/11/13–18 Teilumfang | passed 60/60. Je DE/US × Eltern, Lehrkraft mit Lernfreigabe, widerrufen, ohne Freigabe, abgelaufen × gültige, fehlende, fehlerhafte lokale Einrichtung × 0 oder 1 falscher Versuch in numbers am 01.01.2026. Überprüft parentTaskAccess, viewedKid, d06Choices mit Rechtefunktionen aus src/module/rechte.mjs. Vor Versuch nur bei gültiger Einrichtung und Recht Zugriff, nach Versuch nur mit Recht Zugriff und Ersatzziel. Gegenprobe R02 mit identischer Eingabe scheitert viermal nur bei gültiger Einrichtung ohne Versuch für Eltern und Lehrkraft. Kein eigener Nachweis einer Blattbuchung. |
| A03-RA-04 · D06-04, G02-01/03 | passed 10/10. DE/US × Abbrechen, Verwerfen, anderer Autor, anderes Kind, andere Ansicht. src/module/evaluation-consent.mjs mit simuliertem Aktualitätsprädikat und verzögerter Testbrücke, confirmEvaluationLeave und schoolEvaluationCancel. Nur exakter bereinigter Text, Kontext und Evaluation autorisiert. Abbruch des Verlassens erhält den schon erteilten Auftrag, nach Antwort der Brücke genau ein send. Verwerfen liefert cancel und kein send, Kontextwechsel ebenfalls kein send. Keine echte Übermittlung. R02 hier ebenfalls 10/10. |
| BQ-BUG-006 · G02-12 | passed im Quelldelta. Unveränderte sechs Ausschlusswörter tests/module/rahmen.test.mjs:36 am Roh-HTML, R02 ein Treffer mergeLog Z. 8360, R03 null. Z. 8367 nutzt anmKindEreignisseVereinen mit leerer zweiter Liste. src/module/anmeldung.mjs:50–51 liefert dieselben validierten Ereignisse. Anmeldung und Lesen nur Testbau, EV_LESEN in Live falsch, daher kein Aufruf auf diesem Pfad. Kein Beleg für früher ausgeliefertes Testmodul. Generierte Bauarten separat durch G03 belegen. |
| K11 · G02-19 | passed am Roh-HTML. Originalprüfung tests/stufe1-p1.test.mjs:72–98 mit werkzeug/speicherstellen.json, Node 24.24.0. R02 scheitert nur an pwKey(child.acc, R03 dynamische Argumente k, key, langKey( und pwKey(u. Gleiche ID bzw. Benutzerkennung gemäß Z. 1428, keine weitere Speicherstelle. |
| G02-04/05/07–09 und Prüfschutz | passed als Prüfung der Teständerungen. E4/E6 wie N2. Dialoge explizit entschieden, ursprüngliche Ziel- und Datenprüfungen erhalten. Wiederherstellung wartet auf freigegebenes Feld mit aktiver Vorschau oder Status und verlangt anschließend Vorschau. Die Inversion greift nur bei exaktem Hash, Mutationstests bleiben. Eigene Ausführung dieser Originaltests und Gesamtregression hier nicht getestet. |

### 6–9 · Reichweite und Rückgabe

Chromium 153.0.8010.0, Playwright, DE 390 × 844 und US 820 × 844. Synthetische Daten und teilweise ersetzte Module. Lokale Arbeitsbelege a4arg.log, a4fam.log, check.py, check.log, oldcheck.log, k11.mjs, oldk11.log, product.diff. Keine echten Konten, Netzabgleiche, Geräte, Safari, VoiceOver oder native Brücke. Keine unabhängige vollständige Einladungs-, Fokus-, Bild- oder Appprüfung. Keine Änderung an Produkt, Speicherung oder Migration durch den Prüfer. Keine neue Grundsatzentscheidung. RA_AGREED nur zum genannten Teilumfang auf 2b9339de, Atlas-4-Test-BQ gleicht Originaltests und erzeugte Bauarten mit G03 ab. Standwechsel braucht Delta-Prüfung.


## Prüfsätze und Rohbelege

### argus/a4arg.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
de #eltern?x=?&kind=dead BQ-2007 True ['dead', 'Alias0'] ['alt0', 'alt1']
de #eltern?x=&kind=dead BQ-2007 True ['dead', 'Alias0'] ['alt0', 'alt1']
de #eltern?kind=alt0&x=?&kind=dead BQ-2002 True [None, 'Alias0'] ['alt0', 'alt1']
de #eltern?kind= BQ-2002 True [None, 'Alias0'] ['alt0', 'alt1']
de #eltern?kind=%20 BQ-2002 True [None, 'Alias0'] ['alt0', 'alt1']
de #eltern?x=?&k%69nd=dead BQ-2007 True ['dead', 'Alias0'] ['alt0', 'alt1']
de #eltern?kind=revoked BQ-2003 True ['revoked', 'Alias0'] ['alt0', 'alt1']
de #eltern?kind=revoked BQ-2007 True ['revoked', 'Alias0'] ['alt0', 'alt1']
de #eltern/vorschau/numbers?kind=revoked BQ-2006 True ['revoked', 'Alias0'] ['alt0', 'alt1']
de #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
de #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
de #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
de #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
de #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
de #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
de #eltern?kind=missing Fixture: overview True ['missing', 'TestKid'] []
de #eltern?kind=dead BQ-2007 True ['dead', 'TestKid'] ['missing', 'alt0', 'alt1']
de #eltern?kind=alt0 BQ-2007 True ['alt0', 'TestKid'] ['missing', 'alt1']
de #eltern?kind=alt0 BQ-2007 True ['alt0', 'TestKid'] ['missing']
de #eltern?kind=alt0 BQ-2007 True ['alt0', 'TestKid'] []
en #eltern?x=?&kind=dead BQ-2007 True ['dead', 'Alias0'] ['alt0', 'alt1']
en #eltern?x=&kind=dead BQ-2007 True ['dead', 'Alias0'] ['alt0', 'alt1']
en #eltern?kind=alt0&x=?&kind=dead BQ-2002 True [None, 'Alias0'] ['alt0', 'alt1']
en #eltern?kind= BQ-2002 True [None, 'Alias0'] ['alt0', 'alt1']
en #eltern?kind=%20 BQ-2002 True [None, 'Alias0'] ['alt0', 'alt1']
en #eltern?x=?&k%69nd=dead BQ-2007 True ['dead', 'Alias0'] ['alt0', 'alt1']
en #eltern?kind=revoked BQ-2003 True ['revoked', 'Alias0'] ['alt0', 'alt1']
en #eltern?kind=revoked BQ-2007 True ['revoked', 'Alias0'] ['alt0', 'alt1']
en #eltern/vorschau/numbers?kind=revoked BQ-2006 True ['revoked', 'Alias0'] ['alt0', 'alt1']
en #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
en #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
en #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
en #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
en #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
en #eltern?kind=missing BQ-2004 True ['missing', '__none__'] ['alt0', 'alt1']
en #eltern?kind=missing Fixture: overview True ['missing', 'TestKid'] []
en #eltern?kind=dead BQ-2007 True ['dead', 'TestKid'] ['missing', 'alt0', 'alt1']
en #eltern?kind=alt0 BQ-2007 True ['alt0', 'TestKid'] ['missing', 'alt1']
en #eltern?kind=alt0 BQ-2007 True ['alt0', 'TestKid'] ['missing']
en #eltern?kind=alt0 BQ-2007 True ['alt0', 'TestKid'] []
40 0

~~~~

### argus/a4arg.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const evUebRemapCandidates=()=>[];const schoolEvaluationNeedsPractice=()=>false;const schoolStandardInfo=()=>null;const schoolEvaluationStandards=()=>[];const SCHOOL_EVALUATION_TARGETS={},SCHOOL_EVALUATION_CRITERIA_MAX=10;function visibleKids(users){return users.slice(1).filter(u=>!u.blocked)} function isParentOf(){return true} function activeGrantFor(){return null}
const SCI=new Proxy(()=>[],{get:()=>[]});
const createRoundingQuestions=new Proxy(()=>[],{get:()=>[]});
const createNumberQuestions=new Proxy(()=>[],{get:()=>[]});
const createLanguageQuestions=new Proxy(()=>[],{get:()=>[]});
const OREO_MC=new Proxy(()=>[],{get:()=>[]});
const OPFACT=new Proxy(()=>[],{get:()=>[]});
const INFER=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC_EXPLAIN=new Proxy(()=>[],{get:()=>[]});
const HYPO=new Proxy(()=>[],{get:()=>[]});
const schoolStandardsByQuest=new Proxy(()=>[],{get:()=>[]});
const KNOWLEDGE_LIMITS=new Proxy(()=>[],{get:()=>[]});
const meetsYearLevel=new Proxy(()=>[],{get:()=>[]});
const createNeulandFoundation=new Proxy(()=>[],{get:()=>[]});
const createTodayRound=new Proxy(()=>[],{get:()=>[]});
const ohneDoppelte=new Proxy(()=>[],{get:()=>[]});
const createStarRewards=new Proxy(()=>[],{get:()=>[]});
const createKnowledgeTree=new Proxy(()=>[],{get:()=>[]});
const createContentFeedbackUI=new Proxy(()=>[],{get:()=>[]});
const JOKE_LIST=new Proxy(()=>[],{get:()=>[]});
const STORY_LIST=new Proxy(()=>[],{get:()=>[]});
const DAILY_WORD_DATA=new Proxy(()=>[],{get:()=>[]});
const createDailyContentUI=new Proxy(()=>[],{get:()=>[]});
const GAP_TEXT={de:{help:{text:""}},en:{help:{text:""}}};
const PARENT_PRACTICE_NAME=[];
const SCHOOL_STANDARD_CATALOG=new Proxy(()=>[],{get:()=>[]});
const PT=new Proxy(()=>[],{get:()=>[]});
const readingState=()=>null;
const unreadSyncRejections=new Proxy(()=>[],{get:()=>[]});
const currentSyncRejections=new Proxy(()=>[],{get:()=>[]});
const BQ_SUPPORT_EMAIL="test@example.invalid";
const syncRejectionDetails=new Proxy(()=>[],{get:()=>[]});
const expireGrants=new Proxy(()=>[],{get:()=>[]});
function normAccounts(){return {users:[{id:'p',role:'parent',user:'Parent'},{id:'missing',user:'TestKid',role:'student'}]}}
"""
setup="""
parentHomeHTML=()=>"<section>Fixture: overview</section>";
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);kidWrite(c,"total",4)} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
window.route=(q)=>{history.replaceState(null,"",q);applyParentRoute();return [state.routeKidId,viewUser]};window.w=(id,key,val)=>kidWrite(accByRef({id}),key,val);window.preview=()=>Object.keys(WORLDS)[0];applyParentRoute()
}
"""
html=src.replace('/*BQ_MODULE*/',fixture).replace('const hot=window.claude',setup+'return;const hot=window.claude').replace('myKidsFixture=true;', '')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BQ_CHROMIUM'))
 print('Chromium',b.version)
 errors=[]; total=0
 def check(label,ok,details=''):
  global total
  total+=1
  if not ok: errors.append((lang,label,details));print('FAIL',lang,label,details)
 def start(hash,n=0):
  p.evaluate('go',[hash,lang,n])
 def active():
  return p.evaluate("document.activeElement.id||document.activeElement.tagName")
 def issue(code):
  el=p.locator('[data-issue="'+code+'"][open]>summary')
  return el.count()==1 and el.is_visible() and code in el.inner_text() and el.evaluate('e=>e===document.activeElement&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight')
 for lang in ['de','en']:
  p=b.new_page(viewport=dict(width=390 if lang=='de' else 820,height=844),has_touch=True,color_scheme='dark' if lang=='en' else 'light')
  p.set_default_timeout(1600)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  def show(tag):
   print(lang,tag,p.url,active(),p.evaluate("readDraft()"),p.locator('#aboutBody').inner_text()[:250].replace('\n','|'))
  def action(sel):
   l=p.locator(sel)
   if lang=='de':
    l.focus();p.keyboard.press("Enter")
   else:l.tap()
  p.on('dialog',lambda d:d.dismiss())
  start('#eltern/evaluations?kind=alt0',2)
  action('[data-eval-action="open"]')
  p.locator('#pSchoolEvaluation input[name="title"]').fill("syntheticTitle")
  def expect(q,code,choices=None,extra=None):
   state=p.evaluate("route",q)
   body=p.locator('#aboutBody').inner_text()
   opts=p.locator('[data-d06-child]').evaluate_all('a=>a.map(x=>x.dataset.d06Child)')
   val=(code in body and 'Hidden' not in body and (choices==None or choices==opts) and (not extra or extra(state)))
   check(q,val,[body[:170],state,opts])
   print(lang,q,code,val,state,opts)
  for q,code in [('x=?&kind=dead',7),('x=&kind=dead',7),('kind=alt0&x=?&kind=dead',2),('kind=',2),('kind=%20',2),('x=?&k%69nd=dead',7)]:
   expect('#eltern?'+q,'BQ-200'+str(code),['alt0','alt1'],lambda s:p.evaluate('readDraft()?.title')=='syntheticTitle' and s[0]==('dead' if code==7 else None) and s[1]=='Alias0')
  p.evaluate('draft(null)')
  expect('#eltern?kind=revoked','BQ-2003',['alt0','alt1'])
  p.evaluate("w('revoked','grants',[{id:'g',grantee:'q',until:'2023-01-01'}])")
  expect('#eltern?kind=revoked','BQ-2007',['alt0','alt1'])
  expect('#eltern/vorschau/'+p.evaluate('preview()')+'?kind=revoked','BQ-2006',['alt0','alt1'])
  for key,val in [('grants',[]),('name','Zero'),('total',0),('total','1'),('attempts',[]),('attempts',[{'skill':'invalid','day':'2026-01-01','ok':True}])]:
   p.evaluate('([k,v])=>w("missing",k,v)',[key,val])
   expect('#eltern?kind=missing','BQ-2004',['alt0','alt1'])
  p.evaluate("w('missing','attempts',[{skill:preview(),day:'2026-01-01',ok:false}])")
  expect('#eltern?kind=missing','Fixture: overview',[],lambda s:s==['missing','TestKid'])
  expect('#eltern?kind=dead','BQ-2007',['missing','alt0','alt1'])
  p.evaluate('block()')
  expect('#eltern?kind=alt0','BQ-2007',['missing','alt1'],lambda s:'Anna' not in p.locator('#aboutBody').inner_text())
  p.evaluate("toggle(1,true)")
  expect("#eltern?kind=alt0","BQ-2007",["missing"])
  p.evaluate("toggle(1,true);w('missing','attempts',[])")
  expect('#eltern?kind=alt0','BQ-2007',[])
 print(total,len(errors))


~~~~

### argus/a4fam.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
de missing P BQ-2005 BQ-2005
de missing Q BQ-2007 BQ-2007
de other P BQ-2007 BQ-2007
en missing P BQ-2005 BQ-2005
en missing Q BQ-2007 BQ-2007
en other P BQ-2007 BQ-2007
6 0

~~~~

### argus/a4fam.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmPunkteErsetzen=x=>x;
const evUebRemapCandidates=()=>[];const schoolEvaluationNeedsPractice=()=>false;const schoolStandardInfo=()=>null;const schoolEvaluationStandards=()=>[];const SCHOOL_EVALUATION_TARGETS={},SCHOOL_EVALUATION_CRITERIA_MAX=10;function visibleKids(users){return users.slice(1).filter(u=>!u.blocked)} function isParentOf(){return true} function activeGrantFor(){return null}
const SCI=new Proxy(()=>[],{get:()=>[]});
const createRoundingQuestions=new Proxy(()=>[],{get:()=>[]});
const createNumberQuestions=new Proxy(()=>[],{get:()=>[]});
const createLanguageQuestions=new Proxy(()=>[],{get:()=>[]});
const OREO_MC=new Proxy(()=>[],{get:()=>[]});
const OPFACT=new Proxy(()=>[],{get:()=>[]});
const INFER=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC_EXPLAIN=new Proxy(()=>[],{get:()=>[]});
const HYPO=new Proxy(()=>[],{get:()=>[]});
const schoolStandardsByQuest=new Proxy(()=>[],{get:()=>[]});
const KNOWLEDGE_LIMITS=new Proxy(()=>[],{get:()=>[]});
const meetsYearLevel=new Proxy(()=>[],{get:()=>[]});
const createNeulandFoundation=new Proxy(()=>[],{get:()=>[]});
const createTodayRound=new Proxy(()=>[],{get:()=>[]});
const ohneDoppelte=new Proxy(()=>[],{get:()=>[]});
const createStarRewards=new Proxy(()=>[],{get:()=>[]});
const createKnowledgeTree=new Proxy(()=>[],{get:()=>[]});
const createContentFeedbackUI=new Proxy(()=>[],{get:()=>[]});
const JOKE_LIST=new Proxy(()=>[],{get:()=>[]});
const STORY_LIST=new Proxy(()=>[],{get:()=>[]});
const DAILY_WORD_DATA=new Proxy(()=>[],{get:()=>[]});
const createDailyContentUI=new Proxy(()=>[],{get:()=>[]});
const GAP_TEXT={de:{help:{text:""}},en:{help:{text:""}}};
const PARENT_PRACTICE_NAME=[];
const SCHOOL_STANDARD_CATALOG=new Proxy(()=>[],{get:()=>[]});
const PT=new Proxy(()=>[],{get:()=>[]});
const readingState=()=>null;
const unreadSyncRejections=new Proxy(()=>[],{get:()=>[]});
const currentSyncRejections=new Proxy(()=>[],{get:()=>[]});
const BQ_SUPPORT_EMAIL="test@example.invalid";
const syncRejectionDetails=new Proxy(()=>[],{get:()=>[]});
const expireGrants=new Proxy(()=>[],{get:()=>[]});
function normAccounts(){return {konto:true,users:[{id:'p',role:'parent',user:'Parent'},{id:'missing',user:'TestKid',role:'student'}]}}
"""
setup="""
kontoIch=()=>({art:"parent",kennung:"P"});kontoVerb=()=>({kinder:[],eltern:["P"]});window.cause=(kid,who)=>{adultUser=APP_ACCOUNTS.users[0];parentAccess=true;parentEntry={removedChild:kid,removedBy:who};state.routeKidId="missing";return d06Cause({})};parentHomeHTML=()=>"<section>Fixture: overview</section>";
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);kidWrite(c,"total",4)} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
window.route=(q)=>{history.replaceState(null,"",q);applyParentRoute();return [state.routeKidId,viewUser]};window.w=(id,key,val)=>kidWrite(accByRef({id}),key,val);window.preview=()=>Object.keys(WORLDS)[0];applyParentRoute()
}
"""
html=src.replace('/*BQ_MODULE*/',fixture).replace('const hot=window.claude',setup+'return;const hot=window.claude').replace('myKidsFixture=true;', '')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BQ_CHROMIUM'))
 print('Chromium',b.version)
 errors=[]; total=0
 def check(label,ok,details=''):
  global total
  total+=1
  if not ok: errors.append((lang,label,details));print('FAIL',lang,label,details)
 def start(hash,n=0):
  p.evaluate('go',[hash,lang,n])
 def active():
  return p.evaluate("document.activeElement.id||document.activeElement.tagName")
 def issue(code):
  el=p.locator('[data-issue="'+code+'"][open]>summary')
  return el.count()==1 and el.is_visible() and code in el.inner_text() and el.evaluate('e=>e===document.activeElement&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight')
 for lang in ['de','en']:
  p=b.new_page(viewport=dict(width=390 if lang=='de' else 820,height=844),has_touch=True,color_scheme='dark' if lang=='en' else 'light')
  p.set_default_timeout(1600)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  def show(tag):
   print(lang,tag,p.url,active(),p.evaluate("readDraft()"),p.locator('#aboutBody').inner_text()[:250].replace('\n','|'))
  def action(sel):
   l=p.locator(sel)
   if lang=='de':
    l.focus();p.keyboard.press("Enter")
   else:l.tap()
  p.on('dialog',lambda d:d.dismiss())
  for kid,who,code in [('missing','P','BQ-2005'),('missing','Q','BQ-2007'),('other','P','BQ-2007')]:
   actual=p.evaluate('([a,b])=>cause(a,b)',[kid,who])
   print(lang,kid,who,code,actual)
   check(code,code==actual)
 print(total,len(errors))


~~~~

### argus/check.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
de parent False bad [False, None, []] True
de parent False none [False, None, []] True
de parent False valid [True, 'TestKid', []] True
de teacher False bad [False, None, []] True
de teacher False none [False, None, []] True
de teacher False valid [True, 'TestKid', []] True
de revoked False bad [False, None, []] True
de revoked False none [False, None, []] True
de revoked False valid [False, None, []] True
de none False bad [False, None, []] True
de none False none [False, None, []] True
de none False valid [False, None, []] True
de expired False bad [False, None, []] True
de expired False none [False, None, []] True
de expired False valid [False, None, []] True
de parent True bad [True, 'TestKid', ['missing']] True
de parent True none [True, 'TestKid', ['missing']] True
de parent True valid [True, 'TestKid', ['missing']] True
de teacher True bad [True, 'TestKid', ['missing']] True
de teacher True none [True, 'TestKid', ['missing']] True
de teacher True valid [True, 'TestKid', ['missing']] True
de revoked True bad [False, None, []] True
de revoked True none [False, None, []] True
de revoked True valid [False, None, []] True
de none True bad [False, None, []] True
de none True none [False, None, []] True
de none True valid [False, None, []] True
de expired True bad [False, None, []] True
de expired True none [False, None, []] True
de expired True valid [False, None, []] True
de keep [['[Name] test', True, False, False, False], True, True, False, ['prepare', 'send']] True
de discard [['[Name] test', True, False, False, False], False, False, False, ['prepare', 'cancel']] True
de author [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
de route [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
de child [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
en parent False bad [False, None, []] True
en parent False none [False, None, []] True
en parent False valid [True, 'TestKid', []] True
en teacher False bad [False, None, []] True
en teacher False none [False, None, []] True
en teacher False valid [True, 'TestKid', []] True
en revoked False bad [False, None, []] True
en revoked False none [False, None, []] True
en revoked False valid [False, None, []] True
en none False bad [False, None, []] True
en none False none [False, None, []] True
en none False valid [False, None, []] True
en expired False bad [False, None, []] True
en expired False none [False, None, []] True
en expired False valid [False, None, []] True
en parent True bad [True, 'TestKid', ['missing']] True
en parent True none [True, 'TestKid', ['missing']] True
en parent True valid [True, 'TestKid', ['missing']] True
en teacher True bad [True, 'TestKid', ['missing']] True
en teacher True none [True, 'TestKid', ['missing']] True
en teacher True valid [True, 'TestKid', ['missing']] True
en revoked True bad [False, None, []] True
en revoked True none [False, None, []] True
en revoked True valid [False, None, []] True
en none True bad [False, None, []] True
en none True none [False, None, []] True
en none True valid [False, None, []] True
en expired True bad [False, None, []] True
en expired True none [False, None, []] True
en expired True valid [False, None, []] True
en keep [['[Name] test', True, False, False, False], True, True, False, ['prepare', 'send']] True
en discard [['[Name] test', True, False, False, False], False, False, False, ['prepare', 'cancel']] True
en author [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
en route [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
en child [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
70 0

~~~~

### argus/check.py

~~~~
from pathlib import Path
fixture_src=Path('argus/a4arg.py').read_text()
exec(fixture_src[:fixture_src.index('html=src')])
fixture=fixture[:fixture.index('function visibleKids')]+fixture[fixture.index('const SCI'):]
fixture=fixture[:fixture.index('const expireGrants')]+Path("argus/rechte.mjs").read_text().replace('export ','').replace('function normAccounts(raw)','function normAccounts(raw = null)').replace('if(!raw ||','if(!raw)return {users:[{id:"p",role:"parent",user:"Parent",kinder:["TestKid"]},{id:"missing",user:"TestKid",role:"student"}]}; if(!raw ||')+Path('argus/evaluation-consent.mjs').read_text().replace('export ','')
setup+="""
window.access=([mode,attempt,config])=>{
 let me=APP_ACCOUNTS.users[0],kid=APP_ACCOUNTS.users[1];
 me.role=mode==='parent'?'parent':'teacher';
 let valid={salt:Array(16).fill(1),hash:"f".repeat(64)};
 store.set(pwKey(kid),config==='valid'?valid:config==='bad'?{...valid,salt:[1]}:null);
 let grant={id:'g',grantee:'p',scope:['learning'],from:'2020-01-01',until:'2099-12-31'};
 if(mode==='revoked')grant.revokedAt='2020-01-01T10:00:00Z';
 if(mode==='expired'){grant.until='2020-01-01';grant.expiredLogged=true;}
 kidWrite(kid,'grants',mode==='none'||mode==='parent'?[]:[grant]);
 kidWrite(kid,'attempts',attempt?[{skill:preview(),day:'2026-01-01',ok:false}]:[]);
 state.routeKidId='missing';state.routeKidUnavailable=false;syncViewUser();
 let task=parentTaskAccess('missing'),view=viewedKid();
 state.routeKidId='dead';
 return [task,view,d06Choices().map(x=>x.id)];
};
window.cons=async mode=>{
 let calls=[],release,child='a',author='p';
 state.pview='evaluations';
 let d=schoolEvaluationDraft={child,author,evaluation:'e',source:'Alice test',busy:true};
 const bridge={postMessage:m=>{calls.push(m.action);if(m.action==='prepare')return new Promise(r=>release=r);return Promise.resolve({})}};
 const c=d.consent=createEvaluationConsent({bridge,context:'ctx',evaluation:'e',profiles:['Alice'],isCurrent:()=>schoolEvaluationDraft===d&&child===d.child&&author===d.author&&state.pview==='evaluations'});
 const checked=c.review(d.source);let running=c.confirm().then(()=>true,()=>false);
 let auth=(s=checked)=>c.authorized('ctx','e',s);
 let before=[checked,auth(),auth(checked+' '),c.authorized('ctx','f',checked),c.authorized('x','e',checked)];
 if(mode==='child')child='b';else if(mode==='author')author='q';else if(mode==='route')state.pview='other';else if(confirmEvaluationLeave())schoolEvaluationCancel();
 let after=auth();release({ticket:'test'});let done=await running;
 return [before,after,done,auth(),calls];
}
"""
exec(fixture_src[fixture_src.index('html=src'):fixture_src.index('  p.on(\'dialog\'')]+"""
  start('#eltern',0)
  for attempt in [False,True]:
   for mode in ['parent','teacher','revoked','none','expired']:
    for config in ['bad','none','valid']:
     result=p.evaluate('access',[mode,attempt,config])
     allowed=mode in ['teacher','parent'] and (attempt or config=='valid')
     want=[allowed,'TestKid' if allowed else None,['missing'] if attempt and allowed else []]
     print(lang,mode,attempt,config,result,result==want)
     check('access',result==want,want)
  for mode in ['keep','discard','author','route','child']:
   if mode in ['keep','discard']:p.once('dialog',lambda d:d.accept() if mode=='discard' else d.dismiss())
   result=p.evaluate('cons',mode)
   want=[['[Name] test',True,False,False,False],mode=='keep',mode=='keep',False,['prepare']+(['send'] if mode=='keep' else ['cancel'] if mode=='discard' else [])]
   print(lang,mode,result,result==want)
   check(mode,result==want,want)
 print(total,len(errors))""")

~~~~

### argus/evaluation-consent.mjs

~~~~
// A14: names are replaced on this device before an editable, one-evaluation consent.
const evaluationNameEscape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function sanitizeEvaluationSource(source, profiles = []) {
  let text = String(source ?? '')
    .replace(/\b(?:Mr|Ms|Mrs|Miss)\.?\s+[\p{L}\p{M}][\p{L}\p{M}'’\-]*/giu, '[Name]')
    .replace(/\bTeacher\s*:[^\r\n]*/giu, 'Teacher: [Name]');
  const names = [...new Set(profiles.flatMap(profile => typeof profile === 'string' ? [profile] : [profile?.name, profile?.firstName, profile?.lastName])
    .filter(name => typeof name === 'string').flatMap(name => [name.trim(), ...name.trim().split(/\s+/)]).filter(Boolean))].sort((a, b) => b.length - a.length);
  for (const name of names) text = text.replace(new RegExp('(?<![\\p{L}\\p{N}])' + evaluationNameEscape(name) + '(?![\\p{L}\\p{N}])', 'giu'), '[Name]');
  return text;
}

export function createEvaluationConsent({ bridge, context, evaluation, profiles = [], catalog, isCurrent = () => true }) {
  let stage = 'empty', checked = '', generation = 0;
  const current = () => stage !== 'cancelled' && isCurrent();
  const cancel = () => {
    generation++; stage = 'cancelled'; checked = '';
    Promise.resolve(bridge?.postMessage({ action: 'cancel', context, evaluation })).catch(() => {});
  };
  return Object.freeze({
    review(raw) { if (!current() || stage === 'sending' || stage === 'used') throw new Error('Review a new evaluation.'); checked = sanitizeEvaluationSource(raw, profiles); stage = 'review'; return checked; },
    edit(text) { if (!current() || stage !== 'review') throw new Error('Review a new evaluation.'); checked = sanitizeEvaluationSource(text, profiles); return checked; },
    authorized(c, e, text) { return current() && stage === 'sending' && c === context && e === evaluation && text === checked; },
    async confirm() {
      if (!current() || stage !== 'review' || !checked.trim()) throw new Error('Review this evaluation and give permission again.');
      const run = generation, source = checked; stage = 'sending';
      try {
        const prepared = await bridge.postMessage({ action: 'prepare', context, evaluation, source, catalog });
        if (!current() || generation !== run) throw new Error('Evaluation cancelled.');
        if (typeof prepared?.ticket !== 'string') throw new Error('Evaluation permission could not be verified.');
        const result = await bridge.postMessage({ action: 'send', context, evaluation, ticket: prepared.ticket });
        if (!current() || generation !== run) throw new Error('Evaluation cancelled.');
        return result;
      } finally { if (generation === run) { stage = 'used'; checked = ''; } }
    },
    cancel
  });
}

~~~~

### argus/k11.mjs

~~~~
import fs from 'node:fs';import assert from 'node:assert/strict'; import {test} from 'node:test';const quelltext=fs.readFileSync("G03.html","utf8"),VERZ=JSON.parse(fs.readFileSync("argus/verz.json"));
function stellenImCode() {
  const s = new Set();
  for (const m of quelltext.matchAll(/store\.(?:get|set|del)\(\s*'([^']+)'/g)) s.add('ls:' + m[1]);
  for (const m of quelltext.matchAll(/const key='(\w+)'\+/g)) s.add('ls:' + m[1]);
  for (const m of quelltext.matchAll(/\?\s*'(kidLang)'\s*:\s*'(parentLang)'/g)) { s.add('ls:' + m[1]); s.add('ls:' + m[2]); }
  for (const m of quelltext.matchAll(/\[((?:'\w+',?)+)\]\.forEach\(k=>store\.del\(k\)\)/g)) for (const k of m[1].match(/\w+/g)) s.add('ls:' + k);
  for (const m of quelltext.matchAll(/localStorage\.(?:getItem|setItem|removeItem)\(\s*'([^']+)'/g)) s.add('lsd:' + m[1]);
  for (const m of quelltext.matchAll(/sessionStorage\.(?:getItem|setItem|removeItem)\(\s*'([^']+)'/g)) s.add('ss:' + m[1]);
  for (const m of quelltext.matchAll(/indexedDB\.(?:open|deleteDatabase)\(\s*'([^']+)'/g)) s.add('idb:' + m[1]);
  return [...s];
}
const passt = (liste, key) => liste.some((e) => (e.praefix ? key.startsWith(e.key) : key === e.key));

test('Speicherstellen: jede Stelle im Code steht im Verzeichnis (K11)', () => {
  const fehlt = stellenImCode().filter((x) => {
    const [art, key] = x.split(/:(.*)/);
    if (art === 'ls') return !passt(VERZ.localStorage, key);
    if (art === 'lsd') return !passt(VERZ.localStorageDirekt, key);
    if (art === 'ss') return !passt(VERZ.sessionStorage, key);
    return !passt(VERZ.indexedDB, key);
  });
  assert.deepEqual(fehlt, []);
  // dynamic first arguments are only the known ones (advent<year>, langKey(), the profile reset)
  const dyn = [...quelltext.matchAll(/store\.(?:get|set|del)\(\s*([^'\s][^,)]*)/g)].map((m) => m[1].trim());
  assert.deepEqual([...new Set(dyn)].sort(), ['k', 'key', 'langKey(', 'pwKey(u'].sort());});

~~~~

### argus/oldcheck.log

~~~~
a555cea465220eb0dd64adb93c274d827c9b95ad4998f05e61550b3b92f5c7fc
Chromium 153.0.8010.0
de parent False bad [False, None, []] True
de parent False none [False, None, []] True
de parent False valid [False, None, []] False
FAIL de access [True, 'TestKid', []]
de teacher False bad [False, None, []] True
de teacher False none [False, None, []] True
de teacher False valid [False, None, []] False
FAIL de access [True, 'TestKid', []]
de revoked False bad [False, None, []] True
de revoked False none [False, None, []] True
de revoked False valid [False, None, []] True
de none False bad [False, None, []] True
de none False none [False, None, []] True
de none False valid [False, None, []] True
de expired False bad [False, None, []] True
de expired False none [False, None, []] True
de expired False valid [False, None, []] True
de parent True bad [True, 'TestKid', ['missing']] True
de parent True none [True, 'TestKid', ['missing']] True
de parent True valid [True, 'TestKid', ['missing']] True
de teacher True bad [True, 'TestKid', ['missing']] True
de teacher True none [True, 'TestKid', ['missing']] True
de teacher True valid [True, 'TestKid', ['missing']] True
de revoked True bad [False, None, []] True
de revoked True none [False, None, []] True
de revoked True valid [False, None, []] True
de none True bad [False, None, []] True
de none True none [False, None, []] True
de none True valid [False, None, []] True
de expired True bad [False, None, []] True
de expired True none [False, None, []] True
de expired True valid [False, None, []] True
de keep [['[Name] test', True, False, False, False], True, True, False, ['prepare', 'send']] True
de discard [['[Name] test', True, False, False, False], False, False, False, ['prepare', 'cancel']] True
de author [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
de route [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
de child [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
en parent False bad [False, None, []] True
en parent False none [False, None, []] True
en parent False valid [False, None, []] False
FAIL en access [True, 'TestKid', []]
en teacher False bad [False, None, []] True
en teacher False none [False, None, []] True
en teacher False valid [False, None, []] False
FAIL en access [True, 'TestKid', []]
en revoked False bad [False, None, []] True
en revoked False none [False, None, []] True
en revoked False valid [False, None, []] True
en none False bad [False, None, []] True
en none False none [False, None, []] True
en none False valid [False, None, []] True
en expired False bad [False, None, []] True
en expired False none [False, None, []] True
en expired False valid [False, None, []] True
en parent True bad [True, 'TestKid', ['missing']] True
en parent True none [True, 'TestKid', ['missing']] True
en parent True valid [True, 'TestKid', ['missing']] True
en teacher True bad [True, 'TestKid', ['missing']] True
en teacher True none [True, 'TestKid', ['missing']] True
en teacher True valid [True, 'TestKid', ['missing']] True
en revoked True bad [False, None, []] True
en revoked True none [False, None, []] True
en revoked True valid [False, None, []] True
en none True bad [False, None, []] True
en none True none [False, None, []] True
en none True valid [False, None, []] True
en expired True bad [False, None, []] True
en expired True none [False, None, []] True
en expired True valid [False, None, []] True
en keep [['[Name] test', True, False, False, False], True, True, False, ['prepare', 'send']] True
en discard [['[Name] test', True, False, False, False], False, False, False, ['prepare', 'cancel']] True
en author [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
en route [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
en child [['[Name] test', True, False, False, False], False, False, False, ['prepare']] True
70 4

~~~~

### argus/oldk11.log

~~~~
✖ Speicherstellen: jede Stelle im Code steht im Verzeichnis (K11) (11.647403ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 18.118663

✖ failing tests:

test at argus/oldk11.mjs:15:1
✖ Speicherstellen: jede Stelle im Code steht im Verzeichnis (K11) (11.647403ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
  
    [
      'k',
      'key',
      'langKey(',
  +   'pwKey(child.acc',
      'pwKey(u'
    ]
  
      at TestContext.<anonymous> (file:///workspace/scratch/36449e67c89a/argus/oldk11.mjs:26:10)
      at Test.runInAsyncScope (node:internal/test_runner/test:882:14)
      at Test.run (node:internal/test_runner/test:1432:25)
      at Test.start (node:internal/test_runner/test:1292:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:358:17) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: [Array],
    expected: [Array],
    operator: 'deepStrictEqual',
    diff: 'simple'
  }

~~~~

### argus/oldk11.mjs

~~~~
import fs from 'node:fs';import assert from 'node:assert/strict'; import {test} from 'node:test';const quelltext=fs.readFileSync("argus/prior.html","utf8"),VERZ=JSON.parse(fs.readFileSync("argus/verz.json"));
function stellenImCode() {
  const s = new Set();
  for (const m of quelltext.matchAll(/store\.(?:get|set|del)\(\s*'([^']+)'/g)) s.add('ls:' + m[1]);
  for (const m of quelltext.matchAll(/const key='(\w+)'\+/g)) s.add('ls:' + m[1]);
  for (const m of quelltext.matchAll(/\?\s*'(kidLang)'\s*:\s*'(parentLang)'/g)) { s.add('ls:' + m[1]); s.add('ls:' + m[2]); }
  for (const m of quelltext.matchAll(/\[((?:'\w+',?)+)\]\.forEach\(k=>store\.del\(k\)\)/g)) for (const k of m[1].match(/\w+/g)) s.add('ls:' + k);
  for (const m of quelltext.matchAll(/localStorage\.(?:getItem|setItem|removeItem)\(\s*'([^']+)'/g)) s.add('lsd:' + m[1]);
  for (const m of quelltext.matchAll(/sessionStorage\.(?:getItem|setItem|removeItem)\(\s*'([^']+)'/g)) s.add('ss:' + m[1]);
  for (const m of quelltext.matchAll(/indexedDB\.(?:open|deleteDatabase)\(\s*'([^']+)'/g)) s.add('idb:' + m[1]);
  return [...s];
}
const passt = (liste, key) => liste.some((e) => (e.praefix ? key.startsWith(e.key) : key === e.key));

test('Speicherstellen: jede Stelle im Code steht im Verzeichnis (K11)', () => {
  const fehlt = stellenImCode().filter((x) => {
    const [art, key] = x.split(/:(.*)/);
    if (art === 'ls') return !passt(VERZ.localStorage, key);
    if (art === 'lsd') return !passt(VERZ.localStorageDirekt, key);
    if (art === 'ss') return !passt(VERZ.sessionStorage, key);
    return !passt(VERZ.indexedDB, key);
  });
  assert.deepEqual(fehlt, []);
  // dynamic first arguments are only the known ones (advent<year>, langKey(), the profile reset)
  const dyn = [...quelltext.matchAll(/store\.(?:get|set|del)\(\s*([^'\s][^,)]*)/g)].map((m) => m[1].trim());
  assert.deepEqual([...new Set(dyn)].sort(), ['k', 'key', 'langKey(', 'pwKey(u'].sort());});

~~~~

### argus/rechte.mjs

~~~~
// Module rechte - accounts v2 and the rules who sees which child (S11 Stufe 1, P1/P3/P4).
// Pure functions: no screen, no storage, the day is passed in. Tested in Node (tests/module/rechte.test.mjs).
// The app keeps storage, log and display (index.html: grantsExpire, myGrantFor, viewerGrant, myKids).

/* Accounts v2 (S11 Stufe 1, 02.11.): every person has a fixed random ID ("p_..."); parent-child is
   linked by ID only (guardians). The rest of the app still works with login names and the older
   fields role/kinder - derived here once. Admin accounts are not parents (finding B3). */
export function normAccounts(raw){
  if(!raw || !raw.users || raw.version!==2) return raw;
  const byId=new Map(raw.users.map(u=>[u.id,u])), name=id=>byId.get(id)&&byId.get(id).user;
  const users=raw.users.map(u=>Object.assign({},u,{
    role:u.kind==='child'?'student':(u.teacher?'teacher':'parent'), admin:!!u.admin,
    kinder:(u.teacher?[]:(raw.guardians||[]).filter(g=>g.adult===u.id).map(g=>g.child)).map(name).filter(Boolean)
  }));
  return {version:2, users, guardians:raw.guardians||[]};
}

/* A grant is active from its first to its last day (YYYY-MM-DD, inclusive) unless it was ended. */
export const isGrantActive = (g, today) => !g.revokedAt && today >= g.from && today <= g.until;

/* the active grant of one person for a child (grants of that child), else null */
export function activeGrantFor(grants, personId, today) {
  return (grants || []).find((g) => g.grantee === personId && isGrantActive(g, today)) || null;
}

/* marks grants that ran out (once) and returns them, so the app can log each one exactly once */
export function expireGrants(grants, today) {
  const neu = [];
  for (const g of grants || []) if (!g.revokedAt && !g.expiredLogged && today > g.until) { g.expiredLogged = true; neu.push(g); }
  return neu;
}

/* parents see their own children without a grant; teachers never count as parents */
export const isParentOf = (me, kid) => !!me && !!kid && me.role === 'parent' && (me.kinder || []).includes(kid.user);

/* the children a grown-up may see: own children; the test child only for the admin; others only with an
   active grant (grantFor(kid) -> grant or null). Teachers and the admin need a grant for every real child. */
export function visibleKids(users, me, { admin = false, grantFor = () => null } = {}) {
  return (users || []).filter((u) => u.role === 'student' && (u.test ? !!admin : (isParentOf(me, u) || !!grantFor(u))));
}

~~~~
