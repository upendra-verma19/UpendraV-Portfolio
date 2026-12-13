import { useEffect, useState } from 'react';
import { Check, Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';
import { downloadCvPdf } from '../utils/downloadCv';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleDownload = async () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');
    const ok = await downloadCvPdf();
    if (ok) {
      setDownloadState('done');
      window.setTimeout(() => setDownloadState('idle'), 2400);
    } else {
      setDownloadState('idle');
      window.print();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#141413]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-white border border-[#E5E0D5] shadow-2xl overflow-hidden my-auto"
          >
            {/* Modal Toolbar */}
            <div className="px-6 py-4 bg-[#FAF8F4] border-b border-[#E5E0D5] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-display text-lg font-bold text-[#141413]"
                >
                  Curriculum Vitae — {PROFILE.fullName}
                </h3>
                <p className="text-xs text-[#5C5A55]">
                  Preview or download your attached CV PDF
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloadState === 'downloading'}
                  className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-75 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {downloadState === 'done' ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {downloadState === 'downloading' ? 'Downloading...' : 'Download PDF'}
                      </span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-full border border-[#E5E0D5] bg-white hover:bg-[#141413] hover:text-white text-[#141413] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div
              id="printable-resume"
              className="p-6 sm:p-10 max-h-[78vh] overflow-y-auto space-y-6 text-[#141413]"
            >
              {/* Header */}
              <div className="pb-4 border-b border-[#E5E0D5] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h4 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {PROFILE.fullName}
                  </h4>
                  <p className="text-sm font-medium text-[#EA580C] mt-0.5">{PROFILE.role}</p>
                </div>
                <div className="text-xs text-[#5C5A55] sm:text-right space-y-0.5">
                  <p>
                    {PROFILE.location} · {PROFILE.email} · {PROFILE.phone}
                  </p>
                  <p>
                    GitHub: github.com/upendra-verma19 · LeetCode: leetcode.com/u/upendra_02
                  </p>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-1.5">
                <h5 className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
                  Professional Summary
                </h5>
                <p className="text-sm text-[#3F3E3A] leading-relaxed">{PROFILE.summary}</p>
              </div>

              {/* Technical Skills */}
              <div className="space-y-2">
                <h5 className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
                  Technical Skills
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-[#3F3E3A]">
                  {SKILL_GROUPS.map((g) => (
                    <p key={g.id}>
                      <span className="font-semibold text-[#141413]">{g.category}: </span>
                      {g.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-4">
                <h5 className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
                  Professional Experience
                </h5>
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold text-sm text-[#141413]">
                        {exp.role} · {exp.company}
                      </p>
                      <span className="font-mono text-xs text-[#5C5A55] tabular-nums">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#3F3E3A]">
                      {exp.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Key Projects */}
              <div className="space-y-3">
                <h5 className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
                  Key Projects
                </h5>
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold text-sm text-[#141413]">
                        {proj.title} — {proj.subtitle} ({proj.organization})
                      </p>
                      <span className="font-mono text-xs text-[#5C5A55]">
                        {proj.stack.slice(0, 6).join(', ')}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#3F3E3A]">{proj.summary}</p>
                  </div>
                ))}
              </div>

              {/* Education & Certifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-[#E5E0D5]">
                <div className="space-y-1">
                  <h5 className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
                    Education
                  </h5>
                  <p className="font-bold text-sm text-[#141413]">{EDUCATION.institution}</p>
                  <p className="text-xs text-[#3F3E3A]">
                    {EDUCATION.degree} · GPA: {EDUCATION.gpa}
                  </p>
                  <p className="text-xs text-[#5C5A55]">{EDUCATION.period}</p>
                </div>

                <div className="space-y-1">
                  <h5 className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
                    Certifications
                  </h5>
                  <ul className="space-y-1 text-xs text-[#3F3E3A]">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.title}>
                        <span className="font-semibold text-[#141413]">{c.title}</span> — {c.issuer}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
