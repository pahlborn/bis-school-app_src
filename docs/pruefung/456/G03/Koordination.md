# PI 07 · E01 · D-06 A03 · Koordination · Chromium 153
Quelle #499 2b9339de696fd1146d98d5885503a94bad5e61d5, als G03.html. Ausführung je Skript mit BQ_CHROMIUM=/tmp/chromium python DATEI.py G03.html. Synthetische Moduldoubles aus G02. Kein realer Kontowechsel. Sprachwechsel und Sperre mit Neustart 6/6. DE/US, offline und online, 20/20 mit fokussiertem status im Accessibility Tree, keine Aussage über Sprachausgabe oder echte Netzablehnung. Erste AX-Probe zählte alle Statusknoten, focused.log schränkt auf den fokussierten Knoten ein.

## Entzug bei zwei Alternativen
Erster Durchgang g02opts.py 22/24. Positionsselektor first nach dem Entzug unzuverlässig. Instrumentierung trace.py 23/24 zeigt im Fehlerfall toggle vor pointerdown, dann Klick auf das noch erlaubte alt1. Damit wurde keine Aktion am entzogenen Ziel ausgeführt. steady.py mit zwei Layoutframes und fester ID 24/24. Maßgebliche Gegenprobe event.py wartet auf das tatsächliche Öffnungsereignis, entzieht danach alt0 und tippt explizit alt0. 24/24, kein Wechsel, Name verschwindet. Dieser Fall ist getrennt von BQ-BUG-004, bei dem eine Aktualisierung zwischen Drücken und Loslassen erfolgt.

### g02opts.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmPunkteErsetzen=()=>{};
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
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"total",i+1);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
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
  p.set_default_timeout(3500)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  for n in range(3):
   start('#eltern?kind=unknown99',n)
   opts=p.locator('[data-d06-child]')
   msg=p.locator('#pRouteUnavailable')
   print(p.url,p.locator('#aboutBody').inner_text()[:180],errors)
   check('opts',opts.count()==n and msg.get_attribute('role')=='status' and '2007' in msg.inner_text() and 'Hidden' not in p.locator('#aboutBody').inner_text())
   check('list',p.locator('[data-d06-list]').count()==int(n==2))
   if n==2:
    p.locator('[data-d06-list]>summary').tap()
    p.wait_for_selector('[data-d06-child="alt0"]')
    check('name', 'Anna' in opts.first.inner_text() and 'Mustermann' not in opts.first.inner_text())
    p.evaluate('block()')
    opts.first.tap()
    check('withdraw', 'unknown99' in p.url and opts.count()==1 and 'Anna' not in p.locator('#aboutBody').inner_text())
   if n==1:
    p.locator('#pRouteRetry').tap()
    check('retry', 'unknown99' in p.url and active()=='pRouteUnavailable')
    opts.first.tap()
    check('go', 'alt0' in p.url and active()=='H2')
   if not n:
    p.locator('#pRouteHelp').tap()
    p.wait_for_selector('#pHelpBack')
    check('help',issue('BQ-2007'))
    p.locator('#pHelpBack').tap()
    check('back','unknown99' in p.url)
   print(lang,n,p.url,active(),errors)
 print(total,errors)

~~~~

### g02opts.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
de 0 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
de 1 https://localhost/#eltern?kind=alt0 H2 []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
FAIL de withdraw 
de 2 https://localhost/#eltern?kind=alt1 H2 [('de', 'withdraw', '')]
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio [('de', 'withdraw', '')]
en 0 https://localhost/#eltern?kind=unknown99 pRouteUnavailable [('de', 'withdraw', '')]
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio [('de', 'withdraw', '')]
en 1 https://localhost/#eltern?kind=alt0 H2 [('de', 'withdraw', '')]
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio [('de', 'withdraw', '')]
FAIL en withdraw 
en 2 https://localhost/#eltern?kind=alt1 H2 [('de', 'withdraw', ''), ('en', 'withdraw', '')]
24 [('de', 'withdraw', ''), ('en', 'withdraw', '')]

~~~~

