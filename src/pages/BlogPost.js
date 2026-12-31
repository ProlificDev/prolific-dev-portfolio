import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '../data/blogPosts';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="bg-[#f4f4f4] text-[#111] min-h-screen flex items-center justify-center px-6 pt-28">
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

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      <section className="bg-[#e6e6e6] text-[#111] pt-36 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/blog"
            className="inline-block font-sans text-xs font-bold tracking-widest uppercase mb-8 hover:opacity-60 transition-opacity"
          >
            ← Back to Blog
          </Link>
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
                {post.date} · {post.readTime}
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
        <div className="max-w-3xl mx-auto border-2 border-[#111] rounded-3xl p-8 md:p-12 bg-white shadow-[4px_4px_0px_#111]">
          <div className="space-y-6 font-sans text-base leading-relaxed text-[#111]/85">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-[#111]/15">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-sans text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full bg-[#e6e6e6] text-[#111]"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#111]/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-display text-lg">Have a project in mind?</p>
              <p className="font-sans text-xs text-[#111]/65">
                Grab the New Year discount or refer a client and earn 10%.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/new-year"
                className="bg-[#111] text-white font-sans text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full hover:opacity-85 transition-opacity"
              >
                New Year Offer
              </Link>
              <Link
                to="/referral"
                className="border-2 border-[#111] font-sans text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full hover:bg-[#e6e6e6] transition-colors"
              >
                Earn 10%
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
