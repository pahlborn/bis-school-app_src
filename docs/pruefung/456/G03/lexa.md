# LEXA QP03 · D-06 R03 / A03

Auftrag: PI 07 › BQ-PI07-E01 · #456 Kommentar 7864842975; #499, Commit 2b9339de696fd1146d98d5885503a94bad5e61d5, übergebene Datei G03.html SHA-256 b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d. Unabhängige Instanz ohne Beteiligung an Erstellung oder früheren D-06-Prüfungen. Vorbefassung: die bereitgestellten G02-Fixtures und Rollen.md wurden vor dem G03-Lauf gelesen; deshalb keine verblindete Erstleseprobe. BQ-QP03 R01, bq-lexa Revision 2, LEXA Basis und bq-lexa-parents R01 vollständig geladen; Produktprofil Big Quest und Fachprofile R05 gelesen. Register R06, Leitbild, Styleguide R07.30 im übergebenen Material. S11 R02 herangezogen für Erwachsenenverständlichkeit, ohne Lernaufgabenprüfung; übrige pädagogische Fachprofile hier nicht angewandt. Modellvorgaben in #456 sind Empfehlungen.

## Eigener Prüflauf

Chromium 153.0.8010.0, Python Playwright; G02-Fixture aus A01.md reproduziert, keine echten Daten. `BQ_CHROMIUM=/tmp/chromium python lexa/lexD.py G03.html > lexa/run.log 2>&1`. Navigation wird lokal aus dem gelieferten HTML erfüllt; nicht verfügbare Module durch Attrappen ersetzt. BQ-2005 wird durch eine überschriebene Ursachenfunktion erzeugt: Texte und Navigation überprüft, nicht die tatsächliche Entscheidung über diese Ursache. DE 390×844 Tastatur; US 820×844 simulierter Touch. Der Lauf druckt Beobachtungen, enthält keine vollständige automatische Ergebniszählung. Auswertung des Protokolls manuell.

## Leseprobe und Ergebnisse

Für Eltern ergeben die konkreten Meldungen samt Hilfe: 2002 Link nicht benutzbar, gegebenenfalls Übersicht; 2003 Zugriff beendet/abgelaufen, erneute Freigabe erbitten; 2004 Lernstand fehlt lokal, zurückgehen, Status prüfen und gegebenenfalls erneut prüfen; 2005 Zuordnung prüfen oder Familienverwaltung fragen; 2006 Vorschau nicht mehr möglich, angebotene Übersicht nutzen; 2007 Grund unklar, erneut prüfen und nötigenfalls Admin fragen. Beide Sprachen vermitteln dieselben entscheidenden Sachverhalte, Vorbedingungen und Folgeschritte; keine verbotene Namensnennung in den Meldungen. Bei 2004 bleibt der Abgleichstatus ausdrücklich bedingt.

| Prüffall | Ergebnis | Gegenprobe / Grenze |
|---|---|---|
| BQ-2002–2007 je DE/US | 12/12 beobachtet: passender Meldungscode, benannter Hilfelink, passender offener Hilfeeintrag; Zurück/Back führte zum ursprünglichen Hash einschließlich Parameter; erneute Prüfung zeigte bei unveränderter Fixture weiterhin denselben Code. | Fehlerzustände bleiben in der Fixture bestehen, daher keine Aussage über erfolgreiche Wiederherstellung. 2005 Ursache erzwungen. |
| Allgemeiner Hilfekatalog BQ-2004 DE/US | 2/2 beobachtet: Rückweg „Übersicht“/„Overview“ führt nach #eltern. | Diese allgemeine Hilfe zeigt ohne spezifischen Kontext „Sie haben Zugriff“ / „You have access“. Als Beschreibung des Falles 2004 nachvollziehbar, aber bei Kataloglektüre ohne vorliegenden Fall potentiell als Aussage über den aktuellen persönlichen Zugriff lesbar. Redaktionelle Klärung empfohlen, kein belegter Rechtefehler. |
| Hilfe → Daten und Sicherheit/Data and security → Handbuch /data → Hilfe | 2/2 beobachtet. | Nur Auszug des Handbuchs im Log; kein Beleg für vollständige Leseposition oder alle Handbuchkapitel. |

