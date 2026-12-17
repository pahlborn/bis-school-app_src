# Sprachproben · U01

Im Wurzelverzeichnis des jeweiligen Prüfstands mit installierten Testabhängigkeiten, Node 22 und Chromium für Playwright ausführen. GUIDE ist der absolute Dateipfad zu Big-Quest-Styleguide-8-Doku-R07.18.html aus #460 c2d577a8. Die Browserläufe wurden lokal durch einen Prozessaufräumer gestartet. Er ist für die Auswertung nicht erforderlich. Ausschließlich erzeugte Beispieldaten, keine externen Konten.

## Kapitel und Vorlage

Prüfprotokoll der sichtbaren Texte mit vereinheitlichten Leerzeichen. Das Skript prüft Quellhash, fehlende Details, den Leerfall, Fehler und unveränderte App-Datei. LEXA vergleicht die Texte mit der Vorlage. Der Schnelltest day-child vor dem ersten Seitenwechsel belegt nur den zu diesem Zeitpunkt gerenderten Stand.

```sh
node --input-type=module - "$GUIDE" <<'JS'
import {appServer,appOeffnen,browserStarten,elternOeffnen,elternMenueAktion} from "./tests/app-hilfen.mjs"
import {readFileSync as read} from "node:fs"
import {pathToFileURL} from "node:url"
import {createHash} from "node:crypto"
import {execFileSync as git} from "node:child_process"
import assert from "node:assert/strict"
const sha=s=>createHash("sha256").update(s).digest("hex")
const guide=process.argv[2],index=sha(read("index.html"))
assert.equal(sha(read(guide)),"c083e14e6a6b3f0a89d8349e27d9fae7f2e17c7e3d56cc62405ed4dc23219d23")
const browser=await browserStarten(),server=await appServer()
const trim=s=>s.trim().replace(/\s+/gu," ")
const output=(...r)=>console.log(JSON.stringify(r))
const text=async el=>trim(await el.innerText())
output("index",git("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),index,browser.version())
try{
 const g=await browser.newPage({viewport:{width:820,height:1200}})
 const url=pathToFileURL(guide).href
 await g.route("**/*",r=>r.request().url()===url?r.continue():r.abort())
 for(const lang of ["en","de"]){
  await g.goto(url+"#tagesfrage"+(lang==="en"?"?us=1":""))
  await g.locator(".day17").first().waitFor()
  await g.locator(".day17 summary").click()
  output("day-guide",lang,...(await g.locator(".day17").allInnerTexts()).map(trim))
 }
 await g.goto(url+"#seite-2")
 await g.locator("[data-time17]").click()
 const frame=g.frameLocator("iframe[data-seven]").first(),article=frame.locator("#cards > article.card")
 for(const lang of ["en-US","de"]){
  if(await frame.locator("html").getAttribute("lang")!==lang)await frame.locator("#lang").click()
  await frame.locator("#caseGroup").selectOption("0")
  await frame.locator("#switcher [data-i='0']").click()
  const block=article.locator("[data-part=data]")
  await block.locator("summary").click()
  output("practice-guide",lang,(await block.locator("tr").allInnerTexts()).map(trim),await text(block))
 }
 await g.close()
 for(const lang of ["en","de"]){
  const {ctx,page:p,fehler}=await appOeffnen(browser,server.url,{viewport:{width:820,height:1200},zeit:"2026-01-01T12:00Z"})
  try{
   await p.evaluate(lang=>{
    const ev={},attempts=[]
    for(const skill of ["numbers","anleitung","round"]){
     const day="2026-01-01"
     ev[skill]=(skill==="round"?[1,1,1,1,1,0]:[0,...Array(11).fill(1)]).map(n=>[day,2,n,!!n])
     for(const [i,row] of ev[skill].entries())attempts.push({skill,level:2,day,qid:"synthetic"+i,ok:!!row[2],attempt:1,help:false})
     if(skill!=="round")for(const flag of ["hintShown","exampleShown","solutionShown","solutionShown"])attempts.push({skill,day,level:2,attempt:1,qid:"synthetic5",ok:false,help:true,[flag]:true})
    }
    ev.combos=ev.round.map(row=>[null,...row.slice(1)])
    const contentFeedback=Object.fromEntries(Array.from({length:7},(_,i)=>[i,{kind:"word",item:String(i+1),value:i%2?"up":"down"}]))
    for(const [key,value] of Object.entries({contentFeedback,name:"Mia",kidLang:lang,ev,attempts,extras:{explain:true}}))localStorage.setItem("bq2_"+key,JSON.stringify(value))
   },lang)
   output("day-child",lang,(await p.locator("body").innerText()).includes("Explain it to me"))
   await elternOeffnen(p)
   await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]')
   output("glance-app",lang,await text(p.locator("#pGlance")))
   output("votes-app",lang,await text(p.locator("#pContentFeedback")))
   output("day-app",lang,await text(p.locator("#pDailyExplain")))
   for(const [key,subject] of [["numbers","maths"],["anleitung","deutsch"],["round","maths"],["combos","maths"],["wordprob","maths"]]){
    await p.locator("[data-psubj="+subject+"]").press("Enter")
    const card=p.locator("#parent-quest-"+key),block=card.locator("[data-part=data]")
    await card.locator(":scope > summary").press("Enter")
    if(key==="wordprob"){
     assert.equal(await block.count(),0)
     output("empty-app",lang,key,await text(card.locator(".qh-history")))
     await p.locator("#pBack").press("Enter")
     continue
    }
    await block.locator("summary").press("Enter")
    if(key==="combos")assert.match(await text(block),/Angaben zu den einzelnen Aufgaben fehlen|details for individual tasks are missing/)
    output("practice-app",lang,key,(await block.locator("tr").allInnerTexts()).map(trim),await text(block))
    await p.locator("#pBack").press("Enter")
   }
   assert.deepEqual(fehler,[])
  }finally{await ctx.close()}
 }
}finally{await browser.close();await server.close()}
assert.equal(sha(read("index.html")),index)
output("end",index)
JS
```

