# Wiederholung der Nachprüfung V2

Die [ursprüngliche Sprachprobe](../Sprachprobe.md) und ihr Protokoll bleiben unverändert. Mit Node 22.24.0, Playwright 1.56.1 und Chromium 141.0.7390.37 aus der Projektwurzel von 9f56311d ausführen. Die Prüfumgebung verwendete einen lokalen Prozesswächter.

## FAQ und Handbuch

Im ersten Konsolenblock der ursprünglichen Sprachprobe den Wert von `J` auf `8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d` setzen. Unmittelbar vor `const early=` folgende Zeile ergänzen, damit die Zuordnung von Fensterbreiten und Darstellungsmodi erhalten bleibt.

```js
 if(!["Z08","Z10","Z11","A1","A2","A3"].includes(id))continue
```

Die zwölf Zeilen mit `FAQ+Handbuch` aus beiden Protokollen direkt vergleichen. In der separaten Probe L1–L16 aus #469 alle fünf Aufrufe wie zuvor wiederholen.

## Gespeicherte Erfolge

Die Gegenprobe ersetzt ausschließlich die CSS-Regel im Arbeitsspeicher. Ihr Ausgangsstand wird durch den Vergleich der Prüfsummen gesichert. Die Testdaten stammen aus der lokalen Elternansicht ohne Kontenanmeldung. Die Prüfung umfasst die sichtbare Beschriftung, den zugänglichen Text und die Position.

```sh
node --input-type=module <<'JS'
import {appServer,appOeffnen,browserStarten,elternOeffnen,elternMenueAktion} from "./tests/app-hilfen.mjs"
import {readFileSync as read} from "node:fs"
import {execFileSync as git} from "node:child_process"
import {createHash} from "node:crypto"
import assert from "node:assert/strict"
const sha=s=>createHash("sha256").update(s).digest("hex")
const J=git("git",["show","6866027:index.html"],{maxBuffer:3000000,encoding:"utf8"})
const K=read("index.html","utf8")
const reverted=s=>s.replace(/#aboutBody \.pquest\[open\] \.phead \.pqchips:not[^\n]*\n[^\n]+/,"#aboutBody .pquest[open] .phead .pqchips{display:none}")
assert.equal(sha(K),"8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d")
assert.equal(sha(reverted(K)),sha(J))
console.log("SHA-256",sha(J),sha(K))
const browser=await browserStarten()
try{
 for(const old of [true,false]){
  const server=await appServer(old?{anpassen:reverted}:{})
  try{
   for(const [width,factor] of old?[[320,1]]:[[320,1],[390,1.5],[1280,1]]){
    const {ctx,page:p,fehler}=await appOeffnen(browser,server.url,{viewport:{width,height:1000},zeit:"2026-12-16T12:00Z"})
    try{
     await p.evaluate(()=>{
      localStorage.setItem("bq2_treeLedger",JSON.stringify({
       version:1,secure:["numbers","round","combos","wordprob"],extending:["numbers","wordprob"],
       secureSince:{numbers:"2026-11-25",round:"2026-11-29"},extendingSince:{numbers:"2026-11-30"}
      }))
      const c=[1,1,1,1,0,0].map(x=>["2026-12-10",2,x,!!x])
      localStorage.setItem("bq2_ev",JSON.stringify({numbers:c,round:c}))
     })
     await elternOeffnen(p)
     for(const lang of ["en","de"]){
      const de=lang==="de"
      await p.emulateMedia({colorScheme:de?"dark":"light"})
      await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]')
      await p.locator('[data-psubj=maths]').press("Enter")
      const secure=de?"sicher":"secure"
      const tokens={
       numbers:de?"Extending seit 30.11.2026":"Extending since Nov 30, 2026",
       round:de?"sicher seit 29.11.2026":"secure since Nov 29, 2026",
       combos:secure,wordprob:"Extending"
      }
      for(const [id,title] of Object.entries(tokens)){
       const card=p.locator("#parent-quest-"+id),row=card.locator(":scope > summary")
       const success=card.locator(".phead .pqmilestone"),history=card.locator(".qh-history")
       assert.equal(await success.isVisible(),false)
       await row.press("Enter")
       if(factor!==1)await card.evaluate((box,f)=>{
        const nodes=[box,...box.querySelectorAll("*")],sizes=nodes.map(n=>parseFloat(getComputedStyle(n).fontSize))
        nodes.forEach((n,i)=>n.style.setProperty("font-size",sizes[i]*f+"px","important"))
       },factor)
       const label=(await success.textContent()).replace(/^[🍎🍃]\s*/u,"")
       const marked=await row.locator(".pmark").getAttribute("aria-label")
       const rendered=await success.isVisible()
       console.log(old?"J":"K",width,factor,lang,id,rendered?"visible":"hidden",label,"|",marked)
       assert.equal(label,title)
       assert.equal(rendered,!old)
       if(["numbers","round"].includes(id)){
        assert.match(marked,/Big Quest · Consolidating \(C\)/)
        assert.match(await history.innerText(),/Consolidating \(C\)/)
       }
       if(rendered){
        const b=await success.boundingBox(),h=await history.boundingBox()
        assert.ok(b.x>=0&&b.x+b.width<=width&&b.y+b.height<=h.y,JSON.stringify({id,b,h}))
        assert.ok((await success.ariaSnapshot()).includes(title))
       }
       await row.press("Space")
       assert.equal(await success.isVisible(),false)
      }
      await p.locator("#pBack").press("Enter")
     }
     assert.deepEqual(fehler,[])
    }finally{await ctx.close()}
   }
  }finally{await server.close()}
 }
}finally{await browser.close()}
assert.equal(sha(read("index.html")),sha(K))
console.log("OK")
JS
```
