"""Print the F01 + #462 test composition. Run from this PR's root. No Git writes."""
from difflib import SequenceMatcher
from hashlib import sha256
from pathlib import Path
from subprocess import check_output
import sys

def source(commit):
    return check_output(["git", "show", commit + ":index.html"]).decode()

base = source("793b95c5291056023b617595c33992253082731e").splitlines(True)
candidate = Path("index.html").read_bytes()
assert sha256(candidate).hexdigest() == "800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29"
after = candidate.decode().splitlines(True)
joined = source("0424d0ea4ae18db1bcba8e50ac3ef53762384f34")

def change(old, new):
    global joined
    assert joined.count(old) == 1, old[:64]
    joined = joined.replace(old, new)

for op, start, end, a, b in SequenceMatcher(None, base, after, autojunk=False).get_opcodes():
    if op == "equal":
        continue
    old, new = "".join(base[start:end]), "".join(after[a:b])
    if op == "insert":
        change(base[start-1], base[start-1] + new)
    elif start + 1 == 629:
        # The stand-7 labeled-detail layout isn't present in the new history.
        assert ".pquest>.bq-labeled-detail" in old and old not in joined
    elif start + 1 == 5143:
        # Use the topic summary once, preserving #462 language and subtitle.
        head = next(line for line in joined.splitlines(True) if 'id="parent-quest-${k}"' in line)
        lang = head[head.index(' lang='):head.index(' data-parent-quest=')]
        change(head, new.replace(' data-parent-quest=', lang+' data-parent-quest=')
               .replace("esc(qInfo(k,0))", "esc(subtitle)"))
    elif start + 1 == 5145:
        # Close only the additional inner wrapper after the unchanged footer.
        close = "'Practice sheet'}</button>`}</div></div></details>`;}).join('');"
        change(close, close.replace('</details>', '</div></details>'))
    else:
        change(old, new)

# #462 styles belong to the nested journey surface. The shared title is now in the row.
change('#aboutBody .pquest[open]{display:block;padding:clamp',
       '#aboutBody .pquest[open]>.pquest-body{display:block;padding:clamp')
change('#aboutBody .pquest[open]>summary{margin:0 0 22px;',
       '#aboutBody .pquest[open] .phead{margin:0 0 22px;')
for prefix in ['font:', 'font-size:']:
    change('#aboutBody .pquest[open] .pqn{'+prefix, '#aboutBody .pquest[open] .phead .pqn{'+prefix)
assert sha256(joined.encode()).hexdigest() == "16d56549bd15d9752be5426b74ca1a1199ef913a4cdc4804f12399d3a84880d6"
sys.stdout.buffer.write(joined.encode())
