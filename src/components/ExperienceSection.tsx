import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, GraduationCap, Presentation, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS, TIMELINE_ENTRIES } from '../data/portfolioData';
import { isSafeHref } from '../utils/assistantMatcher';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection({ reducedMotion }: { reducedMotion: boolean }) {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !lineRef.current || !trackRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 78%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        },
      );
    }, trackRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 border-t border-[#171923]/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#5577FF] dark:text-[#8CA4FF] mb-3">
            Experience &amp; Education
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#171923] dark:text-[#EEF0F6]">
            Academic Journey &amp; Practical Learning
          </h2>
          <p className="mt-4 text-base text-[#5B6478] dark:text-[#9BA4BA] leading-[1.68]">
            Verified education, internship timeline, and academic participation drawn directly from my
            portfolio and resume records.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div ref={trackRef} className="relative mt-14 pl-8 sm:pl-12 max-w-3xl">
          {/* Track line */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-[#171923]/[0.08] dark:bg-white/[0.1]"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#5577FF] to-[#9B72F2]"
          />

          <div className="space-y-8">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const Icon =
                entry.kind === 'Education'
                  ? GraduationCap
                  : entry.kind === 'Presentation'
                    ? Presentation
                    : Briefcase;

              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {/* Node marker */}
                  <div
                    className={`absolute -left-8 sm:-left-12 top-5 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border ${
                      entry.verified
                        ? 'bg-white dark:bg-[#141928] border-[#5577FF]/45 text-[#5577FF] dark:text-[#8CA4FF]'
                        : 'bg-[#F8F9FC] dark:bg-[#141928] border-dashed border-[#697386]/50 text-[#697386]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>

                  <div
                    className={`rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
                      entry.verified
                        ? 'glass-panel'
                        : 'border border-dashed border-[#171923]/18 dark:border-white/18 bg-white/40 dark:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                      <span className="font-mono tabular-nums text-[#5577FF] dark:text-[#8CA4FF]">
                        {entry.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.kind}</span>
                      {entry.location && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{entry.location}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#171923] dark:text-[#EEF0F6]">
                      {entry.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#171923]/80 dark:text-[#EEF0F6]/80">
                      {entry.organization}
                    </p>
                    <p className="mt-2.5 text-sm leading-[1.66] text-[#5B6478] dark:text-[#9BA4BA]">
                      {entry.description}
                    </p>
                    {entry.editableNote && (
                      <p className="mt-3 text-xs italic text-[#5B6478] dark:text-[#9BA4BA]">
                        {entry.editableNote}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <div id="certifications" className="mt-24 pt-16 border-t border-[#171923]/[0.07] dark:border-white/[0.08]">
          <div className="max-w-xl mb-10">
            <p className="text-sm font-medium text-[#5577FF] dark:text-[#8CA4FF] mb-2">
              Certifications
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#171923] dark:text-[#EEF0F6]">
              Verified Coursework &amp; Credentials
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl glass-panel p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAE6FF]/75 dark:bg-[#9B72F2]/18 text-[#5577FF] dark:text-[#AE8BFA] mb-5">
                    <Award className="h-5 w-5" />
                  </div>
                  <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                    {cert.issuer}
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    {cert.area}
                  </p>
                  <h4 className="mt-2 font-display text-xl font-semibold text-[#171923] dark:text-[#EEF0F6]">
                    {cert.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-[1.64] text-[#5B6478] dark:text-[#9BA4BA]">
                    {cert.statusNote}
                  </p>
                </div>

                {cert.credentialUrl && isSafeHref(cert.credentialUrl) ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#5577FF] hover:underline"
                  >
                    View Certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="mt-6 text-xs text-[#5B6478]/85 dark:text-[#9BA4BA]/80">
                    Certificate file link pending upload
                  </p>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
