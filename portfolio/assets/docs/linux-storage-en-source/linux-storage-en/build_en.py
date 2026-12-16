import os, re, html
from markdown_it import MarkdownIt

_use_local = os.path.isdir('node_modules/katex') and os.path.isdir('node_modules/mermaid')
KATEX_BASE = 'node_modules/katex/dist' if _use_local else 'https://cdn.jsdelivr.net/npm/katex@0.16.21/dist'
MERMAID_JS = 'node_modules/mermaid/dist/mermaid.min.js' if _use_local else 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js'

src = open('source_en.md', encoding='utf8').read()



def box(lines, w=None):
    w = w or max(len(l) for l in lines)
    return ['┌' + '─'*(w+2) + '┐'] + ['│ ' + l.ljust(w) + ' │' for l in lines] + ['└' + '─'*(w+2) + '┘']

def swap(pattern_start, new_lines):
    global src
    m = re.search(r'^( *)```\n(?: *)' + re.escape(pattern_start) + r'.*?\n *```', src, flags=re.S|re.M)
    assert m, pattern_start
    ind = m.group(1)
    new = ind + '```\n' + '\n'.join(ind + l for l in new_lines) + '\n' + ind + '```'
    src = src[:m.start()] + new + src[m.end():]

# a) dedicated boot partition
left = box(['/dev/sda', 'LVM takes the whole disk,', 'overwrites boot data ✗'], 26)
cols = [('sda1', 'sda2'), ('/boot', 'handed to'), ('(fence)', 'LVM'), ('', '')]
right = ['┌─────────┬' + '─'*15 + '┐'] + ['│ ' + a.ljust(8) + '│ ' + b.ljust(13) + ' │' for a, b in cols] + ['└─────────┴' + '─'*15 + '┘']
rows = []
for i in range(max(len(left), len(right))):
    rows.append((left[i] if i < len(left) else ' '*len(left[0])) + '        ' + (right[i] if i < len(right) else ''))
head = 'WITHOUT a dedicated partition'.ljust(len(left[0])) + '        ' + 'WITH a dedicated partition'
foot = ' '*(len(left[0]) + 8) + '  ▲ the BIOS reads it right here'
swap('WITHOUT a dedicated partition', [head] + rows + [foot])

# b) rigid vs LVM
c1 = ' /  50GB   ██████████ FULL '
c2 = ' /home 150GB   ███░░░░░░░░░░░░ lots free '
swap('RIGID PARTITIONS', [
  'RIGID PHYSICAL PARTITIONS',
  '┌' + '─'*len(c1) + '┬' + '─'*len(c2) + '┐',
  '│' + c1 + '│' + c2 + '│',
  '└' + '─'*len(c1) + '┴' + '─'*len(c2) + '┘',
  '   ▲ to move space from /home to /  →  back up, delete, re-partition from scratch ✗',
  '',
  'LVM (flexible, online resize - no server shutdown)',
  'Before: ' + '[ / 50GB  ██████████ full ]'.ljust(28) + '[ /home 150GB  ███░░░░░░░ free ]',
  'After : ' + '[ / 80GB  ██████░░░░      ]'.ljust(28) + '[ /home 120GB  ███░░░░░░░      ]' + '   ✓ just "slide the wall"',
])
swap('EXTENTS BLOCK', [
  ' Disk 1 (sda2): [4MB][4MB][4MB][4MB][4MB][4MB]  ─┐',
  '                                                  ├─► poured into the shared VG "pool"',
  ' Disk 2 (sdb1): [4MB][4MB][4MB][4MB]            ─┘        │',
  '                                                          ▼',
  '                          LV "/"     = takes any 12 blocks (may span both disks)',
  '                          LV "/home" = takes any 38 blocks',
  '                          (free blocks → kept for later growth)',
])
swap('STANDARD PARTITION BLOCK', [
  'STANDARD PARTITION  (one contiguous run - anyone can read it)',
  '',
  '  [ block A ══════════════════════════════════ block B ]',
  '            read straight through in one pass',
  '',
  '',
  'LVM  (chopped up and scattered - a driver must reassemble it)',
  '',
  '  Disk 1:  [LV₁][xxx][LV₃][xxx][LV₅]',
  '  Disk 2:  [xxx][LV₂][xxx][LV₄][xxx]',
  '                 │',
  '                 ▼   device-mapper driver + Mapping Table',
  '  Virtual disk:  [LV₁][LV₂][LV₃][LV₄][LV₅]   ← what the user sees',
])
r = ['█████████████████████████████ 50% = 20G   → tmpfs (maximum cap)',
     '███████ 10% = 4.0G                         → /run/user/<UID>',
     '░░░░░░░░░░░░░░░░ the rest is left for applications, the OS...']
swap('RAM BOX', ['Total physical RAM = 40 GB'] + box(r))
swap('AVAIL BOX', [
  'Size ┌───────────────────────────────┬──────────────────┬───────────┐',
  '     │ Used (in use)                 │ Avail (free)     │ ≈5% root  │',
  '     └───────────────────────────────┴──────────────────┴───────────┘',
  '→ Used + Avail < Size   (≈5% is reserved for the root account)',
])

