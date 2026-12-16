import os, re, html
from markdown_it import MarkdownIt

_use_local = os.path.isdir('node_modules/katex') and os.path.isdir('node_modules/mermaid')
KATEX_BASE = 'node_modules/katex/dist' if _use_local else 'https://cdn.jsdelivr.net/npm/katex@0.16.21/dist'
MERMAID_JS = 'node_modules/mermaid/dist/mermaid.min.js' if _use_local else 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js'

src = open('source_vi.md', encoding='utf8').read()


# ---------- tidy ASCII diagrams so box borders line up ----------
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

# a) boot partition fence
L = ['/dev/sda', 'LVM chiếm toàn bộ,', 'ghi đè cả vùng khởi động ✗']
left = box(L, 30)
sda = ['sda1   │ sda2', '/boot  │ giao cho LVM', '(hàng  │ quản lý', 'rào)   │']
w = 20
right = ['┌────────┬' + '─'*(w+1) + '┐'] + ['│ ' + a.ljust(7) + '│ ' + b.ljust(w-1) + '│' for a, b in [(x.split('│')[0].strip(), x.split('│')[1].strip()) for x in sda]] + ['└────────┴' + '─'*(w+1) + '┘']
rows = []
for i in range(max(len(left), len(right))):
    a = left[i] if i < len(left) else ' '*len(left[0])
    b = right[i] if i < len(right) else ''
    rows.append(a + '        ' + b)
head = 'KHÔNG chia phân vùng riêng'.ljust(len(left[0])) + '        ' + 'CÓ chia phân vùng riêng'
foot = ' '*(len(left[0]) + 8) + '  ▲ BIOS đọc thẳng được ở đây'
swap('KHÔNG chia phân vùng riêng', [head] + rows + [foot])

# b) rigid partitions vs LVM
c1 = ' /  50GB   ██████████ ĐẦY '
c2 = ' /home 150GB   ███░░░░░░░░░░░░ còn dư nhiều '
swap('PHÂN VÙNG VẬT LÝ (cứng nhắc)', [
  'PHÂN VÙNG VẬT LÝ (cứng nhắc)',
  '┌' + '─'*len(c1) + '┬' + '─'*len(c2) + '┐',
  '│' + c1 + '│' + c2 + '│',
  '└' + '─'*len(c1) + '┴' + '─'*len(c2) + '┘',
  '   ▲ muốn lấy bớt chỗ của /home sang /  →  phải sao lưu, xóa, chia lại từ đầu ✗',
  '',
  'LVM (linh hoạt, mở rộng nóng - không cần tắt server)',
  'Trước: ' + '[ / 50GB  ██████████ đầy ]'.ljust(27) + '[ /home 150GB  ███░░░░░░░ dư ]',
  'Sau  : ' + '[ / 80GB  ██████░░░░      ]'.ljust(27) + '[ /home 120GB  ███░░░░░░░    ]' + '   ✓ chỉ cần "dịch vách ngăn"',
])

# RAM 40 GB
r = ['█████████████████████████████ 50% = 20G   → tmpfs (giới hạn tối đa)',
     '███████ 10% = 4.0G                         → /run/user/<UID>',
     '░░░░░░░░░░░░░░░░ phần còn lại dành cho ứng dụng, hệ điều hành...']
swap('Tổng RAM vật lý = 40 GB', ['Tổng RAM vật lý = 40 GB'] + box(r))

# Avail / reserved 5%
swap('Size  ┌', [
  'Size ┌───────────────────────────────┬──────────────────┬───────────┐',
  '     │ Used (đã dùng)                │ Avail (còn trống)│ ≈5% root  │',
  '     └───────────────────────────────┴──────────────────┴───────────┘',
  '→ Used + Avail < Size   (phần ≈5% được giữ riêng cho tài khoản root)',
])

src = src.replace('*"Phân vùng 1 từ khối* $A$ *đến khối* $B$*"*', '*"Phân vùng 1 từ khối $A$ đến khối $B$"*')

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
svg = open('lvm.svg', encoding='utf8').read()
fig = ('<figure class="fig">' + svg +
       '<figcaption>Hình 1. Từ ổ cứng vật lý đến thư mục: <code>/boot</code> đi bằng phân vùng chuẩn, '
       '<code>/</code> và <code>/home</code> đi qua LVM (PV → VG → LV).</figcaption></figure>')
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
             '<figcaption>Hình 2. Kết quả chạy <code>lsblk -f</code> trên Server 2 (CentOS, đã ẩn danh <code>UUID</code> và container ID), '
             'hiển thị đầy đủ cây thiết bị khối, <code>FSTYPE</code>, <code>UUID</code> và <code>MOUNTPOINT</code>.</figcaption></figure>')
out = out.replace('<p>[[FIG-LSBLK]]</p>', fig_lsblk)
svg2 = open('server2_lsblk.svg', encoding='utf8').read()
fig_s2 = ('<figure class="fig">' + svg2 +
          '<figcaption>Hình 3. Sơ đồ kiến trúc 4 tầng của Server 2 trích xuất từ Hình 2: tách biệt 2 Volume Group '
          '(<code>centos</code> và <code>centos_old</code>) cùng các thiết bị ảo <code>loop</code> của Docker và Snap.</figcaption></figure>')
out = out.replace('<p>[[FIG-SERVER2-MAP]]</p>', fig_s2)
out = re.sub(r'MATHPH(\d+)X', lambda m: html.escape(maths[int(m.group(1))], quote=False), out)

page = f'''<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8">
<title>Kiến trúc lưu trữ Linux, LVM và lệnh df -h</title>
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
ul, ol {{ margin: 0 0 2.5mm; padding-left: 6mm; }}
li {{ margin-bottom: 0.7mm; }}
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
figure.fig svg, figure.fig img {{ width: 100%; height: auto; max-height: 142mm; display: block; border-radius: 1mm; }}
pre.term {{ background: #1e1f22; border: 1px solid #334155; border-radius: 1.5mm; padding: 2.5mm 3mm; margin: 0; line-height: 1.15; }}
pre.term code {{ color: #e2e8f0; font-size: 6.2pt; line-height: 1.15; }}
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
open('doc.html', 'w', encoding='utf8').write(page)
print('ok', len(page))
