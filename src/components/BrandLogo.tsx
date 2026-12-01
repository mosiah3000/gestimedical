import React from 'react';

interface BrandLogoProps {
  variant?: 'default' | 'light' | 'icon';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'default',
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Official-inspired tilted capsule + check/book vector emblem */}
      <div className="relative flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 56 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-9 h-10 md:w-10 md:h-11 drop-shadow-sm"
          aria-hidden="true"
        >
          <g transform="rotate(10 28 32)">
            {/* Outer capsule stroke */}
            <rect
              x="12"
              y="5"
              width="32"
              height="54"
              rx="16"
              stroke={isLight ? '#FFFFFF' : '#0369a1'}
              strokeWidth="4.2"
            />
            {/* Inner bottom liquid curve */}
            <path
              d="M17 37C17 44.5 21.8 52 28 52C34.2 52 39 44.5 39 37"
              stroke={isLight ? '#7dd3fc' : '#18b6f6'}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            {/* Check / open medical book wing inside capsule */}
            <path
              d="M16 28L26.5 35.5L43 24"
              stroke={isLight ? '#38bdf8' : '#18b6f6'}
              strokeWidth="4.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17 31.5L26.5 38.5L41.5 28"
              stroke={isLight ? '#FFFFFF' : '#0369a1'}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {variant !== 'icon' ? (
        <div className="flex flex-col leading-none">
          <span className="font-display text-xl md:text-2xl font-extrabold tracking-tight italic">
            <span className={isLight ? 'text-white' : 'text-gesti-800'}>Gesti</span>
            <span className={isLight ? 'text-sky-300' : 'text-gesti-cyan'}>Medical</span>
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.18em] mt-0.5 ${
              isLight ? 'text-sky-200/90' : 'text-slate-500'
            }`}
          >
            Salud &amp; Logística
          </span>
        </div>
      ) : null}
    </div>
  );
};
