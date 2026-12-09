export const CASE_STUDIES = {
  nextu: {
    meta: 'Production · Jan 2026 – Present · Team of 2',
    title: 'NextU Ecosystem (Next Universe & NextStay)',
    problem:
      'Evolved two interconnected platforms from initial versions into redesigned V2 systems aligned with a new multi-brand business model: NextU as a membership-driven co-living chain and NextStay as a multi-brand rental marketplace.',
    architecture: [
      'Next.js Customer & Admin Portals',
      'NextU V2 Co-Living Platform',
      'NextStay V2 Multi-Brand Marketplace',
      'Cross-Platform Partner Integration'
    ],
    solutions: [
      'NextU: Maintained initial Next.js, C# / ASP.NET, and SQL Server workflows, then led the V2 system redesign unifying chain-wide operations, room bookings, membership service plans, community events, and partner distribution.',
      'NextStay: Re-architected the initial rental directory into a V2 multi-brand marketplace supporting both independent agent leads and verified partner brands with online booking and automated commission settlement.'
    ],
    links: [
      { label: 'nextu.vn', href: 'https://nextu.vn/' },
      { label: 'nextstay.vn', href: 'https://nextstay.vn/' },
      { label: 'NextU V2 PDF', href: './post.html?slug=nextu-v2-system-design' },
      { label: 'NextStay V2 PDF', href: './post.html?slug=nextstay-v2-system-design' }
    ]
  },
  tyhh: {
    meta: 'Personal Project · 3 Repos · LMS & Realtime',
    title: 'Online Video Learning Platform (Tyhh)',
    problem:
      'Full-stack LMS supporting teacher course/schedule management, student learning via video and documents, and an interactive Playground Virtual Lab for chemical combinations.',
    architecture: [
      'TYHH-MUI (React / Next.js)',
      'TYHH-ADMIN (Admin Portal)',
      'TYHH-BE (Express.js · MySQL)',
      'WebSocket + JWT / OAuth'
    ],
    solutions: [
      'Structured across 3 repositories (TYHH-MUI, TYHH-ADMIN, TYHH-BE) for student UI, admin dashboard, and backend services.',
      'Implemented JWT & OAuth authentication with role-based access control (RBAC).',
      'Built real-time notifications and comment systems using WebSockets.',
      'Developed the interactive Playground Virtual Lab and student ranking system.'
    ],
    links: [
      { label: 'GitHub: MikMiik', href: 'https://github.com/MikMiik' }
    ]
  },
  lolmatrix: {
    meta: 'Personal Project · 2 Repos · Data Sync & Matrix',
    title: 'League of Legends Matrix (LOL Matrix)',
    problem:
      'Matchup-lookup platform helping players explore champion matchup matrices, share practical experiences, and manage rune, skill-order, item-build, and summoner-spell recommendations.',
    architecture: [
      'Riot Data Dragon',
      'Sync & Filter Script',
      'Express.js + Sequelize + MySQL',
      'Next.js + Tailwind (Cookie JWT)'
    ],
    solutions: [
      'Built Data Dragon synchronization scripts filtering catalog data by target mode (Summoner\'s Rift items, CLASSIC summoner spells).',
      'Designed cookie-based JWT authentication flow across Next.js frontend (LOLMatrix-FE) and Express.js backend (LOLMatrix-BE).',
      'Implemented APIs for matchup matrix retrieval, matchup details, and community experience sharing.'
    ],
    links: [
      { label: 'GitHub: MikMiik', href: 'https://github.com/MikMiik' }
    ]
  }
};

