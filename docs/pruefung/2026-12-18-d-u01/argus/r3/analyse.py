import json
from pathlib import Path
out=Path(__file__).parent
for name in ('base','grant','status'):
    rows=[json.loads(line) for line in (out/(name+'.jsonl')).read_text().splitlines()]
    assert rows[-1]['errors']==0 and not any('failure' in row for row in rows)
    def one(case, label):
        found=[(i,r) for i,r in enumerate(rows,1) if r.get('scenario')==case and r.get('label')==label]
        assert len(found)==1
        return found[0]
    print(name,rows[0]['candidate'],rows[0]['utc'],rows[-1]['utc'])
    for case in ('expiry','revocation'):
        start,held=one(case,'pressed')
        _,denied=one(case,'expired' if case=='expiry' else 'revoked')
        _,after=one(case,'released')
        _,nextPress=one(case+'-fresh','pressed')
        stop,fresh=one(case+'-fresh','released')
        for r in (held,denied,after,nextPress,fresh):
            assert r['kUi'] and r['role']=='teacher' and r['teacher'] and r['known']
            assert r['stand']=='bestaetigt' and not r['pending'] and not r['busy'] and not r['err'] and r['last']==held['last']>0
            assert not r['dataActions']
        assert held['access'] and held['grant'] and held['glance'] and held['routeExact'] and held['menu']
        assert denied['routeExact'] and not denied['access'] and denied['revoked']==(case=='revocation')
        assert not after['menu'] and not after['access'] and not fresh['access'] and not fresh['menu']
        assert held['focus']==nextPress['focus']=='kMeinProfil' and nextPress['menu']
        assert nextPress['entries']==after['entries']
        drift=after['entries']-held['entries']
        delta=fresh['entries']-after['entries']
        assert drift==(name=='base') and delta==(name!='grant')
        assert after['glance']==(name=='grant') and after['unavailable']==(name!='grant')
        if name!='grant':
            assert after['routeWarning'] and not after['profilePage']
            assert fresh['profilePage'] and not fresh['routeWarning'] and fresh['path']==held['profile']
        else:
            assert fresh['routeExact'] and not fresh['sameKey'] and fresh['glance']
        if name=='status':
            assert after['focus']=='pRouteUnavailable' and after['routeExact'] and after['sameKey']
        print('rows',start,stop,case,'held UTC day',held['day'],'last',held['last'],'history old/new',drift,delta,'unavailable/glance',after['unavailable'],after['glance'],'fresh',fresh['path'])
    if name=='status':
        for mode in ('status','header','redraw','transport'):
            case='expired-no-click-'+mode
            start,initial=one(case,'authorised')
            _,expired=one(case,'expired-before-update')
            _,after=one(case,'expired-after-update')
            stop,nextChoice=one(case+'-fresh','released')
            assert initial['access'] and initial['routeExact'] and initial['glance']
            assert not expired['access'] and expired['routeExact'] and expired['glance']
            assert after['unavailable'] and not after['access'] and after['routeWarning'] and after['routeExact'] and not after['glance'] and not after['menu'] and after['entries']==initial['entries']
            assert after['focus']=='pRouteUnavailable' and nextChoice['profilePage'] and nextChoice['path']==initial['profile']
            assert nextChoice['entries']==after['entries']+1
            print('rows',start,stop,mode,'prior menu',initial['menu'],'first update denies, new profile reached')
