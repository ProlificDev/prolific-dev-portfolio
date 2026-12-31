import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { buildBreadcrumbSchema } from '../components/SeoHead';
import { projects } from '../data/projects';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'SaaS', 'Web App', 'E-Commerce', 'Full Stack'];

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category.toLowerCase().includes(filter.toLowerCase()));

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
  ]);

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      <SeoHead
        title="Projects & Case Studies | Ifechukwu Awuzie — Full Stack Developer"
        description="Explore real-world software engineering projects and case studies by Ifechukwu Awuzie, including NumShift, DigitalWashApp, BoomWager, and EldTrip Planner."
        path="/projects"
        structuredData={breadcrumbSchema}
      />

      {/* ── HERO ── */}
      <section className="bg-[#e6e6e6] text-[#111] pt-36 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-sans text-xs font-bold tracking-[0.3em] uppercase opacity-60 mb-4">
              Selected Engineering Work
            </p>
            <h1 className="font-display text-4xl md:text-6xl mb-6">
              Projects &amp; Case Studies
            </h1>
            <p className="font-sans text-sm md:text-base text-[#111]/75 max-w-2xl mx-auto leading-relaxed">
              Production SaaS platforms, business management systems, and full-stack web
              applications built from problem statement to deployment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── PROJECT GRID ── */}
      <section className="bg-[#f4f4f4] text-[#111] rounded-t-[60px] -mt-10 pt-20 pb-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {filters.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`font-sans text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full border-2 border-[#111] transition-all duration-200 ${
                    active
                      ? 'bg-[#111] text-white'
                      : 'bg-white text-[#111] shadow-[3px_3px_0px_#111] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group flex flex-col justify-between border-2 border-[#111] p-8 rounded-3xl bg-white/75 shadow-[4px_4px_0px_#111] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#111] transition-all duration-200"
              >
                <div>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block mb-6 overflow-hidden rounded-xl aspect-[16/10] border-2 border-[#111]"
                  >
                    <img
                      src={project.screenshot}
                      alt={`${project.title} — ${project.subtitle}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                  </Link>

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="font-sans text-xs tracking-[0.2em] uppercase opacity-70">
                      {project.index} · {project.category}
                    </p>
                    <span className="font-sans text-xs font-bold opacity-60">{project.year}</span>
                  </div>

                  <h2 className="font-display text-2xl mb-3">
                    <Link to={`/projects/${project.slug}`} className="hover:underline">
                      {project.title}
                    </Link>
                  </h2>

                  <p className="font-sans text-sm text-[#111]/80 leading-relaxed mb-5">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-sans text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#e6e6e6] text-[#111]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 font-sans font-bold tracking-widest uppercase text-xs pt-4 border-t border-[#111]/15">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="bg-[#111] text-white px-5 py-2.5 rounded-full hover:opacity-85 transition-opacity"
                  >
                    Case Study →
                  </Link>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="border-2 border-[#111] px-5 py-2.5 rounded-full hover:bg-[#e6e6e6] transition-colors"
                  >
                    Live ↗
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="border-2 border-[#111]/30 px-5 py-2.5 rounded-full hover:border-[#111] transition-colors"
                  >
                    Code ↗
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
