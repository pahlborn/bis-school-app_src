const fs=require('fs'),{chromium}=require('playwright');
const mode=process.argv[2]||'sg',sg=mode==='sg';
const groups=sg?{'009-024':'b23','010':'b31','025':'b26 kap10','026':'b37','029':'ar0','033-036':'ar4 ar6','035':'ar5','066':'b36','038':'ar7 ar8','039':'ar9','058':'m6','059':'m7','061-062':'m12','064':'m14','049':'st3','051':'st4','055-056':'st9','007-065':'b18','023':'b17 deletion','043':'st0','067':'m3'}:{'003':'b11 b12','006':'b17','044':'st0','040':'ar11','041':'ar12','042':'ar13 ar14 ar15','047-048':'st2 st2all','050':'st4 conflict','052':'st5 st8','053':'st6 focus','054':'st7'};
(async()=>{
const browser=await chromium.launch({executablePath:'/tmp/chromium'});
try{
for(const width of [390,1024])for(const [id,keys] of Object.entries(groups)){
const p=await browser.newPage({viewport:{width:width===390?805:1990,height:260}});
let html='<style>body{background:#edf1f7;color:#152842;font:16px sans-serif}h1{font-size:21px}section{display:flex;gap:12px}div{background:white;color:#314055;flex:1;min-width:0;padding:5px;border-top:4px solid #b7561a}div+div{border-color:teal}img{display:block;max-width:100%;margin-top:5px}h2{font-size:16px}</style><h1>BQ · '+(sg?'Styleguide #507':'App #508')+' · '+id+' · '+width+' CSS-px · Synthetische Daten</h1>';
for(const lang of sg?['']:['de','en'])for(const k of keys.split(' ')){
html+='<h2>'+lang+' '+k+'</h2><section>';
for(const j of [0,1]){
const path=mode+'/raw/'+[j,width,...(lang?[lang]:[]),k].join('-');
html+='<div>'+(j?'Nachher · '+(sg?'93d4df1e (Blob)':'5d79cd1'):'Vorher · '+(sg?'7295a23':'6db779e'));
for(const suffix of ['',...(fs.existsSync(path+'-retry.png')?['-retry']:[])])html+='<img src="data:image/png;base64,'+fs.readFileSync(path+suffix+'.png').toString('base64')+'">';
html+='</div>';
}
html+='</section>';
}
await p.setContent(html);await p.screenshot({path:mode+'/proof/'+id+'-'+width+'.png',fullPage:true});await p.close();
}
}finally{await browser.close()}
})();
