import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#E5E0D5] bg-[#FAF8F4] py-7">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display font-bold text-base text-[#141413]">
            {PROFILE.fullName}
          </p>
          <p className="text-xs text-[#5C5A55]">
            {PROFILE.role} · {PROFILE.location} · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5C5A55]">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
          >
            <span>LeetCode</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#EA580C] transition-colors"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
