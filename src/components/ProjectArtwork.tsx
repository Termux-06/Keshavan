import { useState } from 'react';
import { Layers } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectArtwork({ project, className = '' }: ProjectArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#F1F3FA] dark:bg-[#131827] ${className}`}>
        <img
          src={project.imageUrl}
          alt={`${project.title} — ${project.categoryLabel}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171923]/20 via-transparent to-transparent dark:from-[#0B0D14]/45"
          aria-hidden="true"
        />
      </div>
    );
  }

  // Bespoke inline architectural SVG illustrations for projects beyond the 6 image slots
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4F6FD] via-[#EAE6FF]/60 to-[#EEF2FF] dark:from-[#121728] dark:via-[#1B1835] dark:to-[#11192E] ${className}`}
    >
      {project.artworkVariant === 'brain-edge' && <BrainEdgeArtwork />}
      {project.artworkVariant === 'hashtag-creators' && <HashtagCreatorsArtwork />}
      {project.artworkVariant === 'secure-quiz' && <SecureQuizArtwork />}
      {project.artworkVariant === 'ai-automation' && <AiAutomationArtwork />}
      {!project.artworkVariant && (
        <div className="flex flex-col items-center gap-2 text-[#5B6478] dark:text-[#9BA4BA]">
          <Layers className="h-8 w-8 text-[#5577FF]" />
          <span className="font-display text-sm font-medium">{project.title}</span>
        </div>
      )}
    </div>
  );
}

function BrainEdgeArtwork() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]" aria-hidden="true">
      <defs>
        <linearGradient id="be-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5577FF" />
          <stop offset="100%" stopColor="#9B72F2" />
        </linearGradient>
      </defs>
      <circle cx="520" cy="70" r="140" fill="#5577FF" fillOpacity="0.08" />
      <circle cx="120" cy="300" r="120" fill="#9B72F2" fillOpacity="0.1" />
      {/* Assessment Card */}
      <rect x="132" y="64" width="268" height="218" rx="18" fill="white" fillOpacity="0.9" stroke="#5577FF" strokeOpacity="0.18" />
      <rect x="160" y="96" width="112" height="10" rx="5" fill="#171923" fillOpacity="0.72" />
      <rect x="160" y="122" width="210" height="32" rx="8" fill="#F1F3FA" stroke="#5577FF" strokeOpacity="0.4" />
      <circle cx="180" cy="138" r="6" fill="url(#be-grad)" />
      <rect x="196" y="134" width="120" height="8" rx="4" fill="#5577FF" fillOpacity="0.45" />
      <rect x="160" y="166" width="210" height="32" rx="8" fill="#F8F9FC" />
      <circle cx="180" cy="182" r="6" fill="none" stroke="#697386" strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="196" y="178" width="96" height="8" rx="4" fill="#697386" fillOpacity="0.25" />
      <rect x="160" y="210" width="210" height="32" rx="8" fill="#F8F9FC" />
      <circle cx="180" cy="226" r="6" fill="none" stroke="#697386" strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="196" y="222" width="136" height="8" rx="4" fill="#697386" fillOpacity="0.25" />
      {/* Certificate sheet */}
      <rect x="336" y="136" width="184" height="154" rx="16" fill="white" stroke="#9B72F2" strokeOpacity="0.3" />
      <rect x="360" y="164" width="76" height="8" rx="4" fill="#9B72F2" fillOpacity="0.6" />
      <rect x="360" y="182" width="128" height="12" rx="6" fill="#171923" fillOpacity="0.7" />
      <rect x="360" y="206" width="108" height="6" rx="3" fill="#697386" fillOpacity="0.28" />
      <circle cx="468" cy="248" r="20" fill="url(#be-grad)" fillOpacity="0.2" stroke="url(#be-grad)" strokeWidth="2" />
      <path d="M460 248l6 6 12-12" fill="none" stroke="#5577FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HashtagCreatorsArtwork() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]" aria-hidden="true">
      <defs>
        <linearGradient id="hc-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5577FF" />
          <stop offset="100%" stopColor="#9B72F2" />
        </linearGradient>
      </defs>
      <circle cx="320" cy="180" r="145" fill="url(#hc-grad)" fillOpacity="0.09" />
      {/* Floating creative studio canvas panes */}
      <rect x="110" y="88" width="210" height="156" rx="16" fill="white" fillOpacity="0.92" stroke="#171923" strokeOpacity="0.08" transform="rotate(-5 215 166)" />
      <rect x="134" y="114" width="160" height="82" rx="10" fill="url(#hc-grad)" fillOpacity="0.18" transform="rotate(-5 215 166)" />
      <path d="M148 182l34-34 26 24 22-18 46 34" fill="none" stroke="#5577FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-5 215 166)" />
      <rect x="308" y="106" width="224" height="168" rx="16" fill="white" fillOpacity="0.95" stroke="#5577FF" strokeOpacity="0.22" transform="rotate(4 420 190)" />
      <text
        x="420"
        y="206"
        textAnchor="middle"
        fontSize="68"
        fontWeight="700"
        fill="url(#hc-grad)"
        transform="rotate(4 420 190)"
      >
        #
      </text>
      <circle cx="508" cy="96" r="18" fill="#5577FF" fillOpacity="0.18" />
      <circle cx="142" cy="272" r="14" fill="#9B72F2" fillOpacity="0.25" />
    </svg>
  );
}

