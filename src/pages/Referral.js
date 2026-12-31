import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sendPortfolioEmail, RECIPIENT_EMAIL } from '../utils/sendEmail';

const COMMISSION_RATE = 0.1;

const steps = [
  {
    step: '01',
    title: 'Introduce a Client',
    description:
      'Know a business owner, startup founder, or individual who needs a website, web app, SaaS product, or fixes? Send their details below or introduce us on WhatsApp.',
  },
  {
    step: '02',
    title: 'We Close & Deliver',
    description:
      'I handle discovery, pricing, architecture, development, and deployment — keeping the client happy from start to finish.',
  },
  {
    step: '03',
    title: 'You Earn 10%',
    description:
      'Once the project payment is confirmed, you earn a flat 10% commission on the successful gig — with no cap on how many clients you can refer.',
  },
];

const faqs = [
  {
    q: 'How much do I earn per referral?',
    a: 'You earn a flat 10% of the total paid project fee on every successful gig you bring in.',
  },
  {
    q: 'When do I get paid?',
    a: 'Commission is paid out once the client’s payment clears (or proportionally if the gig is paid in milestones).',
  },
  {
    q: 'Is there a limit on referrals?',
    a: 'No limit at all. Bring 1 client or 20 clients — you earn 10% on every confirmed project.',
  },
  {
    q: 'What types of projects qualify?',
    a: 'Landing pages, portfolios, e-commerce sites, business management systems, SaaS MVPs, backend APIs, redesigns, and bug-fix contracts.',
  },
];