### trace.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmPunkteErsetzen=()=>{};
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
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"total",i+1);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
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
  p.set_default_timeout(3500)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  for n in range(3):
   start('#eltern?kind=unknown99',n)
   opts=p.locator('[data-d06-child]')
   msg=p.locator('#pRouteUnavailable')
   print(p.url,p.locator('#aboutBody').inner_text()[:180],errors)
   check('opts',opts.count()==n and msg.get_attribute('role')=='status' and '2007' in msg.inner_text() and 'Hidden' not in p.locator('#aboutBody').inner_text())
   check('list',p.locator('[data-d06-list]').count()==int(n==2))
   if n==2:
    p.locator('[data-d06-list]>summary').tap()
    p.wait_for_selector('[data-d06-child="alt0"]')
    check('name', 'Anna' in opts.first.inner_text() and 'Mustermann' not in opts.first.inner_text())
    p.evaluate("""()=>{window.trace=[];for(let t of ['toggle','pointerdown','click'])document.addEventListener(t,e=>trace.push([t,e.target.dataset.d06Child||e.target.tagName]),true);block()}""")
    opts.first.tap()
    print('trace',p.evaluate('trace'))
    check('withdraw' , 'unknown99' in p.url and opts.count()==1 and 'Anna' not in p.locator('#aboutBody').inner_text())
   if n==1:
    p.locator('#pRouteRetry').tap()
    check('retry', 'unknown99' in p.url and active()=='pRouteUnavailable')
    opts.first.tap()
    check('go', 'alt0' in p.url and active()=='H2')
   if not n:
    p.locator('#pRouteHelp').tap()
    p.wait_for_selector('#pHelpBack')
    check('help',issue('BQ-2007'))
    p.locator('#pHelpBack').tap()
    check('back','unknown99' in p.url)
   print(lang,n,p.url,active(),errors)
 print(total,errors)

~~~~

### trace.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
de 0 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
de 1 https://localhost/#eltern?kind=alt0 H2 []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
trace [['pointerdown', 'alt0'], ['click', 'alt0']]
de 2 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio []
en 0 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio []
en 1 https://localhost/#eltern?kind=alt0 H2 []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio []
trace [['toggle', 'DETAILS'], ['pointerdown', 'alt1'], ['click', 'alt1']]
FAIL en withdraw 
en 2 https://localhost/#eltern?kind=alt1 H2 [('en', 'withdraw', '')]
24 [('en', 'withdraw', '')]

~~~~

### steady.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmPunkteErsetzen=()=>{};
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
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"total",i+1);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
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
  p.set_default_timeout(3500)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  for n in range(3):
   start('#eltern?kind=unknown99',n)
   opts=p.locator('[data-d06-child]')
   msg=p.locator('#pRouteUnavailable')
   print(p.url,p.locator('#aboutBody').inner_text()[:180],errors)
   check('opts',opts.count()==n and msg.get_attribute('role')=='status' and '2007' in msg.inner_text() and 'Hidden' not in p.locator('#aboutBody').inner_text())
   check('list',p.locator('[data-d06-list]').count()==int(n==2))
   if n==2:
    p.locator('[data-d06-list]>summary').tap()
    p.wait_for_selector('[data-d06-child="alt0"]')
    check('name', 'Anna' in opts.first.inner_text() and 'Mustermann' not in opts.first.inner_text())
    p.evaluate("()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))")
    p.evaluate("""()=>{window.trace=[];for(let t of ['toggle','pointerdown','click'])document.addEventListener(t,e=>trace.push([t,e.target.dataset.d06Child||e.target.tagName]),true);block()}""")
    p.locator('[data-d06-child="alt0"]').tap()
    print('trace',p.evaluate('trace'))
    check('withdraw' , 'unknown99' in p.url and opts.count()==1 and 'Anna' not in p.locator('#aboutBody').inner_text())
   if n==1:
    p.locator('#pRouteRetry').tap()
    check('retry', 'unknown99' in p.url and active()=='pRouteUnavailable')
    opts.first.tap()
    check('go', 'alt0' in p.url and active()=='H2')
   if not n:
    p.locator('#pRouteHelp').tap()
    p.wait_for_selector('#pHelpBack')
    check('help',issue('BQ-2007'))
    p.locator('#pHelpBack').tap()
    check('back','unknown99' in p.url)
   print(lang,n,p.url,active(),errors)
 print(total,errors)

~~~~

### steady.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
de 0 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
de 1 https://localhost/#eltern?kind=alt0 H2 []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
trace [['pointerdown', 'alt0'], ['click', 'alt0']]
de 2 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio []
en 0 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio []
en 1 https://localhost/#eltern?kind=alt0 H2 []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio []
trace [['pointerdown', 'alt0'], ['click', 'alt0']]
en 2 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
24 []

~~~~

