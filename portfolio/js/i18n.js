const STORAGE_KEY = 'portfolio_lang';
const SUPPORTED_LANGS = ['en', 'vi'];

export const UI_TRANSLATIONS = {
  en: {
    page_title_home: 'Pham Van Minh — Full-stack Developer',
    page_title_blog: 'Blog — Pham Van Minh',
    skip_link: 'Skip to content',
    brand: 'Pham Van Minh',
    nav_menu: 'Menu',
    nav_experience: 'Experience',
    nav_projects: 'Projects',
    nav_skills: 'Skills',
    nav_blog: 'Blog',
    nav_contact: 'Contact',

    hero_eyebrow: 'Full-stack Developer · Hanoi',
    hero_title: 'Building production web applications from data architecture to deployment.',
    hero_subtitle:
      'Third-year Mathematics and Informatics student at Hanoi University of Science and Technology and Full-stack Developer at NextU, specializing in responsive Next.js interfaces, scalable APIs, and end-to-end production deployment and operations.',
    hero_cta_resume: 'Download Resume',
    hero_cta_projects: 'Featured Projects',
    hero_cta_contact: 'Contact',

    exp_heading: 'Work Experience',
    exp_period: 'Jan 2026 – Present',
    exp_location: 'Hanoi, Vietnam',
    exp_role: 'Full-stack Developer',
    exp_point_1:
      '<strong>NextU (nextu.vn):</strong> Initially built responsive Next.js interfaces, refactored C# / ASP.NET APIs with SQL Server, and managed production deployments; later led the full V2 system redesign to support the new membership-driven co-living business model, unifying chain-wide operations, room bookings, service plans, events, and partner distribution.',
    exp_point_2:
      '<strong>NextStay (nextstay.vn):</strong> Initially developed the rental discovery platform and later re-architected it into a V2 multi-brand rental marketplace serving both independent agent leads and verified partner brands, with map-based discovery, online booking, and automated commission settlement.',

    proj_heading: 'Featured Projects',
    badge_ai: 'AI-Assisted',
    badge_manual: 'Hand-coded',
    proj_details: 'Details',

    proj_nextu_meta: 'Production · Team of 2 · Jan 2026 – Present',
    proj_nextu_title: 'NextU Ecosystem (Next Universe & NextStay)',
    proj_nextu_desc:
      'Dual-platform co-living and rental marketplace ecosystem powering customer web apps and internal admin portals across Hanoi.',
    proj_nextu_f1:
      '<strong>NextU Co-living:</strong> Chain-wide room booking, membership service plans, community events, and partner distribution.',
    proj_nextu_f2:
      '<strong>NextStay Marketplace:</strong> Map-based property discovery, listing comparison, agent leads, verified partner brands, and automated commission settlement.',
    proj_nextu_f3:
      '<strong>Production Ops:</strong> End-to-end deployment, Nginx reverse proxy, server configuration, monitoring, and backup management.',

    proj_tyhh_meta: 'Personal · 3 Repos · Jan 11, 2026',
    proj_tyhh_title: 'Online Video Learning (Tyhh)',
    proj_tyhh_desc:
      'Full-stack LMS connecting teacher course/schedule management with student video/document learning and interactive experimentation.',
    proj_tyhh_f1:
      '<strong>Playground Virtual Lab:</strong> Interactive chemical combination lab paired with a student ranking system.',
    proj_tyhh_f2:
      '<strong>Realtime &amp; Mail:</strong> Live notifications and comment threads via WebSocket plus Nodemailer email delivery.',
    proj_tyhh_f3:
      '<strong>Auth &amp; Portals:</strong> JWT &amp; OAuth with RBAC across student UI (TYHH-MUI) and Next.js admin portal (TYHH-ADMIN).',

    proj_lol_meta: 'Personal · 2 Repos · May 7, 2026',
    proj_lol_title: 'League of Legends Matrix (LOL Matrix)',
    proj_lol_desc:
      'Matchup-lookup platform helping players explore champion matchup matrices and share practical lane strategies.',
    proj_lol_f1:
      '<strong>Matchup Matrix &amp; Builds:</strong> Interactive matchup grid, detail views, and rune, skill-order, item, and spell guides.',
    proj_lol_f2:
      "<strong>Data Dragon Sync:</strong> Automated catalog sync scripts filtered by target mode (Summoner's Rift items, CLASSIC spells).",
    proj_lol_f3:
      '<strong>Session Auth:</strong> Cookie-based JWT authentication flow across Next.js frontend and Express.js APIs.',

    proj_blogk_meta: 'Personal · 2 Repos · Aug 10, 2025',
    proj_blogk_title: 'Multi-author Blog (Blogk)',
    proj_blogk_desc:
      'Multi-author publishing platform combining social reading interactions, real-time messaging, and an integrated AI assistant.',
    proj_blogk_f1:
      '<strong>Publishing &amp; Social:</strong> User/post management with follows, likes, and comment threads.',
    proj_blogk_f2:
      '<strong>Realtime Messaging:</strong> Live chat and push notifications powered by WebSocket and Nodemailer.',
    proj_blogk_f3:
      '<strong>AI Integration:</strong> Embedded OpenAI chatbot alongside JWT &amp; OAuth authentication.',

    proj_nettruyen_meta: 'Personal · 1 Repo · Sep 28, 2025',
    proj_nettruyen_title: 'Nettruyen Crawler',
    proj_nettruyen_desc:
      'Manga reading platform backed by an automated web crawler that scrapes and catalogs comics by genre and chapter.',
    proj_nettruyen_f1:
      '<strong>Automated Crawler:</strong> Puppeteer scraper periodically fetching and indexing manga titles, genres, and chapters.',
    proj_nettruyen_f2:
      '<strong>Reader UI:</strong> React catalog browsing and chapter-by-chapter reading interface.',
    proj_nettruyen_f3:
      '<strong>Backend &amp; Storage:</strong> Express.js and Sequelize relational MySQL schema reusing auth and notification modules.',

    skills_eyebrow: '03 / Capabilities',
    skills_heading: 'Technical Skills',
    skills_subtitle:
      'Core technologies applied across production web applications, backend services, and server operations.',
    skill_cat_lang: 'Programming Languages',
    skill_cat_fe: 'Frontend & UI',
    skill_cat_be: 'Backend & Realtime',
    skill_cat_db: 'Databases & ORMs',
    skill_cat_devops: 'DevOps & Infrastructure',
    skill_cat_msg: 'Messaging & Automation',
    skill_cat_ai: 'Coding Agents',

    blog_heading: 'Blog',
    filter_all: 'All',
    filter_work: 'Experience',
    filter_learning: 'Learning',
    cat_work_learning: 'Experience · Learning',
    cat_work: 'Experience',
    cat_learning: 'Learning',

    post_date_linux: 'Dec 16, 2026',
    post_date_dec13: 'Dec 13, 2026',
    post_date_dec2026: 'Dec 2026',
    post_date_nov2026: 'Nov 2026',
    post_date_oct2025: 'Oct 18, 2025',
    post_date_apr2025: 'Apr 25, 2025',

    post_title_linux: 'Multi-Disk LVM Storage Audit',
    post_title_request: 'Journey of a Request: From Browser to Database',
    post_title_csrf: 'Overview of CSRF and XSS',
    post_title_sse: 'SSE Protocol and Buffering Mechanisms',
    post_title_outbox: 'Transactional Outbox Pattern',
    post_title_asterisk: 'Asterisk Server IP Block Incident & Security Audit',
    post_title_nextu_pdf: 'NextU V2 — System Analysis & Design (PDF)',
    post_title_nextstay_pdf: 'NextStay V2 — System Analysis & Design (PDF)',
    post_title_ssh: 'SSH Key Authentication Setup Guide (Windows to Linux)',
    post_title_vps: 'VPS & Nginx Deployment Workflow (Diagram)',
    post_title_react: 'React Fundamentals & Hooks — Study Notes',

    contact_heading: 'Contact',
    footer_brand: 'Pham Van Minh · Hanoi',
    footer_portfolio: 'Portfolio',
    dialog_close: 'Close',

    modal_problem: 'Problem',
    modal_architecture: 'Architecture',
    modal_solutions: 'Key Implementation',
    modal_links: 'Links',

    pagination_prev: 'Prev',
    pagination_next: 'Next',
    post_back: '← Back to Blog',
    post_prev: 'Previous',
    post_next: 'Next',
    post_not_found: 'Article not found',
    post_not_found_desc: 'The requested article does not exist. Return to the blog list to view available posts.',
    post_pdf_fallback: 'Reference Document (PDF)'
  },
  vi: {
    page_title_home: 'Phạm Văn Minh — Lập trình viên Full-stack',
    page_title_blog: 'Blog — Phạm Văn Minh',
    skip_link: 'Bỏ qua đến nội dung',
    brand: 'Phạm Văn Minh',
    nav_menu: 'Menu',
    nav_experience: 'Kinh nghiệm',
    nav_projects: 'Dự án',
    nav_skills: 'Kỹ năng',
    nav_blog: 'Blog',
    nav_contact: 'Liên hệ',

    hero_eyebrow: 'Full-stack Developer · Hà Nội',
    hero_title: 'Xây dựng ứng dụng web thực tế từ kiến trúc dữ liệu đến triển khai vận hành.',
    hero_subtitle:
      'Sinh viên năm 3 ngành Toán - Tin tại Đại học Bách khoa Hà Nội và Lập trình viên Full-stack tại NextU, chuyên phát triển giao diện Next.js responsive, API mở rộng và triển khai vận hành hệ thống production trọn vẹn.',
    hero_cta_resume: 'Tải CV',
    hero_cta_projects: 'Dự án nổi bật',
    hero_cta_contact: 'Liên hệ',

    exp_heading: 'Kinh nghiệm làm việc',
    exp_period: 'Thg 1 2026 – Hiện tại',
    exp_location: 'Hà Nội, Việt Nam',
    exp_role: 'Full-stack Developer',
    exp_point_1:
      '<strong>NextU (nextu.vn):</strong> Giai đoạn đầu xây dựng giao diện Next.js responsive, tái cấu trúc API C# / ASP.NET với SQL Server và vận hành triển khai production; giai đoạn sau thiết kế lại toàn bộ hệ thống V2 theo mô hình co-living thành viên mới, thống nhất vận hành chuỗi, đặt phòng, gói dịch vụ, sự kiện và phân phối đối tác.',
    exp_point_2:
      '<strong>NextStay (nextstay.vn):</strong> Giai đoạn đầu phát triển nền tảng tìm kiếm nhà thuê, sau đó tái kiến trúc thành sàn cho thuê đa thương hiệu V2 phục vụ cả môi giới độc lập và thương hiệu đối tác xác thực, tích hợp tìm kiếm theo bản đồ, đặt phòng trực tuyến và đối soát hoa hồng tự động.',

    proj_heading: 'Dự án nổi bật',
    badge_ai: 'Hỗ trợ AI',
    badge_manual: 'Tự code',
    proj_details: 'Chi tiết',

    proj_nextu_meta: 'Production · Nhóm 2 người · Thg 1 2026 – Hiện tại',
    proj_nextu_title: 'Hệ sinh thái NextU (Next Universe & NextStay)',
    proj_nextu_desc:
      'Hệ sinh thái hai nền tảng co-living và sàn cho thuê vận hành web khách hàng và cổng quản trị nội bộ tại Hà Nội.',
    proj_nextu_f1:
      '<strong>NextU Co-living:</strong> Đặt phòng toàn chuỗi, gói dịch vụ thành viên, sự kiện cộng đồng và phân phối đối tác.',
    proj_nextu_f2:
      '<strong>Sàn NextStay:</strong> Tìm kiếm phòng trên bản đồ, so sánh tin đăng, quản lý nguồn môi giới, đối tác xác thực và đối soát hoa hồng tự động.',
    proj_nextu_f3:
      '<strong>Vận hành Production:</strong> Triển khai trọn vẹn, reverse proxy Nginx, cấu hình server, giám sát và quản lý sao lưu.',

    proj_tyhh_meta: 'Cá nhân · 3 Repo · 11 Thg 1, 2026',
    proj_tyhh_title: 'Nền tảng học trực tuyến (Tyhh)',
    proj_tyhh_desc:
      'Hệ thống LMS full-stack kết nối quản lý khóa học/lịch giảng của giáo viên với học video/tài liệu và phòng thí nghiệm ảo cho học sinh.',
    proj_tyhh_f1:
      '<strong>Phòng thí nghiệm ảo:</strong> Tương tác ghép phản ứng hóa học kết hợp bảng xếp hạng học sinh.',
    proj_tyhh_f2:
      '<strong>Realtime &amp; Email:</strong> Thông báo và bình luận thời gian thực qua WebSocket kèm gửi mail bằng Nodemailer.',
    proj_tyhh_f3:
      '<strong>Phân quyền &amp; Cổng quản trị:</strong> JWT &amp; OAuth kèm RBAC cho giao diện học sinh (TYHH-MUI) và trang quản trị Next.js (TYHH-ADMIN).',

    proj_lol_meta: 'Cá nhân · 2 Repo · 7 Thg 5, 2026',
    proj_lol_title: 'League of Legends Matrix (LOL Matrix)',
    proj_lol_desc:
      'Nền tảng tra cứu kèo đấu giúp người chơi khám phá ma trận đối đầu tướng và chia sẻ kinh nghiệm đi đường thực tế.',
    proj_lol_f1:
      '<strong>Ma trận kèo đấu &amp; Trang bị:</strong> Bảng tra cứu kèo tương tác, chi tiết bảng ngọc, thứ tự kỹ năng, lên đồ và phép bổ trợ.',
    proj_lol_f2:
      '<strong>Đồng bộ Data Dragon:</strong> Script đồng bộ dữ liệu tự động lọc theo chế độ chơi (trang bị Summoner\'s Rift, phép CLASSIC).',
    proj_lol_f3:
      '<strong>Xác thực phiên:</strong> Luồng xác thực JWT qua Cookie giữa frontend Next.js và API Express.js.',

    proj_blogk_meta: 'Cá nhân · 2 Repo · 10 Thg 8, 2025',
    proj_blogk_title: 'Blog đa tác giả (Blogk)',
    proj_blogk_desc:
      'Nền tảng viết blog đa tác giả kết hợp tương tác mạng xã hội, nhắn tin thời gian thực và trợ lý AI tích hợp.',
    proj_blogk_f1:
      '<strong>Xuất bản &amp; Tương tác:</strong> Quản lý người dùng/bài viết với theo dõi, thích và chuỗi bình luận.',
    proj_blogk_f2:
      '<strong>Nhắn tin Realtime:</strong> Chat trực tiếp và thông báo tức thì qua WebSocket và Nodemailer.',
    proj_blogk_f3:
      '<strong>Tích hợp AI:</strong> Chatbot OpenAI nhúng sẵn cùng xác thực JWT &amp; OAuth.',

    proj_nettruyen_meta: 'Cá nhân · 1 Repo · 28 Thg 9, 2025',
    proj_nettruyen_title: 'Nettruyen Crawler',
    proj_nettruyen_desc:
      'Nền tảng đọc truyện tranh kết hợp trình thu thập dữ liệu tự động phân loại theo thể loại và chương.',
    proj_nettruyen_f1:
      '<strong>Crawler tự động:</strong> Script Puppeteer định kỳ thu thập và lập chỉ mục đầu truyện, thể loại và chương mới.',
    proj_nettruyen_f2:
      '<strong>Giao diện đọc truyện:</strong> Duyệt danh mục và đọc theo từng chương xây dựng bằng React.',
    proj_nettruyen_f3:
      '<strong>Backend &amp; Lưu trữ:</strong> Express.js và lược đồ quan hệ MySQL với Sequelize, tái sử dụng module xác thực và thông báo.',

    skills_eyebrow: '03 / Năng lực',
    skills_heading: 'Kỹ năng chuyên môn',
    skills_subtitle:
      'Các công nghệ cốt lõi được áp dụng trong ứng dụng web production, dịch vụ backend và vận hành máy chủ.',
    skill_cat_lang: 'Ngôn ngữ lập trình',
    skill_cat_fe: 'Frontend & Giao diện',
    skill_cat_be: 'Backend & Realtime',
    skill_cat_db: 'Cơ sở dữ liệu & ORM',
    skill_cat_devops: 'DevOps & Hạ tầng',
    skill_cat_msg: 'Messaging & Tự động hóa',
    skill_cat_ai: 'Coding Agents',

    blog_heading: 'Blog',
    filter_all: 'Tất cả',
    filter_work: 'Kinh nghiệm',
    filter_learning: 'Học tập',
    cat_work_learning: 'Kinh nghiệm · Học tập',
    cat_work: 'Kinh nghiệm',
    cat_learning: 'Học tập',

    post_date_linux: '16 Thg 12, 2026',
    post_date_dec13: '13 Thg 12, 2026',
    post_date_dec2026: 'Thg 12, 2026',
    post_date_nov2026: 'Thg 11, 2026',
    post_date_oct2025: '18 Thg 10, 2025',
    post_date_apr2025: '25 Thg 4, 2025',

    post_title_linux: 'Khảo sát lưu trữ LVM đa ổ đĩa',
    post_title_request: 'Hành trình của một Request: Từ trình duyệt đến Database',
    post_title_csrf: 'Khái quát về CSRF và XSS',
    post_title_sse: 'Giao thức SSE và cơ chế Buffering',
    post_title_outbox: 'Transactional Outbox Pattern',
    post_title_asterisk: 'Điều tra & Xử lý Sự cố Chặn IP trên máy chủ Asterisk',
    post_title_nextu_pdf: 'NextU V2 — Phân tích & Thiết kế Hệ thống (PDF)',
    post_title_nextstay_pdf: 'NextStay V2 — Phân tích & Thiết kế Hệ thống (PDF)',
    post_title_ssh: 'Quy trình thiết lập đăng nhập SSH Key (Windows sang Linux)',
    post_title_vps: 'Quy trình triển khai VPS & Nginx (Sơ đồ)',
    post_title_react: 'Ghi chú học tập React Fundamentals & Hooks',

    contact_heading: 'Liên hệ',
    footer_brand: 'Phạm Văn Minh · Hà Nội',
    footer_portfolio: 'Portfolio',
    dialog_close: 'Đóng',

    modal_problem: 'Bài toán',
    modal_architecture: 'Kiến trúc',
    modal_solutions: 'Triển khai chính',
    modal_links: 'Liên kết',

    pagination_prev: 'Trước',
    pagination_next: 'Sau',
    post_back: '← Quay lại Blog',
    post_prev: 'Bài trước',
    post_next: 'Bài sau',
    post_not_found: 'Không tìm thấy bài viết',
    post_not_found_desc: 'Bài viết yêu cầu không tồn tại. Vui lòng quay lại danh sách blog để xem các bài hiện có.',
    post_pdf_fallback: 'Tài liệu tham khảo (PDF)'
  }
};

