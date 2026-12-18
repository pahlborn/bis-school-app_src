import os,sys,ctypes
libc=ctypes.CDLL(None,use_errno=True)
if libc.prctl(36,1,0,0,0):
    raise OSError(ctypes.get_errno(),"cannot supervise child processes")
target=os.fork()
if not target:
    os.execvp(sys.argv[1],sys.argv[1:])
while True:
    try:
        pid,status=os.wait()
    except ChildProcessError:
        break
    if pid==target:
        result=os.waitstatus_to_exitcode(status)
sys.exit(result)
