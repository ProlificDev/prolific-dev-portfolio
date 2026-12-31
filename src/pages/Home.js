import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { sendPortfolioEmail, RECIPIENT_EMAIL } from '../utils/sendEmail';

// --- ANIMATION VARIANTS ---
const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay } }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

// --- SHARED COMPONENTS ---
const FadeUp = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={fadeUpVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={delay}
    >
      {children}
    </motion.div>
  );
};

const StaggerSection = ({ children, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children, className = '' }) => (
  <motion.div className={className} variants={staggerItem}>
    {children}
  </motion.div>
);

// Hover-lift card wrapper
const HoverCard = ({ children, className = '' }) => (
  <motion.div
    className={className}
    whileHover={{ y: -6, boxShadow: '6px 6px 0px #111' }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
  >
    {children}
  </motion.div>
);

// --- DATA ---
const projects = [
  { id: 1, index: '01', title: 'DigitalWashApp', category: 'Multi-Tenant SaaS', description: 'A multi-tenant SaaS platform for laundry businesses covering customers, orders, payments, expenses, staff, reporting, invoices, reminders, and role-based operational workflows — built with scalability and subscription-based access in mind.', link: 'https://digitalwashapp.com', github: 'https://github.com/ProlificDev', screenshot: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fdigitalwashapp.com?w=800&h=500' },
  { id: 2, index: '02', title: 'Kennis Power House', category: 'E-Commerce', description: 'A responsive e-commerce application for gadgets, phone accessories, and solar-related products featuring dynamic product presentation, responsive interfaces, and customer-focused navigation.', link: 'https://kennis-ph.netlify.app', github: 'https://github.com/ProlificDev/Kennis-power-house', screenshot: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fkennis-ph.netlify.app?w=800&h=500' },
  { id: 3, index: '03', title: 'NumShift', category: 'Data Migration & Recovery SaaS', description: 'A SaaS utility focused on WhatsApp and contact migration and recovery workflows after account restrictions or phone-number changes. Implemented frontend architecture, backend services, and database integrations using Supabase.', link: 'https://numshift.online', github: 'https://github.com/cyperpro20/NumShift', screenshot: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fnumshift.online?w=800&h=500' },
  { id: 4, index: '04', title: 'ReachBack', category: 'Social Audience Backup Utility', description: 'A social-media utility designed to help users preserve follower and friend information across platforms, with data-oriented workflows for collecting, organizing, and presenting user information.', link: 'https://reachback.online', github: 'https://github.com/cyperpro20/reachback', screenshot: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Freachback.online?w=800&h=500' },
  { id: 5, index: '05', title: 'MovieDrop', category: 'Web App', description: 'A sleek platform for discovering movies and TV shows — browse Now Playing, Coming Soon, filter by genre, get notified on releases, and manage watchlists with a clean, fast UI.', link: 'https://moviedrop.site', github: 'https://github.com/cyperpro20/moviedrop', screenshot: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fmoviedrop.site?w=800&h=500' },
  { id: 6, index: '06', title: 'EldTrip Planner', category: 'Full Stack', description: 'Enter your trip details and get a fully HOS-compliant schedule with ELD log sheets — automatically. Built for truck drivers to stay FMCSA compliant on every route.', link: 'https://eldtrip-plannner.netlify.app', github: 'https://github.com/ProlificDev/eld-trip-planner', screenshot: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Feldtrip-plannner.netlify.app?w=800&h=500' },
  { id: 7, index: '07', title: 'BoomWager', category: 'Web App · Sports Analytics', description: 'A data-backed tennis and NBA sports picks platform with a transparent public track record, Telegram delivery, API docs, and a pay-after-win model — no subscription or deposit required.', link: 'https://www.boomwager.xyz/', github: 'https://github.com/ProlificDev', screenshot: '/images/boomwager.png' },
];

const contactItems = [
  { label: 'Location', value: 'Anambra State, Nigeria' },
  { label: 'Email', value: 'prolificdevinnovations@gmail.com', href: 'mailto:prolificdevinnovations@gmail.com' },
  { label: 'WhatsApp', value: '+234 813 378 7926', href: 'https://wa.me/2348133787926' },
  { label: 'GitHub', value: 'github.com/ProlificDev', href: 'https://github.com/ProlificDev' },
  { label: 'LinkedIn', value: 'linkedin.com/in/ifechukwu-awuzie', href: 'https://www.linkedin.com/in/ifechukwu-awuzie-0289632b9' },
];

const SpaceHero = () => (
  <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#e6e6e6] pt-10" id="home">
    
    {/* Dynamic SVG Blob Background */}
    <div className="absolute top-[10%] md:top-[20%] left-[-20%] right-[-20%] md:left-[-10%] md:right-[-10%] bottom-[-20%] z-0 pointer-events-none">
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="w-full h-full text-[#111] drop-shadow-[0_-20px_40px_rgba(0,0,0,0.15)]">
        <path fill="currentColor" d="M0,300 C150,150 250,400 450,200 C600,50 750,250 1000,150 L1000,800 L0,800 Z" />
        <path fill="currentColor" d="M0,600 C200,450 350,700 550,500 C700,350 850,550 1000,450 L1000,800 L0,800 Z" className="opacity-90" />
      </svg>
    </div>

    {/* Starry texture inside blob using CSS */}
    <div className="absolute top-[25%] left-0 right-0 bottom-0 z-0 opacity-50 pointer-events-none" style={{
      backgroundImage: 'radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 4px), radial-gradient(white, rgba(255,255,255,.15) 1px, transparent 3px)',
      backgroundSize: '350px 350px, 200px 200px',
      backgroundPosition: '0 0, 40px 60px'
    }}></div>

    {/* Floating Retro Illustrations (Placeholders mapped to the image layout) */}
    {/* Alien (Left) */}
    <div className="absolute left-[2%] top-[45%] w-10 h-20 md:w-20 md:h-32 animate-float z-10 flex items-center justify-center grayscale contrast-[1.5]">
      <span className="text-4xl md:text-7xl">👽</span>
    </div>
    
    {/* Moon (Bottom Left) */}
    <div className="absolute left-[8%] bottom-[10%] w-10 h-10 md:w-24 md:h-24 animate-float z-10 flex items-center justify-center grayscale contrast-125" style={{ animationDelay: '1s' }}>
      <span className="text-[40px] md:text-[100px]">🌑</span>
    </div>
    
    {/* UFO (Bottom Center) */}
    <div className="absolute left-[40%] bottom-[2%] w-14 h-10 md:w-32 md:h-20 animate-float-slow z-10 flex items-center justify-center grayscale contrast-125" style={{ animationDelay: '2s' }}>
      <span className="text-[50px] md:text-[120px]">🛸</span>
    </div>

    {/* Telescope (Bottom Right) */}
    <div className="absolute right-[8%] bottom-[10%] w-10 h-14 md:w-24 md:h-32 animate-float z-10 flex items-center justify-center grayscale contrast-125" style={{ animationDelay: '0.5s' }}>
      <span className="text-4xl md:text-7xl">🔭</span>
    </div>

    {/* Astronaut (Right) */}
    <div className="absolute right-[2%] top-[55%] w-14 h-14 md:w-40 md:h-40 animate-float-slow z-10 flex items-center justify-center grayscale contrast-125">
      <span className="text-[50px] md:text-[140px]">👨‍🚀</span>
    </div>

    {/* Saturn (Top Right) */}
    <div className="absolute right-[8%] top-[25%] w-12 h-12 md:w-32 md:h-32 animate-float z-10 flex items-center justify-center grayscale contrast-125" style={{ animationDelay: '1.5s' }}>
      <span className="text-[45px] md:text-[130px]">🪐</span>
    </div>

    {/* Main Text Content inside the blob */}
    <div className="relative z-20 text-center max-w-4xl mx-auto px-6 mt-32 md:mt-32">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6">
          Ifechukwu Emmanuel Awuzie:<br/>Software Engineer
        </h1>
        <p className="font-sans text-xs md:text-sm font-bold tracking-[0.25em] uppercase text-white/70 mb-5">
          Full-Stack &amp; Backend Systems · Anambra State, Nigeria
        </p>
        <p className="font-sans text-sm md:text-base text-white/90 max-w-3xl mx-auto leading-relaxed">
          It WAS gone almost as soon as it came, so it is hardly surprising that we didn't even notice it. 
          Only in 2026, four years after the event, did clients start realising the sheer velocity at which robust, 
          scalable applications could be built. Scouring the codebase, they noticed a burst of elegant logic and 
          perfect UI with unimaginable ferocity. Lasting less than a few sprints, it hit production, releasing 
          roughly as much value as an entire engineering team spits out over five years.
        </p>
      </motion.div>
    </div>
  </div>
);

const Home = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', mode: 'api', error: '' });
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 2);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', error: '' });

    try {
      const result = await sendPortfolioEmail({
        subject: `New Portfolio Inquiry from ${form.name}`,
        replyTo: form.email,
        fields: {
          Form: 'Portfolio Contact',
          Name: form.name,
          Email: form.email,
          Phone: form.phone,
          Message: form.message,
        },
      });
      setStatus({ state: 'sent', mode: result.mode, error: '' });
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus({ state: 'error', mode: 'api', error: err.message });
    }
  };

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      <SpaceHero />
      
      {/* ── ABOUT ── */}
      <section className="py-24 px-6 max-w-4xl mx-auto bg-[#111] relative z-10" id="about">
        <h2 className="font-display text-4xl md:text-5xl mb-12 text-center">Beyond the Event Horizon</h2>
        <div className="grid md:grid-cols-2 gap-12 font-sans text-sm md:text-base leading-relaxed text-white/80">
          <div>
            <p className="mb-6">I'm <strong className="text-white">Ifechukwu Emmanuel Awuzie</strong> — a Software Engineer with 4+ years of experience building, shipping, and improving production web applications and SaaS products across frontend development, backend services, API integration, database-backed workflows, and cloud deployment.</p>
            <p>I combine hands-on product development with technical leadership, system design, debugging, and delivery ownership — building business software around customer records, payments, reporting, and operational workflows to solve practical African market challenges.</p>
          </div>
          <div className="border-l-2 border-white/20 pl-8">
            <p className="italic mb-4 text-lg text-white">"If you want to find the secrets of the universe, think in terms of energy, frequency and vibration."</p>
            <p className="font-sans text-xs tracking-widest uppercase mt-4 text-white/50">— Nikola Tesla</p>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section className="py-24 px-6 bg-[#f4f4f4] text-[#111] rounded-t-[60px]" id="experience">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <p className="font-sans text-sm font-bold tracking-[0.3em] uppercase mb-4 text-center opacity-60">Career</p>
            <h2 className="font-display text-4xl md:text-5xl mb-16 text-center">Work Experience</h2>
          </FadeUp>

          {/* Role 1 - Codex Enterprise Inc. */}
          <FadeUp delay={0.05}>
            <HoverCard className="border-2 border-[#111] rounded-3xl p-8 md:p-12 shadow-[4px_4px_0px_#111] mb-8 bg-white/50 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl mb-1">Technical Lead</h3>
                  <p className="font-sans text-sm font-bold tracking-widest uppercase opacity-60">Codex Enterprise Inc.</p>
                </div>
                <span className="font-sans text-xs font-bold tracking-widest uppercase bg-[#111] text-white px-4 py-2 rounded-full whitespace-nowrap self-start">June 2026 – Present</span>
              </div>
              <ul className="space-y-4 font-sans text-sm leading-relaxed text-[#111]/80">
                {[
                  'Lead technical architecture and development workflows across full-stack applications.',
                  'Translate product requirements and business objectives into practical technical designs and implementation plans.',
                  'Make architectural decisions across frontend, backend, databases, APIs, and deployment workflows.',
                  'Review code and guide engineering practices with emphasis on maintainability, reliability, and quality.',
                  'Diagnose technical issues, debug application behavior, and drive performance improvements.',
                  'Coordinate development work and help move projects from requirements through implementation and delivery.',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#111] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </HoverCard>
          </FadeUp>

          {/* Role 2 - FOMOwl Limited */}
          <FadeUp delay={0.1}>
            <HoverCard className="border-2 border-[#111] rounded-3xl p-8 md:p-12 shadow-[4px_4px_0px_#111] mb-8 bg-white/50 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl mb-1">FOMOwl Limited</h3>
                  <p className="font-sans text-sm font-bold tracking-widest uppercase opacity-60">Development Department · Fintech</p>
                </div>
                <span className="font-sans text-xs font-bold tracking-widest uppercase bg-[#111] text-white px-4 py-2 rounded-full whitespace-nowrap self-start">November 2026 – Present</span>
              </div>
              <p className="font-sans text-sm leading-relaxed text-[#111]/70 mb-6">
                FOMOwl is a fintech company building a non-custodian crypto wallet — giving users full sovereignty over their digital assets without third-party control.
              </p>

              {/* Permanent Role */}
              <div className="border-l-2 border-[#111] pl-5 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h4 className="font-display text-lg md:text-xl">Web Developer (Permanent)</h4>
                  <span className="font-sans text-[11px] font-bold tracking-widest uppercase opacity-60">Effective 9 Nov 2026 – Present</span>
                </div>
                <ul className="space-y-3 font-sans text-sm leading-relaxed text-[#111]/80">
                  {[
                    'Transitioned from a three-month internship into a permanent Web Developer role, effective 9 November 2026.',
                    'Develop production-oriented web application features using JavaScript, TypeScript, and modern frontend frameworks.',
                    'Build responsive interfaces and integrate frontend components with backend services and APIs.',
                    'Work across application workflows involving data, authentication, and backend integrations.',
                    'Debug application issues, test features, and improve existing implementations in collaboration with the development team.',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-[#111] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prior Internship */}
              <div className="border-l-2 border-[#111]/30 pl-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h4 className="font-display text-lg md:text-xl text-[#111]/85">Intern Full-Stack Developer</h4>
                  <span className="font-sans text-[11px] font-bold tracking-widest uppercase opacity-50">3-Month Internship · Prior to Nov 2026</span>
                </div>
                <ul className="space-y-3 font-sans text-sm leading-relaxed text-[#111]/75">
                  {[
                    'Contributed to the development of a non-custodian crypto wallet with a focus on secure, user-friendly interfaces.',
                    'Worked across the full stack — from React-based frontend flows to backend API integrations and blockchain interactions.',
                    'Collaborated with the product team on wallet features including transaction history, asset management, and onboarding flows.',
                    'Gained hands-on experience with Web3 tooling including Ethers.js within a professional fintech environment.',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-[#111]/50 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </HoverCard>
          </FadeUp>

          {/* Role 3 - Freelance / Independent */}
          <FadeUp delay={0.15}>
            <HoverCard className="border-2 border-[#111] rounded-3xl p-8 md:p-12 shadow-[4px_4px_0px_#111] mb-12 bg-white/50 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl mb-1">Full-Stack Developer — Freelance / Independent</h3>
                  <p className="font-sans text-sm font-bold tracking-widest uppercase opacity-60">Prolificdev · Anambra State, Nigeria</p>
                </div>
                <span className="font-sans text-xs font-bold tracking-widest uppercase bg-[#111] text-white px-4 py-2 rounded-full whitespace-nowrap self-start">2023 – Present</span>
              </div>
              <ul className="space-y-4 font-sans text-sm leading-relaxed text-[#111]/80">
                {[
                  'Design, build, deploy, and maintain web applications, SaaS products, business systems, and digital products.',
                  'Develop full-stack features using React, Next.js, TypeScript, Node.js, Python, PostgreSQL, Supabase, and REST APIs.',
                  'Design database-backed application workflows, authentication systems, and API integrations.',
                  'Take projects from product requirements and system design through implementation, testing, deployment, and iteration.',
                  'Debug production issues and improve application performance, reliability, and user workflows.',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#111] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </HoverCard>
          </FadeUp>

          {/* Skills Grid */}
          <FadeUp delay={0.2}>
            <h3 className="font-display text-2xl mb-8 text-center">Technical Skills</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { label: 'Languages', skills: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'HTML5', 'CSS3'] },
                { label: 'Frontend', skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Responsive Interfaces', 'Component Architecture'] },
                { label: 'Backend & APIs', skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'Backend Services', 'API Integration'] },
                { label: 'Databases & Data', skills: ['PostgreSQL', 'Supabase', 'MongoDB', 'Firebase', 'Relational Database Design'] },
                { label: 'Cloud & Infrastructure', skills: ['Cloud Deployment', 'Vercel', 'Netlify', 'Docker', 'CI/CD', 'Git & GitHub'] },
                { label: 'Engineering & Product', skills: ['System Architecture', 'Debugging & Performance', 'Code Reviews & Testing', 'Requirements Analysis', 'Business Workflows', 'SaaS Development'] },
              ].map(({ label, skills }) => (
                <HoverCard key={label} className="border-2 border-[#111] rounded-2xl p-6 shadow-[3px_3px_0px_#111] bg-white/50 backdrop-blur-sm">
                  <h4 className="font-display text-lg mb-4">{label}</h4>
                  <ul className="space-y-2">
                    {skills.map(s => (
                      <li key={s} className="font-sans text-xs font-bold tracking-wider uppercase border-b border-[#111]/15 pb-2 last:border-0 last:pb-0">{s}</li>
                    ))}
                  </ul>
                </HoverCard>
              ))}
            </div>
          </FadeUp>

          {/* Engineering Strengths */}
          <FadeUp delay={0.25}>
            <h3 className="font-display text-2xl mt-12 mb-8 text-center">Engineering Strengths</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Production Ownership', text: 'Takes features from requirements through deployment and ongoing improvement.' },
                { title: 'Full-Stack Problem Solving', text: 'Reasons across frontend, backend, APIs, databases, and infrastructure.' },
                { title: 'System Design', text: 'Translates business requirements into practical application architecture and data workflows.' },
                { title: 'Engineering Collaboration', text: 'Contributes to code reviews, technical coordination, and maintainable development practices.' },
              ].map(({ title, text }) => (
                <HoverCard key={title} className="border-2 border-[#111] rounded-2xl p-6 shadow-[3px_3px_0px_#111] bg-white/50 backdrop-blur-sm">
                  <h4 className="font-display text-lg mb-2">{title}</h4>
                  <p className="font-sans text-sm leading-relaxed text-[#111]/80">{text}</p>
                </HoverCard>
              ))}
            </div>
          </FadeUp>

          {/* Education & Professional Development */}
          <FadeUp delay={0.3}>
            <h3 className="font-display text-2xl mt-12 mb-8 text-center">Education &amp; Professional Development</h3>
            <div className="space-y-6">
              <HoverCard className="border-2 border-[#111] rounded-3xl p-8 shadow-[4px_4px_0px_#111] bg-white/50 backdrop-blur-sm">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h4 className="font-display text-2xl mb-1">B.Sc. Mathematics (Undergraduate)</h4>
                    <p className="font-sans text-sm font-bold tracking-widest uppercase opacity-60">Federal University of Technology, Owerri (FUTO)</p>
                    <p className="font-sans text-sm text-[#111]/75 mt-2">Currently an undergraduate studying Mathematics.</p>
                  </div>
                  <span className="font-sans text-xs font-bold tracking-widest uppercase bg-[#111] text-white px-4 py-2 rounded-full whitespace-nowrap self-start">2026 – Present</span>
                </div>
              </HoverCard>
              <HoverCard className="border-2 border-[#111] rounded-3xl p-8 shadow-[4px_4px_0px_#111] bg-white/50 backdrop-blur-sm">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div>
                    <h4 className="font-display text-2xl mb-1">Full-Stack &amp; Software Engineering Coursework</h4>
                    <p className="font-sans text-sm font-bold tracking-widest uppercase opacity-60">Udemy &amp; freeCodeCamp</p>
                  </div>
                  <span className="font-sans text-xs font-bold tracking-widest uppercase bg-[#111] text-white px-4 py-2 rounded-full whitespace-nowrap self-start">2022 – Present</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Responsive Web Design', 'JS Algorithms & Data Structures', 'Frontend Libraries (React)', 'Backend & APIs (Node.js)'].map(cert => (
                    <HoverCard key={cert} className="bg-white border border-[#111]/20 rounded-xl px-4 py-3 font-sans text-xs font-bold tracking-wider uppercase text-center shadow-sm">
                      {cert}
                    </HoverCard>
                  ))}
                </div>
              </HoverCard>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── WORKS ── */}
      <section className="py-24 px-6 bg-[#f4f4f4] text-[#111] relative rounded-t-[60px]" id="works">
        <div className="max-w-6xl mx-auto">
          <FadeUp>
            <h2 className="font-display text-4xl md:text-5xl mb-16 text-center">Stellar Projects</h2>
          </FadeUp>
          
          <StaggerSection className="grid md:grid-cols-2 gap-10">
            {visibleProjects.map((p, i) => (
              <StaggerItem key={p.id}>
                <HoverCard className="group border-2 border-[#111] p-8 rounded-3xl bg-white/50 backdrop-blur-sm relative overflow-hidden shadow-[4px_4px_0px_#111]">
                  <div className="mb-6 overflow-hidden rounded-xl aspect-[16/10] border-2 border-[#111]">
                    <img src={p.screenshot} alt={p.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <h3 className="font-display text-2xl mb-2">{p.index} - {p.title}</h3>
                  <p className="font-sans text-xs tracking-[0.2em] uppercase opacity-70 mb-4">{p.category}</p>
                  <p className="font-sans text-sm opacity-80 mb-6">{p.description}</p>
                  <div className="flex gap-4 font-sans font-bold tracking-widest uppercase text-xs">
                    <a href={p.link} target="_blank" rel="noreferrer" className="bg-[#111] text-white px-6 py-2 rounded-full hover:scale-105 transition-transform">Launch ↗</a>
                    <a href={p.github} target="_blank" rel="noreferrer" className="border-2 border-[#111] px-6 py-2 rounded-full hover:bg-gray-100 transition-colors">Code ↗</a>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerSection>

          {/* See All / Show Less toggle */}
          {projects.length > 2 && (
            <div className="mt-12 text-center">
              <button
                onClick={() => setShowAll(prev => !prev)}
                className="inline-flex items-center gap-2 border-2 border-[#111] font-sans font-bold tracking-widest uppercase text-xs px-8 py-3 rounded-full shadow-[3px_3px_0px_#111] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-200 bg-transparent text-[#111]"
              >
                {showAll ? 'Show Less ↑' : `See All Projects (${projects.length - 2} more) ↓`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="py-24 px-6 max-w-4xl mx-auto bg-[#111] text-white" id="contact">
        <FadeUp>
          <h2 className="font-display text-4xl md:text-5xl mb-16 text-center">Establish Contact</h2>
        </FadeUp>

        <div className="grid md:grid-cols-2 gap-16">
          <FadeUp delay={0.1}>
            <div className="space-y-6">
              <h3 className="font-display text-2xl mb-6">Coordinates</h3>
              {contactItems.map(item => (
                <div key={item.label} className="border-b border-white/20 pb-4">
                  <p className="font-sans text-xs tracking-widest uppercase opacity-50 mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="font-sans text-lg hover:text-gray-300 transition-colors">
                      {item.value} ↗
                    </a>
                  ) : (
                    <p className="font-sans text-lg">{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-6 font-sans">
              <h3 className="font-display text-2xl mb-6">Send Signal</h3>
              <div>
                <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">Name</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white font-sans text-lg" />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white font-sans text-lg" />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">Phone / WhatsApp</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} required className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white font-sans text-lg" />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} required rows={4} className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white font-sans text-lg resize-none"></textarea>
              </div>
              <button
                type="submit"
                disabled={status.state === 'sending'}
                className="w-full bg-white text-[#111] font-bold tracking-widest uppercase py-4 hover:scale-[1.02] transition-transform duration-300 rounded-full disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {status.state === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {status.state === 'sent' && (
                <p className="text-center font-bold tracking-wide text-sm mt-4 text-green-400">
                  {status.mode === 'mailto'
                    ? `✓ Your email app is opening with your message addressed to ${RECIPIENT_EMAIL}.`
                    : `✓ Message sent to ${RECIPIENT_EMAIL}. I'll get back to you shortly!`}
                </p>
              )}
              {status.state === 'error' && (
                <p className="text-center text-sm mt-4 text-red-400">
                  {status.error}. You can also email me directly at{' '}
                  <a href={`mailto:${RECIPIENT_EMAIL}`} className="underline">
                    {RECIPIENT_EMAIL}
                  </a>.
                </p>
              )}
            </form>
          </FadeUp>
        </div>
      </section>

    </div>
  );
};

export default Home;
