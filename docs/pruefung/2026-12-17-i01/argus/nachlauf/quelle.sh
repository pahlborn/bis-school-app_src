#!/bin/sh
# I01 · unabhängige Schutzprobe an 9f56311d mit zusätzlichem Merkmal.
set -eu
sed -e 's/4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d/8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d/' \
    -e "s/const markers=\[/const markers=['.pqmilestone:is(.secure,.extending)',/" \
    "$(dirname "$0")/../schutz.sh" | sh
