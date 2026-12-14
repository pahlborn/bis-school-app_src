import { readFileSync, writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = import.meta.url;
const read = name => readFileSync(new URL(name, here), 'utf8');

// Beide Ansichten werden aus dem eingecheckten Stand desselben Commits geladen.
function stand6() {
  const root = '../../../styleguide/';
  const images = {};
  for (let n=1; n<=15; n++) {
    const file = new URL('../bilder/soll-'+String(n).padStart(2,'0')+'-voll.jpg',here);
    images[n]='data:image/jpeg;base64,'+readFileSync(file).toString('base64');
  }
  const scripts=[];
  let page=read(root+'index.html').replace(/<script src="([^"]+)" defer><\/script>/g, (_,path)=>{
    let code=read(root+path);
    if(path==='styleguide.js'){
      const src="../docs/styleguide/bilder/soll-'+String(n).padStart(2,'0')+'-voll.jpg";
      assert.ok(code.includes(src));
      code='const sgImages='+JSON.stringify(images)+';\n'+code.replace(src,"'+sgImages[n]+'");
    }
    assert.doesNotMatch(code,/<\/script/i);
    scripts.push('<script>'+code+'</script>');
    return '';
  });
  assert.equal(scripts.length,10);
  page=page.replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,path)=>'<style>'+read(root+path)+'</style>');
  return page.replace('</body>',()=>scripts.join('\n')+'</body>');
}
export function build(){
  const pages = [stand6(),read('../stand-7/Big-Quest-Styleguide-7.html')];
  for(const [i,page] of pages.entries())assert.ok(page.includes('const delivery='+(i+6)+';'));
  const viewer=read('vorlage.html').replace('/*STÄNDE*/null',()=>JSON.stringify(pages).replaceAll('<','\\u003c'));
  return {viewer,pages};
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(here)){
  writeFileSync(process.argv[2]||'Big-Quest-Styleguide-Vergleich-6-7.html',build().viewer);
}
