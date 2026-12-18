# D06-05 und Fokus · #495 · 004/005 · eigene Zusatzproben

Python Playwright, BQ_CHROMIUM mit Pfad zu Chromium 143, erstes Argument index.html aus #496. Nova mit styleguide/bausteine.css als b.css und zugehörigen Schriften im Prüfverzeichnis, zweites Argument als Ausgabekennung. Keine echten Konten. g02opts verwendet ein unbekanntes Ziel, weil missing in der Fixture belegt ist. g02swap prüft nur Sprachumschaltung und Sperre mit Neustart, restoreReading als Attrappe nach initial fehlendem Modul. Kein Nachweis der Leseposition.

### sG02sel2.py

```
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmZugangscode=()=>"";const readingPath=(e,b)=>[],readingNode=(b,p)=>null;const anmGeraetEntfernt=()=>false,evProtokoll=()=>[];const anmPunkteErsetzen=()=>{};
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
parentHomeHTML=()=>"<section>Fixture: overview</section>";
kontoEigenerName=()=>"Parent";kontoIch=()=>({art:"parent",kennung:"p"});kontoVerb=()=>({eltern:["p"],kinder:APP_ACCOUNTS.users.slice(2).filter(c=>!c.blocked).map(c=>({id:c.id,name:c.user}))});
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.update=()=>kontoNeuZeichnen(true);window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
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
  def show(tag):
   print(lang,tag,p.url,active(),p.evaluate("readDraft()"),p.locator('#aboutBody').inner_text()[:250].replace('\n','|'))
  def action(sel):
   l=p.locator(sel)
   if lang=='de':
    l.focus();p.keyboard.press("Enter")
   else:l.tap()
  for n in range(3):
   start('#eltern?kind=dead',n)
   check('choices'+str(n),p.locator('[data-d06-child]').count()==n and p.locator('[data-d06-list]').count()==int(n==2))
  for mode in ['control','block','update','updateBlock']:
   start('#eltern?kind=dead',2)
   action('[data-d06-list]>summary')
   l=p.locator('[data-d06-child=alt1]')
   l.scroll_into_view_if_needed()
   x=l.bounding_box()
   p.mouse.move(x['x']+x['width']/2,x['y']+x['height']/2)
   p.mouse.down()
   old=l.element_handle()
   h=p.evaluate('history.length')
   if mode in ['block','updateBlock']:p.evaluate("toggle(1,true)")
   if mode.startswith('update'):p.evaluate('update()')
   p.mouse.up()
   r=p.evaluate('''()=>[location.hash,history.length,document.querySelector('[data-d06-list]')?.open,document.activeElement.id,document.querySelectorAll('[data-d06-child]').length]''')
   print(lang,mode,h,r,old.evaluate('e=>e.isConnected'))
   check(mode,r[0]=='#eltern?kind='+('alt1' if mode in ['control','update'] else 'dead') and r[1]-h==int(mode in ['control','update']))
 print(total,errors)

```

### sG02sel2.log

```
a555cea465220eb0dd64adb93c274d827c9b95ad4998f05e61550b3b92f5c7fc
Chromium 143.0.7499.0
de control 2 ['#eltern?kind=alt1', 3, None, '', 0] False
de block 3 ['#eltern?kind=dead', 3, None, 'pRouteUnavailable', 1] False
de update 3 ['#eltern?kind=dead', 3, False, '', 2] False
FAIL de update 
de updateBlock 3 ['#eltern?kind=dead', 3, None, '', 1] False
en control 2 ['#eltern?kind=alt1', 3, None, '', 0] False
en block 3 ['#eltern?kind=dead', 3, None, 'pRouteUnavailable', 1] False
en update 3 ['#eltern?kind=dead', 3, False, '', 2] False
FAIL en update 
en updateBlock 3 ['#eltern?kind=dead', 3, None, '', 1] False
14 [('de', 'update', ''), ('en', 'update', '')]

```

### sG02sel3.py

```
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmZugangscode=()=>"";const anmGeraetEntfernt=()=>false,evProtokoll=()=>[];const anmPunkteErsetzen=()=>{};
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
parentHomeHTML=()=>"<section>Fixture: overview</section>";
kontoEigenerName=()=>"Parent";kontoIch=()=>({art:"parent",kennung:"p"});kontoVerb=()=>({eltern:["p"],kinder:APP_ACCOUNTS.users.slice(2).filter(c=>!c.blocked).map(c=>({id:c.id,name:c.user}))});
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.update=()=>kontoNeuZeichnen(false);window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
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
  p=b.new_page(viewport=dict(width=960,height=1400),has_touch=True,color_scheme='dark' if lang=='en' else 'light')
  p.set_default_timeout(3500)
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
  for n in range(3):
   start('#eltern?kind=dead',n)
   check('choices'+str(n),p.locator('[data-d06-child]').count()==n and p.locator('[data-d06-list]').count()==int(n==2))
  for mode in ['control','block','update','updateBlock']:
   start('#eltern?kind=dead',2)
   action('[data-d06-list]>summary')
   l=p.locator('[data-d06-child=alt1]')
   l.wait_for(state="visible")
   x=l.bounding_box()
   p.mouse.move(x['x']+x['width']/2,x['y']+x['height']/2)
   p.mouse.down()
   old=l.element_handle()
   h=p.evaluate('history.length')
   if mode in ['block','updateBlock']:p.evaluate("toggle(1,true)")
   if mode.startswith('update'):p.evaluate('update()')
   print("before mouseup", old.evaluate("e=>[e.isConnected,document.activeElement.tagName,window.scrollY]"))
   p.mouse.up()
   r=p.evaluate('''()=>[location.hash,history.length,document.querySelector('[data-d06-list]')?.open,document.activeElement.id,document.querySelectorAll('[data-d06-child]').length]''')
   print(lang,mode,h,r,old.evaluate('e=>e.isConnected'))
   check(mode,r[0]=='#eltern?kind='+('alt1' if mode in ['control','update'] else 'dead') and r[1]-h==int(mode in ['control','update']))
 print(total,errors)

```

