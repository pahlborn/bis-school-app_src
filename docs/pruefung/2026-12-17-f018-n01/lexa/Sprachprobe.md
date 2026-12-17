# LEXA · Wiederholung der Sprachproben Z06-A

Aus dem Wurzelverzeichnis der jeweiligen App-Kopie mit Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 und den Projektpaketen. Die lokale Testumgebung startete Node über einen Prozesswächter. `R711` und `R72` sind Pfade zu den Originalen, `FIXTURE` verweist auf [n01-fixture.mjs](../n01-fixture.mjs). Jede Prüfung verwendet synthetische Daten.

## Vergleich mit R07.11

Die Vorlage bietet den Namen Mia. Die neutrale Zeile kommt direkt aus ihrem Wörterbuch. Die App rendert beide Varianten. Die sechs verglichenen Felder sind die beiden Stationen, Ergebnisüberschrift mit Prozentwert, Ergebnissatz sowie Schul- und Übungsdetailtitel. Leerraum vereinheitlicht. Hashes über die geöffneten Inhalte ermöglichen den Abgleich zwischen den Ständen.

```sh
node --input-type=module - "$R711" "$FIXTURE" <<'JS'
import {chromium} from "playwright"
import {readFileSync} from "node:fs"
import {pathToFileURL} from "node:url"
import {createHash} from "node:crypto"
import assert from "node:assert/strict"
const source=process.argv[2]
const html=readFileSync(source,"utf8")
const sha=text=>createHash("sha256").update(text).digest("hex")
assert.equal(sha(html),"0d08f49cf1ce4fff8bccf14f43b0eb1e471fc59267d6e6b1c552617e8d3b794c")
const vocab=JSON.parse(html.split("const text711=")[1].split(";\\n")[0].replaceAll('\\"','"'))
const url=pathToFileURL(source).href
const langs=["en-US","de"],days=["2026-12-10","2026-11-25","2026-11-24"]
const clean=s=>s.trim().replace(/\s+/gu,' ')
const browser=await chromium.launch()
const guide={}
try{
 const page=await browser.newPage({viewport:{width:1280,height:1040},timezoneId:"UTC"})
 await page.route("**/*",r=>r.request().url()===url?r.continue():r.abort())
 await page.goto(url+"#seite-2")
 page.setDefaultTimeout(4000)
 await page.locator('[data-time17]').click()
 const frame=page.frameLocator('iframe[data-seven]').first()
 const card=frame.locator('#cards > article.card')
 await card.waitFor()
 await frame.locator('#caseGroup').selectOption("3")
 for(const lang of langs){
  if(await frame.locator("html").getAttribute("lang")!==lang)await frame.locator("#lang").click()
  assert.equal(await frame.locator("html").getAttribute("lang"),lang)
  for(const [i,day] of days.entries()){
   await frame.locator('#switcher [data-i="'+(11+i)+'"]').click()
   assert.equal(await card.locator("details[open]").count(),0)
   const lines=await card.locator(".history li,.score .row,.score p,[data-part=school] summary,[data-part=data] summary").allInnerTexts()
   const named=lines.map(clean),neutral=[...named]
   assert.equal(named.length,6)
   const ix=lang==="de"?0:1
   assert.equal(named[3],vocab.body[ix].replace("@","Mia"))
   neutral[3]=vocab.neutral[ix]
   guide[day+lang]={named,neutral}
  }
 }
 console.log("Chromium",browser.version(),sha(html),sha(JSON.stringify(guide)))
}finally{await browser.close()}
import {resolve} from "node:path"
const {openFixture}=await import(pathToFileURL(resolve(process.argv[3])))
const fingerprint=()=>sha(readFileSync("index.html"))
const version=fingerprint()
console.log(process.version,"index.html",version,"fixture",sha(readFileSync(process.argv[3])))

const records=[],kept=[],mismatches=[]
for(const [i,day] of days.entries())for(const name of ["Mia",""]){
 const id="A"+(i+1),f=await openFixture({root:process.cwd(),id,name})
 try{
  for(const lang of langs)for(const width of [390,1280]){
   const label=[id,lang,name?"named":"neutral",width].join(" ")
   const c=await f.show({lang,theme:width===390?"dark":"light",viewport:{width,height:960}})
   assert.equal(await c.getAttribute("lang"),lang)
   assert.equal(await c.locator("details[open]").count(),0)
   const lines=await c.locator(".qh-history li,.qh-score .qh-row,.qh-score p,[data-part=school] summary,[data-part=data] summary").allInnerTexts()
   const actual=lines.map(clean),expected=guide[day+lang][name?"named":"neutral"]
   assert.equal(actual.length,6)
   const diff=actual.flatMap((s,i)=>s===expected[i]?[]:[i+1])
   if(diff.length)mismatches.push(label+" "+diff)
   assert.equal(await c.locator("[data-moon]").count(),i===2?1:0)
   const details={}
   for(const key of ["school","proof","data","guide","help"]){
    const block=c.locator(key==="help"?".phelpq":"[data-part="+key+"]")
    const toggle=block.locator(":scope > summary")
    await toggle.click()
    assert.equal(await block.evaluate(x=>x.open),true)
    details[key]=clean(await block.innerText())
    if(key==="data"){
     assert.deepEqual((await block.locator("tbody tr[data-practice-count] td").allInnerTexts()).map(clean).slice(-3),Array(3).fill(lang==="de"?"Keine Angabe":"Unknown"))
    }
    await toggle.click()
   }
   assert.match(details.school,lang==="de"?/Kurzfassung der Evaluation vom 12\.12\.2026 .* Synthetische Rückmeldung\..*Evaluation öffnen/:/Summary of the evaluation dated Dec 12, 2026 .* Synthetic feedback\..*Open evaluation/)
   if(!name)assert.doesNotMatch(JSON.stringify({details,actual}),/Mia|synthetic-proof-kid|Synthetic Child/)
   const {data,...other}=details
   if(/current level|aktuelle Einstufung|Current practice details|aktuellen Übungsstand/i.test(data))mismatches.push(label+" current")
   kept.push(other)
   records.push([label,actual,data])
   assert.deepEqual(f.errors,[])
  }
 }finally{await f.close()}
}
assert.equal(version,fingerprint())
console.log("school,proof,guide,help",sha(JSON.stringify(kept)))
console.log("rows,data",sha(JSON.stringify(records)))
for(const [label,actual,data] of records.filter(([label])=>label.endsWith("390"))){
 console.log(label,actual.join(" | "),data.split(/First try · Grade level|Erster Versuch · Klassenniveau/)[0].trim())
}
console.log("mismatches",mismatches.length,mismatches.join(" / "))
if(!version.startsWith("11cc4b86"))assert.deepEqual(mismatches,[])
JS
```

