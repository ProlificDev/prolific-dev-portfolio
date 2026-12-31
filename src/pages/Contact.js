import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SeoHead, { buildBreadcrumbSchema } from '../components/SeoHead';
import { sendPortfolioEmail, RECIPIENT_EMAIL } from '../utils/sendEmail';

const contactLinks = [
  { label: 'Location', value: 'Anambra State, Nigeria' },
  { label: 'Email', value: RECIPIENT_EMAIL, href: `mailto:${RECIPIENT_EMAIL}` },
  { label: 'GitHub', value: 'github.com/ProlificDev', href: 'https://github.com/ProlificDev' },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ifechukwu-awuzie',
    href: 'https://www.linkedin.com/in/ifechukwu-awuzie-0289632b9',
  },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    companyFax: '', // honeypot
  });
  const [status, setStatus] = useState({ state: 'idle', mode: 'api', error: '' });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.companyFax) return;
    setStatus({ state: 'sending', mode: 'api', error: '' });

    try {
      const result = await sendPortfolioEmail({
        subject: form.subject
          ? `${form.subject} — from ${form.name}`
          : `New Contact Message from ${form.name}`,
        replyTo: form.email,
        fields: {
          Form: 'Contact Page',
          Name: form.name,
          Email: form.email,
          Subject: form.subject,
          Message: form.message,
        },
      });
      setStatus({ state: 'sent', mode: result.mode, error: '' });
      setForm({ name: '', email: '', subject: '', message: '', companyFax: '' });
    } catch (err) {
      setStatus({ state: 'error', mode: 'api', error: err.message });
    }
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact' },
  ]);

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      <SeoHead
        title="Contact Ifechukwu Awuzie | Full Stack Developer"
        description="Get in touch with Ifechukwu Awuzie (ProlificDev) for software engineering roles, web application development, or technical collaboration."
        path="/contact"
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
              Contact
            </p>
            <h1 className="font-display text-4xl md:text-6xl mb-6">
              Get in Touch
            </h1>
            <p className="font-sans text-sm md:text-base text-[#111]/75 max-w-2xl mx-auto leading-relaxed">
              Have a project idea, engineering role, or question? Send a message directly to my
              inbox or reach out via GitHub and LinkedIn.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="bg-[#111] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14">
          <div className="space-y-6">
            <h2 className="font-display text-2xl mb-4">Direct Channels</h2>
            {contactLinks.map((item) => (
              <div key={item.label} className="border-b border-white/20 pb-4">
                <p className="font-sans text-xs tracking-widest uppercase opacity-50 mb-1">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="font-sans text-base md:text-lg hover:text-gray-300 transition-colors break-all"
                  >
                    {item.value} ↗
                  </a>
                ) : (
                  <p className="font-sans text-base md:text-lg">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 font-sans">
            <h2 className="font-display text-2xl mb-4">Send a Message</h2>
            <input
              type="text"
              name="companyFax"
              value={form.companyFax}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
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
            <div>
              <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="e.g. Full-stack role or project inquiry"
                className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg placeholder:text-white/30"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={status.state === 'sending'}
              className="w-full bg-white text-[#111] font-bold tracking-widest uppercase py-4 rounded-full hover:scale-[1.02] transition-transform duration-300 disabled:opacity-60"
            >
              {status.state === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status.state === 'sent' && (
              <p className="text-center font-bold tracking-wide text-sm text-green-400">
                {status.mode === 'mailto'
                  ? '✓ Your email app is opening with your message addressed to Ifechukwu Awuzie.'
                  : '✓ Your message has been sent to Ifechukwu Awuzie.'}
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
        </div>
      </section>
    </div>
  );
};

export default Contact;
