"""Apply only the N01 delta to #469's verified local composition. Run at #462 root."""
from difflib import SequenceMatcher
from hashlib import sha256
from pathlib import Path
from subprocess import check_output
import sys

old = check_output(["git", "show", "0424d0ea4ae18db1bcba8e50ac3ef53762384f34:index.html"]).decode().splitlines(True)
candidate = Path("index.html").read_bytes()
assert sha256(candidate).hexdigest() == "41157b3ee2311e964b467ea693c3ed79174ef81fa688a98f6097c4de4167d598"
new = candidate.decode().splitlines(True)
joined = Path(sys.argv[1]).read_bytes()
assert sha256(joined).hexdigest() == "16d56549bd15d9752be5426b74ca1a1199ef913a4cdc4804f12399d3a84880d6"
joined = joined.decode()
for op, start, end, a, b in SequenceMatcher(None, old, new, autojunk=False).get_opcodes():
    if op == "equal":
        continue
    before, after = "".join(old[start:end]), "".join(new[a:b])
    if op == "insert":
        if start == 5286:
            # One existing learning-scope check in #469, with the same back link.
            assert "grant=viewerGrant()" in after and "scope.includes('learning')" in after
            assert joined.count("if(grant&&!grant.scope.includes('learning'))return back;") == 1
            continue
        before = old[start]
        after += before
    assert joined.count(before) == 1, (start, before[:48])
    joined = joined.replace(before, after)
sys.stdout.buffer.write(joined.encode())
