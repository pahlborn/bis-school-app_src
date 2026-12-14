// One total parent-open deadline, also used to bound each storage request.
export const PARENT_LOAD_TIMEOUT_MS = 15000;
export function parentLoadAbortError(){return Object.assign(new Error('Operation cancelled'),{name:'AbortError',code:'offline'});}
export function parentLoadAwait(work,signal){
  return new Promise((resolve,reject)=>{
    const abort=()=>{cleanup();reject(parentLoadAbortError());},cleanup=()=>signal?.removeEventListener('abort',abort);
    const promise=typeof work==='function'?Promise.resolve().then(()=>{if(signal?.aborted)throw parentLoadAbortError();return work();}):Promise.resolve(work);
    promise.then(value=>{cleanup();if(signal?.aborted)reject(parentLoadAbortError());else resolve(value);},error=>{cleanup();reject(error);});
    if(signal?.aborted)abort();else signal?.addEventListener('abort',abort,{once:true});
  });
}
export function createParentLoadOperation({signal,clock=globalThis,timeout=PARENT_LOAD_TIMEOUT_MS}={}){
  const controller=new AbortController(),abort=()=>controller.abort(signal?.reason);
  if(signal?.aborted)abort();else signal?.addEventListener('abort',abort,{once:true});
  const timer=timeout===null?null:clock.setTimeout(()=>controller.abort('frist'),timeout);
  return{signal:controller.signal,abort,check(){if(controller.signal.aborted)throw parentLoadAbortError();},wait:work=>parentLoadAwait(work,controller.signal),close(){if(timer!==null)clock.clearTimeout(timer);signal?.removeEventListener('abort',abort);}};
}
export function createParentLoading({sync,children,ready,isCurrent,progress,open,status,clock=globalThis,timeout=PARENT_LOAD_TIMEOUT_MS}) {
  let generation=0,operation=null,opened=false,latest=null,refresh=null;
  const cancel=()=>{generation++;operation?.abort();operation?.close();operation=null;latest=null;refresh=null;};
  // Only the active account's controller can own a background recovery.
  // A timed-out scan is terminal. Do not reuse its aborted signal or reopen
  // the page (the parent may have navigated to a form in the meantime).
  const settle=confirmed=>{
    if(!operation || !opened || !isCurrent() || latest?.state==='loading')return;
    const state=confirmed?'ready':'error';
    if(latest.state===state)return;
    operation.close();
    latest=confirmed?{state}:{state,code:'BQ-3001'};
    status(latest);
  };
  const start=async()=>{
    cancel();const run=generation,scope=createParentLoadOperation({clock,timeout});operation=scope;opened=false;let scanVersion=0,synced=false;
    const active=()=>generation===run&&isCurrent();
    const show=value=>{if(!active())return;latest=value;status(value);if(!opened){opened=true;open(value);}};
    scope.signal.addEventListener('abort',()=>{if(active()){scanVersion++;show({...latest,state:'error',code:'BQ-3001',reason:scope.signal.reason});}});
    const scan=async(allowOpen)=>{
      const version=++scanVersion,ids=[...new Set(children())];let loaded=0,failed=false;
      if(!active()||scope.signal.aborted)return;latest={state:'loading',loaded,total:ids.length};progress(latest);
      try { await scope.wait(()=>Promise.all(ids.map(async id=>{if(await scope.wait(()=>ready(id,{signal:scope.signal,localOnly:!allowOpen}))){if(failed||!active()||version!==scanVersion)return;loaded++;latest={state:'loading',loaded,total:ids.length};progress(latest);}}))); }
      catch(error) { failed=true;if(active()&&version===scanVersion)show({...latest,state:'error',code:'BQ-3001'});return; }
      if(!active()||version!==scanVersion||!allowOpen)return;
      if(loaded===ids.length){scope.close();show({state:'ready',loaded,total:ids.length});}
    };
    refresh=()=>scan(synced);
    latest={state:'loading',loaded:0,total:null};progress(latest);status(latest);
    scan(false).catch(()=>{});
    try{await scope.wait(sync({signal:scope.signal}));if(!active()||scope.signal.aborted)return;synced=true;await scan(true);}
    catch(error){if(!active())return;scanVersion++;scope.close();show({...latest,state:'error',code:'BQ-3001'});}
  };
  return Object.freeze({start,cancel,settle,refresh:()=>refresh?.(),get state(){return latest;}});
}
