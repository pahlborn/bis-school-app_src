"""Produktdateien nur lesen. Prüft den CSS-Vorschlag in beiden historischen Vorlagen im Speicher."""
from hashlib import sha256
from pathlib import Path
from subprocess import run
from sys import argv
from json import dumps
delta=Path(__file__).with_name('R07.25-T01.patch')
folder=Path(argv[1])
target=Path(argv[2])
def digest(data):
    return sha256(data).hexdigest()
pins={'25':'cee0efeb46493cffb9c1d109c37dc63bf59f9b0f6cf54a30acb8c29ba7d61e03','27':'6b13523f6f49248b1c32a4f2fcfedb547f88da43746a95ce5ae55fd65a9b6390'}
def apply(path,reverse=False):
    return run(['patch','-s','--batch','--fuzz=0','-R' if reverse else '-N','-o','-',str(path)],input=delta.read_bytes(),capture_output=True,check=True).stdout
assert not target.exists()
guide=[]
report={'patch':digest(delta.read_bytes()),'source':{}}
for v,wanted in pins.items():
    path=folder/('R07.'+v+'.html')
    text=path.read_bytes()
    assert digest(text)==wanted
    data=apply(path)
    added=[l[1:] for l in delta.read_bytes().splitlines(True) if l.startswith(b'+  "')]
    assert len(added)==2 and data.replace(b''.join(added),b'')==text
    css=next(x for x in text.splitlines() if b'.support077 .places079' in x)
    renderer=next(x for x in text.splitlines() if b'places079' in x and b'diagram079' in x and x!=css)
    guide.append([digest(css),digest(renderer)])
    report['source'][v]={'html':digest(text),'cssLine':digest(css),'rendererLine':digest(renderer),'result':digest(data)}
    if v=='25':
        assert digest(data)=='45aec75e0883f4816240aaa3c47e4613cdbdab60a946c992925fcef8a337809f'
        target.write_bytes(data)
        assert apply(target,True)==text
assert guide[0]==guide[1]
print(dumps(report,indent=2))
