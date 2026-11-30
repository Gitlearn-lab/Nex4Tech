import { useId } from 'react';

interface LogoMarkProps {
  className?: string;
  /** "color" for light backgrounds, "white" for dark backgrounds. */
  variant?: 'color' | 'white';
  title?: string;
}

/** The Nex4Tech "N" symbol: a hexagonal shield, network nodes and a connected N. */
export function LogoMark({ className = 'h-10 w-10', variant = 'color', title }: LogoMarkProps) {
  const id = useId().replace(/:/g, '');
  const dark = variant === 'color' ? '#0B2D5C' : '#07182E';
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={`g${id}`} x1="20" y1="44" x2="44" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#007BFF" />
          <stop offset="1" stopColor="#00C6F0" />
        </linearGradient>
      </defs>
      {variant === 'color' ? (
        <path d="M32 3 57 17.5v29L32 61 7 46.5v-29Z" fill="#0B2D5C" />
      ) : (
        <path d="M32 3 57 17.5v29L32 61 7 46.5v-29Z" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      )}
      <path d="M32 8.5 52.5 20.3v23.4L32 55.5 11.5 43.7V20.3Z" fill="none" stroke="#00C6F0" strokeOpacity=".4" strokeWidth="1" />
      <path d="M20 44V20" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M20 20l24 24" stroke={`url(#g${id})`} strokeWidth="6" strokeLinecap="round" />
      <path d="M44 44V20" stroke="#00C6F0" strokeWidth="6" strokeLinecap="round" />
      <circle cx="20" cy="20" r="3.6" fill="#00C6F0" stroke={dark} strokeWidth="1.5" />
      <circle cx="44" cy="44" r="3.6" fill="#fff" stroke={dark} strokeWidth="1.5" />
      <circle cx="32" cy="3.5" r="2" fill="#00C6F0" />
      <circle cx="32" cy="60.5" r="2" fill="#00C6F0" />
    </svg>
  );
}

/** Horizontal logo: symbol + wordmark + descriptor. */
export function Logo({ variant = 'color', compact = false }: { variant?: 'color' | 'white'; compact?: boolean }) {
  const white = variant === 'white';
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark variant={variant} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-['Inter'] text-[1.15rem] font-extrabold tracking-wide ${white ? 'text-white' : 'text-navy'}`}>
          NEX<span className={white ? 'text-brand-cyan' : 'text-brand-blue'}>4</span>TECH
          <span className="ml-1.5 font-medium">SOLUTION</span>
        </span>
        {!compact && (
          <span className={`mt-1 font-['Inter'] text-[0.6rem] font-semibold tracking-[0.16em] ${white ? 'text-brand-silver' : 'text-slate-500'}`}>
            AI, CYBERSECURITY &amp; IT SOLUTIONS
          </span>
        )}
      </span>
    </span>
  );
}
