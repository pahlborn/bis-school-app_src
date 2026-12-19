for(const [id,day] of [['A1','2026-12-10'],['A2','2026-11-25'],['A3','2026-11-24']]){
  test('F-018 N01 Z06-'+id+' · Früherer Stand und spätere Evaluation',()=>{
    const {a,views}=inspect('C','111111',()=>day,'2026-12-12');
    assert.equal(a.old,id==='A3');
    for(const {lang,history,rows} of views){
      console.log(id,lang,history.replace(/<[^>]*>/g,' ').replace(/\s+/g,' '));
    }
    for(const {rows} of views)assert.deepEqual(rows,[a.old?'last':'prior','school']);
  });
}
