import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Braces,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Globe,
  Server,
  Smartphone,
  Workflow,
  Wrench,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS_DATA,
  type SkillCategoryId,
  type SkillItem,
} from '../data/portfolioData';

function categoryIcon(category: SkillItem['category']) {
  switch (category) {
    case 'Programming':
      return Braces;
    case 'Frontend':
      return Globe;
    case 'Backend':
      return Server;
    case 'Database':
      return Database;
    case 'Mobile':
      return Smartphone;
    case 'AI & Computer Vision':
      return Eye;
    case 'Robotics & IoT':
      return Cpu;
    case 'Tools':
      return Wrench;
  }
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('All');

  const visibleSkills = useMemo(() => {
    if (activeCategory === 'All') return SKILLS_DATA;
    return SKILLS_DATA.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 border-t border-[#171923]/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#5577FF] dark:text-[#8CA4FF] mb-3">
              Technical Skills
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#171923] dark:text-[#EEF0F6]">
              Technologies Across My Projects &amp; Learning
            </h2>
            <p className="mt-4 text-base text-[#5B6478] dark:text-[#9BA4BA] leading-[1.68]">
              Rather than arbitrary proficiency percentages, each item below reflects the real context in which
              I explore or apply the technology across software, AI, robotics, and IoT work.
            </p>
          </div>
          <p className="text-xs font-mono tabular-nums text-[#5B6478] dark:text-[#9BA4BA] shrink-0">
            Showing {visibleSkills.length} of {SKILLS_DATA.length} technologies
          </p>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {SKILL_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  active
                    ? 'bg-[#171923] text-white dark:bg-[#5577FF] dark:text-white shadow-sm'
                    : 'bg-white/75 dark:bg-[#141928]/80 text-[#5B6478] dark:text-[#9BA4BA] border border-[#171923]/[0.07] dark:border-white/[0.08] hover:text-[#171923] dark:hover:text-white hover:border-[#5577FF]/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => {
              const Icon =
                skill.name === 'n8n'
                  ? Workflow
                  : skill.name === 'Git' || skill.name === 'GitHub'
                    ? GitBranch
                    : skill.name === 'Webots'
                      ? Bot
                      : categoryIcon(skill.category);

              return (
                <motion.div
                  key={`${skill.category}-${skill.name}`}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="group rounded-2xl glass-panel p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#5577FF]/35 dark:hover:border-[#6F8CFF]/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAE6FF]/65 dark:bg-[#5577FF]/15 text-[#5577FF] dark:text-[#8CA4FF] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-[#171923] dark:text-[#EEF0F6] truncate">
                          {skill.name}
                        </h3>
                        <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA] truncate">
                          {skill.category}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          {skill.focusTag}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3.5 text-sm leading-[1.6] text-[#5B6478] dark:text-[#9BA4BA]">
                    {skill.context}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
