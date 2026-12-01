// Independent expected inventory of the existing unlocked Grade-3 question bank.
// Studios keep their separate activities; preview quests require parent approval.
export const START_PACKAGE=['numbers','round','combos','wordprob','detective','forces','units','graphs','opinion','sentences','examples','words','anleitung','library','poetry','finish','team','school','music'];

// Read-only test probe: prove the actual mode/topics, not merely raw fixture storage.
export const withFocusProbe=html=>html.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__sheetFocus=()=>({manual:focusManualMode(),topics:focusTopics()});})();</script>`);
