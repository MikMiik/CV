from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    try:
        b = p.chromium.launch()
    except Exception:
        b = p.chromium.launch(channel='chrome')
    pg = b.new_page()
    pg.on('console', lambda m: print('console:', m.text) if m.type in ('error','warning') else None)
    pg.goto('file://' + str(pathlib.Path('doc_en.html').resolve()))
    pg.wait_for_function('window.__done === true', timeout=60000)
    pg.pdf(path='out_en.pdf', format='A4', print_background=True, margin={'top':'16mm','bottom':'16mm','left':'14mm','right':'14mm'},
           display_header_footer=True,
           header_template='<div></div>',
           footer_template='<div style="font-size:8px;width:100%;text-align:center;color:#64748b;font-family:Inter,sans-serif"><span class="pageNumber"></span> / <span class="totalPages"></span></div>')
    b.close()
