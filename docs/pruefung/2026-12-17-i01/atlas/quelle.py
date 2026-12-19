"""I01 · run from a full checkout of the integration PR. Only uses local objects."""
from hashlib import sha256
from pathlib import Path
from subprocess import check_output
import json
import sys
import tempfile

main = "793b95c5291056023b617595c33992253082731e"
subjects = "07d78aa20f405febb91826bbf759e8f0414bdedb"
journey = "ec79f318096b6606a1bce6aa76fc8ce038987fbe"
commit = "fa5f8f27f87241895167e1f6fc5e2426779c1b32"
reference = "4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d"
recipes = ["docs/pruefung/2026-12-17-f017-a-r01/integration.py",
           "docs/pruefung/2026-12-17-f018-n01/integration.py"]

def git(*args):
    return check_output(["git", *args])

def read(ref, path="index.html"):
    return git("show", ref + ":" + path)

def changed(ref):
    base = git("merge-base", main, ref).decode().strip()
    return set(git("diff", "--name-only", base, ref).decode().splitlines())

assert git("show", "-s", "--format=%P", commit).decode().split() == [subjects, journey]
assert git("merge-base", subjects, main).decode().strip() == main
assert read(main) == read(git("merge-base", subjects, journey).decode().strip())
print("main", main, sha256(read(main)).hexdigest())

# The checked-in scripts use git show and read index.html from their working
# directory. Give each the original input in a temporary directory in this repo.
with tempfile.TemporaryDirectory(dir=".") as scratch:
    tmp = Path(scratch)
    for ref, recipe in zip([subjects, journey], recipes):
        assert read(ref, recipe) == Path(recipe).read_bytes()
        print(ref, sha256(read(ref)).hexdigest())
    (tmp/"index.html").write_bytes(read(subjects))
    (tmp/"previous.html").write_bytes(check_output(
        [sys.executable, Path(recipes[0]).resolve()], cwd=tmp))
    (tmp/"index.html").write_bytes(read(journey))
    joint = check_output([sys.executable, Path(recipes[1]).resolve(), "previous.html"], cwd=tmp)

assert sha256(joint).hexdigest() == reference
assert joint == read(commit)
print("J = I01 =", sha256(joint).hexdigest())
# Six shared paths. Every other file stays identical to its source, apart
# from the new test and the two precisely scoped guard manifest updates.
a, b = changed(subjects), changed(journey)
assert len(a & b) == 6
assert changed(commit) == a | b | {"tests/module/i01-guard.test.mjs"}
for src, files in ((subjects, a-b), (journey, b-a)):
    for path in sorted(files):
        if path in {"tests/fixtures/f017-allowance.json", "tests/fixtures/f018-allowance.json"}:
            pins = json.loads(read(src, path))
            pins["afterSHA256"] = reference
            pins["functions"]["parentSubjectHTML"]["afterSHA256"] = (
                "127ff9b69991b61154e9ff0e9f1a8fadcfa87dc5cb07bca96d551720eaa833ed")
            assert json.loads(read(commit, path)) == pins, path
        else:
            assert read(src, path) == read(commit, path), path
for path in ("docs/konzept/backlog.md", "docs/konzept/handbuch-notizen.md"):
    assert read(main, path) == read(commit, path), path
print("Joint paths", *sorted(a & b), sep="\n")
print("Changed files", len(changed(commit)))
# Confirm the exact integration correction and that the first tests are preserved.
footer = "6866027d6dc9a67aae8f28e65b76a01ef5720c14"
corrected = "9f56311de0e483deb58e1a099d4ea473fff83745"
digest = "8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d"
def delta(base, tip):
    return set(git("diff", "--name-only", base, tip).decode().splitlines())

old = b"#aboutBody .pquest[open] .phead .pqchips{display:none}"
new = b"""#aboutBody .pquest[open] .phead .pqchips:not(:has(> .pqmilestone:is(.secure,.extending))),
#aboutBody .pquest[open] .phead .pqchips > .focus{display:none}"""
assert joint.count(old) == 1
assert joint == read(footer)
assert delta(commit, footer) == {"tests/styleguide-v4.test.mjs"}
assert delta(footer, corrected) == {"index.html", "tests/module/i01-guard.test.mjs",
    "tests/fixtures/f017-allowance.json", "tests/fixtures/f018-allowance.json",
    "tests/paket3-schritt1.test.mjs"}
assert read(corrected, "tests/paket3-schritt1.test.mjs").startswith(
    read(subjects, "tests/paket3-schritt1.test.mjs"))
for area in ("f017", "f018"):
    path = f"tests/fixtures/{area}-allowance.json"
    assert read(corrected, path) == read(commit, path).replace(reference.encode(), digest.encode())
assert joint.replace(old, new) == read(corrected) == read("HEAD") == Path("index.html").read_bytes()
assert sha256(read(corrected)).hexdigest() == digest
assert all(path.startswith("docs/pruefung/2026-12-17-i01/") for path in delta(corrected, "HEAD"))
print("CSS correction", corrected, digest, "only one replacement,", len(new)-len(old), "extra bytes")
print("All checks passed")