## Ergänzende Proben

Für den Textvergleich der Verlaufsfragmente dient das vorhandene Replay aus der App. Die Kopie im Arbeitsspeicher setzt zusätzlich den synthetischen Vornamen. Die Ausgaben ab Zeile 2 wurden zwischen Kandidat und Integration verglichen und inhaltlich geprüft. `1` und `0` sind richtige und falsche Erstversuche, `e` ist ein Treffer auf Stufe 3, `s` eine vorab gezeigte Lösung.

```sh
node --input-type=module <<'JS'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
console.log('Node',process.version,'index.html',createHash('sha256').update(readFileSync('index.html')).digest('hex'))
let replay=readFileSync('tests/module/f018-argus.test.mjs','utf8').split("\ntest(")[0]
replay=replay.replace("const snapshot=()","store.set('name',dayAt.nick);const snapshot=()")
const {inspect}=await import('data:text/javascript;base64,'+Buffer.from(replay+'\nexport {inspect}').toString('base64'))
const text=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/gu,' ').trim()
const extras=[
 ['A1','C','111111','2026-12-10',''],
 ['A2','C','111111','2026-11-25',''],
 ['A3','C','111111','2026-11-24',''],
 ['equal','C','111111','2026-12-12',''],
 ['later','C','111111','2026-12-13',''],
 ['missing','C','111111','2026-12-10',''],
 ['named','M','111100','2026-12-10','Noël'],
 ['neutral','RS','111100','2026-12-10',''],
 ['few','C','110','2026-12-10','Noël'],
 ['single','C','1eeeee','2026-12-10','Noël'],
 ['one','C','0eeeee','2026-12-10',''],
 ['none','C','eeeeee','2026-12-10',''],
 ['shown','C','11111s','2026-12-10',''],
 ['one-shown','C','1eeees','2026-12-10',''],
 ['one-right','C','100000','2026-12-10',''],
 ['all-shown','RS','ssssss','2026-12-10','Noël'],
 ['no-school',null,'111111','2026-12-10','Noël']
]
for(const [id,rating,pattern,day,nick] of extras){
 const dayAt=Object.assign(()=>day,{nick})
 const {views,a}=inspect(rating,pattern,dayAt,'2026-12-12',id==='missing')
 for(const {lang,history} of views.reverse())console.log(id,lang,a.last,text(history))
}
JS
```

