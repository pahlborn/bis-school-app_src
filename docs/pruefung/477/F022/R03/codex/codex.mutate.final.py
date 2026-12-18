from pathlib import Path
src=Path('../f22/app/tests/module/ueh-browser.test.mjs').read_text().replace("from '../","from '../f22/app/tests/")
mutants={
 'close':("result.closed=event.isTrusted","result.closed=false"),
 'focus':("const beforeEnter=","await p.locator('[data-psheetq=numbers]').focus(); const beforeEnter="),
 'identity':("const returned=","await p.evaluate(()=>{const key=Object.keys(localStorage).find(k=>k.endsWith('__sheets')&&JSON.parse(localStorage[k])?.length); const arr=JSON.parse(localStorage[key]);arr[0].id='mutation';localStorage[key]=JSON.stringify(arr)}); const returned="),
 'count':("const returned=","await p.evaluate(()=>{const key=Object.keys(localStorage).find(k=>k.endsWith('__sheets')&&JSON.parse(localStorage[k])?.length); const arr=JSON.parse(localStorage[key]);arr.push({...arr[0],id:'extra'});localStorage[key]=JSON.stringify(arr)}); const returned=")
}
for name,(old,new) in mutants.items():
 assert src.count(old)==1
 Path('codex.final.'+name+'.mjs').write_text(src.replace(old,new).replace("[[0,''],[1,'Alpha'],[2,'Delta'],[3,'Delta']]","[[3,'Delta']]"))
