import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Download, Eye, Linkedin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { downloadCvPdf } from '../utils/downloadCv';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  const handleDownloadCv = async () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');
    const ok = await downloadCvPdf();
    if (ok) {
      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2400);
    } else {
      setDownloadState('idle');
      onOpenResume();
    }
  };

  return (
    <section id="top" className="pt-3 sm:pt-4 pb-2">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Framed Editorial Hero Card (Stacked Full-Width 16:9 Stage + Editorial Strip) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[26px] sm:rounded-[34px] overflow-hidden border border-[#E5E0D5] bg-white shadow-[0_24px_60px_-28px_rgba(20,20,19,0.16)]"
        >
          {/* Full-Width 16:9 Vibrant Editorial Portrait Stage (Uncropped on All Screens) */}
          <div className="relative w-full aspect-[16/9] min-h-[240px] bg-gradient-to-br from-[#FF7A00] via-[#F25C05] to-[#C2410C] text-white overflow-hidden flex flex-col justify-between p-4 sm:p-8 lg:p-10">
            {!imageFailed ? (
              <img
                src={PROFILE.photoUrl}
                alt={`${PROFILE.fullName} — ${PROFILE.role}`}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="absolute inset-0 w-full h-full object-cover object-center select-none"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <h1 className="font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-tight">
                  {PROFILE.firstName}
                </h1>
                <p className="font-mono text-sm tracking-[0.2em] uppercase mt-2">
                  {PROFILE.lastName} · {PROFILE.role}
                </p>
              </div>
            )}

            {/* Measured Top & Bottom Contrast Scrims */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/25 to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none"
            />

            {/* Screen-reader accessible heading */}
            <h1 className="sr-only">
              {PROFILE.fullName} — {PROFILE.role}
            </h1>

            {/* Top Bar inside Stage (kept clear of artwork arrows) */}
            <div className="relative z-20" />

            {/* Bottom Action Bar */}
            <div className="relative z-20 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#experience"
                className="inline-flex items-center gap-2.5 sm:gap-3 bg-white text-[#141413] hover:bg-[#FAF8F4] font-semibold text-xs sm:text-sm pl-4 sm:pl-5 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full shadow-sm transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>View my work</span>
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#EA580C] text-white inline-flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#contact"
                className="text-xs sm:text-sm font-medium text-white underline underline-offset-4 decoration-white/75 hover:decoration-white transition-colors whitespace-nowrap shrink-0 py-1.5"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Editorial Bio + Résumé Panel Below Banner */}
          <div className="bg-[#FAF8F4] p-6 sm:p-8 lg:p-9 border-t border-[#E5E0D5] grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#EA580C] font-medium">
                {PROFILE.location} · Portfolio 2026
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#141413] leading-[1.18]"
                style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)', textWrap: 'balance' }}
              >
                Hi, I&apos;m <span className="text-[#EA580C]">{PROFILE.firstName}.</span> I build{' '}
                <span className="text-[#EA580C]">fast, reliable</span> backend &amp; full-stack systems.
              </h2>

              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-0.5">
                {PROFILE.heroTraits.map((trait) => (
                  <li
                    key={trait}
                    className="font-mono text-[11px] sm:text-xs tracking-[0.05em] text-[#5C5A55] flex items-center gap-2"
                  >
                    <span aria-hidden="true" className="text-[#EA580C] font-bold">
                      —
                    </span>
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>

              <p className="text-sm text-[#5C5A55] leading-relaxed pt-2 border-t border-[#E5E0D5]">
                Currently at <span className="font-semibold text-[#141413]">Rhombuz.io</span> contributing to OBIS healthcare analytics, RBAC isolation, and AI-assisted workflows. Previously Backend Developer at <span className="font-semibold text-[#141413]">TCS</span>.
              </p>
            </div>

            {/* Résumé Card */}
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#78746C]">
                  Résumé
                </p>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C5A55] hover:text-[#EA580C] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Quick preview</span>
                </button>
              </div>

              <div className="rounded-2xl bg-[#F3F0E9] border border-[#E5E0D5] p-4 sm:p-5 space-y-3.5">
                <div>
                  <p className="font-display font-bold text-base text-[#141413]">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-xs text-[#5C5A55] mt-0.5">
                    {PROFILE.role} · Rhombuz.io · Ex-TCS
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadCv}
                  disabled={downloadState === 'downloading'}
                  className="w-full flex items-center justify-between bg-[#141413] hover:bg-[#EA580C] disabled:opacity-75 text-white text-sm font-semibold pl-5 pr-2 py-2 rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
                >
                  <span className="inline-flex items-center gap-2">
                    {downloadState === 'done' ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>CV Downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {downloadState === 'downloading'
                            ? 'Downloading...'
                            : 'Download CV (PDF)'}
                        </span>
                      </>
                    )}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#EA580C] text-white inline-flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-end gap-3 text-xs text-[#5C5A55] pt-0.5">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
                >
                  <Linkedin className="w-3 h-3" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Full-Width 4-Column Quantitative Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 py-6 sm:py-7 border-b border-[#E5E0D5]">
          {PROFILE.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.32, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-0.5"
            >
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141413] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#141413]">{metric.label}</p>
              <p className="text-xs text-[#5C5A55]">{metric.context}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
