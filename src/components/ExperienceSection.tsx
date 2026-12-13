import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="py-10 sm:py-14 bg-[#FAF8F4]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#EA580C]">
                01. Experience
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#141413]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Professional journey &amp; production impact
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-[#5C5A55] leading-relaxed">
              {PROFILE.summary}
            </p>

            {/* Clean Profile Links */}
            <div className="pt-4 border-t border-[#E5E0D5] space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#78746C]">
                Engineering Profiles
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between py-2.5 px-4 rounded-xl bg-white border border-[#E5E0D5] hover:border-[#EA580C] text-sm font-medium text-[#141413] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                    <span>github.com/upendra-verma19</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#5C5A55]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between py-2.5 px-4 rounded-xl bg-white border border-[#E5E0D5] hover:border-[#EA580C] text-sm font-medium text-[#141413] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Code2 className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                    <span>leetcode.com/u/upendra_02</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#5C5A55]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between py-2.5 px-4 rounded-xl bg-white border border-[#E5E0D5] hover:border-[#EA580C] text-sm font-medium text-[#141413] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                    <span>LinkedIn · {PROFILE.fullName}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#5C5A55]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Chronological Experience Cards */}
          <div className="lg:col-span-8 space-y-6">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl bg-white border border-[#E5E0D5] p-6 sm:p-9 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-[#E5E0D5]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5A55] mb-1.5">
                      <span className="font-semibold text-[#EA580C]">{exp.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#141413]">
                      {exp.role}
                    </h3>
                  </div>

                  <span className="font-mono text-xs text-[#5C5A55] tabular-nums whitespace-nowrap shrink-0 pt-1">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-[#3F3E3A] leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="space-y-3">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="text-sm text-[#3F3E3A] leading-relaxed flex items-start gap-3"
                    >
                      <span className="font-mono text-xs text-[#EA580C] pt-0.5 tabular-nums shrink-0">
                        0{bIdx + 1}
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#E5E0D5]">
                  <p className="font-mono text-xs text-[#5C5A55] leading-relaxed">
                    {exp.stack.join(' · ')}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