Gesamt: 16/16 der **manuell ausgewerteten, eng definierten Fälle** beobachtet; 0 fehlgeschlagen, 0 blockiert im genannten Prüfsatz. Keine Hochrechnung auf alle D-06-Kriterien. Lauf protokolliert zudem ARIA-Snapshots für Links und Rückweg; vollständiger Screenreader- oder Fokusnachweis ist nicht Gegenstand dieses Ergebnisses.

## Grenzen und Rückgabe

Keine reale Synchronisierung, reale Konten, echte Geräte, Safari oder VoiceOver; keine Familienrückmeldung. Keine produktive Änderung, kein CI-Start, kein GitHub-Schreiben, keine Freigabe. Die vorherige G02-Prüfung in Rollen.md ist ein separater historischer Beleg, keine eigene erneute Beobachtung. Rückgabe an beauftragende Instanz Atlas-4-Test-BQ; Hinweis zur allgemeinen 2004-Hilfe zur redaktionellen Entscheidung weitergeben.


## Prüfsätze und Rohbelege

### lexa/lexD.py

~~~~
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
const old=d06Cause;window.originalCause??=old;d06Cause=hash.includes("removed")?()=>"BQ-2005":window.originalCause;applyParentRoute()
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
  for i,suffix in enumerate(['?kind=a&kind=b','?kind=revoked','?kind=missing','?kind=removed','/vorschau/times?kind=bad','?kind=bad'],2):
   rt='#eltern'+suffix
   code='BQ-200'+str(i)
   start(rt,1)
   notice=p.locator('#pRouteNoContent,#pRouteUnavailable')
   print(lang,code,notice.all_inner_texts())
   if not notice.count() or code not in notice.inner_text():continue
   print(p.locator('#pRouteHelp').aria_snapshot())
   action('#pRouteHelp')
   el=p.locator('[data-issue="'+code+'"][open]')
   print(el.inner_text())
   print(p.locator('#pHelpBack').aria_snapshot())
   action('#pHelpBack')
   notice.wait_for()
   print('returned',code in notice.inner_text(),p.url,p.locator('#pRouteRetry').aria_snapshot())
   action('#pRouteRetry')
   print('retested',notice.all_inner_texts())
  start('#eltern/hilfe',1)
  print('general',p.locator('#aboutBody').inner_text()[:250])
  print('catalog',p.locator('[data-issue="BQ-2004"]').count())
  el=p.locator('[data-issue="BQ-2004"]')
  el.evaluate('(e)=>{for(let a=e.parentElement;a;a=a.parentElement) if(a.tagName==="DETAILS") a.open=true}')
  action('[data-issue="BQ-2004"] > summary')
  print('general2004',el.inner_text(),p.locator('#pHelpBack').aria_snapshot())
  action('#pHelpBack')
  print('overview',p.url)
  start('#eltern/hilfe',1)
  p.locator('#pTopic-data').evaluate('(e)=>{for(let a=e.parentElement;a;a=a.parentElement) if(a.tagName==="DETAILS") a.open=true}')
  action('#pTopic-data')
  print('manual',p.url,p.locator('[data-manual-chapter]').inner_text()[:250])
  action('#pManualBack')
  print('exit',p.url)

~~~~

### lexa/run.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
de BQ-2002 ['BQ-2002 · Link nicht mehr gültig\nSie können die gewünschte Seite über diesen Link nicht öffnen. Meldungen und Lösungen ›']
- link "Meldungen und Lösungen ›":
  - /url: "#eltern/hilfe/BQ-2002?rueckweg=1"
BQ-2002 · Link nicht mehr gültig
Was ist passiert?

