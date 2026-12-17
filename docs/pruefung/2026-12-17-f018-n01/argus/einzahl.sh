#!/bin/sh
# Gegenprobe zu N01. Auswahl überschreibt nur Szenariovariablen im lokalen Konsolenabruf.
set -eu
sed '/^const cases=\[/,/^];/c\const cases=[["A1",{answers:"1eeeee",evOnly:true}],["A2",{answers:"0eeeee",evOnly:true}],["A3",{answers:"100000"}],["E-RS",{answers:"1eeeee"}],["L3",{answers:"000000"}]];' "$(dirname "$0")/replay.sh" | sh
