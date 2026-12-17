#!/bin/sh
# A1 bis A3 mit nur einem späteren Hinweis am 11.12. vor der Schulevaluation.
set -eu
sed '/^const cases=\[/,/^];/c\const cases=[["A1",{}],["A2",{day:"2026-11-25"}],["A3",{day:"2026-11-24"}]];' "$(dirname "$0")/replay.sh" | sed "/const state=derive(events/i\\ add('answer',{day:'2026-12-11',skill,level:2,attempt:0,ok:false,qid:'synthetic',help:true,hintShown:true},'2026-12-11');" | sh
