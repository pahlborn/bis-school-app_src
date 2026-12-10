// Original offline material drawings. Each small square is one unit at a shared scale.
// This factory is serialized into the existing standalone lab, not a second runtime.
export function placeValueMaterials(){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const L={de:{names:['Hunderter','Zehner','Einer'],shown:['Hunderterflächen','Zehnerstangen','Einer'],value:'Dargestellter Wert',group:['Zehn Zehner bündeln','Zehn Einer bündeln'],split:['Einen Hunderter entbündeln','Einen Zehner entbündeln'],instruction:'Eine Hunderterfläche besteht aus 100 kleinen Feldern, eine Zehnerstange aus 10. Ein kleines Feld ist ein Einer.',same:'Beim Tausch bleibt der Wert gleich.',last:'Dieser Tausch',before:'Vorher',after:'Nachher',unchanged:'Der Wert bleibt gleich',visible:'Gezeigt',of:'von',more:'Weitere',notShown:'sind mitgezählt und nicht einzeln gezeichnet.',groupWord:'bündeln',splitWord:'entbündeln',hint:'Tippe auf Bündeln oder Entbündeln. Danach siehst du die getauschten Teile und beide Darstellungen.'},en:{names:['Hundreds','Tens','Ones'],shown:['hundred flats','tens rods','ones'],value:'Represented value',group:['Group ten tens','Group ten ones'],split:['Ungroup one hundred','Ungroup one ten'],instruction:'A hundred flat contains 100 small squares, a tens rod contains 10. One small square is one.',same:'An exchange preserves the value.',last:'This exchange',before:'Before',after:'After',unchanged:'The value stays the same',visible:'Shown',of:'of',more:'Another',notShown:'are included in the count and are not drawn individually.',groupWord:'group',splitWord:'ungroup',hint:'Choose Group or Ungroup. You will then see the exchanged pieces and both representations.'}};
 const amount=(n,index,language)=>`${n} ${language==='en'?(n===1?['hundred','ten','one'][index]:['hundreds','tens','ones'][index]):['Hunderter','Zehner','Einer'][index]}`;
 const total=counts=>100*counts[0]+10*counts[1]+counts[2];
 const countLine=(counts,l)=>counts.map((n,i)=>`${n} ${l.names[i]}`).join(' + ')+` = ${total(counts)}`;
 function piece(index,highlight=false,animate=false){
  const width=index===0?100:10,height=index===2?10:100;
  const lines=[];
  if(index===0)for(let n=10;n<100;n+=10)lines.push(`<path d="M${n} 0V100 M0 ${n}H100"/>`);
  if(index===1)for(let n=10;n<100;n+=10)lines.push(`<path d="M0 ${n}H10"/>`);
  return `<svg class="pv-piece pv-${index===0?'flat':index===1?'rod':'one'}${highlight?' pv-arrived':''}${animate&&highlight?' pv-enter':''}" data-pv-kind="${index}" viewBox="0 0 ${width} ${height}" width="${width*.8}" height="${height*.8}" aria-hidden="true"><rect x=".5" y=".5" width="${width-1}" height="${height-1}"/><g>${lines.join('')}</g></svg>`;
 }
 function materialSet(index,count,options={}){
  const shown=Math.min(count,13),highlightFrom=options.highlightFrom??Infinity;
  return `<div class="pv-material" data-pv-count="${count}" data-pv-unit="${index}">${Array.from({length:shown},(_,i)=>piece(index,i>=highlightFrom,options.animate)).join('')}</div>`;
 }
 function exchange(last,language,animate){
  const l=L[language]||L.de;
  if(!last||!['group','split'].includes(last.action)||!last.fromCounts||!last.toCounts)return `<p class="pv-hint">${l.hint}</p>`;
  const grouped=last.action==='group',source=last.index,target=grouped?source-1:source+1;
  const fromCount=grouped?10:1,toCount=grouped?1:10;
  return `<section class="pv-exchange" id="lab-place-exchange" aria-label="${l.last}"><h4>${l.last}: ${grouped?l.groupWord:l.splitWord}</h4><div class="pv-exchange-pieces"><div><strong>${amount(fromCount,source,language)}</strong>${materialSet(source,fromCount)}</div><span class="pv-arrow" aria-hidden="true">→</span><div><strong>${amount(toCount,target,language)}</strong>${materialSet(target,toCount,{highlightFrom:0,animate})}</div></div><div class="pv-before-after"><p><strong>${l.before}:</strong> ${countLine(last.fromCounts,l)}</p><p><strong>${l.after}:</strong> ${countLine(last.toCounts,l)}</p></div><p class="pv-conservation"><strong>${l.unchanged}: ${last.before} = ${last.after}</strong></p></section>`;
 }
 function render(model,language='de',animate=false){
  const l=L[language]||L.de,last=model.last;
  let target=-1,highlightFrom=Infinity;
  if(last&&['group','split'].includes(last.action)&&last.fromCounts&&last.toCounts){target=last.action==='group'?last.index-1:last.index+1;highlightFrom=last.fromCounts[target];}
  const button=(action,index,label,enabled)=>`<button type="button" data-lab-action="model" data-model="${action}" data-value="${index}" ${enabled?'':'disabled'}>${label}</button>`;
  return `<p>${l.value}: <strong id="lab-place-value">${total(model.counts)}</strong></p><p class="pv-key">${l.instruction}</p><div class="pv-board">${model.counts.map((n,i)=>`<section class="pv-column"><h3>${l.names[i]}: ${n}</h3><div role="img" aria-label="${n} ${l.shown[i]}">${materialSet(i,n,{highlightFrom:i===target?highlightFrom:Infinity,animate})}</div>${n>13?`<p class="pv-remainder">${l.visible}: 13 ${l.of} ${n} ${l.shown[i]}. ${l.more} ${n-13} ${l.shown[i]} ${l.notShown}</p>`:''}<div class="pv-controls">${i>0?button('group',i,l.group[i-1],n>=10):''}${i<2?button('split',i,l.split[i],n>0):''}</div></section>`).join('')}</div><p class="muted">${l.same}</p>${exchange(last,language,animate)}`;
 }
 return {piece,render};
}