# 1) replace the ASCII overview in 1.3 by the figure marker (keep the heading + sentence)
start = src.index('### 1.3.')
end = src.index('### 1.4.')
sec = src[start:end]
intro = sec.split('```')[0]
src = src[:start] + intro + '\n[[FIG-LVM]]\n\n' + src[end:]

maths=[]
def stash(m):
    maths.append(m.group(0)); return f'MATHPH{len(maths)-1}X'
src = re.sub(r'\$[^$\n]+\$', stash, src)
md = MarkdownIt('commonmark').enable('table')
out = md.render(src)
out = re.sub(r'<pre><code class="language-mermaid">(.*?)</code></pre>', r'<pre class="mermaid">\1</pre>', out, flags=re.S)
svg = open('lvm_en.svg', encoding='utf8').read()
fig = ('<figure class="fig">' + svg +
       '<figcaption>Figure 1. From physical disk to directory: <code>/boot</code> uses a standard partition, '
       '<code>/</code> and <code>/home</code> go through LVM (PV → VG → LV).</figcaption></figure>')
out = out.replace('<p>[[FIG-LVM]]</p>', fig)
lsblk_out = html.escape("""➜ ~ lsblk -f
NAME                  FSTYPE       LABEL UUID                                   MOUNTPOINT
fd0
sda
├─sda1                xfs                a1b2xxxx-xxxx-4000-8000-xxxxxxxx0001   /boot
└─sda2                LVM2_member        PV1a2b-xxxx-xxxx-xxxx-xxxx-xxxx-000001
  ├─centos-root       xfs                a1b2xxxx-xxxx-4000-8000-xxxxxxxx0002   /
  ├─centos-swap       swap               a1b2xxxx-xxxx-4000-8000-xxxxxxxx0003   [SWAP]
  └─centos-home       xfs                a1b2xxxx-xxxx-4000-8000-xxxxxxxx0004   /home
sdb
├─sdb1                xfs                b2c3xxxx-xxxx-4000-8000-xxxxxxxx0001
└─sdb2                LVM2_member        PV2b3c-xxxx-xxxx-xxxx-xxxx-xxxx-000002
  ├─centos_old-swap   swap               b2c3xxxx-xxxx-4000-8000-xxxxxxxx0002
  ├─centos_old-home   xfs                e2c0xxxx-xxxx-45c4-85a1-xxxxxxxx44f4   /root/home2
  └─centos_old-root   xfs                ad12xxxx-xxxx-42f3-46e4-xxxxxxxx4af8   /root/home1
sdc                   LVM2_member        PV3c4d-xxxx-xxxx-xxxx-xxxx-xxxx-000003
├─centos_old-home     xfs                e2c0xxxx-xxxx-45c4-85a1-xxxxxxxx44f4   /root/home2
└─centos_old-root     xfs                ad12xxxx-xxxx-42f3-46e4-xxxxxxxx4af8   /root/home1
sr0
loop0                 squashfs                                                  /var/lib/snapd/snap/snapd/28254
loop1                 xfs                981axxxx-xxxx-4d0c-88d7-xxxxxxxxb084
└─docker-253:0-983836-pool
  └─docker-253:0-983836-1d686e9a...<redacted>
                      xfs                981axxxx-xxxx-4d0c-88d7-xxxxxxxxb084   /var/lib/docker/devicemapper/mnt/1d6...
loop2                 squashfs                                                  /var/lib/snapd/snap/core24/2307
loop3                 squashfs                                                  /var/lib/snapd/snap/certbot/5988
loop4                 squashfs                                                  /var/lib/snapd/snap/core/17292
loop5
└─docker-253:0-983836-pool
  └─docker-253:0-983836-1d686e9a...<redacted>
                      xfs                981axxxx-xxxx-4d0c-88d7-xxxxxxxxb084   /var/lib/docker/devicemapper/mnt/1d6...
loop6                 squashfs                                                  /var/lib/snapd/snap/core20/2922
loop7                 squashfs                                                  /var/lib/snapd/snap/core/17284
loop8                 squashfs                                                  /var/lib/snapd/snap/core24/2124
loop9                 squashfs                                                  /var/lib/snapd/snap/snapd/28332
loop10                squashfs                                                  /var/lib/snapd/snap/core20/3015
loop11                squashfs                                                  /var/lib/snapd/snap/certbot/6005""")
fig_lsblk = ('<figure class="fig"><pre class="term"><code>' + lsblk_out + '</code></pre>'
             '<figcaption>Figure 2. Sanitized <code>lsblk -f</code> output on Server 2 (CentOS; <code>UUID</code>s and container ID anonymized), '
             'showing the complete block-device tree, <code>FSTYPE</code>, <code>UUID</code> and <code>MOUNTPOINT</code>.</figcaption></figure>')
out = out.replace('<p>[[FIG-LSBLK]]</p>', fig_lsblk)
svg2 = open('server2_lsblk_en.svg', encoding='utf8').read()
fig_s2 = ('<figure class="fig">' + svg2 +
          '<figcaption>Figure 3. Four-layer storage diagram of Server 2 mapped from Figure 2: two isolated Volume Groups '
          '(<code>centos</code> and <code>centos_old</code>) alongside Docker and Snap <code>loop</code> devices.</figcaption></figure>')
