window.bqStand7=(()=>{
const cardDocument="<!doctype html>\n"+
  "<html lang=\"de\" data-palette=\"honig\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n"+
  "<title>Big Quest · Styleguide 7 · Quest-Karte</title>\n"+
  "<link rel=\"stylesheet\" href=\"../bausteine.css\"><style>\n"+
  "*{box-sizing:border-box}body{margin:0;background:var(--bq-bg);color:var(--bq-ink);font:500 16px/1.48 Nunito,system-ui,sans-serif}\n"+
  "body{--paper:var(--bq-surface);--line:var(--bq-line);--sub:var(--bq-muted);--soft:var(--bq-soft);--green:#146441;--mint:#e7f4e8;--bar:#258456;--gold:#80500f;--tan:#f8eaca}\n"+
  "[data-theme=dark] body{--green:#adf1c8;--mint:#123e34;--bar:#78d5a5;--gold:#ffdf97;--tan:#493721}\n"+
  "main,header{width:min(1190px,94%);margin:auto}header,.row,.brand,.controls,nav,.result,summary,.tools{display:flex;align-items:center;gap:12px}\n"+
  "header,.row,summary,.tools{justify-content:space-between}header{padding:18px 0;border-bottom:1px solid var(--line);flex-wrap:wrap}\n"+
  ".brand,h1,h2,.big,.num,.label{font-family:Fredoka,system-ui,sans-serif;font-weight:600;line-height:1.15}\n"+
  ".brand{font-size:23px}.brand svg{color:var(--green)}.brand span{border-left:1px solid var(--line);padding-left:12px;color:var(--sub);font:700 14px Nunito}\n"+
  ".controls,nav{gap:4px}button,summary{min-height:44px;cursor:pointer;font:750 15px Nunito;color:inherit}\n"+
  "button{border:1px solid transparent;border-radius:11px;background:transparent;padding:7px 14px}button:hover,summary:hover{color:var(--green);background:var(--mint)}button:focus-visible,summary:focus-visible{outline:3px solid var(--bq-link);outline-offset:2px}\n"+
  "nav,.controls{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:3px}\n"+
  "button[aria-pressed=true]{background:var(--bq-ink);color:var(--paper)}\n"+
  "h1{font-size:clamp(28px,3vw,39px);margin:7px 0 0;letter-spacing:-.02em}h2{font-size:25px;margin:0 0 3px}\n"+
  ".tools{margin:30px 0 21px;flex-wrap:wrap}.kicker{font-size:12px;font-weight:800;letter-spacing:.11em;text-transform:uppercase;color:var(--sub)}\n"+
  ".card{background:var(--paper);border:1px solid var(--line);box-shadow:0 3px 4px #60410009;border-radius:20px;padding:24px;container-type:inline-size}\n"+
  ".muted,small{color:var(--sub);font-size:14px}p{margin:0}.title{margin-bottom:20px}.title .muted{font-size:15px}\n"+
  ".result{font-size:15px;font-weight:750;gap:6px}svg{flex:none;vertical-align:middle}\n"+
  ".score{padding:18px 0 21px}.num{font-size:32px;color:var(--green);white-space:nowrap}.bar{height:12px;border-radius:12px;background:var(--line);position:relative;margin:11px 0 36px}\n"+
  ".bar>i{display:block;width:91.666667%;height:100%;background:var(--bar);border-radius:12px}\n"+
  ".tick{position:absolute;left:var(--x);top:-2px;text-align:center;transform:translateX(-50%);white-space:nowrap;font-size:13px;font-weight:800;color:var(--sub)}\n"+
  ".tick:before{content:'';display:block;margin:0 auto 4px;width:2px;height:16px;background:var(--bq-ink);box-shadow:0 0 0 1px var(--paper)}\n"+
  ".score p{font-size:16px}.score strong{color:var(--green)}\n"+
  "details{border-top:1px solid var(--line)}summary{list-style:none;padding:14px 3px;min-height:54px;font-size:16px;gap:10px}summary::-webkit-details-marker{display:none}\n"+
  "summary:after{content:'';border:solid currentColor;border-width:0 2px 2px 0;width:8px;height:8px;transform:rotate(45deg);margin:0 6px 4px auto;flex:none}\n"+
  "details[open]>summary:after{transform:rotate(225deg);margin-bottom:-4px}\n"+
  ".inside{padding:1px 3px 18px;font-size:15px}.inside p+p{margin-top:8px}.source{font-weight:650;color:var(--sub);flex-wrap:wrap}.source:after{margin-left:3px}\n"+
  "table{width:100%;border-collapse:collapse;font-size:15px}th,td{text-align:left;padding:10px 0;border-bottom:1px solid var(--line);font-weight:600}\n"+
  "td{text-align:right;font-size:19px;color:var(--green);padding-left:12px;font-weight:800}\n"+
  "aside{background:var(--soft);border-radius:12px;margin-top:14px;padding:14px}aside p{margin:5px 0}\n"+
  ".note{margin:20px 0;color:var(--sub);font-size:14px}.log{margin:26px 0 60px}.log p{max-width:79ch;margin:0 0 12px}.log strong{color:var(--green)}\n"+
  "@media(max-width:930px){.grid{grid-template-columns:1fr}.tools{margin-top:20px}main,header{width:min(740px,94%)}}\n"+
  "@media(max-width:550px){.card{padding:16px}.brand{font-size:20px}.brand span{font-size:13px}header{padding:13px 0;gap:9px}.tools{gap:14px;margin-bottom:16px}nav{width:100%}button{padding:6px 10px}nav button{flex:1;font-size:14px;padding:6px 4px}.label{font-size:17px}.grid{gap:20px}.controls{margin-left:auto}h2{font-size:22px}}\n"+
  "\n"+
  "header,main{max-width:820px}.card{padding:clamp(15px,4vw,32px)}\n"+
  ".tools{margin:22px 0 16px}nav{flex-wrap:wrap}nav button{font-size:14px;padding:6px 12px}\n"+
  "h1{font-size:30px}.title{margin-bottom:22px}\n"+
  ".history{border-top:1px solid var(--line);padding:20px 0}\n"+
  "ol{list-style:none;padding:0;margin:13px 0 0}\n"+
  "li,.now{display:flex;align-items:center;justify-content:space-between;gap:8px 18px;flex-wrap:wrap}\n"+
  "li{position:relative;padding:0 0 16px 31px}\n"+
  "li:last-child{padding-bottom:0}\n"+
  "li:before{content:'';position:absolute;top:15px;left:2px;width:10px;height:10px;border-radius:50%;background:var(--paper);border:2px solid var(--sub)}\n"+
  "li:not(:last-child):after{content:'';position:absolute;top:29px;left:8px;bottom:-15px;background:var(--line);width:2px}\n"+
  "li:last-child:before{background:var(--green);border-color:var(--green)}\n"+
  "li small{display:block}li b{font-weight:750}.history p{margin:10px 0 0 31px;font-size:15px;color:var(--sub)}\n"+
  ".level{display:inline-flex;align-items:center;justify-content:center;text-align:center;width:min(100%,14rem);min-height:2.35rem;border-radius:10px;font:800 .95rem/1.3 Nunito;padding:6px 4px; background:var(--bq-m);color:var(--bq-m-ink)}\n"+
  ".level.c{background:var(--bq-c);color:var(--bq-c-ink)}\n"+
  ".now{border-top:1px solid var(--line);padding-top:21px;font:600 22px Fredoka}\n"+
  ".num,.score strong{color:inherit}.score{padding-top:14px}.bar{height:10px}\n"+
  "@container(max-width:495px){li,.now{align-items:flex-start;flex-direction:column}.now{padding-left:31px}.level{width:min(100%,13rem)}.now{font-size:20px}.score p{font-size:15px}}\n"+
  "@media(max-width:550px){nav button{padding:6px 4px}h1{font-size:26px}.tools{margin-top:15px}header{gap:4px}.brand{font-size:18px}}\n"+
  "\n"+
  "body{font-weight:450}\n"+
  ".brand,h1,h2,.num{font-weight:500}\n"+
  "button,summary,li b,.score b,.score strong,.history .kicker,.tick,.inside b,td{font-weight:550}\n"+
  "button[aria-pressed=true],.level{font-weight:650}\n"+
  "li:last-child b{font-weight:700;font-size:1.08rem}\n"+
  "li:last-child:before{background:var(--mark);border-color:var(--mark);box-shadow:0 0 0 4px var(--paper),0 0 0 5px var(--mark)}\n"+
  "li:last-child{padding-top:2px}\n"+
  "li:not(:last-child):before{border-width:1.5px}\n"+
  "li:not(:last-child):after{width:1px}\n"+
  "li small{font-weight:450}\n"+
  ".history{padding-bottom:0}\n"+
  ".history .score{margin:12px 0 0 31px;padding:8px 0 22px}\n"+
  ".history .score p{margin:0;color:var(--bq-ink)}\n"+
  ".history .score .num{font:550 26px Nunito}\n"+
  ".history .bar{height:8px;margin:9px 0 32px}\n"+
  ".history .tick{font-size:12px}\n"+
  ".score .row{gap:7px}.score strong{font-weight:650}\n"+
  "@container(max-width:495px){.history .score{margin-left:31px}.score .row{font-size:15px}.history .score .num{font-size:22px}}\n"+
  "\n"+
  ".history .score .num{font:500 1rem Nunito;font-variant-numeric:tabular-nums}\n"+
  ".history .score .row b{font-weight:500}.score strong{font-weight:600}\n"+
  ".inside{line-height:1.55}.inside p{max-width:65ch}\n"+
  ".sheet{margin:12px 0;border:1px solid var(--line);border-radius:13px;overflow:hidden}\n"+
  ".sheet th,.sheet td{padding:7px 14px;font-weight:475;font-size:15px}\n"+
  ".sheet td{font-variant-numeric:tabular-nums;color:var(--bq-ink);font-weight:650;width:4rem}\n"+
  ".sheet .group th{font-weight:650;background:var(--soft);font-size:14px;color:var(--sub)}\n"+
  ".sheet tr:last-child>*{border-bottom:0}\n"+
  ".sheet tr.zero td{color:var(--sub);font-weight:475}\n"+
  "aside{padding:14px 16px}aside h3,dialog h3{margin:0 0 6px;font:500 18px Fredoka}\n"+
  "aside p:last-child{margin-bottom:0}.openRef{color:var(--green);padding:4px 0;text-decoration:underline;text-underline-offset:3px}\n"+
  "dialog{background:var(--paper);color:var(--bq-ink);border:1px solid var(--line);border-radius:18px;padding:24px;width:min(92%,480px)}\n"+
  "dialog::backdrop{background:#121d3060}dialog p{margin:12px 0}dialog button{background:var(--bq-ink);color:var(--paper)}\n"+
  "dialog h2{margin:8px 0 15px}dialog blockquote{margin:14px 0;padding:12px 16px;border-left:3px solid var(--bq-c);background:var(--soft)}\n"+
  "\n"+
  ".sheet .help th small{display:block;font-size:.84rem;margin-top:1px;color:var(--sub)}\n"+
  ".sheet .help td{width:auto;white-space:nowrap;font-variant-numeric:tabular-nums}\n"+
  ".sheet .help td.status{font-size:.875rem;white-space:normal;max-width:8rem;line-height:1.3}\n"+
  ".sheet .help td,.sheet .help th{padding-block:8px}\n"+
  ".sheet .help td.numhelp{width:3.75rem}\n"+
  ".sheet .help tr:last-child>*{border-bottom:0}\n"+
  ".sheet .help .group th{border-top:1px solid var(--line)}\n"+
  ".sheet .help .group small{font-weight:450}\n"+
  "@container(max-width:375px){.sheet .help th,.sheet .help td{padding-inline:10px}.sheet .help td.status{max-width:6.5rem}}\n"+
  "\n"+
  "#switcher{width:100%;display:grid;grid-template-columns:repeat(3,1fr);padding:6px;gap:4px}\n"+
  "#switcher button:nth-child(-n+2){grid-column:span 3}\n"+
  "#switcher button{font-size:14px;padding:6px 4px;line-height:1.25}\n"+
  "#switcher{grid-template-columns:repeat(6,1fr)}\n"+
  "#switcher button:nth-child(n+3){grid-column:span 2}\n"+
  ".history .past:last-child:before{background:var(--paper);border:2px solid var(--sub);box-shadow:none}\n"+
  ".history .past:last-child b{font-weight:600}\n"+
  ".history .pause{margin:8px 0 0 31px;line-height:1.45}\n"+
  ".history .past small{font-weight:500}\n"+
  "@media(min-width:700px){#switcher button{font-size:15px}}\n"+
  "\n"+
  "\n"+
  ":root{--symbol:16px}\n"+
  ".history .past:last-child:before{display:none}\n"+
  ".history .past small.goal-note{font-size:14px;line-height:1.45}\n"+
  ".rest{width:var(--symbol);height:var(--symbol);color:var(--sub);flex:none;vertical-align:middle}\n"+
  ".past .rest{position:absolute;background:var(--paper);left:calc(8.5px - var(--symbol)/2);top:calc(14px - var(--symbol)/2);box-shadow:0 0 0 3px var(--paper)}\n"+
  ".choice{margin-bottom:16px}\n"+
  ".chooser{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:9px}\n"+
  ".sizes{display:flex;gap:2px}.sizes button{font:600 14px Nunito;padding:5px 10px}\n"+
  ".options{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}\n"+
  ".options button{background:var(--paper);color:var(--bq-ink);border:1px solid var(--line);font-size:15px;text-align:left;padding:10px 12px}\n"+
  ".options button[aria-pressed=true]{background:var(--mint);border:1px solid var(--green);box-shadow:inset 0 0 0 1px var(--green);color:var(--green)}\n"+
  ".options span{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--sub);font-weight:500;min-height:22px}\n"+
  ".options span:first-child{margin-top:5px}\n"+
  ".options .rest{color:inherit}\n"+
  "@media(max-width:700px){.options{grid-template-columns:1fr 1fr}.options button{padding:9px;font-size:14px}.options span{font-size:13px}}\n"+
  "#switcher button:nth-child(-n+2){display:flex;align-items:center;justify-content:center;gap:7px}\n"+
  "#switcher .rest{color:inherit}\n"+
  "#kids{margin-top:16px}\n"+
  ".kidset{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,255px),1fr));gap:12px}\n"+
  ".kiditem{display:flex;align-items:center;gap:12px;background:var(--paper);padding:16px;border:1px solid var(--line);border-radius:16px}\n"+
  ".kiditem b{font:500 18px Fredoka}\n"+
  ".kiditem p{color:var(--sub);margin-top:4px}\n"+
  "@media(max-width:550px){#switcher button{font-size:13px}#switcher button:nth-child(-n+2){gap:4px}}\n"+
  "main,header{width:100%}header{padding:0 0 6px}#meta{font-size:14px;color:var(--sub)}body{display:flow-root}dialog{position:absolute;top:10px;margin:0 auto}</style></head>\n"+
  "<body><header><span id=\"meta\"></span><button id=\"lang\"></button><button id=\"theme\" hidden></button></header>\n"+
  "<main><nav id=\"switcher\" style=\"margin-bottom:14px\"></nav>\n"+
  "<div class=\"grid\" id=\"cards\"></div><p class=\"note\" id=\"note\"></p>\n"+
  "<details id=\"kids\"><summary id=\"kidstitle\"></summary><div id=\"kidview\" class=\"inside kidset\"></div></details></main>\n"+
  "<dialog id=\"evaluation\" aria-labelledby=\"evaltitle\"></dialog>\n"+
  "<script>\n"+
  "const $=s=>document.getElementById(s), tick='<svg viewBox=\"0 0 20 20\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M4 10l4 4 8-9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>';\n"+
  "\n"+
  "let en=false,dark=false,idx=0;\n"+
  "const t=(de,us)=>en?us:de;\n"+
  "const disclosure=(id,head,body,cls='')=>`<details data-part=\"${id}\"><summary class=\"${cls}\">${head}</summary><div class=\"inside\">${body}</div></details>`;\n"+
  "\n"+
  "\n"+
  "const variant=1;\n"+
  "const shapes={\"bookmark-check\": \"<path d=\\\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\\\" />\\n"+
  "  <path d=\\\"m9 10 2 2 4-4\\\" />\", \"bookmark\": \"<path d=\\\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\\\" />\", \"moon-star\": \"<path d=\\\"M18 5h4\\\" />\\n"+
  "  <path d=\\\"M20 3v4\\\" />\\n"+
  "  <path d=\\\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\\\" />\", \"moon\": \"<path d=\\\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\\\" />\", \"leaf\": \"<path d=\\\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\\\" />\\n"+
  "  <path d=\\\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\\\" />\", \"sprout\": \"<path d=\\\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\\\" />\\n"+
  "  <path d=\\\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\\\" />\\n"+
  "  <path d=\\\"M5 21h14\\\" />\", \"circle-pause\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"10\\\" />\\n"+
  "  <line x1=\\\"10\\\" x2=\\\"10\\\" y1=\\\"15\\\" y2=\\\"9\\\" />\\n"+
  "  <line x1=\\\"14\\\" x2=\\\"14\\\" y1=\\\"15\\\" y2=\\\"9\\\" />\"};\n"+
  "const pairs=[['bookmark-check','bookmark'],['moon-star','moon'],['leaf','sprout'],['circle-pause','circle-pause']];\n"+
  "const symbol=(open,v=variant)=>`<svg class=\"rest\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">${shapes[pairs[v][Number(!!open)]]}</svg>`;\n"+
  "const asOf='2026-12-13';\n"+
  "const isOlder=(last,day=asOf)=>!!last && (Date.parse(day)-Date.parse(last))/86400000>21;\n"+
  "const cases=[\n"+
  " {right:11,n:12,last:'2026-12-04',level:'m'},\n"+
  " {right:11,n:14,last:'2026-12-08',level:'c'},\n"+
  " {right:12,n:15,last:'2026-12-12',level:'m'},\n"+
  " {right:11,n:12,last:'2026-09-04',level:'m',early:true},\n"+
  " {right:9,n:13,last:'2026-09-04',level:'c',early:true,open:true}\n"+
  "];\n"+
  "function render(){\n"+
  " const old=[...document.querySelectorAll('details[data-part][open]')].map(e=>e.dataset.part);\n"+
  " const {right,n,last,level,early,open}=cases[idx], pct=100*right/n, past=isOlder(last);\n"+
  " const school=early?t('19.08.2026','Aug 19, 2026'):t('27.10.2026','Oct 27, 2026');\n"+
  " const reach=early?t('28.08.2026','Aug 28, 2026'):t('28.11.2026','Nov 28, 2026');\n"+
  " const proofDate=early?t('04.09.2026','Sep 4, 2026'):t('04.12.2026','Dec 4, 2026');\n"+
  " const stamp=new Intl.DateTimeFormat(t('de-DE','en-US'),{day:en?'numeric':'2-digit',month:en?'short':'2-digit',year:'numeric',timeZone:'UTC'}).format(new Date(last));\n"+
  " const badge=k=>'<span lang=\"en\" class=\"level '+k+'\">'+(k==='m'?'Meeting expectations (M)':'Consolidating (C)')+'</span>';\n"+
  " document.documentElement.lang=t('de','en-US');\n"+
  " $('lang').textContent=t('English','Deutsch');$('theme').textContent=dark?t('Hell','Light'):t('Dunkel','Dark');\n"+
  " $('meta').textContent=t('Stand 7 · Mathematik','Style guide 7 · Math');\n"+
  " $('switcher').setAttribute('aria-label',t('Beispiel auswählen','Choose example'));\n"+
  " $('switcher').innerHTML=[t('Pause · Ziel bestätigt','Break · Goal confirmed'),t('Pause · Ziel offen','Break · Goal open'),t('M bestätigt','M confirmed'),t('Später C','Later C'),t('Wieder M','Back to M')].map((x,i)=>'<button data-i=\"'+[3,4,0,1,2][i]+'\" aria-pressed=\"'+(idx===[3,4,0,1,2][i])+'\">'+(i<2?symbol(i===1):'')+'<span>'+x+'</span></button>').join('');\n"+
  " const profile={firstName:'Mia'};\n"+
  " const safe=document.createElement('span');safe.textContent=profile.firstName.trim();\n"+
  " const name=safe.innerHTML;\n"+
  " const child=(de,us,neutralDe,neutralUs)=>name?t(de,us).replaceAll('@',()=>name):t(neutralDe,neutralUs);\n"+
  " const themeText=t('Stellenwert und die Null als Platzhalter in vierstelligen Zahlen','Place value and zero as a placeholder in four-digit numbers');\n"+
  " const summary=child('@ kann vierstellige Zahlen lesen. Die Lehrkraft empfiehlt, Zahlen wie 4.052 mit einer Stellenwerttafel zu üben.','@ can read four-digit numbers. The teacher recommends using a place-value chart to practice numbers like 4,052.','Vierstellige Zahlen lesen gelingt bereits. Die Null als Platzhalter braucht noch Übung.','Reading four-digit numbers is going well. Using zero as a placeholder still takes practice.');\n"+
  " $('evaluation').innerHTML=`<div class=\"kicker\">${t('Beispielevaluation · Mathematik','Sample evaluation · Math')} · ${school}</div><h2 id=\"evaltitle\">Time &amp; Numbers</h2>${badge('c')}<p>${themeText}</p><h3>${t('Rückmeldung der Lehrkraft','Teacher feedback')}</h3><blockquote lang=\"en\">${name?name+' can read four-digit numbers.':'Reading four-digit numbers is going well.'} When writing four thousand fifty-two, remember to put a zero in the hundreds place. Try writing the number in a place-value chart first.</blockquote><form method=\"dialog\"><button>${t('Zurück zur Quest','Back to quest')}</button></form>`;\n"+
  " const row=(caption,count)=>`<tr class=\"${count?'':'zero'}\"><th scope=\"row\">${caption}</th><td>${count}</td></tr>`;\n"+
  " const group=caption=>`<tr class=\"group\"><th colspan=\"2\" scope=\"rowgroup\">${caption}</th></tr>`;\n"+
  "\n"+
  " // Illustrative topic totals. No inference about availability from a missing event.\n"+
  " const usage=[{count:1},{count:1},{count:0,offered:true}];\n"+
  " function helpRow(label,control,{count,offered}){\n"+
  "   const value=count>0?count+'×':offered===false?t('Nicht angeboten','Not offered'):offered===true&&count===0?'0×':t('Keine Angabe','Unknown');\n"+
  "   return `<tr class=\"${count>0?'':'zero'}\"><th scope=\"row\">${label}<small lang=\"en\">${control}</small></th><td class=\"${value.endsWith('×')?'numhelp':'status'}\">${value}</td></tr>`;\n"+
  " }\n"+
  " const guide=disclosure('guide',t('Wie entsteht der Übungsstand?','How is the practice level determined?'),`<p>${t('Aufgaben auf Klassenniveau entsprechen dem Lernstoff der Jahrgangsstufe. Big Quest berücksichtigt bis zu 20 der zuletzt gewerteten Antworten auf diesem Niveau.','Grade-level questions cover what students learn in that grade. Big Quest uses up to 20 of the most recent scored answers at that level.')}</p><p>${t('Für M sind mindestens 6 solcher Antworten nötig. Davon müssen mindestens 80 % beim ersten Versuch richtig sein.','M requires at least 6 such answers, with at least 80% correct on the first try.')}</p>`);\n"+
  " $('cards').innerHTML=`<article class=\"card\">\n"+
  " <div class=\"title\"><h2>Time &amp; Numbers</h2><p class=\"muted\">${t('Uhrzeit, Zahlenstrahl und Stellenwert bis 9999','Time, number lines, and place value up to 9,999')}</p></div>\n"+
  " <section class=\"history\"><div class=\"kicker\">${t('Lernverlauf','Learning journey')}</div>\n"+
  " <ol><li><div><b>${t('Evaluation der Schule','School evaluation')}</b><small>${school}</small></div>${badge('c')}</li>\n"+
  " ${open?'':`<li><div><b>${t('In Big Quest erreicht','Reached in Big Quest')}</b><small>${reach}</small></div>${badge('m')}</li>\n"+
  " <li><div><b>${t('Lernziel bestätigt','Learning goal confirmed')}</b><small>${proofDate}</small></div>${badge('m')}</li>`}\n"+
  " <li style=\"--mark:var(--bq-marker-${level})\" ${past?'class=\"past\"':'aria-current=\"step\"'}>${past?symbol(open):''}<div><b>${past?t('Letzter Übungsstand','Last recorded practice level'):t('Aktueller Übungsstand','Current practice level')}</b>${past?'<small>'+stamp+'</small>':''}${past&&open?'<small class=\"goal-note\">'+t('Lernziel damals offen','Goal open at the time')+'</small>':''}</div>${badge(level)}</li></ol>\n"+
  " <section class=\"score\"><div class=\"row\"><b>${t('Aufgaben auf Klassenniveau','Grade-level questions')}</b><span class=\"num\">${Math.round(pct)}${t(' %','%')}</span></div>\n"+
  " <div class=\"bar\" aria-hidden=\"true\"><i style=\"width:${pct}%;background:var(--bq-marker-${level})\"></i><span class=\"tick\" style=\"--x:50%\">C 50%</span><span class=\"tick\" style=\"--x:80%\">M 80%</span></div>\n"+
  "\n"+
  " <p>${past?child('Damals hat @ '+right+' von '+n+' Aufgaben beim ersten Versuch richtig beantwortet.','@ answered '+right+' of '+n+' questions correctly on the first try.',right+' von '+n+' beim ersten Versuch richtig.',right+' of '+n+' correct on the first try.'):child('@ hat '+right+' von '+n+' Aufgaben beim ersten Versuch richtig beantwortet.','@ answered '+right+' of '+n+' questions correctly on the first try.',right+' von '+n+' beim ersten Versuch richtig.',right+' of '+n+' correct on the first try.')} ${!past&&level==='c'?t('Für M sind mindestens 80&nbsp;% nötig.','M requires at least 80%.'):''}</p></section></section>\n"+
  " ${disclosure('school',t('Evaluation der Schule','School evaluation'),`<p class=\"muted\">${t('Kurzfassung der Evaluation vom ','Summary of the evaluation dated ')}${school}</p><p>${summary}</p><button class=\"openRef\" id=\"source\" aria-haspopup=\"dialog\">${t('Evaluation öffnen','Open evaluation')} ›</button>`)}\n"+
  " ${open?disclosure('proof',t('Was war das Lernziel?','What was the goal?'),t('Ziel war es, beim Stellenwert die Stufe M zu erreichen. Beim letzten Üben lag der Stand bei C.','The goal was to reach M in place value. The last recorded level was C.')):disclosure('proof',t('Wie wurde das Lernziel erreicht und bestätigt?','How was the goal reached and confirmed?'),`<p>${child('@ hat die Stufe M am '+reach+' erreicht und am '+proofDate+' bestätigt.','@ reached M on '+reach+' and confirmed it on '+proofDate+'.','M wurde am '+reach+' erreicht und am '+proofDate+' bestätigt.','M was reached on '+reach+' and confirmed on '+proofDate+'.')}</p><p>${t('Alle 6 Folgeaufgaben waren beim ersten Versuch richtig. Für die Bestätigung genügen 5 von 6 ohne erfasste Hilfe.','All 6 follow-up questions were correct on the first try. Confirmation requires 5 out of 6 with no recorded help.')}</p>`)}\n"+
  " ${disclosure('data',past?t('Details zum letzten Übungsstand','Last recorded practice details'):t('Details zum aktuellen Übungsstand','Current practice details'),`<p>${past?t('Die damalige Einstufung beruhte auf den ersten Antworten zu '+n+' Aufgaben auf Klassenniveau.','This level was based on the first answers to '+n+' grade-level questions.'):child('Die Einstufung berücksichtigt die letzten '+n+' Aufgaben auf Klassenniveau. Maßgeblich ist jeweils die erste Antwort von @.','The current level reflects how @ answered the last '+n+' grade-level questions on the first try.','Für die aktuelle Einstufung zählen die ersten Antworten auf die letzten '+n+' Aufgaben auf Klassenniveau.','The current level is based on the first answers to the last '+n+' grade-level questions.')}</p>\n"+
  " <div class=\"sheet\"><table><tbody>${group(t('Erster Versuch · Klassenniveau','First try · Grade level'))}${row(t('Richtig','Correct'),right)}${row(t('Falsch','Incorrect'),n-right)}</tbody>\n"+
  " <tbody class=\"help\">${group(t('Aufgerufene Hilfen im gesamten Thema','Help requested across this topic'))}\n"+
  " ${helpRow(t('Tipp','Hint'),'Show me how',usage[0])}\n"+
  " ${helpRow(t('Beispiel','Worked example'),'Show me an example',usage[1])}\n"+
  " ${helpRow(t('Lösung','Answer'),'Show me the answer',usage[2])}</tbody></table></div>\n"+
  " <p class=\"muted\">${t('Welche Hilfen verfügbar sind, hängt von der Aufgabe ab. Automatische Tipps zählen hier nicht.','Available help varies by question. Automatic hints are not counted here.')}</p>\n"+
  " <aside><h3>${t('Gerade oder ungerade?','Odd or even?')}</h3><p>${child('Gesucht war eine ungerade Zahl. @ hat zuerst 8.150 gewählt.','The question asked for an odd number. @ chose 8,150 on the first try.','Gesucht war eine ungerade Zahl. Die erste Antwort war 8.150.','The question asked for an odd number. The first answer was 8,150.')}</p><p>${t('Ein Blick auf die letzte Ziffer hilft. 8.15<strong>0</strong> ist gerade, 8.14<strong>9</strong> ist ungerade.','The last digit tells you which is odd. 8,15<strong>0</strong> is even, and 8,14<strong>9</strong> is odd.')}</p></aside>`)}\n"+
  " ${guide}</article>`;\n"+
  " $('source').onclick=()=>{const dialog=$('evaluation');dialog.style.top=Math.max(8,$('source').getBoundingClientRect().top-140)+'px';dialog.showModal();dialog.scrollIntoView({block:'center'})};\n"+
  " document.querySelectorAll('details[data-part]').forEach(e=>e.open=old.includes(e.dataset.part));\n"+
  "\n"+
  " $('kidstitle').textContent=t('Gestaltungsbeispiel für den Kinderbereich','Design preview for children');\n"+
  " $('kidview').innerHTML=[false,true].map(isOpen=>`<div lang=\"en\" class=\"kiditem\">${symbol(isOpen)}<div><b>Time &amp; Numbers</b><p>Here’s where you left off.</p></div></div>`).join('');\n"+
  " $('note').textContent=t('Fünf fiktive Beispiele zum 13.12.2026. Die Übungspause bezieht sich nur auf dieses Thema.','Five fictional examples as of December 13, 2026. The break applies only to this topic.');\n"+
  "\n"+
  "}\n"+
  "$('lang').onclick=()=>{en=!en;render()};\n"+
  "$('theme').onclick=()=>{dark=!dark;document.documentElement.dataset.theme=dark?'dark':'light';render()};\n"+
  "$('switcher').onclick=e=>{const btn=e.target.closest('button[data-i]');if(!btn)return;idx=Number(btn.dataset.i);render();$('switcher').querySelector('[aria-pressed=true]').focus({preventScroll:true})};\n"+
  "render();\n"+
  "window.updateCard=(lang,theme)=>{\n"+
  " document.documentElement.dataset.theme=theme;\n"+
  " if(lang && en!==(lang==='en')){en=lang==='en';render()}\n"+
  "};\n"+
  "new ResizeObserver(()=>{if(frameElement)frameElement.style.height=Math.ceil(document.body.getBoundingClientRect().height+2)+'px'}).observe(document.body);\n"+
  "<\/script><template id=\"lucide-license\">ISC License\n"+
  "\n"+
  "Copyright (c) 2026 Lucide Icons and Contributors\n"+
  "\n"+
  "Permission to use, copy, modify, and/or distribute this software for any\n"+
  "purpose with or without fee is hereby granted, provided that the above\n"+
  "copyright notice and this permission notice appear in all copies.\n"+
  "\n"+
  "THE SOFTWARE IS PROVIDED \"AS IS\" AND THE AUTHOR DISCLAIMS ALL WARRANTIES\n"+
  "WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF\n"+
  "MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR\n"+
  "ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES\n"+
  "WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN\n"+
  "ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF\n"+
  "OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.\n"+
  "\n"+
  "---\n"+
  "\n"+
  "The following Lucide icons are derived from the Feather project:\n"+
  "\n"+
  "airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out\n"+
  "\n"+
  "The MIT License (MIT) (for the icons listed above)\n"+
  "\n"+
  "Copyright (c) 2013-present Cole Bemis\n"+
  "\n"+
  "Permission is hereby granted, free of charge, to any person obtaining a copy\n"+
  "of this software and associated documentation files (the \"Software\"), to deal\n"+
  "in the Software without restriction, including without limitation the rights\n"+
  "to use, copy, modify, merge, publish, distribute, sublicense, and/or sell\n"+
  "copies of the Software, and to permit persons to whom the Software is\n"+
  "furnished to do so, subject to the following conditions:\n"+
  "\n"+
  "The above copyright notice and this permission notice shall be included in all\n"+
  "copies or substantial portions of the Software.\n"+
  "\n"+
  "THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\n"+
  "IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\n"+
  "FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\n"+
  "AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\n"+
  "LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\n"+
  "OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\n"+
  "SOFTWARE.\n"+
  "</template></body></html>";
const changes="<h1>Stand 7 · 13. Dezember 2026</h1>\n"+
  "<p>Die Änderungen beziehen sich auf Stand 6 vom 07.12.2026. Die Beispiele zeigen den Zielzustand. Die Prüfungen der App laufen getrennt unter <a href=\"https://github.com/pahlborn/bis-school-app_src/issues/431\">#431</a>.</p>\n"+
  "<h2>Was hat sich geändert?</h2>\n"+
  "<table>\n"+
  "<thead>\n"+
  "<tr>\n"+
  "<th>SG-CR</th>\n"+
  "<th>Bisher</th>\n"+
  "<th>Stand 7</th>\n"+
  "</tr>\n"+
  "</thead>\n"+
  "<tbody><tr>\n"+
  "<td>001</td>\n"+
  "<td>Wiederholter Fokus-Hinweis</td>\n"+
  "<td>Die Übersicht bleibt frei von „Automatisch · Anpassen“. Die Steuerung bleibt auf <a href=\"#seite-4\">Seite 4</a>.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>002</td>\n"+
  "<td>Pfeile rutschen unter die Anzeige</td>\n"+
  "<td>Pfeile sitzen rechts. Beim Aufklappen dreht sich der Pfeil.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>003–006</td>\n"+
  "<td>Einstieg, Fragen, Fehlerhilfe und Hintergrundwissen vermischt</td>\n"+
  "<td><a href=\"#seite-3\">Hilfe</a> mit fünf eigenen Zugängen, Symbolen und Untertiteln. „Mehr erfahren“ öffnet das passende Kapitel im Handbuch. Das Konzept bleibt separat.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>007</td>\n"+
  "<td>Kinderzähler, voreilige Offline-Meldung, technische Fehlernummer</td>\n"+
  "<td><a href=\"#warten\">Warten und Wiederholen</a> mit Zeitgrenzen, Aktionen und Texten in Deutsch und US-Englisch.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>008–010</td>\n"+
  "<td>Schulergebnis, Lernziel und aktueller Stand schwer unterscheidbar</td>\n"+
  "<td>Die <a href=\"#quest\">Quest-Karte</a> zeigt den zeitlichen Ablauf, gleich große Einstufungen, die Quelle der Evaluation und den letzten Übungsstand. Die Tabelle unterscheidet angebotene und aufgerufene Hilfen.</td>\n"+
  "</tr>\n"+
  "</tbody></table>\n"+
  "<h2>Lernverlauf und Übungspause</h2>\n"+
  "<p>Die fünf Beispiele zu Time &amp; Numbers zeigen M bestätigt, später C, wieder M und zwei längere Pausen. Ein bestätigtes Ziel bleibt mit Datum erkennbar. Ein späterer Übungsstand kann davon abweichen. Nach mehr als 21 Tagen ohne Übung in diesem Thema steht der letzte Stand mit Datum im Vordergrund. Der Mond mit Stern begleitet ein bestätigtes Ziel, die Mondsichel ein offenes. Beide sind 16 Pixel groß. Der Text trägt die Aussage auch ohne Symbol.</p>\n"+
  "<p>Das Beispiel verwendet den Vornamen aus dem Profil. Fehlt er, gilt die neutrale Formulierung. Ein nicht aufgerufener Lösungsweg belegt keine selbstständige Lösung. Fehlende Aufzeichnungen dürfen nicht als null Aufrufe erscheinen. Die weiteren Quest-Karten dokumentieren frühere Bedienbeispiele für Vorschau, Freigabe und Übungsblatt. Für die Ergebnisdarstellung ist ausschließlich die neue Karte maßgeblich.</p>\n"+
  "<p>Die Bewertungslogik, die 21-Tage-Regel und die Aufgabenauswahl bleiben unverändert. Eine vollständige Folge von Stufenwechseln und der künftige Umgang mit dauerhaft ruhenden Themen bleiben Fragen für V2.</p>\n"+
  "<p><a href=\"https://github.com/pahlborn/bis-school-app_src/blob/9aa679ca3066716056f2f456633ae12b18dfa884/styleguide-7/AENDERUNGEN.md\">Entwurfsgeschichte E1–E8</a> · <a href=\"https://github.com/pahlborn/bis-school-app_src/tree/bf8c8fd9597af1b99012854121ac4d8debd6bf15/styleguide\">Stand 6</a></p>\n"+
  "\n"+
  "";
const waiting="<h1>SG-CR-007 · Prüfen, Warten und Wiederholen</h1>\n"+
  "<p><strong>Styleguide 7 · Nachtrag 1.0 · 12. Dezember 2026 · Big Quest · BQ-SYNC-001, Phase 2</strong></p>\n"+
  "<p><a href=\"https://github.com/pahlborn/bis-school-app_src/issues/428\">Auftrag #428</a> · <a href=\"https://github.com/pahlborn/bis-school-app_src/issues/424#issuecomment-7651254374\">Befund #424</a> · <a href=\"https://github.com/pahlborn/bis-school-app_src/issues/425#issuecomment-7651823011\">Vorgänge #425</a> · <a href=\"https://github.com/pahlborn/bis-school-app_src/issues/426#issuecomment-7652880692\">Phase 1 #426</a> · <a href=\"https://github.com/pahlborn/bis-school-app_src/pull/427\">Basis-PR #427</a> · <a href=\"https://github.com/pahlborn/bis-school-app_src/blob/ce5c64fdfecead6b7fbb2527548d17b4514781fb/styleguide-7/sg-cr-007/pruefung.md\">Bildvergleich und Prüfungen</a></p>\n"+
  "<h2>Warum sich die Anzeige ändert</h2>\n"+
  "<p>Beim Öffnen konnten vier lokal verfügbare Kinderprofile schon als „4 from 4 loaded“ erscheinen, während noch Einträge aus Pflichtbereichen fehlten. Die Zahl lud dazu ein, den Stand für vollständig zu halten. Auch ein fehlgeschlagener Abruf ließ keine sichere Aussage über die Internetverbindung zu.</p>\n"+
  "<table>\n"+
  "<thead>\n"+
  "<tr>\n"+
  "<th>Ansicht</th>\n"+
  "<th>Bisher</th>\n"+
  "<th>Ab Version 1.0</th>\n"+
  "</tr>\n"+
  "</thead>\n"+
  "<tbody><tr>\n"+
  "<td>Elternstart</td>\n"+
  "<td>Zähler der lokal verfügbaren Profile</td>\n"+
  "<td>Beschriebene Prüfung, nach 300 ms eine Anzeige, nach fünf Sekunden Rückkehrhinweis, Abmelden bleibt verfügbar</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Elternkopf</td>\n"+
  "<td>Relatives Alter des Abgleichs</td>\n"+
  "<td>Uhrzeit der letzten bestätigten Prüfung in der Sitzung oder ausdrücklicher Hinweis auf die ausstehende Bestätigung</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Störung</td>\n"+
  "<td>Allgemeine Meldung mit technischer Kennung</td>\n"+
  "<td>Grund, Hinweis auf möglicherweise ältere lokale Daten und passende Aktion direkt unter dem Kopf</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Wiederholung</td>\n"+
  "<td>Frühere Warnung konnte beim Neustart stehen bleiben</td>\n"+
  "<td>Dieselbe Stelle zeigt sofort den neuen Versuch. Fokus folgt der Tätigkeit und danach der möglichen Aktion</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Hilfe</td>\n"+
  "<td>Technische Codes im Lesetext</td>\n"+
  "<td>Verständliche Überschriften. Ladefehler und zurückgewiesene Einträge bleiben intern getrennt</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Weitere Ansichten</td>\n"+
  "<td>Unterschiedliche Warte- und Bestätigungstexte</td>\n"+
  "<td>Eine Anzeige am betroffenen Ort. Nach der Übergabe übernimmt das Zielsystem</td>\n"+
  "</tr>\n"+
  "</tbody></table>\n"+
  "<p><strong>Die Uhrzeit hat eine begrenzte Aussagekraft.</strong> Sie stammt aus <code>kontoStatus.letzter</code> von Phase 1. Lokal verfügbare Profile, sichtbare Einträge und ein gestarteter Abruf sind keine Abschlussnachweise. Ein Fehler lässt den letzten bestätigten Zeitpunkt bestehen. Noch unbekannte Änderungen anderer Geräte können später eintreffen. Der Kopf und der Hinweis wechseln nach der Bestätigung gemeinsam. Die Darstellung fragt selbst keinen Speicher ab.</p>\n"+
  "<h2>Verhalten und Zugänglichkeit</h2>\n"+
  "<ul>\n"+
  "<li><strong>S</strong> zeigt sofort die Tätigkeit. Unter 300 ms erscheint kein Spinner. Danach gibt es genau eine dezente Anzeige. Mit reduzierter Bewegung bleibt der Text. Nach fünf Sekunden kommt ein nächster Schritt hinzu. Die App wartet keinen Mindestzeitraum ab.</li>\n"+
  "<li><strong>B</strong> zeigt erst ab 300 ms einen Balken mit bekannten Gesamtbytes. Die Messung gilt ausschließlich fürs Lesen der Datei. Ohne Gesamtumfang gilt von Beginn an S. Packen, Prüfsummen und Schreiben erhalten keine erfundene Prozentzahl.</li>\n"+
  "<li><strong>R</strong> ist ein ruhiger Text während des Wartens auf eine Person oder Berechtigung. <strong>H</strong> bleibt im Hintergrund. Zeitgeber, Sichtbarkeitswechsel und die laufende Übung erzeugen keine wiederholten Ansagen.</li>\n"+
  "<li>Beim Elternstart gilt die vorhandene Gesamtfrist von 15 Sekunden je Versuch. Danach ist nur die bereits erlaubte Übersicht bedienbar. Andere Vorgänge beenden die Bewegung nach 15 Sekunden ohne Fortschritt. Eine Rückkehr oder Ergebnisprüfung beendet keine unquittierte Transaktion. Neue Bytes setzen nur die Anzeige des Lesestillstands zurück.</li>\n"+
  "<li>Auf einem neuen Gerät gilt beim Elternstart die lokale Sprachwahl, sonst zunächst Deutsch. Sobald die gespeicherte Kontosprache vorliegt, wechseln Begrüßung, Status und Abmeldeaktion gemeinsam. Die Zeitmessung läuft weiter.</li>\n"+
  "<li>Die Statusregion trägt einen Namen und die Sprache der Meldung. <code>role=&quot;status&quot;</code> meldet höflich, <code>aria-busy</code> steht am betroffenen Ziel. Bei Wiederholung folgt der Fokus dem Status, bei erneutem Fehler der Aktion und bei Erfolg dem Menü. Die Bestätigung erfolgt einmal, spätere Hintergrundprüfungen bleiben still. Prüfung mit Tastatur, 150 % Schrift und reduzierter Bewegung siehe <a href=\"https://github.com/pahlborn/bis-school-app_src/blob/ce5c64fdfecead6b7fbb2527548d17b4514781fb/styleguide-7/sg-cr-007/pruefung.md\">Bildvergleich</a>.</li>\n"+
  "<li>Konto, betroffenes Objekt und noch gültige Ansicht bestimmen, ob eine späte Antwort sichtbar werden darf. QR-Blatt und Familienliste teilen dieselbe Rückzugssperre. Für eine unklare Änderung prüft die App zuerst das Ergebnis. Fehlt der konkrete Nachweis, bleibt die Wiederholung im laufenden Kontext gesperrt. Die Anzeige selbst sendet keine Änderung erneut.</li>\n"+
  "</ul>\n"+
  "<h2>Elterntexte</h2>\n"+
  "<table>\n"+
  "<thead>\n"+
  "<tr>\n"+
  "<th>Anlass</th>\n"+
  "<th>Deutsch</th>\n"+
  "<th>EN-US</th>\n"+
  "</tr>\n"+
  "</thead>\n"+
  "<tbody><tr>\n"+
  "<td>Bestätigt</td>\n"+
  "<td>Zuletzt geprüft um {Zeit}</td>\n"+
  "<td>Last checked at {time}</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Keine Bestätigung</td>\n"+
  "<td>Noch nicht geprüft</td>\n"+
  "<td>Not checked yet</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Frist</td>\n"+
  "<td>Die Prüfung hat zu lange gedauert. <strong>Erneut versuchen</strong></td>\n"+
  "<td>The check took too long. <strong>Try again</strong></td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Fehlender Teil</td>\n"+
  "<td>Ein Teil des Lernstands fehlt noch. <strong>Erneut prüfen</strong></td>\n"+
  "<td>Some progress is still missing. <strong>Check again</strong></td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Dienst</td>\n"+
  "<td>Der Dienst ist vorübergehend nicht verfügbar. Wir versuchen es später erneut.</td>\n"+
  "<td>The service is temporarily unavailable. We’ll try again later.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Keine Verbindung</td>\n"+
  "<td>Keine Verbindung. Prüfen Sie die Internetverbindung. Wir versuchen es später erneut.</td>\n"+
  "<td>No connection. Check your internet connection. We’ll try again later.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Fehlender Zugriff</td>\n"+
  "<td>Der Zugriff fehlt. Bitte lassen Sie die Freigabe in der Familie prüfen.</td>\n"+
  "<td>Access is unavailable. Ask your family to check sharing.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Anmeldung</td>\n"+
  "<td>Bitte melden Sie sich erneut an.</td>\n"+
  "<td>Please sign in again.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Abruflimit</td>\n"+
  "<td>Wir versuchen es ab {Zeit} erneut.</td>\n"+
  "<td>We’ll try again after {time}.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Versand ausstehend</td>\n"+
  "<td>Auf diesem Gerät gespeichert. Wir versuchen es später erneut.</td>\n"+
  "<td>Saved on this device. We’ll try again later.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Einschränkung</td>\n"+
  "<td>Die Anzeige auf diesem Gerät kann älter sein.</td>\n"+
  "<td>This device may show older progress.</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Hilfe</td>\n"+
  "<td>Meldungen und Lösungen · Problem melden</td>\n"+
  "<td>Messages and solutions · Report a problem</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>Unklare Bestätigung</td>\n"+
  "<td>Ergebnis prüfen</td>\n"+
  "<td>Check result</td>\n"+
  "</tr>\n"+
  "</tbody></table>\n"+
  "<p>„Problem melden“ ist bei konfiguriertem Mailziel verfügbar. Vor jeder Übergabe gilt die Elternbestätigung. Ohne Ziel verweist die Hilfe an die Administration. Die internen Kennungen <code>BQ-3001</code> für die unvollständige Prüfung und <code>BQ-3002</code> für zurückgewiesene Einträge bleiben als getrennte Ziele erhalten.</p>\n"+
  "<h2>Vorgänge und Grenzen</h2>\n"+
  "<p>Die Tabelle deckt die sieben priorisierten und die 15 weiteren Zeilen aus #425 ab. Die letzte Spalte benennt den Prüfbereich und die Grenze der Webansicht. Die angegebenen Testgruppen sind in der <a href=\"https://github.com/pahlborn/bis-school-app_src/blob/ce5c64fdfecead6b7fbb2527548d17b4514781fb/styleguide-7/sg-cr-007/pruefung.md#testgruppen\">Prüfübersicht</a> verlinkt. S, B, R und H beschreiben die Darstellung. Die Fachlogik bleibt beim jeweiligen Vorgang.</p>\n"+
  "<table>\n"+
  "<thead>\n"+
  "<tr>\n"+
  "<th>P0</th>\n"+
  "<th>DE / EN-US</th>\n"+
  "<th>Bedienung, Fehler und Rückkehr</th>\n"+
  "<th>Prüfung und Grenze</th>\n"+
  "</tr>\n"+
  "</thead>\n"+
  "<tbody><tr>\n"+
  "<td>1 · App-Start S</td>\n"+
  "<td>Big Quest startet … / Starting Big Quest…</td>\n"+
  "<td>Bis zur Übergabe an die bedienbare App. Bei ausbleibender Bereitschaft „Erneut öffnen / Open again“ ohne Neuladeschleife</td>\n"+
  "<td>Zeitverhalten und Webstart. Die native Hülle vor Ausführung des Skripts ist separat zu prüfen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>2 · Anmeldung S</td>\n"+
  "<td>Anmeldung wird geprüft … / Checking sign-in…</td>\n"+
  "<td>Felder behalten, Absenden sperren, Zurück zulassen. Fehlgeschlagene Prüfung erneut starten. Späte Ergebnisse verwerfen</td>\n"+
  "<td>Konten und Anmeldung. Schlüsselablage auf echten Geräten offen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>3 · Elternstart S</td>\n"+
  "<td>Wir prüfen den Lernstand Ihrer Kinder … / Checking your children’s progress…</td>\n"+
  "<td>Abmelden möglich. Ab fünf Sekunden „Sie können sich abmelden und später zurückkehren. / You can sign out and come back later.“ Nach Frist eingeschränkte Übersicht</td>\n"+
  "<td>Abgleich und Bildvergleich, einschließlich Frist, fehlendem Bereich und unbestätigtem Abschluss. Keine Aussage über noch unsichtbare Quellenänderungen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>4 · Neuversuch S</td>\n"+
  "<td>Wir prüfen den Lernstand erneut … / Checking progress again…</td>\n"+
  "<td>Alte Warnung sofort ersetzen. Laufende Prüfung ohne zweiten Start, bei Abrufsperre Uhrzeit abwarten</td>\n"+
  "<td>Abgleich und Tastatur. Keine neue Fristart</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>5 · Rückkehr, Timer, neue Einträge H/S</td>\n"+
  "<td>Änderungen werden abgeglichen … / Syncing changes…</td>\n"+
  "<td>Automatisch still nachholen, bei ausdrücklich sichtbarer Prüfung Status am Auslöser. Offene Änderungen behalten</td>\n"+
  "<td>Abgleich, Rückkehr und Zeitverhalten. Hintergrundausführung des Betriebssystems bleibt offen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>6 · Kinderstart S/R</td>\n"+
  "<td>Wir prüfen, ob du starten kannst … / Checking if you can start…</td>\n"+
  "<td>Bestehenden lokalen Einstieg respektieren. Bei offener Aufnahme „Bitte einen Erwachsenen, Big Quest zu öffnen. / Ask a grown-up to open Big Quest.“ Nach drei automatischen Prüfungen „Noch mal prüfen / Check again“, Zurück bleibt möglich</td>\n"+
  "<td>Konten und Einladungen. Fünf-Sekunden-Takt unverändert, regulärer Abgleich bleibt aktiv</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>7 · Antwort H</td>\n"+
  "<td>Deine Antwort wird gespeichert … / Saving your answer…</td>\n"+
  "<td>Bei lokalen Schreibfehlern bleibt je Kind ein gemeinsamer Hinweis verfügbar, auch nach einem Wechsel innerhalb der offenen Seite. Für jede Antwort wird die ursprüngliche Ereignis-ID geprüft. „Noch mal speichern / Try saving again“ ohne zweite Bewertung</td>\n"+
  "<td>Lokale Gegenprobe mit simuliertem Speicherfehler. Eine endgültig verweigerte lokale Speicherung überlebt keinen Seitenverlust</td>\n"+
  "</tr>\n"+
  "</tbody></table>\n"+
  "<table>\n"+
  "<thead>\n"+
  "<tr>\n"+
  "<th>P1</th>\n"+
  "<th>DE / EN-US</th>\n"+
  "<th>Bedienung, Fehler und Rückkehr</th>\n"+
  "<th>Prüfung und Grenze</th>\n"+
  "</tr>\n"+
  "</thead>\n"+
  "<tbody><tr>\n"+
  "<td>1 · QR oder Link S</td>\n"+
  "<td>Einladung wird geprüft … / Checking invitation…</td>\n"+
  "<td>Abbrechen, bei Kamerafehler Link einfügen, bei Ablauf neu einladen</td>\n"+
  "<td>Einladungen. Reale Kamera und Betriebssystemdialog offen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>2 · Erster Zugang oder Wiederherstellung S</td>\n"+
  "<td>Zugang wird eingerichtet … / Setting up access…</td>\n"+
  "<td>Einmal absenden. Bei unklarer Antwort über die Anmeldung prüfen, Code nur nach Erfolg</td>\n"+
  "<td>Anmeldung und Wiederherstellung. Nativer Passwortspeicher offen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>3 · Einladung erstellen S</td>\n"+
  "<td>Einladung wird erstellt … / Creating invitation…</td>\n"+
  "<td>Vor- und Nachprüfung. QR erst nach Bestätigung derselben ID. Bei fehlender Quittung zuerst prüfen</td>\n"+
  "<td>Einladungen und unterbrochene Nachprüfung. Unbekannte Quittungen nach einem Neustart siehe unten</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>4 · QR sichtbar R</td>\n"+
  "<td>Antwort steht noch aus. / Waiting for a response.</td>\n"+
  "<td>Bei sichtbarem Blatt alle vier Sekunden prüfen, schließen oder zurückziehen. Bei Ablauf neue Einladung</td>\n"+
  "<td>Beide Rückzugswege im Browser. Kein physischer Scan mit zweitem Gerät</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>5 · Profil R</td>\n"+
  "<td>Profil wird geprüft … / Checking your profile…</td>\n"+
  "<td>Eingabe im berechtigten Kontext erhalten. Speichern bis zur Schreibberechtigung sperren</td>\n"+
  "<td>Profil und Rechte. Keine Umgehung des Geräteentzugs</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>6 · Gerät oder Zugang S</td>\n"+
  "<td>Zugang wird aktualisiert … / Updating access…</td>\n"+
  "<td>Keine zweite Änderung. Code sichern, offene Verteilung weiter abgleichen</td>\n"+
  "<td>Konten und Schlüsselwechsel. Reale Schlüsselverteilung über Geräte offen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>7 · Löschen S</td>\n"+
  "<td>Löschung läuft … / Deleting data…</td>\n"+
  "<td>Vor Start abbrechbar. Laufenden Abgleich abwarten, Ziel erneut prüfen, bei ungewisser Quittung gesperrt halten</td>\n"+
  "<td>Familienfassung und Kontowechsel. Kein automatischer Neustart teilweise quittierter Löschungen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>8 · Export S</td>\n"+
  "<td>Export wird vorbereitet … / Preparing export…</td>\n"+
  "<td>Bei unvollständigem Pflichtumfang auf die erneute Prüfung verweisen. Nur bestätigten Stand übergeben</td>\n"+
  "<td>Familienfassung. Speichern am externen Ziel bleibt dort zu bestätigen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>9 · Sicherung S</td>\n"+
  "<td>Sicherung wird erstellt … / Creating backup…</td>\n"+
  "<td>Daten und Audio ohne belastbaren Gesamtumfang packen. Vor Übergabe abbrechbar. Bei Fehler Speicherplatz prüfen</td>\n"+
  "<td>Sicherung und Audio. Reales Teilen und Dateisystem offen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>10 · Datei B/S, Wiederherstellung und Rücknahme S</td>\n"+
  "<td>Datei wird geprüft … / Checking file… · Daten werden wiederhergestellt … / Restoring data…</td>\n"+
  "<td>Dateigröße nur beim Lesen verwenden, Kind und Integrität prüfen, erst nach Bestätigung schreiben. Konkurrierende Aktionen sperren. Rücknahme nur mit gesichertem Vorzustand</td>\n"+
  "<td>Sicherung, Bytefortschritt und Rücknahme. Bei fehlgeschlagener Audio-Rücksetzung Sicherung aufbewahren</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>11 · Toddle S</td>\n"+
  "<td>Text wird vorbereitet … / Preparing text…</td>\n"+
  "<td>Zuordnung zum Kind prüfen, abbrechen oder von Hand erfassen</td>\n"+
  "<td>Simulierte Übergabe. Importblatt und Textgewinnung der nativen Hülle offen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>12 · Auswertung S</td>\n"+
  "<td>Entwurf wird erstellt … / Creating draft…</td>\n"+
  "<td>Zustimmung vor Versand. Bei Abbruch oder Stillstand zum lokalen Entwurf, keine automatische Neueinreichung. Speichern und Abgleich getrennt</td>\n"+
  "<td>Simulierte Brücke mit verspäteter Antwort. Kein Versand an einen externen Dienst</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>13 · Übungsblatt S</td>\n"+
  "<td>Blatt wird vorbereitet … / Preparing worksheet…</td>\n"+
  "<td>Vor Übergabe schließen, bei Fehler erneut erstellen oder drucken. Teilen aus dem Elternbereich nach Bestätigung</td>\n"+
  "<td>PDF-Erzeugung und Ausgabe im Browser. Natives Teilen und Drucken offen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>14 · Aufnahme S/R/S</td>\n"+
  "<td>Mikrofon wird vorbereitet … / Getting the microphone ready… · Aufnahme wird gespeichert … / Saving recording…</td>\n"+
  "<td>Dauer und Stopp während der Aufnahme. Ohne Mikrofon weiterlesen. Bei Speicherfehler vor erneutem Sichern dieselbe Aufnahme prüfen</td>\n"+
  "<td>Verspätete Freigabe simuliert. Reales Mikrofon, Unterbrechungen und Gerätespeicher offen</td>\n"+
  "</tr>\n"+
  "<tr>\n"+
  "<td>15 · Web-Update H/S</td>\n"+
  "<td>Big Quest wird aktualisiert … / Updating Big Quest…</td>\n"+
  "<td>Prüfung im Hintergrund. Wechsel nur im sicheren Moment, nie in der Runde. Keine Wiederholungsschleife</td>\n"+
  "<td>Versions- und Rundentests. Nach Navigation übernimmt die neue Seite, native Aktualisierung offen</td>\n"+
  "</tr>\n"+
  "</tbody></table>\n"+
  "<h2>Abgrenzung und Änderungsprotokoll</h2>\n"+
  "<ul>\n"+
  "<li><strong>1.0 · 12.12.2026</strong> · Erstfassung zu #428. Elternstart und Hilfe, gemeinsame Rückmeldung für sichtbare Arbeit, Schutz gegen verspätete Ergebnisse sowie Sprach- und Tastaturkorrekturen nach Prüfung durch Argus und Sentinel.</li>\n"+
  "<li>Die Nachprüfung derselben Fassung umfasst den Sprachwechsel beim ersten Abgleich, die Aufnahme mit gewählter Sprache, den Fokus bei abgebrochener PDF-Freigabe und den Erhalt der geprüften Dateivorschau. Dateifehler und das Ergebnis der Rücknahme bleiben bei einem Hintergrundabgleich im selben berechtigten Kontext sichtbar. Auch der Sicherungshinweis in der Übersicht besitzt eine eigene Statuszeile.</li>\n"+
  "<li>Die Darstellung ändert weder Aufgabenauswahl noch Bewertung, Rollen, Offline-Rechte, Speicherformat oder fachliche Fristen. Stand 6 und der eigenständige Quest-Karten-Entwurf bleiben unberührt.</li>\n"+
  "<li>Die Sperre einer unklaren Änderung gilt in der laufenden Webansicht. Ein belastbarer Nachweis über Seitenneustarts und Geräte hinweg würde eine fachliche Entscheidung über dauerhaft gespeicherte Auftragskennungen und Quittungen erfordern. Ohne Beleg keine automatische Wiederholung. Eine solche Erweiterung gehört in einen eigenen Auftrag.</li>\n"+
  "<li>Eine native, durchgehende Vorgangskennung für Hülle und Webansicht, reale VoiceOver-Ausgabe sowie echte Geräte und externe Übergaben bleiben gesondert zu prüfen. Die unabhängige Phase 3 ist offen.</li>\n"+
  "</ul>\n"+
  "\n"+
  "";
const intro=`<section class="bq-card bq-stack s7"><h2>Neu in Stand 7</h2>
<p>Wie passen das Urteil der Schule und der letzte Übungsstand zusammen? Fünf Beispiele zeigen Mias Lernverlauf.</p>
<nav class="bq-actions"><a class="bq-button bq-button--primary" href="#quest">Lernverlauf ansehen</a>
<a href="#seite-3">Hilfe</a><a href="#warten">Warteanzeigen</a><a href="#aenderungen">Änderungsprotokoll</a></nav></section>`;
const wrap=body=>'<section class="s7 bq-stack"><nav class="bq-actions"><a href="#home">‹ Stand 7</a><a href="#seite-2">Fachansicht</a><a href="#seite-3">Hilfe</a></nav>'+body+'</section>';
const manual=[
 ['practice-focus','Steuerung und Übungsstand','Unter „Evaluations & Aufgabensteuerung“ sehen Sie, welche Themen Big Quest auswählt. Öffnen Sie in der Übersicht ein Fach und dann eine Quest. Die Evaluation zeigt, was die Schule zu einem bestimmten Zeitpunkt eingeschätzt hat. Der Übungsstand beruht auf den ersten Antworten bei Aufgaben auf Klassenniveau. Ein früher bestätigtes Ziel bleibt im Verlauf sichtbar.','Lernverlauf ansehen','quest'],
 ['rewards','Belohnungen','Sterne zeigen, was beim Üben zusammenkommt. Abzeichen erinnern an besondere Erfolge. Im Wissensbaum erkennt Mia, welche Themen sie bereits geübt hat. Ein Titel beschreibt den Fortschritt über mehrere Quests hinweg.','Abzeichen ansehen','seite-12'],
 ['evaluations','Evaluations','Öffnen Sie „Evaluations“, wählen Sie die passende Bewertung und prüfen Sie Datum, Fach, Thema und Wortlaut. Die Zuordnung zum Thema verbindet die Rückmeldung der Schule mit den Übungen. Ein neuer Übungsstand ändert die Evaluation der Schule nicht.','Evaluations ansehen','seite-5'],
 ['data','Daten und Sicherheit','„Zuletzt geprüft“ nennt die letzte bestätigte Prüfung in dieser Sitzung. Wenn ein Teil fehlt, kann der sichtbare Stand älter sein. Versuchen Sie die Prüfung erneut. Eine Sicherung erstellen Sie in den Einstellungen unter „Sicherung & Daten“. Prüfen Sie vor dem Zurückspielen, für welches Profil die Datei bestimmt ist.','Sicherung ansehen','seite-11']
];
function handbook(){
 const key=new URLSearchParams(location.hash.split('?')[1]).get('kapitel');
 const [id,title,body,label,to]=manual.find(x=>x[0]===key)||manual[0];
 return wrap('<h1>📖 Anwenderhandbuch</h1><nav class="bq-actions">'+manual.map(([k,t])=>'<a '+(id===k?'aria-current="page"':'')+' href="#handbuch?kapitel='+k+'">'+t+'</a>').join('')+'</nav><article class="bq-card bq-stack"><h2>'+title+'</h2><p>'+body+'</p><a href="#'+to+'">'+label+' ›</a></article><a href="#seite-3?bereich=handbuch">‹ Zurück zur Kapitelauswahl</a>');
}
const wait=error=>'<div class="bq-card s7" data-wait="'+(error?'error':'loading')+'"></div>';
const views={handbuch:handbook,quest:()=>wrap('<div data-quest-seven></div>'),aenderungen:()=>wrap(changes),warten:()=>wrap('<h2>Beispiel für einen Neuversuch</h2>'+wait(true)+waiting)};
function run(box,error){
 box.innerHTML='<div tabindex="-1" lang="de" role="status" aria-label="Prüfung des Lernstands"></div><div class="bq-actions"></div>';
 const [status,actions]=box.children;
 function start(){
  actions.replaceChildren();
  status.textContent='Der Lernstand wird geprüft …';
  actions.setAttribute('aria-busy','true');
  const later=(ms,fn)=>setTimeout(()=>{if(box.isConnected)fn()},ms);
  later(300,()=>status.insertAdjacentHTML('afterbegin','<span aria-hidden="true" class="s7-spin"></span>'));
  later(5000,()=>status.append(' Sie können später zurückkehren.'));
  later(15000,fail);
 }
 function fail(){
  actions.setAttribute('aria-busy','false');
  status.textContent='Die Prüfung hat zu lange gedauert. Der angezeigte Stand kann älter sein.';
  actions.innerHTML='<button class="bq-button bq-button--secondary">Erneut versuchen</button><a href="#seite-3?bereich=meldungen">Meldungen und Lösungen ›</a>';
  actions.firstChild.onclick=()=>{start();status.focus()};
  if(document.activeElement===status)actions.firstChild.focus();
 }
 error?fail():start();
}
function sync(lang){
 document.querySelectorAll('iframe[data-seven]').forEach(f=>f.contentWindow?.updateCard?.(lang,document.documentElement.dataset.theme));
}
new MutationObserver(()=>sync()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
function mount(main,query,lang){
 main.querySelectorAll('[data-quest-seven]').forEach(host=>{
  const frame=document.createElement('iframe');
  frame.title='Time & Numbers · Lernverlauf';
  frame.dataset.seven='';
  frame.onload=()=>sync(lang);
  frame.srcdoc=cardDocument;
  host.append(frame);
 });
 main.querySelectorAll('[data-wait]').forEach(box=>run(box,box.dataset.wait==='error'));
 const section=new URLSearchParams(query).get('bereich');
 const item=document.getElementById(section);
 if(item?.matches('[data-bq-page="3"] > details')){item.open=true;requestAnimationFrame(()=>item.scrollIntoView())}
}
return {intro,views,mount,sync,wait};
})();
