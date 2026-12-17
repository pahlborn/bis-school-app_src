// Targeted recheck after the first visual finding. A legacy pseudo-element must not draw a second arrow.
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const [mode,source,out,fixture]=process.argv.slice(2);
assert(['after','combined'].includes(mode));
const root=resolve(source),sha=createHash('sha256').update(readFileSync(resolve(root,'index.html'))).digest('hex');
mkdirSync(out,{recursive:true});
const rows=[['index.html SHA-256','Breite','Sprache','Modus','Skala','Thema','offen','Anzahl SVG','SVG-Transformation','::after Inhalt','::after display','ein Pfeil']];
const app=await import(pathToFileURL(resolve(fixture)));
const h=await app.openFixture({root,id:'Z01'});
try{
  for(const width of [390,1280])for(const fontScale of [1,1.5]){
    const en=width===1280;
    const viewport={width,height:1300},lang=en?'en':'de',theme=en?'dark':'light';
    await h.show({viewport,lang,theme,view:'maths',fontScale});
    const p=h.page;
    const controls=p.locator('.pquests [data-parent-quest] > summary');
    assert.equal(await controls.count(),5);
    for(const control of await controls.all()){
      for(const open of [false,true]){
        if(open)await control.press('Enter');
        const result=await control.evaluate(e=>{
          const arrows=e.querySelectorAll('svg'),extra=getComputedStyle(e,'::after');
          return [e.parentElement.dataset.parentQuest,e.parentElement.open,arrows.length,
            arrows[0]?getComputedStyle(arrows[0]).transform:'',extra.content,extra.display];
        });
        const ok=result[1]===open&&result[2]===1&&result[3]===(open?'matrix(0, 1, -1, 0, 0, 0)':'none')&&
          (result[4]==='none'||result[5]==='none');
        rows.push([sha,width,lang,theme,fontScale,...result,ok]);
      }
      await control.press('Space');
    }
    assert.deepEqual(h.errors,[]);
  }
}finally{await h.close()}
writeFileSync(resolve(out,mode+'-Pfeile.tsv'),rows.map(r=>r.join('\t')).join('\n')+'\n');
const failures=rows.slice(1).filter(r=>!r.at(-1)).length;
console.log(mode,sha,rows.length-1,'Zustände',failures,'mit Abweichung');
if(failures)process.exitCode=1;
