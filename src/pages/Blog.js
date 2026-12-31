import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { buildBreadcrumbSchema } from '../components/SeoHead';
import { blogPosts } from '../data/blogPosts';

const categories = ['All', ...Array.from(new Set(blogPosts.map((p) => p.category)))];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts =
    selectedCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      <SeoHead
        title="Engineering Blog | Ifechukwu Awuzie — Full Stack Developer"
        description="Technical articles by Ifechukwu Awuzie on SaaS architecture, NumShift, DigitalWashApp, backend workflows, and full-stack software engineering."
        path="/blog"
        structuredData={buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
        ])}
      />
      {/* ── HERO ── */}
      <section className="relative bg-[#e6e6e6] text-[#111] pt-36 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-sans text-xs font-bold tracking-[0.3em] uppercase opacity-60 mb-4">
              Writing &amp; Notes
            </p>
            <h1 className="font-display text-4xl md:text-6xl mb-6">
              The ProlificDev Blog
            </h1>
            <p className="font-sans text-sm md:text-base text-[#111]/75 max-w-2xl mx-auto leading-relaxed">
              Practical write-ups on building SaaS products, backend systems, full-stack
              workflows, and lessons from shipping software in production.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── POSTS ── */}
      <section className="bg-[#f4f4f4] text-[#111] rounded-t-[60px] -mt-10 pt-20 pb-24 px-6 relative z-10 min-h-[60vh]">
        <div className="max-w-5xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`font-sans text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full border-2 border-[#111] transition-all duration-200 ${
                    active
                      ? 'bg-[#111] text-white shadow-none'
                      : 'bg-white text-[#111] shadow-[3px_3px_0px_#111] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Post Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredPosts.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between border-2 border-[#111] rounded-3xl p-8 bg-white/70 shadow-[4px_4px_0px_#111] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#111] transition-all duration-200"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase bg-[#111] text-white px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="font-sans text-xs opacity-60">
                      {post.date} · {post.readTime}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl mb-3 leading-snug">
                    {post.title}
                  </h2>
                  <p className="font-sans text-sm leading-relaxed text-[#111]/75 mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#111]/15">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-sans text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#e6e6e6] text-[#111]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="font-sans text-xs font-bold tracking-widest uppercase whitespace-nowrap underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    Read →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