## Tipp am Folgetag

`REPLAY` bezeichnet den absoluten Pfad zu `tests/module/f018-argus.test.mjs` des N01-Kandidaten einschließlich der Option `hint`. Der jeweilige Arbeitsordner bestimmt, welche App diesen Datensatz auswertet.

```sh
node --input-type=module - "$REPLAY" <<'JS'
import {readFileSync} from "node:fs"
import {createHash} from "node:crypto"
import assert from "node:assert/strict"
const source=readFileSync(process.argv[2],"utf8").split("\ntest(")[0]
const {inspect}=await import("data:text/javascript;base64,"+Buffer.from(source+"\nexport {inspect}").toString("base64"))
const hash=createHash("sha256").update(readFileSync("index.html")).digest("hex")
const {a,views}=inspect("M","111100",()=>"2026-12-10","2026-12-12",false,{name:"Noël",hint:"2026-12-11"})
console.log(hash,a.last,a.hint)
for(const {lang,card,history} of views.reverse()){
 const text=s=>s.replace(/<[^>]*>/g," ").replace(/\s+/gu," ").trim()
 console.log(lang,text(history),text(card).match(/(?:Protokollierte Hilfen im gesamten Thema|Help recorded across this topic).*?1×/)?.[0])
}
JS
```

## Regression

Am N01-Kandidaten die bestehende [Sprachprüfung zu R07.2](../../2026-12-16-f018-r02/lexa-textcheck.mjs) unverändert wiederholen.

```sh
node docs/pruefung/2026-12-16-f018-r02/lexa-textcheck.mjs . "$R72"
```

An der lokalen Kombination mit #469 die fünf Aufrufe [L1–L16](https://github.com/pahlborn/bis-school-app_src/blob/07d78aa20f405febb91826bbf759e8f0414bdedb/docs/pruefung/2026-12-17-f017-a-r01/lexa/Sprachprobe.md) in der dort genannten Verzeichnisstruktur ausführen. `APP` benennt die kombinierte Arbeitskopie. Der Importpfad zu `f017-fixture.mjs` zeigte auf die identische Datei aus #469. Alle mit `{` beginnenden Protokollzeilen in Aufrufreihenfolge gegen [Ergebnis.jsonl](https://github.com/pahlborn/bis-school-app_src/blob/07d78aa20f405febb91826bbf759e8f0414bdedb/docs/pruefung/2026-12-17-f017-a-r01/lexa/Ergebnis.jsonl) vergleichen.