### sG02sel3.log

```
a555cea465220eb0dd64adb93c274d827c9b95ad4998f05e61550b3b92f5c7fc
Chromium 143.0.7499.0
before mouseup [True, 'BUTTON', 0]
de control 2 ['#eltern?kind=alt1', 3, None, '', 0] False
before mouseup [True, 'BUTTON', 0]
de block 3 ['#eltern?kind=dead', 3, None, 'pRouteUnavailable', 1] False
before mouseup [False, 'BODY', 0]
de update 3 ['#eltern?kind=dead', 3, False, '', 2] False
FAIL de update 
before mouseup [False, 'BODY', 0]
de updateBlock 3 ['#eltern?kind=dead', 3, None, '', 1] False
before mouseup [True, 'BUTTON', 0]
en control 2 ['#eltern?kind=alt1', 3, None, '', 0] False
before mouseup [True, 'BUTTON', 0]
en block 3 ['#eltern?kind=dead', 3, None, 'pRouteUnavailable', 1] False
before mouseup [False, 'BODY', 0]
en update 3 ['#eltern?kind=dead', 3, False, '', 2] False
FAIL en update 
before mouseup [False, 'BODY', 0]
en updateBlock 3 ['#eltern?kind=dead', 3, None, '', 1] False
14 [('de', 'update', ''), ('en', 'update', '')]

```

### dNV/unscaled.py

```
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
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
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
 import itertools,json
 for lang,w,theme,large in itertools.product(['en'],[320],['light','dark'],[False]):
  p=b.new_page(viewport=dict(width=w,height=594),has_touch=True,color_scheme=theme)
  p.set_default_timeout(1200)
  p.on('pageerror',lambda e:print('ERROR',e))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.fulfill(body=Path('b.css').read_text(),content_type='text/css') if r.request.url.endswith('bausteine.css') else r.abort())
  p.goto('https://localhost/')
  p.evaluate("async()=>{await document.fonts.ready}")
  if large:p.add_style_tag(content="summary{font-size:24px!important}")
  def ring():
   return p.evaluate("""()=>{let e=document.activeElement,r=e.getBoundingClientRect(),s=getComputedStyle(e),m=parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset);return [e.id||e.parentElement.dataset.issue,e.matches(':focus-visible'),m,r.top-m,innerHeight-r.bottom-m,r.left-m,innerWidth-r.right-m,s.fontSize,document.documentElement.scrollWidth]}""")
  for i in [4]:
   code='BQ-200'+str(i)
   rt={2:'?kind=',3:'?kind=revoked',4:'?kind=missing',5:'/hilfe/BQ-2005',6:'/vorschau/numbers?kind=dead',7:'?kind=dead'}[i]
   tag=f'{lang}-{w}-{theme}-{large}-{i}'
   p.keyboard.press('Tab')
   start('#eltern'+rt,2)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   if i!=5:
    p.keyboard.press('Tab')
    if active()!='pRouteHelp':print('miss',tag,active(),p.locator('#aboutBody').inner_text()[:100]);continue
    print('LINK',tag,ring())
    p.keyboard.press('Enter')
   p.wait_for_function('code=>document.activeElement.parentElement?.dataset.issue===code',arg=code)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   print('RING',tag,ring())
   if ring()[3]<0:p.screenshot(path="neg"+tag+".png")
   if i==4:
    p.screenshot(path=sys.argv[2]+tag+'.png')
    p.keyboard.press("Tab")
    p.evaluate("async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
    print("NEXT",tag,ring())
    print("ACT",p.evaluate("document.activeElement.innerText"));p.screenshot(path="unscaled"+tag+".png")
    p.locator('#pHelpBack').focus();p.keyboard.press('Enter')
    p.wait_for_function("()=>document.activeElement.id==='pRouteNoContent'")
    print("BACK",tag,ring())
  p.close()

```

### dNV/us.log

