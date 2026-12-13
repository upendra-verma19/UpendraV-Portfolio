import { useState } from 'react';
import { ArrowUpRight, Layers, Server, Database } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Enterprise', 'Backend', 'Full-Stack'];

function getProjectIcon(category: ProjectItem['category']) {
  if (category === 'Enterprise') return Layers;
  if (category === 'Backend') return Server;
  return Database;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="py-10 sm:py-14 bg-[#F3F0E9]/65 border-y border-[#E5E0D5]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-7 border-b border-[#E5E0D5]">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#EA580C]">
              02. Selected Work
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#141413]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
            >
              Production platforms &amp; backend architecture
            </h2>
            <p className="text-base text-[#5C5A55] leading-relaxed">
              Enterprise healthcare analytics, high-uptime internal telemetry APIs, and full-stack web applications built with clean access boundaries and relational precision.
            </p>
          </div>

          {/* Interactive Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 bg-[#F3F0E9] border border-[#E5E0D5] rounded-xl self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                    active ? 'text-[#141413]' : 'text-[#5C5A55] hover:text-[#141413]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-white rounded-lg shadow-sm border border-[#E5E0D5]/80"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento-Style Case Study Grid */}
        <motion.div layout className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const Icon = getProjectIcon(project.category);
              const isFeatured = activeCategory === 'All' && index === 0;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className={`group rounded-3xl bg-white border border-[#E5E0D5] p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#141413]/30 hover:shadow-[0_20px_48px_-24px_rgba(20,20,19,0.16)] ${
                    isFeatured ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className={isFeatured ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start' : 'space-y-6'}>
                    <div className={isFeatured ? 'lg:col-span-7 space-y-5' : 'space-y-5'}>
                      {/* Unboxed Metadata Row (Zero-Pill Discipline) */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5A55]">
                        <span className="font-semibold text-[#141413]">{project.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.period}</span>
                      </div>

                      {/* Title & Subtitle */}
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141413] group-hover:text-[#EA580C] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base font-medium text-[#5C5A55] mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-sm sm:text-[15px] text-[#3F3E3A] leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Architectural Note Surface */}
                      <div className="rounded-2xl bg-[#FAF8F4] border border-[#E5E0D5] p-4 flex items-start gap-3">
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-white mt-0.5"
                          style={{ backgroundColor: project.accentHex }}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-[#141413]">
                            {project.impactMetric}
                          </p>
                          <p className="text-xs text-[#5C5A55] leading-relaxed">
                            {project.architectureNote}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Column on Featured Card / Highlights */}
                    <div className={isFeatured ? 'lg:col-span-5 space-y-4 lg:pt-8' : 'space-y-4'}>
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#78746C]">
                        Key Engineering Contributions
                      </p>
                      <ul className="space-y-2.5">
                        {project.highlights.slice(0, isFeatured ? 4 : 3).map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="text-sm text-[#3F3E3A] leading-relaxed flex items-start gap-2.5"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[#EA580C] mt-2 shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer: Unboxed Stack Text + Action Button */}
                  <div className="mt-7 pt-5 border-t border-[#E5E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="font-mono text-xs text-[#5C5A55] leading-relaxed">
                      {project.stack.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#141413] hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-md px-1 py-0.5"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
