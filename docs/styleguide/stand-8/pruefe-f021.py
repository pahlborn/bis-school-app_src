"""PI03 · F-021. python pruefe-f021.py <Styleguide.html> [Chromium]"""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright,expect
source=Path(sys.argv[1]).resolve().as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else None)
    page=browser.new_page()
    page.set_default_timeout(2800)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    def show(route):
        page.goto(source+'#'+route)
        page.wait_for_timeout(120)
        assert not errors,errors
    show('seite-2')
    assert page.locator('.f17index button,.f17index a,.f17index summary,.f17index [role=button]').count()==1, 'Only Time & Numbers may have a full example'
    for width in [390,820,1280]:
        page.set_viewport_size(dict(width=width,height=840))
        for lang in ['de','us']:
            show('seite-1')
            page.locator('[data-gl6]').first.select_option(lang)
            page.wait_for_timeout(100)
            expect(page.locator('.f17grid button')).to_have_count(1)
            expect(page.locator('.g5card').first).to_contain_text('4 von 6' if lang=='de' else '4 of 6')
            for n,count in [(1,3),(20,5)]:
                show('seite-'+str(n))
                keys=page.locator('[data-src23]').evaluate_all('(xs)=>xs.map(x=>x.dataset.src23)')
                assert len(keys)==count,keys
                for key in keys:
                    src=page.locator('[data-src23="'+key+'"]')
                    src.click()
                    selected=page.locator('.topic23')
                    expect(selected).to_be_focused()
                    expect(selected).to_be_in_viewport()
                    assert not page.locator('.detail22,[data-row22]').count()
                    if key.endswith('units'):
                        expect(page.locator('[data-subject-name="Science"] .topic23')).to_have_text('M')
                        page.go_back()
                    else:
                        expect(selected).to_have_text('ERounding Road' if key.endswith('round') else 'CWord Problems')
                        page.locator('a[href*="zurueck"]').first.click()
                        expect(src).to_be_focused()
                    expect(src).to_be_visible()
            print(width,lang,'OK',flush=True)
    show('seite-1')
    page.locator('.f17grid button').click()
    expect(page.locator('.f17index .f17row')).to_have_count(5)
    expect(page.locator('.f17index button,.f17index a,.f17index summary,.f17index [role=button]')).to_have_count(1)
    ref=page.locator('.f17index [data-time17]')
    expect(ref).to_contain_text('Time & Numbers')
    ref.press('Enter')
    frame=page.frame_locator('#topic17 iframe')
    for i,level in enumerate(['M','C','M','M','C','–','–','M','M','C','M','M','M','M']):
        frame.locator('#caseGroup').select_option(str(0 if i<5 else 1 if i<8 else 2 if i<11 else 3))
        frame.locator('[data-i="'+str(i)+'"]').first.click()
        expect(ref.locator('.f17mark')).to_have_text(level)
    ref.press('Space')
    expect(page.locator('#topic17')).to_be_hidden()
    show('home')
    page.locator('#piOpen').click()
    for code,n in [('F-021',3),('F-022',1)]:
        page.locator('#piQuery').fill(code)
        expect(page.locator('#piRows [data-fund20]')).to_have_count(n)
    assert not errors,errors
    print('14 cases and PI references OK')
    browser.close()
