"""Vergleiche ausgewählte unveränderte Quellabschnitte lokal gegen #475."""
from hashlib import sha256
from pathlib import Path
from subprocess import check_output

basis = '3967a661cf022ccc6b5e02f78a620fac4f1bfd63'

def original(pfad):
    return check_output(['git', 'show', basis + ':' + pfad])

def pruefen(name, alt, neu):
    assert alt and alt == neu, name
    print(name, len(neu), sha256(neu).hexdigest())

alt = original('index.html').decode()
neu = Path('index.html').read_text()
print("Gleiche Abschnitte in", basis, "und", sha256(neu.encode()).hexdigest())
print("Name, Bytes, SHA-256")
for modul in ['parent-loading', 'abgleich', 'anmeldung','github', 'einladung','geraeteabgleich']:
    pfad = 'src/module/' + modul + '.mjs'
    pruefen(pfad, original(pfad), Path(pfad).read_bytes())
for name, beginn, ende in [
    ('Taktparameter', 'const KONTO_TAKT_MS=', 'const kontoGesehen='),
    ('Kontowechsel, Sperren und Start bis Registrierung Abschluss', 'function kontoKontextEnde(){', 'p.then(done,done);'),
    ('Transport und Abschluss samt Zeitpunkt', 'function kontoFehlerklasse(result){', 'const notice=$(\'[data-parent-load-notice]\');'),
    ('Bündelung und Timer', 'function kontoNeuEintrag(){', 'function kontoEinladungen(){'),
    ('Elternstart bis zur Darstellung der Bestätigung', 'function kontoElternStart(user,weiter){', 'const confirmation=$(\'#parentConfirmed\');'),
]:
    def ausschnitt(code):
        start = code.index(beginn)
        return code[start:code.index(ende, start)+len(ende)].encode()
    pruefen(name,ausschnitt(alt),ausschnitt(neu))
