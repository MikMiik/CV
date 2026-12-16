# Linux storage architecture, LVM and `df -h` (English edition)

Source files that produce the English PDF.

## Files
- `source_en.md`   : document content (Markdown, with Mermaid blocks and $...$ math)
- `lvm_en.svg`     : redrawn LVM figure with English labels (Figure 1, section 1.3)
- `build_en.py`    : Markdown -> `doc_en.html` (aligns the ASCII boxes, inserts the figure, adds CSS)
- `render_en.py`   : `doc_en.html` -> `out_en.pdf` using headless Chromium (Playwright)
- `package.json`   : npm dependencies (mermaid, katex)

## Build
```bash
pip install markdown-it-py playwright
playwright install chromium
npm install                # installs mermaid + katex into node_modules/
python3 build_en.py        # writes doc_en.html
python3 render_en.py       # writes out_en.pdf (A4, with page numbers)
```

## Fonts
Body text uses Inter; ASCII diagrams use Liberation Mono / FreeMono.

## Notes
- The figure is a redraw, not the original image from the saved ChatGPT page.
- Some ASCII boxes are placeholders in the Markdown (e.g. `RAM BOX`, `AVAIL BOX`, `RIGID PARTITIONS`)
  and are generated, already aligned, by the `swap()` calls in `build_en.py`.
