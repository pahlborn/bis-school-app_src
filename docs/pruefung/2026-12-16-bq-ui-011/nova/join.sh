python - "$name" <<'PY'
import sys,json,shutil
from pathlib import Path
out=Path('nova')/sys.argv[1]
cases={}
for i in range(3):
 p=Path(str(out)+'-'+str(i))
 cases.update(json.loads((p/'data.json').read_text()))
 for path in p.glob('*.png'):shutil.copy(path,out)
assert len(cases)==120 and len(list(out.glob('*.png')))==240
(out/'data.json').write_text(json.dumps(cases,ensure_ascii=False,indent=2))
PY
python nova/report.py "$name"