Der Link verweist auf eine ungültige Adresse in Big Quest.

Was bedeutet das?

Sie können die gewünschte Seite über diesen Link nicht öffnen.

Was Sie tun können

Wenn Sie die Elternübersicht erreichen, öffnen Sie die gewünschte Seite von dort aus.

✉️ Per E-Mail melden

Die E-Mail enthält Nummer, Version, Gerät, Browser und Datum – keine Profildaten. Sie können den Text vor dem Absenden ändern.
- button "‹ Zurück"
returned True https://localhost/#eltern?kind=a&kind=b - button "Erneut prüfen"
retested ['BQ-2002 · Link nicht mehr gültig\nSie können die gewünschte Seite über diesen Link nicht öffnen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.']
de BQ-2003 ['BQ-2003 · Freigabe abgelaufen oder entzogen\nDer Lernstand ist über diesen Zugang nicht mehr erreichbar. Meldungen und Lösungen ›']
- link "Meldungen und Lösungen ›":
  - /url: "#eltern/hilfe/BQ-2003?rueckweg=1"
BQ-2003 · Freigabe abgelaufen oder entzogen
Was ist passiert?

Die Freigabe ist abgelaufen oder die Person, die Ihnen Zugriff gegeben hat, hat die Freigabe beendet.

Was bedeutet das?

Der Lernstand ist über diesen Zugang nicht mehr erreichbar.

Was Sie tun können

Bitten Sie diese Person, den Lernstand erneut freizugeben. Prüfen Sie danach, ob Sie ihn wieder öffnen können.

✉️ Per E-Mail melden

Die E-Mail enthält Nummer, Version, Gerät, Browser und Datum – keine Profildaten. Sie können den Text vor dem Absenden ändern.
- button "‹ Zurück"
returned True https://localhost/#eltern?kind=revoked - button "Erneut prüfen"
retested ['BQ-2003 · Freigabe abgelaufen oder entzogen\nDer Lernstand ist über diesen Zugang nicht mehr erreichbar. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.']
de BQ-2004 ['BQ-2004 · Lernstand auf diesem Gerät nicht verfügbar\nAuf diesem Gerät lässt sich der Lernstand noch nicht anzeigen. Meldungen und Lösungen ›']
- link "Meldungen und Lösungen ›":
  - /url: "#eltern/hilfe/BQ-2004?rueckweg=1&kind=missing"
BQ-2004 · Lernstand auf diesem Gerät nicht verfügbar
Was ist passiert?

Sie haben Zugriff. Der Lernstand liegt auf diesem Gerät noch nicht vor.

Was bedeutet das?

Auf diesem Gerät lässt sich der Lernstand noch nicht anzeigen.

Was Sie tun können

Wählen Sie oben auf der Seite „Zurück“ oder „Übersicht“, je nachdem, was angezeigt wird. Prüfen Sie den Abgleichstatus in der Kopfzeile, falls er angezeigt wird. Wird BQ-2004 weiterhin angezeigt, wählen Sie unter der Meldung „Erneut prüfen“. Fehlt der Lernstand weiterhin, bitten Sie den Admin um Hilfe und nennen Sie BQ-2004.

✉️ Per E-Mail melden

Die E-Mail enthält Nummer, Version, Gerät, Browser und Datum – keine Profildaten. Sie können den Text vor dem Absenden ändern.
- button "‹ Zurück"
returned True https://localhost/#eltern?kind=missing - button "Erneut prüfen"
retested ['BQ-2004 · Lernstand auf diesem Gerät nicht verfügbar\nAuf diesem Gerät lässt sich der Lernstand noch nicht anzeigen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.']
de BQ-2005 ['BQ-2005 · Familienzuordnung fehlt\nSie können den Lernstand über dieses Konto nicht aufrufen. Meldungen und Lösungen ›']
- link "Meldungen und Lösungen ›":
  - /url: "#eltern/hilfe/BQ-2005?rueckweg=1"
