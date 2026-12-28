import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-[#171923]/[0.07] dark:border-white/[0.08] bg-white/60 dark:bg-[#0D1019]/80">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-sm">
            <p className="font-display text-base font-semibold tracking-[0.08em] text-[#171923] dark:text-[#EEF0F6]">
              {PROFILE.displayWordmark}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#5B6478] dark:text-[#9BA4BA]">
              {PROFILE.subheadline}. Building thoughtful software, AI concepts, and assistive robotics
              projects from {PROFILE.location}.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#5B6478] dark:text-[#9BA4BA]">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-[#171923] dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Keshavan S GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#5B6478] dark:text-[#9BA4BA] hover:bg-[#171923]/[0.06] dark:hover:bg-white/[0.08] hover:text-[#171923] dark:hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Keshavan S LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#5B6478] dark:text-[#9BA4BA] hover:bg-[#171923]/[0.06] dark:hover:bg-white/[0.08] hover:text-[#171923] dark:hover:text-white transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Keshavan S"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#5B6478] dark:text-[#9BA4BA] hover:bg-[#171923]/[0.06] dark:hover:bg-white/[0.08] hover:text-[#171923] dark:hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#F1F3FA] dark:bg-white/[0.08] px-3 text-xs font-medium text-[#171923] dark:text-[#EEF0F6] hover:bg-[#5577FF] hover:text-white transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#171923]/[0.06] dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#5B6478] dark:text-[#9BA4BA]">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p>Dindigul, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
