import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  download,
  variant = 'primary',
  className = '',
  ariaLabel,
  type = 'button',
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5577FF] disabled:opacity-50 disabled:pointer-events-none';

  const variantStyles = {
    primary:
      'bg-[#171923] text-white hover:bg-[#5577FF] dark:bg-[#5577FF] dark:text-white dark:hover:bg-[#6F8CFF] shadow-sm hover:shadow-[0_12px_28px_-12px_rgba(85,119,255,0.65)]',
    secondary:
      'bg-white/85 dark:bg-[#161B2A]/90 text-[#171923] dark:text-[#EEF0F6] border border-[#171923]/12 dark:border-white/12 hover:border-[#5577FF]/50 hover:text-[#5577FF] dark:hover:text-[#8CA4FF]',
    ghost:
      'text-[#171923] dark:text-[#EEF0F6] hover:text-[#5577FF] dark:hover:text-[#8CA4FF] px-4',
  }[variant];

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 10;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 8;
    setOffset({ x: dx, y: dy });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 24, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          disabled={disabled}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
