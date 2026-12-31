import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { sendPortfolioEmail, RECIPIENT_EMAIL } from '../utils/sendEmail';

// Update these values anytime you want to adjust the promo
const NEW_YEAR_OFFER = {
  year: '2027',
  discountLabel: '20% OFF',
  code: 'NEWYEAR2027',
  validUntil: 'January 31, 2027',
};

const packages = [
  {
    id: 'landing',
    title: 'Landing Page / Portfolio',
    badge: 'Fast Turnaround',
    description:
      'High-converting responsive website tailored for your brand, product launch, or personal portfolio.',
    features: [
      'Custom responsive UI/UX',
      'Mobile-first performance',
      'Contact / WhatsApp integration',
      'Deployment on Netlify or Vercel',
    ],
  },
  {
    id: 'webapp',
    title: 'Business Web App',
    badge: 'Most Popular',
    description:
      'Custom web application to streamline orders, customer records, bookings, inventory, or reporting.',
    features: [
      'React / Next.js frontend',
      'Node.js / Express or Supabase backend',
      'Authentication & role permissions',
      'Admin dashboard & analytics',
    ],
  },
  {
    id: 'saas',
    title: 'Full-Stack SaaS MVP',
    badge: 'Founder Pick',
    description:
      'Go from idea to deployed multi-tenant SaaS product ready for real customers and subscriptions.',
    features: [
      'System architecture & database design',
      'REST APIs & third-party integrations',
      'Production deployment & CI/CD',
      'Scalable foundation for iteration',
    ],
  },
  {
    id: 'fix',
    title: 'Fixes, Speed & Redesign',
    badge: 'Quick Win',
    description:
      'Already have a site or app? Fix bugs, optimize speed, modernize the UI, or add missing features.',
    features: [
      'Debugging & root-cause fixes',
      'Performance & mobile polish',
      'API & database improvements',
      'Code review & cleanup',
    ],
  },
];

