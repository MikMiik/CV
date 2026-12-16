export const CASE_STUDIES_VI = {
  nextu: {
    meta: 'Production · Nhóm 2 người · Thg 1 2026 – Hiện tại · Hỗ trợ AI',
    title: 'Hệ sinh thái NextU (Next Universe & NextStay)',
    problem:
      'Hệ sinh thái hai nền tảng co-living và sàn cho thuê phát triển từ phiên bản V1 ban đầu sang kiến trúc V2 mới, đáp ứng mô hình chuỗi co-living thành viên (NextU) và sàn cho thuê đa thương hiệu (NextStay).',
    architecture: [
      'Cổng khách hàng & quản trị Next.js',
      'NextU (C# / ASP.NET · SQL Server)',
      'NextStay (Express.js · MySQL)',
      'Docker · Nginx · RabbitMQ · Redis'
    ],
    solutions: [
      'NextU (nextu.vn & Cổng quản trị): Xây dựng giao diện Next.js responsive, tái cấu trúc API C# / ASP.NET với SQL Server và dẫn dắt thiết kế lại hệ thống V2 thống nhất vận hành chuỗi, đặt phòng, gói dịch vụ thành viên, sự kiện và phân phối đối tác.',
      'NextStay (nextstay.vn & Cổng quản trị): Xây dựng nền tảng tìm kiếm phòng thuê với Next.js, Express.js và MySQL, sau đó tái kiến trúc thành sàn đa thương hiệu V2 hỗ trợ môi giới độc lập, thương hiệu đối tác xác thực, đặt phòng trực tuyến và đối soát hoa hồng tự động.',
      'DevOps & Vận hành: Quản lý triển khai production trọn vẹn, cấu hình môi trường máy chủ, giám sát và quy trình sao lưu.'
    ],
    links: [
      { label: 'nextu.vn', href: 'https://nextu.vn/' },
      { label: 'nextstay.vn', href: 'https://nextstay.vn/' },
      { label: 'PDF Thiết kế NextU V2', href: './post.html?slug=nextu-v2-system-design' },
      { label: 'PDF Thiết kế NextStay V2', href: './post.html?slug=nextstay-v2-system-design' }
    ]
  },
  tyhh: {
    meta: 'Cá nhân · Tự code · Commit cuối: 11 Thg 1, 2026 · 3 Repo',
    title: 'Nền tảng học trực tuyến qua Video (Tyhh)',
    problem:
      'Hệ thống quản lý học tập (LMS) full-stack hỗ trợ giáo viên quản lý khóa học và lịch giảng, học sinh học qua video/tài liệu cùng phòng thí nghiệm ảo tương tác ghép phản ứng hóa học.',
    architecture: [
      'TYHH-MUI (React · Redux · MUI)',
      'TYHH-ADMIN (Next.js · TS · Tailwind · Shadcn)',
      'TYHH-BE (Express.js · Sequelize · MySQL)',
      'WebSocket · JWT · OAuth · Nodemailer'
    ],
    solutions: [
      'Xây dựng trọn vẹn quy trình LMS cho giáo viên và học sinh gồm quản lý khóa học/lịch học, bài giảng video/tài liệu, bảng xếp hạng học sinh và phòng thí nghiệm ảo Playground Virtual Lab.',
      'Triển khai thông báo thời gian thực và hệ thống bình luận trực tiếp bằng WebSocket, kết hợp gửi email giao dịch qua Nodemailer.',
      'Thiết kế xác thực JWT & OAuth kèm phân quyền RBAC tách biệt giữa giao diện học sinh và cổng quản trị Next.js/Shadcn.'
    ],
    links: [
      { label: 'TYHH-MUI', href: 'https://github.com/MikMiik/TYHH-MUI' },
      { label: 'TYHH-BE', href: 'https://github.com/MikMiik/TYHH-BE' },
      { label: 'TYHH-ADMIN', href: 'https://github.com/MikMiik/TYHH-ADMIN' }
    ]
  },
  lolmatrix: {
    meta: 'Cá nhân · Hỗ trợ AI · Commit cuối: 7 Thg 5, 2026 · 2 Repo',
    title: 'League of Legends Matrix (LOL Matrix)',
    problem:
      'Nền tảng tra cứu kèo đấu full-stack hỗ trợ người chơi Liên Minh Huyền Thoại khám phá ma trận đối đầu tướng tương tác và chia sẻ lối lên đồ thực tế từ cộng đồng.',
    architecture: [
      'Riot Data Dragon',
      'Script đồng bộ lọc theo chế độ',
      'LOLMatrix-BE (Express.js · Sequelize · MySQL)',
      'LOLMatrix-FE (Next.js · Tailwind · Cookie JWT)'
    ],
    solutions: [
      'Phát triển luồng frontend responsive cho phép duyệt ma trận kèo đấu, xem chi tiết kèo và đăng tải hướng dẫn bảng ngọc, thứ tự cộng kỹ năng, trang bị và phép bổ trợ.',
      'Xây dựng script tự động đồng bộ Riot Data Dragon có lọc theo chế độ chơi mục tiêu (trang bị Summoner\'s Rift, phép bổ trợ CLASSIC) để giữ dữ liệu danh mục sạch.',
      'Thiết kế xác thực JWT qua Cookie và RESTful API cho đồng bộ dữ liệu, truy xuất ma trận kèo đấu và chia sẻ kinh nghiệm cộng đồng.'
    ],
    links: [
      { label: 'LOLMatrix-FE', href: 'https://github.com/MikMiik/LOLMatrix-FE' },
      { label: 'LOLMatrix-BE', href: 'https://github.com/MikMiik/LOLMatrix-BE' }
    ]
  },
  blogk: {
    meta: 'Cá nhân · Tự code · Commit cuối: 10 Thg 8, 2025 · 2 Repo',
    title: 'Blog đa tác giả (Blogk)',
    problem:
      'Nền tảng xuất bản đa tác giả và đọc bài mạng xã hội kết hợp quản lý người dùng/bài viết, tương tác cộng đồng, nhắn tin thời gian thực và trợ lý OpenAI tích hợp.',
    architecture: [
      'BlogkUI (React · Redux · SCSS)',
      'BlogkApi (Express.js · Sequelize · MySQL)',
      'WebSocket (Chat & Thông báo đẩy)',
      'OpenAI Chatbot · JWT · OAuth · Nodemailer'
    ],
    solutions: [
      'Xây dựng quản lý người dùng và bài viết đa tác giả cùng đầy đủ tương tác xã hội gồm theo dõi, thích và bình luận lồng nhau.',
      'Triển khai nhắn tin 1-1 thời gian thực và thông báo đẩy tức thì bằng WebSocket, kết hợp luồng gửi email Nodemailer.',
      'Tích hợp chatbot OpenAI trực tiếp trong nền tảng và bảo vệ phiên đăng nhập bằng JWT và OAuth.'
    ],
    links: [
      { label: 'BlogkUI', href: 'https://github.com/MikMiik/BlogkUI' },
      { label: 'BlogkApi', href: 'https://github.com/MikMiik/BlogkApi' }
    ]
  },
  nettruyen: {
    meta: 'Cá nhân · Tự code · Commit cuối: 28 Thg 9, 2025 · 1 Repo',
    title: 'Nettruyen Crawler + Nền tảng đọc truyện',
    problem:
      'Nền tảng tổng hợp và đọc truyện tranh tự động duy trì kho truyện lớn, cập nhật liên tục và phân loại có hệ thống theo thể loại và từng chương.',
    architecture: [
      'Crawler tự động bằng Puppeteer',
      'Express.js · Sequelize · MySQL',
      'Giao diện duyệt danh mục & đọc chương React'
    ],
    solutions: [
      'Xây dựng trình thu thập tự động bằng Puppeteer để cào, chuẩn hóa và định kỳ cập nhật siêu dữ liệu truyện, thể loại và chương vào cơ sở dữ liệu MySQL.',
      'Phát triển giao diện đọc truyện React gọn gàng với tính năng lọc theo thể loại và đọc nối tiếp từng chương.',
      'Xây dựng API backend bằng Express.js & Sequelize phục vụ truyền tải nội dung ổn định, tái sử dụng hạ tầng xác thực và thông báo từ các dự án trước.'
    ],
    links: [
      { label: 'NettruyenFull', href: 'https://github.com/MikMiik/NettruyenFull' }
    ]
  }
};

