from subprocess import check_output,run
from hashlib import sha256
import sys
def git(*args):return check_output(['git','-C','app',*args])
other=sys.argv[1]
head=git('rev-parse','HEAD').decode().strip()
preview=run(['git','-C','app','merge-tree','--write-tree',head,other],capture_output=True).stdout.decode()
print(head,other)
print('\n'.join(l for l in preview.splitlines() if l.startswith('CONFLICT')))
tree=preview.splitlines()[0]
def source(ref):return git('show',ref+':index.html')
base=source('3967a661')
now=source(head)
then=source(other)
body=source(tree)
start=base.index(b'function helpHTML(a){')
end=base.index(b'/* Keep the limited activity log distinct')
style=base.index(b'</style>')
fragment=now[now.index(b'// F-018-US03 \xc2\xb7 Elterntexte R02'):now.index(b'/* Keep the limited activity log distinct')]
css=now[style:now.index(b'</style>')]
assert then.count(base[start:end])==1 and body.count(fragment)==1 and body.count(css)==1
assert body.replace(fragment,base[start:end]).replace(css,b'')==then
assert body==then.replace(base[start:end],fragment).replace(b'</style>',css+b'</style>',1)
print('Exactly reversible',sha256(fragment).hexdigest(),sha256(css).hexdigest(),sha256(then).hexdigest())
