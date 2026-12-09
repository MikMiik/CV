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
  }
};