BQ-2005 · Familienzuordnung fehlt
Was ist passiert?

Für diesen Zugriff fehlt die Zuordnung zur Familie.

Was bedeutet das?

Sie können den Lernstand über dieses Konto nicht aufrufen.

Was Sie tun können

Prüfen Sie, mit welchem Konto Sie angemeldet sind. Wenn Sie „Meine Familie“ › „Familienmitglieder“ öffnen können, prüfen Sie dort die Zuordnung. Sonst bitten Sie die Person, die Ihre Familie in Big Quest verwaltet, um Hilfe.

✉️ Per E-Mail melden

Die E-Mail enthält Nummer, Version, Gerät, Browser und Datum – keine Profildaten. Sie können den Text vor dem Absenden ändern.
- button "‹ Zurück"
returned True https://localhost/#eltern?kind=removed - button "Erneut prüfen"
retested ['BQ-2005 · Familienzuordnung fehlt\nSie können den Lernstand über dieses Konto nicht aufrufen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.']
de BQ-2006 ['BQ-2006 · Vorschau nicht mehr verfügbar\nSie können die Seite nicht mehr in der Vorschau ansehen. Meldungen und Lösungen ›']
- link "Meldungen und Lösungen ›":
  - /url: "#eltern/hilfe/BQ-2006?rueckweg=1"
BQ-2006 · Vorschau nicht mehr verfügbar
Was ist passiert?

Die Voraussetzungen für diese Vorschau sind nicht mehr erfüllt.

Was bedeutet das?

Sie können die Seite nicht mehr in der Vorschau ansehen.

Was Sie tun können

Wählen Sie „Zur Elternübersicht“, wenn die Schaltfläche angezeigt wird. Falls Sie nicht zurückkehren können, bitten Sie den Admin um Hilfe und nennen Sie BQ-2006.

✉️ Per E-Mail melden

Die E-Mail enthält Nummer, Version, Gerät, Browser und Datum – keine Profildaten. Sie können den Text vor dem Absenden ändern.
- button "‹ Zurück"
returned True https://localhost/#eltern/vorschau/times?kind=bad - button "Erneut prüfen"
retested ['BQ-2006 · Vorschau nicht mehr verfügbar\nSie können die Seite nicht mehr in der Vorschau ansehen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.']
de BQ-2007 ['BQ-2007 · Ansicht nicht verfügbar\nBig Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen ›']
- link "Meldungen und Lösungen ›":
  - /url: "#eltern/hilfe/BQ-2007?rueckweg=1"
BQ-2007 · Ansicht nicht verfügbar
Was ist passiert?

Der Grund ist noch unklar.

Was bedeutet das?

Big Quest kann die gewünschte Seite zurzeit nicht öffnen.

Was Sie tun können

Prüfen Sie erneut, ob sich die Seite öffnen lässt. Bleibt sie unerreichbar, prüfen Sie, mit welchem Konto Sie angemeldet sind. Bitten Sie den Admin um Hilfe und nennen Sie die Meldungsnummer.

✉️ Per E-Mail melden

Die E-Mail enthält Nummer, Version, Gerät, Browser und Datum – keine Profildaten. Sie können den Text vor dem Absenden ändern.
- button "‹ Zurück"
returned True https://localhost/#eltern?kind=bad - button "Erneut prüfen"
retested ['BQ-2007 · Ansicht nicht verfügbar\nBig Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.']
general ☰HilfeAbmelden
👪 Elternbereich
keine Daten Ihrer Kinder auf diesem Gerät
‹ Übersicht
Hilfe
👋 Erste Schritte
Kompakter Einstieg
1
Kind anlegen

Erstellen Sie ein Profil für Ihr Kind. Auf einem eigenen Gerät scannen Sie den Start-QR-Code oder geben Ben
catalog 1
general2004 BQ-2004 · Lernstand auf diesem Gerät nicht verfügbar
Was ist passiert?

Sie haben Zugriff. Der Lernstand liegt auf diesem Gerät noch nicht vor.