function SecureQuizArtwork() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]" aria-hidden="true">
      <defs>
        <linearGradient id="sq-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5577FF" />
          <stop offset="100%" stopColor="#9B72F2" />
        </linearGradient>
      </defs>
      <circle cx="320" cy="180" r="150" fill="#5577FF" fillOpacity="0.06" />
      <circle cx="320" cy="180" r="108" fill="none" stroke="#5577FF" strokeOpacity="0.18" strokeDasharray="6 8" strokeWidth="1.5" />
      <path
        d="M320 66l94 34v76c0 66-42 108-94 128-52-20-94-62-94-128v-76l94-34z"
        fill="white"
        fillOpacity="0.94"
        stroke="url(#sq-grad)"
        strokeWidth="2.5"
      />
      <path
        d="M320 92l70 25v56c0 48-30 80-70 96-40-16-70-48-70-96v-56l70-25z"
        fill="url(#sq-grad)"
        fillOpacity="0.09"
      />
      <rect x="292" y="168" width="56" height="46" rx="10" fill="url(#sq-grad)" />
      <path d="M304 168v-14a16 16 0 0132 0v14" fill="none" stroke="#5577FF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="320" cy="188" r="5" fill="white" />
      <rect x="318" y="191" width="4" height="10" rx="2" fill="white" />
    </svg>
  );
}

function AiAutomationArtwork() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]" aria-hidden="true">
      <defs>
        <linearGradient id="aa-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5577FF" />
          <stop offset="100%" stopColor="#9B72F2" />
        </linearGradient>
      </defs>
      {/* Flow curves */}
      <path d="M168 180 C220 180, 224 118, 276 118" fill="none" stroke="url(#aa-grad)" strokeWidth="2.5" strokeDasharray="6 5" />
      <path d="M168 180 C220 180, 224 242, 276 242" fill="none" stroke="url(#aa-grad)" strokeWidth="2.5" />
      <path d="M364 118 C416 118, 420 180, 472 180" fill="none" stroke="url(#aa-grad)" strokeWidth="2.5" />
      <path d="M364 242 C416 242, 420 180, 472 180" fill="none" stroke="url(#aa-grad)" strokeWidth="2.5" strokeDasharray="6 5" />
      {/* Nodes */}
      <rect x="82" y="146" width="86" height="68" rx="16" fill="white" stroke="#5577FF" strokeOpacity="0.35" strokeWidth="2" />
      <circle cx="125" cy="180" r="14" fill="#5577FF" fillOpacity="0.16" />
      <circle cx="125" cy="180" r="6" fill="#5577FF" />

      <rect x="276" y="84" width="88" height="68" rx="16" fill="white" stroke="#9B72F2" strokeOpacity="0.35" strokeWidth="2" />
      <rect x="298" y="108" width="44" height="8" rx="4" fill="#9B72F2" fillOpacity="0.5" />
      <rect x="298" y="124" width="32" height="6" rx="3" fill="#697386" fillOpacity="0.28" />

      <rect x="276" y="208" width="88" height="68" rx="16" fill="white" stroke="#5577FF" strokeOpacity="0.35" strokeWidth="2" />
      <rect x="298" y="232" width="44" height="8" rx="4" fill="#5577FF" fillOpacity="0.5" />
      <rect x="298" y="248" width="28" height="6" rx="3" fill="#697386" fillOpacity="0.28" />

      <rect x="472" y="146" width="86" height="68" rx="16" fill="url(#aa-grad)" />
      <path d="M502 180l9 9 18-18" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
