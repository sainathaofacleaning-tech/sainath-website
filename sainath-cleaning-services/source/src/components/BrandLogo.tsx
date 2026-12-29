interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const isDarkBg = variant === 'dark';
  const dim = size === 'sm' ? 40 : 44;

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="48"
          height="48"
          rx="12"
          fill={isDarkBg ? '#FFFFFF' : '#102C50'}
          fillOpacity={isDarkBg ? 0.1 : 1}
        />
        <path
          d="M10 23L24 12L38 23V37C38 38.1046 37.1046 39 36 39H12C10.8954 39 10 38.1046 10 37V23Z"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M16 29C16 27.3431 17.3431 26 19 26H29C30.6569 26 32 27.3431 32 29V33H16V29Z"
          fill="#FFFFFF"
        />
        <path
          d="M14 31C14 29.8954 14.8954 29 16 29V34H32V29C33.1046 29 34 29.8954 34 31V35H14V31Z"
          fill="#D6A43A"
        />
        <path
          d="M33 13L34.2 15.8L37 17L34.2 18.2L33 21L31.8 18.2L29 17L31.8 15.8L33 13Z"
          fill="#D6A43A"
        />
        {!isDarkBg && (
          <path d="M17 19L21 23" stroke="#D6A43A" strokeWidth="2" strokeLinecap="round" />
        )}
      </svg>
      <span className="flex flex-col text-left leading-none">
        <span
          className={`font-headline text-[20px] font-bold tracking-tight whitespace-nowrap ${
            isDarkBg ? 'text-on-deep-navy' : 'text-deep-navy'
          }`}
        >
          SAINATH
        </span>
        <span
          className={`font-label text-[11px] font-semibold tracking-[0.09em] uppercase whitespace-nowrap mt-0.5 ${
            isDarkBg ? 'text-premium-gold' : 'text-light-on-surface-variant'
          }`}
        >
          Cleaning Services
        </span>
      </span>
    </span>
  );
}
