import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { isSafeHref } from '../utils/assistantMatcher';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (project: ProjectItem) => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onNavigate,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentIdx = project ? FEATURED_PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx > -1
      ? FEATURED_PROJECTS[(currentIdx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length]
      : null;
  const nextProject =
    currentIdx > -1 ? FEATURED_PROJECTS[(currentIdx + 1) % FEATURED_PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-[#0B0D14]/60 backdrop-blur-md p-3 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] bg-[#FFFFFF] dark:bg-[#101420] border border-[#171923]/[0.08] dark:border-white/[0.1] shadow-2xl my-auto"
          >
            {/* Header bar */}
            <div className="sticky top-0 z-30 flex items-center justify-between gap-4 bg-white/92 dark:bg-[#101420]/92 backdrop-blur-md px-5 sm:px-8 py-4 border-b border-[#171923]/[0.07] dark:border-white/[0.08]">
              <div className="min-w-0">
                <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA] truncate">
                  <span className="font-mono text-[#5577FF] dark:text-[#8CA4FF]">
                    Case Study {project.number}
                  </span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{project.status}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1F3FA] dark:bg-white/[0.08] text-[#171923] dark:text-[#EEF0F6] hover:bg-[#5577FF] hover:text-white transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hero visual */}
            <div className="aspect-[16/8.5] w-full overflow-hidden">
              <ProjectArtwork project={project} className="h-full w-full" />
            </div>

            {/* Body */}
            <div className="p-6 sm:p-10 space-y-10">
              {/* Title & links */}
              <div>
                <p className="text-xs font-medium text-[#5577FF] dark:text-[#8CA4FF]">
                  {project.categoryLabel}
                </p>
                <h2
                  id="case-study-title"
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#171923] dark:text-[#EEF0F6]"
                >
                  {project.title}
                </h2>
                {project.fullTitle && (
                  <p className="mt-1.5 text-sm font-medium text-[#5B6478] dark:text-[#9BA4BA]">
                    {project.fullTitle}
                  </p>
                )}
                <p className="mt-4 text-base leading-[1.7] text-[#5B6478] dark:text-[#9BA4BA]">
                  {project.caseStudy.overview}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                  {project.repoUrl && isSafeHref(project.repoUrl) ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#171923] dark:bg-[#5577FF] px-4 py-2 text-xs font-medium text-white hover:bg-[#5577FF] dark:hover:bg-[#6F8CFF] transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      View GitHub ({project.repoLabel})
                    </a>
                  ) : (
                    <span className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                      Repository coming soon
                    </span>
                  )}

                  {project.liveUrl && isSafeHref(project.liveUrl) && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5577FF] dark:text-[#8CA4FF] hover:underline"
                    >
                      Open Live Deployment
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Problem & Objectives */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#171923]/[0.07] dark:border-white/[0.08]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#171923] dark:text-[#EEF0F6]">
                    Problem Statement
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#5B6478] dark:text-[#9BA4BA]">
                    {project.caseStudy.problemStatement}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#171923] dark:text-[#EEF0F6]">
                    Objectives
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-[1.6] text-[#5B6478] dark:text-[#9BA4BA]">
                    {project.caseStudy.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5577FF] shrink-0" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Architecture flow diagram */}
              <div className="pt-6 border-t border-[#171923]/[0.07] dark:border-white/[0.08]">
                <h3 className="font-display text-lg font-semibold text-[#171923] dark:text-[#EEF0F6] mb-5">
                  System Architecture Flow
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {project.caseStudy.architecture.map((node, i) => (
                    <div
                      key={node.layer}
                      className="relative rounded-2xl bg-[#F8F9FC] dark:bg-[#161B2B] border border-[#171923]/[0.07] dark:border-white/[0.08] p-4"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#5577FF] dark:text-[#8CA4FF]">
                        0{i + 1} · {node.layer}
                      </span>
                      <p className="mt-1.5 font-display text-sm font-semibold text-[#171923] dark:text-[#EEF0F6]">
                        {node.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5B6478] dark:text-[#9BA4BA]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Implemented vs Planned Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#171923]/[0.07] dark:border-white/[0.08]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#171923] dark:text-[#EEF0F6] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#5577FF]" />
                    Implemented / Documented
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-[1.6] text-[#5B6478] dark:text-[#9BA4BA]">
                    {project.implementedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5577FF] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[#171923] dark:text-[#EEF0F6] flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#9B72F2]" />
                    Planned / Future Scope
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-[1.6] text-[#5B6478] dark:text-[#9BA4BA]">
                    {project.plannedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B72F2] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Challenges, Tech & Future */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#171923]/[0.07] dark:border-white/[0.08]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#171923] dark:text-[#EEF0F6]">
                    Challenges &amp; Approach
                  </h3>
                  <div className="mt-3 space-y-3">
                    {project.caseStudy.challengesAndSolutions.map((c) => (
                      <div
                        key={c.challenge}
                        className="rounded-xl bg-[#F8F9FC] dark:bg-[#161B2B] p-4 border border-[#171923]/[0.05] dark:border-white/[0.06]"
                      >
                        <p className="text-xs font-medium text-[#171923] dark:text-[#EEF0F6]">
                          {c.challenge}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5B6478] dark:text-[#9BA4BA]">
                          {c.solution}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#171923] dark:text-[#EEF0F6]">
                      Development Workflow
                    </h3>
                    <ol className="mt-2.5 space-y-2 text-sm text-[#5B6478] dark:text-[#9BA4BA]">
                      {project.caseStudy.developmentWorkflow.map((step, idx) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs tabular-nums text-[#5577FF] mt-0.5">
                            0{idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-semibold text-[#171923] dark:text-[#EEF0F6]">
                      Technology Stack
                    </h3>
                    <p className="mt-2 text-sm text-[#5B6478] dark:text-[#9BA4BA]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Next / Previous case study switcher */}
              {prevProject && nextProject && (
                <div className="pt-6 border-t border-[#171923]/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(prevProject)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#5B6478] dark:text-[#9BA4BA] hover:text-[#171923] dark:hover:text-white transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>{prevProject.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(nextProject)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#171923] dark:text-[#EEF0F6] hover:text-[#5577FF] dark:hover:text-[#8CA4FF] transition-colors"
                  >
                    <span>Next: {nextProject.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
