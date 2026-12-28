import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  PROFILE,
  RESUME_DOWNLOAD_URL,
  TIMELINE_ENTRIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto bg-[#0B0D14]/60 backdrop-blur-md p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white dark:bg-[#101420] border border-[#171923]/10 dark:border-white/10 shadow-2xl my-auto"
          >
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#171923]/[0.07] dark:border-white/[0.08]">
              <h2 id="resume-modal-title" className="font-display text-base font-semibold text-[#171923] dark:text-[#EEF0F6]">
                Resume — Privacy-Safe Summary
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F1F3FA] dark:bg-white/[0.08] px-3 py-2 text-xs font-medium text-[#171923] dark:text-[#EEF0F6] hover:text-[#5577FF]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
                <a
                  href={RESUME_DOWNLOAD_URL}
                  download="Keshavan_S_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#171923] dark:bg-[#5577FF] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#5577FF]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-[#5B6478] hover:bg-[#F1F3FA] dark:hover:bg-white/[0.08]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean sheet */}
            <div id="resume-print-sheet" className="p-6 sm:p-10 space-y-6 text-sm text-[#171923] dark:text-[#EEF0F6]">
              <div className="pb-5 border-b border-[#171923]/10 dark:border-white/10">
                <h3 className="font-display text-3xl font-bold tracking-tight">{PROFILE.name}</h3>
                <p className="mt-1 text-sm font-medium text-[#5577FF] dark:text-[#8CA4FF]">
                  {PROFILE.subheadline}
                </p>
                <p className="mt-2 text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                  {PROFILE.location} · {PROFILE.email} · github.com/{PROFILE.githubUsername}
                </p>
              </div>

              <div>
                <h4 className="font-display text-xs font-semibold tracking-[0.08em] text-[#5577FF] dark:text-[#8CA4FF] mb-2">
                  EDUCATION
                </h4>
                <p className="font-semibold">{PROFILE.education.degree}</p>
                <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                  {PROFILE.education.college} · {PROFILE.education.duration}
                </p>
              </div>

              <div>
                <h4 className="font-display text-xs font-semibold tracking-[0.08em] text-[#5577FF] dark:text-[#8CA4FF] mb-2">
                  EXPERIENCE &amp; ACTIVITIES
                </h4>
                <ul className="space-y-3">
                  {TIMELINE_ENTRIES.filter((e) => e.verified && e.kind !== 'Education').map((entry) => (
                    <li key={entry.id}>
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="font-semibold">{entry.title}</span>
                        <span className="font-mono text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                          {entry.period}
                        </span>
                      </div>
                      <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">{entry.organization}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-xs font-semibold tracking-[0.08em] text-[#5577FF] dark:text-[#8CA4FF] mb-2">
                  CERTIFICATIONS
                </h4>
                <ul className="space-y-1.5 text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.id}>
                      <span className="font-medium text-[#171923] dark:text-[#EEF0F6]">{c.title}</span> — {c.issuer}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="pt-4 border-t border-[#171923]/[0.07] dark:border-white/[0.08] text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                Note: Personal phone number is omitted from the public downloadable PDF for privacy.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
