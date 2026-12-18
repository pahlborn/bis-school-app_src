import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const dir='/workspace/work/du01/app',git=(...args)=>execFileSync('git',args,{cwd:dir,encoding:'utf8',maxBuffer:24e6});
const hash=s=>createHash('sha256').update(s).digest('hex');
const ref=c=>git('rev-parse',c).trim(),file=(c,path)=>git('show',c+':'+path);
const n=ref('0950d3b49ab1875939fa012a6770863e1f69c7dc'),s=ref('06bacfa5d22eb7e77a00e426e02053af611d12d8');
const pre=ref('212dd159a16da69da24cb9daf542f32555e3462b'),post=ref('fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc');
console.log(new Date().toISOString(),dir,process.version);
for(const c of [n,s,pre,post])console.log(c,hash(file(c,'index.html')));
for(const [a,b] of [[s,pre],[pre,post]])console.log(git('diff','--stat',a,b));
for(const fileName of ['child-first-start-release.yml','eltern-styleguide-artifact.yml']){
 const path='.github/workflows/'+fileName,old=file(s,path),after=file(post,path);
 assert.equal(after,old.replace('atlas1-bq/i01-f017-f018]','atlas1-bq/i01-f017-f018, atlas1-bq/u01-elternuebersicht-v1]'));
 console.log(fileName,'only target branch added');
}
const beforeProps=file(s,'tests/eltern-styleguide-teil3.test.mjs').match(/const properties=(\['display','gap'.*?\]);/)[1];
const afterProps=file(post,'tests/d-u01-bestaetigung.mjs').match(/const cardProperties=(.*?);/)[1];
assert.equal(beforeProps,afterProps);console.log('identical CSS keys',beforeProps.split(',').length);
for(const c of [ref('a4e59f2'),ref('0aa8c05')]){
 const src=file(c,'src/module/geraeteabgleich.mjs');
 assert.ok(src.includes("const GAB_KIND_ARTEN = ['kind:lern', 'kind:privat', 'schule', 'eltern:allg'];"));
 const old=file(c,'src/module/anmeldung.mjs');assert.equal(old.includes('function anmAbschluss('),false);
 console.log('legacy',c,hash(src),hash(old));
}
console.log('Synthetic unit probe of the test oracle only. No UI, no transport, no application writes.');
for(const c of [pre,post]){
 const factory=file(c,'tests/paket3-schritt2-hilfen.mjs'),test=file(c,'tests/d-u01-bestaetigung.mjs');
 const hook=factory.slice(factory.indexOf('requiredAreas:')+14,factory.indexOf(',syncRevision:'));
 assert.ok(hook.startsWith('()=>'));
 const fn=test.slice(test.indexOf('async function confirmed('),test.indexOf('async function childFacts('));
 for(const art of ['parent','child']){
  const account={art,kennung:art==='parent'?'p_1':'p_2'},family={familie:'p_1',kinder:[{id:'p_2'}]};
  const requiredAreas=Function('kontoIch','kontoVerb','return '+hook)(()=>account,()=>family);
  const names=['person:'+account.kennung,'kind:lern:p_2','kind:privat:p_2','schule:p_2'];
  if(art==='parent')names.push('familie:p_1','eltern:allg:p_2');
  const area=()=>({ok:true,verworfen:[],ohneSchluessel:0,fehler:null});
  const all=()=>Object.fromEntries(names.map(k=>[k,area()]));
  const revision={busy:false,at:1,error:null,pending:false};
  const page={evaluate:fn=>Function('window','return ('+fn.toString()+')()')({__step2:{requiredAreas,syncRevision:()=>revision}})};
  const accepts=async areas=>{
   const invoke=Function('assert','actualSync','return '+fn)(assert,async()=>({bericht:{verworfen:[],bereiche:areas}}));
   try{await invoke(page);return true;}catch(e){if(e.name!=='AssertionError')throw e;return false;}
  };
  assert.equal(await accepts(all()),true);
  let acceptedGaps=0;
  for(const name of names){const areas=all();delete areas[name];if(await accepts(areas))acceptedGaps++;}
  assert.equal(acceptedGaps,c===pre?names.length:0);
  const change=[{ok:false},{fehler:'offline'},{ausgelassen:true},{ohneSchluessel:1},{zurueckgehalten:1},{veraltet:true},{erneuerungOffen:true},{verworfen:[{grund:'format'}]},{vollstaendig:false}];
  for(const failure of change){const areas=all();Object.assign(areas[names[0]],failure);assert.equal(await accepts(areas),false);}
  console.log(c,art,'valid accepted','missing required accepted',acceptedGaps+'/'+names.length,'explicit failure rejected',change.length+'/'+change.length);
 }
}
