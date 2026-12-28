import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X, Download } from 'lucide-react';
import { RESUME_DOWNLOAD_URL } from '../data/portfolioData';

export type NavSectionId = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'contact';

const NAV_ITEMS: Array<{ id: NavSectionId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: NavSectionId;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function Navbar({ activeSection, isDark, onToggleTheme, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const scrollTo = (id: NavSectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2.5 px-3 sm:px-6' : 'py-4 px-4 sm:px-8'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 rounded-2xl px-4 sm:px-6 h-14 transition-all duration-300 ${
          scrolled
            ? 'glass-frosted shadow-[0_14px_40px_-20px_rgba(23,25,35,0.18)]'
            : 'bg-white/60 dark:bg-[#121622]/60 backdrop-blur-md border border-[#171923]/[0.06] dark:border-white/[0.08]'
        }`}
      >
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="font-display text-sm sm:text-base font-semibold tracking-[0.08em] text-[#171923] dark:text-[#EEF0F6] whitespace-nowrap shrink-0 hover:text-[#5577FF] dark:hover:text-[#8CA4FF] transition-colors"
        >
          KESHAVAN S
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className={`relative px-3 py-1.5 text-sm whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'font-medium text-[#171923] dark:text-white'
                    : 'text-[#5B6478] dark:text-[#9BA4BA] hover:text-[#171923] dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#5577FF] to-[#9B72F2]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + Resume action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#171923] dark:text-[#EEF0F6] hover:bg-[#171923]/[0.06] dark:hover:bg-white/[0.08] transition-colors shrink-0"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#171923] dark:bg-[#5577FF] px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#5577FF] dark:hover:bg-[#6F8CFF] transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-xl text-[#171923] dark:text-[#EEF0F6] hover:bg-[#171923]/[0.06] dark:hover:bg-white/[0.08] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-auto mt-2 max-w-6xl rounded-2xl glass-frosted p-4 shadow-xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#EAE6FF]/70 text-[#171923] dark:bg-[#5577FF]/20 dark:text-white'
                        : 'text-[#5B6478] dark:text-[#9BA4BA] hover:bg-[#171923]/[0.04] dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={RESUME_DOWNLOAD_URL}
                download="Keshavan_S_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#171923] dark:bg-[#5577FF] px-4 py-3 text-sm font-medium text-white"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
