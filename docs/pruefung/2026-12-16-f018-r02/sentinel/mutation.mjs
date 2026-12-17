import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const [root,output]=process.argv.slice(2).map(p=>resolve(p));
mkdirSync(output,{recursive:true});
const load=p=>import(pathToFileURL(join(root,'tests',p)));
const {evidenceFixture}=await load('eltern-styleguide-teil1-hilfen.mjs');
const {expand}=await load('paket-s-teil3-schritt1-hilfen.mjs');
const source=readFileSync(join(root,'tests/module/f018-verlauf.test.mjs'),'utf8');
const sha=str=>createHash('sha256').update(str).digest('hex');
assert.equal(sha(source),'23f287353dec865a276b1c079aca13e807e7da0134ba5ac16737a2151706d674');
const functions=source.slice(source.indexOf('async function confirmed'),source.indexOf("test('F-018-"));
const {confirmed,sequence,connection}=Function('assert','evidenceFixture','expand',functions+';return {confirmed,sequence,connection}')(assert,evidenceFixture,expand);
const cleanup=[],results=[];
try{
  const card=await confirmed({after:f=>cleanup.push(f)});
  const page=card.page(),held=card.locator('[data-milestone=held]');
  const check=async(key,criterion,expected)=>{
    const image=await card.screenshot({path:join(output,key+'.png'),animations:'disabled'});
    let failure=null;
    try{await criterion(card)}catch(e){failure=e.message.split('\n')[0]}
    console.log(key,failure||'passed');
    results.push({key,sha256:sha(image),failure});
    if(expected)assert.match(failure||'',expected);
    else assert.equal(failure,null);
  };
  await sequence(card);
  await check('original',connection);
  await held.evaluate(e=>e.after('Eingeschobener Schultext'));
  await check('text',sequence,/Unterbrochene Stationsfolge/);
  await held.evaluate(e=>e.nextSibling.remove());
  await sequence(card);
  await held.evaluate(e=>{const p=document.createElement('p');p.textContent='Eingeschobener Schulabsatz';e.after(p)});
  await check('paragraph',sequence,/Unterbrochene Stationsfolge/);
  await held.evaluate(e=>e.nextSibling.remove());
  await sequence(card);
  for(const [key,rule] of [['line','visibility:hidden!important'],['gap','height:15px!important;bottom:auto!important']]){
    const style=await page.addStyleTag({content:'#parent-quest-numbers [data-milestone=held]::after{'+rule+'}'});
    await check(key,connection,/Unterbrochene sichtbare Verbindung/);
    await style.evaluate(e=>e.remove());
  }
  await check('restored',connection);
  assert.equal(results[0].sha256,results.at(-1).sha256,'Original and recovered images must match');
}finally{
  writeFileSync(join(output,'controls.json'),JSON.stringify(results,null,2)+'\n');
  while(cleanup.length)await cleanup.pop()();
}
