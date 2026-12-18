# F-022 U02 A02 · QP01, QP04, QP03 · synthetische Prüfsätze und Rohbelege

Eingabe index.html aus #482 be361a53fadf478b4a5e0a49f8583643f83c3b5f. Dateinamen lokal. Auswertung und Grenzen siehe Rollen.md.

### fsentinel.py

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
parentHomeHTML=()=>'<button data-psubj="maths">Maths</button>';
parentSubjectHTML=()=>'<button id="pBack">'+(PL()==='de'?'Zurück':'Back')+'</button><button id="pWorksheet-numbers" data-psheetq="numbers">'+(PL()==='de'?'Übungsblatt':'Practice sheet')+'</button>';
focusTopics=()=>[];adaptRound=()=>Array.from({length:6},(_,i)=>({world:'numbers',kind:'type',prompt:'Q'+i}));WORLDS.numbers.build=()=>[];
renderSheet=()=>'';renderMySheets=()=>{};window.ids=()=>store.get('sheets',[]).map(x=>[x.id,x.no,x.items.length]);
window.go=([hash,lang,n])=>{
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
 b=pw.chromium.launch(executable_path='/tmp/p02a/chrome')
 print(b.version)
 for lang in ['de','en']:
  for mode in ['regular','fast','escape','held','programmatic']:
   p=b.new_page(viewport=dict(width=1280,height=900))
   p.set_default_timeout(1800)
   errors=[]
   p.on('pageerror',lambda e:(errors.append(str(e)),print('JS',str(e))))
   p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
   p.goto('https://localhost/')
   p.evaluate('go',['#eltern/fach/maths?kind=alt0',lang,2])
   p.evaluate("""()=>{window.logs=[];for(let event of ['keyup','keydown','close','click','focusin'])addEventListener(event,e=>{if(e.key!='Tab')logs.push([event,e.key,e.repeat,e.target.id,document.activeElement.id,location.hash,document.querySelector('#sheetDlg').open,ids()])},true)}""")
   def tabs(id,key='Tab'):
    for _ in range(50):
     if p.evaluate('document.activeElement.id')==id:return
     p.keyboard.press(key)
    raise Exception(id)
   def enter():p.keyboard.press('Enter',delay=60 if mode=='regular' else 0)
   tabs('pWorksheet-numbers')
   enter()
   p.wait_for_selector('#sheetDlg[open]')
   first=p.evaluate("ids()")
   assert len(first)==1 and first[0][1:]==[1,6]
   tabs('sheetClose')
   if mode=='programmatic':p.evaluate("document.querySelector('#sheetClose').addEventListener('click',()=>document.querySelector('#pBack').focus(),{once:true})")
   if mode=='held':p.keyboard.down('Enter')
   elif mode=='escape':p.keyboard.press('Escape')
   else:enter()
   p.wait_for_function("()=>logs.some(x=>x[0]=='close')&&!document.querySelector('#sheetDlg').open&&document.activeElement.id==='pWorksheet-numbers'")
   if mode=='held':
    p.keyboard.down('Enter')
    p.keyboard.up('Enter')
   elif mode=='programmatic':enter()
   else:
    tabs('pBack','Shift+Tab')
    enter()
    p.wait_for_selector('[data-psubj=maths]')
   print(lang,mode,p.evaluate("logs.filter(x=>['close','keydown','keyup'].includes(x[0]))"),p.evaluate('[location.hash, document.activeElement.id, ids()]'),errors)
   p.close()

```

### fs0.log

```
4b15be1f2cb733eecec9fad40375e1f72ff261547c576be2fd505df0249de9c0
143.0.7499.0
de regular [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexgtf', 1, 6]]], ['keydown', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexgtf', 1, 6]]], ['close', None, None, 'sheetDlg', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexgtf', 1, 6]]], ['keyup', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexgtf', 1, 6]]], ['keydown', 'Shift', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexgtf', 1, 6]]], ['keyup', 'Shift', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexgtf', 1, 6]]], ['keydown', 'Enter', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexgtf', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern?kind=alt0', False, [['2026-12-18-mxtexgtf', 1, 6]]]] ['#eltern?kind=alt0', '', [['2026-12-18-mxtexgtf', 1, 6]]] []
de fast [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexhdz', 1, 6]]], ['keydown', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexhdz', 1, 6]]], ['keyup', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexhdz', 1, 6]]], ['close', None, None, 'sheetDlg', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexhdz', 1, 6]]], ['keydown', 'Shift', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexhdz', 1, 6]]], ['keyup', 'Shift', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexhdz', 1, 6]]], ['keydown', 'Enter', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexhdz', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern?kind=alt0', False, [['2026-12-18-mxtexhdz', 1, 6]]]] ['#eltern?kind=alt0', '', [['2026-12-18-mxtexhdz', 1, 6]]] []
de escape [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexi0t', 1, 6]]], ['keydown', 'Escape', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexi0t', 1, 6]]], ['keyup', 'Escape', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexi0t', 1, 6]]], ['close', None, None, 'sheetDlg', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexi0t', 1, 6]]], ['keydown', 'Shift', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexi0t', 1, 6]]], ['keyup', 'Shift', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexi0t', 1, 6]]], ['keydown', 'Enter', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexi0t', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern?kind=alt0', False, [['2026-12-18-mxtexi0t', 1, 6]]]] ['#eltern?kind=alt0', '', [['2026-12-18-mxtexi0t', 1, 6]]] []
de held [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexie1', 1, 6]]], ['keydown', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexie1', 1, 6]]], ['close', None, None, 'sheetDlg', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexie1', 1, 6]]], ['keydown', 'Enter', True, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexie1', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexie1', 1, 6], ['2026-12-18-mxtexih8', 2, 6]]]] ['#eltern/fach/maths?kind=alt0', '', [['2026-12-18-mxtexie1', 1, 6], ['2026-12-18-mxtexih8', 2, 6]]] []
de programmatic [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexirx', 1, 6]]], ['keydown', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexirx', 1, 6]]], ['keyup', 'Enter', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexirx', 1, 6]]], ['close', None, None, 'sheetDlg', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexirx', 1, 6]]], ['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexirx', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexirx', 1, 6], ['2026-12-18-mxtexivy', 2, 6]]]] ['#eltern/fach/maths?kind=alt0', '', [['2026-12-18-mxtexirx', 1, 6], ['2026-12-18-mxtexivy', 2, 6]]] []
en regular [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexj7j', 1, 6]]], ['keydown', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexj7j', 1, 6]]], ['close', None, None, 'sheetDlg', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexj7j', 1, 6]]], ['keyup', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexj7j', 1, 6]]], ['keydown', 'Shift', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexj7j', 1, 6]]], ['keyup', 'Shift', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexj7j', 1, 6]]], ['keydown', 'Enter', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexj7j', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern?kind=alt0', False, [['2026-12-18-mxtexj7j', 1, 6]]]] ['#eltern?kind=alt0', '', [['2026-12-18-mxtexj7j', 1, 6]]] []
en fast [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexk2v', 1, 6]]], ['keydown', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexk2v', 1, 6]]], ['keyup', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexk2v', 1, 6]]], ['close', None, None, 'sheetDlg', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexk2v', 1, 6]]], ['keydown', 'Shift', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexk2v', 1, 6]]], ['keyup', 'Shift', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexk2v', 1, 6]]], ['keydown', 'Enter', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexk2v', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern?kind=alt0', False, [['2026-12-18-mxtexk2v', 1, 6]]]] ['#eltern?kind=alt0', '', [['2026-12-18-mxtexk2v', 1, 6]]] []
en escape [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexkdq', 1, 6]]], ['keydown', 'Escape', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexkdq', 1, 6]]], ['keyup', 'Escape', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkdq', 1, 6]]], ['close', None, None, 'sheetDlg', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkdq', 1, 6]]], ['keydown', 'Shift', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkdq', 1, 6]]], ['keyup', 'Shift', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkdq', 1, 6]]], ['keydown', 'Enter', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkdq', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern?kind=alt0', False, [['2026-12-18-mxtexkdq', 1, 6]]]] ['#eltern?kind=alt0', '', [['2026-12-18-mxtexkdq', 1, 6]]] []
en held [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexkox', 1, 6]]], ['keydown', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexkox', 1, 6]]], ['close', None, None, 'sheetDlg', 'sheetClose', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkox', 1, 6]]], ['keydown', 'Enter', True, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkox', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexkox', 1, 6], ['2026-12-18-mxtexkrl', 2, 6]]]] ['#eltern/fach/maths?kind=alt0', '', [['2026-12-18-mxtexkox', 1, 6], ['2026-12-18-mxtexkrl', 2, 6]]] []
en programmatic [['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, []], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexkz5', 1, 6]]], ['keydown', 'Enter', False, 'sheetClose', 'sheetClose', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexkz5', 1, 6]]], ['keyup', 'Enter', False, 'pBack', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkz5', 1, 6]]], ['close', None, None, 'sheetDlg', 'pBack', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkz5', 1, 6]]], ['keydown', 'Enter', False, 'pWorksheet-numbers', 'pWorksheet-numbers', '#eltern/fach/maths?kind=alt0', False, [['2026-12-18-mxtexkz5', 1, 6]]], ['keyup', 'Enter', False, '', '', '#eltern/fach/maths?kind=alt0', True, [['2026-12-18-mxtexkz5', 1, 6], ['2026-12-18-mxtexl16', 2, 6]]]] ['#eltern/fach/maths?kind=alt0', '', [['2026-12-18-mxtexkz5', 1, 6], ['2026-12-18-mxtexl16', 2, 6]]] []

```

### argff/check.mjs

```
import {schoolStandardsByQuest} from './standardkatalog.mjs'
const catalog=schoolStandardsByQuest()
import {derive} from './ableitung.mjs'
import {gapIsHeld,gapIndependentCount} from './lueckenverlauf.mjs'
import {checkEvent} from './ereignisse.mjs'
import {makeSnapshot,stateFrom} from './schnappschuss.mjs'
import events from './in.json' with {type:'json'}
import assert from 'node:assert/strict'
import fs from 'node:fs'
const html=fs.readFileSync('/tmp/atlasU02_index.html','utf8')
function goalLegend(de,topics){
  const current=goalGroup(SUBJECTS.flatMap(questsIn));
  if(!current)return '';
  if(topics)return `<div class="bq-legend-items"><span class="bq-legend-item">${goalSymbol('open',de,true)}${de?'Lernziel noch nicht in diesem Thema bestätigt.':'Learning goal not yet confirmed in this topic.'}</span><span class="bq-legend-item">${goalSymbol('held',de,true)}${de?'Lernziel in diesem Thema bestätigt.':'Learning goal confirmed in this topic.'}</span></div>`;
  return `<div class="bq-legend-items"><span class="bq-legend-item">${goalSymbol('open',de,true)}${de?'Mindestens ein Lernziel ist noch offen.':'At least one learning goal is still open.'}</span><span class="bq-legend-item">${goalSymbol('held',de,true)}${de?'Lernziel erreicht und bestätigt.':'Learning goal reached and confirmed.'}</span></div>`;
}
function goalSymbol(state,de,decorative=false,subject=false){
  if(!['open','reached','held'].includes(state))return '';
  const label=subject?(state==='held'
    ?(de?'Lernziel erreicht und bestätigt.':'Learning goal reached and confirmed.')
    :(de?'Mindestens ein Lernziel ist noch offen.':'At least one learning goal is still open.'))
    :state==='open'?(de?'Lernziel noch nicht in diesem Thema bestätigt.':'Learning goal not yet confirmed in this topic.')
    :state==='reached'?(de?'Lernziel erreicht, noch nicht in diesem Thema bestätigt.':'Learning goal reached, not yet confirmed in this topic.')
    :(de?'Lernziel in diesem Thema bestätigt.':'Learning goal confirmed in this topic.');
  const access=decorative?'aria-hidden="true"':`role="img" aria-label="${label}"`;
  return `<svg data-goal-status="${state}" ${access} focusable="false" width="22" height="22" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="26" r="20" fill="#db3546"/><circle cx="22" cy="26" r="15.7" fill="#fffdf4"/><circle cx="22" cy="26" r="11.4" fill="#db3546"/><circle cx="22" cy="26" r="7.1" fill="#fffdf4"/><circle cx="22" cy="26" r="3.3" fill="#db3546"/>${state==='held'?'<path d="M22 26L40 8" stroke="#fffdf4" stroke-width="5.6" stroke-linecap="round"/><path d="M22 26L41 7" stroke="#153964" stroke-width="3.8" stroke-linecap="round"/><path d="M32 15V8L40 0L41 7L48 8L40 16Z" fill="#2169bb"/><path d="M33 15L41 7L48 8L40 16Z" fill="#12396b"/>':''}</svg>`;
}
function goalGroup(keys){
  const states=keys.map(k=>goalStatus(k));
  return ['open','reached','held'].find(state=>states.includes(state))||'';
}
function goalLine(proof,state,de){
  const content=proof&&(de?STANDARD_TEXT:STANDARD_TEXT_EN)[proof.s];
  if(!state||!content)return '';
  const label=de?'Lernziel':'Learning goal';
  const verb=state==='reached'?(de?'wurde erreicht':'reached'):(de?'wurde gehalten':'maintained');
  const topic=esc(content);
  return `<p class="goal-line" style="margin:12px 0 0;line-height:1.45"><strong>${label}</strong> ${state==='open'?'· '+topic+(/[.!?]$/.test(topic)?'':'.'):verb+' ('+topic+')'}</p>`;
}
function goalStatus(k,proof=parentGoalProof(k)){
  const grant=viewerGrant();
  if(grant&&(!grant.scope.includes('learning')||!grant.scope.includes('school')))return '';
  if(!proof||!GAP_WEAK.includes(proof.r.st)||!gapQuests(proof.s).includes(k))return '';
  if(proof.held)return 'held';
  if(proof.v?.reached)return 'reached';
  // Older projections can retain scored answers without a journey. A current
  // grade-level window can show M, but can never prove confirmation.
  const rows=store.get('ev',{})[k]||[];
  return glanceDay(proof.r.day)&&rows.length&&rows.every(row=>glanceDay(row[0])&&row[0]>=proof.r.day)
    &&secureEvidence(rows)?'reached':'open';
}
function parentGoalProof(k){
  const s=mainStd(k),r=stdRating(s);
  if(!r)return null;
  const d=gapData(),trace=d.journey?.[s],v=trace?.schoolDay===r.day?trace.quests?.[k]:null;
  // A retained M/E or parent closure keeps its detailed history. It cannot
  // prove that this Quest confirmed an earlier weak assessment.
  if(!GAP_WEAK.includes(r.st)&&!v)return null;
  const held=GAP_WEAK.includes(r.st)&&gapIsHeld(v)&&!v.uncertain&&
    glanceDay(r.day)&&glanceDay(v.reached?.day)&&glanceDay(v.held.day)&&
    r.day<=v.reached.day&&v.reached.day<=v.held.day;
  // Read-only viewers see the same derived closure as the practice page.
  // Never save it here, and never transfer proof between Quests.
  const visible=gapVisibleClosures(d)[s];
  const closed=visible?.schoolDay===r.day?visible:null;
  return {s,r,v,held,closed};
}
function parentQuestProof(k,a,proof){
  const status=goalStatus(k,proof);
  if(!status){
    // Retain the recorded journey without presenting a current learning goal.
    const grant=viewerGrant();
    if(!proof?.v||!['M','E'].includes(proof.r.st)||grant&&(!grant.scope.includes('learning')||!grant.scope.includes('school')))return '';
    return gapJourneyHTML(proof.s,proof.r,proof.closed,k,{
      history:true,title:parentProofText(GAP_TEXT[PL()]).title,summary:'',mini:'',held:false,reached:!!proof.v.reached
    });
  }
  const de=PL()==='de',{s,r,v,held,closed}=proof,name=esc(playerName());
  const reached=status!=='open',practiced=reached||!!v?.first?.length;
  const done=[true,practiced,reached,held];
  const labels=['Evaluation',de?'Übt':'Practicing',reached?(de?'M erreicht':'Reached M'):(de?'M erreichen':'Reach M'),held?(de?'Gehalten':'Held'):(de?'Bestätigen':'Confirm')];
  const steps=labels.map((t,i)=>`<span class="bq-learning-step bq-learning-step--${done[i]?'done':practiced&&i===done.indexOf(false)?'current':'future'}${done[i]?' done':''}">${t}</span>`).join('');
  const mini=`<div class="pjourney-mini" aria-label="${de?'Lernverlauf':'Learning journey'}">${steps}</div>`;
  const title=goalSymbol(status,de,true)+'<span>'+(de?'Lernziel erreichen und bestätigen':'Reaching and confirming the learning goal')+'</span>';
  const content=(de?STANDARD_TEXT:STANDARD_TEXT_EN)[s];
  const description=held?(de?'Erreicht und bestätigt':'Reached and confirmed'):reached
    ?(de?'Erreicht, noch nicht bestätigt':'Reached, awaiting confirmation'):!a.schoolBase&&['m','e'].includes(a.level)
      ?parentProofText(GAP_TEXT[PL()]).currentSecure:(de?'Noch nicht erreicht':'Not yet reached');
  const lead=`<p><strong>${de?'Lernziel':'Learning goal'}</strong> · ${esc(content)}</p><p><strong>${description}</strong></p>`;
  let summary='';
  if(held){
    const exact=day=>parentRecordedDay(day)&&day<=dayKey();
    if(v.reached?.kind==='reached'&&exact(v.reached.day)&&exact(v.held.day)){
      const start=fmtDay(v.reached.day),end=fmtDay(v.held.day);
      summary=`<p>${de?(name?`${name} hat die Stufe M am ${start} erreicht und am ${end} bestätigt.`:`M wurde am ${start} erreicht und am ${end} bestätigt.`)
        :(name?`${name} reached M on ${start} and confirmed it on ${end}.`:`M was reached on ${start} and confirmed on ${end}.`)}</p>`;
    }
    if(!summary&&exact(v.held.day)){
      const day=fmtDay(v.held.day);
      summary=`<p>${de?'M wurde am '+day+' bestätigt.':'M was confirmed on '+day+'.'}</p>`;
    }
    const all=v.checks.length===6&&v.checks.every(x=>x.ok&&x.independent);
    summary+=`<p>${all?(de?'Alle 6 Folgeaufgaben waren beim ersten Versuch richtig. ':'All 6 follow-up questions were correct on the first try. '):''}${de?'Für die Bestätigung genügen 5 von 6 ohne erfasste Hilfe.':'Confirmation requires 5 out of 6 with no recorded help.'}</p>`;
  }else if(a.old&&!closed&&r.day<=a.last&&GAP_WEAK.includes(r.st)){
    const level=a.level.toUpperCase();
    const topic=s==='M-N1'?(de?'beim Stellenwert':'in place value'):(de?'in diesem Thema':'in this topic');
    summary=`<p>${de?`Ziel war es, ${topic} die Stufe M zu erreichen.`:`The goal was to reach M ${topic}.`}${a.schoolBase||a.level==='na'?'':de?` Beim letzten Üben lag der Stand bei ${level}.`:` The last recorded level was ${level}.`}</p>`;
  }
  if(!held&&!closed){
    if(reached){
      if(v?.reached?.kind==='reached'&&glanceDay(v.reached.day)){
        const day=fmtDay(v.reached.day);
        summary+=`<p>${de?'M wurde am '+day+' erreicht.':'M was reached on '+day+'.'}</p>`;
      }
    }else if(!a.old&&!v?.uncertain&&glanceDay(r.day)&&!glanceActivity(new Set([k])).pending){
      const progress=questProgress(k),n=progress.right;
      if(glanceForecast(progress)&&(store.get('ev',{})[k]||[]).every(row=>glanceDay(row[0]))){
        summary+=de
          ?`<p>Löst ${glanceChild()} ${n===1?'die nächste Aufgabe':n===2?'die nächsten beiden Aufgaben':'die nächsten '+n+' Aufgaben'} auf Klassenniveau beim ersten Versuch ohne Hilfe richtig, ist in Big Quest hier die Stufe M erreicht.</p>`
          :`<p>If ${glanceChild()} answers the next ${n===1?'grade-level question':(n===2?'two':n)+' grade-level questions'} correctly on the first try without help, ${glanceChild()} will reach level M in Big Quest for this topic.</p>`;
      }
    }
  }
  return gapJourneyHTML(s,r,closed,k,{title,summary:lead+summary,mini,held,reached});
}
function parentProofText(base){
  const de=PL()==='de';
  const correct=de?'beim ersten Versuch ohne erfasste Hilfe richtig':'correct on the first try with no recorded help';
  const score=(r,n=6)=>de?`${r} von ${n} ${correct}`:`${r} of ${n} ${correct}`;
  return {...base,
    before:de?'Erste gewertete Einträge nach der Evaluation':'First scored entries after the evaluation',
    now:de?'Letzte gewertete Einträge':'Latest scored entries',
    sample:de?'Verglichen werden bis zu 6 frühe und 6 aktuelle gewertete Einträge in diesem Thema.':'This compares up to 6 early and 6 recent scored entries in this topic.',
    legacy:de?'M wurde bereits beobachtet. Genaues Datum nicht belegt.':'M was observed earlier. Exact date unknown.',
    currentSecure:de?'Kein früherer Zielnachweis gespeichert.':'No earlier goal evidence recorded.',
    checking:(n,r)=>(de?`${n} von 6 bearbeitet`:`${n} of 6 completed`)+(n?' · '+score(r,n):''),
    held:r=>(de?'Gehalten':'Held')+' · '+score(r),
    target:de?'Für die Bestätigung genügen 5 von 6 ohne erfasste Hilfe.':'Confirmation requires 5 out of 6 with no recorded help.',
    previous:(n,r,unknown)=>base.group(n)+': '+score(r)+(unknown?(de?' · frühere Belege unvollständig':' · earlier records incomplete'):''),
    legend:'✓ '+correct+(de?' · × Kriterium nicht erfüllt · ? früherer Beleg fehlt':' · × criterion not met · ? earlier evidence missing')
  };
}
function gapJourneyHTML(s,r,c,quest=null,steps=null){
  const T=quest?parentProofText(GAP_TEXT[PL()]):GAP_TEXT[PL()],d=gapData(),trace=d.journey?.[s],same=trace?.schoolDay===r.day;
  const eligible=same?trace:c&&!quest?trace:null,v=quest?(eligible?.quests?.[quest]?{k:quest,...eligible.quests[quest]}:null):gapJourneyBest(eligible),schoolClosed=['M','E'].includes(r.st),closed=schoolClosed||!!(c&&c.schoolDay>=r.day);
  // A standard may have been closed by another quest. That is neither
  // a legacy closure nor evidence that this quest was confirmed.
  const sibling=quest&&c?.by==='app'&&c.quest&&c.quest!==quest&&same&&c.schoolDay===r.day
    &&mainStd(c.quest)===s&&parentGoalProof(c.quest)?.held;
  const de=PL()==='de';
  const byParents=quest&&!schoolClosed&&!steps.held&&c?.by==='parents';
  const reason=byParents?(de?'Die Eltern haben das zusätzliche Üben beendet. Für dieses Thema liegt keine Bestätigung vor.'
    :'The parents ended extra practice. The learning goal hasn’t been confirmed in this topic.')
    :sibling&&gapQuests(s).includes(c.quest)&&!steps.held?(de
      ?`Derselbe Standard wurde in ${esc(WORLDS[c.quest].name)} bestätigt. Für ${esc(WORLDS[quest].name)} fehlt der eigene Nachweis.`
      :`The same standard was confirmed in ${esc(WORLDS[c.quest].name)}. The learning goal hasn’t been confirmed in ${esc(WORLDS[quest].name)}.`):'';
  const source=reason?'':c?.by==='parents'?T.parentClosed:schoolClosed?T.schoolClosed(PSTAND[PL()][SL[r.st]]||r.st)
    :gapIsHeld(v)?'':sibling?T.currentSecure:T.oldClosed;
  const count=a=>T.right(a.filter(x=>x.ok).length,a.length);
  const selected=quest||v?.k||gapQuests(s)[0],currentSecure=selected&&['M','E'].includes(standOf(selected));
  const recent=(store.get('attempts',[])||[]).filter(a=>a.skill===selected&&a.day>=r.day&&a.attempt===1&&!a.hintShown&&!a.exampleShown&&!a.solutionShown).slice(-6);
  const practice=v?`${v.complete?T.before:T.missing+'<br>'+T.observed}<br><b>${count(v.first)}</b><br>${T.now}: <b>${count(v.recent)}</b>`:recent.length?`${T.missing}<br>${T.now}: <b>${count(recent)}</b>`:T.noPractice;
  const dated=day=>parentRecordedDay(day)&&day<=dayKey();
  const reach=v?.reached?v.reached.kind==='observed'||quest&&!dated(v.reached.day)?T.legacy:(quest?'':T.reached+' ')+fmtDay(v.reached.day):currentSecure?T.currentSecure:T.notReached;
  const checks=v?.checks||[],held=quest?steps.held:gapIsHeld(v)&&!v.uncertain;
  const proof=(closed&&source?source+'<br>':'')+(held?T.held(gapIndependentCount(checks)):!closed?T.checking(checks.length,gapIndependentCount(checks))+'<br>'+T.target:'');
  const prior=(v?.groups||[]).map((group,i)=>T.previous(i+1,gapIndependentCount(group),group.some(x=>typeof x.independent!=='boolean'))).join('<br>');
  const block=v?.reached?T.group((v.groups||[]).length+1)+'<br>':'';
  const done=[true,!!v||!!recent.length||!!steps?.reached,quest?steps.reached:!!v?.reached||!!currentSecure,!!held];
  const content=[quest?(dated(r.day)?fmtDay(r.day):''):`${esc(PSTAND[PL()][SL[r.st]]||r.st)}<br>Evaluation ${fmtDay(r.day)}`,practice,reach,block+proof+(prior?'<br>'+prior:'')];
  const dots=Array.from({length:6},(_,i)=>{const a=checks[i],mark=!a?'○':typeof a.independent!=='boolean'?'?':a.independent?'✓':'×';return `<span class="gjdot ${a?(a.independent===true?'yes':'no'):''}" aria-label="${i+1}: ${mark}">${mark}</span>`;}).join('');
  const shaky=closed&&(v?.later||[]).some(x=>!x.ok);
  const stages=quest?T.stages.map((label,i)=>done[i]?label:i===2?(PL()==='de'?'M erreichen':'Reach M'):i===3?(PL()==='de'?'Lernziel bestätigen':'Confirm goal'):label):T.stages;
  const extra=d.hold[s]?.schoolDay>=r.day;
  const practiceDecision=closed&&held?T.closed:closed||extra
    ?(PL()==='de'?'Zusätzliches Üben':'Extra practice')+' · '+(closed
      ?(PL()==='de'?'abgeschlossen':'completed')
      :(PL()==='de'?'von Ihnen offen gehalten':'kept open by you'))
    :T.open;
  if(quest)return `<details class="bq-inline-disclosure" data-part="${steps.history?'history':'proof'}" data-quest-journey="${esc(quest)}"><summary>${steps.title}</summary><div class="bq-inline-body">${steps.summary}${steps.mini}<h3>${T.title} · ${esc(WORLDS[quest]?.name||quest)}</h3><p class="gjstate">${practiceDecision}</p>${reason?`<p class="goal-reason">${reason}</p>`:''}<ol class="bq-step-cards bq-journey-stages" data-journey="${esc(s)}">${stages.map((title,i)=>`<li class="bq-step-card${done[i]?' done':''}" data-stage="${i+1}"><strong>${done[i]?'✓':i+1} ${title}</strong><div><p>${content[i]}</p>${i===3?`<div class="bq-actions" aria-label="${PL()==='de'?'Gehalten-Nachweis':'Held evidence'}">${dots}</div><p class="bq-muted">${T.legend}</p>`:''}</div></li>`).join('')}</ol><p class="bq-muted">${T.sample}</p>${v?.uncertain?`<p class="bq-muted">${T.uncertain}</p>`:''}${shaky?`<div class="bq-notice bq-notice--warning">${T.shaky}</div>`:''}</div></details>`;
  return `<section class="pgapjourney" data-journey="${esc(s)}" aria-label="${T.title}"><h5>${T.title}${selected?` · ${esc(WORLDS[selected]?.name||selected)}`:''}</h5><p class="gjstate">${closed?T.closed:T.open}${d.hold[s]?.schoolDay>=r.day?' · '+(PL()==='de'?'von Ihnen offen gehalten':'kept open by you'):''}</p><ol class="gjstations">${T.stages.map((title,i)=>`<li class="${done[i]?'done':''}" data-stage="${i+1}"><b><span class="gjnumber">${done[i]?'✓':i+1}</span> ${title}</b><p>${content[i]}</p>${i===3?`<div class="gjchecks">${dots}</div><p class="small">${T.legend}</p>`:''}</li>`).join('')}</ol><p class="small">${T.sample}</p>${v?.uncertain?`<p class="small">${T.uncertain}</p>`:''}${shaky?`<p class="gjshaky">${T.shaky}</p>`:''}</section>`;
}
let lang='de',grant=null;
const PL=()=>lang,viewerGrant=()=>grant, GAP_WEAK=['C','RS'], esc=String, dayKey=()=> '2026-12-18',fmtDay=String, parentRecordedDay=Boolean, glanceDay=d=>!!d&&d<=dayKey();
const GAP_TEXT={de:{stages:['a','b','c','d'],group:String,right:(x,n)=>x+'/'+n},en:{stages:['a','b','c','d'],group:String,right:(x,n)=>x+'/'+n}};
const WORLDS={combos:{name:'Number Combinations'},wordprob:{name:'Word Problems'},numbers:{name:'Time & Numbers'},round:{name:'Rounding Road'}}, SUBJECTS=['math'],questsIn=()=>Object.keys(WORLDS), mainStd=k=>catalog[k][0],gapQuests=s=>questsIn().filter(k=>catalog[k].includes(s)), stdRating=s=>s==='M-N3'?null:{st:'C',day:'2026-10-27'}, STANDARD_TEXT={'M-N1':'Place value','M-N4':'Word problems'},STANDARD_TEXT_EN=STANDARD_TEXT;
const record={first:[],recent:[],reached:{day:'2026-11-28',kind:'reached'},held:{rule:'independent-first.v1',day:'2026-12-04'},checks:Array(6).fill({independent:true,ok:true})};
let d={hold:{},journey:{'M-N4':{schoolDay:'2026-10-27',quests:{combos:record}}},closed:{'M-N1':{schoolDay:'2026-10-27',by:'parents'},'M-N4':{schoolDay:'2026-10-27',by:'app',quest:'combos'}}};
const gapVisibleClosures=()=>d.closed,gapData=()=>d,store={get:(k,def)=>def},standOf=()=> 'C',playerName=()=> 'Mia',glanceActivity=()=>({pending:true});
for(const f of [parentGoalProof,goalStatus,goalSymbol,goalLegend,goalLine,goalGroup,parentQuestProof,parentProofText,gapJourneyHTML])assert(html.includes(f.toString()))
let total=0,bad=0
function test(n,ok){total++;if(!ok)bad++;console.log(lang,n,ok?'pass':'FAIL')}
for(lang of ['de','en']){
 const de=lang==='de'
 for(const [k,exp] of Object.entries({combos:'held',wordprob:'open',numbers:'open',round:''})){
  const proof=parentGoalProof(k), state=goalStatus(k), card=parentQuestProof(k,{level:'c'},proof),line=goalLine(proof,state,de);
  test(k,state===exp && !!line===!!exp && !!card===!!exp && (card.match(/<path /g)||[]).length===(exp==='held'?4:0) && (k!='wordprob'||card.includes('Number Combinations'))&&(k!='numbers'||/Eltern haben|parents ended/.test(card)))
 }
 test('group',goalGroup(['combos','wordprob'])==='open')
 grant={scope:['learning']};test('restricted',goalStatus('combos')==='');grant=null
 record.checks[0]={independent:false,ok:false};test('5/6',goalStatus('combos')==='held')
 record.checks[1]={independent:false,ok:false};test('4/6',goalStatus('combos')==='reached')
 record.checks.fill({ok:true,independent:true});record.uncertain=true;test('uncertain',goalStatus('combos')==='reached');record.uncertain=false
 d.journey['M-N4'].schoolDay='2026-10-26';test('stale',goalStatus('combos')==='open');d.journey['M-N4'].schoolDay='2026-10-27'
}
const [created,a,b,c,e,school]=events,now=Date.parse('2026-12-18T14:00Z')
for(const ev of events)assert.deepEqual(checkEvent(ev),[])
const snap=await makeSnapshot([created,a],{now:Date.parse(a.at)+3000,author:'p_parent',device:'d_parent'})
const continued=await stateFrom([b,school],snap,{now})
console.log('snap',continued.weg)
for(const [name,...rows] of [['zero'],['A',a],['B',b],['AB',a,b],['BA',b,a,b],['AC',a,c],['AD',a,e],['snapshot']]){
 let state=name==='snapshot'?continued.state:derive([created,...rows,school],{now})
 d=state.gaps
 const v=d.journey?.['M-N1']?.quests?.numbers
 console.log(name,v?.total,v?.first.length,v?.recent.length,state.attempts.map(t=>[t.day,t.skill,t.ok]))
 const expected=['A','AC','AD'].includes(name)
 const proof={s:'M-N1',r:{day:'2026-12-18',st:'C'},v,held:false,closed:null}


 for(lang of ['de','en']){
  const card=parentQuestProof('numbers',{level:'c'},proof)
  const detail=card.match(/data-stage="2"><strong>(.*?)<\/strong>/)[1].startsWith('✓')
  const mini=card.match(/bq-learning-step--\w+/g)[1].endsWith('--done')
  console.log({detail,mini,expected})
  test(name,detail===expected&&mini===expected)
 }
}
console.log({total,bad})

```

### argff/report.log

```
de combos pass
de wordprob pass
de numbers pass
de round pass
de group pass
de restricted pass
de 5/6 pass
de 4/6 pass
de uncertain pass
de stale pass
en combos pass
en wordprob pass
en numbers pass
en round pass
en group pass
en restricted pass
en 5/6 pass
en 4/6 pass
en uncertain pass
en stale pass
snap schnappschuss
zero undefined undefined undefined []
{ detail: false, mini: false, expected: false }
de zero pass
{ detail: false, mini: false, expected: false }
en zero pass
A 1 1 1 [ [ '2026-12-18', 'numbers', true ] ]
{ detail: true, mini: true, expected: true }
de A pass
{ detail: true, mini: true, expected: true }
en A pass
B undefined undefined undefined [ [ '2026-12-17', 'numbers', true ] ]
{ detail: false, mini: false, expected: false }
de B pass
{ detail: false, mini: false, expected: false }
en B pass
AB 0 0 0 [ [ '2026-12-17', 'numbers', true ] ]
{ detail: true, mini: false, expected: false }
de AB FAIL
{ detail: true, mini: false, expected: false }
en AB FAIL
BA 0 0 0 [ [ '2026-12-17', 'numbers', true ] ]
{ detail: true, mini: false, expected: false }
de BA FAIL
{ detail: true, mini: false, expected: false }
en BA FAIL
AC 1 1 1 [ [ '2026-12-18', 'numbers', true ] ]
{ detail: true, mini: true, expected: true }
de AC pass
{ detail: true, mini: true, expected: true }
en AC pass
AD 1 1 1 [
  [ '2026-12-18', 'numbers', true ],
  [ '2026-12-17', 'numbers', true ]
]
{ detail: true, mini: true, expected: true }
de AD pass
{ detail: true, mini: true, expected: true }
en AD pass
snapshot 0 0 0 [ [ '2026-12-17', 'numbers', true ] ]
{ detail: true, mini: false, expected: false }
de snapshot FAIL
{ detail: true, mini: false, expected: false }
en snapshot FAIL
{ total: 36, bad: 6 }

```

### lexF.py

```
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
  start('#eltern/hilfe',1)
  action('#pQuickAnswers>summary')
  action('[data-faq=goal]>summary')
  print(lang,'FAQ',p.locator('[data-faq=goal]').inner_text())
  print(p.locator('#pGoalManual').aria_snapshot())
  action('#pGoalManual')
  print(lang,'manual',p.url)
  for det in p.locator('[data-learning-goals] details').all():
   det.locator('summary').first.click()
   print(det.inner_text())
  action('#pManualBack')
  p.wait_for_url('**/#eltern/hilfe*')
  print('returned',p.url)

```

### lexF.log

```
4b15be1f2cb733eecec9fad40375e1f72ff261547c576be2fd505df0249de9c0
Chromium 143.0.7499.0
de FAQ Wie hängen Lernziel und Einstufung zusammen?

Ein Lernziel (Learning Goal) beschreibt, was Ihr Kind lernen soll. Die Einstufung zeigt, wie die Lehrkraft die Leistung Ihres Kindes einschätzt. Ein Lernziel kann auch ohne Einstufung in Toddle stehen.

Ein Beispiel · Mia soll erklären können, warum die 6 in 4.605 für 600 steht. Die Lehrkraft hat Mia dafür mit C (Consolidating) eingestuft. Das bedeutet, dass Mia diese Fähigkeit noch festigt.

Big Quest zeigt Mias Übungsstand getrennt davon. Auch wenn Mia hier schon M erreicht hat, bleibt die Einstufung der Schule bei C, bis die Schule sie ändert.

 Lernziel noch nicht in diesem Thema bestätigt. Mia kann die Stufe M schon erreicht haben. Die Bestätigung für dieses Thema steht noch aus.

 Lernziel in diesem Thema bestätigt. Mia hat die Stufe M erreicht und gehalten. Dafür hat sie mindestens 5 der nächsten 6 Aufgaben beim ersten Versuch ohne Hilfe richtig gelöst.

Die Zielscheibe zeigt die Bestätigung im jeweiligen Thema. Sie sagt nicht aus, ob gerade zusätzlich geübt wird. Mehr im Handbuch ›

Vergleiche zeigen Anzahl und Richtigkeit gespeicherter Antworten, keine schulische Bewertung und keinen Nachweis, wer selbst geantwortet hat. Fehlende frühere Belege bleiben sichtbar.

Mehr dazu ›
- link "Mehr im Handbuch ›":
  - /url: "#eltern/handbuch/practice-focus?kind=alt0"
de manual https://localhost/#eltern/handbuch/practice-focus?kind=alt0
Wie hängen Lernziel und Einstufung zusammen?

Ein Lernziel beschreibt, was Ihr Kind lernen soll. Eine Einstufung beschreibt, wie die Lehrkraft seine Leistung beurteilt. Ein Lernziel in Toddle kann auch ohne Einstufung vorliegen.

Ein Beispiel · Mia soll erklären können, warum die 6 in 4.605 für 600 steht. Die Lehrkraft hat Mia dafür mit C (Consolidating) eingestuft. Das bedeutet, dass Mia diese Fähigkeit noch festigt.

Big Quest zeigt Mias Übungsstand getrennt davon. Auch wenn Mia hier schon M erreicht hat, bleibt die Einstufung der Schule bei C, bis die Schule sie ändert.

 Lernziel noch nicht in diesem Thema bestätigt. Mia kann die Stufe M schon erreicht haben. Die Bestätigung für dieses Thema steht noch aus.

 Lernziel in diesem Thema bestätigt. Mia hat die Stufe M erreicht und gehalten. Dafür hat sie mindestens 5 der nächsten 6 Aufgaben beim ersten Versuch ohne Hilfe richtig gelöst.

Die Zielscheibe zeigt die Bestätigung im jeweiligen Thema. Sie sagt nicht aus, ob gerade zusätzlich geübt wird.

Für das zusätzliche Üben wählt Big Quest passende Themen mit C oder RS aus. Ohne Einstufung entsteht daraus kein automatisches Übungsziel. Wenn Sie das zusätzliche Üben selbst beenden, gilt das allein noch nicht als Bestätigung.
Warum übt mein Kind dieses Thema?

In einer Evaluation kann die Lehrkraft einzelne Fähigkeiten bewerten. Eine Empfehlung unter „Areas of Development“ beschreibt, was Ihr Kind weiter vertiefen könnte. Beides kann in derselben Evaluation stehen. Auch bei einer guten Bewertung kann die Lehrkraft eine Vertiefung empfehlen.

Unter „Evaluations & Aufgabensteuerung“ sehen Sie die Fokusthemen. Bei automatischer Auswahl berücksichtigt Big Quest zugeordnete Empfehlungen der Lehrkraft, ein offenes Lernziel und Themen, bei denen die Übungen selbst Unterstützungsbedarf zeigen. Mehrere Gründe können gleichzeitig zutreffen. Bei manueller Auswahl bestimmen Sie die Fokusthemen.

Für Empfehlungen aus importierten Evaluationen berücksichtigt Big Quest die letzten acht Wochen. Liegt für diesen Zeitraum keine zugeordnete Empfehlung vor, können ältere Empfehlungen einfließen. In der Quest-Karte finden Sie unter „Evaluation der Schule“ oder „Hinweis der Schule“ den Wortlaut, sofern er vorliegt. „Ohne Einstufung“ bedeutet, dass es zu diesem Thema einen Hinweis, aber keine schulische Einstufung gibt.
Wann wird ein Lernziel zusätzlich geübt?

Big Quest verwendet für jede Fähigkeit die jüngste gültige Einstufung. Ein Thema kann mehrere Fähigkeiten berühren. Eine davon ist der Hauptstandard der Quest. Eine zusätzliche Übung zum Lernziel kommt bei „Requires support“ (RS) oder „Consolidating“ (C) infrage, wenn mindestens eine passende Quest freigegeben ist und die Fähigkeit dort Hauptstandard ist. Eine weitere Zuordnung allein reicht dafür nicht aus.

Bei „Meeting expectations“ (M) oder „Extending“ (E) entsteht aus dieser Einstufung kein zusätzlicher Übungsauftrag. Eine gesperrte Quest kann erst nach der Freigabe berücksichtigt werden.
Welches Lernziel kommt zuerst?

Big Quest wählt für das zusätzliche Üben jeweils ein offenes Lernziel. Ihre Wahl unter „Dieses zuerst üben“ hat Vorrang. Sonst stehen RS vor C und bei gleicher Einstufung ältere Bewertungen vor neueren. Sind alle Themen eines Ziels bereits aus anderen Gründen im Fokus, kann ein anderes Ziel vorgezogen werden.

In einer gemischten Runde mit acht Aufgaben sind für das zusätzliche Lernziel bis zu zwei Plätze vorgesehen. Dasselbe Thema kann häufiger vorkommen, etwa wenn es auch aus einem anderen Grund ausgewählt wird oder keine anderen Fokusthemen verfügbar sind. Auch beim direkten Üben einer Quest und auf ausgewerteten Übungsblättern kann Ihr Kind Fortschritte machen.
Wann ist das Lernziel erreicht?

Für M braucht Ihr Kind mindestens sechs gewertete Antworten auf Klassenniveau. Mindestens 80 Prozent müssen im ersten Versuch richtig sein. Big Quest betrachtet dafür bis zu 20 der letzten Antworten auf Klassenniveau aus den 60 zuletzt gewerteten Ergebnissen der Quest. Mit erfasster Hilfe gelöste Aufgaben zählen zur Grundlage.

Bei „Time & Numbers“ beginnt Ihr Kind beispielsweise mit fünf Aufgaben. Fünf richtige Antworten bei fünf Aufgaben sind 100 Prozent. Es fehlt noch eine Aufgabe. Bei fünf richtigen von sechs sind es rund 83 Prozent. Damit ist M erreicht. Für E sind zusätzlich mindestens vier anspruchsvollere Aufgaben und mindestens 70 Prozent richtige Antworten unter den letzten maximal zwölf dieser Aufgaben nötig.
Wie wird das Lernziel bestätigt?

Nach dem Erreichen von M betrachtet Big Quest die nächsten sechs gewerteten Aufgaben derselben Quest. Die Aufgabe, mit der Ihr Kind M erreicht, gehört noch nicht dazu. Hatte Ihr Kind M schon erreicht, kann die erste Aufgabe ab dem Bewertungsdatum mitzählen.

Fünf der sechs Aufgaben müssen im ersten Versuch ohne erfasste Hilfe richtig sein. Dabei können auch Grundlagenaufgaben zählen. Ein zweiter Versuch zählt nicht als neue Aufgabe. Zeigt Ihr Kind vor dem ersten Versuch die Lösung an, zählt die Aufgabe als nicht selbstständig gelöst.

Reichen die sechs Antworten nicht aus, beginnt eine neue Gruppe von sechs Aufgaben. Es gibt keine Wartezeit. Ihr Kind muss M dafür nicht erneut erreichen. Die Bestätigung dokumentiert einen Erfolg im Verlauf. Der aktuelle Übungsstand kann davon abweichen. Haben mehrere Quests denselben Hauptstandard, kann die Bestätigung in einer Quest das zusätzliche Üben für diesen Standard beenden. Den Pfeil erhält nur das Thema mit eigenem Nachweis.
Was passiert danach und was kann ich ändern?

Nach der Bestätigung beendet Big Quest das zusätzliche Üben für dieses Lernziel und wählt gegebenenfalls das nächste aus. Auch eine neuere schulische Einstufung mit M oder E beendet den zusätzlichen Bedarf aus der bisherigen Bewertung. Bei einer neuen Bewertung mit RS oder C kann das Ziel erneut offen sein.

Spätere Fehler oder eine Übungspause öffnen ein abgeschlossenes Ziel allein nicht wieder. Das Thema kann trotzdem erneut vorkommen, wenn Ihr Kind dabei Unterstützung braucht oder eine Empfehlung der Lehrkraft vorliegt.

Unter „Evaluations & Aufgabensteuerung“ beendet „Nicht mehr extra üben“ die zusätzliche Auswahl. „Wieder extra üben“ öffnet das Ziel erneut und gibt ihm Vorrang. Für dieselbe schulische Bewertung bleibt es dann offen, bis Sie es selbst wieder schließen. Damit ändern Sie weder die Schulbewertung noch die Freigabe der Quest.

Mit „Manuell“ pausiert die automatische Auswahl zusätzlicher Lernzielaufgaben. Übungsergebnisse zählen weiterhin. Mit „Automatisch“ übernimmt Big Quest die Auswahl wieder.
returned https://localhost/#eltern/hilfe
en FAQ How does a learning goal relate to a school rating?

A learning goal describes what your child is expected to learn. The rating shows how the teacher assesses your child’s performance. A learning goal can appear in Toddle even without a rating.

An example · Mia’s goal is to explain why the 6 in 4,605 stands for 600. The teacher rated Mia C (Consolidating) for this skill. That means Mia is still building this skill.

Big Quest shows Mia’s practice level separately. Even if Mia has already reached M here, the school rating stays at C until the school changes it.

 Learning goal not yet confirmed in this topic. Mia may already have reached level M. Confirmation for this topic is still pending.

 Learning goal confirmed in this topic. Mia reached level M and maintained it. Mia answered at least 5 of the next 6 tasks correctly on the first try without help.

The target shows whether the goal has been confirmed in this topic. It doesn’t tell you whether extra practice is currently active. More in the manual ›

Comparisons show saved answer counts and correctness, not a school grade or proof of who answered independently. Missing earlier evidence stays visible.

Learn more ›
- link "More in the manual ›":
  - /url: "#eltern/handbuch/practice-focus?kind=alt0"
en manual https://localhost/#eltern/handbuch/practice-focus?kind=alt0
How does a learning goal relate to a school rating?

A learning goal describes what your child is expected to learn. A rating shows how the teacher assesses your child’s performance. A learning goal can appear in Toddle even without a rating.

An example · Mia’s goal is to explain why the 6 in 4,605 stands for 600. The teacher rated Mia C (Consolidating) for this skill. That means Mia is still building this skill.

Big Quest shows Mia’s practice level separately. Even if Mia has already reached M here, the school rating stays at C until the school changes it.

 Learning goal not yet confirmed in this topic. Mia may already have reached level M. Confirmation for this topic is still pending.

 Learning goal confirmed in this topic. Mia reached level M and maintained it. Mia answered at least 5 of the next 6 tasks correctly on the first try without help.

The target shows whether the goal has been confirmed in this topic. It doesn’t tell you whether extra practice is currently active.

Big Quest selects eligible topics rated C or RS for extra practice. A goal without a rating does not automatically trigger extra practice. Choosing to stop extra practice does not by itself confirm the goal.
Why is my child practicing this topic?

In an evaluation, the teacher can rate individual skills and suggest next steps under “Areas of Development.” These recommendations can appear alongside a high rating.

Open “Evaluations & Practice Settings” to see the focus topics. In Automatic mode, Big Quest considers teacher recommendations linked to quests, one open learning goal, and topics where practice results suggest a need for support. Several reasons can apply. In Manual mode, you choose the focus topics.

Big Quest looks at recommendations from imported evaluations for the last eight weeks. If none are linked to topics in that period, older recommendations may count. The quest card shows the teacher’s comments under “School evaluation” or “School feedback” when available. “Not rated” means the teacher provided feedback without a school rating for this topic.
When does a learning goal get extra practice?

Big Quest uses the latest valid rating for each skill. A quest can cover several skills. One is its main standard. A rating of Requires support (RS) or Consolidating (C) can lead to extra practice if the skill is the main standard for at least one available quest. A secondary link alone is not enough.

Meeting expectations (M) and Extending (E) do not trigger extra practice for that rating. A locked quest must be turned on before it can count.
Which learning goal comes first?

Big Quest selects one open goal at a time for extra practice. “Practice this first” gives your choice priority. Otherwise, RS comes before C. For equal ratings, the older evaluation comes first. If all the topics for one goal are already in focus for other reasons, another goal can come first.

Big Quest sets aside up to two of eight tasks in a mixed round for the selected goal. The same topic can come up more often if it is also selected for another reason or no other focus topics are available. Direct practice and recorded practice sheet results can count too.
When has my child reached the goal?

For M, your child needs at least six scored grade-level answers, with at least 80 percent correct on the first try. Big Quest checks up to 20 recent grade-level answers from the last 60 scored results for this quest. Tasks completed with recorded help count at the foundation level.

For example, your child starts with five tasks in “Time & Numbers.” Five correct answers out of five is 100 percent, but one more task is needed. Five correct out of six is about 83 percent, enough for M. E also requires at least four more challenging tasks with at least 70 percent correct across up to 12 recent tasks at that level.
How is the goal confirmed?

After your child reaches M, Big Quest checks the next six scored tasks in the same quest. The answer that first earns M is separate. If your child had already reached M, the first task on or after the evaluation date can count.

At least five of the six must be correct on the first try without recorded help. Foundation tasks can count. A second try is not a new task. Viewing the solution before trying counts as help.

If fewer than five qualify, Big Quest checks the next group of six. Your child can continue right away without reaching M again. Confirmation records an achievement. The current practice level can change. If several quests share the same main standard, confirmation in one quest can end extra practice for that standard. Only a topic with its own confirmation gets an arrow.
What happens next and what can I change?

After confirmation, Big Quest ends extra practice for this goal and selects the next goal if available. A newer school rating of M or E also ends extra practice for the previous rating. A new rating of C or RS can reopen the goal.

Later mistakes or a break alone won’t reopen a completed goal. The topic can still come up if your child needs support or the teacher recommended it.

Under “Evaluations & Practice Settings,” choose “Stop extra practice” to end extra practice. “Resume extra practice” reopens the goal and gives it priority. For that evaluation, the goal stays open until you stop extra practice again. Your choices leave the school rating and access to the quest unchanged.

Manual mode pauses the automatic selection of extra tasks for learning goals. Practice results still count. Switch to Automatic to let Big Quest select topics again.
returned https://localhost/#eltern/hilfe

```

### lexF.cjs

```
const assert=require("node:assert/strict");
function goalLegend(de,topics){
  const current=goalGroup(SUBJECTS.flatMap(questsIn));
  if(!current)return '';
  if(topics)return `<div class="bq-legend-items"><span class="bq-legend-item">${goalSymbol('open',de,true)}${de?'Lernziel noch nicht in diesem Thema bestätigt.':'Learning goal not yet confirmed in this topic.'}</span><span class="bq-legend-item">${goalSymbol('held',de,true)}${de?'Lernziel in diesem Thema bestätigt.':'Learning goal confirmed in this topic.'}</span></div>`;
  return `<div class="bq-legend-items"><span class="bq-legend-item">${goalSymbol('open',de,true)}${de?'Mindestens ein Lernziel ist noch offen.':'At least one learning goal is still open.'}</span><span class="bq-legend-item">${goalSymbol('held',de,true)}${de?'Lernziel erreicht und bestätigt.':'Learning goal reached and confirmed.'}</span></div>`;
}
function goalSymbol(state,de,decorative=false,subject=false){
  if(!['open','reached','held'].includes(state))return '';
  const label=subject?(state==='held'
    ?(de?'Lernziel erreicht und bestätigt.':'Learning goal reached and confirmed.')
    :(de?'Mindestens ein Lernziel ist noch offen.':'At least one learning goal is still open.'))
    :state==='open'?(de?'Lernziel noch nicht in diesem Thema bestätigt.':'Learning goal not yet confirmed in this topic.')
    :state==='reached'?(de?'Lernziel erreicht, noch nicht in diesem Thema bestätigt.':'Learning goal reached, not yet confirmed in this topic.')
    :(de?'Lernziel in diesem Thema bestätigt.':'Learning goal confirmed in this topic.');
  const access=decorative?'aria-hidden="true"':`role="img" aria-label="${label}"`;
  return `<svg data-goal-status="${state}" ${access} focusable="false" width="22" height="22" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="26" r="20" fill="#db3546"/><circle cx="22" cy="26" r="15.7" fill="#fffdf4"/><circle cx="22" cy="26" r="11.4" fill="#db3546"/><circle cx="22" cy="26" r="7.1" fill="#fffdf4"/><circle cx="22" cy="26" r="3.3" fill="#db3546"/>${state==='held'?'<path d="M22 26L40 8" stroke="#fffdf4" stroke-width="5.6" stroke-linecap="round"/><path d="M22 26L41 7" stroke="#153964" stroke-width="3.8" stroke-linecap="round"/><path d="M32 15V8L40 0L41 7L48 8L40 16Z" fill="#2169bb"/><path d="M33 15L41 7L48 8L40 16Z" fill="#12396b"/>':''}</svg>`;
}
function goalGroup(keys){
  const states=keys.map(k=>goalStatus(k));
  return ['open','reached','held'].find(state=>states.includes(state))||'';
}
function goalLine(proof,state,de){
  const content=proof&&(de?STANDARD_TEXT:STANDARD_TEXT_EN)[proof.s];
  if(!state||!content)return '';
  const label=de?'Lernziel':'Learning goal';
  const verb=state==='reached'?(de?'wurde erreicht':'reached'):(de?'wurde gehalten':'maintained');
  const topic=esc(content);
  return `<p class="goal-line" style="margin:12px 0 0;line-height:1.45"><strong>${label}</strong> ${state==='open'?'· '+topic+(/[.!?]$/.test(topic)?'':'.'):verb+' ('+topic+')'}</p>`;
}
function goalStatus(k,proof=parentGoalProof(k)){
  const grant=viewerGrant();
  if(grant&&(!grant.scope.includes('learning')||!grant.scope.includes('school')))return '';
  if(!proof||!GAP_WEAK.includes(proof.r.st)||!gapQuests(proof.s).includes(k))return '';
  if(proof.held)return 'held';
  if(proof.v?.reached)return 'reached';
  // Older projections can retain scored answers without a journey. A current
  // grade-level window can show M, but can never prove confirmation.
  const rows=store.get('ev',{})[k]||[];
  return glanceDay(proof.r.day)&&rows.length&&rows.every(row=>glanceDay(row[0])&&row[0]>=proof.r.day)
    &&secureEvidence(rows)?'reached':'open';
}
function parentGoalProof(k){
  const s=mainStd(k),r=stdRating(s);
  if(!r)return null;
  const d=gapData(),trace=d.journey?.[s],v=trace?.schoolDay===r.day?trace.quests?.[k]:null;
  // A retained M/E or parent closure keeps its detailed history. It cannot
  // prove that this Quest confirmed an earlier weak assessment.
  if(!GAP_WEAK.includes(r.st)&&!v)return null;
  const held=GAP_WEAK.includes(r.st)&&gapIsHeld(v)&&!v.uncertain&&
    glanceDay(r.day)&&glanceDay(v.reached?.day)&&glanceDay(v.held.day)&&
    r.day<=v.reached.day&&v.reached.day<=v.held.day;
  // Read-only viewers see the same derived closure as the practice page.
  // Never save it here, and never transfer proof between Quests.
  const visible=gapVisibleClosures(d)[s];
  const closed=visible?.schoolDay===r.day?visible:null;
  return {s,r,v,held,closed};
}
function parentQuestProof(k,a,proof){
  const status=goalStatus(k,proof);
  if(!status){
    // Retain the recorded journey without presenting a current learning goal.
    const grant=viewerGrant();
    if(!proof?.v||!['M','E'].includes(proof.r.st)||grant&&(!grant.scope.includes('learning')||!grant.scope.includes('school')))return '';
    return gapJourneyHTML(proof.s,proof.r,proof.closed,k,{
      history:true,title:parentProofText(GAP_TEXT[PL()]).title,summary:'',mini:'',held:false,reached:!!proof.v.reached
    });
  }
  const de=PL()==='de',{s,r,v,held,closed}=proof,name=esc(playerName());
  const reached=status!=='open',practiced=reached||!!v?.first?.length;
  const done=[true,practiced,reached,held];
  const labels=['Evaluation',de?'Übt':'Practicing',reached?(de?'M erreicht':'Reached M'):(de?'M erreichen':'Reach M'),held?(de?'Gehalten':'Held'):(de?'Bestätigen':'Confirm')];
  const steps=labels.map((t,i)=>`<span class="bq-learning-step bq-learning-step--${done[i]?'done':practiced&&i===done.indexOf(false)?'current':'future'}${done[i]?' done':''}">${t}</span>`).join('');
  const mini=`<div class="pjourney-mini" aria-label="${de?'Lernverlauf':'Learning journey'}">${steps}</div>`;
  const title=goalSymbol(status,de,true)+'<span>'+(de?'Lernziel erreichen und bestätigen':'Reaching and confirming the learning goal')+'</span>';
  const content=(de?STANDARD_TEXT:STANDARD_TEXT_EN)[s];
  const description=held?(de?'Erreicht und bestätigt':'Reached and confirmed'):reached
    ?(de?'Erreicht, noch nicht bestätigt':'Reached, awaiting confirmation'):!a.schoolBase&&['m','e'].includes(a.level)
      ?parentProofText(GAP_TEXT[PL()]).currentSecure:(de?'Noch nicht erreicht':'Not yet reached');
  const lead=`<p><strong>${de?'Lernziel':'Learning goal'}</strong> · ${esc(content)}</p><p><strong>${description}</strong></p>`;
  let summary='';
  if(held){
    const exact=day=>parentRecordedDay(day)&&day<=dayKey();
    if(v.reached?.kind==='reached'&&exact(v.reached.day)&&exact(v.held.day)){
      const start=fmtDay(v.reached.day),end=fmtDay(v.held.day);
      summary=`<p>${de?(name?`${name} hat die Stufe M am ${start} erreicht und am ${end} bestätigt.`:`M wurde am ${start} erreicht und am ${end} bestätigt.`)
        :(name?`${name} reached M on ${start} and confirmed it on ${end}.`:`M was reached on ${start} and confirmed on ${end}.`)}</p>`;
    }
    if(!summary&&exact(v.held.day)){
      const day=fmtDay(v.held.day);
      summary=`<p>${de?'M wurde am '+day+' bestätigt.':'M was confirmed on '+day+'.'}</p>`;
    }
    const all=v.checks.length===6&&v.checks.every(x=>x.ok&&x.independent);
    summary+=`<p>${all?(de?'Alle 6 Folgeaufgaben waren beim ersten Versuch richtig. ':'All 6 follow-up questions were correct on the first try. '):''}${de?'Für die Bestätigung genügen 5 von 6 ohne erfasste Hilfe.':'Confirmation requires 5 out of 6 with no recorded help.'}</p>`;
  }else if(a.old&&!closed&&r.day<=a.last&&GAP_WEAK.includes(r.st)){
    const level=a.level.toUpperCase();
    const topic=s==='M-N1'?(de?'beim Stellenwert':'in place value'):(de?'in diesem Thema':'in this topic');
    summary=`<p>${de?`Ziel war es, ${topic} die Stufe M zu erreichen.`:`The goal was to reach M ${topic}.`}${a.schoolBase||a.level==='na'?'':de?` Beim letzten Üben lag der Stand bei ${level}.`:` The last recorded level was ${level}.`}</p>`;
  }
  if(!held&&!closed){
    if(reached){
      if(v?.reached?.kind==='reached'&&glanceDay(v.reached.day)){
        const day=fmtDay(v.reached.day);
        summary+=`<p>${de?'M wurde am '+day+' erreicht.':'M was reached on '+day+'.'}</p>`;
      }
    }else if(!a.old&&!v?.uncertain&&glanceDay(r.day)&&!glanceActivity(new Set([k])).pending){
      const progress=questProgress(k),n=progress.right;
      if(glanceForecast(progress)&&(store.get('ev',{})[k]||[]).every(row=>glanceDay(row[0]))){
        summary+=de
          ?`<p>Löst ${glanceChild()} ${n===1?'die nächste Aufgabe':n===2?'die nächsten beiden Aufgaben':'die nächsten '+n+' Aufgaben'} auf Klassenniveau beim ersten Versuch ohne Hilfe richtig, ist in Big Quest hier die Stufe M erreicht.</p>`
          :`<p>If ${glanceChild()} answers the next ${n===1?'grade-level question':(n===2?'two':n)+' grade-level questions'} correctly on the first try without help, ${glanceChild()} will reach level M in Big Quest for this topic.</p>`;
      }
    }
  }
  return gapJourneyHTML(s,r,closed,k,{title,summary:lead+summary,mini,held,reached});
}
function parentProofText(base){
  const de=PL()==='de';
  const correct=de?'beim ersten Versuch ohne erfasste Hilfe richtig':'correct on the first try with no recorded help';
  const score=(r,n=6)=>de?`${r} von ${n} ${correct}`:`${r} of ${n} ${correct}`;
  return {...base,
    before:de?'Erste gewertete Einträge nach der Evaluation':'First scored entries after the evaluation',
    now:de?'Letzte gewertete Einträge':'Latest scored entries',
    sample:de?'Verglichen werden bis zu 6 frühe und 6 aktuelle gewertete Einträge in diesem Thema.':'This compares up to 6 early and 6 recent scored entries in this topic.',
    legacy:de?'M wurde bereits beobachtet. Genaues Datum nicht belegt.':'M was observed earlier. Exact date unknown.',
    currentSecure:de?'Kein früherer Zielnachweis gespeichert.':'No earlier goal evidence recorded.',
    checking:(n,r)=>(de?`${n} von 6 bearbeitet`:`${n} of 6 completed`)+(n?' · '+score(r,n):''),
    held:r=>(de?'Gehalten':'Held')+' · '+score(r),
    target:de?'Für die Bestätigung genügen 5 von 6 ohne erfasste Hilfe.':'Confirmation requires 5 out of 6 with no recorded help.',
    previous:(n,r,unknown)=>base.group(n)+': '+score(r)+(unknown?(de?' · frühere Belege unvollständig':' · earlier records incomplete'):''),
    legend:'✓ '+correct+(de?' · × Kriterium nicht erfüllt · ? früherer Beleg fehlt':' · × criterion not met · ? earlier evidence missing')
  };
}
function gapJourneyHTML(s,r,c,quest=null,steps=null){
  const T=quest?parentProofText(GAP_TEXT[PL()]):GAP_TEXT[PL()],d=gapData(),trace=d.journey?.[s],same=trace?.schoolDay===r.day;
  const eligible=same?trace:c&&!quest?trace:null,v=quest?(eligible?.quests?.[quest]?{k:quest,...eligible.quests[quest]}:null):gapJourneyBest(eligible),schoolClosed=['M','E'].includes(r.st),closed=schoolClosed||!!(c&&c.schoolDay>=r.day);
  // A standard may have been closed by another quest. That is neither
  // a legacy closure nor evidence that this quest was confirmed.
  const sibling=quest&&c?.by==='app'&&c.quest&&c.quest!==quest&&same&&c.schoolDay===r.day
    &&mainStd(c.quest)===s&&parentGoalProof(c.quest)?.held;
  const de=PL()==='de';
  const byParents=quest&&!schoolClosed&&!steps.held&&c?.by==='parents';
  const reason=byParents?(de?'Die Eltern haben das zusätzliche Üben beendet. Für dieses Thema liegt keine Bestätigung vor.'
    :'The parents ended extra practice. The learning goal hasn’t been confirmed in this topic.')
    :sibling&&gapQuests(s).includes(c.quest)&&!steps.held?(de
      ?`Derselbe Standard wurde in ${esc(WORLDS[c.quest].name)} bestätigt. Für ${esc(WORLDS[quest].name)} fehlt der eigene Nachweis.`
      :`The same standard was confirmed in ${esc(WORLDS[c.quest].name)}. The learning goal hasn’t been confirmed in ${esc(WORLDS[quest].name)}.`):'';
  const source=reason?'':c?.by==='parents'?T.parentClosed:schoolClosed?T.schoolClosed(PSTAND[PL()][SL[r.st]]||r.st)
    :gapIsHeld(v)?'':sibling?T.currentSecure:T.oldClosed;
  const count=a=>T.right(a.filter(x=>x.ok).length,a.length);
  const selected=quest||v?.k||gapQuests(s)[0],currentSecure=selected&&['M','E'].includes(standOf(selected));
  const recent=(store.get('attempts',[])||[]).filter(a=>a.skill===selected&&a.day>=r.day&&a.attempt===1&&!a.hintShown&&!a.exampleShown&&!a.solutionShown).slice(-6);
  const practice=v?`${v.complete?T.before:T.missing+'<br>'+T.observed}<br><b>${count(v.first)}</b><br>${T.now}: <b>${count(v.recent)}</b>`:recent.length?`${T.missing}<br>${T.now}: <b>${count(recent)}</b>`:T.noPractice;
  const dated=day=>parentRecordedDay(day)&&day<=dayKey();
  const reach=v?.reached?v.reached.kind==='observed'||quest&&!dated(v.reached.day)?T.legacy:(quest?'':T.reached+' ')+fmtDay(v.reached.day):currentSecure?T.currentSecure:T.notReached;
  const checks=v?.checks||[],held=quest?steps.held:gapIsHeld(v)&&!v.uncertain;
  const proof=(closed&&source?source+'<br>':'')+(held?T.held(gapIndependentCount(checks)):!closed?T.checking(checks.length,gapIndependentCount(checks))+'<br>'+T.target:'');
  const prior=(v?.groups||[]).map((group,i)=>T.previous(i+1,gapIndependentCount(group),group.some(x=>typeof x.independent!=='boolean'))).join('<br>');
  const block=v?.reached?T.group((v.groups||[]).length+1)+'<br>':'';
  const done=[true,!!v||!!recent.length||!!steps?.reached,quest?steps.reached:!!v?.reached||!!currentSecure,!!held];
  const content=[quest?(dated(r.day)?fmtDay(r.day):''):`${esc(PSTAND[PL()][SL[r.st]]||r.st)}<br>Evaluation ${fmtDay(r.day)}`,practice,reach,block+proof+(prior?'<br>'+prior:'')];
  const dots=Array.from({length:6},(_,i)=>{const a=checks[i],mark=!a?'○':typeof a.independent!=='boolean'?'?':a.independent?'✓':'×';return `<span class="gjdot ${a?(a.independent===true?'yes':'no'):''}" aria-label="${i+1}: ${mark}">${mark}</span>`;}).join('');
  const shaky=closed&&(v?.later||[]).some(x=>!x.ok);
  const stages=quest?T.stages.map((label,i)=>done[i]?label:i===2?(PL()==='de'?'M erreichen':'Reach M'):i===3?(PL()==='de'?'Lernziel bestätigen':'Confirm goal'):label):T.stages;
  const extra=d.hold[s]?.schoolDay>=r.day;
  const practiceDecision=closed&&held?T.closed:closed||extra
    ?(PL()==='de'?'Zusätzliches Üben':'Extra practice')+' · '+(closed
      ?(PL()==='de'?'abgeschlossen':'completed')
      :(PL()==='de'?'von Ihnen offen gehalten':'kept open by you'))
    :T.open;
  if(quest)return `<details class="bq-inline-disclosure" data-part="${steps.history?'history':'proof'}" data-quest-journey="${esc(quest)}"><summary>${steps.title}</summary><div class="bq-inline-body">${steps.summary}${steps.mini}<h3>${T.title} · ${esc(WORLDS[quest]?.name||quest)}</h3><p class="gjstate">${practiceDecision}</p>${reason?`<p class="goal-reason">${reason}</p>`:''}<ol class="bq-step-cards bq-journey-stages" data-journey="${esc(s)}">${stages.map((title,i)=>`<li class="bq-step-card${done[i]?' done':''}" data-stage="${i+1}"><strong>${done[i]?'✓':i+1} ${title}</strong><div><p>${content[i]}</p>${i===3?`<div class="bq-actions" aria-label="${PL()==='de'?'Gehalten-Nachweis':'Held evidence'}">${dots}</div><p class="bq-muted">${T.legend}</p>`:''}</div></li>`).join('')}</ol><p class="bq-muted">${T.sample}</p>${v?.uncertain?`<p class="bq-muted">${T.uncertain}</p>`:''}${shaky?`<div class="bq-notice bq-notice--warning">${T.shaky}</div>`:''}</div></details>`;
  return `<section class="pgapjourney" data-journey="${esc(s)}" aria-label="${T.title}"><h5>${T.title}${selected?` · ${esc(WORLDS[selected]?.name||selected)}`:''}</h5><p class="gjstate">${closed?T.closed:T.open}${d.hold[s]?.schoolDay>=r.day?' · '+(PL()==='de'?'von Ihnen offen gehalten':'kept open by you'):''}</p><ol class="gjstations">${T.stages.map((title,i)=>`<li class="${done[i]?'done':''}" data-stage="${i+1}"><b><span class="gjnumber">${done[i]?'✓':i+1}</span> ${title}</b><p>${content[i]}</p>${i===3?`<div class="gjchecks">${dots}</div><p class="small">${T.legend}</p>`:''}</li>`).join('')}</ol><p class="small">${T.sample}</p>${v?.uncertain?`<p class="small">${T.uncertain}</p>`:''}${shaky?`<p class="gjshaky">${T.shaky}</p>`:''}</section>`;
}
let lang='de',grant=null;
const PL=()=>lang,viewerGrant=()=>grant, GAP_WEAK=['C','RS'], esc=String, dayKey=()=> '2026-12-18',fmtDay=String, parentRecordedDay=Boolean, glanceDay=d=>!!d&&d<=dayKey(),gapIsHeld=v=>!!v?.held, gapIndependentCount=c=>c.filter(x=>x.independent).length;
const GAP_TEXT={de:{stages:['a','b','c','d'],group:String,right:String},en:{stages:['a','b','c','d'],group:String,right:String}};
const WORLDS={combos:{name:'Number Combinations'},wp:{name:'Word Problems'},nums:{name:'Time & Numbers'},rd:{name:'Rounding Road'}}, SUBJECTS=['math'],questsIn=()=>Object.keys(WORLDS), mainStd=k=>k==='nums'?'m1':k==='rd'?'m2':'m4',gapQuests=s=>questsIn().filter(k=>mainStd(k)===s), stdRating=s=>s==='m2'?null:{st:'C',day:'2026-10-27'}, STANDARD_TEXT={m1:'Place value',m4:'Word problems'},STANDARD_TEXT_EN=STANDARD_TEXT;
const record={first:[],recent:[],reached:{day:'2026-11-28',kind:'reached'},held:{day:'2026-12-04'},checks:Array(6).fill({independent:true,ok:true})};
const d={hold:{},journey:{m4:{schoolDay:'2026-10-27',quests:{combos:record}}},closed:{m1:{schoolDay:'2026-10-27',by:'parents'},m4:{schoolDay:'2026-10-27',by:'app',quest:'combos'}}};
const gapVisibleClosures=()=>d.closed,gapData=()=>d,store={get:(k,def)=>def},standOf=()=> 'C',playerName=()=> 'Mia',glanceActivity=()=>({pending:false});
for(lang of ['de','en']){
 const de=lang==='de';
 function run(k){
 let proof=parentGoalProof(k), state=goalStatus(k), card=parentQuestProof(k,{level:'c'},proof),line=goalLine(proof,state,de);
 console.log(lang,k,state,goalSymbol(state,de).match(/aria-label="([^"]+)/)?.[1],line.replace(/<[^>]+>/g,''),card.match(/goal-reason">([^<]+)/)?.[1],card.match(/data-stage="2"><strong>([^<]+)/)?.[1],card.match(/class="bq-learning-step.*?>(.*?)<\/div>/)?.[0].split('</span>')[1])
 }
 for(let k of ['rd','nums','wp','combos'])run(k)
 let h=record.held;delete record.held;record.checks.pop();run('combos');record.held=h;record.checks.push({ok:true,independent:true});
 let v={first:[],recent:[],checks:[],groups:[]};d.journey.m1={schoolDay:'2026-10-27',quests:{nums:v}};run('nums');v.first.push({ok:true});run('nums');delete d.journey.m1;
}

