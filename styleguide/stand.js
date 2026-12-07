/* Eine Quelle für den Styleguide-Rahmen. Keine App-Inhalte. */
window.bqStyleguideStand=(()=>{
  const delivery=5;
  const date='07.12.2026';
  const appVersion='0.165.2';
  const types=Object.freeze({
    planned:Object.freeze({label:'Geplant · noch nicht vollständig in der App',badge:'focus-learning'}),
    unreviewed:Object.freeze({label:'Noch nicht mit der App abgeglichen',badge:'not-practiced'}),
    implemented:Object.freeze({label:'In der App umgesetzt · V',badge:'secure'})
  });
  // Erst nach Claudes Bestätigung: Seite N auf {state:'implemented',version:'…'} setzen.
  const planned=Object.freeze({state:'planned'}),unreviewed=Object.freeze({state:'unreviewed'});
  const pages=Object.freeze({
    1:planned,
    2:planned,
    3:planned,
    4:planned,
    5:planned,
    6:planned,
    7:planned,
    8:planned,
    9:planned,
    10:planned,
    11:planned,
    12:unreviewed,
    13:unreviewed,
    14:planned,
    15:unreviewed,
    16:planned,
    17:planned,
    18:planned,
    19:planned,
    20:planned
  });
  function pageStatus(n){
    const page=pages[n],type=types[page.state];
    if(page.state==='implemented'&&!page.version)throw new Error('Bestätigte App-Version fehlt für Seite '+n);
    return {label:type.label+(page.state==='implemented'?' '+page.version:''),badge:type.badge};
  }
  return Object.freeze({delivery,date,appVersion,pages,types,pageStatus,
    line:'Styleguide Stand '+delivery+' · '+date+' · Grundlage App '+appVersion});
})();
