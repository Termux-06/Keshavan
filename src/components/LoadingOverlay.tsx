import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingOverlayProps {
  onComplete: () => void;
}

export function LoadingOverlay({ onComplete }: LoadingOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const frame = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        setVisible(false);
        window.setTimeout(onComplete, 420);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8F9FC] dark:bg-[#0B0D14] px-6"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0 ambient-mesh opacity-90"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center">
            {/* Orbital AI mark */}
            <div className="relative mb-8 h-20 w-20 flex items-center justify-center">
              <motion.svg
                viewBox="0 0 80 80"
                className="h-20 w-20"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="loader-ring" x1="0" y1="0" x2="80" y2="80">
                    <stop offset="0%" stopColor="#5577FF" />
                    <stop offset="100%" stopColor="#9B72F2" />
                  </linearGradient>
                </defs>
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="url(#loader-ring)"
                  strokeWidth="1.5"
                  strokeDasharray="150 65"
                  strokeLinecap="round"
                />
                <circle cx="40" cy="6" r="3" fill="#5577FF" />
              </motion.svg>
              <motion.svg
                viewBox="0 0 80 80"
                className="absolute inset-0 h-20 w-20"
                animate={{ rotate: -360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                <ellipse
                  cx="40"
                  cy="40"
                  rx="24"
                  ry="12"
                  fill="none"
                  stroke="#9B72F2"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  transform="rotate(35 40 40)"
                />
              </motion.svg>
              <span className="font-display text-lg font-semibold tracking-tight text-[#171923] dark:text-[#EEF0F6]">
                KS
              </span>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.14em] text-[#171923] dark:text-[#EEF0F6]"
            >
              KESHAVAN S
            </motion.p>

            <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-[#171923]/10 dark:bg-white/10">
              <div
                className="h-full origin-left bg-gradient-to-r from-[#5577FF] to-[#9B72F2] transition-transform duration-75"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            <span className="mt-3 font-mono text-xs tabular-nums text-[#5B6478] dark:text-[#9BA4BA]">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
