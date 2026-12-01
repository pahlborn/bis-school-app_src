// Test-only wire-format oracle. Binary exceptions apply only at validated paths,
// never to arbitrary strings called iv/ct. Real E5 also authenticates every entry.
import assert from 'node:assert/strict';

export const E5_WORDS=['Kathie','2017-05-14','2017-02-02','storyCap','greetDay','MA.3.NBT.2','school_import','profile_set','grant_opened','birthday','"type"','"payload"','"fox"'];
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function fields(x,required,optional=[]){
  assert.ok(object(x),'wire object');
  assert.deepEqual(Object.keys(x).sort(),required.concat(optional.filter(k=>Object.hasOwn(x,k))).sort(),'exact wire fields');
}
function binary(value,bytes,min=bytes){
  assert.equal(typeof value,'string','binary string');
  const b=Buffer.from(value,'base64');
  assert.equal(b.toString('base64'),value,'canonical Base64');
  assert.ok(b.length>=min&&(bytes===null||b.length===bytes),'binary length');
  return '[validated binary]';
}
function box(x,length=null){fields(x,['iv','ct']);return{iv:binary(x.iv,12),ct:binary(x.ct,length,length??16)};}
const positive=n=>assert.ok(Number.isInteger(n)&&n>0,'positive wire integer');
const identifier=s=>assert.ok(typeof s==='string'&&/^[A-Za-z][A-Za-z0-9_:-]{0,127}$/.test(s),'wire identifier');

export function assertStorageDumpPrivate(text,keys){
  const d=JSON.parse(text);assert.equal(JSON.stringify(d),text,'canonical storage JSON, no overwritten duplicate fields');fields(d,['format','v','bereich','buendel']);
  assert.equal(d.format,'bq-buendel-datei');assert.equal(d.v,1);identifier(d.bereich);assert.ok(Array.isArray(d.buendel));
  const visible={...d,buendel:d.buendel.map(b=>{
    fields(b,['geraet','nr','inhalt']);identifier(b.geraet);positive(b.nr);
    fields(b.inhalt,['v','kv','eintraege']);assert.equal(b.inhalt.v,1);positive(b.inhalt.kv);assert.ok(Array.isArray(b.inhalt.eintraege));
    return{...b,inhalt:{...b.inhalt,eintraege:b.inhalt.eintraege.map(e=>{fields(e,['id','iv','ct']);identifier(e.id);return{id:e.id,...box({iv:e.iv,ct:e.ct})};})}};
  })};
  assert.ok(object(keys),'key map');
  const visibleKeys=Object.fromEntries(Object.entries(keys).map(([holder,e])=>{
    identifier(holder);fields(e,['v','von','versionen','sig'],['fuer']);assert.equal(e.v,1);identifier(e.von);assert.ok(object(e.versionen)&&Object.keys(e.versionen).length>0);
    if(Object.hasOwn(e,'fuer'))assert.match(e.fuer,/^[0-9a-f]{64}$/);
    const versionen=Object.fromEntries(Object.entries(e.versionen).map(([v,w])=>{
      assert.match(v,/^[1-9][0-9]{0,8}$/);fields(w,['epk','salt','box']);
      return[v,{epk:binary(w.epk,91),salt:binary(w.salt,16),box:box(w.box,48)}];
    }));
    return[holder,{...e,versionen,sig:binary(e.sig,64)}];
  }));
  const clear=JSON.stringify([visible,visibleKeys]);
  for(const word of E5_WORDS)assert.equal(clear.includes(word),false,'cleartext outside binary fields: '+word);
  return d;
}
