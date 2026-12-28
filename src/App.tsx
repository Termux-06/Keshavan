import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import type { ProjectItem } from './data/portfolioData';
import { LoadingOverlay } from './components/LoadingOverlay';
import { Navbar, type NavSectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { ExperienceSection } from './components/ExperienceSection';
import { GitHubSection } from './components/GitHubSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AIAssistant } from './components/AIAssistant';
import { ResumeModal } from './components/ResumeModal';

const SECTION_IDS: NavSectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
];

function shouldSkipLoader(): boolean {
  if (typeof window === 'undefined') return true;
  if (new URLSearchParams(window.location.search).get('autostart') === '1') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  return false;
}

export default function App() {
  const [loaderDone, setLoaderDone] = useState<boolean>(() => shouldSkipLoader());
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [liveReposCount, setLiveReposCount] = useState(0);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0B0D14' : '#F8F9FC');
    }
    try {
      localStorage.setItem('keshavan-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Track active navigation section reliably on scroll (handles tall sections like Projects)
  useEffect(() => {
    const updateActive = () => {
      const marker = window.innerHeight * 0.36;
      let current: NavSectionId = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    const unsubScrollY = scrollY.on('change', updateActive);
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      unsubScrollY();
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [scrollY]);

  const handleLoaderComplete = useCallback(() => setLoaderDone(true), []);
  const handleToggleTheme = useCallback(() => setIsDark((prev) => !prev), []);
  const handleExploreWork = useCallback(() => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }, []);
  const handleContact = useCallback(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);
  const handleOpenResume = useCallback(() => setResumeOpen(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F8F9FC] text-[#171923] dark:bg-[#0B0D14] dark:text-[#EEF0F6]">
        {/* Skip-to-content accessibility link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-xl focus:bg-[#171923] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>

        {/* Top scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-gradient-to-r from-[#5577FF] to-[#9B72F2] pointer-events-none"
        />

        {!loaderDone && <LoadingOverlay onComplete={handleLoaderComplete} />}

        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onOpenResume={handleOpenResume}
        />

        <main id="main-content">
          <HeroSection
            isDark={isDark}
            reducedMotion={reducedMotion}
            onExploreWork={handleExploreWork}
            onContact={handleContact}
            onOpenResume={handleOpenResume}
          />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceSection reducedMotion={reducedMotion} />
          <GitHubSection onReposLoaded={setLiveReposCount} />
          <ContactSection />
        </main>

        <Footer />

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={setSelectedProject}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        <AIAssistant liveReposCount={liveReposCount} />
      </div>
    </MotionConfig>
  );
}
