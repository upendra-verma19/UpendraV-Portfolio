import { useState } from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { CERTIFICATIONS, EDUCATION, SKILL_GROUPS } from '../data/portfolio';

type SkillTab = 'All' | 'Languages & Backend' | 'Frontend & Data' | 'Cloud & Tooling';

const SKILL_TABS: SkillTab[] = ['All', 'Languages & Backend', 'Frontend & Data', 'Cloud & Tooling'];

export function SkillsEducationSection() {
  const [activeTab, setActiveTab] = useState<SkillTab>('All');
  const prefersReducedMotion = useReducedMotion();

  const visibleGroups = SKILL_GROUPS.filter((group) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Languages & Backend') {
      return group.category === 'Languages' || group.category === 'Backend';
    }
    if (activeTab === 'Frontend & Data') {
      return group.category === 'Frontend' || group.category === 'Databases';
    }
    return group.category === 'Cloud & DevOps' || group.category === 'Tools';
  });

  return (
    <>
      {/* Technical Skills Matrix */}
      <section id="skills" className="py-10 sm:py-14">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-7 border-b border-[#E5E0D5]">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#EA580C]">
                03. Technical Stack
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#141413]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
              >
                Full-stack toolkit &amp; cloud infrastructure
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter technical skills"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F0E9] border border-[#E5E0D5] rounded-xl self-start md:self-auto"
            >
              {SKILL_TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                      active ? 'text-[#141413]' : 'text-[#5C5A55] hover:text-[#141413]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 bg-white rounded-lg shadow-sm border border-[#E5E0D5]/80"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {visibleGroups.map((group, idx) => (
                <motion.div
                  key={group.id}
                  layout
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl bg-white border border-[#E5E0D5] p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#141413]/25 transition-colors"
                >
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#EA580C]">
                      {group.category}
                    </p>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#141413]">
                      {group.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5A55] leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E0D5]">
                    <p className="text-sm font-medium text-[#141413] leading-7">
                      {group.items.map((item, i) => (
                        <span key={item}>
                          <span>{item}</span>
                          {i < group.items.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-[#EA580C]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="py-10 sm:py-14 bg-[#F3F0E9]/65 border-y border-[#E5E0D5]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 max-w-2xl pb-7 border-b border-[#E5E0D5]">
            <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#EA580C]">
              04. Credentials
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#141413]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
            >
              Education &amp; cloud certifications
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Education Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 rounded-3xl bg-white border border-[#E5E0D5] p-7 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E5E0D5] inline-flex items-center justify-center text-[#EA580C]">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-[#5C5A55] tabular-nums">
                    {EDUCATION.period}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#141413]">
                    {EDUCATION.institution}
                  </h3>
                  <p className="text-base font-medium text-[#5C5A55] mt-1">
                    {EDUCATION.degree}
                  </p>
                </div>

                <div className="inline-flex items-baseline gap-2 pt-1">
                  <span className="font-display text-3xl font-bold text-[#EA580C] tabular-nums">
                    {EDUCATION.gpa}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#5C5A55]">
                    Cumulative GPA
                  </span>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E5E0D5] space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#78746C]">
                  Relevant Coursework
                </p>
                <p className="text-sm text-[#3F3E3A] leading-relaxed">
                  {EDUCATION.coursework.join(' · ')}
                </p>
              </div>
            </motion.div>

            {/* Certifications List */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 rounded-3xl bg-white border border-[#E5E0D5] p-7 sm:p-9 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E5E0D5]">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E5E0D5] inline-flex items-center justify-center text-[#EA580C]">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#141413]">
                    Verified Certifications
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#5C5A55] tabular-nums">
                  {CERTIFICATIONS.length} Credentials
                </span>
              </div>

              <div className="divide-y divide-[#E5E0D5] mt-2">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title} className="py-5 first:pt-4 last:pb-0 space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="font-display font-bold text-base text-[#141413]">
                        {cert.title}
                      </h4>
                      <span className="font-mono text-xs text-[#EA580C] shrink-0">
                        {cert.issuer}
                      </span>
                    </div>
                    <p className="text-sm text-[#5C5A55] leading-relaxed">{cert.focus}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
