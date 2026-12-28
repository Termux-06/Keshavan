import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Bluetooth,
  ExternalLink,
  Github,
  Lightbulb,
  Smartphone,
  Sun,
} from 'lucide-react';
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  PROJECT_FILTERS,
  type MiniProjectItem,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterItemsByCategory, isSafeHref } from '../utils/assistantMatcher';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');

  const filteredProjects = useMemo(
    () => filterItemsByCategory(FEATURED_PROJECTS, activeFilter),
    [activeFilter],
  );

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 border-t border-[#171923]/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#5577FF] dark:text-[#8CA4FF] mb-3">
              Featured Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[#171923] dark:text-[#EEF0F6]">
              Case Studies, Prototypes &amp; Ongoing Builds
            </h2>
            <p className="mt-4 text-base text-[#5B6478] dark:text-[#9BA4BA] leading-[1.68]">
              Every project is labeled honestly by stage — clearly separating implemented work from
              active prototypes and planned concepts. Select any card to explore its full case study.
            </p>
          </div>
          <p className="text-xs font-mono tabular-nums text-[#5B6478] dark:text-[#9BA4BA] shrink-0">
            {filteredProjects.length} of {FEATURED_PROJECTS.length} shown
          </p>
        </div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {PROJECT_FILTERS.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  active
                    ? 'bg-[#171923] text-white dark:bg-[#5577FF] dark:text-white shadow-sm'
                    : 'bg-white/75 dark:bg-[#141928]/80 text-[#5B6478] dark:text-[#9BA4BA] border border-[#171923]/[0.07] dark:border-white/[0.08] hover:text-[#171923] dark:hover:text-white hover:border-[#5577FF]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                spanWide={activeFilter === 'All' && index === 0}
                onOpen={() => onSelectProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="mt-12 rounded-3xl glass-panel p-12 text-center">
            <p className="text-sm text-[#5B6478] dark:text-[#9BA4BA]">
              No featured projects match this filter right now.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="mt-4 text-sm font-medium text-[#5577FF] hover:underline"
            >
              Show all projects
            </button>
          </div>
        )}

        {/* Additional & Experimental Projects */}
        <div className="mt-20 pt-14 border-t border-[#171923]/[0.07] dark:border-white/[0.08]">
          <div className="max-w-xl mb-8">
            <h3 className="font-display text-2xl font-semibold text-[#171923] dark:text-[#EEF0F6] tracking-[-0.02em]">
              Additional &amp; Experimental Work
            </h3>
            <p className="mt-2 text-sm text-[#5B6478] dark:text-[#9BA4BA]">
              Smaller explorations across mobile interfaces, wireless hardware, and clean energy concepts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ADDITIONAL_PROJECTS.map((item) => (
              <MiniProjectCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  spanWide: boolean;
  onOpen: () => void;
}

function ProjectCard({ project, spanWide, onOpen }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!cardRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x: xPct, y: yPct, active: true });
    setTilt({
      rx: -((yPct - 50) / 50) * 3.2,
      ry: ((xPct - 50) / 50) * 3.8,
    });
  };

  const handleLeave = () => {
    setSpotlight((s) => ({ ...s, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`group relative overflow-hidden rounded-3xl glass-panel flex flex-col hover:border-[#5577FF]/40 dark:hover:border-[#6F8CFF]/45 ${
        spanWide ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Pointer-following soft spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(85,119,255,0.09), transparent 65%)`,
        }}
      />

      {/* Media slot */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${project.title} case study`}
        className={`block w-full text-left overflow-hidden focus-visible:outline-2 focus-visible:outline-[#5577FF] ${
          spanWide ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-full' : 'aspect-[16/10]'
        }`}
      >
        <ProjectArtwork project={project} className="h-full w-full" />
      </button>

      {/* Content */}
      <div
        className={`relative z-20 flex flex-1 flex-col p-6 sm:p-7 ${
          spanWide ? 'lg:col-span-5 lg:justify-between' : ''
        }`}
      >
        <div>
          {/* Unboxed quiet metadata line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5B6478] dark:text-[#9BA4BA]">
            <span className="font-mono tabular-nums text-[#5577FF] dark:text-[#8CA4FF]">
              Project {project.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
          </div>

          <h3 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#171923] dark:text-[#EEF0F6] group-hover:text-[#5577FF] dark:group-hover:text-[#8CA4FF] transition-colors">
            <button
              type="button"
              onClick={onOpen}
              className="text-left focus-visible:outline-2 focus-visible:outline-[#5577FF] rounded-sm"
            >
              {project.title}
            </button>
          </h3>

          {project.fullTitle && (
            <p className="mt-1 text-xs font-medium text-[#5B6478] dark:text-[#9BA4BA]">
              {project.fullTitle}
            </p>
          )}

          <p className="mt-3 text-sm leading-[1.66] text-[#5B6478] dark:text-[#9BA4BA]">
            {project.shortDescription}
          </p>

          {/* Status & Stack as clean unboxed text */}
          <div className="mt-5 space-y-2 text-xs">
            <p className="text-[#171923] dark:text-[#EEF0F6]">
              <span className="text-[#5B6478] dark:text-[#9BA4BA] mr-1.5">Status:</span>
              <span className="font-medium">{project.status}</span>
            </p>
            <p className="text-[#5B6478] dark:text-[#9BA4BA] leading-relaxed">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>

        {/* Action row */}
        <div className="mt-6 pt-5 border-t border-[#171923]/[0.07] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171923] dark:text-[#EEF0F6] hover:text-[#5577FF] dark:hover:text-[#8CA4FF] transition-colors whitespace-nowrap shrink-0"
          >
            Learn More
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-3">
            {project.repoUrl && isSafeHref(project.repoUrl) ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#5B6478] dark:text-[#9BA4BA] hover:text-[#5577FF] dark:hover:text-[#8CA4FF] transition-colors whitespace-nowrap"
              >
                <Github className="h-3.5 w-3.5" />
                {project.repoLabel || 'Repository'}
              </a>
            ) : (
              <span className="text-xs text-[#5B6478]/85 dark:text-[#9BA4BA]/80 select-none">
                Repository coming soon
              </span>
            )}

            {project.liveUrl && isSafeHref(project.liveUrl) && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live site for ${project.title}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#5577FF] dark:text-[#8CA4FF] hover:underline whitespace-nowrap"
              >
                Live
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function MiniProjectCard({ item }: { item: MiniProjectItem }) {
  const Icon =
    item.iconKey === 'mobile'
      ? Smartphone
      : item.iconKey === 'bluetooth'
        ? Bluetooth
        : item.iconKey === 'light'
          ? Lightbulb
          : Sun;

  return (
    <div className="rounded-2xl glass-panel p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAE6FF]/70 dark:bg-[#5577FF]/15 text-[#5577FF] dark:text-[#8CA4FF]">
            <Icon className="h-4 w-4" />
          </div>
          <span className="text-[11px] text-[#5B6478] dark:text-[#9BA4BA]">{item.status}</span>
        </div>
        <h4 className="font-display text-base font-semibold text-[#171923] dark:text-[#EEF0F6] leading-snug">
          {item.title}
        </h4>
        <p className="mt-2 text-xs leading-[1.6] text-[#5B6478] dark:text-[#9BA4BA]">
          {item.description}
        </p>
      </div>
      <p className="mt-4 pt-3 border-t border-[#171923]/[0.06] dark:border-white/[0.06] text-[11px] text-[#5B6478] dark:text-[#9BA4BA]">
        {item.technologies.join(' · ')}
      </p>
    </div>
  );
}
