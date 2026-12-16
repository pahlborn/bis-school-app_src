// Isolated visual fixture. Input projections are synthetic. Does not verify scoring, permissions or sync.
window.nova457=(v,lang)=>{
 const active=v==='practice',first=v==='first',open=active||v==='none', date=active?'2026-12-14':'2026-09-12', rank=first?'Explorer':'Investigator'
 const store={get:(key,fallback)=>key==="ev"&&active?{wordprob:Array.from({length:4},()=>["2026-12-12",2,1,true])}:fallback}
 const closed={quest:'round',by:'app',at:'2026-12-13'}
 const dayKey=()=>'2026-12-16',PL=()=>lang,playerName=()=>'Mia',viewerGrant=()=>null,isTeacher=()=>false,
 questsIn=s=>s.items.filter(k=>k!=='combos'),focusTopics=()=>[],classTopics=()=>[],standOf=k=>({round:'M',units:'E',numbers:'M',wordprob:'C'}[k]),
 schoolData=()=>({tasks:[]}),focusManualMode=()=>false,gapQuests=s=>s==='M-N3'?['round']:['wordprob'],gapVisibleClosures=d=>d.closed,gapData=()=>({closed:active?{'M-N3':closed}:{}}),
 activeGap=()=>open?{s:'M-N4',quests:['wordprob'],st:'C',day:'2026-09-01'}:null,
 parentGoalProof=k=>active&&k==='round'?{s:'M-N3',held:true,r:{day:'2026-09-10'},v:{held:{day:closed.at}},closed}:k==='wordprob'?{s:'M-N4',r:{day:'2026-09-01'},v:{uncertain:!active}}:null,
 gapProgress=()=>({k:'wordprob',right:2,frac:4/6}),rankProgress=()=>({secure:first?0:3,subjects:first?0:1,extending:first?0:1}),
 glanceNow=()=>({rank,closed:active?['M-N3']:[],b:active?2:0,at:dayKey()}),
 glanceBase=()=>({rank,first,closed:[],b:0,idea:0,at:'2026-12-10'})
 /*CARD*/
 const topics=first?[]:[{k:'round',day:date,first:true},{k:'units',day:active?'2026-12-13':'2026-09-11',first:true}]
 glanceActivity=()=>({count:active?3:0,last:first?undefined:date,topics,partial:false,pending:false,unclear:false})
 document.body.classList.remove('bq-child-page')
 for(const e of document.querySelectorAll('.screen'))e.hidden=e.id!=='about'
 document.querySelector('#aboutBody').innerHTML=glanceHTML()
}