export const BLOG_POSTS_VI = {
  'linux-storage-audit-and-allocation': {
    slug: 'linux-storage-audit-and-allocation',
    category: 'Kinh nghiệm · Học tập',
    date: '16 Thg 12, 2026',
    title: 'Khảo sát lưu trữ LVM đa ổ đĩa',
    tags: ['Linux', 'LVM', 'XFS', 'Docker', 'DevOps', 'Storage', 'PDF'],
    pdfUrl: './assets/docs/Phân_tích_kiến_trúc_lưu_trữ_Linux_và_lệnh_df_-h.pdf',
    pdfHeading: 'Tài liệu học tập: Kiến trúc lưu trữ Linux, LVM, df -h & lsblk -f (PDF)',
    sections: [
      {
        heading: '1. Bối cảnh bài toán',
        blocks: [
          {
            type: 'p',
            text: 'Trong quá trình chuẩn bị không gian lưu trữ trên một máy chủ CentOS production để tiếp nhận dự án chuyển từ máy chủ khác sang, kết quả `df -h` cho thấy phân vùng `/home` chính đã đầy **93%** (`135G / 145G`), trong khi lại xuất hiện hai điểm gắn kết lạ là `/root/home1` (`150G`) và `/root/home2` (`223G`, còn trống `69G`) từ Volume Group cũ `centos_old`.'
          },
          {
            type: 'p',
            text: 'Trước khi quyết định xóa, gộp ổ LVM hay tái sử dụng trực tiếp, toàn bộ cây thiết bị khối, cấu trúc LVM và các tiến trình đang phụ thuộc cần được khảo sát kỹ để tránh gây gián đoạn dịch vụ đang chạy.'
          }
        ]
      },
      {
        heading: '2. Khảo sát kiến trúc đĩa vật lý & LVM',
        blocks: [
          {
            type: 'p',
            text: 'Sử dụng `lsblk -f`, `pvs` và `vgs` cho thấy máy chủ đang gắn **3 ổ đĩa vật lý tách biệt** (`sda`, `sdb`, `sdc`) chia thành hai Volume Group độc lập:'
          },
          {
            type: 'table',
            headers: ['Ổ đĩa / Phân vùng', 'Volume Group', 'Dung lượng', 'Logical Volume bên trong', 'Vai trò'],
            rows: [
              ['`/dev/sda2` (ổ `sda` 200G)', '`centos`', '199.51G (64M trống)', '`centos-root` (`/` 50G), `centos-home` (`/home` 145G), `centos-swap` (`[SWAP]`)', 'Hệ điều hành chính'],
              ['`/dev/sdb2` (ổ `sdb` 190G)', '`centos_old`', '189.51G (0 trống)', '`centos_old-root` (`/root/home1` 150G), `centos_old-home` (`/root/home2` 223G), `centos_old-swap` (không kích hoạt)', 'Ổ hệ điều hành cũ'],
              ['`/dev/sdc` (toàn bộ ổ `sdc` 200G)', '`centos_old`', '200.00G (60M trống)', 'Gộp chung với `sdb2` tạo thành bể `centos_old` tổng **389.50G**', 'Ổ mở rộng của hệ thống cũ']
            ]
          }
        ]
      },
      {
        heading: '3. Hai phát hiện rủi ro quan trọng',
        blocks: [
          {
            type: 'ul',
            items: [
              '**`/root/home2` đang được Docker bind-mount trực tiếp (bẫy nếu chỉ tin `lsof`):** Lệnh `lsof +f -- /root/home1 /root/home2` trả về **trống** vì container chạy trong mount namespace riêng. Tuy nhiên `docker inspect` phát hiện một container đang chạy bind-mount thẳng tới `/root/home2/<service-a>/data` (thư mục dự án nặng **87G**, vẫn ghi dữ liệu mới). Tuyệt đối không xóa hay `umount /root/home2` khi chưa xử lý container.',
              '**`/root/home1` và `/root/home2` KHÔNG có trong `/etc/fstab`:** Lệnh `grep -rnE "/root/home[12]" /etc/systemd/system/ /etc/nginx/ /etc/fstab` trả về trống — nghĩa là hai phân vùng `centos_old` chỉ được mount thủ công.'
            ]
          },
          {
            type: 'callout',
            title: '**Bản chất mất mount & hệ quả kép khi reboot**',
            paragraphs: [
              'Lệnh `mount` chạy tay chỉ lưu ánh xạ trong **bộ nhớ RAM** của nhân Linux. Khi reboot, nhân Linux xóa bảng mount tạm và chỉ đọc `/etc/fstab`. Dữ liệu trên `sdb`/`sdc` không mất nhưng `/root/home2` trở thành thư mục trống nằm trên phân vùng `/` (50G).',
              'Nếu container bật `restart: always` hoặc `unless-stopped`, Docker daemon khởi động trước sẽ **tự tạo thư mục trống `/root/home2/<service-a>/data` ngay trên `/`**, gây hệ quả kép: ứng dụng khởi động với dữ liệu trắng tinh đồng thời ghi tràn phân vùng `/` (và bị lớp mount mới che khuất nếu admin mount lại sau đó).'
            ]
          }
        ]
      },
      {
        heading: '4. So sánh các phương án xử lý',
        blocks: [
          {
            type: 'table',
            headers: ['Tiêu chí', 'Phương án A: Gộp toàn bộ `centos_old` vào `centos`', 'Phương án B: Tách riêng 1 ổ (`sdc` 200G)', 'Phương án C: Dùng trực tiếp `centos_old-home`'],
            rows: [
              ['Dung lượng có thêm', '`/home` tăng từ 145G → **~534G**', '`/home` tăng thêm +200G', '**69G** sẵn có (lên tới **~135G** nếu dọn thư mục cũ)'],
              ['Độ phức tạp & Rủi ro', 'Trung bình (phải dời container 87G, `vgremove` + `vgextend` + `lvextend -r`)', '**Cao** (XFS **không hỗ trợ shrink**, phải backup/xóa/tạo lại LV rồi `pvmove /dev/sdc`)', '**Thấp nhất** (không can thiệp LVM hay bảng phân vùng)'],
              ['Chuẩn mực vận hành', 'Cao (gom về 1 VG `centos` duy nhất)', 'Thấp (tốn công giữ lại HĐH cũ không dùng)', 'Trung bình–Cao nếu khai báo `/etc/fstab` và dùng bind-mount chuẩn hóa đường dẫn']
            ]
          }
        ]
      },
      {
        heading: '5. Quyết định đã chốt & Checklist triển khai an toàn (Phương án C)',
        blocks: [
          {
            type: 'p',
            text: 'Vì dự án chuyển từ máy chủ khác sang có dung lượng nhỏ, tôi chọn **Phương án C** — tận dụng trực tiếp phân vùng `centos_old-home` (đang còn trống **69G**) và **không can thiệp vào việc phân bổ lại tài nguyên LVM** để giữ rủi ro vận hành ở mức thấp nhất.'
          },
          {
            type: 'p',
            text: 'Phương án này vừa không làm đầy thêm `/home` (đang ở ngưỡng 93%), vừa tránh hoàn toàn rủi ro downtime cho container 87G đang chạy. Các bước gia cố bắt buộc đi kèm:'
          },
          {
            type: 'ul',
            items: [
              '**Cố định mount trong `/etc/fstab` bằng UUID:** Lấy UUID bằng `blkid /dev/mapper/centos_old-home`, khai báo kèm cờ `defaults,nofail` để tránh treo boot nếu ổ lỗi, và kiểm tra an toàn không cần reboot bằng `mount -a` + `findmnt /root/home2`.',
              '**Xử lý giới hạn quyền `700` của thư mục `/root`:** Nếu dịch vụ mới chạy dưới user non-root (Nginx, Node.js), tránh đi xuyên qua `/root` bằng cách tạo `mount --bind` từ thư mục con trên `centos_old-home` sang `/srv/<ten-du-an>` (khai báo thêm trong `/etc/fstab`), hoặc cấp quyền đi qua tối thiểu bằng ACL (`setfacl -m u:<user>:x /root`).',
              '**Xác minh phân bổ đĩa sau khi chuyển:** Chạy `df -h` xác nhận dữ liệu dự án mới trừ đúng vào `/dev/mapper/centos_old-home`, không ăn vào `/` hay `/home`.'
            ]
          },
          {
            type: 'code',
            content: `# 1. Lấy UUID của phân vùng centos_old-home
blkid /dev/mapper/centos_old-home

# 2. Khai báo cố định trong /etc/fstab (kèm nofail để an toàn khi boot)
UUID=<uuid-cua-centos_old-home>  /root/home2  xfs  defaults,nofail  0  0

# 3. Kiểm tra cấu hình mount mà không cần reboot
mount -a && findmnt /root/home2`
          }
        ]
      }
    ]
  },
  'journey-of-a-request': {
    slug: 'journey-of-a-request',
    category: 'Học tập',
    date: '13 Thg 12, 2026',
    title: 'Hành trình của một Request: Từ trình duyệt đến Database',
    tags: ['Networking', 'System Design', 'Cloud', 'VPC', 'Security'],
    sections: [
      {
        heading: 'Sơ đồ tổng quan luồng đi',
        blocks: [
          {
            type: 'code',
            content: `[NGOÀI INTERNET]
(1) Client ──▶ (2) DNS ──▶ (3) Edge / CDN (WAF, DDoS, Cache, TLS)
                                  │
                                  ▼
[TRONG VPC - MẠNG RIÊNG TRÊN CLOUD]
                     (4) Internet Gateway (IGW)
                                  │
                                  ▼
                  (5) NACL (Tường lửa cấp Subnet)
                                  │
      ┌───────────────────────────┴───────────────────────────┐
      ▼ [PUBLIC SUBNET]                                       │
(6) Load Balancer (L4 / L7)                                   │
      │                                                       │
      ▼                                                       │
(7) Security Group (Tường lửa cấp máy chủ)                    │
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
(12) Controller (Code nghiệp vụ của bạn)                      │
      │                                                       │
      ▼ [PRIVATE SUBNET - DATA LAYER]                         │
(13) Database (PostgreSQL, MySQL...) & Cache (Redis)`
          }
        ]
      },
      {
        heading: 'Phần 1: Ngoài Internet (Phía khách hàng & Lớp biên)',
        blocks: [
          { type: 'h3', text: 'Chặng 1: Client (Trình duyệt / Mobile App)' },
          {
            type: 'ul',
            items: [
              '**Nhiệm vụ:** Khởi tạo và gửi request (ví dụ: `GET /api/don-hang`, `Host: shop.vn`, `Accept: application/json`).',
              '**Bảo mật:** Sử dụng giao thức **HTTPS** để mã hóa dữ liệu trên đường truyền, tránh bị nghe lén (Man-in-the-Middle).'
            ]
          },
          { type: 'h3', text: 'Chặng 2: DNS (Domain Name System)' },
          {
            type: 'ul',
            items: [
              '**Nhiệm vụ:** Đóng vai trò như "danh bạ điện thoại", phân giải tên miền dễ nhớ (`shop.vn`) thành địa chỉ IP (`203.0.113.10`).',
              '**Mở rộng (Hệ thống lớn):** Sử dụng **GeoDNS** hoặc **Anycast Routing** để tự động trả về địa chỉ IP của máy chủ gần vị trí địa lý của người dùng nhất (ví dụ: khách ở Việt Nam sẽ được trỏ về máy chủ ở Singapore thay vì Mỹ) nhằm giảm độ trễ (latency).'
            ]
          },
          { type: 'h3', text: 'Chặng 3: Edge / CDN (Content Delivery Network)' },
          {
            type: 'callout',
            title: '**Edge và CDN có phải là một không?**',
            paragraphs: [
              '**Không hẳn là một, nhưng chúng đi liền với nhau.** Edge (Lớp biên) chỉ **vị trí** các máy chủ đặt rải rác gần người dùng nhất; còn CDN là **dịch vụ/mạng lưới** chạy trên các máy chủ Edge đó, ngày nay tích hợp cả cache lẫn bảo mật và xử lý code tại biên.'
            ]
          },
          {
            type: 'ul',
            items: [
              '**Chặn DDoS:** Hấp thụ và chặn các đợt sóng request rác khổng lồ trước khi chạm tới hạ tầng chính.',
              '**WAF (Web Application Firewall):** Tường lửa ứng dụng web, phát hiện và chặn các payload độc hại như SQL Injection (`\' OR 1=1 --`), XSS.',
              '**Chấm điểm Bot (Bot Management):** Phân loại lưu lượng giữa người dùng thật và bot tự động (điểm bot cao → chặn hoặc hiện CAPTCHA).',
              '**Giải mã TLS (TLS Termination):** Giải mã HTTPS ngay tại lớp biên để kiểm tra nội dung request và giảm tải CPU cho server bên trong.',
              '**Cache file tĩnh:** Trả về trực tiếp ảnh, CSS, JS, HTML từ bộ nhớ đệm gần người dùng mà không cần gọi vào server gốc.'
            ]
          }
        ]
      },
      {
        heading: 'Phần 2: Trong VPC (Virtual Private Cloud - Mạng riêng trên Cloud)',
        blocks: [
          {
            type: 'callout',
            title: '**VPC là gì? Nếu dùng VPS thì có mạng riêng không?**',
            paragraphs: [
              '**VPC (Virtual Private Cloud):** Căn hộ khép kín có tường rào và mạng LAN riêng trên Cloud (ví dụ `10.0.0.0/16`). Mọi máy chủ, database nằm trong này nói chuyện qua IP nội bộ, cách ly hoàn toàn với bên ngoài.',
              '**Nếu dùng VPS:** Với 1 VPS lẻ, bạn bảo vệ trực tiếp bằng tường lửa máy (`UFW`, `iptables`) và cho DB chỉ lắng nghe `127.0.0.1`. Với nhiều VPS, dùng tính năng Private Network của nhà cung cấp hoặc nối bằng VPN như **WireGuard** / **Tailscale**.'
            ]
          },
          { type: 'h3', text: 'Chặng 4: Internet Gateway (IGW)' },
          {
            type: 'p',
            text: '**Nhiệm vụ:** Đóng vai trò là **"cổng nối duy nhất"** giữa mạng riêng (VPC) và Internet. Khi gói tin từ Internet gửi tới IP Public (`203.0.113.7`), IGW tự động dịch **1:1 NAT** sang IP Private tương ứng trong VPC (`10.0.1.50`) và ngược lại.'
          },
          {
            type: 'table',
            headers: ['Đích đến (Destination)', 'Mục tiêu chuyển tiếp (Target)', 'Ý nghĩa'],
            rows: [
              ['`10.0.0.0/16`', '`local`', 'Lưu lượng gửi tới các máy **trong cùng VPC** thì đi nội bộ.'],
              ['`0.0.0.0/0`', '`igw-0a1b2c3d4e`', '**Mọi lưu lượng còn lại** (ra/vào Internet) đều đi qua cổng IGW này.']
            ]
          },
          { type: 'h3', text: 'Chặng 5: NACL (Network Access Control List) & Phân vùng Subnet' },
          {
            type: 'callout',
            title: '**Public Subnet vs Private Subnet**',
            items: [
              '**Public Subnet:** Route Table trỏ `0.0.0.0/0` ra Internet Gateway nên Internet có thể gọi trực tiếp tới (đặt Load Balancer, Bastion Host).',
              '**Private Subnet:** Route Table **KHÔNG** trỏ ra IGW nên Internet hoàn toàn không truy cập vào được (đặt App Server, API Gateway, Database; nếu cần ra Internet tải bản cập nhật thì đi qua **NAT Gateway**).'
            ]
          },
          {
            type: 'p',
            text: 'NACL là tường lửa cấp Subnet dạng bảng luật đánh số thứ tự, quét từ trên xuống dưới và là **Stateless** (phải cấu hình cả chiều Inbound và Outbound):'
          },
          {
            type: 'table',
            headers: ['Số thứ tự (Rule #)', 'Giao thức', 'Cổng (Port)', 'Nguồn (Source IP)', 'Hành động'],
            rows: [
              ['**100**', 'TCP', '443 (HTTPS)', '`0.0.0.0/0` (Mọi nơi)', '**ALLOW** (Cho qua)'],
              ['**110**', 'ALL', 'ALL', '`198.51.100.5/32` (IP hacker)', '**DENY** (Chặn)'],
              ['**`*`** (Mặc định)', 'ALL', 'ALL', '`0.0.0.0/0`', '**DENY** (Chặn tất cả)']
            ]
          },
          { type: 'h3', text: 'Chặng 6: Load Balancer (Bộ cân bằng tải)' },
          {
            type: 'ul',
            items: [
              '**Vị trí:** Thường nằm ở **Public Subnet**.',
              '**Nhiệm vụ:** Phân phối đều request đến nhiều máy chủ phía sau và thực hiện **Health Check** định kỳ để bỏ qua server bị chết/treo.',
              '**Layer 4 (Transport - NLB):** Chỉ nhìn thấy IP và Port (`203.0.113.7:443`). Tốc độ cực nhanh, độ trễ thấp.',
              '**Layer 7 (Application - ALB):** Đọc được nội dung HTTP như Path (`/api/don-hang`), Header (`Authorization`), Cookie để định tuyến thông minh hơn.'
            ]
          },
          { type: 'h3', text: 'Chặng 7: Security Group (SG)' },
          {
            type: 'ul',
            items: [
              '**Nhiệm vụ:** Tường lửa gắn trực tiếp trên **từng máy chủ / tài nguyên** (Instance-level), khác với NACL gắn trên cả Subnet.',
              '**Ví dụ cấu hình:** Chỉ cho phép nhận traffic từ Load Balancer; mọi kết nối gọi thẳng từ bên ngoài đều bị chặn.',
              '**Đặc điểm kỹ thuật:** Security Group là **Stateful** (có lưu trạng thái) — nếu chiều đi vào được phép, chiều phản hồi đi ra tự động được phép.'
            ]
          }
        ]
      },
      {
        heading: 'Phần 3: Private Subnet - Tầng Ứng Dụng (Application Layer)',
        blocks: [
          { type: 'h3', text: 'Chặng 8: API Gateway / Reverse Proxy / Ingress' },
          {
            type: 'p',
            text: 'Từ chặng này trở đi, toàn bộ hệ thống nằm trong **Private Subnet**. Tùy kiến trúc mà thành phần này là **API Gateway** (Kong, AWS API Gateway), **Reverse Proxy** (Nginx, HAProxy) hoặc **Ingress** (Kubernetes).'
          },
          {
            type: 'ul',
            items: [
              '**Định tuyến (Routing):** Một cửa duy nhất dẫn tới nhiều Microservices (`/api/don-hang` → Service Đơn hàng; `/api/thanh-toan` → Service Thanh toán).',
              '**Rate Limiting chung:** Giới hạn tần suất gọi API để tránh quá tải (vượt ngưỡng → trả về HTTP `429 Too Many Requests`).',
              '**Kiểm tra Token sơ bộ:** Xác thực chữ ký JWT/Token (thiếu hoặc sai → HTTP `401 Unauthorized`).',
              '**Giới hạn tài nguyên:** Giới hạn kích thước Body (quá lớn → `413 Payload Too Large`) và Timeout (xử lý quá lâu → `504 Gateway Timeout`).'
            ]
          },
          { type: 'h3', text: 'Chặng 9: Web Server (của ứng dụng)' },
          {
            type: 'ul',
            items: [
              '**Nhiệm vụ:** Nhận kết nối HTTP từ Gateway/Proxy, phân tích cú pháp (parse) gói tin thành đối tượng Request/Response để đưa vào môi trường thực thi.',
              '**Ví dụ:** Kestrel (C#/.NET), Tomcat/Netty (Java), Gunicorn/Uvicorn (Python), Node.js HTTP Server.'
            ]
          },
          { type: 'h3', text: 'Chặng 10: Middleware (Pipeline)' },
          {
            type: 'ol',
            items: [
              '`ExceptionHandler`: **Phải đứng đầu** để bắt toàn bộ lỗi từ các lớp sau và trả về format lỗi chuẩn.',
              '`HttpLogging`: Ghi nhận nhật ký request/response phục vụ debug và giám sát.',
              '`Authentication`: Xác thực danh tính người dùng (Bạn là ai?).',
              '`Authorization`: Phân quyền cơ bản (Bạn có vai trò Admin/User để gọi API này không?).',
              '`RateLimiter`: Giới hạn tần suất chi tiết hơn (theo từng User ID hoặc gói cước).'
            ]
          },
          { type: 'h3', text: 'Chặng 11: Filter (Kiểm tra dữ liệu)' },
          {
            type: 'ul',
            items: [
              '**Nhiệm vụ:** Kiểm tra tính hợp lệ dữ liệu đầu vào (Validation) trước khi vào logic chính (`[ValidateModel]`, DTO Validation).',
              '**Kết quả:** Thiếu trường bắt buộc hoặc sai định dạng → lập tức trả về HTTP `400 Bad Request`.'
            ]
          },
          { type: 'h3', text: 'Chặng 12: Controller (Code nghiệp vụ)' },
          {
            type: 'ul',
            items: [
              '**Nhiệm vụ:** Tiếp nhận dữ liệu sạch (ví dụ `DonHangController.Tao()`), gọi xuống tầng Service/Domain để xử lý logic nghiệp vụ (kiểm tra tồn kho, tính tiền, quyền sở hữu tài nguyên...).'
            ]
          }
        ]
      },
      {
        heading: 'Phần 4: Private Subnet - Tầng Dữ Liệu (Data Layer)',
        blocks: [
          { type: 'h3', text: 'Chặng 13: Database & Cache (Redis)' },
          {
            type: 'ul',
            items: [
              '**Vị trí:** Nằm ở một **Private Subnet riêng biệt** (Database Subnet), cô lập hoàn toàn với bên ngoài.',
              '**Nhiệm vụ:** Lưu trữ bền vững (PostgreSQL, MySQL, MongoDB...) và truy xuất tốc độ cao qua bộ nhớ đệm (Redis). Chỉ tầng App được cấp quyền trong Security Group mới kết nối tới được.'
            ]
          },
          {
            type: 'image',
            src: './assets/images/request-journey.jpg',
            alt: 'Sơ đồ hành trình của một Request từ Trình duyệt đến Database',
            caption: 'Sơ đồ trực quan 13 chặng hành trình của một Request từ trình duyệt đến Database.'
          }
        ]
      },
      {
        heading: 'Mẹo trả lời phỏng vấn: "Chặn Request ở đâu cho hợp lý?"',
        blocks: [
          {
            type: 'p',
            text: 'Trình bày theo nguyên tắc **Phòng thủ theo chiều sâu (Defense in Depth)** với 3 ý chính:'
          },
          {
            type: 'ol',
            items: [
              '**Chặn càng sớm càng rẻ (Fail Fast, Save Cost):** Request rác đi càng sâu càng tốn băng thông, CPU, RAM, kết nối DB. Chặn DDoS, Bot, SQL Injection ngay ở **Edge / CDN**; chặn Rate Limit chung và body quá lớn ở **API Gateway**.',
              '**Tách bạch xác thực hệ thống và quyền nghiệp vụ:** **Middleware** xác thực danh tính (Authentication) và giới hạn theo User; **Controller/Service** kiểm tra **quyền nghiệp vụ** (Business Authorization — ví dụ: User A có phải chủ của Đơn hàng #123 để hủy hay không?).',
              '**Giấu kín Database tuyệt đối:** Database và Redis **bắt buộc** nằm trong **Private Subnet riêng**, không bao giờ mở Public IP, chỉ cho kết nối nội bộ từ tầng Application qua Security Group.'
            ]
          }
        ]
      }
    ]
  },
  'overview-of-csrf-and-xss': {
    slug: 'overview-of-csrf-and-xss',
    category: 'Học tập',
    date: '13 Thg 12, 2026',
    title: 'Khái quát về CSRF và XSS',
    tags: ['Security', 'Web Security', 'CSRF', 'XSS', 'Cookies'],
    sections: [
      {
        heading: '1. CSRF (Cross-Site Request Forgery - Giả mạo yêu cầu liên trang)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Vấn đề:** Lợi dụng cơ chế trình duyệt tự động gửi kèm cookie (chứa phiên đăng nhập) mỗi khi có request tới domain đích. Kẻ tấn công ép trình duyệt nạn nhân thực hiện hành động trái phép trên trang web mà nạn nhân đã đăng nhập.',
              '**Biểu hiện:** Trình duyệt tự động phát sinh các request thay đổi dữ liệu (`POST`, `PUT`, `DELETE`) tới hệ thống đích khi người dùng truy cập trang web lạ hoặc click link độc hại.',
              '**Tác hại:** Thực hiện hành động thay nạn nhân dưới quyền của chính họ (chuyển tiền, đổi email/mật khẩu, xóa dữ liệu, cấp quyền admin) mà không cần biết tài khoản hay mật khẩu.',
              '**Giải pháp:** Dùng **Double-Submit Cookie** hoặc **Synchronizer Token** (đối chiếu token giữa Cookie và Header `X-CSRF-Token`); thiết lập cookie `SameSite=Lax` hoặc `Strict`; kiểm tra header `Origin` / `Referer` tại server và cấu hình CORS chặt chẽ.'
            ]
          },
          { type: 'h3', text: 'Luồng tấn công CSRF cụ thể' },
          {
            type: 'ol',
            items: [
              '**Đăng nhập hợp lệ:** Nạn nhân đăng nhập vào `target.com`. Server trả về cookie `accessToken` và trình duyệt lưu lại. Nạn nhân không đăng xuất.',
              '**Truy cập trang lạ:** Ở tab khác, nạn nhân click link dẫn tới `attacker.com`.',
              '**Gửi request ngầm:** Trang `attacker.com` tự động kích hoạt `<form>` ẩn hoặc lệnh `fetch` gửi `POST https://api.target.com/change-email` với email kẻ tấn công.',
              '**Trình duyệt tự đính kèm cookie:** Thấy request gửi tới `target.com`, trình duyệt tự động gắn cookie `accessToken` vào request (nếu không bị `SameSite` chặn).',
              '**Kết quả:** Không có chống CSRF → Server thấy `accessToken` hợp lệ → đổi email thành công. Có Double-Submit Cookie → `attacker.com` không đọc được cookie `csrfToken` của `target.com` (do Same-Origin Policy) nên không gắn được header `X-CSRF-Token` khớp → Server trả về `403 Forbidden`.'
            ]
          }
        ]
      },
      {
        heading: '2. XSS (Cross-Site Scripting - Chèn mã kịch bản liên trang)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Vấn đề:** Ứng dụng không lọc hoặc không mã hóa dữ liệu đầu vào/đầu ra, cho phép kẻ tấn công chèn mã JavaScript độc hại trực tiếp vào trang web. Trình duyệt nạn nhân tin tưởng và thực thi đoạn mã đó như code hợp lệ.',
              '**Biểu hiện:** Mã JS lạ được thực thi khi người dùng mở trang (từ URL, ô tìm kiếm, bình luận, bài viết lưu trong DB). Có thể thấy các request lạ gửi dữ liệu ra domain ngoài hoặc giao diện bị thay đổi bất thường.',
              '**Tác hại:** Đánh cắp dữ liệu nhạy cảm (`localStorage`, `sessionStorage`, cookie không có `HttpOnly`); vô hiệu hóa hoàn toàn cơ chế chống CSRF (vì mã độc chạy cùng domain, đọc được `csrfToken`); ghi thao tác bàn phím (keylogger), điều hướng phishing, phá hoại giao diện.',
              '**Giải pháp:** **Output Encoding / Escaping** trước khi render ra HTML (tránh `dangerouslySetInnerHTML`, `innerHTML`; dùng `DOMPurify` nếu bắt buộc render HTML); cấu hình **Content Security Policy (CSP)** (`script-src \'self\'`); gắn cờ `HttpOnly` cho cookie định danh (`accessToken`, `refreshToken`).'
            ]
          },
          { type: 'h3', text: 'Luồng tấn công XSS cụ thể' },
          {
            type: 'ol',
            items: [
              '**Chèn mã độc:** Kẻ tấn công gửi bình luận chứa `<script>...</script>` lên `target.com` (hệ thống không lọc/escape đầu vào).',
              '**Nạn nhân mở trang:** Nạn nhân truy cập trang chứa bình luận đó trên `target.com`.',
              '**Thực thi trong cùng Origin:** Trình duyệt nạn nhân tải trang và chạy đoạn `<script>` độc hại dưới quyền của chính `target.com`.',
              '**Hành động của mã độc:** Đánh cắp `localStorage` / `document.cookie` (không có `HttpOnly`) gửi về `attacker.com`, hoặc đọc `csrfToken` từ `document.cookie`, tự gắn header `X-CSRF-Token` và gọi `fetch` vượt mặt hoàn toàn chống CSRF.'
            ]
          }
        ]
      },
      {
        heading: '3. Bảng so sánh CSRF vs XSS',
        blocks: [
          {
            type: 'table',
            headers: ['Tiêu chí', 'CSRF', 'XSS'],
            rows: [
              ['**Bản chất**', 'Lợi dụng sự tin tưởng của **Server** đối với **Trình duyệt** của người dùng.', 'Lợi dụng sự tin tưởng của **Trình duyệt** đối với **Trang web** (Server).'],
              ['**Hướng tấn công**', 'Một chiều (từ trang lạ gửi request mù sang trang đích, không đọc được response).', 'Hai chiều (chạy trực tiếp trên trang đích, đọc/ghi được DOM, dữ liệu và response).'],
              ['**Cần xác thực trước?**', '**Có.** Nạn nhân bắt buộc phải đang đăng nhập và có cookie phiên hợp lệ.', '**Không bắt buộc.** Có thể tấn công cả người dùng vãng lai (lừa đảo, chèn mã độc).'],
              ['**Vị trí xảy ra**', 'Tại trình duyệt nạn nhân khi mở **trang web độc hại bên ngoài** (`attacker.com`).', 'Trực tiếp trên **chính trang web bị lỗi** (`target.com`).'],
              ['**Mục tiêu chính**', 'Mượn quyền nạn nhân để thực hiện **hành động thay đổi dữ liệu** trên server.', 'Thực thi mã JS tùy ý để **đánh cắp dữ liệu**, chiếm quyền điều khiển phiên làm việc.'],
              ['**Cách phòng chống**', 'CSRF Token (Double-Submit / Synchronizer), Cookie `SameSite`, kiểm tra `Origin`/`Referer`.', 'Escape/Sanitize đầu ra, cấu hình `CSP`, đặt cờ `HttpOnly` cho cookie quan trọng.']
            ]
          }
        ]
      },
      {
        heading: '4. Lưu ý cốt lõi',
        blocks: [
          {
            type: 'ul',
            items: [
              '**XSS mạnh hơn và phá vỡ được CSRF:** Nếu trang web bị dính XSS, mọi cơ chế bảo vệ CSRF (như Double-Submit Cookie) đều bị vô hiệu hóa vì mã độc chạy cùng Origin và tự đọc được `csrfToken` để gắn vào header.',
              '**Phòng thủ theo chiều sâu:** Bắt buộc triển khai đồng thời cả hai lớp bảo vệ (chống XSS + chống CSRF) vì chúng giải quyết hai bề mặt tấn công khác nhau.'
            ]
          }
        ]
      }
    ]
  },
  'sse-protocol-and-buffering': {
    slug: 'sse-protocol-and-buffering',
    category: 'Học tập',
    date: 'Thg 12, 2026',
    title: 'Giao thức SSE và cơ chế Buffering',
    tags: ['SSE', 'HTTP', 'Nginx', 'TCP', 'Networking', 'Node.js'],
    sections: [
      {
        heading: '1. Giao thức SSE (Server-Sent Events)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Bản chất:** Là giao thức truyền dữ liệu một chiều từ Server xuống Client, hoạt động dựa trên chuẩn HTTP thông thường với định dạng `Content-Type: text/event-stream`.',
              '**Kết nối bền vững:** Khác với mô hình Request–Response truyền thống (trả về toàn bộ dữ liệu một lần rồi đóng kết nối), Client mở một kết nối HTTP duy nhất và duy trì trạng thái mở liên tục (`keep-alive`).',
              '**Truyền theo mảnh:** Do không thể xác định trước tổng dung lượng dữ liệu truyền tải (`Content-Length`), HTTP áp dụng chế độ **`Transfer-Encoding: chunked`**, cho phép chia nhỏ dữ liệu thành nhiều mảnh (chunk) và gửi nối tiếp nhau theo thời gian thực.',
              '**Ranh giới sự kiện:** Mỗi sự kiện (event) thường rất nhỏ (chỉ vài chục byte) và kết thúc bằng hai ký tự xuống dòng `\\n\\n` để trình duyệt (`EventSource`) phân tách chính xác ranh giới giữa các gói tin.'
            ]
          }
        ]
      },
      {
        heading: '2. Cơ chế Buffering (Gom đệm)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Bản chất:** Các thành phần trung gian (Nginx, Cloudflare, API Gateway) tạm thời lưu giữ dữ liệu trong một vùng nhớ tạm trên RAM (buffer) thay vì chuyển tiếp ngay lập tức.',
              '**Cơ sở kỹ thuật:** Mỗi lần truyền qua mạng đều phát sinh chi phí cố định đóng gói header TCP/IP và system call. Gửi 100 gói 10 byte tốn CPU và băng thông hơn nhiều so với 1 gói 1.000 byte. Vì vậy reverse proxy mặc định giữ dữ liệu từ upstream cho đến khi **đầy bộ đệm** (thường `4KB` hoặc `8KB`) hoặc **upstream đóng kết nối** rồi mới đẩy về client.',
              '**Xung đột với SSE:** Các gói tin SSE chỉ nặng vài chục byte nên dễ bị giữ kẹt trong buffer suốt hàng chục giây để chờ "đủ dung lượng", làm mất hoàn toàn tính chất thời gian thực.'
            ]
          }
        ]
      },
      {
        heading: '3. Cơ chế Nén dữ liệu (Compression: Gzip / Brotli)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Bản chất:** Thuật toán giúp giảm dung lượng dữ liệu truyền qua mạng bằng cách tìm chuỗi ký tự lặp lại và thay thế bằng mã đại diện ngắn hơn.',
              '**Cơ sở kỹ thuật:** Các thuật toán nén (như LZ77 trong Gzip) **bắt buộc cần một khối dữ liệu đủ lớn** (compression window/block) để phân tích sự lặp lại. Middleware nén (như `compression` trong Express) tự động **chặn luồng dữ liệu**, gom nhiều chunk nhỏ vào bộ đệm nội bộ cho đến khi đủ kích thước khối mới nén và đẩy đi.',
              '**Xung đột với SSE:** Việc nén dữ liệu vô tình tạo ra một lớp buffering ẩn ở tầng ứng dụng hoặc proxy, gây tắc nghẽn luồng sự kiện SSE.'
            ]
          }
        ]
      },
      {
        heading: '4. Trì hoãn gói tin ở tầng mạng (Thuật toán Nagle trong TCP)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Bản chất:** Cơ chế tối ưu hóa mặc định ở tầng giao vận (TCP) của hệ điều hành.',
              '**Cơ sở kỹ thuật:** Mỗi gói TCP/IP tối thiểu đã mang theo **40 byte header** (20 byte IP + 20 byte TCP). Gửi 1 byte dữ liệu làm tỷ lệ lãng phí băng thông lên tới 97.5% (*Tinygram problem*). Để khắc phục, thuật toán Nagle **giữ gói nhỏ trong bộ đệm card mạng khoảng 40ms–200ms** nhằm gom thêm dữ liệu mới thành một gói TCP lớn hơn trước khi phát đi.',
              '**Xung đột với SSE:** Tạo độ trễ (latency) ở cấp độ mili-giây cho mỗi sự kiện real-time đẩy xuống client.'
            ]
          }
        ]
      },
      {
        heading: '5. Ép dữ liệu chảy ngay (Flushing & No-Delay)',
        blocks: [
          {
            type: 'p',
            text: 'Tập hợp các kỹ thuật loại bỏ mọi hàng đợi và bộ đệm ở từng tầng, giúp dữ liệu đi thẳng từ mã nguồn xuống card mạng ngay lập tức:'
          },
          {
            type: 'ol',
            items: [
              '**Tầng ứng dụng (Node.js / Express):** `res.flushHeaders()` buộc server gửi ngay HTTP Response Headers xuống client (giúp `EventSource` chuyển ngay sang `OPEN`); `res.write(chunk)` đẩy trực tiếp từng mảnh dữ liệu ra stream thay vì chờ `res.end()`.',
              '**Tầng Reverse Proxy (Nginx / Gateway):** Gắn `X-Accel-Buffering: no` yêu cầu Nginx tắt `proxy_buffering` cho request này; gắn `Cache-Control: no-cache, no-transform` ngăn proxy/CDN lưu cache hoặc tự ý nén lại luồng.',
              '**Tầng hệ điều hành / TCP:** `socket.setNoDelay(true)` vô hiệu hóa thuật toán Nagle, buộc card mạng phát gói TCP ngay lập tức kể cả khi chỉ có 1 byte.'
            ]
          }
        ]
      },
      {
        heading: '6. Tổng hợp: `disableSseBuffering: true` hoạt động như thế nào?',
        blocks: [
          {
            type: 'p',
            text: 'Khi bật cờ cấu hình này cho các route `/api/v1/payments` và `/api/v1/webhooks`, API Gateway triển khai đồng bộ 4 hành động để khơi thông luồng dữ liệu từ Backend về Client:'
          },
          {
            type: 'ol',
            items: [
              '**Tắt nén:** Bỏ qua middleware Gzip/Brotli và xóa header `Accept-Encoding` để ngăn gom khối dữ liệu.',
              '**Tắt proxy buffer:** Đính kèm `X-Accel-Buffering: no` và `no-transform` để Nginx/CDN chuyển tiếp từng byte ngay lập tức.',
              '**Ép đẩy stream:** Gọi `flushHeaders()` ngay khi thiết lập kết nối và truyền trực tiếp từng chunk từ upstream về downstream.',
              '**Tắt trì hoãn TCP:** Thiết lập `setNoDelay(true)` trên socket để loại bỏ độ trễ gom gói của thuật toán Nagle.'
            ]
          }
        ]
      },
      {
        heading: 'So sánh chung và sự đánh đổi tài nguyên',
        blocks: [
          {
            type: 'p',
            text: 'Cả 3 cơ chế (Buffering, Compression, Thuật toán Nagle) đều chia sẻ chung một nguyên lý cốt lõi là **gom các mảnh dữ liệu nhỏ thành một khối lớn (batching/coalescing)** trước khi truyền đi; chúng chỉ khác nhau ở **tầng thực thi** và **ngưỡng kích hoạt**:'
          },
          {
            type: 'table',
            headers: ['Cơ chế', 'Tầng thực thi', 'Ngưỡng gom khối (Khi nào mới đẩy đi?)'],
            rows: [
              ['**Buffering**', 'Reverse Proxy / Gateway (HTTP)', 'Chờ đầy dung lượng bộ đệm RAM quy định (thường 4KB – 8KB) hoặc khi đóng kết nối.'],
              ['**Compression**', 'Ứng dụng (Node.js) hoặc Proxy', 'Chờ đủ kích thước cửa sổ dữ liệu (compression block) để tìm chuỗi lặp lại.'],
              ['**Thuật toán Nagle**', 'Nhân hệ điều hành / Card mạng (TCP)', 'Chờ gói tin đạt kích thước tối đa mạng (MSS) hoặc chờ gói xác nhận ACK từ client.']
            ]
          },
          {
            type: 'callout',
            title: '**Tại sao sự đánh đổi này vẫn khả thi?**',
            paragraphs: [
              'Dù chi phí tính trên mỗi byte của SSE cao hơn, **tổng lưu lượng dữ liệu (total volume) lại rất nhỏ**. SSE chỉ dùng cho các bản tin sự kiện rời rạc tần suất thấp (như thông báo trạng thái thanh toán), không dùng để truyền tải dữ liệu lớn liên tục như video.'
            ]
          }
        ]
      }
    ]
  },
  'transactional-outbox-pattern': {
    slug: 'transactional-outbox-pattern',
    category: 'Học tập',
    date: 'Thg 12, 2026',
    title: 'Transactional Outbox Pattern',
    tags: ['Microservices', 'Kafka', 'Database', 'Distributed Systems', 'Patterns'],
    sections: [
      {
        heading: '1. Vấn đề "Ghi kép" (Dual-write problem)',
        blocks: [
          {
            type: 'p',
            text: 'Khi một microservice cần cập nhật cơ sở dữ liệu (database) và đồng thời gửi sự kiện đến một hệ thống nhắn tin như **Apache Kafka**, chúng không thể thực hiện giao dịch (transaction) đồng nhất trên cả hai hệ thống. Nếu một hệ thống cập nhật thành công nhưng hệ thống kia thất bại, dữ liệu sẽ bị không đồng bộ.'
          }
        ]
      },
      {
        heading: '2. Giải pháp: Transactional Outbox Pattern',
        blocks: [
          {
            type: 'p',
            text: 'Để giải quyết, thay vì ghi đồng thời vào cả hai nơi, chúng ta đưa logic giao dịch vào trong database:'
          },
          {
            type: 'ul',
            items: [
              '**Bước 1:** Khi cập nhật dữ liệu vào database, microservice đồng thời ghi sự kiện vào một bảng gọi là **Outbox Table** trong cùng một giao dịch (transaction). Vì cùng nằm trong một database, nên đảm bảo tính nguyên tử (atomic): hoặc cả hai đều lưu, hoặc không gì cả.',
              '**Bước 2:** Một tiến trình riêng biệt (như **Kafka connector** hoặc **Change Data Capture**) sẽ **bất đồng bộ (asynchronously)** theo dõi bảng Outbox này, lấy các sự kiện mới và gửi chúng vào **Apache Kafka**.',
              '**Bước 3:** Sau khi gửi thành công, sự kiện sẽ được xóa khỏi bảng Outbox.'
            ]
          }
        ]
      },
      {
        heading: '3. Ưu và nhược điểm',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Ưu điểm:** Đảm bảo sự đồng bộ giữa dữ liệu database và sự kiện trong **Kafka**, không bỏ lỡ sự kiện nào.',
              '**Giao dịch đảm bảo:** Cung cấp cơ chế **"ít nhất một lần" (at-least-once delivery)**. Mọi sự kiện đều đến được **Kafka**, nhưng đôi khi có thể bị lặp lại do quá trình thử lại (retry) khi gặp lỗi mạng.',
              '**Thách thức:** Với lượng truy cập lớn, bảng Outbox có thể gây áp lực lên tài nguyên hệ thống, đặc biệt khi database xử lý việc xóa dữ liệu không hiệu quả (tạo nhiều "tombstones"). Cần có cấu hình phù hợp để quản lý bảng này hiệu quả hơn.'
            ]
          }
        ]
      }
    ]
  },
  'asterisk-ip-block-incident-audit': {
    slug: 'asterisk-ip-block-incident-audit',
    category: 'Kinh nghiệm',
    date: 'Thg 11, 2026',
    title: 'Điều tra & Xử lý Sự cố Chặn IP trên máy chủ Asterisk',
    tags: ['Linux', 'Security Audit', 'Networking', 'Asterisk', 'Incident Response'],
    sections: [
      {
        heading: '1. Tóm tắt diễn biến sự cố',
        blocks: [
          {
            type: 'p',
            text: 'Vào tháng 11/2026, trong quá trình triển khai tích hợp chatbot cho dịch vụ giao hàng, hệ thống tổng đài Asterisk gặp tình trạng hoạt động chập chờn và ứng dụng gọi điện Zoiper không nghe được âm thanh. Kiểm tra trực tiếp trên máy chủ cho thấy các dịch vụ lõi Asterisk và cấu hình tường lửa cục bộ vẫn bình thường.'
          },
          {
            type: 'p',
            text: 'Dùng `traceroute` ra các đích quốc tế phát hiện gói tin bị nghẽn ngay tại nút mạng của nhà mạng FPT; đối chiếu mã nguồn cho thấy có các đoạn mã cần phân giải tên miền quốc tế (DNS), khiến tổng đài bị treo/timeout. Phía nhà mạng phản hồi hệ thống giám sát ghi nhận lưu lượng nghi ngờ spam outbound từ tháng 03/2026 và đã áp dụng rule chặn chiều đi quốc tế cùng cổng DNS (`53`) từ ngày 13/08/2026.'
          },
          {
            type: 'p',
            text: 'Toàn bộ máy chủ đã được kiểm toán chuyên sâu từ lớp ứng dụng (Asterisk/FreePBX, Apache, Sendy, WordPress) xuống lớp mạng (Exim, NAT) và lõi hệ điều hành (RAM, tiến trình, crontab, SSH). Kết quả chứng minh máy chủ hoàn toàn sạch; sau khi gửi yêu cầu kèm bằng chứng kiểm toán, nhà mạng đã gỡ chặn hoàn toàn và khôi phục ổn định toàn bộ dịch vụ.'
          }
        ]
      },
      {
        heading: '2. Giai đoạn 1: Khởi phát sự cố & Khoanh vùng hướng mạng',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Triệu chứng:** Tổng đài Asterisk kết nối chập chờn; softphone Zoiper mất âm thanh (lỗi luồng thoại/tín hiệu).',
              '**Kiểm tra cục bộ:** Dịch vụ Asterisk và các rule tường lửa trên server đều bình thường.',
              '**Dò tuyến mạng (`traceroute`):** Gói tin bị rớt khi đi qua lớp IP nhà mạng ra hướng quốc tế.',
              '**Nguyên nhân gián tiếp:** Mã nguồn tích hợp cần phân giải DNS quốc tế, bị treo khi chiều đi quốc tế và cổng `53` bị nhà mạng chặn từ 13/08/2026.'
            ]
          }
        ]
      },
      {
        heading: '3. Giai đoạn 2: Kiểm toán Bảo mật Chuyên sâu',
        blocks: [
          { type: 'h3', text: '3.1. Lớp Tổng đài (Asterisk & FreePBX)' },
          {
            type: 'p',
            text: 'Quét các hàm socket/mã độc (`fsockopen`, `stream_socket_client`, `eval($_POST`, `base64_decode`) trên mã nguồn web/FreePBX và rà soát `ps aux` cùng toàn bộ crontab của mọi user hệ thống.'
          },
          {
            type: 'code',
            content: `grep -rnE "fsockopen|stream_socket_client|eval\\(\\\\\$_POST|base64_decode\\(" \\
  /var/www/html /home/html/sendy 2>/dev/null \\
  | grep -vE "PHPMailer|smtp\\.php|Swift|Zend|Symfony|vendor/" | head -n 30

ps aux
for u in $(cut -f1 -d: /etc/passwd); do crontab -l -u $u 2>/dev/null | grep -v "^#" | sed "s/^/[$u] /"; done`
          },
          {
            type: 'ul',
            items: [
              '**Kết quả:** Chỉ trả về các module hợp lệ của FreePBX; tiến trình `asterisk` chạy ổn định (~1.2% CPU, 1.2% MEM); crontab chỉ gồm các tác vụ chuẩn (`freepbx-cron-scheduler.php`, `fwconsole`, `backup.php`).'
            ]
          },
          { type: 'h3', text: '3.2. Lớp Ứng dụng Web (Apache, Sendy, WordPress)' },
          {
            type: 'p',
            text: 'Kiểm tra log web dung lượng lớn (`sendy_https-access_log` 292MB tích lũy hơn 7 năm không xoay vòng log), thống kê các request `POST` có mã `200`, kiểm tra giả thuyết "Subscription Bombing" trong cơ sở dữ liệu Sendy, và tìm các file `.php` sửa đổi trong năm 2026.'
          },
          {
            type: 'code',
            content: `awk '$6=="\\"POST" && $9=="200" {print $7}' /home/html/logs/sendy_https-access_log \\
  | grep -v "progress.php" | sort | uniq -c | sort -nr | head -n 20

find /var/www/html /home/html -type f -name "*.php" -newermt "2026-01-01" -ls 2>/dev/null`
          },
          {
            type: 'ul',
            items: [
              '**Phân tích log:** 34.548 request `POST /` trong hơn 7 năm chia trung bình chỉ ~12–15 request/ngày — là nhiễu nền từ các bot quét tự động (`PerplexityBot`, `ClaudeBot`, `Go-http-client`), không phải đợt phát tán spam.',
              '**Database & Uploads:** Request vào `subscribe-form.php` đã dừng từ 12/2020; toàn bộ bản ghi `subscribers` đều `confirmed = 1`; không có file `.php` mới hay webshell nào trong năm 2026.'
            ]
          },
          { type: 'h3', text: '3.3. Lớp Mạng, NAT, Exim & Lõi Hệ điều hành' },
          {
            type: 'code',
            content: `ip addr show ; iptables -t nat -L -n -v ; echo "ip_forward=$(cat /proc/sys/net/ipv4/ip_forward)"
ls -la /proc/*/exe 2>/dev/null | grep -E "deleted|/tmp|/dev/shm|/var/tmp"
last -F | grep "2026" | head -n 20`
          },
          {
            type: 'ul',
            items: [
              '**Mạng & NAT:** Bảng NAT trống, `ip_forward=0` (máy chủ không chuyển tiếp lưu lượng cho thiết bị khác); log Exim sạch không gửi thư rác ra ngoài.',
              '**Lõi HĐH & SSH:** Không có tiến trình chạy từ file đã xóa hay `/tmp`, `/dev/shm`; cron hệ thống chuẩn; toàn bộ lịch sử đăng nhập SSH năm 2026 đều từ các IP quản trị quen thuộc.'
            ]
          }
        ]
      },
      {
        heading: '4. Quyết định xử lý & Kết quả',
        blocks: [
          {
            type: 'ol',
            items: [
              '**Giữ nguyên tường lửa cục bộ:** Không khóa các cổng mail `25, 465, 587` vì máy chủ đã được chứng minh sạch.',
              '**Không duy trì bẫy tạm thời:** Không giữ `auto_prepend_file` trên webroot để tránh nguy cơ ghi nhầm mật khẩu người dùng thật vào log tạm.',
              '**Gỡ chặn từ nhà mạng:** Sau khi gửi kết quả kiểm toán, nhà mạng đã gỡ hoàn toàn rule chặn từ 13/08/2026; tổng đài Asterisk, Zoiper và luồng chatbot hoạt động ổn định trở lại.'
            ]
          }
        ]
      }
    ]
  },
  'nextu-v2-system-design': {
    slug: 'nextu-v2-system-design',
    category: 'Kinh nghiệm',
    date: '2026',
    title: 'NextU V2 — Phân tích & Thiết kế Hệ thống (PDF)',
    tags: ['System Design', 'Microservices', 'NextU V2', 'PDF'],
    pdfUrl: './assets/docs/nextu-v2-system-design.pdf'
  },
  'nextstay-v2-system-design': {
    slug: 'nextstay-v2-system-design',
    category: 'Kinh nghiệm',
    date: '2026',
    title: 'NextStay V2 — Phân tích & Thiết kế Hệ thống (PDF)',
    tags: ['System Design', 'Marketplace', 'NextStay V2', 'PDF'],
    pdfUrl: './assets/docs/nextstay-v2-system-design.pdf'
  },
  'ssh-key-authentication-setup': {
    slug: 'ssh-key-authentication-setup',
    category: 'Học tập',
    date: '2026',
    title: 'Quy trình thiết lập đăng nhập SSH Key (Windows sang Linux)',
    tags: ['SSH', 'Linux', 'Windows', 'DevOps', 'Security'],
    sections: [
      {
        heading: 'Bước 1: Tạo cặp SSH Key',
        blocks: [
          {
            type: 'p',
            text: 'Chạy trên **[MÁY CÁ NHÂN]** (Windows PowerShell) để tạo cặp khóa Ed25519 riêng cho máy chủ:'
          },
          {
            type: 'code',
            content: `ssh-keygen -t ed25519 -f $env:USERPROFILE\\.ssh\\id_ed25519_tenserver`
          }
        ]
      },
      {
        heading: 'Bước 2: Lấy nội dung Public Key',
        blocks: [
          {
            type: 'p',
            text: 'Chạy trên **[MÁY CÁ NHÂN]** để in ra đúng 1 dòng khóa công khai bắt đầu bằng `ssh-ed25519`, sau đó sao chép toàn bộ dòng này:'
          },
          {
            type: 'code',
            content: `Get-Content $env:USERPROFILE\\.ssh\\id_ed25519_tenserver.pub`
          }
        ]
      },
      {
        heading: 'Bước 3: Đưa Public Key lên Server và phân quyền chuẩn',
        blocks: [
          {
            type: 'p',
            text: 'Chạy trên **[SERVER]** Linux để thêm khóa vào `~/.ssh/authorized_keys` và thiết lập quyền đúng chuẩn OpenSSH:'
          },
          {
            type: 'code',
            content: `mkdir -p ~/.ssh
echo "DAN_CHUOI_PUBLIC_KEY_1_DONG_VAO_DAY" >> ~/.ssh/authorized_keys
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
ls -la ~/.ssh && wc -l ~/.ssh/authorized_keys`
          },
          {
            type: 'ul',
            items: [
              'Thư mục `.ssh` phải có quyền `drwx------` (`700`) và `authorized_keys` là `-rw-------` (`600`), thuộc đúng user đang cấu hình.',
              'Mỗi khóa nằm gọn trên **1 dòng duy nhất** không bị ngắt dòng.'
            ]
          },
          {
            type: 'note',
            text: 'Lưu ý: Nếu dùng user mới tạo bằng `useradd` chưa từng đặt mật khẩu, chạy thêm `sudo usermod -p \'*\' <ten_user>` để mở khóa trạng thái `!!` trong `/etc/shadow`, tránh bị OpenSSH bản mới từ chối đăng nhập.'
          }
        ]
      },
      {
        heading: 'Bước 4: Lưu cấu hình kết nối nhanh (Alias)',
        blocks: [
          {
            type: 'p',
            text: 'Chạy trên **[MÁY CÁ NHÂN]** (thay IP, User, Port thực tế của server):'
          },
          {
            type: 'code',
            content: `Add-Content -Path $env:USERPROFILE\\.ssh\\config -Value "\`nHost ten-server\`n    HostName <server-ip>\`n    User <username>\`n    Port 22\`n    IdentityFile ~/.ssh/id_ed25519_tenserver\`n    IdentitiesOnly yes"
Get-Content $env:USERPROFILE\\.ssh\\config | Select-Object -Last 6`
          }
        ]
      },
      {
        heading: 'Bước 5: Kiểm tra đăng nhập tự động bằng Key',
        blocks: [
          {
            type: 'p',
            text: 'Chạy trên **[MÁY CÁ NHÂN]**. Kết quả đúng là vào thẳng shell của server **mà không hỏi `password:`** (lần đầu tiên sẽ hỏi xác nhận host key, gõ `yes` rồi `Enter`):'
          },
          {
            type: 'code',
            content: `ssh ten-server`
          }
        ]
      },
      {
        heading: 'Bước 6: Tắt đăng nhập bằng mật khẩu (Tùy chọn)',
        blocks: [
          {
            type: 'p',
            text: 'Chỉ thực hiện trên **[SERVER]** sau khi Bước 5 đã đăng nhập bằng SSH Key thành công:'
          },
          {
            type: 'code',
            content: `sudo sed -i 's/^#*PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo sed -i 's/^#*PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config
sudo sshd -t && sudo systemctl restart ssh`
          },
          {
            type: 'ul',
            items: [
              '`sudo sshd -t` không báo lỗi nghĩa là cấu hình hợp lệ trước khi khởi động lại dịch vụ SSH.',
              'Thử kết nối từ máy không có Private Key sẽ lập tức nhận `Permission denied (publickey)`.'
            ]
          }
        ]
      }
    ]
  },
  'vps-deployment-workflow': {
    slug: 'vps-deployment-workflow',
    category: 'Học tập',
    date: '18 Thg 10, 2025',
    title: 'Quy trình triển khai VPS & Nginx (Sơ đồ)',
    tags: ['VPS', 'Nginx', 'Deployment', 'Diagram'],
    diagramUrl: './assets/docs/Workflow.drawio.html'
  },
  'react-fundamentals-hooks-notes': {
    slug: 'react-fundamentals-hooks-notes',
    category: 'Học tập',
    date: '25 Thg 4, 2025',
    title: 'Ghi chú học tập React Fundamentals & Hooks',
    tags: ['React', 'Hooks', 'JavaScript', 'CSS Modules', 'Frontend'],
    sections: [
      {
        heading: '1. Khởi tạo dự án & Hệ sinh thái gói (npm / npx / yarn)',
        blocks: [
          {
            type: 'code',
            content: `npm create vite@latest . -- --template react
npm install
npm install -g npm-check-updates`
          },
          {
            type: 'ul',
            items: [
              '**`npm`:** Trình quản lý gói của Node.js, hỗ trợ cài ở phạm vi dự án (project scope) hoặc toàn cục (global scope).',
              '**`npx`:** Thực thi trực tiếp file `bin` của thư viện trong `node_modules/.bin`; nếu chưa cài, `npx` tự tải tạm từ npm, chạy lệnh rồi xóa để tránh cài thừa.',
              '**`dependencies` vs `devDependencies`:** `dependencies` dùng cho cả dev và production; `devDependencies` chỉ phục vụ quá trình phát triển.',
              '**Cấu trúc cơ bản:** `node_modules` chứa thư viện đã cài; `public` chứa file tĩnh truy cập trực tiếp qua URL; khi import không ghi tên file mặc định trỏ vào `index`.'
            ]
          }
        ]
      },
      {
        heading: '2. Biểu thức JSX `{}` & PropTypes',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Chức năng của `{}` trong JSX:** Chèn expression (không chèn statement), không dùng `if-else` mà dùng toán tử 3 ngôi (ternary), chèn thuộc tính đối tượng hoặc `src` ảnh cho thẻ `<img>`.',
              '**PropTypes:** Cài `prop-types` để kiểm tra kiểu props và xử lý cảnh báo ESLint khi khai báo component.'
            ]
          }
        ]
      },
      {
        heading: '3. `useEffect`, Cleanup & `useLayoutEffect`',
        blocks: [
          {
            type: 'ul',
            items: [
              '**`useEffect(callback)`:** Chạy lại sau mỗi lần component re-render (ít dùng).',
              '**`useEffect(callback, [])`:** Chỉ chạy 1 lần duy nhất sau khi component mounted (tránh gọi lại API mỗi lần `useState`).',
              '**`useEffect(callback, [deps])`:** Chạy lại mỗi khi giá trị trong `deps` thay đổi.',
              '**Bản chất Side Effect:** Ưu tiên render giao diện ra DOM trước rồi mới thực thi callback side effect để không chặn UI.',
              '**Cleanup function:** Luôn chạy trước khi component unmounted (gỡ `window.removeEventListener`, `clearInterval`) và chạy trước callback lần mới (trừ lần mount đầu) để dọn trạng thái cũ.'
            ]
          },
          {
            type: 'table',
            headers: ['Thứ tự', '`useEffect`', '`useLayoutEffect`'],
            rows: [
              ['1', 'Cập nhật lại state', 'Cập nhật lại state'],
              ['2', 'Cập nhật DOM (mutated)', 'Cập nhật DOM (mutated)'],
              ['3', 'Render lại UI', 'Gọi cleanup nếu `deps` đổi (sync)'],
              ['4', 'Gọi cleanup nếu `deps` đổi', 'Gọi callback `useLayoutEffect` (sync)'],
              ['5', 'Gọi callback `useEffect`', 'Render lại UI']
            ]
          }
        ]
      },
      {
        heading: '4. `useRef`, `memo()`, `useCallback` & `useMemo`',
        blocks: [
          {
            type: 'ul',
            items: [
              '**`useRef`:** Giữ tham chiếu tới DOM element hoặc giá trị bất kỳ (như `timerID` của `setInterval`) qua các lần re-render mà không bị reset về giá trị ban đầu; luôn trả về object có thuộc tính `.current`.',
              '**`React.memo()` (HOC):** Ghi nhớ props để tránh re-render không cần thiết. Tuy nhiên nếu prop là hàm khởi tạo lại mỗi lần render, reference mới khiến `memo` vẫn re-render.',
              '**`useCallback(cb, deps)`:** Giữ nguyên reference của hàm giữa các lần render khi `deps` không đổi — dùng đi cặp với `React.memo()`.',
              '**`useMemo(cb, deps)`:** Ghi nhớ kết quả tính toán để tránh chạy lại logic tốn kém không cần thiết.'
            ]
          }
        ]
      },
      {
        heading: '5. Quản lý State & Ref nâng cao (`useReducer`, Context, `forwardRef`)',
        blocks: [
          {
            type: 'ul',
            items: [
              '**`useReducer`:** Thay thế `useState` cho state phức tạp/lồng nhau theo 4 bước: khởi tạo `initState` → khai báo `actions` → viết `reducer` → gọi `dispatch`.',
              '**Context (`createContext` & `useContext`):** Truyền dữ liệu trực tiếp từ component cha xuống con sâu mà không cần truyền props qua tầng trung gian (1. Tạo Context → 2. Bọc `Provider` → 3. Nhận bằng `useContext`).',
              '**`forwardRef` & `useImperativeHandle`:** Chuyển tiếp ref xuống component con và chỉ expose các hàm/thuộc tính chọn lọc thay vì lộ toàn bộ DOM node.'
            ]
          }
        ]
      },
      {
        heading: '6. CSS Modules, `clsx`, `import.meta` & Routing',
        blocks: [
          {
            type: 'ul',
            items: [
              '**CSS Modules:** Mỗi class được mã hóa độc lập theo đường dẫn tránh xung đột CSS (nên đặt tên camelCase, không dùng tag name); kết hợp component `GlobalStyles` cho style dùng chung.',
              '**`clsx`:** Ghép class có điều kiện gọn gàng (`clsx(styles.btn, { [styles.active]: isActive })`), kết hợp dễ dàng với class toàn cục.',
              '**`import.meta`:** Object đặc biệt trong ES Module cung cấp thông tin ngữ cảnh của chính module đang chạy.',
              '**React Router:** `Link` thay thẻ `<a>` điều hướng; `NavLink` bổ sung trạng thái `active` cho route hiện tại; `Navigate` dùng để redirect theo logic.'
            ]
          }
        ]
      }
    ]
  }
};
