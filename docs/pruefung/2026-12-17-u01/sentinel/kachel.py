"""Erzeugt aus aktionen.mjs die zweite, sichtbare Route über Maths im Arbeitsordner."""
from pathlib import Path
src=Path(__file__).with_name('aktionen.mjs').read_text()
start=src.index('      await p.evaluate(id=>')
end=src.index('      await p.waitForFunction',start)
src=src[:start]+'''      await A.elternKindWaehlen(p,kid(k));
      await L('#pWhere [data-psubj=maths]').waitFor();
      await activate('#pWhere [data-psubj=maths]',touch);
      await L(card+' > summary').waitFor();
      if(!await L(card+'[open]').count())await activate(card+' > summary',touch);
'''+src[end:]
src=src.replace('touch=!de','touch=de').replace("L(sel).press('Enter')","L(sel).press('Space')").replace('if(i%2)','if(!(i%2))')
src=src.replace("       check(await L(card+'[open]')", """       check(Math.abs(row.sheetFrom.top-row.sheetTo.top)<2&&row.sheetTo.focused,'sheet return');
       check(await L(card+'[open]')""")
src=src.replace('      console.log(k,role,lang,fail',"""      await activate('#pBack',touch);await L('#pWhere [data-psubj=maths]').waitFor();
      console.log(k,role,lang,fail""")
import sys
if '--v1' not in sys.argv:
    src=src.replace("await activate('#pBack',touch);","if(touch)await L('#pBack').tap();else await L('#pBack').press('Enter');")
print(src,end='')
