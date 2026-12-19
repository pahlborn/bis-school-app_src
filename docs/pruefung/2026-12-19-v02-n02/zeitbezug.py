from datetime import datetime, timezone
from pathlib import Path
import json

root = Path(__file__).resolve().parent.parent / '2026-12-18-v02-n01' / 'nB'
cases = {
    'ok':(2,'bestaetigt',-166), 'offline':(3,'teilweise',450),
    'recovered':(4,'bestaetigt',-613), 'both':(5,'teilweise',356),
    'wait':(5,'laeuft',1233), 'final':(6,'bestaetigt',-413),
}
for language in ('de', 'en'):
    print(language.upper(), 'UTC · Start / zuletzt bestätigt')
    records = {case:json.loads((root/f'{language}{case}.json').read_text()) for case in cases}
    for case,(seq,status,de_delta) in cases.items():
        row = records[case]
        assert row['seq']==seq and row['stand']==status and row['same'] and row['child']==0
        delta = row['attempt']-row['last']
        if language=='de':
            assert delta==de_delta
        if status=='bestaetigt':
            assert delta<=0
        else:
            assert delta>0
        if case in ('both','wait','final'):
            assert row['last']==records['recovered']['last'] if case!='final' else row['attempt']==records['wait']['attempt']
        time=lambda ms: datetime.fromtimestamp(ms/1000,timezone.utc).isoformat(timespec='milliseconds')
        print(case,seq,status,time(row['attempt']),time(row['last']),delta,row['reported'])
    assert records['both']['reported']==records['wait']['reported']==['entschluesseln']
    assert records['final']['reported']==[]
print('12/12 Quellenfälle geprüft. Fixtures aus V02-N01, keine neuen Laufmessungen.')
