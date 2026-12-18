from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
function visibleKids(users){return users.slice(1).filter(u=>!u.blocked)} function isParentOf(){return true} function activeGrantFor(){return null}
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
window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);kidWrite(c,"attempts",[{day:"2026-12-17",skill:"round",level:2,attempt:1,ok:false}]);store.set(pwKey(c),"demo")} window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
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
  p.set_default_timeout(1600)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  for code in ['BQ-'+str(i) for i in [1001,2001,2002,2003,2004,2005,2006,2007,3001,3002,5001,5002,5003]]:
   for query in (['','?kind=dead'] if 'BQ-2002'<=code<='BQ-2007' else ['']):
    start('#eltern/hilfe/'+code+query)
    check('direct '+code+query,issue(code),active())
  for route,code in [('#eltern?kind=revoked','BQ-2003'),('#eltern/vorschau/numbers?kind=dead','BQ-2006'),('#eltern?kind=dead','BQ-2007'),('#eltern?kind=missing','BQ-2004'),('#eltern/does-not-exist?kind=dead','BQ-2002'),('#eltern?kind=','BQ-2002')]:
   start(route)
   status=p.locator('#pRouteNoContent,#pRouteUnavailable')
   text=status.inner_text() if status.count() else 'absent'
   check(route,status.count()==1 and status.is_visible() and status.get_attribute('role')=='status' and 'Hidden' not in p.locator('#aboutBody').inner_text() and code+' · ' in text and active()==status.get_attribute('id'),(text,active()))
   link=status.locator('a')
   check('href '+route,link.count()==1 and code in link.get_attribute('href'),link.get_attribute('href') if link.count() else '-')
   if not link.count() or code not in link.get_attribute('href'):continue
   if lang=='de':
    p.keyboard.press('Tab');check('tab',active()==link.get_attribute('id'),active());p.keyboard.press('Enter')
   else:link.tap()
   check('open '+route,issue(code),p.url)
   if p.locator('#pHelpBack').count():
    p.locator('#pHelpBack').click()
    try:p.wait_for_function('r=>location.hash===r&&document.querySelector("#pRouteNoContent,#pRouteUnavailable")',arg=route)
    except Exception:check('back '+route,False,p.url);continue
    check('focus back '+route,code in status.inner_text() and active()==status.get_attribute('id'),active())
    p.locator('#pRouteRetry').click()
    check('retry '+route,code in status.inner_text() and ('Erneut geprüft' if lang=='de' else 'Checked again') in status.inner_text() and active()==status.get_attribute('id'),status.inner_text())
  route='#eltern?kind=dead'
  for n in [0,1,2]:
   start(route,n)
   buttons=p.locator('[data-d06-child]')
   check('choices '+str(n),buttons.count()==n and p.url.endswith(route),buttons.all_text_contents())
   if n==0 or buttons.count()!=n:continue
   if n==2:
    check('initially closed',not buttons.first.is_visible())
    p.locator('[data-d06-list] summary').click()
   check('name '+str(n),buttons.first.is_visible() and 'Anna' in buttons.first.inner_text() and 'Mustermann' not in buttons.first.inner_text(),buttons.first.inner_text())
   p.evaluate('draft({field:"synthetic"})')
   p.once('dialog',lambda dialog:dialog.dismiss())
   buttons.first.click()
   check('cancel '+str(n),p.evaluate('draft()') and p.url.endswith(route),p.url)
   p.evaluate('block()')
   buttons.first.click()
   check('revoke '+str(n),p.evaluate('draft()') and p.url.endswith(route) and buttons.count()==n-1 and active()=='pRouteUnavailable',(p.url,buttons.count(),active()))
   p.evaluate('draft(null)')
  start(route,1)
  if buttons.count()==1:
   p.evaluate('draft({field:"synthetic"})')
   p.locator('#pRouteHelp').click()
   check('draft on help',issue('BQ-2007') and p.evaluate('draft()'),p.url)
   p.locator('#pHelpBack').click()
   p.wait_for_function('r=>location.hash===r&&document.querySelector("#pRouteUnavailable")',arg=route)
   check('draft back',p.evaluate('draft()') and active()=='pRouteUnavailable',active())
   p.once('dialog',lambda dialog:dialog.accept())
   buttons.first.click()
   check('accept',not p.evaluate('draft()') and p.url.endswith('#eltern?kind=alt0') and active()=='H2',(p.url,active()))
  start('#eltern/hilfe/BQ-2007?kind=dead',2)
  if p.locator('#pHelpBack').count():
   p.locator('#pHelpBack').click()
   try:p.wait_for_function('()=>document.querySelector("#pRouteUnavailable") || document.querySelector("[data-selected-child]")?.dataset.selectedChild')
   except Exception:pass
   check('direct recovery no implicit choice',p.locator('[data-selected-child]:not([data-selected-child=""])').count()==0 and active()!='BODY',(p.url,active(),p.locator('#aboutBody').inner_text()[:140]))
  p.close()
 print('checks',total,'failed',len(errors))
 sys.exit(bool(errors))
