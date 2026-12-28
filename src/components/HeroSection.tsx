import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight, Bot, Code2, Cpu, Download, Layers, Mail } from 'lucide-react';
import { HERO_PROFILE_IMAGE, PROFILE, RESUME_DOWNLOAD_URL } from '../data/portfolioData';
import { NeuralOrbCanvas } from './NeuralOrbCanvas';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  isDark: boolean;
  reducedMotion: boolean;
  onExploreWork: () => void;
  onContact: () => void;
  onOpenResume: () => void;
}

const HEADLINE_WORDS = ['Building', 'Intelligent', 'Ideas', 'Into', 'Reality.'];

export function HeroSection({
  isDark,
  reducedMotion,
  onExploreWork,
  onContact,
  onOpenResume,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 7,
      ry: px * 9,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="home"
      className="relative min-h-[100svh] pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-x-clip ambient-mesh"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.38] dark:opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(85,119,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(85,119,255,0.06) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 42%, black 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 42%, black 25%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[calc(100svh-11rem)]">
          {/* Left column: Typography & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium tracking-[0.04em] text-[#5577FF] dark:text-[#8CA4FF] mb-4"
            >
              <span className="whitespace-nowrap">{PROFILE.greetingLabel}</span>
              <span className="text-[#5B6478]/50 hidden sm:inline" aria-hidden="true">·</span>
              <span className="text-[#5B6478] dark:text-[#9BA4BA] font-normal text-xs sm:text-sm whitespace-nowrap">
                {PROFILE.location}
              </span>
            </motion.p>

            <h1 className="font-display text-[clamp(2.35rem,5vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#171923] dark:text-[#EEF0F6]">
              {HEADLINE_WORDS.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: reducedMotion ? 0 : 0.08 + idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block mr-[0.26em] ${
                    word === 'Intelligent' || word === 'Reality.'
                      ? 'bg-gradient-to-r from-[#5577FF] to-[#9B72F2] bg-clip-text text-transparent'
                      : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Rotating role line */}
            <div className="mt-4 flex h-8 items-center gap-2 overflow-hidden text-base sm:text-lg text-[#5B6478] dark:text-[#9BA4BA]">
              <span className="shrink-0 leading-none">Exploring as a</span>
              <div className="relative flex h-8 min-w-[190px] sm:min-w-[230px] items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.rotatingRoles[roleIndex]}
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 flex h-8 items-center font-medium leading-none text-[#171923] dark:text-[#EEF0F6] whitespace-nowrap"
                  >
                    {PROFILE.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-xl text-[15px] sm:text-[17px] leading-[1.68] text-[#5B6478] dark:text-[#9BA4BA]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Primary & secondary CTAs — crisp single row on desktop */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap lg:flex-nowrap items-center gap-2.5 sm:gap-3"
            >
              <MagneticButton variant="primary" onClick={onExploreWork} className="px-5 py-2.5">
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton variant="secondary" onClick={onOpenResume} className="px-5 py-2.5">
                <Download className="h-4 w-4" />
                Download Resume
              </MagneticButton>
              <MagneticButton variant="ghost" onClick={onContact} className="px-3.5 py-2.5">
                <Mail className="h-4 w-4" />
                Contact Me
              </MagneticButton>
            </motion.div>

            {/* Quiet unboxed academic metadata */}
            <div className="mt-8 pt-5 border-t border-[#171923]/[0.08] dark:border-white/[0.08] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#5B6478] dark:text-[#9BA4BA]">
              <span className="font-medium text-[#171923] dark:text-[#EEF0F6]">
                {PROFILE.education.degree}
              </span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>PSNA College of Engineering &amp; Technology</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{PROFILE.education.duration}</span>
            </div>
          </div>

          {/* Right column: Actual transparent cutout portrait + visible Three.js Neural Glass Orb */}
          <div
            ref={stageRef}
            onPointerMove={handleStageMove}
            onPointerLeave={resetTilt}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[490px] lg:min-h-[540px]"
            style={{ perspective: '1100px' }}
          >
            {/* Three.js Neural Glass Orb prominently framing top-right of portrait (no backdrop-filter over canvas) */}
            <div className="pointer-events-none absolute -top-10 -right-10 sm:-right-14 lg:-right-16 h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] lg:h-[480px] lg:w-[480px] opacity-95">
              <NeuralOrbCanvas isDark={isDark} reducedMotion={reducedMotion} />
            </div>

            {/* Subtle ambient lavender glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#5577FF]/18 dark:bg-[#5577FF]/22 blur-[70px] -translate-x-10 translate-y-12"
            />

            {/* Floating portrait glass frame with 3D pointer response */}
            <motion.div
              animate={{
                rotateX: tilt.rx,
                rotateY: tilt.ry,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 20, mass: 0.5 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative z-10 w-[280px] sm:w-[330px] lg:w-[348px] lg:-translate-x-6"
            >
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-white/70 via-[#F0F2FE]/65 to-[#EAE6FF]/75 dark:from-[#161C31]/75 dark:via-[#12182B]/70 dark:to-[#1E1A3D]/80 border border-[#171923]/[0.08] dark:border-white/[0.12] shadow-[0_32px_80px_-28px_rgba(85,119,255,0.28)] dark:shadow-[0_36px_90px_-28px_rgba(0,0,0,0.75)] pt-5">
                {/* Inner soft radial halo behind cutout portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-12 h-64 w-64 -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#5577FF]/24 to-[#9B72F2]/26 blur-[2px]"
                />

                {!imgFailed ? (
                  <img
                    src={HERO_PROFILE_IMAGE}
                    alt="Keshavan S — Full-Stack Developer, AI and Robotics Enthusiast"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="relative z-10 mx-auto block h-[350px] sm:h-[415px] w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(23,25,35,0.18)] dark:drop-shadow-[0_22px_34px_rgba(0,0,0,0.55)]"
                  />
                ) : (
                  <div className="relative z-10 flex h-[350px] sm:h-[415px] w-full items-center justify-center">
                    <span className="font-display text-6xl font-bold text-[#5577FF]">KS</span>
                  </div>
                )}

                {/* Subtle bottom gradient caption */}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-white/95 via-white/80 to-transparent dark:from-[#0F1320]/95 dark:via-[#0F1320]/75 px-5 pb-4 pt-12 flex items-end justify-between">
                  <div>
                    <p className="font-display text-base font-semibold text-[#171923] dark:text-white leading-tight">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                      Full-Stack · AI · Robotics
                    </p>
                  </div>
                  <a
                    href={RESUME_DOWNLOAD_URL}
                    download="Keshavan_S_Resume.pdf"
                    aria-label="Download Keshavan S resume PDF"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#171923]/[0.07] dark:bg-white/[0.12] text-[#171923] dark:text-white hover:bg-[#5577FF] hover:text-white transition-colors"
                  >
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Subtle floating domain icon tiles around portrait (zero clutter, pure iconography) */}
              <motion.div
                aria-hidden="true"
                animate={reducedMotion ? undefined : { y: [-5, 5, -5] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -left-8 top-16 h-12 w-12 items-center justify-center rounded-2xl bg-white/92 dark:bg-[#161B2B]/92 border border-[#171923]/[0.08] dark:border-white/[0.12] shadow-lg text-[#5577FF]"
              >
                <Code2 className="h-5 w-5" />
              </motion.div>

              <motion.div
                aria-hidden="true"
                animate={reducedMotion ? undefined : { y: [6, -4, 6] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -right-6 top-28 h-12 w-12 items-center justify-center rounded-2xl bg-white/92 dark:bg-[#161B2B]/92 border border-[#171923]/[0.08] dark:border-white/[0.12] shadow-lg text-[#9B72F2]"
              >
                <Bot className="h-5 w-5" />
              </motion.div>

              <motion.div
                aria-hidden="true"
                animate={reducedMotion ? undefined : { y: [-4, 6, -4] }}
                transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -left-5 bottom-24 h-11 w-11 items-center justify-center rounded-2xl bg-white/92 dark:bg-[#161B2B]/92 border border-[#171923]/[0.08] dark:border-white/[0.12] shadow-lg text-[#171923] dark:text-[#EEF0F6]"
              >
                <Cpu className="h-5 w-5" />
              </motion.div>

              <motion.div
                aria-hidden="true"
                animate={reducedMotion ? undefined : { y: [4, -6, 4] }}
                transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -right-5 bottom-16 h-11 w-11 items-center justify-center rounded-2xl bg-white/92 dark:bg-[#161B2B]/92 border border-[#171923]/[0.08] dark:border-white/[0.12] shadow-lg text-[#5577FF]"
              >
                <Layers className="h-5 w-5" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll down cue */}
        <div className="mt-8 flex items-center justify-center">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#5B6478] dark:text-[#9BA4BA] hover:text-[#5577FF] dark:hover:text-[#8CA4FF] transition-colors"
            aria-label="Scroll to About section"
          >
            Scroll to explore
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </div>
      </div>

      {/* Subtle marquee discipline ribbon */}
      <div className="mt-14 border-y border-[#171923]/[0.06] dark:border-white/[0.06] py-3.5 overflow-hidden bg-white/40 dark:bg-white/[0.015]">
        <div className="flex w-max animate-marquee items-center gap-10 text-xs sm:text-sm tracking-[0.06em] text-[#5B6478] dark:text-[#9BA4BA] whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10" aria-hidden={dup === 1}>
              <span>Full-Stack Development</span>
              <span className="text-[#5577FF]">·</span>
              <span>Artificial Intelligence</span>
              <span className="text-[#9B72F2]">·</span>
              <span>Human-Robot Interaction</span>
              <span className="text-[#5577FF]">·</span>
              <span>Computer Vision</span>
              <span className="text-[#9B72F2]">·</span>
              <span>Embedded Systems &amp; IoT</span>
              <span className="text-[#5577FF]">·</span>
              <span>Assistive Technology</span>
              <span className="text-[#9B72F2]">·</span>
              <span>Workflow Automation</span>
              <span className="text-[#5577FF]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
