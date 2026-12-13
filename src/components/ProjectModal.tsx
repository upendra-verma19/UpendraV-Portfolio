import { useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#141413]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#FAF8F4] border border-[#E5E0D5] shadow-2xl overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="p-6 sm:p-8 bg-white border-b border-[#E5E0D5] flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5A55]">
                  <span className="font-semibold text-[#EA580C]">{project.organization}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.period}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]"
                >
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-[#5C5A55]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-10 h-10 rounded-full border border-[#E5E0D5] bg-[#FAF8F4] hover:bg-[#141413] hover:text-white text-[#141413] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[72vh] overflow-y-auto">
              <p className="text-sm sm:text-base text-[#3F3E3A] leading-relaxed">
                {project.summary}
              </p>

              <div className="rounded-2xl bg-white border border-[#E5E0D5] p-5 space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#EA580C]">
                  Architecture &amp; Outcome
                </p>
                <p className="text-sm font-semibold text-[#141413]">{project.impactMetric}</p>
                <p className="text-sm text-[#5C5A55] leading-relaxed">
                  {project.architectureNote}
                </p>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#78746C]">
                  Engineering Details
                </p>
                <ul className="space-y-2.5">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[#3F3E3A] leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="font-mono text-xs text-[#EA580C] pt-0.5 tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E5E0D5]">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#78746C] mb-1.5">
                  Technologies Used
                </p>
                <p className="font-mono text-xs text-[#141413] leading-relaxed">
                  {project.stack.join(' · ')}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