out = out.replace('<p>[[FIG-SERVER2-MAP]]</p>', fig_s2)
out = re.sub(r'MATHPH(\d+)X', lambda m: html.escape(maths[int(m.group(1))], quote=False), out)

page = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<title>Linux Storage Architecture, LVM and df -h</title>
<link rel="stylesheet" href="{KATEX_BASE}/katex.min.css">
<style>
@page {{ size: A4; margin: 16mm 14mm 16mm 14mm; }}
html {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
body {{ font-family: Inter, 'DejaVu Sans', sans-serif; font-size: 10pt; line-height: 1.55; color: #1e293b; }}
h1 {{ font-size: 22pt; line-height: 1.2; margin: 0 0 6mm; color: #0f172a; border-bottom: 3px solid #2563eb; padding-bottom: 3mm; }}
h2 {{ font-size: 15pt; margin: 6mm 0 2.5mm; color: #1e3a8a; border-bottom: 1px solid #cbd5e1; padding-bottom: 1.5mm; break-after: avoid; }}
h3 {{ font-size: 12pt; margin: 5mm 0 1.8mm; color: #0f172a; break-after: avoid; }}
h4 {{ font-size: 10.5pt; margin: 3mm 0 1mm; color: #334155; break-after: avoid; }}
h1 code {{ font-size: inherit; background: none; color: inherit; padding: 0; white-space: nowrap; }}
p {{ margin: 0 0 2.5mm; }}
p:has(+ figure) {{ break-after: avoid; }}
h3:has(+ p) {{ break-after: avoid; }}
ul, ol {{ margin: 0 0 2.4mm; padding-left: 6mm; }}
li {{ margin-bottom: 0.9mm; }}
hr {{ border: 0; border-top: 1px solid #e2e8f0; margin: 4.5mm 0; }}
code {{ font-family: 'Liberation Mono', FreeMono, 'DejaVu Sans Mono', monospace; font-size: 8.4pt; background: #f1f5f9; padding: 0.3mm 1mm; border-radius: 1mm; color: #9a3412; }}
pre {{ line-height: 1.14; font-size: 6.8pt; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 2mm; padding: 2.5mm 3mm; margin: 2mm 0 4mm; break-inside: avoid; overflow: hidden; }}
pre code {{ background: none; padding: 0; color: #1e293b; font-size: 6.8pt; line-height: 1.12; white-space: pre; }}
pre.mermaid {{ background: #fff; border: 1px solid #e2e8f0; text-align: center; padding: 3mm; font-family: Inter, sans-serif; }}
pre.mermaid svg {{ max-width: 100% !important; height: auto; max-height: 150mm; }}
blockquote {{ margin: 3mm 0 4mm; padding: 2.5mm 4mm; background: #eff6ff; border-left: 3px solid #2563eb; border-radius: 0 2mm 2mm 0; break-inside: avoid; }}
blockquote p:last-child {{ margin-bottom: 0; }}
table {{ border-collapse: collapse; width: 100%; margin: 2mm 0 4mm; font-size: 8.6pt; line-height: 1.4; }}
th, td {{ border: 1px solid #cbd5e1; padding: 1.6mm 2mm; vertical-align: top; text-align: left; }}
th {{ background: #e0e7ff; color: #1e3a8a; }}
tr {{ break-inside: avoid; }}
figure.fig {{ margin: 3mm 0 5mm; break-inside: avoid; border: 1px solid #e2e8f0; border-radius: 2mm; padding: 3mm; background: #fff; }}
figure.fig svg, figure.fig img {{ width: 100%; height: auto; display: block; border-radius: 1mm; }}
pre.term {{ background: #1e1f22; border: 1px solid #334155; border-radius: 1.5mm; padding: 3mm 3.5mm; margin: 0; line-height: 1.24; }}
pre.term code {{ color: #e2e8f0; font-size: 6.35pt; line-height: 1.24; }}
figcaption {{ text-align: center; font-size: 8.6pt; color: #475569; margin-top: 2mm; }}
</style></head><body>
{out}
<script src="{MERMAID_JS}"></script>
<script src="{KATEX_BASE}/katex.min.js"></script>
<script src="{KATEX_BASE}/contrib/auto-render.min.js"></script>
<script>
(async () => {{
  renderMathInElement(document.body, {{delimiters:[{{left:'$',right:'$',display:false}}], throwOnError:false}});
  mermaid.initialize({{startOnLoad:false, theme:'neutral', fontFamily:'Inter, DejaVu Sans, sans-serif', flowchart:{{htmlLabels:true, useMaxWidth:true, wrappingWidth:700, nodeSpacing:30, rankSpacing:28}}}});
  await mermaid.run({{querySelector:'pre.mermaid'}});
  await document.fonts.ready;
  window.__done = true;
}})();
</script></body></html>'''
open('doc_en.html', 'w', encoding='utf8').write(page)
print('ok', len(page))
