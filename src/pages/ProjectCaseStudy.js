import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { buildBreadcrumbSchema, SITE_BASE_URL } from '../components/SeoHead';
import { projects } from '../data/projects';

const ProjectCaseStudy = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="bg-[#f4f4f4] text-[#111] min-h-screen flex items-center justify-center px-6 pt-28">
        <SeoHead
          title="Project Not Found | Ifechukwu Awuzie"
          description="The requested project case study could not be found."
          path={`/projects/${slug || ''}`}
        />
        <div className="max-w-lg w-full border-2 border-[#111] rounded-3xl p-10 bg-white shadow-[4px_4px_0px_#111] text-center">
          <h1 className="font-display text-3xl mb-4">Project Not Found</h1>
          <p className="font-sans text-sm text-[#111]/70 mb-8">
            That case study doesn&apos;t exist or may have moved.
          </p>
          <Link
            to="/projects"
            className="inline-block bg-[#111] text-white font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-full"
          >
            ← All Projects
          </Link>
        </div>
      </div>
    );
  }

  const otherProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Projects', url: '/projects' },
      { name: project.title, url: `/projects/${project.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: project.title,
      applicationCategory: project.category,
      operatingSystem: 'Web',
      url: project.link,
      image: `${SITE_BASE_URL}${project.screenshot}`,
      description: project.summary,
      author: {
        '@type': 'Person',
        name: 'Ifechukwu Awuzie',
        url: SITE_BASE_URL,
      },
    },
  ];

  return (
    <div className="bg-[#111] text-white min-h-screen font-sans">
      <SeoHead
        title={`${project.title} Case Study | Ifechukwu Awuzie`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        image={project.screenshot}
        structuredData={schemas}
      />

      {/* ── HERO ── */}
      <section className="bg-[#e6e6e6] text-[#111] pt-36 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-sans text-xs font-bold tracking-widest uppercase opacity-65">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link to="/projects" className="hover:underline">Projects</Link>
            <span>/</span>
            <span>{project.title}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase bg-[#111] text-white px-3 py-1 rounded-full">
                {project.category}
              </span>
              <span className="font-sans text-xs font-bold opacity-60">{project.year}</span>
            </div>

            <h1 className="font-display text-4xl md:text-6xl mb-4 leading-tight">
              {project.title}
            </h1>
            <p className="font-sans text-lg md:text-xl font-semibold text-[#111]/80 mb-5">
              {project.subtitle}
            </p>
            <p className="font-sans text-sm md:text-base text-[#111]/75 leading-relaxed mb-8 max-w-3xl">
              {project.summary}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="bg-[#111] text-white font-sans text-xs font-bold tracking-widest uppercase px-7 py-3.5 rounded-full hover:opacity-85 transition-opacity"
              >
                Visit Live Product ↗
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="border-2 border-[#111] font-sans text-xs font-bold tracking-widest uppercase px-7 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                View GitHub ↗
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CASE STUDY BODY ── */}
      <section className="bg-[#f4f4f4] text-[#111] rounded-t-[60px] -mt-10 pt-16 pb-24 px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Screenshot */}
          <div className="overflow-hidden rounded-3xl border-2 border-[#111] shadow-[6px_6px_0px_#111] aspect-[16/10] bg-white">
            <img
              src={project.screenshot}
              alt={`${project.title} application interface`}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Problem + Contribution */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border-2 border-[#111] rounded-3xl p-8 bg-white shadow-[4px_4px_0px_#111]">
              <h2 className="font-display text-2xl mb-3">Problem Statement</h2>
              <p className="font-sans text-sm leading-relaxed text-[#111]/80">{project.problem}</p>
            </div>
            <div className="border-2 border-[#111] rounded-3xl p-8 bg-white shadow-[4px_4px_0px_#111]">
              <h2 className="font-display text-2xl mb-3">My Contribution</h2>
              <p className="font-sans text-sm leading-relaxed text-[#111]/80">{project.contribution}</p>
            </div>
          </div>

          {/* Architecture & Workflow */}
          <div className="border-2 border-[#111] rounded-3xl p-8 md:p-10 bg-white shadow-[4px_4px_0px_#111]">
            <h2 className="font-display text-2xl mb-4">Architecture &amp; System Workflow</h2>
            <p className="font-sans text-sm md:text-base leading-relaxed text-[#111]/80 mb-6">
              {project.architecture}
            </p>
            <ol className="space-y-3">
              {project.workflow.map((step, idx) => (
                <li key={idx} className="flex gap-3 font-sans text-sm leading-relaxed text-[#111]/85">
                  <span className="font-display text-sm bg-[#111] text-white w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Challenges & Solutions */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border-2 border-[#111] rounded-3xl p-8 bg-white shadow-[4px_4px_0px_#111]">
              <h2 className="font-display text-2xl mb-4">Engineering Challenges</h2>
              <ul className="space-y-3">
                {project.challenges.map((c, idx) => (
                  <li key={idx} className="flex gap-3 font-sans text-sm leading-relaxed text-[#111]/80">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#111] shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-2 border-[#111] rounded-3xl p-8 bg-white shadow-[4px_4px_0px_#111]">
              <h2 className="font-display text-2xl mb-4">Solutions Implemented</h2>
              <ul className="space-y-3">
                {project.solutions.map((s, idx) => (
                  <li key={idx} className="flex gap-3 font-sans text-sm leading-relaxed text-[#111]/80">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#111] shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="border-2 border-[#111] rounded-3xl p-8 bg-white shadow-[4px_4px_0px_#111]">
            <h2 className="font-display text-2xl mb-4">Technology Stack</h2>
            <div className="flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-sans text-xs font-bold tracking-wider uppercase px-4 py-2 rounded-full bg-[#e6e6e6] border border-[#111]/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="border-2 border-[#111] rounded-3xl p-8 bg-[#111] text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl mb-2">Need a similar product built?</h2>
              <p className="font-sans text-sm text-white/75">
                I&apos;m available for full-stack roles, technical consulting, and freelance builds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/hire-me"
                className="bg-white text-[#111] font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                Hire Me
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white/60 text-white font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-full hover:border-white transition-colors"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* More Case Studies */}
          <div>
            <h2 className="font-display text-2xl mb-6 text-center">More Case Studies</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {otherProjects.map((other) => (
                <Link
                  key={other.slug}
                  to={`/projects/${other.slug}`}
                  className="border-2 border-[#111] rounded-2xl p-6 bg-white/80 shadow-[3px_3px_0px_#111] hover:-translate-y-1 transition-transform"
                >
                  <p className="font-sans text-[10px] font-bold tracking-widest uppercase opacity-60 mb-1">
                    {other.category}
                  </p>
                  <h3 className="font-display text-xl mb-2">{other.title}</h3>
                  <p className="font-sans text-xs text-[#111]/75 line-clamp-2">{other.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectCaseStudy;
