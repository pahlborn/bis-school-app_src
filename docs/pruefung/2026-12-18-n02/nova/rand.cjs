const {readFileSync}=require('node:fs');
const {PNG}=require(require.resolve('playwright-core').replace('index.js','lib/utilsBundle.js'));
const assert=require('node:assert/strict');
for(const lang of ['de','en']){
 const [a,b]=['390-100-light','sprache'].map(k=>PNG.sync.read(readFileSync('dialog/'+lang+'-'+k+'.png')));
 const {width:w,height:h}=a;
 assert.equal(w,b.width);assert.equal(h,b.height);
 let n=0,rim=0,inside=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=4*(y*w+x);
  if(a.data.readUInt32LE(i)===b.data.readUInt32LE(i))continue;
  n++;rim=Math.max(rim,Math.min(x+1,y+1,w-x,h-y));
  if(x>=14&&y>=14&&x<w-14&&y<h-14)inside++;
 }
 console.log({lang,w,h,n,rim,inside});assert.equal(inside,0);
}