## Status und Grenzfälle der ersten Karte

Die Uhr ist auf 14.25 Uhr UTC gestellt. Die Sandbox ruft den originalen HTML-Erzeuger mit synthetischen Kontoständen auf. Zwischen benachbarten HTML-Elementen können zusätzliche Leerzeichen im Protokoll stehen. Dazu kommt der vorhandene Modulprüfsatz.

```sh
TZ=UTC node --input-type=module <<'JS'
import {appSandbox,stellbareUhr} from "./tests/app-sandbox.mjs"
import {readFileSync as read} from "node:fs"
import {createHash} from "node:crypto"
const time=Date.parse("2026-01-01T14:25:00Z")
const s=appSandbox({seed:18,uhr:stellbareUhr(time),bauart:"live"})
const get=s.holen,status=get("kontoStatus")
const text=t=>t.replace(/<[^>]*>/gu," ").replace(/\s+/gu," ").trim()
console.log("SHA-256",createHash("sha256").update(read("index.html")).digest("hex"))
for(const lang of ["en","de"]){
 get("store").set(get("langKey")(),lang)
 for(const [which,letzter,stand,fehler] of [["initial",0,"lokal",null],["ready",time,"bestaetigt",null],["pending",time,"laeuft",null],["error",time,"teilweise","unvollstaendig"]]){
  Object.assign(status,{letzter,stand,fehler})
  console.log(lang,which,text(get("kontoZeileHTML")()))
 }
 Object.assign(status,{letzter:time,stand:"bestaetigt",fehler:null})
 for(const name of ["","Noël"]){
  get("store").set("name",name)
  console.log(lang,"empty",text(get("glanceHTML")()))
 }
 for(const [which,scenario] of [["pending",{pending:true}],["unclear",{unclear:true}],["partial",{last:"2026-01-01",partial:true,count:1}]]){
  console.log(lang,which,text(get("glanceActivityHTML")(scenario)))
 }
 console.log(lang,"Professor",text(get("glanceTitle")("Scientist",{secure:6,subjects:1,extending:0})))
 console.log(lang,"Legend",text(get("glanceTitle")("Legend",{secure:18,subjects:5,extending:5})))
}
JS
node --test --test-reporter=spec tests/module/glance.test.mjs
```

