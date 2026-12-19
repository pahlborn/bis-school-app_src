# LEXA · Wiederholung I01

Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37. Die Browserläufe verwenden ausschließlich synthetische Elternkonten auf dem lokalen Kontenserver. Die Shell der Prüfumgebung hat Node über einen lokalen Prozesswächter gestartet. Der gezeigte Aufruf funktioniert ohne diesen Wächter.

## Durchgängiger Weg

Im Wurzelverzeichnis von `fa5f8f27f87241895167e1f6fc5e2426779c1b32` ausführen. Die Fälle Z01–Z12 außer Z06 verwenden die Daten aus #469, Stichtag 13.12.2026. A1–A3 und die Zusatzfälle verwenden die Daten aus #462, Stichtag 16.12.2026. Die Ausgaben dürfen neben Start und Ende nur die 38 durchlaufenen Fälle zeigen. Die Solltexte für FAQ und Handbuch stehen in [Ergebnis.jsonl von #469](https://github.com/pahlborn/bis-school-app_src/blob/07d78aa20f405febb91826bbf759e8f0414bdedb/docs/pruefung/2026-12-17-f017-a-r01/lexa/Ergebnis.jsonl).

```sh
node --input-type=module <<'JS'
import assert from "node:assert/strict"
import {readFileSync as read} from "node:fs"
import {execFileSync as git} from "node:child_process"
import {createHash} from "node:crypto"
import {resolve} from "node:path"
import {evidenceFixture} from "./tests/eltern-styleguide-teil1-hilfen.mjs"
import {expand} from "./tests/paket-s-teil3-schritt1-hilfen.mjs"
import {elternMenueAktion} from "./tests/app-hilfen.mjs"
const ref=resolve("docs/pruefung")
const z=await import(ref+"/2026-12-17-f017-a-r01/f017-fixture.mjs")
const a=await import(ref+"/2026-12-17-f018-n01/n01-fixture.mjs")
const orig=read(ref+"/2026-12-17-f017-a-r01/lexa/Ergebnis.jsonl","utf8").trim().split("\n").map(x=>JSON.parse(x))
const fingerprint=()=>createHash("sha256").update(read("index.html")).digest("hex")
const J="4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d"
const commit=()=>git("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim()
const before=commit()
assert.equal(fingerprint(),J)
assert.equal(createHash("sha256").update(git("git",["show","HEAD:index.html"],{maxBuffer:3000000})).digest("hex"),J)
console.log("start",before,J)
const clean=s=>s.trim().replace(/\s+/gu," ")
const u=async el=>clean(await el.innerText())
const levels={M:"Meeting expectations (M)",C:"Consolidating (C)"}
const ids={Z01:"M",Z02:"C",Z03:"M",Z04:"M",Z05:"C",Z07:"-",Z08:"-",Z09:"M",Z10:"S",Z11:"C",Z12:"M",A1:"M",A2:"M",A3:"M",equal:"M",later:"M",unknown:"M",other:"M",hint:"M"}
for(const [i,[id,level]] of Object.entries(ids).entries()){
 const early=/^A/.test(id)||id==="hint",ordinary=id.startsWith("Z")
 const {tasks,data}=ordinary?z.input(id):a.input(early&&id!=="hint"?id:"A1",id==="A2"?"":"Noël")
 if(["equal","later","unknown"].includes(id)){
  const day={equal:"2026-12-12",later:"2026-12-13",unknown:null}[id]
  data.ev.numbers.forEach(r=>r[0]=day)
  data.attempts.forEach(r=>r.day=day)
 }
 if(id==="other"){tasks[0].std={"M-N4":"C"};tasks[0].quests=["wordprob"];tasks[0].focusNext=[]}
 if(id==="hint")data.attempts.push({skill:"numbers",level:2,qid:"tip",day:"2026-12-11",attempt:0,help:true,hintShown:true,ok:false})
 const undo=[]
 try{
  const {page:p,gapsKey,errors}=await evidenceFixture({after:f=>undo.push(f)},390,{tasks})
  await p.clock.setFixedTime(new Date(ordinary?"2026-12-13T12:00Z":"2026-12-16T12:00Z"))
  await p.evaluate(({prefix,data})=>{for(const [key,value] of Object.entries(data))localStorage.setItem(prefix+key,JSON.stringify(value))},{prefix:gapsKey.slice(0,-4),data})
  const at=s=>p.locator(s),maths=at("#pWhere [data-psubj=maths]"),card=at("#parent-quest-numbers")
  for(const lang of ["en","de"]){
   const de=lang==="de",width=(i+Number(de))%2?1280:390,theme=(i%4<2)===de?"dark":"light"
   await p.setViewportSize({width,height:1000})
   await p.emulateMedia({colorScheme:theme})
   await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]')
   const source=level==="S"?(de?"Schule":"School"):"Big Quest"
   const tag="Time & Numbers · "+(level==="-"?(de?"Noch keine Einstufung":"Not yet rated"):source+" · "+levels[level==="S"?"M":level])
   const label=await maths.ariaSnapshot()
   assert.ok(label.includes(tag),label)
   const legend=await u(at("#pWhere .plegend"))
   const count=await u(maths.locator(".pname .bq-muted"))
   assert.match(count,de?/von 10 Quests zum Üben freigegeben/:/of 10 quests available for practice/)
   if(ordinary)assert.ok(count.startsWith("5 "))
   await maths.press("Enter")
   const row=card.locator(":scope > summary")
   assert.ok((await row.ariaSnapshot()).includes(tag))
   assert.equal(await u(at(".plegend")),legend)
   assert.ok((await u(at("h1.psubjtitle"))).includes(count))
   await row.press("Enter")
   assert.equal(await card.getAttribute("lang"),de?"de":"en-US")
   const history=await u(card.locator(".qh-history"))
   const details=card.locator("[data-part=data]")
   assert.equal(await card.locator("details[open]").count(),0)
   assert.equal(/Before the evaluation|Vor der Evaluation/.test(history),early)
   if(early){
    const stamp=data.ev.numbers[0][0]
    const dates=await card.locator(".qh-history time").evaluateAll(xs=>xs.map(e=>e.dateTime))
    assert.deepEqual(dates,[stamp,"2026-12-12"])
    const last=await u(card.locator(".qh-history time").first())
    assert.equal(await u(details.locator("summary")),(de?"Details zum Übungsstand vom ":"Practice details for ")+last)
    assert.equal(await card.locator("[data-moon]").count(),id==="A3"?1:0)
    const practice=de?(id==="A3"?"Letzter Übungsstand in Big Quest":"Übungsstand in Big Quest"):(id==="A3"?"Last recorded practice level in Big Quest":"Big Quest practice level")
    assert.equal(await u(card.locator(".qh-history li").first()),practice+" "+last+" "+levels.M)
    assert.equal(await u(card.locator(".qh-history li").last()),(de?"Evaluation der Schule 12.12.2026 ":"School evaluation Dec 12, 2026 ")+levels.C)
    assert.ok(history.includes(de?"100 %":"100%"))
    assert.ok(history.includes(data.name?(de?"Noël alle 6 Aufgaben":"Noël answered all 6 questions"):(de?"alle 6 ersten Antworten richtig":"all 6 first answers were correct")))
    await details.locator("summary").press("Enter")
    assert.doesNotMatch(await u(details),/current level|aktuelle Einstufung|Current practice details|aktuellen Übungsstand/)
    if(id==="hint")assert.equal(await u(details.locator("[data-practice-count=hint] td")),"1×")
    await details.locator("summary").press("Enter")
   }
   if(["Z12","unknown"].includes(id))assert.match(history,/nicht bekannt|unavailable/)
   if(id==="other")assert.doesNotMatch(history,/School evaluation|Evaluation der Schule/)
   if(id==="Z08"||id==="Z10")assert.doesNotMatch(history,/%/)
   if(ordinary){
    const percent={Z01:92,Z02:79,Z03:80,Z04:92,Z05:69,Z09:83,Z11:67,Z12:83}[id]
    if(percent){
     const score=await u(card.locator("[data-grade-percent]"))
     assert.equal(score,percent+(de?" %":"%"))
     assert.ok((await u(card.locator(".qh-history li").last())).includes(levels[level]))
    }else{
     assert.equal(await card.locator("[data-grade-percent]").count(),0)
     if(id==="Z10")assert.match(history,/Ausgangspunkt für Big Quest|Starting point for Big Quest/)
     if(id==="Z07")assert.match(history,/keine Übungsergebnisse|No practice results/)
    }
   }
   const guide=card.locator('[data-part=guide]')
   await guide.locator("summary").press("Enter")
   assert.match(await u(guide),/20.*80\s*%/)
   await guide.locator("summary").press("Enter")
   await row.press("Space")
   assert.equal(await card.evaluate(el=>el.open),false)
   await at("#pBack").press("Enter")
   assert.equal(await maths.ariaSnapshot(),label)
   const help=["Z08","Z10","Z11","A1","A2","A3"].includes(id)
   if(help){
    await at("#pHelp").press("Enter")
    await expand(p,"#pQuickAnswers")
    await expand(p,'[data-faq="colors"]')
    const expected=k=>orig.find(r=>r.lang===lang&&r.caseID===k).sample
    assert.equal(await u(at('[data-faq="colors"]')),expected("L5"))
    const link=at("#pLearnMore [data-parent-manual=practice-focus]")
    await link.press("Enter")
    assert.equal(await u(at("[data-manual-chapter=practice-focus]")),expected("L6"))
    await p.goBack()
    await link.waitFor()
    assert.ok(await link.evaluate(el=>el===document.activeElement))
    await at("#pHelpBack").press("Enter")
    assert.equal(await maths.ariaSnapshot(),label)
   }
   assert.deepEqual(errors,[])
   console.log(id,lang,width,theme,tag,help?"FAQ+Handbuch":"",history)
  }
 }finally{while(undo.length)await undo.pop()()}
}
assert.equal(commit(),before)
assert.equal(fingerprint(),J)
console.log("end",before)
JS
```

## Bestehende F-017-Sprachproben

Die [fünf Aufrufe L1 bis L16](https://github.com/pahlborn/bis-school-app_src/blob/07d78aa20f405febb91826bbf759e8f0414bdedb/docs/pruefung/2026-12-17-f017-a-r01/lexa/Sprachprobe.md) unverändert wiederholen. Wie im dokumentierten Aufruf dient `APP=app` als relative Verzeichnisangabe zwischen gleichrangigen Ordnern. Den Import von `../atlas/f017-fixture.mjs` auf `../app/docs/pruefung/2026-12-17-f017-a-r01/f017-fixture.mjs` setzen. Alle mit `{` beginnenden Protokollzeilen in Aufrufreihenfolge byteweise mit der genannten Ergebnisdatei vergleichen. Die SHA-256 der 32 Zeilen einschließlich Zeilenumbrüchen muss `2059fa4dde3a4f0a93736389a806c9ef1222fed08d8486337ebf8569333f6d8b` ergeben.
