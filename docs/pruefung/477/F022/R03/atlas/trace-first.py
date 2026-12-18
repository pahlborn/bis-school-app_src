"""From worktree root at 671165a, pipe output to node --input-type=module in tests/module."""
from pathlib import Path
s=Path('tests/module/ueh-browser.test.mjs').read_text().split("test('U01 Z03")[0].replace("[390,1280]","[1280]")
s=s.replace("  for(const lang of ['de','en'])", """  await p.evaluate(()=>{
    let rows=window.traceU01=[];
    const id=e=>!e?'':e.id||e.dataset?.psubj||e.tagName;
    for(const ev of ['focusin','keydown','keyup','click','close','popstate','hashchange'])window.addEventListener(ev,e=>{
      if(!e.key||e.key==='Enter')rows.push([+performance.now().toFixed(2),ev,id(e.target),id(document.activeElement),location.hash.split('?')[0],!!document.querySelector('#sheetDlg[open]'),!!document.querySelector('[data-psubj=maths]')]);
    },true);
  });
  const ids=x=>x.sheets?.map(s=>s.id)||[];
  for(const lang of ['de','en'])""")
s=s.replace("[[0,''],[1,'Alpha'],[2,'Delta'],[3,'Delta']]","Array.from({length:10},()=>[3,'Delta'])")
s=s.replace("      if(n===3){","      let expected=before; if(n===3){")
s=s.replace("        await activate(p.locator('#sheetClose'));","""        expected=after;
        await p.evaluate(()=>{window.traceU01.length=0});
        await activate(p.locator('#sheetClose'));""")
s=s.replace("      await p.locator('[data-psubj=maths]').waitFor();","""      try{await p.locator('[data-psubj=maths]').waitFor();}
      finally{
        const actual=await read(a);
        console.log(JSON.stringify({n,lang,before:ids(expected),after:ids(actual),same:JSON.stringify(expected)===JSON.stringify(actual),trace:await p.evaluate(()=>traceU01.splice(0))}));
      }""")
print(s)
