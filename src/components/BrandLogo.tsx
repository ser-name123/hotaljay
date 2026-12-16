interface BrandLogoProps {
  variant?: 'horizontal' | 'stacked';
  compact?: boolean;
}

function PalaceArchesSvg({ className = 'w-10 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hjpGold" x1="0" y1="0" x2="72" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F9E7A8" />
          <stop offset="45%" stopColor="#D9B253" />
          <stop offset="100%" stopColor="#A97B22" />
        </linearGradient>
      </defs>
      {/* Left interlocking arch */}
      <path
        d="M12 60V30C12 17 22 11 31 11C40 11 46 18 46 30V51"
        stroke="url(#hjpGold)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Center tall crown arch */}
      <path
        d="M22 55V26C22 12 29 5 36 5C43 5 50 12 50 26V55"
        stroke="url(#hjpGold)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Right interlocking arch */}
      <path
        d="M26 51V30C26 18 32 11 41 11C50 11 60 17 60 30V60"
        stroke="url(#hjpGold)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({ variant = 'horizontal', compact = false }: BrandLogoProps) {
  if (variant === 'stacked') {
    return (
      <div className="inline-flex flex-col items-center select-none">
        <PalaceArchesSvg className="w-16 h-16 drop-shadow-[0_2px_10px_rgba(217,178,83,0.28)]" />
        <div className="flex items-center gap-2.5 mt-1">
          <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#DFC075]" />
          <span className="text-[10px] tracking-[0.38em] text-[#E8CE82] font-medium uppercase">
            Hotel
          </span>
          <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#DFC075]" />
        </div>
        <span className="font-serif text-4xl sm:text-[42px] leading-none tracking-wide text-gold-gradient font-medium mt-0.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
          Jay Palace
        </span>
        <div className="flex items-center gap-2 mt-2">
          <span className="w-6 h-[1px] bg-gradient-to-r from-transparent to-[#C9A24B]" />
          <span className="text-[8.5px] tracking-[0.26em] text-[#DFC075]/90 uppercase">
            Hotel • Restaurant • Resort
          </span>
          <span className="w-6 h-[1px] bg-gradient-to-l from-transparent to-[#C9A24B]" />
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      <PalaceArchesSvg
        className={`shrink-0 drop-shadow-[0_2px_10px_rgba(217,178,83,0.3)] transition-all duration-300 ${
          compact ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-10 h-10 sm:w-12 sm:h-12'
        }`}
      />
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className="w-4 h-[1px] bg-gradient-to-r from-transparent to-[#DFC075]" />
          <span className="text-[8px] sm:text-[9px] tracking-[0.36em] text-[#E8CE82] font-medium uppercase">
            Hotel
          </span>
          <span className="w-4 h-[1px] bg-gradient-to-l from-transparent to-[#DFC075]" />
        </div>
        <span
          className={`font-serif tracking-wide text-gold-gradient font-semibold drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-all duration-300 ${
            compact ? 'text-2xl sm:text-[26px]' : 'text-2xl sm:text-[31px]'
          }`}
        >
          Jay Palace
        </span>
        <span className="text-[7px] sm:text-[8px] tracking-[0.24em] text-[#DFC075]/85 uppercase mt-0.5">
          Hotel • Restaurant • Resort
        </span>
      </div>
    </div>
  );
}
