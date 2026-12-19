#!/bin/sh
# A1 vorab gezeigte Lösung am 11.12., A2 dieselbe am 13.12., A3 nur Beispiel am 13.12.
set -eu
sed '/^const cases=\[/,/^];/c\const cases=[["A1",{}],["A2",{}],["A3",{}]];' "$(dirname "$0")/replay.sh" | sed "/const state=derive(events/i\\ const when=id==='A1'?'2026-12-11':'2026-12-13'; add('answer',{day:when,skill,level:2,attempt:0,ok:false,qid:'synthetic',help:true,...(id==='A3'?{exampleShown:true}:{beforeTry:true,solutionShown:true})},when);" | sh