```
a555cea465220eb0dd64adb93c274d827c9b95ad4998f05e61550b3b92f5c7fc
Chromium 143.0.7499.0
LINK en-320-light-False-4 ['pRouteHelp', True, 5, 390.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-light-False-4 ['BQ-2004', True, 5, 0.828125, 522.796875, 28, 28, '16px', 320]
NEXT en-320-light-False-4 [None, True, 5, 542.390625, -2.390625, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-light-False-4 ['pRouteNoContent', True, 5, 314.6875, 137.375, 13, 13, '16px', 320]
LINK en-320-dark-False-4 ['pRouteHelp', True, 5, 390.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-dark-False-4 ['BQ-2004', True, 5, 0.828125, 522.796875, 28, 28, '16px', 320]
NEXT en-320-dark-False-4 [None, True, 5, 542.390625, -2.390625, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-dark-False-4 ['pRouteNoContent', True, 5, 313.078125, 138.984375, 13, 13, '16px', 320]

```

### dNV/verify.py

```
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
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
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
 import itertools,json
 for lang,w,theme,large in itertools.product(['en'],[320],['light','dark'],[True]):
  p=b.new_page(viewport=dict(width=w,height=650),has_touch=True,color_scheme=theme)
  p.set_default_timeout(1200)
  p.on('pageerror',lambda e:print('ERROR',e))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.fulfill(body=Path('b.css').read_text(),content_type='text/css') if r.request.url.endswith('bausteine.css') else r.abort())
  p.goto('https://localhost/')
  p.evaluate("async()=>{await document.fonts.ready}")
  if large:p.add_style_tag(content="summary{font-size:24px!important}")
  def ring():
   return p.evaluate("""()=>{let e=document.activeElement,r=e.getBoundingClientRect(),s=getComputedStyle(e),m=parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset);return [e.id||e.parentElement.dataset.issue,e.matches(':focus-visible'),m,r.top-m,innerHeight-r.bottom-m,r.left-m,innerWidth-r.right-m,s.fontSize,document.documentElement.scrollWidth]}""")
  for i in [4]:
   code='BQ-200'+str(i)
   rt={2:'?kind=',3:'?kind=revoked',4:'?kind=missing',5:'/hilfe/BQ-2005',6:'/vorschau/numbers?kind=dead',7:'?kind=dead'}[i]
   tag=f'{lang}-{w}-{theme}-{large}-{i}'
   p.keyboard.press('Tab')
   start('#eltern'+rt,2)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   if i!=5:
    p.keyboard.press('Tab')
    if active()!='pRouteHelp':print('miss',tag,active(),p.locator('#aboutBody').inner_text()[:100]);continue
    print('LINK',tag,ring())
    p.keyboard.press('Enter')
   p.wait_for_function('code=>document.activeElement.parentElement?.dataset.issue===code',arg=code)
   p.evaluate("async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
   print('RING',tag,ring())
   if ring()[3]<0:p.screenshot(path="neg"+tag+".png")
   if i==4:
    p.screenshot(path=sys.argv[2]+tag+'.png')
    p.keyboard.press("Tab")
    p.evaluate("async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) }")
    print("NEXT",tag,ring())
    print("ACT",p.evaluate("document.activeElement.innerText"));p.screenshot(path="N"+tag+".png")
    p.locator('#pHelpBack').focus();p.keyboard.press('Enter')
    p.wait_for_function("()=>document.activeElement.id==='pRouteNoContent'")
    print("BACK",tag,ring())
  p.close()

```

### dNV/verify.log

```
a555cea465220eb0dd64adb93c274d827c9b95ad4998f05e61550b3b92f5c7fc
Chromium 143.0.7499.0
LINK en-320-light-True-4 ['pRouteHelp', True, 5, 446.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-light-True-4 ['BQ-2004', True, 5, 0.859375, 520.75, 28, 28, '24px', 320]
NEXT en-320-light-True-4 [None, True, 5, 600.4375, -4.4375, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-light-True-4 ['pRouteNoContent', True, 5, 370.6875, 137.375, 13, 13, '16px', 320]
LINK en-320-dark-True-4 ['pRouteHelp', True, 5, 446.640625, 148.171875, 27, 46, '16px', 320]
RING en-320-dark-True-4 ['BQ-2004', True, 5, 0.859375, 520.75, 28, 28, '24px', 320]
NEXT en-320-dark-True-4 [None, True, 5, 600.4375, -4.4375, 28, 28, '14px', 320]
ACT ✉️ Report by email
BACK en-320-dark-True-4 ['pRouteNoContent', True, 5, 370.6875, 137.375, 13, 13, '16px', 320]

```

### g02opts.py

```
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

```

### g02opts.log

```
a555cea465220eb0dd64adb93c274d827c9b95ad4998f05e61550b3b92f5c7fc
Chromium 143.0.7499.0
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
en 2 https://localhost/#eltern?kind=unknown99 pRouteUnavailable []
24 []

```

### g02swap.py

```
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

```

### g02swap.log

```
a555cea465220eb0dd64adb93c274d827c9b95ad4998f05e61550b3b92f5c7fc
Chromium 143.0.7499.0
6 []

```
