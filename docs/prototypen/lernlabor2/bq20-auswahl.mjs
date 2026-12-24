// Auswahl für BQ 2.0: je Aufgabenart ja / später / nein und welche Wege mitkommen. Ändert BQ nicht.
// Gespeichert wird in der Datenbank der privaten Seite, sonst im Browser dieses Geräts, sonst nur bis zum Schließen.
export function createBq20Auswahl(ids){
 const KEY='lernlabor2-bq20-auswahl-v1',COLLECTION='auswahl',known=new Set(ids),values=['ja','spaeter','nein'],dirty=new Set(),busy=new Set();
 let data={},mode='wait',late=false,failed=false,db=null,listener=()=>{};
 const clean=v=>({wahl:values.includes(v?.wahl)?v.wahl:'',ohne:Array.isArray(v?.ohne)?v.ohne.filter(x=>typeof x==='string'):[]});
 const changed=()=>listener();
 function useLocal(){
  try{const raw=JSON.parse(localStorage.getItem(KEY)||'{}');data=Object.fromEntries(Object.entries(raw).filter(([id])=>known.has(id)).map(([id,v])=>[id,clean(v)]));localStorage.setItem(KEY,JSON.stringify(data));mode='local';}
  catch(_){mode='memory';}
  changed();
 }
 async function save(id){
  if(mode==='local'){try{localStorage.setItem(KEY,JSON.stringify(data));dirty.clear();failed=false;}catch(_){failed=true;}changed();return;}
  if(mode==='memory'){dirty.delete(id);changed();return;}
  if(busy.has(id))return;busy.add(id);
  try{let sent;do{sent=JSON.stringify(data[id]);await db.doc(COLLECTION+'/'+id).set(JSON.parse(sent));}while(sent!==JSON.stringify(data[id]));dirty.delete(id);if(!dirty.size)failed=false;}
  catch(_){failed=true;}
  busy.delete(id);changed();
 }
 async function connect(){
  if(!window.claude?.use){useLocal();return;}
  const timer=setTimeout(()=>{if(mode==='wait'){late=true;changed();}},10000);
  try{db=await window.claude.use('db');}catch(_){db=null;}
  if(!db){clearTimeout(timer);useLocal();return;}
  try{
   db.collection(COLLECTION).onSnapshot(snap=>{
    if(mode==='wait'&&snap.metadata?.fromCache)return;
    const next={};snap.docs.forEach(d=>{if(known.has(d.id))next[d.id]=clean(d.data());});dirty.forEach(id=>{if(data[id])next[id]=data[id];});
    data=next;mode='db';late=false;clearTimeout(timer);changed();
   },()=>{if(mode==='wait')late=true;else failed=true;changed();});
  }catch(_){late=true;changed();}
 }
 return {
  start(fn){listener=fn;connect();},
  get:id=>data[id]||{wahl:'',ohne:[]},
  set(id,patch){if(mode==='wait'||!known.has(id))return;data[id]=clean({...this.get(id),...patch});dirty.add(id);changed();save(id);},
  retry(){[...dirty].forEach(save);},
  status:()=>({ready:mode!=='wait',late,failed,saving:dirty.size>0,mode}),
  all:()=>JSON.parse(JSON.stringify(data))
 };
}
