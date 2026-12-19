#!/bin/bash
# Aufruf aus dem Stamm des Integrationszweigs. Nur Importbasis und Zielprüfsumme anpassen.
set -euo pipefail
dir=docs/pruefung/2026-12-17-f018-n01
sed -e "s|from './n01-fixture.mjs'|from './$dir/n01-fixture.mjs'|" \
    -e 's/4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d/8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d/' "$dir/weg.mjs" | node --input-type=module
