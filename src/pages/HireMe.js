import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { buildBreadcrumbSchema } from '../components/SeoHead';
import { sendPortfolioEmail, RECIPIENT_EMAIL } from '../utils/sendEmail';

const capabilities = [
  {
    title: 'Full-Stack Web Applications',
    description:
      'End-to-end development with React, Next.js, TypeScript, Node.js, and relational databases — from requirements to production deployment.',
  },
  {
    title: 'Backend Systems & APIs',
    description:
      'REST API design, authentication, role-based access control, payment/order workflows, and database modelling with PostgreSQL and Supabase.',
  },
  {
    title: 'SaaS MVP Engineering',
    description:
      'Turning product ideas into multi-tenant SaaS platforms built for real operational use, maintainability, and fast iteration.',
  },
  {
    title: 'Debugging & Product Upgrades',
    description:
      'Diagnosing production bugs, improving application performance, modernising interfaces, and shipping reliable new features.',
  },
];

const HireMe = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    engagement: 'Full-Time Remote Role',
    details: '',
    website: '', // honeypot
  });
  const [status, setStatus] = useState({ state: 'idle', mode: 'api', error: '' });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return;
    setStatus({ state: 'sending', mode: 'api', error: '' });

    try {
      const result = await sendPortfolioEmail({
        subject: `Hiring / Project Inquiry (${form.engagement}) — ${form.name}`,
        replyTo: form.email,
        fields: {
          Form: 'Hire Me Page',
          Name: form.name,
          Email: form.email,
          EngagementType: form.engagement,
          Details: form.details,
        },
      });
      setStatus({ state: 'sent', mode: result.mode, error: '' });
      setForm({
        name: '',
        email: '',
        engagement: 'Full-Time Remote Role',
        details: '',
        website: '',
      });
    } catch (err) {
      setStatus({ state: 'error', mode: 'api', error: err.message });
    }
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Hire Me', url: '/hire-me' },
  ]);

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      <SeoHead
        title="Hire Ifechukwu Awuzie | Remote Full Stack Developer"
        description="Hire Ifechukwu Awuzie for full-time remote software engineering roles, startup product builds, backend systems, and freelance web development."
        path="/hire-me"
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
            <span className="inline-block bg-[#111] text-white font-sans text-[11px] font-bold tracking-[0.25em] uppercase px-5 py-2 rounded-full mb-6">
              Open to International Remote Roles &amp; Freelance Projects
            </span>
            <h1 className="font-display text-4xl md:text-6xl mb-6">
              Hire Ifechukwu Awuzie
            </h1>
            <p className="font-sans text-sm md:text-base text-[#111]/80 max-w-2xl mx-auto leading-relaxed mb-8">
              Full Stack Developer based in Nigeria with experience taking web applications,
              multi-tenant SaaS products, and backend systems from concept to production.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="#hire-form"
                className="bg-[#111] text-white font-sans text-xs font-bold tracking-widest uppercase px-7 py-3.5 rounded-full hover:opacity-85 transition-opacity"
              >
                Start a Conversation ↓
              </a>
              <a
                href="/Ifechukwu_Awuzie_CV.pdf"
                download
                className="border-2 border-[#111] font-sans text-xs font-bold tracking-widest uppercase px-7 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                Download CV ↓
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CAPABILITIES & EVIDENCE ── */}
      <section className="bg-[#f4f4f4] text-[#111] rounded-t-[60px] -mt-10 pt-20 pb-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Availability Strip */}
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { label: 'Employment', value: 'Open to full-time remote engineering roles' },
              { label: 'Freelance & Contract', value: 'Available for startup MVPs & web builds' },
              { label: 'Collaboration', value: 'Async & live collaboration across timezones' },
            ].map((item) => (
              <div
                key={item.label}
                className="border-2 border-[#111] rounded-2xl p-6 bg-white shadow-[3px_3px_0px_#111]"
              >
                <p className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase opacity-60 mb-2">
                  {item.label}
                </p>
                <p className="font-sans text-sm font-semibold">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Services */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl text-center mb-10">
              What I Can Contribute
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {capabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="border-2 border-[#111] rounded-3xl p-8 bg-white shadow-[4px_4px_0px_#111]"
                >
                  <h3 className="font-display text-2xl mb-3">{cap.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-[#111]/80">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Project Evidence */}
          <div className="border-2 border-[#111] rounded-3xl p-8 md:p-10 bg-white shadow-[4px_4px_0px_#111]">
            <h2 className="font-display text-2xl md:text-3xl mb-4">Project Evidence</h2>
            <p className="font-sans text-sm text-[#111]/75 mb-6">
              Explore detailed architecture, engineering decisions, and live deployments:
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { title: 'NumShift', desc: 'WhatsApp migration & voice-note verification SaaS', to: '/projects/numshift' },
                { title: 'DigitalWashApp', desc: 'Multi-tenant laundry operations SaaS', to: '/projects/digitalwashapp' },
                { title: 'BoomWager', desc: 'Sports analytics & Telegram delivery web app', to: '/projects/boomwager' },
              ].map((ev) => (
                <Link
                  key={ev.to}
                  to={ev.to}
                  className="border-2 border-[#111]/20 hover:border-[#111] rounded-2xl p-5 transition-colors"
                >
                  <h3 className="font-display text-lg mb-1">{ev.title} →</h3>
                  <p className="font-sans text-xs text-[#111]/70">{ev.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HIRE FORM ── */}
      <section className="py-24 px-6 max-w-3xl mx-auto bg-[#111] text-white" id="hire-form">
        <div className="text-center mb-12">
          <p className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-white/50 mb-3">
            Direct Contact
          </p>
          <h2 className="font-display text-3xl md:text-5xl mb-4">Let&apos;s Work Together</h2>
          <p className="font-sans text-sm text-white/70">
            Email directly at{' '}
            <a href={`mailto:${RECIPIENT_EMAIL}`} className="underline text-white">
              {RECIPIENT_EMAIL}
            </a>{' '}
            or send details below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 font-sans">
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
              Opportunity Type
            </label>
            <select
              name="engagement"
              value={form.engagement}
              onChange={handleChange}
              className="w-full bg-[#111] border-b-2 border-white/50 py-3 outline-none focus:border-white text-lg"
            >
              <option>Full-Time Remote Role</option>
              <option>Contract / Consulting</option>
              <option>Freelance Web / SaaS Build</option>
              <option>Technical Collaboration</option>
            </select>
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
              Role or Project Details
            </label>
            <textarea
              name="details"
              value={form.details}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Share role scope, stack, or project requirements..."
              className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg resize-none placeholder:text-white/30"
            />
          </div>

          <button
            type="submit"
            disabled={status.state === 'sending'}
            className="w-full bg-white text-[#111] font-bold tracking-widest uppercase py-4 rounded-full hover:scale-[1.02] transition-transform duration-300 disabled:opacity-60"
          >
            {status.state === 'sending' ? 'Sending...' : 'Send Inquiry'}
          </button>

          {status.state === 'sent' && (
            <p className="text-center font-bold tracking-wide text-sm text-green-400">
              {status.mode === 'mailto'
                ? '✓ Your email app is opening with your inquiry addressed to Ifechukwu Awuzie.'
                : '✓ Your inquiry has been sent to Ifechukwu Awuzie.'}
            </p>
          )}
          {status.state === 'error' && (
            <p className="text-center text-sm text-red-400">
              {status.error}. You can also email me directly at{' '}
              <a href={`mailto:${RECIPIENT_EMAIL}`} className="underline">
                {RECIPIENT_EMAIL}
              </a>.
            </p>
          )}
        </form>
      </section>
    </div>
  );
};

export default HireMe;