Was bedeutet das?

Auf diesem Gerät lässt sich der Lernstand noch nicht anzeigen.

Was Sie tun können

Wählen Sie oben auf der Seite „Zurück“ oder „Übersicht“, je nachdem, was angezeigt wird. Prüfen Sie den Abgleichstatus in der Kopfzeile, falls er angezeigt wird. Wird BQ-2004 weiterhin angezeigt, wählen Sie unter der Meldung „Erneut prüfen“. Fehlt der Lernstand weiterhin, bitten Sie den Admin um Hilfe und nennen Sie BQ-2004.

✉️ Per E-Mail melden

Die E-Mail enthält Nummer, Version, Gerät, Browser und Datum – keine Profildaten. Sie können den Text vor dem Absenden ändern. - link "‹ Übersicht":
  - /url: "#eltern"
overview https://localhost/#eltern
manual https://localhost/#eltern/handbuch/data Daten und Sicherheit

„Zuletzt synchronisiert“ zeigt, wann Big Quest die Daten in dieser Sitzung zuletzt erfolgreich abgeglichen hat. Bei „Daten werden synchronisiert …“ läuft der Abgleich noch. Bei „Synchronisierung fehlgeschlagen“ kann der angezeig
exit https://localhost/#eltern/hilfe
en BQ-2002 ['BQ-2002 · Link no longer valid\nYou can’t open the requested page with this link. Messages and solutions ›']
- link "Messages and solutions ›":
  - /url: "#eltern/hilfe/BQ-2002?rueckweg=1"
BQ-2002 · Link no longer valid
What happened?

The link points to an invalid address in Big Quest.

What does this mean?

You can’t open the requested page with this link.

What you can do

If you can access the overview in the grown-ups area, open the page from there.

✉️ Report by email

The email includes the code, version, device, browser, and date, with no profile data. You can edit it before sending.
- button "‹ Back"
returned True https://localhost/#eltern?kind=a&kind=b - button "Check again"
retested ['BQ-2002 · Link no longer valid\nYou can’t open the requested page with this link. Messages and solutions › Checked again. The view is still unavailable.']
en BQ-2003 ['BQ-2003 · Access expired or revoked\nYou can no longer view the learning record through this account. Messages and solutions ›']
- link "Messages and solutions ›":
  - /url: "#eltern/hilfe/BQ-2003?rueckweg=1"
BQ-2003 · Access expired or revoked
What happened?

Your access expired or the person who shared the learning record with you ended access.

What does this mean?

You can no longer view the learning record through this account.

What you can do

Ask that person to share the learning record again. Then check whether you can open it.

✉️ Report by email

The email includes the code, version, device, browser, and date, with no profile data. You can edit it before sending.
- button "‹ Back"
returned True https://localhost/#eltern?kind=revoked - button "Check again"
retested ['BQ-2003 · Access expired or revoked\nYou can no longer view the learning record through this account. Messages and solutions › Checked again. The view is still unavailable.']
en BQ-2004 ['BQ-2004 · Learning record unavailable on this device\nYou can’t view the learning record on this device yet. Messages and solutions ›']
- link "Messages and solutions ›":
  - /url: "#eltern/hilfe/BQ-2004?rueckweg=1&kind=missing"
BQ-2004 · Learning record unavailable on this device
What happened?

You have access. This device doesn’t have a local copy of the learning record yet.

What does this mean?

You can’t view the learning record on this device yet.

What you can do

At the top of the page, select “Back” or “Overview,” whichever you see. Check the sync status in the header if it’s visible. If BQ-2004 still appears, select “Check again” below the message. If the learning record is still unavailable, ask your admin for help and mention BQ-2004.

✉️ Report by email