### event.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmPunkteErsetzen=()=>{};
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
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"total",i+1);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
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
  p.set_default_timeout(3500)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  for n in range(3):
   start('#eltern?kind=unknown99',n)
   opts=p.locator('[data-d06-child]')
   msg=p.locator('#pRouteUnavailable')
   print(p.url,p.locator('#aboutBody').inner_text()[:180],errors)
   check('opts',opts.count()==n and msg.get_attribute('role')=='status' and '2007' in msg.inner_text() and 'Hidden' not in p.locator('#aboutBody').inner_text())
   check('list',p.locator('[data-d06-list]').count()==int(n==2))
   if n==2:
    p.evaluate("""()=>{window.opened=new Promise(resolve=>document.querySelector('[data-d06-list]').addEventListener('toggle',()=>resolve(true),{once:true}))}""")
    p.locator('[data-d06-list]>summary').tap()
    p.evaluate("opened")
    p.wait_for_selector('[data-d06-child="alt0"]')
    check('name', 'Anna' in opts.first.inner_text() and 'Mustermann' not in opts.first.inner_text())
    p.evaluate("""()=>{window.trace=[];for(let t of ['toggle','pointerdown','click'])document.addEventListener(t,e=>trace.push([t,e.target.dataset.d06Child||e.target.tagName]),true);block()}""")
    p.locator('[data-d06-child="alt0"]').tap()
    print('trace',p.evaluate('trace'))
    check('withdraw' , 'unknown99' in p.url and opts.count()==1 and 'Anna' not in p.locator('#aboutBody').inner_text())
   if n==1:
    p.locator('#pRouteRetry').tap()
    check('retry', 'unknown99' in p.url and active()=='pRouteUnavailable')
    opts.first.tap()
    check('go', 'alt0' in p.url and active()=='H2')
   if not n:
    p.locator('#pRouteHelp').tap()
    p.wait_for_selector('#pHelpBack')
    check('help',issue('BQ-2007'))
    p.locator('#pHelpBack').tap()
    check('back','unknown99' in p.url)
   print(lang,n,p.url,active(),errors)
 print(total,errors)

~~~~

### event.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
de 0 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
de 1 https://localhost/#eltern?kind=alt0 H2 []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HilfeAbmelden
👪 Elternbereich

BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldu []
trace [['pointerdown', 'alt0'], ['click', 'alt0']]
de 2 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio []
en 0 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio []
en 1 https://localhost/#eltern?kind=alt0 H2 []
https://localhost/#eltern?kind=unknown99 Big Quest

Be curious. Be brave. Keep growing. 🕯️

☰HelpLog out
👪 Grown-ups area

BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutio []
trace [['pointerdown', 'alt0'], ['click', 'alt0']]
en 2 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
24 []

~~~~

### g02swap.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmPunkteErsetzen=()=>{};
const restoreReading=()=>{};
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
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.swap=setLang;window.lock=parentLock;window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"total",i+1);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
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
  p.set_default_timeout(3500)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  start('#eltern?kind=unknown99',2)
  p.evaluate("swap", 'en' if lang=='de' else 'de')
  check('lang',('View unavailable' if lang=='de' else 'Ansicht nicht verfügbar') in p.locator('#aboutBody').inner_text())
  p.locator('[data-d06-list] summary').tap()
  p.evaluate('window.old=document.querySelector("[data-d06-child]");lock()')
  check('locked',not p.locator('#aboutBody').inner_text())
  start('#eltern?kind=unknown99',0)
  p.evaluate('old.click()')
  check('session', 'unknown99' in p.url and not p.locator('[data-d06-child]').count())
 print(total,errors)

~~~~

### g02swap.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
6 []

~~~~

### offline.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmPunkteErsetzen=()=>{};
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
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"total",i+1);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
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
  p.set_default_timeout(3500)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  cdp=p.context.new_cdp_session(p)
  cdp.send('Accessibility.enable')
  for offline in [True,False]:
   p.context.set_offline(offline)
   start('#eltern?kind=unknown99',0)
   check('network',p.evaluate('navigator.onLine')!=offline)
   p.locator('#pRouteRetry').focus()
   p.keyboard.press('Enter')
   msg=p.locator('#pRouteUnavailable')
   final=msg.inner_text()
   tree=cdp.send('Accessibility.getFullAXTree')['nodes']
   status=[x for x in tree if x.get('role',{}).get('value')=='status' and not x['ignored'] and any(q['name']=='focused' and q['value']['value'] for q in x.get('properties',[]))]
   print(lang,offline,active(),len(status),final)
   check('unknown', 'BQ-2007' in final and 'BQ-2003' not in final and 'BQ-2005' not in final and ('Erneut geprüft' if lang=='de' else 'Checked again') in final)
   check('focus',active()=='pRouteUnavailable' and len(status)>0)
   p.locator('#pRouteHelp').tap()
   check('help',issue('BQ-2007'))
   p.locator('#pHelpBack').tap()
   check('return',p.url.endswith('#eltern?kind=unknown99') and msg.is_visible())
 print(total,errors)

~~~~

### offline.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
de True pRouteUnavailable 3 BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.
de False pRouteUnavailable 3 BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.
en True pRouteUnavailable 3 BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutions › Checked again. The view is still unavailable.
en False pRouteUnavailable 3 BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutions › Checked again. The view is still unavailable.
20 []

~~~~

### focused.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
de True pRouteUnavailable 1 BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.
de False pRouteUnavailable 1 BQ-2007 · Ansicht nicht verfügbar
Big Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.
en True pRouteUnavailable 1 BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutions › Checked again. The view is still unavailable.
en False pRouteUnavailable 1 BQ-2007 · View unavailable
Big Quest can’t open the requested page right now. Messages and solutions › Checked again. The view is still unavailable.
20 []

~~~~
