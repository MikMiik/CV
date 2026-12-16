export const CASE_STUDIES = {
  nextu: {
    meta: 'Production · AI-Assisted · Jan 2026 – Present · Team of 2',
    title: 'NextU Ecosystem (Next Universe & NextStay)',
    problem:
      'Dual-platform co-living and rental marketplace ecosystem evolving from initial V1 products into redesigned V2 architectures aligned with a membership-driven co-living chain (NextU) and a multi-brand rental marketplace (NextStay).',
    architecture: [
      'Next.js Customer & Admin Portals',
      'NextU (C# / ASP.NET · SQL Server)',
      'NextStay (Express.js · MySQL)',
      'Docker · Nginx · RabbitMQ · Redis'
    ],
    solutions: [
      'NextU (nextu.vn & Admin Portal): Built responsive Next.js interfaces, refactored C# / ASP.NET APIs with SQL Server, and led the V2 redesign unifying chain-wide operations, room bookings, membership service plans, events, and partner distribution.',
      'NextStay (nextstay.vn & Admin Portal): Built the rental discovery platform with Next.js, Express.js, and MySQL, then re-architected it into a V2 multi-brand marketplace supporting independent agent leads, verified partner brands, online booking, and automated commission settlement.',
      'DevOps & Operations: Managed end-to-end production deployments, server environment configurations, monitoring, and backup workflows.'
    ],
    links: [
      { label: 'nextu.vn', href: 'https://nextu.vn/' },
      { label: 'nextstay.vn', href: 'https://nextstay.vn/' },
      { label: 'NextU V2 PDF', href: './post.html?slug=nextu-v2-system-design' },
      { label: 'NextStay V2 PDF', href: './post.html?slug=nextstay-v2-system-design' }
    ]
  },
  tyhh: {
    meta: 'Personal · Hand-coded · Last commit: Jan 11, 2026 · 3 Repos',
    title: 'Online Video Learning Platform (Tyhh)',
    problem:
      'Full-stack Learning Management System supporting teacher course and schedule management, student learning via video and documents, and an interactive Playground Virtual Lab for chemical combinations.',
    architecture: [
      'TYHH-MUI (React · Redux · MUI)',
      'TYHH-ADMIN (Next.js · TS · Tailwind · Shadcn)',
      'TYHH-BE (Express.js · Sequelize · MySQL)',
      'WebSocket · JWT · OAuth · Nodemailer'
    ],
    solutions: [
      'Built end-to-end LMS workflows for teachers and students, including course/schedule management, video/document lessons, student ranking, and an interactive chemical combination Playground Virtual Lab.',
      'Implemented real-time notifications and live comment systems using WebSockets alongside transactional email delivery with Nodemailer.',
      'Designed secure JWT & OAuth authentication with role-based access control (RBAC) across separate student frontend and Next.js/Shadcn admin portal.'
    ],
    links: [
      { label: 'TYHH-MUI', href: 'https://github.com/MikMiik/TYHH-MUI' },
      { label: 'TYHH-BE', href: 'https://github.com/MikMiik/TYHH-BE' },
      { label: 'TYHH-ADMIN', href: 'https://github.com/MikMiik/TYHH-ADMIN' }
    ]
  },
  lolmatrix: {
    meta: 'Personal · AI-Assisted · Last commit: May 7, 2026 · 2 Repos',
    title: 'League of Legends Matrix (LOL Matrix)',
    problem:
      'Full-stack matchup-lookup platform designed to guide new League of Legends players through interactive champion matchup matrices and community-shared build recommendations.',
    architecture: [
      'Riot Data Dragon',
      'Mode-Filtered Sync Scripts',
      'LOLMatrix-BE (Express.js · Sequelize · MySQL)',
      'LOLMatrix-FE (Next.js · Tailwind · Cookie JWT)'
    ],
    solutions: [
      'Developed responsive frontend flows for exploring champion matchup matrices, inspecting matchup details, and publishing rune, skill-order, item-build, and summoner-spell recommendations.',
      'Built automated Riot Data Dragon synchronization scripts filtered by target game mode (Summoner\'s Rift items, CLASSIC summoner spells) to maintain clean catalog data.',
      'Designed cookie-based JWT authentication and RESTful APIs for catalog sync, matchup matrix retrieval, and community experience sharing.'
    ],
    links: [
      { label: 'LOLMatrix-FE', href: 'https://github.com/MikMiik/LOLMatrix-FE' },
      { label: 'LOLMatrix-BE', href: 'https://github.com/MikMiik/LOLMatrix-BE' }
    ]
  },
  blogk: {
    meta: 'Personal · Hand-coded · Last commit: Aug 10, 2025 · 2 Repos',
    title: 'Multi-author Blog (Blogk)',
    problem:
      'Multi-author publishing and social reading platform combining user/post management, social engagement, real-time messaging, and an integrated OpenAI assistant.',
    architecture: [
      'BlogkUI (React · Redux · SCSS)',
      'BlogkApi (Express.js · Sequelize · MySQL)',
      'WebSocket (Chat & Push Notifications)',
      'OpenAI Chatbot · JWT · OAuth · Nodemailer'
    ],
    solutions: [
      'Built multi-author user and post management alongside full social interactions including follows, likes, and nested comments.',
      'Implemented real-time one-to-one messaging and instant push notifications using WebSockets, paired with Nodemailer email workflows.',
      'Integrated an OpenAI-powered chatbot directly into the platform and secured sessions with JWT and OAuth authentication.'
    ],
    links: [
      { label: 'BlogkUI', href: 'https://github.com/MikMiik/BlogkUI' },
      { label: 'BlogkApi', href: 'https://github.com/MikMiik/BlogkApi' }
    ]
  },
  nettruyen: {
    meta: 'Personal · Hand-coded · Last commit: Sep 28, 2025 · 1 Repo',
    title: 'Nettruyen Crawler + Reading Platform',
    problem:
      'Automated manga aggregation and reading platform maintaining a large, continuously updated library systematically organized by genre and chapter.',
    architecture: [
      'Puppeteer Automated Crawler',
      'Express.js · Sequelize · MySQL',
      'React Catalog & Chapter Reader UI'
    ],
    solutions: [
      'Built an automated Puppeteer web crawler to scrape, normalize, and periodically update manga metadata, genres, and chapters into a relational MySQL database.',
      'Implemented a clean React reading interface with genre-filtered catalog browsing and sequential chapter reader pages.',
      'Developed Express.js & Sequelize backend APIs for efficient content delivery while reusing the authentication and notification stack from prior projects.'
    ],
    links: [
      { label: 'NettruyenFull', href: 'https://github.com/MikMiik/NettruyenFull' }
    ]
  }
};