const NewYear = () => {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    selectedPackage: packages[1].title,
    details: '',
  });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState({ state: 'idle', mode: 'api', error: '' });

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(NEW_YEAR_OFFER.code);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSelectPackage = (title) => {
    setForm((prev) => ({ ...prev, selectedPackage: title }));
    const el = document.getElementById('claim-offer');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', error: '' });

    try {
      const result = await sendPortfolioEmail({
        subject: `${NEW_YEAR_OFFER.year} New Year Offer Claim (${NEW_YEAR_OFFER.code}) — ${form.name}`,
        replyTo: form.contact,
        fields: {
          Form: `${NEW_YEAR_OFFER.year} New Year Discount`,
          PromoCode: NEW_YEAR_OFFER.code,
          Discount: NEW_YEAR_OFFER.discountLabel,
          Name: form.name,
          Contact: form.contact,
          Package: form.selectedPackage,
          ProjectDetails: form.details,
        },
      });
      setStatus({ state: 'sent', mode: result.mode, error: '' });
      setForm({
        name: '',
        contact: '',
        selectedPackage: packages[1].title,
        details: '',
      });
    } catch (err) {
      setStatus({ state: 'error', mode: 'api', error: err.message });
    }
  };

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      {/* ── HERO ── */}
      <section className="bg-[#e6e6e6] text-[#111] pt-36 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block bg-[#111] text-white font-sans text-[11px] font-bold tracking-[0.25em] uppercase px-5 py-2 rounded-full mb-6">
              Limited-Time · Valid Through {NEW_YEAR_OFFER.validUntil}
            </span>
            <h1 className="font-display text-4xl md:text-6xl mb-5 leading-tight">
              {NEW_YEAR_OFFER.year} New Year Offer: {NEW_YEAR_OFFER.discountLabel}
            </h1>
            <p className="font-sans text-sm md:text-base text-[#111]/75 max-w-2xl mx-auto leading-relaxed mb-8">
              Kick off {NEW_YEAR_OFFER.year} with production-ready software. Book a new
              website, business web app, SaaS MVP, or upgrade project and enjoy{' '}
              <strong>{NEW_YEAR_OFFER.discountLabel}</strong> when you mention code{' '}
              <strong>{NEW_YEAR_OFFER.code}</strong>.
            </p>

            {/* Promo Code Pill */}
            <div className="inline-flex flex-wrap items-center justify-center gap-3 border-2 border-[#111] bg-white rounded-full px-5 py-2.5 shadow-[4px_4px_0px_#111]">
              <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase opacity-60">
                Promo Code:
              </span>
              <span className="font-display text-lg tracking-wider">
                {NEW_YEAR_OFFER.code}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="bg-[#111] text-white font-sans text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full hover:opacity-85 transition-opacity"
              >
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section className="bg-[#f4f4f4] text-[#111] rounded-t-[60px] -mt-10 pt-20 pb-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-sans text-xs font-bold tracking-[0.3em] uppercase opacity-60 mb-3">
              Eligible Services
            </p>
            <h2 className="font-display text-3xl md:text-5xl">
              What&apos;s Included in the Offer
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {packages.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="flex flex-col justify-between border-2 border-[#111] rounded-3xl p-8 bg-white/75 shadow-[4px_4px_0px_#111]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase bg-[#111] text-white px-3 py-1 rounded-full">
                      {pkg.badge}
                    </span>
                    <span className="font-sans text-xs font-bold tracking-wider uppercase text-[#111]/70">
                      {NEW_YEAR_OFFER.discountLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl mb-3">{pkg.title}</h3>
                  <p className="font-sans text-sm text-[#111]/75 leading-relaxed mb-6">
                    {pkg.description}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex gap-3 font-sans text-sm text-[#111]/85"
                      >
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-[#111] flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg.title)}
                  className="w-full bg-[#111] text-white font-sans text-xs font-bold tracking-widest uppercase py-3.5 rounded-full hover:opacity-85 transition-opacity"
                >
                  Claim {NEW_YEAR_OFFER.discountLabel} on This →
                </button>
              </motion.div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-12 border-2 border-[#111] rounded-3xl p-6 bg-white/60 text-center">
            <p className="font-sans text-sm text-[#111]/80">
              Know someone who needs a website or web app?{' '}
              <Link
                to="/referral"
                className="font-bold underline underline-offset-4 hover:opacity-70"
              >
                Refer them and earn 10% commission →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── CLAIM FORM ── */}
      <section className="py-24 px-6 max-w-3xl mx-auto bg-[#111] text-white" id="claim-offer">
        <div className="text-center mb-12">
          <p className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-white/50 mb-3">
            Reserve Your Slot
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            Claim Your New Year Discount
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 font-sans">
          <div>
            <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g. Chukwuemeka Obi"
              className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg placeholder:text-white/30"
            />
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
              Email or WhatsApp
            </label>
            <input
              type="text"
              name="contact"
              value={form.contact}
              onChange={handleChange}
              required
              placeholder="+234 ... or you@email.com"
              className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg placeholder:text-white/30"
            />
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
              Service Package
            </label>
            <select
              name="selectedPackage"
              value={form.selectedPackage}
              onChange={handleChange}
              className="w-full bg-[#111] border-b-2 border-white/50 py-3 outline-none focus:border-white text-lg"
            >
              {packages.map((pkg) => (
                <option key={pkg.id} value={pkg.title}>
                  {pkg.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
              Brief Project Details
            </label>
            <textarea
              name="details"
              value={form.details}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Tell me what you want to build and your target timeline..."
              className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg resize-none placeholder:text-white/30"
            />
          </div>

          <button
            type="submit"
            disabled={status.state === 'sending'}
            className="w-full bg-white text-[#111] font-bold tracking-widest uppercase py-4 rounded-full hover:scale-[1.02] transition-transform duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {status.state === 'sending'
              ? 'Sending...'
              : `Claim Offer (${NEW_YEAR_OFFER.code})`}
          </button>
          {status.state === 'sent' && (
            <p className="text-center font-bold tracking-wide text-sm text-green-400">
              {status.mode === 'mailto'
                ? `✓ Your email app is opening with your offer claim addressed to ${RECIPIENT_EMAIL}.`
                : `✓ Offer claim sent to ${RECIPIENT_EMAIL}. I'll follow up shortly!`}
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

export default NewYear;
