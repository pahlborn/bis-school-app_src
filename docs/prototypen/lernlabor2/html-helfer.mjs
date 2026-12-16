export function createHtmlHelpers(materials,language){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const format=(s,data)=>String(s).replace(/\{(\w+)\}/g,(_,key)=>String(data[key]??''));
 const button=(route,action,label,attrs='',disabled=false)=>{const match=attrs.match(/\bclass\s*=\s*(["'])(.*?)\1/),classes=match?' '+match[2]:'';return `<button type='button' class='bq-button bq-button--secondary${classes}' data-action='model' data-route='${esc(route)}' data-model='${esc(JSON.stringify(action))}' ${match?attrs.replace(match[0],''):attrs} ${disabled?'disabled':''}>${esc(label)}</button>`;};
 const input=(route,type,value,id,attrs='')=>`<input class='bq-input' id='${esc(id)}' data-route='${esc(route)}' data-input='${esc(type)}' value='${esc(value)}' autocomplete='off' ${attrs}>`;
 return {esc,format,button,input,materials,language};
}
