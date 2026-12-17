#!/bin/sh
# Abgrenzung zu #469. Dieselbe Anmeldung wie in rollen.sh, nur Schulfreigabe.
set -eu
sed -e 's/Object.entries(labels)/Object.entries({school:labels.school})/' \
  -e '/^ const learning=/i\ console.log("school home",await page.evaluate(()=>JSON.stringify({subjects:document.querySelectorAll("#pWhere [data-psubj]").length,maths:document.querySelector("#pWhere [data-psubj=maths] [role=img]")?.getAttribute("aria-label")||""})));' \
  "$(dirname "$0")/rollen.sh" | sh