export const BLOG_POSTS = {
  'linux-storage-audit-and-allocation': {
    slug: 'linux-storage-audit-and-allocation',
    category: 'Experience · Learning',
    date: 'Dec 16, 2026',
    title: 'Multi-Disk LVM Storage Audit, Docker Mounts & df -h / lsblk -f Architecture',
    fileName: 'Linux_Storage_Architecture_LVM_and_df-h_EN.pdf',
    pdfUrl: './assets/docs/Linux_Storage_Architecture_LVM_and_df-h_EN.pdf',
    pdfHeading: 'Learning Deep-Dive: Linux Storage Architecture, LVM, df -h & lsblk -f (PDF)',
    tags: ['Linux', 'LVM', 'Docker', 'Storage', 'Operations', 'PDF'],
    sections: [
      {
        heading: '1. Context & Problem',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Goal:** Allocate safe disk space on a CentOS server to migrate an incoming project from another host.',
              '**Symptom:** `df -h` showed `/home` at **93%** (`135G / 145G`), while two unfamiliar mount points appeared under `/root/home1` (`150G`) and `/root/home2` (`223G`, `69G` free) backed by an older `centos_old` Volume Group.',
              '**Objective:** Audit the physical disks, LVM layout, and active process dependencies before deleting, merging, or reusing any volume.'
            ]
          }
        ]
      },
      {
        heading: '2. Storage Architecture & Risk Audit',
        blocks: [
          {
            type: 'p',
            text: 'Running `lsblk -f`, `pvs`, and `vgs` revealed **three separate physical disks** (`sda`, `sdb`, `sdc`) organized into two independent Volume Groups:'
          },
          {
            type: 'table',
            headers: ['Disk / Partition', 'Volume Group', 'Size', 'Logical Volumes', 'Role'],
            rows: [
              ['`/dev/sda2` (`sda` 200G)', '`centos`', '199.51G', '`centos-root` (`/` 50G), `centos-home` (`/home` 145G), `centos-swap`', 'Active OS'],
              ['`/dev/sdb2` (`sdb` 190G)', '`centos_old`', '189.51G', '`centos_old-root` (`/root/home1` 150G), `centos_old-home` (`/root/home2` 223G), `centos_old-swap` (inactive)', 'Legacy OS disk 1'],
              ['`/dev/sdc` (raw 200G)', '`centos_old`', '200.00G', 'Pooled with `sdb2` into `centos_old` (389.50G total)', 'Legacy expansion disk']
            ]
          },
          {
            type: 'p',
            text: 'Checking active references uncovered **two critical hidden risks**:'
          },
          {
            type: 'ol',
            items: [
              {
                text: '**`/root/home2` was actively bind-mounted by a running Docker container:**',
                subItems: [
                  '`lsof +f -- /root/home1 /root/home2` returned **empty** because Docker containers run inside isolated mount namespaces.',
                  'Inspecting containers via `docker inspect` revealed a live service bind-mounting `/root/home2/<app-service>/data` (`87G` total). Unmounting `/root/home2` or wiping `centos_old` blindly would break production data.'
                ]
              },
              {
                text: '**`/root/home1` and `/root/home2` were missing from `/etc/fstab` (reboot data-loss trap):**',
                subItems: [
                  'Searching `/etc/fstab`, `/etc/systemd/system/`, and `/etc/nginx/` for `/root/home[12]` returned nothing—meaning both volumes were mounted manually in kernel RAM only.',
                  'On reboot, Linux clears manual mounts and reads `/etc/fstab`. The data remains intact on `sdb`/`sdc`, but `/root/home2` reverts to an empty directory on `/` (`50G`).',
                  'If Docker starts with `restart: always` or `unless-stopped`, the daemon creates an empty `/root/home2/<app-service>/data` on `/`, causing a **double failure**: the app boots with blank data, and new writes risk filling `/` (only ~22G free) while getting shadowed if `/root/home2` is later remounted.'
                ]
              }
            ]
          }
        ]
      },
      {
        heading: '3. Options Evaluated & Decision',
        blocks: [
          {
            type: 'table',
            headers: ['Criterion', 'Option A: Merge `centos_old` into `centos`', 'Option B: Detach `/dev/sdc` (200G) only', 'Option C: Reuse `centos_old-home` directly'],
            rows: [
              ['**Capacity gained**', '`/home` expands from 145G → ~534G', '+200G to `/home`', '**69G** free immediately (~130G if legacy folders cleaned)'],
              ['**Complexity & Risk**', 'Medium (relocate 87G container, `vgremove`, `vgextend`, `lvextend -r`)', '**High** (XFS cannot shrink; requires backup, LV recreate, `pvmove`)', '**Lowest** (zero LVM changes; only persist mount in `/etc/fstab`)']
            ]
          },
          {
            type: 'callout',
            title: '**Decision: Option C (Lowest-Risk Path)**',
            paragraphs: [
              'Because the incoming project has a small footprint, we chose **Option C**: deploy it onto `centos_old-home` (`69G` free) **without altering LVM or repartitioning disks**. This avoids touching `/home` (93% full), keeps the live `87G` Docker workload untouched, and avoids risky XFS backup/recreate steps.'
            ]
          }
        ]
      },
      {
        heading: '4. Safe Execution Checklist',
        blocks: [
          {
            type: 'ol',
            items: [
              {
                text: '**Persist the mount in `/etc/fstab` using UUID:**',
                subItems: [
                  'Look up the volume UUID with `blkid /dev/mapper/centos_old-home`.',
                  'Add `UUID=<volume-uuid>  /root/home2  xfs  defaults,nofail  0  0` to `/etc/fstab` and verify with `mount -a` and `findmnt /root/home2`.'
                ]
              },
              {
                text: '**Handle `/root` traversal permissions for non-root services:**',
                subItems: [
                  'Because `/root` defaults to `700`, non-root workers (`nginx`, `node`) hit `Permission Denied` underneath `/root/home2`.',
                  'Either expose a clean path via `mount --bind /root/home2/<project> /srv/<project>` (persisted in `/etc/fstab`), or grant traversal-only permission (`chmod o+x /root` / ACL).'
                ]
              },
              '**Verify target writes:** Confirm with `df -h` that new project files consume space on `/dev/mapper/centos_old-home` rather than `/` or `/home`.'
            ]
          }
        ]
      }
    ]
  },
  'journey-of-a-request': {
    slug: 'journey-of-a-request',
    category: 'Learning',
    date: 'Dec 13, 2026',
    title: 'Journey of a Request: From Browser to Database',
    tags: ['Networking', 'Cloud VPC', 'Architecture', 'Security'],
    sections: [
      {
        heading: 'Overview Flow Diagram',
        blocks: [
          {
            type: 'code',
            content: `[PUBLIC INTERNET]
(1) Client ──▶ (2) DNS ──▶ (3) Edge / CDN (WAF, DDoS, Cache, TLS)
                                  │
                                  ▼
[INSIDE VPC - PRIVATE CLOUD NETWORK]
                     (4) Internet Gateway (IGW)
                                  │
                                  ▼
                  (5) NACL (Subnet-level Firewall)
                                  │
      ┌───────────────────────────┴───────────────────────────┐
      ▼ [PUBLIC SUBNET]                                       │
(6) Load Balancer (L4 / L7)                                   │
      │                                                       │
      ▼                                                       │
(7) Security Group (Instance-level Firewall)                  │
      │                                                       │
      ▼ [PRIVATE SUBNET - APP LAYER]                          │
(8) API Gateway / Reverse Proxy (Nginx) / Ingress (K8s)       │
      │                                                       │
      ▼                                                       │
(9) Web Server (Kestrel, Tomcat, Gunicorn, Node...)           │
      │                                                       │
      ▼                                                       │
(10) Middleware (Logging, Exception, AuthN, AuthZ)            │
      │                                                       │
      ▼                                                       │
(11) Filter (Validation, Model Binding)                       │
      │                                                       │
      ▼                                                       │
(12) Controller (Business Logic)                              │
      │                                                       │
      ▼ [PRIVATE SUBNET - DATA LAYER]                         │
(13) Database (PostgreSQL, MySQL...) & Cache (Redis)`
          }
        ]
      },
      {
        heading: 'Details of the 13 Request Stages',
        blocks: [
          { type: 'h3', text: 'Part 1: Public Internet (Client Side & Edge Layer)' },
          { type: 'p', text: '**Stage 1: Client (Browser / Mobile App)**' },
          {
            type: 'ul',
            items: [
              '**Role:** Initiates and sends the request (e.g., `GET /api/don-hang`, `Host: shop.vn`, `Accept: application/json`).',
              '**Security:** Uses **HTTPS** to encrypt data in transit and prevent eavesdropping (Man-in-the-Middle).'
            ]
          },
          { type: 'p', text: '**Stage 2: DNS (Domain Name System)**' },
          {
            type: 'ul',
            items: [
              '**Role:** Acts like a phone book, resolving a human-readable domain (`shop.vn`) into an IP address (`203.0.113.10`).',
              '**Scaling (Large Systems):** Uses **GeoDNS** or **Anycast Routing** to automatically return the IP address of the server geographically closest to the user (e.g., routing users in Vietnam to a Singapore server instead of the US) to reduce latency.'
            ]
          },
          { type: 'p', text: '**Stage 3: Edge / CDN (Content Delivery Network)**' },
          {
            type: 'callout',
            title: '**Explanation: Are Edge and CDN the same thing?**',
            paragraphs: ['**Not exactly the same, but they work hand in hand.**'],
            items: [
              '**Edge:** Refers to the **location** of servers distributed as close to users as possible (rather than centralized in a single origin data center).',
              '**CDN:** Refers to the **service/network** running on those Edge servers. Originally used only to cache images, videos, JS/CSS for faster loading, providers like Cloudflare and AWS CloudFront now run security checks and edge code there as well—so in practice it is commonly referred to together as the **Edge / CDN** layer.'
            ]
          },
          { type: 'p', text: 'Key responsibilities performed here:' },
          {
            type: 'ul',
            items: [
              '**DDoS Protection:** Absorbs and blocks massive waves of junk traffic before they ever reach core infrastructure.',
              '**WAF (Web Application Firewall):** Detects and blocks malicious payloads such as SQL Injection (`\' OR 1=1 --`) and XSS.',
              '**Bot Management:** Scores and classifies traffic between real users and automated bots (e.g., high bot score → block or show CAPTCHA).',
              '**TLS Termination:** Decrypts HTTPS right at the edge so request contents can be inspected while offloading CPU work from internal servers.',
              '**Static File Caching:** Serves images, CSS, JS, and HTML directly from edge caches near the user without hitting the origin server.'
            ]
          },
          { type: 'h3', text: 'Part 2: Inside VPC (Virtual Private Cloud)' },
          {
            type: 'callout',
            title: '**Explanation: What is a VPC? If using a VPS (without Cloud), is there a private network?**',
            items: [
              '**VPC (Virtual Private Cloud):** Imagine renting space inside a huge apartment building (AWS, Google Cloud, Azure). A VPC is your **enclosed apartment with walls and a private LAN** inside it (e.g., internal CIDR `10.0.0.0/16`). All your servers and databases communicate over private IPs, completely isolated from neighbors.',
              {
                text: '**What if you use a VPS?**',
                subItems: [
                  'With a **single standalone VPS** (Viettel, Vultr, DigitalOcean...), it usually connects directly to the Internet with one Public IP. You do not need a complex VPC—protect it directly with a host firewall (`UFW`, `iptables`) and run Nginx + App + DB on the same machine (with the DB listening only on `127.0.0.1`).',
                  'With **multiple VPS instances** separating App and DB: most modern VPS providers (DigitalOcean, Hetzner, Vultr...) offer free **Private Network / VPC** features to link VPSs via private IPs, or you can build a virtual private mesh using a VPN such as **WireGuard** or **Tailscale**.'
                ]
              }
            ]
          },
          { type: 'p', text: '**Stage 4: Internet Gateway (IGW)**' },
          {
            type: 'ul',
            items: [
              '**Role:** Acts as the **"single gateway"** between your private VPC and the public Internet. Without an attached Internet Gateway, all servers inside the VPC are completely isolated—unable to receive inbound requests or reach the Internet.',
              '**Real-world Cloud Configuration:** An IGW itself has no IP and requires no bandwidth sizing (Cloud scales it automatically). You wire it through **two tables** in the cloud console (e.g., AWS VPC Console):'
            ]
          },
          { type: 'p', text: '**Step 1: Create an IGW and Attach it to the VPC** *(1 VPC can attach at most 1 IGW)*' },
          {
            type: 'table',
            headers: ['Internet Gateway ID', 'Name', 'State', 'VPC ID'],
            rows: [['`igw-0a1b2c3d4e`', '`shop-prod-igw`', '**Attached**', '`vpc-0987654321` (`10.0.0.0/16`)']]
          },
          {
            type: 'p',
            text: '**Step 2: Declare routes in the Route Table** — Attaching an IGW is not enough; you must specify **which Subnet** can route through it by adding rules to the Public Subnet\'s **Route Table**:'
          },
          {
            type: 'table',
            headers: ['Destination', 'Target', 'Meaning'],
            rows: [
              ['`10.0.0.0/16`', '`local`', 'Traffic destined for machines **inside the same VPC** stays internal.'],
              ['`0.0.0.0/0`', '`igw-0a1b2c3d4e`', '**All other traffic** (to/from the Internet) routes through this IGW.']
            ]
          },
          {
            type: 'ul',
            items: [
              '**Under the hood (1:1 NAT):** When an Internet packet arrives at a Load Balancer/Server Public IP (e.g., `203.0.113.7`), the IGW automatically maps (1-to-1 NAT) it to the corresponding Private IP inside the VPC (e.g., `10.0.1.50`) and vice versa on the response.'
            ]
          },
          { type: 'p', text: '**Stage 5: NACL (Network Access Control List) & Subnet Segmentation**' },
          {
            type: 'callout',
            title: '**Explanation: What are Subnet, Public Subnet, and Private Subnet?**',
            paragraphs: ['Inside your large **VPC** apartment (`10.0.0.0/16`), you divide space into "rooms" called **Subnets**:'],
            items: [
              '**Public Subnet (Living Room):** A subnet whose **Route Table points `0.0.0.0/0` to an Internet Gateway** (as in Stage 4). Machines here receive Public IPs so the **Internet can reach them directly** (typically only Load Balancers or a Bastion Host).',
              '**Private Subnet (Bedroom / Vault):** A subnet whose Route Table **does NOT point to an Internet Gateway**. The Internet cannot see or call into it (used to hide App Servers, API Gateways, and Databases). *(Note: If a machine in a Private Subnet needs outbound Internet access for OS updates, it routes through a **NAT Gateway** placed in the Public Subnet.)*'
            ]
          },
          {
            type: 'p',
            text: '**What does a Subnet-level Firewall (NACL) look like?** It is an ordered list of numbered rules (lowest to highest) applied to all inbound/outbound subnet traffic. The system evaluates top-down and executes the first matching rule:'
          },
          {
            type: 'table',
            headers: ['Rule #', 'Protocol', 'Port', 'Source IP', 'Action'],
            rows: [
              ['**100**', 'TCP', '443 (HTTPS)', '`0.0.0.0/0` (Anywhere)', '**ALLOW**'],
              ['**110**', 'ALL', 'ALL', '`198.51.100.5/32` (Attacker IP)', '**DENY**'],
              ['**`*`** (Default)', 'ALL', 'ALL', '`0.0.0.0/0`', '**DENY** (Deny all)']
            ]
          },
          {
            type: 'ul',
            items: [
              '**Technical Characteristic:** NACLs are **Stateless**, meaning you must configure rules for **both Inbound and Outbound** traffic.'
            ]
          },
          { type: 'p', text: '**Stage 6: Load Balancer**' },
          {
            type: 'ul',
            items: [
              '**Location:** Usually placed in the **Public Subnet**.',
              '**Role:** Evenly distributes requests across backend servers and runs periodic **Health Checks** to automatically bypass unhealthy or hung instances.',
              {
                text: '**Classification by OSI Model:**',
                subItems: [
                  '**Layer 4 (Transport - NLB):** Sees only IP addresses and Ports (e.g., `203.0.113.7:443`). Extremely fast with minimal latency.',
                  '**Layer 7 (Application - ALB):** Inspects HTTP content such as Path (`/api/don-hang`), Headers (`Authorization`), and Cookies for intelligent routing.'
                ]
              }
            ]
          },
          { type: 'p', text: '**Stage 7: Security Group (SG)**' },
          {
            type: 'ul',
            items: [
              '**Role:** Firewall attached directly to **individual servers/resources** (Instance-level), unlike NACLs which protect an entire Subnet.',
              '**Example Rule:** Allow inbound traffic only from the Load Balancer; any direct connection attempt from outside is blocked.',
              '**Technical Characteristic:** Unlike NACLs, Security Groups are **Stateful**—if an inbound request is allowed, the outbound response is automatically permitted.'
            ]
          },
          { type: 'h3', text: 'Part 3: Private Subnet — Application Layer' },
          { type: 'p', text: '**Stage 8: API Gateway / Reverse Proxy / Ingress**' },
          {
            type: 'p',
            text: 'From this stage onward, the entire system sits safely inside the **Private Subnet**. Depending on architecture, this component may be an **API Gateway** (Kong, AWS API Gateway), **Reverse Proxy** (Nginx, HAProxy), or **Ingress** (in Kubernetes).'
          },
          {
            type: 'ul',
            items: [
              '**Routing:** A single entry point dispatching to multiple backend Microservices (e.g., `/api/don-hang` → Order Service; `/api/thanh-toan` → Payment Service).',
              '**Global Rate Limiting:** Throttles API call frequency to prevent overload (exceeding threshold → returns HTTP `429 Too Many Requests`).',
              '**Preliminary Token Verification:** Validates JWT/Token signatures (missing or invalid → returns HTTP `401 Unauthorized`).',
              {
                text: '**Resource Limits:**',
                subItems: [
                  'Body size limits (too large → returns HTTP `413 Payload Too Large`).',
                  'Timeout limits (processing too long → returns HTTP `504 Gateway Timeout`).'
                ]
              }
            ]
          },
          { type: 'p', text: '**Stage 9: Application Web Server**' },
          {
            type: 'ul',
            items: [
              '**Role:** Accepts HTTP connections from the Gateway/Proxy and parses packets into Request/Response objects for the language runtime.',
              '**Examples:** Kestrel (C#/.NET), Tomcat/Netty (Java), Gunicorn/Uvicorn (Python), Node.js HTTP Server.'
            ]
          },
          { type: 'p', text: '**Stage 10: Middleware (Pipeline)**' },
          {
            type: 'p',
            text: 'Requests pass sequentially through a chain of processing layers (for example, in .NET `Program.cs`):'
          },
          {
            type: 'ol',
            items: [
              '`ExceptionHandler`: **Must come first** to catch all exceptions thrown by downstream layers and return a standardized error format.',
              '`HttpLogging`: Records request/response logs for debugging and monitoring.',
              '`Authentication`: Verifies user identity (Who are you?).',
              '`Authorization`: Performs basic role checks (Do you have the Admin/User role to call this API?).',
              '`RateLimiter`: Enforces finer-grained rate limits (per User ID or subscription tier).'
            ]
          },
          { type: 'p', text: '**Stage 11: Filter (Input Validation)**' },
          {
            type: 'ul',
            items: [
              '**Role:** Validates incoming payload integrity before entering business logic (e.g., `[ValidateModel]`, DTO Validation).',
              '**Result:** If required fields are missing or malformed → immediately returns HTTP `400 Bad Request`.'
            ]
          },
          { type: 'p', text: '**Stage 12: Controller (Business Logic)**' },
          {
            type: 'ul',
            items: [
              '**Role:** Receives sanitized data (e.g., `DonHangController.Tao()`) and invokes Service/Domain layers to execute complex business logic (inventory checks, pricing calculations, resource ownership checks...).'
            ]
          },
          { type: 'h3', text: 'Part 4: Private Subnet — Data Layer' },
          { type: 'p', text: '**Stage 13: Database & Cache (Redis)**' },
          {
            type: 'ul',
            items: [
              '**Location:** Placed in a **separate Private Subnet** (Database Subnet), completely isolated from external access.',
              '**Role:** Persists durable data (PostgreSQL, MySQL, MongoDB...) and serves high-speed cached lookups (Redis). Only App-layer instances permitted in the Security Group may connect here.'
            ]
          },
          {
            type: 'image',
            src: './assets/images/request-journey.jpg',
            alt: 'Journey of a Request from Browser to Database diagram',
            caption: 'Request Journey Diagram — Public Internet, VPC Subnets, App Layer & Data Layer'
          }
        ]
      },
      {
        heading: 'Interview Tip: "Where Should You Block Requests?"',
        blocks: [
          {
            type: 'p',
            text: 'When interviewers ask this question, structure your answer around **Defense in Depth** with 3 key points:'
          },
          {
            type: 'ol',
            items: [
              {
                text: '**Block as early as possible (Fail Fast, Save Cost):**',
                subItems: [
                  'The deeper a junk request travels into the system (consuming bandwidth, CPU, RAM, DB connections), the more expensive it becomes to handle.',
                  '**Practice:** Block DDoS, Bots, and SQL Injection right at **Edge / CDN**. Enforce global Rate Limits and oversized payload checks at the **API Gateway**.'
                ]
              },
              {
                text: '**Separate system authentication from business authorization:**',
                subItems: [
                  '**Middleware:** Used for identity verification (Authentication) and user-based Rate Limiting.',
                  '**Code (Controller/Service):** Used to verify **business-level authorization** (e.g., *Is User A the owner of Order #123 allowed to cancel it?*).'
                ]
              },
              {
                text: '**Keep the Database strictly hidden:**',
                subItems: [
                  'Databases and Redis **must** reside inside a **dedicated Private Subnet** and never expose a Public IP. Allow internal connections only from the Application tier via Security Groups.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  'overview-of-csrf-and-xss': {
    slug: 'overview-of-csrf-and-xss',
    category: 'Learning',
    date: 'Dec 13, 2026',
    title: 'Overview of CSRF and XSS',
    tags: ['Security', 'Web', 'CSRF', 'XSS'],
    sections: [
      {
        heading: '1. CSRF (Cross-Site Request Forgery)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Problem:** Exploits the browser\'s automatic attachment of cookies (containing login sessions) whenever a request is sent to a target domain. An attacker tricks a victim\'s browser into performing unauthorized actions on a site where the victim is already authenticated.',
              '**Symptoms:** The browser silently fires state-changing requests (`POST`, `PUT`, `DELETE`) to the target system when the user visits an untrusted site or clicks a malicious link.',
              '**Impact:** Executes actions on behalf of the victim under their own permissions (transferring funds, changing email/password, deleting data, granting admin roles) without needing their username or password.',
              {
                text: '**Mitigations:**',
                subItems: [
                  'Use **Double-Submit Cookie** or **Synchronizer Token** patterns (matching a token between a Cookie and the `X-CSRF-Token` header).',
                  'Set cookie attributes `SameSite=Lax` or `Strict`.',
                  'Validate `Origin` / `Referer` headers on the server and configure strict CORS policies.'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Step-by-Step CSRF Attack Flow' },
          {
            type: 'ol',
            items: [
              '**Legitimate Login:** The victim logs into `target.com`. The server issues an `accessToken` cookie, which the browser stores. The victim does not log out.',
              '**Visiting an Untrusted Site:** In another tab, the victim clicks a link leading to `attacker.com`.',
              '**Silent Request Triggered:** `attacker.com` automatically submits a hidden `<form>` or runs `fetch` sending `POST https://api.target.com/change-email` with the attacker\'s email.',
              '**Browser Attaches Cookie Automatically:** Seeing a request to `target.com`, the browser automatically includes the stored `accessToken` cookie (unless blocked by `SameSite`).',
              {
                text: '**Outcome:**',
                subItems: [
                  '*Without CSRF protection:* The server sees a valid `accessToken` → updates the email successfully.',
                  '*With Double-Submit Cookie:* `attacker.com` cannot read `target.com`\'s `csrfToken` cookie (due to Same-Origin Policy) and thus cannot attach a matching `X-CSRF-Token` header → the server returns `403 Forbidden`.'
                ]
              }
            ]
          }
        ]
      },
      {
        heading: '2. XSS (Cross-Site Scripting)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Problem:** The application fails to sanitize or encode input/output data, allowing an attacker to inject malicious JavaScript directly into a web page. The victim\'s browser trusts and executes that script as legitimate site code.',
              '**Symptoms:** Unexpected JavaScript executes when a user opens a page (via URL parameters, search inputs, comments, or stored posts). Outbound requests leaking data to external domains or unexpected UI alterations may appear.',
              {
                text: '**Impact:**',
                subItems: [
                  'Steals sensitive browser data (`localStorage`, `sessionStorage`, and cookies lacking `HttpOnly`).',
                  'Completely bypasses CSRF defenses (because the malicious script runs on the same origin, reads `csrfToken`, and makes valid API calls).',
                  'Captures keystrokes (keylogging), redirects to phishing pages, or defaces the UI.'
                ]
              },
              {
                text: '**Mitigations:**',
                subItems: [
                  '**Output Encoding / Escaping:** Encode data before rendering to HTML (avoid `dangerouslySetInnerHTML` and `innerHTML`; use `DOMPurify` when HTML rendering is strictly required).',
                  '**Content Security Policy (CSP):** Configure response headers restricting allowed script sources (`script-src \'self\'`).',
                  'Set the `HttpOnly` flag on authentication cookies (`accessToken`, `refreshToken`) so JavaScript cannot read their raw values.'
                ]
              }
            ]
          },
          { type: 'h3', text: 'Step-by-Step XSS Attack Flow' },
          {
            type: 'ol',
            items: [
              '**Script Injection:** An attacker posts a comment containing `<script>...</script>` on `target.com` (because the system fails to filter/escape input).',
              '**Victim Opens Page:** The victim visits the page displaying that comment on `target.com`.',
              '**Same-Origin Execution:** The victim\'s browser loads the page and executes the malicious `<script>` under `target.com`\'s own origin and privileges.',
              {
                text: '**Malicious Actions:**',
                subItems: [
                  '*Data Theft:* Reads `localStorage` or `document.cookie` (any cookie without `HttpOnly`) and silently exfiltrates them to `attacker.com`.',
                  '*Bypassing CSRF:* Reads `csrfToken` from `document.cookie`, attaches it to `X-CSRF-Token`, and calls `fetch` to change the email or transfer funds. The server sees matching Cookie and Header → allows the request.'
                ]
              }
            ]
          }
        ]
      },
      {
        heading: '3. CSRF vs XSS Comparison',
        blocks: [
          {
            type: 'table',
            headers: ['Criteria', 'CSRF', 'XSS'],
            rows: [
              [
                '**Core Mechanism**',
                'Exploits the **Server\'s** trust in the user\'s **Browser**.',
                'Exploits the **Browser\'s** trust in the **Website (Server)**.'
              ],
              [
                '**Attack Direction**',
                'One-way (sends blind requests from an external site; cannot read responses).',
                'Two-way (runs directly on the target site; can read/write DOM, data, and responses).'
              ],
              [
                '**Requires Prior Auth?**',
                '**Yes.** The victim must be logged in with an active session cookie.',
                '**Not required.** Can target unauthenticated visitors (for phishing or script injection).'
              ],
              [
                '**Where It Occurs**',
                'In the victim\'s browser while visiting an **external malicious site** (`attacker.com`).',
                'Directly on the **vulnerable website itself** (`target.com`).'
              ],
              [
                '**Primary Goal**',
                'Borrow the victim\'s privileges to perform **state-changing actions** on the server.',
                'Execute arbitrary JavaScript to **steal data** and hijack user sessions.'
              ],
              [
                '**Defenses**',
                'CSRF Token (Double-Submit / Synchronizer), `SameSite` cookies, `Origin`/`Referer` checks.',
                'Output escaping/sanitization, `CSP`, `HttpOnly` flag on sensitive cookies.'
              ]
            ]
          }
        ]
      },
      {
        heading: '4. Key Takeaways',
        blocks: [
          {
            type: 'ul',
            items: [
              '**XSS is more severe and breaks CSRF defenses:** If a site is vulnerable to XSS, all CSRF protections (such as Double-Submit Cookie) are neutralized because the injected script runs on the same origin and can read `csrfToken` to attach to headers.',
              '**Defense in Depth:** Both layers (XSS protection + CSRF protection) must be implemented together because they address two distinct attack surfaces.'
            ]
          }
        ]
      }
    ]
  },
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
  'sse-protocol-and-buffering': {
    slug: 'sse-protocol-and-buffering',
    category: 'Learning',
    date: 'Dec 2026',
    title: 'SSE Protocol and Buffering Mechanisms',
    tags: ['SSE', 'Networking', 'Nginx', 'TCP'],
    sections: [
      {
        heading: '1. SSE Protocol (Server-Sent Events)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Nature:** A unidirectional data transmission protocol from Server to Client, operating over standard HTTP with `Content-Type: text/event-stream`.',
              {
                text: '**Operating Principle:**',
                subItems: [
                  'Unlike the traditional Request–Response model (which returns all data at once and then closes the connection), the Client opens a single HTTP connection and keeps it open continuously (`keep-alive`).',
                  'Because the total payload size (`Content-Length`) cannot be determined in advance, HTTP uses **`Transfer-Encoding: chunked`**, allowing data to be split into chunks and sent sequentially in real time.',
                  'Each event is typically very small (only a few dozen bytes) and ends with two newline characters (`\\n\\n`) so the browser (`EventSource`) can accurately separate packet boundaries.'
                ]
              }
            ]
          }
        ]
      },
      {
        heading: '2. Buffering Mechanism',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Nature:** A mechanism in which intermediaries (Nginx, Cloudflare, API Gateway) temporarily hold data in a RAM buffer instead of forwarding it immediately.',
              {
                text: '**Technical Basis (Why It Exists):**',
                subItems: [
                  'Every network transmission incurs fixed overhead for TCP/IP header encapsulation and system call execution. Therefore, sending 100 packets of 10 bytes consumes far more CPU and bandwidth than sending 1 packet of 1,000 bytes.',
                  'Consequently, reverse proxies define a default buffer threshold (typically `4KB` or `8KB`). The proxy holds data from the upstream (Backend Service) until the **buffer is full** or the **upstream closes the connection**, and only then flushes everything to the client at once.'
                ]
              },
              '**Conflict with SSE:** Because SSE packets are only a few dozen bytes, they easily get stuck in the buffer for tens of seconds waiting to "fill up," completely breaking real-time delivery.'
            ]
          }
        ]
      },
      {
        heading: '3. Compression Mechanism (Gzip / Brotli)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Nature:** An algorithm that reduces network payload size by finding repeated character sequences and replacing them with shorter tokens.',
              {
                text: '**Technical Basis:**',
                subItems: [
                  'Compression algorithms (such as LZ77 in Gzip) **require a sufficiently large block of data** (compression window/block) to analyze repetition. Compressing isolated 10-byte fragments can actually produce output larger than the original data.',
                  'Based on this principle, compression middleware (such as `compression` in Express) automatically **blocks the data stream**, accumulating small chunks in an internal buffer until the block threshold is reached before compressing and flushing.',
                  'Compression can be executed at both the reverse proxy layer and the server layer.'
                ]
              },
              '**Conflict with SSE:** Data compression unintentionally introduces a hidden buffering layer at the application level, stalling the SSE event stream.'
            ]
          }
        ]
      },
      {
        heading: '4. Network-Layer Packet Delay (Nagle\'s Algorithm in TCP)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Nature:** A default optimization mechanism at the operating system\'s transport layer (TCP).',
              {
                text: '**Technical Basis:**',
                subItems: [
                  'Every TCP/IP packet carries at least **40 bytes of headers** (20 bytes IP and 20 bytes TCP). If an application sends only 1 byte of data, bandwidth overhead reaches 97.5% (the *Tinygram problem*).',
                  'To address this, Nagle\'s algorithm dictates that when a small packet appears, TCP **holds it in the network interface buffer for roughly 40ms–200ms** to coalesce additional data into a larger TCP segment before transmitting.'
                ]
              },
              '**Conflict with SSE:** This mechanism adds millisecond-level latency to every real-time event pushed to the client.'
            ]
          }
        ]
      },
      {
        heading: '5. Forcing Immediate Flow (Flushing & No-Delay)',
        blocks: [
          {
            type: 'p',
            text: 'This is a set of techniques to eliminate all queues and buffers at every layer, allowing data to flow straight from application code to the network interface immediately:'
          },
          {
            type: 'ol',
            items: [
              {
                text: '**Application Layer (Node.js / Express):**',
                subItems: [
                  '`res.flushHeaders()`: Forces the server to send HTTP Response Headers to the client immediately without waiting for the first data chunk (allowing frontend `EventSource` to transition straight to the `OPEN` state).',
                  '`res.write(chunk)`: Writes and pushes each data chunk directly to the output stream instead of waiting until `res.end()` is called.'
                ]
              },
              {
                text: '**Reverse Proxy Layer (Nginx / Gateway):**',
                subItems: [
                  'Attach `X-Accel-Buffering: no`: Standard directive instructing Nginx to disable `proxy_buffering` for that specific request, ensuring every received byte is forwarded immediately.',
                  'Attach `Cache-Control: no-cache, no-transform`: Prevents intermediate proxies (such as Cloudflare) from caching or re-compressing the stream.'
                ]
              },
              {
                text: '**OS / TCP Layer:**',
                subItems: [
                  '`socket.setNoDelay(true)`: Disables Nagle\'s algorithm, forcing the network interface to transmit TCP packets immediately even when sending just 1 byte.'
                ]
              }
            ]
          }
        ]
      },
      {
        heading: '6. Summary: How `disableSseBuffering: true` Works',
        blocks: [
          {
            type: 'p',
            text: 'When this configuration flag is enabled for `/api/v1/payments` and `/api/v1/webhooks` routes, the API Gateway applies 4 coordinated actions to clear the data path from Backend to Client:'
          },
          {
            type: 'ol',
            items: [
              '**Disable compression:** Skip Gzip/Brotli middleware and strip the `Accept-Encoding` header to prevent block accumulation.',
              '**Disable proxy buffering:** Attach `X-Accel-Buffering: no` and `no-transform` so Nginx/CDN forwards every byte immediately.',
              '**Force stream flushing:** Call `flushHeaders()` as soon as the connection is established and pipe each chunk directly from upstream to downstream.',
              '**Disable TCP delay:** Set `setNoDelay(true)` on the socket to eliminate Nagle\'s algorithm coalescing latency.'
            ]
          }
        ]
      },
      {
        heading: 'Comparison & Resource Trade-offs',
        blocks: [
          {
            type: 'p',
            text: 'All three mechanisms (Buffering, Compression, and Nagle\'s algorithm) share the same core principle of **batching/coalescing small data fragments into a larger block** before transmission to save bandwidth and reduce processing overhead; they differ only in **execution layer** and **trigger threshold**:'
          },
          {
            type: 'table',
            headers: ['Mechanism', 'Execution Layer', 'Batching Threshold (When does it flush?)'],
            rows: [
              [
                '**2. Buffering**',
                'Reverse Proxy / Gateway (HTTP)',
                'Waits until the configured RAM buffer is full (typically 4KB – 8KB) or the connection closes.'
              ],
              [
                '**3. Compression**',
                'Application (Node.js) or Proxy',
                'Waits for enough data to fill the compression window/block so the algorithm can find repeated sequences.'
              ],
              [
                '**4. Nagle\'s Algorithm**',
                'OS Kernel / NIC (TCP)',
                'Waits until the segment reaches Maximum Segment Size (MSS) or until a client ACK packet arrives.'
              ]
            ]
          },
          {
            type: 'p',
            text: 'Although these mechanisms optimize data transfer resources, they directly conflict with SSE. This means that to use SSE, the system must accept the trade-off of higher transmission resource overhead.'
          },
          { type: 'h3', text: 'Why This Trade-off Remains Viable' },
          {
            type: 'p',
            text: 'Even though SSE has a higher per-byte overhead, **total data volume is very small**. SSE is used only for discrete, low-frequency event messages (such as payment success notifications), rather than high-volume or continuous streams like video.'
          }
        ]
      }
    ]
  },
  'transactional-outbox-pattern': {
    slug: 'transactional-outbox-pattern',
    category: 'Learning',
    date: 'Dec 2026',
    title: 'Transactional Outbox Pattern',
    tags: ['Microservices', 'Kafka', 'Database', 'Architecture'],
    sections: [
      {
        heading: '1. The "Dual-write" Problem',
        blocks: [
          {
            type: 'p',
            text: 'When a microservice needs to update a database and simultaneously publish an event to a messaging system such as *Apache Kafka*, it cannot execute a single unified transaction across both systems. If one system succeeds while the other fails, the data becomes out of sync.'
          }
        ]
      },
      {
        heading: '2. Solution: Transactional Outbox Pattern',
        blocks: [
          {
            type: 'p',
            text: 'To solve this, instead of writing to both places simultaneously, we move the transactional logic into the database:'
          },
          {
            type: 'ul',
            items: [
              '**Step 1:** When updating data in the database, the microservice simultaneously writes the event into an **Outbox Table** within the same database transaction. Because both writes live in the same database, atomicity is guaranteed: either both are saved, or neither is.',
              '**Step 2:** A separate process (such as a *Kafka connector* or *Change Data Capture*) **asynchronously** monitors this Outbox table, picks up new events, and publishes them to *Apache Kafka*.',
              '**Step 3:** Once published successfully, the event is deleted from the Outbox table.'
            ]
          }
        ]
      },
      {
        heading: '3. Pros and Cons',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Advantage:** Guarantees consistency between database state and events in *Kafka*, ensuring no events are lost.',
              '**Delivery Guarantee:** Provides **at-least-once delivery**. This means every event is guaranteed to reach *Kafka*, though duplicates may occasionally occur due to retries during network failures.',
              '**Challenge:** Under high traffic, the Outbox table can put pressure on system resources, especially if the database handles row deletions inefficiently (creating many "tombstones"). Proper configuration is required to manage this table effectively.'
            ]
          }
        ]
      }
    ]
  },
  'vps-deployment-workflow': {
    slug: 'vps-deployment-workflow',
    category: 'Learning',
    date: 'Oct 18, 2025',
    title: 'VPS & Nginx Deployment Workflow (Diagram)',
    fileName: 'Workflow.drawio.html',
    diagramUrl: './assets/docs/Workflow.drawio.html',
    intro:
      'End-to-end Ubuntu VPS deployment workflow covering DNS records, user and sudo provisioning, Nginx installation and virtual host symlinks, Node.js and PM2 process management, frontend build publishing, and WebSocket reverse proxy configuration. Embedded directly from the original Draw.io export with interactive zoom, pan, and lightbox controls preserved.',
    tags: ['DevOps', 'Nginx', 'PM2', 'Draw.io']
  },
  'react-fundamentals-hooks-notes': {
    slug: 'react-fundamentals-hooks-notes',
    category: 'Learning',
    date: 'Apr 25, 2025',
    title: 'React Fundamentals & Hooks — Study Notes',
    tags: ['React', 'Hooks', 'Tooling', 'Frontend'],
    sections: [
      {
        heading: '1. Project Setup, Package Managers & Tooling',
        blocks: [
          {
            type: 'code',
            content: `npm create vite@latest . -- --template react
npm install
npm install -g npm-check-updates
Remove-Item -Recurse -Force .git   # PowerShell (or rm -r -fo .git)`
          },
          {
            type: 'ul',
            items: [
              '**npm:** Default Node.js package manager for installing, managing, and sharing JavaScript libraries. Supports **project scope** (installed in the current project) and **global scope** (installed at the user level).',
              '**npx:** Executes CLI binaries (`bin` files) exposed by packages inside `node_modules/.bin`. If the package is not installed locally, `npx` temporarily downloads it from npm, executes the command, and removes it afterward.',
              '**yarn:** An alternative package manager to npm (installable via `npm install -g yarn`) with different resolution and caching behavior.',
              '**`dependencies` vs `devDependencies`:** `devDependencies` are used only during development, whereas `dependencies` are required in both development and production.',
              '**`bin` files:** When a package exposes a `bin` entry (e.g., `create-react-app`), it registers a CLI command runnable directly in the terminal; uninstalling the package removes its binary as well.',
              '**Project directories & utilities:** `node_modules` stores installed libraries; `public` holds static assets served directly by URL path; `nanoid` generates compact random IDs; omitting a filename in an ES import defaults to `index`; `import.meta` provides metadata about the currently executing ES module.'
            ]
          }
        ]
      },
      {
        heading: '2. JSX Expressions & PropTypes',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Curly braces `{}` in JSX:** Accept JavaScript expressions (ternary operators, object properties, image `src` values) but not statements such as `if-else` blocks.',
              '**ESLint `prop-types` warnings:** Install `prop-types` (`npm install prop-types`) and declare runtime prop contracts on components when ESLint enforces prop validation.'
            ]
          },
          {
            type: 'code',
            content: `MainContent.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  desc: PropTypes.string,
};`
          }
        ]
      },
      {
        heading: '3. Side Effects & Lifecycle (useEffect vs useLayoutEffect)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**`useEffect(callback)` (rarely used):** Runs the callback after every render once DOM elements are committed. Even if written before `return`, the callback is deferred until the UI renders.',
              '**`useEffect(callback, [])`:** Runs once after initial mount and does not re-run on subsequent re-renders—preventing repeated API calls on every `useState` update.',
              '**`useEffect(callback, [deps])`:** Re-runs the callback whenever any value in `deps` changes. In all three forms, the callback always executes after the component mounts.',
              '**Why side effects matter:** React prioritizes rendering UI to the DOM first before running side effects so non-UI logic does not block or conflict with rendering.',
              '**Cleanup functions:** Always run before a component unmounts (preventing memory leaks from `window` event listeners or timers) and always run before the next callback executes when dependencies change (cleaning up the previous state before applying the next).'
            ]
          },
          {
            type: 'code',
            content: `return () => {
  window.removeEventListener('scroll', handleScroll);
  clearInterval(timerId);
};`
          },
          { type: 'h3', text: 'Execution Order Comparison' },
          {
            type: 'ul',
            items: [
              '**`useEffect`:** (1) Update state → (2) Mutate DOM → (3) Paint UI → (4) Run cleanup if `deps` changed → (5) Run `useEffect` callback.',
              '**`useLayoutEffect`:** (1) Update state → (2) Mutate DOM → (3) Run cleanup synchronously if `deps` changed → (4) Run `useLayoutEffect` callback synchronously → (5) Paint UI.'
            ]
          }
        ]
      },
      {
        heading: '4. Refs, Memoization & State Patterns',
        blocks: [
          {
            type: 'ul',
            items: [
              '**`useRef`:** Persists a mutable reference (`{ current }`) to a DOM element or arbitrary value (such as a `setInterval` ID) across re-renders without resetting on each new function scope.',
              '**`React.memo()` (HOC):** Alongside Hooks and Render Props, HOCs help reuse logic. `memo` compares previous and next props to skip unnecessary re-renders. Because inline functions get a new reference on every render, pair `React.memo` with `useCallback` for function props (avoid `useCallback` when `memo` is not used).',
              '**`useCallback(fn, deps)` & `useMemo(fn, deps)`:** `useCallback` caches function references across renders until `deps` change; `useMemo` caches computed values to avoid repeating expensive logic unnecessarily.',
              '**`useReducer`:** Suitable for complex or nested state transitions following four steps: (1) initial state, (2) action definitions, (3) reducer function, and (4) `dispatch`.',
              '**Context (`createContext` & `useContext`):** Passes data down the component tree without prop drilling via three steps: create context, wrap the parent in `<Context.Provider value={...}>`, and consume with `useContext(Context)`.',
              '**`forwardRef` & `useImperativeHandle`:** `forwardRef` passes a parent ref into a child component, while `useImperativeHandle(ref, () => ({ ... }), [deps])` restricts what methods or properties the child exposes instead of leaking the entire DOM node.'
            ]
          }
        ]
      },
      {
        heading: '5. Styling, Routing & Next Topics',
        blocks: [
          {
            type: 'ul',
            items: [
              '**CSS in Dev vs Prod:** Styles are injected as internal CSS during development and bundled into external CSS files in production.',
              '**CSS Modules:** Importing `styles from \'./Paragraph.module.css\'` scopes each camelCase class name uniquely by file path, preventing collisions. Avoid styling bare HTML tag names inside modules; handle shared base styles with a dedicated `GlobalStyles` wrapper component.',
              '**`clsx`:** Cleanly composes conditional and global class names—e.g. `clsx(styles.btn, \'flex\', { [styles.active]: isActive })`—keeping keys whose values are truthy.',
              '**React Router navigation:** `Link` renders an anchor for user clicks; `NavLink` adds active-route styling; `Navigate` performs declarative redirects via logic; `useNavigate` handles imperative navigation.',
              '**Follow-up study queue:** Access Token & Refresh Token flows, and Axios request/response interceptors.'
            ]
          }
        ]
      }
    ]
  }
};
