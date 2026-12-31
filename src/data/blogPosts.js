export const blogPosts = [
  {
    slug: 'how-i-built-numshift-whatsapp-migration',
    date: 'December 2026',
    isoDate: '2026-12-15',
    readTime: '5 min read',
    category: 'Case Study',
    title: 'How I Built NumShift: Engineering a WhatsApp Number Migration Platform',
    excerpt:
      'Behind the architecture of NumShift — combining contact migration workflows, Supabase persistence, and voice-note verification so contacts trust number changes.',
    tags: ['NumShift', 'React', 'Supabase', 'Backend'],
    content: [
      'Changing a phone number or recovering from a WhatsApp restriction creates an immediate problem: your contacts don’t know your new number, and sending a generic text from an unknown line looks like spam.',
      'I built NumShift (numshift.online) to make number migration structured and trustworthy. Instead of messaging people one by one, a user prepares a personalised notice and attaches a short recorded voice note so recipients can verify their identity by hearing their actual voice.',
      'On the engineering side, the workflow combines a React frontend, Node.js/Express API endpoints, and Supabase for storing migration records and hosting audio clips reliably across mobile devices.',
      'Keeping data-fetching clean and delivery flows paced to avoid spam flags taught me how much reliability depends on thoughtful backend state handling rather than just UI polish.',
    ],
  },
  {
    slug: 'building-digitalwashapp-multi-tenant-saas',
    date: 'December 2026',
    isoDate: '2026-12-05',
    readTime: '5 min read',
    category: 'SaaS & Architecture',
    title: 'Replacing Notebooks with Software: Lessons from Building DigitalWashApp',
    excerpt:
      'How I designed a multi-tenant laundry management platform covering orders, payments, staff roles, and reporting for real-world businesses.',
    tags: ['SaaS', 'Supabase', 'Multi-Tenant', 'Next.js'],
    content: [
      'Most small and medium laundry businesses still track customer drop-offs, balances, and daily expenses inside paper notebooks or scattered spreadsheets. Mistakes happen easily, staff handovers are messy, and owners rarely have a clear picture of profit until the end of the month.',
      'When building DigitalWashApp, the core challenge was not just creating another dashboard — it was designing workflows that feel faster than writing in a book while staying strict about business data, tenant isolation, and role-based permissions.',
      'Three architectural decisions made the biggest difference: keeping every order tied cleanly to a customer and payment ledger, enforcing role separation so staff can operate without exposing sensitive owner analytics, and designing for multi-branch growth from the start rather than retrofitting it later.',
      'Shipping production SaaS taught me that practical software beats over-engineered features every time. Watching real operational workflows tighten up — invoices, reminders, expense tracking, and daily summaries — is what turns a side project into a dependable business tool.',
    ],
  },
  {
    slug: 'internship-to-permanent-engineer',
    date: 'November 2026',
    isoDate: '2026-11-18',
    readTime: '4 min read',
    category: 'Career',
    title: 'From 3-Month Intern to Permanent Web Developer at FOMOwl',
    excerpt:
      'Practical habits around debugging, ownership, code reviews, and communication that helped turn a three-month internship into a permanent role.',
    tags: ['Career', 'Engineering', 'TypeScript', 'Web3'],
    content: [
      'In November 2026, I transitioned from a three-month internship into a permanent Web Developer role in the Development Department at FOMOwl Limited. Looking back, the biggest difference wasn’t knowing every library upfront — it was showing reliable ownership over production work.',
      'First, learn to read existing codebases carefully before proposing rewrites. Understanding how data, authentication, and backend integrations flow through an app helps you fix the real root cause instead of patching symptoms.',
      'Second, make code reviews easy for your team. Small, focused changes with clear descriptions and thorough self-testing build trust quickly.',
      'Finally, treat every bug report as a chance to understand the product deeper. Debugging edge cases across frontend interfaces and backend APIs is where junior speed turns into dependable engineering judgment.',
    ],
  },
  {
    slug: 'practical-backend-workflows-for-african-markets',
    date: 'October 2026',
    isoDate: '2026-10-20',
    readTime: '5 min read',
    category: 'Backend Systems',
    title: 'Designing Practical Full-Stack Workflows for African Markets',
    excerpt:
      'Why reliability, lightweight interfaces, clear payment tracking, and WhatsApp-friendly communication matter when shipping software locally.',
    tags: ['Full-Stack', 'APIs', 'PostgreSQL', 'Product'],
    content: [
      'Software built for local businesses operates under real constraints: variable network speeds, mobile-first users, mixed payment flows, and customers who prefer quick WhatsApp updates over checking long email threads.',
      'When architecting apps across React, Next.js, Node.js, PostgreSQL, and Supabase, I focus on resilient data workflows first. Clear database constraints, predictable REST API responses, and clean error handling save hours of manual support later.',
      'Performance matters too. Fast initial loads, uncluttered responsive layouts, and optimistic feedback make a huge difference when someone is checking an order status on a mid-range phone.',
      'Great engineering isn’t measured by how many abstractions you add — it’s measured by how smoothly a business runs on top of the system you shipped.',
    ],
  },
];