## Gesprächstexte, Hilfe und Handbuch

Drei Kalendertage aus 2026 mit vorgegebenen Profilen. Das Skript vergleicht die Tagesfrage mit der Originaldatei, die Rollen mit der Vorlage und die Langfassungen untereinander. Die deutsche Langfassung wird zusätzlich aus der Freigabe gelesen. US-Englisch wurde von LEXA gegen den Sinn der deutschen Fassung gelesen. Der zusätzliche Lauf auf #475 sichert den Zustand vor U01.

```sh
node --input-type=module - "$GUIDE" <<'JS'
import {appServer,appOeffnen,browserStarten,elternOeffnen,elternMenueAktion,elternSeite} from "./tests/app-hilfen.mjs"
import {readFileSync as read} from "node:fs"
import {pathToFileURL} from "node:url"
import {createHash} from "node:crypto"
import {execFileSync as git} from "node:child_process"
import assert from "node:assert/strict"
const sha=s=>createHash("sha256").update(s).digest("hex")
const guide=process.argv[2],index=sha(read("index.html"))
assert.equal(sha(read(guide)),"c083e14e6a6b3f0a89d8349e27d9fae7f2e17c7e3d56cc62405ed4dc23219d23")
const browser=await browserStarten(),server=await appServer()
const trim=s=>s.trim().replace(/\s+/gu," ")
const output=(...r)=>console.log(JSON.stringify(r))
const text=async el=>trim(await el.innerText())
output("index",git("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),index,browser.version())
try{
 const target={}
 const g=await browser.newPage({viewport:{width:820,height:1200}})
 const url=pathToFileURL(guide).href
 await g.route("**/*",r=>r.request().url()===url?r.continue():r.abort())
 for(const lang of ["en","de"]){
  await g.goto(url+"#tagesfrage"+(lang==="en"?"?us=1":""))
  await g.locator(".day17").first().waitFor()
  await g.locator(".day17 summary").click()
  target[lang]=(await g.locator(".day17").allInnerTexts()).map(trim)
 }
 await g.close()

 const before=index==="8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d"
 const deLine=read(guide,"utf8").split("\n")[1485]
 const deLong=[...deLine.matchAll(/<p>(.*?)<\/p>/g)].map(m=>m[1])
 assert.equal(deLong.length,4)
 const q=JSON.parse(read("docs/inhalte/explain-it-daily-365.json","utf8")).items
 assert.equal(q.length,365)
 for(const [name,day] of [["Mia",1],["",19],["Max",331]])for(const lang of ["en","de"]){
  const de=lang==="de"
  const {ctx,page:p,fehler}=await appOeffnen(browser,server.url,{viewport:{width:820,height:1200},zeit:new Date(Date.UTC(2026,0,day,12)).toISOString()})
  p.setDefaultTimeout(10500)
  try{
   await p.evaluate(o=>{for(const [k,v] of Object.entries(o))localStorage.setItem("bq2_"+k,JSON.stringify(v))},{name,kidLang:lang,extras:{explain:true}})
   await p.reload()
   const [kid,adult]=target[lang].map(t=>t.replace(q[0].question,q[day-1].question))
   const at=s=>p.locator(s),enter=s=>at(s).press("Enter")
   const child=at("#dailyExplain"),parent=at("#pDailyExplain")
   if(before)assert.equal(await child.count(),0)
   else{
    assert.equal(await child.locator("details").evaluate(d=>d.open),false)
    await enter("#dailyExplain summary")
    const result=await text(child)
    output("child",lang,name,result)
    assert.equal(result,kid)
   }
   await elternOeffnen(p)
   await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]')
   const result=await text(parent)
   output("parent",lang,name,result)
   if(!before){
    assert.equal(await parent.locator("a,button,input").count(),0)
    const expected=name?adult.replace("Mias Neugier",name==="Max"?"Max’ Neugier":"Mias Neugier").replaceAll("Mia",name):de?
     adult.replace("Mias Neugier","die Neugier Ihres Kindes").replace("Mia","Ihr Kind"):
     adult.replaceAll("Mia","your child").replace("share their ideas","share ideas")
    assert.equal(result,expected)
   }
   if(day===1){
    await enter("#pHelp")
    if(before)assert.equal(await at("#pExplainHelp").count(),0)
    else{
     await enter("#pExplainHelp summary")
     const paras=await at("#pExplainHelp p").allInnerTexts()
     assert.equal(paras.length,4)
     if(de)assert.deepEqual(paras,deLong)
     output("help",lang,await text(at("#pExplainHelp")))
     await enter("#pExplainManual")
     const manual=at("[data-manual-chapter=entdecken]")
     output("manual",lang,await text(manual))
     assert.deepEqual(paras,await manual.locator(":scope > p").allInnerTexts())
     await p.goBack()
     await at("#pExplainManual:focus").waitFor()
    }
    await enter("#pTopic-data")
    output("sync-manual",lang,await text(at("[data-manual-chapter=data] > p").first()))
    await enter("#pManualBack")
    await enter("#pHelpBack")
   }
   await elternSeite(p,"extras")
   output("extras",lang,name,await text(at("[data-extra-description=explain]")))
   assert.deepEqual(fehler,[])
  }finally{await ctx.close()}
 }
}finally{await browser.close();await server.close()}
assert.equal(sha(read("index.html")),index)
output("end",index)
JS
```

