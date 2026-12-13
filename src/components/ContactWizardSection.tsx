import { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

const FOCUS_OPTIONS = [
  {
    id: 'backend-api',
    title: 'Backend & REST APIs',
    description: 'Node.js, Express.js, Python FastAPI services with JWT, RBAC, and SQL/NoSQL tuning.',
  },
  {
    id: 'fullstack-app',
    title: 'Full-Stack Web App',
    description: 'End-to-end Next.js, React, and TypeScript products with structured databases.',
  },
  {
    id: 'analytics-platform',
    title: 'Analytics & Data Workflows',
    description: 'Dynamic metric management, approval pipelines, dashboards, and audit logging.',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & CI/CD',
    description: 'AWS EC2/S3/Lambda infrastructure, Docker containerization, Nginx, and Linux setups.',
  },
  {
    id: 'fulltime-role',
    title: 'Engineering Role / Team',
    description: 'Full-time Software Engineer or Backend Developer opportunities and technical interviews.',
  },
];

const TIMELINE_OPTIONS = [
  'Immediate / This Month',
  '1 – 3 Months',
  'Exploratory / Consulting',
];

export function ContactWizardSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedFocus, setSelectedFocus] = useState<string[]>(['backend-api']);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const toggleFocus = (id: string) => {
    setSelectedFocus((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const focusTitles = FOCUS_OPTIONS.filter((f) => selectedFocus.includes(f.id)).map(
    (f) => f.title
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (selectedFocus.length === 0) {
      setFormError('Please choose at least one area in the boxes above.');
      return;
    }
    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Inquiry from ${name || 'Portfolio Visitor'} — ${focusTitles.join(', ') || 'Engineering'}`
    );
    const body = encodeURIComponent(
      `Hi Upendra,\n\nFocus: ${focusTitles.join(', ')}\nTimeline: ${timeline}\nFrom: ${name} (${email})\n\nProject / Role Details:\n${brief || 'Looking forward to connecting.'}\n`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = async () => {
    const text = `To: ${PROFILE.email}\nFocus: ${focusTitles.join(', ')}\nTimeline: ${timeline}\nFrom: ${name} (${email})\nProject / Role Details: ${brief}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(false);
    }
  };

  return (
    <section id="contact" className="py-10 sm:py-14">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Block: Direct Contact Information */}
        <div className="space-y-6 pb-8 border-b border-[#E5E0D5]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#EA580C]">
                05. Start a Conversation
              </p>
              <h2
                className="font-display font-extrabold tracking-[-0.03em] text-[#141413] leading-[1.02]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', textWrap: 'balance' }}
              >
                Tell me about the project
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed max-w-md">
              Pick the areas that fit best and share your project or role details. I read every inquiry myself and reply within one working day.
            </p>
          </div>

          {/* 3-Column Horizontal Contact Details Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E5E0D5]">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#78746C]">Email</p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display text-lg font-bold tracking-tight text-[#141413] hover:text-[#EA580C] transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F3F0E9] hover:bg-[#E5E0D5] text-xs font-semibold text-[#141413] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-medium text-[#78746C]">Location &amp; Phone</p>
              <p className="text-sm font-medium text-[#141413]">
                {PROFILE.location} · Remote &amp; Hybrid
              </p>
              <a
                href={PROFILE.phoneHref}
                className="inline-block text-sm font-medium text-[#5C5A55] hover:text-[#EA580C] transition-colors tabular-nums"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#78746C]">Developer Profiles</p>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-[#141413] pt-0.5">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-[#D4CFC4]">
                  ·
                </span>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
                >
                  <span>LeetCode</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-[#D4CFC4]">
                  ·
                </span>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Block: Full-Width Project Inquiry Card */}
        <div className="rounded-3xl bg-white border border-[#E5E0D5] p-6 sm:p-8 shadow-[0_20px_50px_-30px_rgba(20,20,19,0.12)]">
          {submitted ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="space-y-5 py-2"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#EA580C]/10 text-[#EA580C] flex items-center justify-center">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-bold text-[#141413]">
                  Inquiry summary ready
                </h3>
                <p className="text-sm text-[#5C5A55] leading-relaxed">
                  Send this directly using your email app or copy the structured brief to reach Upendra at{' '}
                  <span className="font-semibold text-[#141413]">{PROFILE.email}</span>.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF8F4] border border-[#E5E0D5] p-4 space-y-2 text-sm text-[#3F3E3A]">
                <p>
                  <span className="font-semibold text-[#141413]">Areas:</span>{' '}
                  {focusTitles.join(' · ')}
                </p>
                <p>
                  <span className="font-semibold text-[#141413]">Timeline:</span> {timeline}
                </p>
                <p>
                  <span className="font-semibold text-[#141413]">From:</span> {name} ({email})
                </p>
                {brief && (
                  <p>
                    <span className="font-semibold text-[#141413]">Details:</span> {brief}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 bg-[#F3F0E9] hover:bg-[#E5E0D5] text-[#141413] text-sm font-semibold px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>{copiedBrief ? 'Brief Copied' : 'Copy Brief'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold text-[#5C5A55] hover:text-[#141413] px-3 py-2 cursor-pointer"
                >
                  Edit details
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#141413]">
                  What are we building?
                </h3>
                <p className="text-sm text-[#5C5A55] mt-1">
                  Choose the relevant areas and share your project details below.
                </p>
              </div>

              {/* Topic Selection Boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {FOCUS_OPTIONS.map((option, idx) => {
                  const selected = selectedFocus.includes(option.id);
                  const isLast = idx === FOCUS_OPTIONS.length - 1;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => toggleFocus(option.id)}
                      className={`text-left rounded-2xl p-4 border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                        isLast ? 'sm:col-span-2 lg:col-span-2' : ''
                      } ${
                        selected
                          ? 'bg-[#FAF8F4] border-[#EA580C]'
                          : 'bg-[#F5F3EE]/70 border-transparent hover:border-[#D4CFC4]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            selected
                              ? 'bg-[#EA580C] border-[#EA580C] text-white'
                              : 'border-[#C9C4B8] bg-white'
                          }`}
                        >
                          {selected && <Check className="w-3 h-3" aria-hidden="true" />}
                        </span>
                        <div className="space-y-0.5">
                          <p className="text-sm font-semibold text-[#141413]">{option.title}</p>
                          <p className="text-xs text-[#5C5A55] leading-relaxed">
                            {option.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Project Details & Contact Inputs Box */}
              <div className="rounded-2xl bg-[#FAF8F4] border border-[#E5E0D5] p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#E5E0D5]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#EA580C]">
                    Project &amp; Contact Details
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {TIMELINE_OPTIONS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTimeline(item)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          timeline === item
                            ? 'bg-[#141413] text-white'
                            : 'bg-white border border-[#E5E0D5] text-[#5C5A55] hover:text-[#141413]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#141413]">Your Name</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full rounded-xl bg-white border border-[#E5E0D5] focus:border-[#EA580C] focus:outline-none px-3.5 py-2.5 text-sm text-[#141413]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#141413]">Your Email</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl bg-white border border-[#E5E0D5] focus:border-[#EA580C] focus:outline-none px-3.5 py-2.5 text-sm text-[#141413]"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#141413]">
                    Project details, goals, or role overview
                  </span>
                  <textarea
                    rows={3}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share architecture goals, tech stack, timeline, or engineering role details..."
                    className="w-full rounded-xl bg-white border border-[#E5E0D5] focus:border-[#EA580C] focus:outline-none px-3.5 py-2.5 text-sm text-[#141413] resize-none"
                  />
                </label>
              </div>

              {formError && (
                <p role="alert" className="text-xs font-semibold text-[#B91C1C]">
                  {formError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#5C5A55]">
                  Replies go straight to{' '}
                  <span className="font-medium text-[#141413]">{PROFILE.email}</span>
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center gap-3 bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold pl-5 pr-2 py-2 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
                >
                  <span>Prepare Inquiry</span>
                  <span className="w-7 h-7 rounded-full bg-white text-[#EA580C] inline-flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
