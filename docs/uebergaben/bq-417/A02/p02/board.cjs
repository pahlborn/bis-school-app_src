const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
const browser=await chromium.launch({executablePath:'/tmp/chromium'});
try{
for(const width of [390,1024])for(const id of ['BUG-011','012','015','018','019']){
const p=await browser.newPage({viewport:{width:width===390?805:1750,height:420}});
let html='<style>body{background:#edf1f7;color:#152842;font:16px sans-serif}h1{font-size:21px}section{display:flex;gap:12px}div{background:white;color:#314055;flex:1;padding:5px;border-top:4px solid #b7561a}div+div{border-color:teal}img{display:block;max-width:100%;margin-top:5px}h2{font-size:16px}</style><h1>BQ · P02 · '+id+' · '+width+' CSS-px · Synthetische Daten</h1>';
for(const lang of ['de','en'])for(const theme of id==='BUG-011'?['light','dark']:['light']){
const keys=id==='BUG-011'?['b4-100','b4-150']:id==='012'?['lx2','lx1','lx3','lx4']:id==='015'?Array.from({length:16},(_,i)=>'nv'+i):id==='018'?['card1','card4','card9','card14']:['card14'];
for(const k of keys){
html+='<h2>'+lang+' · '+theme+' · '+k.replace('card','nv').replace(/^lx(\d)$/,'lx0 · Rest $1')+'</h2><section>';
for(const j of [0,1]){
const path='p02/raw/'+[j,width,lang,theme,k].join('-')+'.png';
html+='<div>'+(j?'Nachher · #506 · a021cbc':'Vorher · Build 417 · f2de6d1')+'<img src="data:image/png;base64,'+fs.readFileSync(path).toString('base64')+'"></div>';
}
html+='</section>';
}
}
await p.setContent(html);await p.screenshot({path:'p02/proof/'+id+'-'+width+'.png',fullPage:true});await p.close();
}
}finally{await browser.close()}
})();