```

### lexFnode.log

```
de rd  undefined  undefined undefined undefined
de nums open Lernziel noch nicht in diesem Thema bestätigt. Lernziel · Place value. Die Eltern haben das zusätzliche Üben beendet. Für dieses Thema liegt keine Bestätigung vor. 2 b <span class="bq-learning-step bq-learning-step--future">Übt
de wp open Lernziel noch nicht in diesem Thema bestätigt. Lernziel · Word problems. Derselbe Standard wurde in Number Combinations bestätigt. Für Word Problems fehlt der eigene Nachweis. 2 b <span class="bq-learning-step bq-learning-step--future">Übt
de combos held Lernziel in diesem Thema bestätigt. Lernziel wurde gehalten (Word problems) undefined ✓ b <span class="bq-learning-step bq-learning-step--done done">Übt
de combos reached Lernziel erreicht, noch nicht in diesem Thema bestätigt. Lernziel wurde erreicht (Word problems) undefined ✓ b <span class="bq-learning-step bq-learning-step--done done">Übt
de nums open Lernziel noch nicht in diesem Thema bestätigt. Lernziel · Place value. Die Eltern haben das zusätzliche Üben beendet. Für dieses Thema liegt keine Bestätigung vor. ✓ b <span class="bq-learning-step bq-learning-step--future">Übt
de nums open Lernziel noch nicht in diesem Thema bestätigt. Lernziel · Place value. Die Eltern haben das zusätzliche Üben beendet. Für dieses Thema liegt keine Bestätigung vor. ✓ b <span class="bq-learning-step bq-learning-step--done done">Übt
en rd  undefined  undefined undefined undefined
en nums open Learning goal not yet confirmed in this topic. Learning goal · Place value. The parents ended extra practice. The learning goal hasn’t been confirmed in this topic. 2 b <span class="bq-learning-step bq-learning-step--future">Practicing
en wp open Learning goal not yet confirmed in this topic. Learning goal · Word problems. The same standard was confirmed in Number Combinations. The learning goal hasn’t been confirmed in Word Problems. 2 b <span class="bq-learning-step bq-learning-step--future">Practicing
en combos held Learning goal confirmed in this topic. Learning goal maintained (Word problems) undefined ✓ b <span class="bq-learning-step bq-learning-step--done done">Practicing
en combos reached Learning goal reached, not yet confirmed in this topic. Learning goal reached (Word problems) undefined ✓ b <span class="bq-learning-step bq-learning-step--done done">Practicing
en nums open Learning goal not yet confirmed in this topic. Learning goal · Place value. The parents ended extra practice. The learning goal hasn’t been confirmed in this topic. ✓ b <span class="bq-learning-step bq-learning-step--future">Practicing
en nums open Learning goal not yet confirmed in this topic. Learning goal · Place value. The parents ended extra practice. The learning goal hasn’t been confirmed in this topic. ✓ b <span class="bq-learning-step bq-learning-step--done done">Practicing

```