## I01 im Zusammenhang und gespeicherter Erfolg

Für die 38 Wege die [Sprachprobe aus I01](https://github.com/pahlborn/bis-school-app_src/blob/3967a661cf022ccc6b5e02f78a620fac4f1bfd63/docs/pruefung/2026-12-17-i01/lexa/Sprachprobe.md) unverändert bis auf die neue Quellbindung ausführen. Für die früheren Erfolge wird die [Nachprobe V2](https://github.com/pahlborn/bis-school-app_src/blob/3967a661cf022ccc6b5e02f78a620fac4f1bfd63/docs/pruefung/2026-12-17-i01/lexa/nachlauf/Probe.md) auf den aktuellen Stand begrenzt. Der frühere CSS-Rückbau bleibt in I01. Die folgenden Befehle stellen beide im U01-Lauf verwendeten Auszüge wieder her. Den SHA von index.html vorab mit dem Prüfstand abgleichen.

```sh
sha256sum index.html
pfad=docs/pruefung/2026-12-17-i01/lexa
sed -n "/^node --input-type=module <<'JS'/,/^JS$/{ /^node --input-type=module/d; /^JS$/d; s/^const J=.*/const J=fingerprint()/; p; }" "$pfad/Sprachprobe.md" | node --input-type=module
sed -n "/^node --input-type=module <<'JS'/,/^JS$/{ /^node --input-type=module/d; /^JS$/d; /^const J=/,/^console.log(\"SHA-256\"/c\\
const K=read(\"index.html\",\"utf8\")\\nconsole.log(\"SHA-256\",sha(K))
 s/for(const old of .*){/for(const old of [false]){/;
 s/const server=await appServer(old.*/const server=await appServer()/;
 p; }" "$pfad/nachlauf/Probe.md" | node --input-type=module
```

## Vier Vorlagen zu Karte 1

Die bereits vorhandene Prüffunktion aus #457 isoliert den unveränderten Kartenerzeuger im Arbeitsspeicher und gibt dieselben Daten vor wie R07.18. Sie prüft ausschließlich die Ausgabe. Die erste Seite enthält die aktive Nutzung, Seite 20 die drei weiteren Fälle. Erwartet werden acht Zeilen mit true.

```sh
node --input-type=module - "$GUIDE" <<'JS'
import {appServer,appOeffnen,browserStarten,elternOeffnen,elternMenueAktion} from "./tests/app-hilfen.mjs"
import {readFileSync as read} from "node:fs"
import {pathToFileURL} from "node:url"
import {createHash} from "node:crypto"
import {execFileSync as git} from "node:child_process"
import assert from "node:assert/strict"
const sha=s=>createHash("sha256").update(s).digest("hex")
const guide=process.argv[2],index=sha(read("index.html"))
assert.equal(sha(read(guide)),"c083e14e6a6b3f0a89d8349e27d9fae7f2e17c7e3d56cc62405ed4dc23219d23")
const browser=await browserStarten(),server=await appServer({anpassen(html){
 const code=html.slice(html.indexOf("function glanceDay("),html.indexOf("// The visit object is unique"))
 assert.ok(code.includes("function glanceHTML(")&&code.length<45000)
 const probe=read("docs/pruefung/2026-12-16-bq-ui-011/nova/probe.js","utf8").replace("/*CARD*/",()=>code)
 return html.replace("function glanceDay(",()=>probe+"\nfunction glanceDay(")
}})
const trim=s=>s.trim().replace(/\s+/gu," ")
const output=(...r)=>console.log(JSON.stringify(r))
const text=async el=>trim(await el.innerText())
output("index",git("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),index,browser.version())
try{
 const g=await browser.newPage({viewport:{width:820,height:1200}})
 const url=pathToFileURL(guide).href
 await g.route("**/*",r=>r.request().url()===url?r.continue():r.abort())

 const {ctx,page:p,fehler}=await appOeffnen(browser,server.url,{viewport:{width:820,height:1200},zeit:"2026-12-16T12:00Z"})
 for(const [chapter,ids] of [[1,["practice"]],[20,["first","none","closed"]]]){
  await g.goto(url+"#seite-"+chapter)
  for(const lang of ["de","en"]){
   await g.locator("[data-gl6]").first().selectOption(lang==="de"?"de":"us")
   const expected=(await g.locator(".g5card").allInnerTexts()).map(trim)
   assert.equal(expected.length,ids.length)
   for(const [i,id] of ids.entries()){
    await p.evaluate(([i,l])=>window.nova457(i,l),[id,lang])
    const actual=await text(p.locator("#pGlance"))
    output(lang,id,actual===expected[i],actual,...(actual===expected[i]?[]:[expected[i]]))
   }
  }
 }
 assert.deepEqual(fehler,[])
 await ctx.close()
}finally{await browser.close();await server.close()}
assert.equal(sha(read("index.html")),index)
output("end",index)
JS
```

## Kopf und Erläuterung bei bestätigtem Abgleich

Die Konten verwenden den vorhandenen lokalen Testaufbau. 14.25 Uhr UTC am Folgetag ist die absichtlich eingestellte Testzeit. Der Kopf und der Text hinter der Info-Schaltfläche werden in beiden Sprachen ausgelesen.

```sh
node --input-type=module <<'JS'
import {styledFixture} from "./tests/paket-s-teil3-schritt1-hilfen.mjs"
import {elternMenueAktion} from "./tests/app-hilfen.mjs"
import {retainedActualSync} from "./tests/lieferung6-e1-hilfen.mjs"
import {createHash} from "node:crypto"
import {readFileSync as read} from "node:fs"
import assert from "node:assert/strict"
console.log("SHA-256",createHash("sha256").update(read("index.html")).digest("hex"))
const close=[]
try{
 const {page:p,errors}=await styledFixture({after:f=>close.push(f)},{contextOptions:{viewport:{width:390,height:844},timezoneId:"UTC",hasTouch:true}})
 const when=new Date()
 when.setUTCDate(when.getUTCDate()+1)
 when.setUTCHours(14,25,0,0)
 await p.clock.setFixedTime(when)
 for(const lang of ["en","de"]){
  const de=lang==="de"
  await elternMenueAktion(p,'[data-plang="'+lang+'"]')
  await retainedActualSync(p)
  const header=await p.locator("#kSync").innerText()
  console.log(lang,header)
  await p.locator('#kSync [data-help="abgleich"]').tap()
  const info=await p.locator("#helpDlg[open] #helpText").innerText()
  console.log(lang,info)
  await p.locator("#helpClose").tap()
  if(/Last synced|Zuletzt synchronisiert/.test(header)){
   assert.ok(header.includes(de?"14:25 Uhr":"2:25 PM"))
   for(const t of de?["Zuletzt synchronisiert","in dieser Sitzung","geübt","Daten werden synchronisiert …","Synchronisierung fehlgeschlagen"]:["Last synced","in this session","practiced","Syncing data…","Sync failed"])assert.ok(info.includes(t))
  }
 }
 assert.deepEqual(errors,[])
}finally{while(close.length)await close.pop()()}
console.log("OK")
JS
```

## Vergleich der Protokolle

Aus dem Nachweisordner ausführen. Die kurze Prüfung vergleicht die sieben gemeinsamen Zeilen einschließlich der Schaltflächentexte und der anschließenden Erklärung, die leeren Fälle und die geschützten Texte bei gleichen Daten. Das App-Protokoll für Fragen und Übungstage geht über die Musterzeilen des Styleguides hinaus.

```sh
node --input-type=module <<'JS'
import {readFileSync as read} from "node:fs"
import assert from "node:assert/strict"
const rows=f=>read(f,"utf8").trim().split("\n").map(line=>JSON.parse(line))
const old=rows("Vorher.jsonl"),now=rows("Nachher.jsonl")
const same=name=>assert.deepEqual(old.filter(r=>r[0]===name),now.filter(r=>r[0]===name))
for(const tag of ["glance-app","votes-app","day-guide","practice-guide","empty-app"])same(tag)
for(const lang of ["en","de"]){
 const get=(list,key,kind)=>list.find(([id,l,k])=>id===key&&l.startsWith(lang)&&(!kind||k===kind))
 const [,,rows,note]=get(now,"practice-guide")
 const [,,,app,body]=get(now,"practice-app","numbers")
 assert.deepEqual(app.slice(0,rows.length),rows)
 assert.ok(note.includes(body.slice(body.indexOf(rows[0]),body.indexOf(lang==="de"?" Im Protokoll":" In the activity log"))))
 const [,,,german]=get(now,"practice-app","anleitung")
 assert.deepEqual(german.slice(0,rows.length),rows.map(s=>s.replace("Show me how","Zeig mir, wie").replace("Show me an example","Zeig mir ein Beispiel").replace("Show me the answer","Zeig mir die Lösung")))
 const [,,,round,all]=get(now,"practice-app","round")
 const label=lang==="de"?"Keine Angabe":"Unknown"
 assert.equal(round.filter(r=>r.endsWith(label)).length,3)
 assert.ok(all.includes(lang==="de"?"Ob die Hilfe verfügbar war, bleibt offen.":"We can’t tell whether the help was available."))
 assert.deepEqual(get(now,"practice-app","combos"),get(old,"practice-app","combos"))
 assert.equal(get(now,"day-app")[2],get(now,"day-guide")[3])
 console.log(lang,"OK")
}
JS
```

## Textvergleich beim Nachtrag 3bf91a5b

Zunächst alle geänderten Produktzeilen prüfen. Für diesen konkreten Diff stehen alle Zeichenketten jeweils in einer Zeile. Die Gegenprobe zählt auch mehrfach auftretende Literale und Ausdrücke in Vorlagen. Sie ist kein allgemeiner JavaScript-Parser und kein Nachweis der Zugriffsrechte.

```sh
git diff -U0 d837b838803395cc0a1678465649fa75a6deac1d 3bf91a5b9a60051e4ad24611a45b1fd99c2f9345 -- index.html
python3 - <<'PY'
import collections, hashlib, re, subprocess
def git(*a):
    return subprocess.check_output(["git",*a])
base="d837b838803395cc0a1678465649fa75a6deac1d"
head="3bf91a5b9a60051e4ad24611a45b1fd99c2f9345"
for rev in [base,head]:
    print(rev,hashlib.sha256(git("show",rev+":index.html")).hexdigest())
files=git("diff","--name-only",base,head).decode().splitlines()
assert [f for f in files if not f.startswith(("tests/",".github/workflows/"))]==["index.html"]
lines=git("diff","-U0",base,head,"--","index.html").decode().splitlines()[4:]
def quotes(sign):
    return collections.Counter(q for line in lines if line.startswith(sign)
        for q in re.findall(r"""'[^'\n]*'|"[^"\n]*"|`[^`\n]*`""",line))
old,new=quotes("-"),quotes("+")
assert old==new,(old-new,new-old)
print("Gleiche Zeichenketten in geänderten Zeilen",sum(old.values()))
for v in sorted(old):
    if len(v)>35:
        print(v)
print("OK")
PY
```
