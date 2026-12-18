// #474 R01 · Keep the original questions, including counterexamples.
// IDs in the historical fixture describe the previous selection.
import data from './fixtures/ueh-r02.json' with {type:'json'};
export function expectedCopy(example,slot){
  if(example.id==='22.4'||(example.id==='02.1'&&slot==='q'))return null;
  if(example.id==='16.2')return data.find(x=>x.id==='16.1');
  return example;
}