export const PLACE_VALUE_MATERIAL_STYLE=`
.pv-key,.pv-hint{font-size:14px;line-height:1.5}.pv-board{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:12px;align-items:start}.pv-column{min-width:0}.pv-column h3{margin:8px 0 12px}.pv-material{display:flex;flex-wrap:wrap;gap:7px;align-items:flex-end;align-content:flex-start;min-height:84px;max-width:100%}.pv-board .pv-material{min-height:174px}.pv-piece{display:inline-block;flex:none;vertical-align:bottom;max-width:none;overflow:visible}.pv-piece.pv-flat{width:80px;height:80px}.pv-piece.pv-rod{width:8px;height:80px}.pv-piece.pv-one{width:8px;height:8px}.pv-piece rect{fill:#e2efd5;stroke:#375f43;stroke-width:1}.pv-piece g{fill:none;stroke:#51735b;stroke-width:.7}.pv-arrived rect{fill:#ffe7a6;stroke:#865000;stroke-width:1.5}.pv-enter{animation:pv-arrival .65s ease-out}.pv-controls{margin-top:14px;display:grid;gap:7px}.pv-controls button{width:100%;font-size:13px;padding:8px;line-height:1.3;min-height:44px}.pv-remainder{font-size:12px;line-height:1.4;padding:8px;border:1px dashed #829d89;border-radius:6px;overflow-wrap:anywhere}.pv-exchange{margin:14px 0;padding:13px;border:2px solid #91ad91;border-radius:10px;background:#fffdf5;min-width:0}.pv-exchange h4{margin:0 0 12px}.pv-exchange-pieces{display:grid;grid-template-columns:minmax(0,1fr) 25px minmax(0,1fr);gap:10px;align-items:center}.pv-exchange-pieces>div{min-width:0}.pv-exchange-pieces strong{display:block;font-size:14px;margin-bottom:10px}.pv-exchange-pieces .pv-material{min-height:84px;gap:3px}.pv-arrow{font-size:26px;text-align:center}.pv-before-after p{font-size:14px;line-height:1.5;margin:10px 0;overflow-wrap:anywhere}.pv-conservation{margin:12px 0 0;font-size:14px}.pv-enter{transform-origin:center}@keyframes pv-arrival{from{filter:brightness(.8)}to{filter:none}}@media(prefers-reduced-motion:reduce){.pv-enter{animation:none}}@media(max-width:350px){.pv-exchange-pieces{gap:5px;grid-template-columns:minmax(0,1fr) 18px minmax(0,1fr)}}
`;
