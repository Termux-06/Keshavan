import { motion } from 'framer-motion';
import { ABOUT_PILLARS, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Narrative introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#5577FF] dark:text-[#8CA4FF] mb-3">
              About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[#171923] dark:text-[#EEF0F6]">
              Beyond Code. Driven By Innovation.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4 text-base sm:text-[17px] leading-[1.72] text-[#5B6478] dark:text-[#9BA4BA]"
          >
            <p>
              I am pursuing my{' '}
              <span className="font-medium text-[#171923] dark:text-[#EEF0F6]">
                {PROFILE.education.degree}
              </span>{' '}
              at {PROFILE.education.college} ({PROFILE.education.duration}). My curiosity sits right where
              software engineering meets intelligent machines — building practical tools that solve real
              everyday problems rather than just theoretical exercises.
            </p>
            <p>
              My project explorations span full-stack development, artificial intelligence, machine learning
              fundamentals, robotics, embedded systems, automation, human-computer interaction, and assistive
              technology. Whether prototyping pose-driven simulation control in Webots or structuring clean
              React and Spring Boot applications, I enjoy moving ideas from concept sketches toward working
              prototypes.
            </p>
          </motion.div>
        </div>

        {/* 3 Animated Information Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col rounded-3xl glass-panel p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="mb-6 flex items-center justify-between">
                <PillarGlyph id={pillar.id} />
                <span className="font-mono text-xs tabular-nums text-[#5B6478] dark:text-[#9BA4BA]">
                  {pillar.number}
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold text-[#171923] dark:text-[#EEF0F6] tracking-[-0.015em]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.68] text-[#5B6478] dark:text-[#9BA4BA] flex-1">
                {pillar.description}
              </p>

              <div className="mt-6 pt-4 border-t border-[#171923]/[0.07] dark:border-white/[0.08] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                {pillar.highlights.map((item, i) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarGlyph({ id }: { id: 'software' | 'ai' | 'robotics' }) {
  if (id === 'software') {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5577FF]/10 text-[#5577FF] transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 13l-3 3 3 3M20 13l3 3-3 3M17 12l-2 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }
  if (id === 'ai') {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9B72F2]/12 text-[#9B72F2] transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="7" cy="9" r="2.2" fill="currentColor" />
          <circle cx="25" cy="9" r="2.2" fill="currentColor" />
          <circle cx="7" cy="23" r="2.2" fill="currentColor" />
          <circle cx="25" cy="23" r="2.2" fill="currentColor" />
          <path d="M9 10.5l4 3M23 10.5l-4 3M9 21.5l4-3M23 21.5l-4-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#171923]/[0.06] dark:bg-white/[0.1] text-[#171923] dark:text-[#EEF0F6] transition-transform duration-300 group-hover:scale-105">
      <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
        <rect x="8" y="10" width="16" height="14" rx="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 5v5M12 16h.01M20 16h.01M12 20h8M5 15v4M27 15v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="16" cy="4.5" r="1.5" fill="currentColor" />
      </svg>
    </div>
  );
}
