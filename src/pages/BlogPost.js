import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { buildBreadcrumbSchema, SITE_BASE_URL } from '../components/SeoHead';
import { blogPosts } from '../data/blogPosts';

const BlogPost = () => {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="bg-[#f4f4f4] text-[#111] min-h-screen flex items-center justify-center px-6 pt-28">
        <SeoHead
          title="Article Not Found | Ifechukwu Awuzie"
          description="The requested blog article could not be found."
          path={`/blog/${slug || ''}`}
        />
        <div className="max-w-lg w-full border-2 border-[#111] rounded-3xl p-10 bg-white shadow-[4px_4px_0px_#111] text-center">
          <h1 className="font-display text-3xl mb-4">Article Not Found</h1>
          <p className="font-sans text-sm text-[#111]/70 mb-8">
            That post doesn&apos;t exist or may have been moved.
          </p>
          <Link
            to="/blog"
            className="inline-block bg-[#111] text-white font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-full hover:opacity-85 transition-opacity"
          >
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const postUrl = `${SITE_BASE_URL}/blog/${post.slug}`;
  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(postUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blog' },
      { name: post.title, url: `/blog/${post.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.isoDate,
      dateModified: post.isoDate,
      mainEntityOfPage: postUrl,
      image: `${SITE_BASE_URL}/my-logo.jpg`,
      author: {
        '@type': 'Person',
        name: 'Ifechukwu Awuzie',
        url: SITE_BASE_URL,
      },
      publisher: {
        '@type': 'Person',
        name: 'Ifechukwu Awuzie',
      },
    },
  ];

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      <SeoHead
        title={`${post.title} | Ifechukwu Awuzie`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        structuredData={schemas}
      />

      <section className="bg-[#e6e6e6] text-[#111] pt-36 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-sans text-xs font-bold tracking-widest uppercase opacity-65">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:underline">Blog</Link>
            <span>/</span>
            <span className="truncate">{post.category}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase bg-[#111] text-white px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="font-sans text-xs opacity-65">
                {post.date} · {post.readTime} · By Ifechukwu Awuzie
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl leading-tight mb-6">
              {post.title}
            </h1>
            <p className="font-sans text-base text-[#111]/75 leading-relaxed">
              {post.excerpt}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f4f4f4] text-[#111] rounded-t-[60px] -mt-10 pt-16 pb-24 px-6 relative z-10">
        <article className="max-w-3xl mx-auto border-2 border-[#111] rounded-3xl p-8 md:p-12 bg-white shadow-[4px_4px_0px_#111]">
          <div className="space-y-6 font-sans text-base leading-relaxed text-[#111]/85">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-10 pt-6 border-t border-[#111]/15">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-sans text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full bg-[#e6e6e6] text-[#111]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Social Sharing */}
            <div className="flex flex-wrap items-center gap-2 font-sans text-[10px] font-bold tracking-widest uppercase">
              <span className="opacity-55 mr-1">Share:</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(postUrl)}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-full border border-[#111]/25 hover:border-[#111]"
              >
                X
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-full border border-[#111]/25 hover:border-[#111]"
              >
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3 py-1.5 rounded-full border border-[#111]/25 hover:border-[#111]"
              >
                {copied ? 'Copied ✓' : 'Copy Link'}
              </button>
            </div>
          </div>

          {/* Author Card */}
          <div className="mt-8 p-6 rounded-2xl bg-[#f4f4f4] border border-[#111]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-sans text-[10px] font-bold tracking-widest uppercase opacity-60 mb-1">
                Written By
              </p>
              <p className="font-display text-lg">Ifechukwu Awuzie (ProlificDev)</p>
              <p className="font-sans text-xs text-[#111]/70">
                Full Stack Developer building web applications, backend systems &amp; SaaS products.
              </p>
            </div>
            <Link
              to="/hire-me"
              className="bg-[#111] text-white font-sans text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full shrink-0 text-center"
            >
              Hire Me
            </Link>
          </div>
        </article>

        {/* Related Articles */}
        <div className="max-w-3xl mx-auto mt-12">
          <h2 className="font-display text-2xl mb-6 text-center">Related Articles</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                to={`/blog/${rel.slug}`}
                className="border-2 border-[#111] rounded-2xl p-6 bg-white/80 shadow-[3px_3px_0px_#111] hover:-translate-y-1 transition-transform"
              >
                <p className="font-sans text-[10px] font-bold tracking-widest uppercase opacity-60 mb-2">
                  {rel.category} · {rel.readTime}
                </p>
                <h3 className="font-display text-lg mb-2 leading-snug">{rel.title}</h3>
                <p className="font-sans text-xs text-[#111]/70 line-clamp-2">{rel.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
