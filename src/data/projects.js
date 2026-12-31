export const projects = [
  {
    id: 1,
    index: '01',
    slug: 'numshift',
    title: 'NumShift',
    subtitle: 'WhatsApp Number Migration & Contact Recovery SaaS',
    category: 'SaaS · Full Stack',
    year: '2026',
    featured: true,
    link: 'https://numshift.online',
    github: 'https://github.com/cyperpro20/NumShift',
    screenshot: '/images/numshift.png',
    summary:
      'A WhatsApp number migration platform designed to help users move their contact networks when changing numbers or recovering from account restrictions — using personalised messages and voice-note verification.',
    problem:
      'When people lose access to a WhatsApp number or switch phone lines, notifying dozens or hundreds of contacts manually is slow, and generic bulk texts often look like spam or impersonation attempts.',
    contribution:
      'Designed and built the full-stack product — frontend workflows, backend API services, Supabase database integration, voice-note hosting, and cloud deployment.',
    architecture:
      'React frontend paired with Node.js/Express backend services and Supabase for user data, contact migration records, and cloud-hosted audio verification clips.',
    workflow: [
      'User syncs or imports contacts and composes a personalised number-change notice.',
      'User records a short voice note so recipients can verify their identity by voice.',
      'Platform coordinates delivery through local SIM or cloud SMS channels with spam-safe pacing.',
    ],
    challenges: [
      'Helping recipients trust that a number-change message is genuinely from someone they know rather than a scam.',
      'Keeping contact import, audio recording, and delivery status reliable across mobile browsers.',
    ],
    solutions: [
      'Integrated in-browser voice-note recording with cloud-hosted playback links inside each notification.',
      'Structured backend data-fetching and delivery queues to keep status updates responsive and predictable.',
    ],
    stack: ['React', 'Node.js', 'Express', 'Supabase', 'Tailwind CSS', 'REST APIs'],
  },
  {
    id: 2,
    index: '02',
    slug: 'digitalwashapp',
    title: 'DigitalWashApp',
    subtitle: 'Multi-Tenant Laundry Management SaaS Platform',
    category: 'Multi-Tenant SaaS',
    year: '2026',
    featured: true,
    link: 'https://digitalwashapp.com',
    github: 'https://github.com/ProlificDev',
    screenshot: '/images/digitalwash.png',
    summary:
      'A multi-tenant SaaS platform built for laundromats and dry cleaners to replace paper notebooks and spreadsheets — centralising customers, orders, payments, expenses, staff roles, invoices, and multi-branch operations.',
    problem:
      'Many laundry businesses track drop-offs, balances, and daily expenses in physical notebooks or disconnected spreadsheets, causing lost order records, unclear staff accountability, and inaccurate financial reporting.',
    contribution:
      'Architected and built the product from concept through deployment — multi-tenant data model, role-based access control, financial ledgers, operational workflows, and responsive UI.',
    architecture:
      'Next.js/React frontend backed by relational database workflows, authentication, and tenant-scoped access controls separating business data across laundromat accounts and branches.',
    workflow: [
      'Businesses register a workspace and configure services, pricing, branches, and staff permissions.',
      'Staff log incoming orders, track wash/ironing/delivery status, and record partial or full payments.',
      'Owners monitor revenue, expenses, customer balances, invoices, and automated reminders from one dashboard.',
    ],
    challenges: [
      'Isolating tenant business data cleanly while supporting multiple branches and staff roles under one organisation.',
      'Making order entry faster than writing in a notebook on mobile and desktop.',
    ],
    solutions: [
      'Designed tenant-scoped authentication and role permissions so staff handle daily operations without exposing owner-only financial controls.',
      'Streamlined order creation, payment status tracking, and WhatsApp/invoice notifications into a single operational flow.',
    ],
    stack: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
  },
  {
    id: 3,
    index: '03',
    slug: 'boomwager',
    title: 'BoomWager',
    subtitle: 'Sports Analytics & Pay-After-Win Picks Platform',
    category: 'Web App · Sports Analytics',
    year: '2026',
    featured: true,
    link: 'https://www.boomwager.xyz/',
    github: 'https://github.com/ProlificDev',
    screenshot: '/images/boomwager.png',
    summary:
      'A data-backed tennis and NBA picks platform featuring a transparent public track record, Telegram bot delivery, API documentation, and a pay-after-win model with no upfront subscription.',
    problem:
      'Sports pick services often hide losing selections behind cherry-picked screenshots and lock users into upfront recurring subscriptions.',
    contribution:
      'Built the web application, public track-record views, API documentation pages, and Telegram delivery workflow.',
    architecture:
      'Next.js and React application with Tailwind CSS, REST API endpoints for pick logs and documentation, and Telegram integration for real-time selection delivery.',
    workflow: [
      'Analysed ATP/WTA tennis and NBA moneylines are published as active selections.',
      'Users receive selections directly via the Telegram bot without paying upfront.',
      'Every settled result—wins and losses—is logged openly on the public track-record page.',
    ],
    challenges: [
      'Presenting live track-record data, clear pricing terms, and developer API docs in a fast, uncluttered interface.',
    ],
    solutions: [
      'Structured clear step-by-step onboarding, transparent win/loss tables, and dedicated API docs routes.',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'REST APIs', 'Telegram Bot API'],
  },
  {
    id: 4,
    index: '04',
    slug: 'kennis-power-house',
    title: 'Kennis Power House',
    subtitle: 'E-Commerce Storefront with WhatsApp Order Integration',
    category: 'E-Commerce · React',
    year: '2024',
    featured: false,
    link: 'https://kennis-ph.netlify.app',
    github: 'https://github.com/ProlificDev/Kennis-power-house',
    screenshot: '/images/kennis.jpg',
    summary:
      'A responsive e-commerce platform for gadgets, phone accessories, and solar-related products with dynamic product filtering, cart management, and WhatsApp order checkout.',
    problem:
      'Local tech and solar retailers needed a fast mobile storefront where customers can browse inventory and send structured orders directly to sales staff on WhatsApp.',
    contribution:
      'Built the complete React frontend, Context API cart state, light/dark theme toggle, and WhatsApp order formatting.',
    architecture:
      'Single-page React application using Context API for global cart and theme state, deployed on Netlify.',
    workflow: [
      'Customers browse categories, filter products, and adjust cart quantities.',
      'At checkout, the cart compiles into a formatted WhatsApp order message sent straight to the store.',
    ],
    challenges: [
      'Keeping checkout frictionless for mobile shoppers who prefer confirming orders via chat.',
    ],
    solutions: [
      'Built a persistent cart state with one-tap WhatsApp order summary generation and responsive mobile layout.',
    ],
    stack: ['React', 'JavaScript', 'Context API', 'CSS3', 'HTML5', 'Netlify'],
  },
  {
    id: 5,
    index: '05',
    slug: 'reachback',
    title: 'ReachBack',
    subtitle: 'Social Audience Backup Utility',
    category: 'SaaS · Full Stack',
    year: '2026',
    featured: false,
    link: 'https://reachback.online',
    github: 'https://github.com/cyperpro20/reachback',
    screenshot: '/images/reachback.jpg',
    summary:
      'A social-media backup utility designed to help creators and businesses preserve follower and friend lists across platforms so they can rebuild quickly after account bans.',
    problem:
      'Creators and small businesses risk losing their entire audience overnight if a social platform suspends or restricts their account.',
    contribution:
      'Implemented the frontend workflow, backend processing, encrypted contact storage, and CSV export functionality.',
    architecture:
      'React frontend connected to Node.js/Express APIs and Supabase storage for structured, user-controlled contact backups.',
    workflow: [
      'Users upload exported follower/contact data from supported platforms.',
      'ReachBack parses, organises, and stores the contact list securely with on-demand CSV export.',
    ],
    challenges: [
      'Handling inconsistent social-export file formats while keeping user contact data private.',
    ],
    solutions: [
      'Built normalised parsing pipelines and encrypted storage with user-owned export controls.',
    ],
    stack: ['React', 'Node.js', 'Express', 'Supabase', 'Tailwind CSS'],
  },
  {
    id: 6,
    index: '06',
    slug: 'moviedrop',
    title: 'MovieDrop',
    subtitle: 'Movie & TV Discovery Web Application',
    category: 'Web App · Full Stack',
    year: '2026',
    featured: false,
    link: 'https://moviedrop.site',
    github: 'https://github.com/cyperpro20/moviedrop',
    screenshot: '/images/moviedrop.jpg',
    summary:
      'A sleek web application for exploring Now Playing and Coming Soon movies and TV shows, filtering by genre, and managing personal watchlists.',
    problem:
      'Movie discovery sites are often cluttered with ads and slow pagination, making quick watchlist management frustrating on mobile.',
    contribution:
      'Built the responsive React UI, search/genre filtering, watchlist workflows, and FastAPI/Supabase integration.',
    architecture:
      'React frontend consuming a Python FastAPI backend and Supabase persistence layer.',
    workflow: [
      'Users browse curated sections, search titles, or filter by genre.',
      'Authenticated users save titles to watchlists and track upcoming releases.',
    ],
    challenges: [
      'Keeping search and filter transitions fast while loading rich media posters.',
    ],
    solutions: [
      'Implemented debounced search queries, clean API caching, and responsive image grids.',
    ],
    stack: ['React', 'FastAPI', 'Python', 'Supabase', 'Tailwind CSS'],
  },
  {
    id: 7,
    index: '07',
    slug: 'eldtrip-planner',
    title: 'EldTrip Planner',
    subtitle: 'FMCSA HOS-Compliant Route & ELD Log Generator',
    category: 'Full Stack · React · Django',
    year: '2026',
    featured: false,
    link: 'https://eldtrip-plannner.netlify.app',
    github: 'https://github.com/ProlificDev/eld-trip-planner',
    screenshot: '/images/eldtrip.jpg',
    summary:
      'Enter trip details and automatically generate an Hours-of-Service (HOS) compliant schedule with ELD daily log sheets, fuel stops, and an interactive route map.',
    problem:
      'Commercial truck drivers must manually calculate 11-hour driving limits, 14-hour duty windows, 30-minute breaks, and 70-hour/8-day cycles to stay FMCSA compliant.',
    contribution:
      'Built the React/Vite + Leaflet.js map frontend and Django REST Framework scheduling engine.',
    architecture:
      'React + Vite frontend with Leaflet.js mapping communicating with a Python/Django REST API deployed on Render.',
    workflow: [
      'Driver inputs origin, pickup, drop-off, and current cycle hours.',
      'Backend computes compliant driving/rest segments, fuel stops, and daily ELD log grids.',
    ],
    challenges: [
      'Accurately splitting multi-day routes across midnight boundaries and HOS duty-status rules.',
    ],
    solutions: [
      'Modelled deterministic HOS state transitions in Django and rendered daily 24-hour ELD log sheets on the client.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Django', 'Python', 'Leaflet.js'],
  },
];