function normalizeLang(lang) {
  return SUPPORTED_LANGS.includes(lang) ? lang : 'en';
}

export function getLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang && SUPPORTED_LANGS.includes(queryLang)) {
    return queryLang;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'en';
}

export function t(key, lang = getLang()) {
  const dict = UI_TRANSLATIONS[normalizeLang(lang)] || UI_TRANSLATIONS.en;
  return dict[key] ?? UI_TRANSLATIONS.en[key] ?? key;
}

export function applyTranslations(lang) {
  const active = normalizeLang(lang);
  document.documentElement.lang = active;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = t(key, active);
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (key) {
      el.innerHTML = t(key, active);
    }
  });

  document.querySelectorAll('[data-lang-switch] [data-lang]').forEach((btn) => {
    const btnLang = btn.getAttribute('data-lang');
    btn.setAttribute('aria-pressed', String(btnLang === active));
  });

  const isPostPage = Boolean(document.querySelector('[data-article-body]'));
  if (!isPostPage) {
    document.title = t('page_title_home', active);
  }
}

export function setLang(lang) {
  const active = normalizeLang(lang);
  try {
    window.localStorage.setItem(STORAGE_KEY, active);
  } catch {
    // Ignore storage access errors
  }

  const url = new URL(window.location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', active);
    window.history.replaceState({}, '', url);
  }

  applyTranslations(active);
  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: active } }));
}

export function initI18n() {
  const initial = getLang();
  try {
    window.localStorage.setItem(STORAGE_KEY, initial);
  } catch {
    // Ignore storage access errors
  }

  applyTranslations(initial);

  document.querySelectorAll('[data-lang-switch]').forEach((switcher) => {
    switcher.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-lang]');
      if (!btn) return;
      const nextLang = btn.getAttribute('data-lang');
      if (nextLang && nextLang !== getLang()) {
        setLang(nextLang);
      }
    });
  });

  return initial;
}
