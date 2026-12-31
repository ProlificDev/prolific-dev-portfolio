import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { buildBreadcrumbSchema } from '../components/SeoHead';

const skillGroups = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 'Expert' },
      { name: 'Next.js', level: 'Expert' },
      { name: 'JavaScript (ES6+)', level: 'Expert' },
      { name: 'TypeScript', level: 'Expert' },
      { name: 'HTML5 & CSS3', level: 'Expert' },
      { name: 'Tailwind CSS', level: 'Expert' },
      { name: 'React Native', level: 'Expert' },
      { name: 'Three.js / WebGL', level: 'Expert' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 'Expert' },
      { name: 'Express.js', level: 'Expert' },
      { name: 'REST APIs', level: 'Expert' },
      { name: 'Python (FastAPI / Django)', level: 'Expert' },
      { name: 'PHP / Laravel', level: 'Expert' },
      { name: 'Java / Spring Boot', level: 'Expert' },
      { name: 'Rust', level: 'Expert' },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'PostgreSQL', level: 'Expert' },
      { name: 'Supabase', level: 'Expert' },
      { name: 'MongoDB', level: 'Expert' },
      { name: 'Firebase', level: 'Expert' },
    ],
  },
  {
    category: 'Mobile',
    items: [
      { name: 'React Native', level: 'Expert' },
      { name: 'Flutter', level: 'Expert' },
    ],
  },
  {
    category: 'Infrastructure & Tools',
    items: [
      { name: 'Git & GitHub', level: 'Expert' },
      { name: 'Vercel / Netlify', level: 'Expert' },
      { name: 'CI/CD', level: 'Expert' },
      { name: 'Docker', level: 'Expert' },
      { name: 'Ubuntu / Linux', level: 'Expert' },
      { name: 'Kubernetes', level: 'Expert' },
    ],
  },
  {
    category: 'AI & Modern Workflows',
    items: [
      { name: 'AI-Assisted Software Development', level: 'Expert' },
      { name: 'AI Integrations', level: 'Expert' },
      { name: 'LLM-Powered Applications', level: 'Expert' },
    ],
  },
];

const levelBadgeClass = {
  Expert: 'bg-[#111] text-white',
};

const About = () => {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
  ]);

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      <SeoHead
        title="About Ifechukwu Awuzie | Full Stack Developer in Nigeria"
        description="Learn about Ifechukwu Awuzie (ProlificDev), a Nigerian full stack developer building web applications, backend systems, and scalable SaaS products."
        path="/about"
        structuredData={breadcrumbSchema}
      />

      {/* ── HERO ── */}
      <section className="bg-[#e6e6e6] text-[#111] pt-36 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-sans text-xs font-bold tracking-[0.3em] uppercase opacity-60 mb-4">
              About Me
            </p>
            <h1 className="font-display text-4xl md:text-6xl mb-6">
              Ifechukwu Awuzie
            </h1>
            <p className="font-sans text-sm md:text-base text-[#111]/80 max-w-2xl mx-auto leading-relaxed">
              Nigerian Full Stack Developer (ProlificDev) focused on practical software
              products, reliable backend systems, and clean user interfaces.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── BIO & SKILLS ── */}
      <section className="bg-[#f4f4f4] text-[#111] rounded-t-[60px] -mt-10 pt-20 pb-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Biography */}
          <div className="border-2 border-[#111] rounded-3xl p-8 md:p-12 bg-white shadow-[4px_4px_0px_#111]">
            <h2 className="font-display text-3xl mb-6">Engineering Approach &amp; Background</h2>
            <div className="space-y-4 font-sans text-sm md:text-base leading-relaxed text-[#111]/85">
              <p>
                I&apos;m <strong>Ifechukwu Awuzie</strong>, a Nigerian full stack developer
                building practical software products, scalable web applications, backend
                systems, and AI-assisted workflows.
              </p>
              <p>
                My focus is taking real-world problems—like helping laundry businesses
                replace paper notebooks in <strong>DigitalWashApp</strong> or helping people
                migrate their contacts securely in <strong>NumShift</strong>—and turning them
                into dependable applications from database design to deployment.
              </p>
              <p>
                I have a strong interest in backend engineering, application security,
                scalable systems, and integrating AI where it genuinely improves user
                workflows. Alongside shipping software, I am an undergraduate studying{' '}
                <strong>B.Sc. Mathematics</strong> at the Federal University of Technology,
                Owerri (FUTO).
              </p>
              <p>
                I am open to international remote engineering roles, full-time
                opportunities, technical collaborations, and freelance product builds.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-[#111]/15">
              <Link
                to="/projects"
                className="bg-[#111] text-white font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-full hover:opacity-85 transition-opacity"
              >
                View My Work →
              </Link>
              <Link
                to="/hire-me"
                className="border-2 border-[#111] font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-full hover:bg-[#e6e6e6] transition-colors"
              >
                Hire Me
              </Link>
              <a
                href="/Ifechukwu_Awuzie_CV.pdf"
                download
                className="border-2 border-[#111]/30 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-full hover:border-[#111] transition-colors"
              >
                Download CV ↓
              </a>
            </div>
          </div>

          {/* Skills Matrix */}
          <div>
            <div className="text-center mb-10">
              <p className="font-sans text-xs font-bold tracking-[0.3em] uppercase opacity-60 mb-3">
                Technical Capabilities
              </p>
              <h2 className="font-display text-3xl md:text-4xl mb-4">
                Technical Skills
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="border-2 border-[#111] rounded-2xl p-6 bg-white shadow-[3px_3px_0px_#111]"
                >
                  <h3 className="font-display text-xl mb-4">{group.category}</h3>
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-2 border-b border-[#111]/10 pb-2 last:border-0 last:pb-0"
                      >
                        <span className="font-sans text-xs font-semibold text-[#111]">
                          {item.name}
                        </span>
                        <span
                          className={`font-sans text-[9px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full shrink-0 ${levelBadgeClass[item.level]}`}
                        >
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
