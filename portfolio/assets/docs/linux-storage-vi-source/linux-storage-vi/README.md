# Linux storage architecture, LVM and `df -h` (Vietnamese edition)

Source files that produce the Vietnamese PDF.

## Files
- `source_vi.md`  : document content (Markdown, with Mermaid blocks and $...$ math)
- `lvm.svg`       : redrawn LVM figure (Figure 1, inserted at section 1.3)
- `build.py`      : Markdown -> `doc.html` (aligns the ASCII boxes, inserts the figure, adds CSS)
- `render.py`     : `doc.html` -> `out.pdf` using headless Chromium (Playwright)
- `package.json`  : npm dependencies (mermaid, katex)

## Build
```bash
pip install markdown-it-py playwright
playwright install chromium
npm install                # installs mermaid + katex into node_modules/
python3 build.py           # writes doc.html
python3 render.py          # writes out.pdf (A4, with page numbers)
```

## Fonts
The layout expects Inter (body text) and Liberation Mono / FreeMono (ASCII diagrams).
Both need full Vietnamese coverage; DejaVu Sans Mono misplaces double-diacritic letters (ổ, ế, ậ...).

## Notes
- The figure is a redraw, not the original image from `Giải_thích_nhân_Linux.html`.
- ASCII boxes in section 1.4, Part 3 and Part 4 are re-padded by `build.py` (`swap()` function),
  so edit the text there if you change those diagrams.