const Referral = () => {
  const [currency, setCurrency] = useState('NGN');
  const [projectAmount, setProjectAmount] = useState(500000);
  const [form, setForm] = useState({
    referrerName: '',
    referrerContact: '',
    clientName: '',
    clientContact: '',
    projectType: 'Business Web App',
    notes: '',
  });
  const [status, setStatus] = useState({ state: 'idle', mode: 'api', error: '' });

  const commission = Math.round(Number(projectAmount || 0) * COMMISSION_RATE);

  const formatMoney = (value) => {
    if (currency === 'USD') {
      return `$${Number(value).toLocaleString('en-US')}`;
    }
    return `₦${Number(value).toLocaleString('en-NG')}`;
  };

  const switchCurrency = (next) => {
    setCurrency(next);
    setProjectAmount(next === 'USD' ? 1500 : 500000);
  };

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', error: '' });

    try {
      const result = await sendPortfolioEmail({
        subject: `10% Referral Submission from ${form.referrerName}`,
        replyTo: form.referrerContact,
        fields: {
          Form: '10% Referral Program',
          ReferrerName: form.referrerName,
          ReferrerContact: form.referrerContact,
          ClientName: form.clientName,
          ClientContact: form.clientContact,
          ProjectType: form.projectType,
          Notes: form.notes || 'N/A',
        },
      });
      setStatus({ state: 'sent', mode: result.mode, error: '' });
      setForm({
        referrerName: '',
        referrerContact: '',
        clientName: '',
        clientContact: '',
        projectType: 'Business Web App',
        notes: '',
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
              Referral Program · Unlimited Earnings
            </span>
            <h1 className="font-display text-4xl md:text-6xl mb-5 leading-tight">
              Refer a Client. Earn 10%.
            </h1>
            <p className="font-sans text-sm md:text-base text-[#111]/75 max-w-2xl mx-auto leading-relaxed mb-8">
              Know someone who needs a website, web app, SaaS platform, or software
              upgrade? Connect us — and earn a flat <strong>10% commission</strong> on
              every successful gig you bring in.
            </p>
            <a
              href="#submit-referral"
              className="inline-block bg-[#111] text-white font-sans text-xs font-bold tracking-widest uppercase px-8 py-4 rounded-full shadow-[4px_4px_0px_#111]/30 hover:opacity-85 transition-opacity"
            >
              Submit a Referral ↓
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS + CALCULATOR ── */}
      <section className="bg-[#f4f4f4] text-[#111] rounded-t-[60px] -mt-10 pt-20 pb-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* 3 Steps */}
          <div className="text-center mb-14">
            <p className="font-sans text-xs font-bold tracking-[0.3em] uppercase opacity-60 mb-3">
              Simple Process
            </p>
            <h2 className="font-display text-3xl md:text-5xl">How It Works</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="border-2 border-[#111] rounded-3xl p-8 bg-white/75 shadow-[4px_4px_0px_#111]"
              >
                <span className="inline-block font-display text-3xl mb-4">
                  {item.step}
                </span>
                <h3 className="font-display text-xl mb-3">{item.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-[#111]/75">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Interactive 10% Calculator */}
          <div className="border-2 border-[#111] rounded-3xl p-8 md:p-12 bg-white shadow-[5px_5px_0px_#111] mb-20">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <p className="font-sans text-xs font-bold tracking-[0.25em] uppercase opacity-60 mb-2">
                  Earnings Estimator
                </p>
                <h3 className="font-display text-2xl md:text-3xl">
                  Calculate Your 10% Payout
                </h3>
              </div>
              <div className="inline-flex border-2 border-[#111] rounded-full overflow-hidden self-start">
                {['NGN', 'USD'].map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => switchCurrency(curr)}
                    className={`font-sans text-xs font-bold tracking-widest uppercase px-5 py-2 transition-colors ${
                      currency === curr
                        ? 'bg-[#111] text-white'
                        : 'bg-white text-[#111] hover:bg-[#e6e6e6]'
                    }`}
                  >
                    {curr === 'NGN' ? '₦ NGN' : '$ USD'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <label className="block font-sans text-xs font-bold tracking-widest uppercase opacity-65 mb-2">
                  Project Value ({currency === 'NGN' ? '₦' : '$'})
                </label>
                <input
                  type="number"
                  min="0"
                  step={currency === 'NGN' ? 50000 : 100}
                  value={projectAmount}
                  onChange={(e) => setProjectAmount(Math.max(0, Number(e.target.value)))}
                  className="w-full border-2 border-[#111] rounded-2xl px-5 py-3 font-display text-2xl outline-none focus:shadow-[3px_3px_0px_#111] transition-shadow mb-4"
                />
                <input
                  type="range"
                  min={currency === 'NGN' ? 50000 : 100}
                  max={currency === 'NGN' ? 5000000 : 10000}
                  step={currency === 'NGN' ? 50000 : 100}
                  value={Math.min(
                    projectAmount,
                    currency === 'NGN' ? 5000000 : 10000
                  )}
                  onChange={(e) => setProjectAmount(Number(e.target.value))}
                  className="w-full accent-[#111]"
                />
              </div>

              <div className="border-2 border-[#111] rounded-3xl p-8 bg-[#111] text-white text-center">
                <p className="font-sans text-xs font-bold tracking-[0.25em] uppercase text-white/60 mb-2">
                  Your 10% Commission
                </p>
                <p className="font-display text-4xl md:text-5xl mb-2">
                  {formatMoney(commission)}
                </p>
                <p className="font-sans text-xs text-white/60">
                  On a {formatMoney(projectAmount)} successful project
                </p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h3 className="font-display text-2xl md:text-3xl text-center mb-10">
              Quick Questions
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="border-2 border-[#111] rounded-2xl p-6 bg-white/75 shadow-[3px_3px_0px_#111]"
                >
                  <h4 className="font-display text-lg mb-2">{faq.q}</h4>
                  <p className="font-sans text-sm leading-relaxed text-[#111]/75">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── REFERRAL FORM ── */}
      <section
        className="py-24 px-6 max-w-3xl mx-auto bg-[#111] text-white"
        id="submit-referral"
      >
        <div className="text-center mb-12">
          <p className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-white/50 mb-3">
            Start Earning
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            Submit a Referral
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 font-sans">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="referrerName"
                value={form.referrerName}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
                Your WhatsApp / Email
              </label>
              <input
                type="text"
                name="referrerContact"
                value={form.referrerContact}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
                Client&apos;s Name
              </label>
              <input
                type="text"
                name="clientName"
                value={form.clientName}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
                Client&apos;s WhatsApp / Email
              </label>
              <input
                type="text"
                name="clientContact"
                value={form.clientContact}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
              Project Type
            </label>
            <select
              name="projectType"
              value={form.projectType}
              onChange={handleChange}
              className="w-full bg-[#111] border-b-2 border-white/50 py-3 outline-none focus:border-white text-lg"
            >
              <option>Landing Page / Portfolio</option>
              <option>Business Web App</option>
              <option>E-Commerce Platform</option>
              <option>Full-Stack SaaS MVP</option>
              <option>Backend API / Integration</option>
              <option>Bug Fix / Redesign</option>
            </select>
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase opacity-70 mb-2">
              Project Notes (Optional)
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Briefly describe what the client needs..."
              className="w-full bg-transparent border-b-2 border-white/50 py-2 outline-none focus:border-white text-lg resize-none placeholder:text-white/30"
            />
          </div>

          <button
            type="submit"
            disabled={status.state === 'sending'}
            className="w-full bg-white text-[#111] font-bold tracking-widest uppercase py-4 rounded-full hover:scale-[1.02] transition-transform duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {status.state === 'sending' ? 'Sending...' : 'Submit Referral'}
          </button>
          {status.state === 'sent' && (
            <p className="text-center font-bold tracking-wide text-sm text-green-400">
              {status.mode === 'mailto'
                ? `✓ Your email app is opening with your referral addressed to ${RECIPIENT_EMAIL}.`
                : `✓ Referral submitted to ${RECIPIENT_EMAIL}. I'll reach out soon!`}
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

export default Referral;
