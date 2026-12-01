// One configurable threshold; callers supply actual sync and child-cache checks.
export const PARENT_LOAD_TIMEOUT_MS = 15000;
export function createParentLoading({sync,children,ready,isCurrent,progress,open,status,clock=globalThis,timeout=PARENT_LOAD_TIMEOUT_MS}) {
  let generation=0,timer=null,opened=false,latest=null,refresh=null;
  const clear=()=>{if(timer!==null)clock.clearTimeout(timer);timer=null;};
  const cancel=()=>{generation++;clear();latest=null;refresh=null;};
  const start=async()=>{
    cancel();const run=generation;opened=false;let scanVersion=0,synced=false;
    const active=()=>generation===run&&isCurrent();
    const show=value=>{if(!active())return;latest=value;status(value);if(!opened){opened=true;open(value);}};
    const scan=async(allowOpen)=>{
      const version=++scanVersion,ids=[...new Set(children())];let loaded=0,failed=false;
      if(!active())return;latest={state:'loading',loaded,total:ids.length};progress(latest);
      try { await Promise.all(ids.map(async id=>{if(await ready(id)){if(failed||!active()||version!==scanVersion)return;loaded++;latest={state:'loading',loaded,total:ids.length};progress(latest);}})); }
      catch(error) { failed=true;if(active()&&version===scanVersion){clear();show({...latest,state:'error',code:'BQ-3001'});}return; }
      if(!active()||version!==scanVersion||!allowOpen)return;
      if(loaded===ids.length){clear();show({state:'ready',loaded,total:ids.length});}
      else if(opened)show({state:'pending',loaded,total:ids.length});
    };
    refresh=()=>scan(synced);
    latest={state:'loading',loaded:0,total:null};progress(latest);
    timer=clock.setTimeout(()=>show({...latest,state:'pending'}),timeout);
    scan(false).catch(()=>{}); // real cached progress is visible while the network is still pending
    try{await sync();if(!active())return;synced=true;await scan(true);}
    catch(error){if(!active())return;clear();show({...latest,state:'error',code:'BQ-3001'});}
  };
  return Object.freeze({start,cancel,refresh:()=>refresh?.(),get state(){return latest;}});
}