The email includes the code, version, device, browser, and date, with no profile data. You can edit it before sending.
- button "‹ Back"
returned True https://localhost/#eltern?kind=missing - button "Check again"
retested ['BQ-2004 · Learning record unavailable on this device\nYou can’t view the learning record on this device yet. Messages and solutions › Checked again. The view is still unavailable.']
en BQ-2005 ['BQ-2005 · Missing family connection\nYou can’t view the learning record with this account. Messages and solutions ›']
- link "Messages and solutions ›":
  - /url: "#eltern/hilfe/BQ-2005?rueckweg=1"
BQ-2005 · Missing family connection
What happened?

The family connection required for access is missing.

What does this mean?

You can’t view the learning record with this account.

What you can do

Check which account you’re signed in to. If you can open “My family” › “Family members,” check the family connection there. Otherwise, ask the person who manages your family in Big Quest for help.

✉️ Report by email

The email includes the code, version, device, browser, and date, with no profile data. You can edit it before sending.
- button "‹ Back"
returned True https://localhost/#eltern?kind=removed - button "Check again"
retested ['BQ-2005 · Missing family connection\nYou can’t view the learning record with this account. Messages and solutions › Checked again. The view is still unavailable.']
en BQ-2006 ['BQ-2006 · Preview no longer available\nYou can no longer view this page in preview mode. Messages and solutions ›']
- link "Messages and solutions ›":
  - /url: "#eltern/hilfe/BQ-2006?rueckweg=1"
BQ-2006 · Preview no longer available
What happened?

The requirements for this preview are no longer met.

What does this mean?

You can no longer view this page in preview mode.

What you can do

Select “Back to overview” if the button is available. If you can’t return, ask your admin for help and mention BQ-2006.

✉️ Report by email

The email includes the code, version, device, browser, and date, with no profile data. You can edit it before sending.
- button "‹ Back"
returned True https://localhost/#eltern/vorschau/times?kind=bad - button "Check again"
retested ['BQ-2006 · Preview no longer available\nYou can no longer view this page in preview mode. Messages and solutions › Checked again. The view is still unavailable.']
en BQ-2007 ['BQ-2007 · View unavailable\nBig Quest can’t open the requested page right now. Messages and solutions ›']
- link "Messages and solutions ›":
  - /url: "#eltern/hilfe/BQ-2007?rueckweg=1"
BQ-2007 · View unavailable
What happened?

The reason is still unknown.

What does this mean?

Big Quest can’t open the requested page right now.

What you can do

Check again to see if the page opens. If it’s still unavailable, check which account you’re signed in to and give your admin the message code when you ask for help.

✉️ Report by email

The email includes the code, version, device, browser, and date, with no profile data. You can edit it before sending.
- button "‹ Back"
returned True https://localhost/#eltern?kind=bad - button "Check again"
retested ['BQ-2007 · View unavailable\nBig Quest can’t open the requested page right now. Messages and solutions › Checked again. The view is still unavailable.']
general ☰HelpLog out
👪 Grown-ups area
none of your children’s data on this device
‹ Overview
Help
👋 First steps
A quick start
1
Add your child

Create a profile for your child. On a separate device, scan the start QR code or enter the user name and start cod
catalog 1
general2004 BQ-2004 · Learning record unavailable on this device
What happened?

You have access. This device doesn’t have a local copy of the learning record yet.

What does this mean?

You can’t view the learning record on this device yet.

What you can do

At the top of the page, select “Back” or “Overview,” whichever you see. Check the sync status in the header if it’s visible. If BQ-2004 still appears, select “Check again” below the message. If the learning record is still unavailable, ask your admin for help and mention BQ-2004.

✉️ Report by email

The email includes the code, version, device, browser, and date, with no profile data. You can edit it before sending. - link "‹ Overview":
  - /url: "#eltern"
overview https://localhost/#eltern
manual https://localhost/#eltern/handbuch/data Data and security

“Last synced” shows when Big Quest last synced your data successfully in this session. “Syncing data…” means the sync is in progress. If you see “Sync failed,” the information on this device may be out of date. The message below th
exit https://localhost/#eltern/hilfe

~~~~