export const BLOG_POSTS = {
  'nextu-v2-system-design': {
    slug: 'nextu-v2-system-design',
    category: 'Experience',
    date: '2026',
    title: 'NextU V2 — System Analysis & Design',
    fileName: 'nextu-v2-system-design.pdf',
    pdfUrl: './assets/docs/nextu-v2-system-design.pdf',
    tags: ['System Design', 'NextU V2', 'PDF']
  },
  'nextstay-v2-system-design': {
    slug: 'nextstay-v2-system-design',
    category: 'Experience',
    date: '2026',
    title: 'NextStay V2 — System Analysis & Design',
    fileName: 'nextstay-v2-system-design.pdf',
    pdfUrl: './assets/docs/nextstay-v2-system-design.pdf',
    tags: ['System Design', 'NextStay V2', 'PDF']
  },
  'asterisk-ip-block-incident-audit': {
    slug: 'asterisk-ip-block-incident-audit',
    category: 'Experience',
    date: 'Nov 2026',
    title: 'Asterisk Server IP Block Incident & Security Audit',
    tags: ['Incident Response', 'Linux', 'Security Audit', 'Networking'],
    metaCard: [
      '**Server:** `cat` (`210.245.95.11`)',
      '**Incident Detected:** November 2026',
      '**Affected Services:** Asterisk / FreePBX PBX, Zoiper, Apache (Sendy, Totmart, Giao thong), Exim, MySQL, Webmin',
      '**Status:** Root cause identified, full server security audit passed clean, and ISP (FPT) lifted all blocks.'
    ],
    sections: [
      {
        heading: '1. Incident Summary',
        blocks: [
          {
            type: 'p',
            text: 'In November 2026, during the deployment of a chatbot project for Di Chung\'s Express delivery service, the Asterisk PBX system became intermittent and the Zoiper softphone lost audio completely. Direct inspection of server `210.245.95.11` confirmed that core Asterisk services and local firewall rules (ports and IPs) were healthy with no internal blocking. Running `traceroute` revealed that outbound packets were being dropped at the ISP (FPT) edge toward international routes; reviewing the project source code confirmed dependencies on international DNS resolution, causing PBX processes to stall or time out whenever resolution failed.'
          },
          {
            type: 'p',
            text: 'Upon escalation, FPT reported that its monitoring system had flagged IP `210.245.95.11` for suspected outbound spam since March 2026 and applied a block on international outbound traffic and DNS port `53` starting August 13, 2026. Before requesting an unblock, a comprehensive security audit was conducted from the application layer (Asterisk/FreePBX, Apache, Sendy, WordPress) down to the network layer (Exim, NAT) and OS core (RAM, processes, crontab, SSH). The audit verified that the server was completely clean with no malware or spam-sending processes; the earlier alerts were background internet scanner noise or stale ISP rules. After submitting the audit findings, FPT lifted the block and all services returned to stable operation.'
          }
        ]
      },
      {
        heading: '2. Phase 1: Incident Onset & Network Isolation (Nov 2026)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Context:** Deploying a chatbot for Di Chung Express integrated with the Asterisk PBX system.',
              '**Symptoms:** Intermittent Asterisk PBX connectivity and complete loss of voice audio on Zoiper softphone clients.',
              '**Initial Server & Network Checks:** Local Asterisk services and server-side port/IP firewall rules showed no anomalies. Running `traceroute` to international destinations showed packet drops at FPT\'s international routing boundary. Source code review identified international DNS lookups that hung or timed out while port `53` and international egress were blocked.',
              '**ISP (FPT) Feedback:** FPT monitoring recorded suspected outbound spam traffic from `210.245.95.11` in March 2026 and enforced an international egress + DNS (`53`) block on August 13, 2026.'
            ]
          }
        ]
      },
      {
        heading: '3. Phase 2: Deep Security Audit (Asterisk to OS Core)',
        blocks: [
          {
            type: 'p',
            text: 'To conclusively verify whether the host was compromised or sending spam before requesting an ISP unblock, the following audit commands were executed directly on server `cat`.'
          },
          { type: 'h3', text: '3.1. Telephony Layer (Asterisk & FreePBX)' },
          {
            type: 'p',
            text: '**Command 1 — Scan FreePBX and web roots for suspicious socket/eval patterns:**'
          },
          {
            type: 'code',
            content: `grep -rnE "fsockopen|stream_socket_client|eval\\(\\\$_POST|base64_decode\\(" \\
  /var/www/html /var/www/html_orig /home/html/sendy /home/html/sestore.co /home/html/wp_taxiairport_vn /home/html/giaothong_new /home/html/dichvu.giaothong \\
  2>/dev/null | grep -vE "PHPMailer|smtp\\.php|Swift|Zend|Symfony|vendor/" | head -n 30`
          },
          {
            type: 'ul',
            items: [
              '**Result:** Only legitimate FreePBX module files were returned (`/var/www/html/admin/modules/bulkhandler`, `backup`, `dashboard`, `superfecta`, `userman`, `cdr`, `framework/utests`).',
              '**Conclusion:** FreePBX source code is clean with no injected malware.'
            ]
          },
          {
            type: 'p',
            text: '**Command 2 — Inspect running processes (`ps aux`) and per-user crontabs:**'
          },
          {
            type: 'code',
            content: `ps aux
for u in $(cut -f1 -d: /etc/passwd); do crontab -l -u $u 2>/dev/null | grep -v "^#" | sed "s/^/[$u] /"; done`
          },
          {
            type: 'ul',
            items: [
              '**Result:** `asterisk -f -U asterisk -G asterisk -vvvg -c` (PID `8335`) ran steadily (`1.2% CPU`, `1.2% MEM`). The `asterisk` crontab contained only standard tasks (`freepbx-cron-scheduler.php`, `fwconsole`, `backup.php`, `queue_reset_stats.php`, `schedtc.php`).',
              '**Conclusion:** Asterisk is completely clean and not abused for hidden background jobs.'
            ]
          },
          { type: 'h3', text: '3.2. Web Application Layer (Apache, Sendy, Totmart, WordPress)' },
          {
            type: 'p',
            text: '**Command 3 — Check web log sizes and last modification timestamps:**'
          },
          {
            type: 'code',
            content: 'ls -lh /var/log/httpd/* /home/*/logs/* 2>/dev/null'
          },
          {
            type: 'ul',
            items: [
              '**Result:** Two large active log sets stood out in 2026: `/home/html/logs/sendy_https-access_log` (`292M`, updated through `Nov 25 12:25`) with `sendy_https-error_log` (`116M`), and `/home/html/logs/totmart-https_access.log` (`45M`) with `totmart-error_log` (`56M`, stopped `Sep 8`).'
            ]
          },
          {
            type: 'p',
            text: '**Command 4 — Aggregate top `POST` endpoints and `HTTP 200` responses on Sendy:**'
          },
          {
            type: 'code',
            content: `awk '$6=="\\"POST" {print $7}' /home/html/logs/sendy_https-access_log | sort | uniq -c | sort -nr | head -n 15
awk '$6=="\\"POST" && $9=="200" {print $7}' /home/html/logs/sendy_https-access_log | grep -v "progress.php" | sort | uniq -c | sort -nr | head -n 20
grep -E '"POST (/ |/includes/create/(upload|test-send|send-now)\\.php)' /home/html/logs/sendy_https-access_log | grep "2026" | tail -n 25`
          },
          {
            type: 'ul',
            items: [
              '**Result:** Recorded `34,548` `POST /` (HTTP 200) requests from external IPs (`34.73.184.211`, `138.68.71.53`, `180.93.232.115`, etc.) carrying automated bot/scanner User-Agents (`PerplexityBot`, `ClaudeBot`, `Go-http-client`, `python-urllib3`, `Assetnote`), plus `2,215` requests to `POST /includes/subscribers/subscribe-form.php`.',
              '**Conclusion:** Because `sendy_https-access_log` (`292MB`) had not been rotated for over 7 years (2019–2026), `34,548` requests average only `12–15 requests/day`—normal internet scanner background noise rather than a spam outbreak.'
            ]
          },
          {
            type: 'p',
            text: '**Command 5 — Verify "Subscription Bombing" hypothesis on Sendy (Logs & MySQL):**'
          },
          {
            type: 'code',
            content: `grep "POST /includes/subscribers/subscribe-form.php" /home/html/logs/sendy_https-access_log | awk '{print substr($4,5,8)}' | uniq -c
mysql -h 127.0.0.1 -u local -p'***' sendy_mail_db -e "
SELECT id, app, name, opt_in, thankyou, goodbye FROM lists WHERE opt_in=1 OR thankyou=1;
SELECT confirmed, COUNT(*) AS total, FROM_UNIXTIME(MAX(timestamp)) AS latest_time FROM subscribers GROUP BY confirmed;
"`
          },
          {
            type: 'ul',
            items: [
              '**Result:** Requests to `subscribe-form.php` ceased in December 2020. The database contained only `confirmed = 1` records (`400,493` rows, latest `2026-08-18`) and zero `confirmed = 0` rows.',
              '**Conclusion:** Completely ruled out Sendy abuse for confirmation-email spam.'
            ]
          },
          {
            type: 'p',
            text: '**Command 6 — Inspect Sendy `uploads` and any `.php` files modified in 2026:**'
          },
          {
            type: 'code',
            content: `ls -la --full-time /home/html/sendy/uploads/ /home/html/sendy/uploads/* 2>/dev/null
find /home/html/wp_taxiairport_vn /home/html/sestore.co /home/html/dichvu.giaothong /var/www/html -type f -name "*.php" -newermt "2026-01-01" -ls 2>/dev/null`
          },
          {
            type: 'ul',
            items: [
              '**Result:** Sendy `uploads` contained only valid images (newest dated `2021-11-06`). Zero `.php` files were created or modified in 2026 across WordPress, Totmart, or FreePBX.',
              '**Conclusion:** No webshells or malicious scripts were uploaded to disk.'
            ]
          },
          {
            type: 'p',
            text: '**Command 7 — Review `totmart` and `giaothong` logs:**'
          },
          {
            type: 'code',
            content: `awk '{print substr($4,5,8)}' /home/html/logs/totmart-https_access.log | uniq -c
tail -n 20 /home/html/logs/totmart-error_log
tail -n 15 /home/html/logs/giaothong-error_log`
          },
          {
            type: 'ul',
            items: [
              '**Result:** Only search crawler traffic (`Applebot`) and routine 404s for `/robots.txt` and `/sitemap.xml`.',
              '**Conclusion:** No signs of exploitation.'
            ]
          },
          { type: 'h3', text: '3.3. Network, NAT & Mail Service Layer (Exim)' },
          {
            type: 'p',
            text: '**Command 8 — Inspect network interfaces, NAT tables, and IP forwarding (`ip_forward`):**'
          },
          {
            type: 'code',
            content: 'ip addr show ; iptables -t nat -L -n -v ; echo "ip_forward=$(cat /proc/sys/net/ipv4/ip_forward)"'
          },
          {
            type: 'ul',
            items: [
              '**Result:** Interface `eth0` held only `210.245.95.11/25`; NAT `PREROUTING/POSTROUTING/OUTPUT` chains were empty; `ip_forward=0`. Exim logs were clean with no outbound mail transactions.',
              '**Conclusion:** The server is not acting as a NAT gateway or forwarding traffic for any internal VM or device.'
            ]
          },
          { type: 'h3', text: '3.4. OS Core Layer (RAM, System Cron, SSH History)' },
          {
            type: 'p',
            text: '**Command 9 — Check processes running from deleted/temp paths and system crons:**'
          },
          {
            type: 'code',
            content: `ls -la /proc/*/exe 2>/dev/null | grep -E "deleted|/tmp|/dev/shm|/var/tmp"
grep -rnv "^#" /etc/crontab /etc/cron.d/ /etc/cron.hourly/ /etc/cron.daily/ 2>/dev/null`
          },
          {
            type: 'ul',
            items: [
              '**Result:** No hidden in-memory or temp-directory executables; all system crons (`logrotate`, `tmpwatch`, `exim-tidydb`, `clamscan`, `freshclam`) are standard.'
            ]
          },
          {
            type: 'p',
            text: '**Command 10 — Audit SSH & Webmin login history:**'
          },
          {
            type: 'code',
            content: `last -F | grep "2026" | head -n 20
last -F | grep -E "Mar 2026|Aug 2026"`
          },
          {
            type: 'ul',
            items: [
              '**Result:** All 2026 sessions originated from recognized admin IPs (`183.81.101.57`, `210.245.98.236`, `42.113.21.34`, `171.253.234.240`, `203.210.148.236`), with no unauthorized access.',
              '**Trap Test (`capture_post.php`):** Inspected `/tmp/botnet_payload.log` and tested `curl -I -s http://127.0.0.1/` (`HTTP/1.1 302 Found` pointing to `/var/www/html`). No malicious payloads were captured.'
            ]
          }
        ]
      },
      {
        heading: '4. Remediation Decisions & Outcome',
        blocks: [
          {
            type: 'ol',
            items: [
              '**Keep Local Firewall Rules Intact:** Ports `25, 465, 587` remained unchanged since the internal system was verified clean.',
              '**Remove Temporary Trap:** Avoided keeping `auto_prepend_file` active under `/home/html/` to eliminate any risk of logging legitimate user credentials.',
              '**Coordinate with ISP (FPT):** Based on the clean end-to-end audit from Asterisk down to the OS core, the sole cause of the outage was confirmed to be FPT\'s unremoved block rule from August 13, 2026.',
              '**Outcome:** Once FPT lifted the international outbound and DNS block, Asterisk, Zoiper, and the Express chatbot integration immediately resumed stable operation.'
            ]
          }
        ]
      }
    ]
  },
  'ssh-key-authentication-setup': {
    slug: 'ssh-key-authentication-setup',
    category: 'Learning',
    date: '2026',
    title: 'SSH Key Authentication Setup Guide (Windows to Linux)',
    tags: ['Linux', 'SSH', 'DevOps', 'Security'],
    sections: [
      {
        heading: 'Step 1: Generate an Ed25519 SSH Key Pair',
        blocks: [
          { type: 'p', text: '**Run on:** `[LOCAL MACHINE]` (Windows PowerShell)' },
          {
            type: 'code',
            content: 'ssh-keygen -t ed25519 -f $env:USERPROFILE\\.ssh\\id_ed25519_tenserver'
          },
          { type: 'p', text: '**Expected output:**' },
          {
            type: 'code',
            content: `Generating public/private ed25519 key pair.
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
Your identification has been saved in C:\\Users\\minh0\\.ssh\\id_ed25519_tenserver
Your public key has been saved in C:\\Users\\minh0\\.ssh\\id_ed25519_tenserver.pub
The key fingerprint is:
SHA256:xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx minh0@LAPTOP`
          }
        ]
      },
      {
        heading: 'Step 2: Copy the Public Key',
        blocks: [
          { type: 'p', text: '**Run on:** `[LOCAL MACHINE]`' },
          {
            type: 'code',
            content: 'Get-Content $env:USERPROFILE\\.ssh\\id_ed25519_tenserver.pub'
          },
          {
            type: 'p',
            text: '**Expected output:** Displays a **single line** starting with `ssh-ed25519`. Copy the entire line:'
          },
          {
            type: 'code',
            content: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOUaDaLGEQUX0kChPUS7TEVcmfClEGWk7kxcOdZIBi1R minh0@LAPTOP'
          }
        ]
      },
      {
        heading: 'Step 3: Install the Public Key on the Server & Set Permissions',
        blocks: [
          { type: 'p', text: '**Run on:** `[SERVER]` (Linux)' },
          {
            type: 'code',
            content: `mkdir -p ~/.ssh
echo "PASTE_SINGLE_LINE_PUBLIC_KEY_HERE" >> ~/.ssh/authorized_keys
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
ls -la ~/.ssh && wc -l ~/.ssh/authorized_keys`
          },
          {
            type: 'ul',
            items: [
              'The `.ssh` directory permission must be `drwx------` (`700`) and `authorized_keys` must be `-rw-------` (`600`), owned by the target user (not `root` when configuring a standard user).',
              'The line count of `authorized_keys` should match the exact number of keys added (each key occupies **one unbroken line**).'
            ]
          },
          {
            type: 'code',
            content: `drwx------ 2 nextu nextu 4096 Dec  9 23:45 .
drwxr-xr-x 6 nextu nextu 4096 Dec  9 23:40 ..
-rw------- 1 nextu nextu   99 Dec  9 23:45 authorized_keys
1 /home/nextu/.ssh/authorized_keys`
          },
          {
            type: 'note',
            text: 'Note: If the account was created with `useradd` without a password, run `sudo usermod -p \'*\' <username>` to clear the locked `!!` status in `/etc/shadow` so newer OpenSSH versions allow key login.'
          }
        ]
      },
      {
        heading: 'Step 4: Save a Quick-Connect SSH Alias',
        blocks: [
          {
            type: 'p',
            text: '**Run on:** `[LOCAL MACHINE]` (Windows PowerShell). Replace the host IP, username, and port with your server values:'
          },
          {
            type: 'code',
            content: `Add-Content -Path $env:USERPROFILE\\.ssh\\config -Value "\`nHost ten-server\`n    HostName 210.245.95.13\`n    User nextu\`n    Port 22\`n    IdentityFile ~/.ssh/id_ed25519_tenserver\`n    IdentitiesOnly yes"
Get-Content $env:USERPROFILE\\.ssh\\config | Select-Object -Last 6`
          },
          { type: 'p', text: '**Expected output:**' },
          {
            type: 'code',
            content: `Host ten-server
    HostName 210.245.95.13
    User nextu
    Port 22
    IdentityFile ~/.ssh/id_ed25519_tenserver
    IdentitiesOnly yes`
          }
        ]
      },
      {
        heading: 'Step 5: Verify Passwordless Key Login',
        blocks: [
          { type: 'p', text: '**Run on:** `[LOCAL MACHINE]`' },
          { type: 'code', content: 'ssh ten-server' },
          {
            type: 'p',
            text: '**Expected output:** Drops straight into the server shell **without prompting for `password:`** (on the first connection, type `yes` and press `Enter` to trust the host fingerprint):'
          },
          { type: 'code', content: 'Welcome to Ubuntu ...' }
        ]
      },
      {
        heading: 'Step 6: Disable Password & Root Login (Optional Hardening)',
        blocks: [
          {
            type: 'note',
            text: 'Only perform this step after Step 5 succeeds with SSH key authentication.'
          },
          { type: 'p', text: '**Run on:** `[SERVER]` (Linux)' },
          {
            type: 'code',
            content: `sudo sed -i 's/^#*PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo sed -i 's/^#*PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config
sudo sshd -t && sudo systemctl restart ssh`
          },
          {
            type: 'ul',
            items: [
              '`sudo sshd -t` returns no errors (valid configuration) and the SSH daemon restarts cleanly.',
              'Attempting to connect from another machine without the private key is immediately rejected:'
            ]
          },
          {
            type: 'code',
            content: 'server@ip: Permission denied (publickey).'
          }
        ]
      }
    ]
  },
  'vps-deployment-workflow': {
    slug: 'vps-deployment-workflow',
    category: 'Learning',
    date: '2026',
    title: 'VPS & Nginx Deployment Workflow (Diagram)',
    fileName: 'Workflow.drawio.html',
    diagramUrl: './assets/docs/Workflow.drawio.html',
    intro:
      'End-to-end Ubuntu VPS deployment workflow covering DNS records, user and sudo provisioning, Nginx installation and virtual host symlinks, Node.js and PM2 process management, frontend build publishing, and WebSocket reverse proxy configuration. Embedded directly from the original Draw.io export with interactive zoom, pan, and lightbox controls preserved.',
    tags: ['DevOps', 'Nginx', 'PM2', 'Draw.io']
  }
};
