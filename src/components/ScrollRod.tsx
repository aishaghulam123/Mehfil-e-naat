import React from 'react';

interface ScrollRodProps {
  position: 'top' | 'bottom';
  className?: string;
}

export const ScrollRod: React.FC<ScrollRodProps> = ({ position, className = '' }) => {
  return (
    <div
      className={`relative flex items-center justify-center w-full select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Soft warm shadow beneath the sleek champagne-gold rod */}
      <div
        className={`absolute left-[6%] right-[6%] h-3 rounded-full blur-md bg-[#2b2216]/30 ${
          position === 'top' ? 'top-2.5' : 'top-3'
        }`}
      />

      <RodFinial side="left" />

      {/* Sleek Modern Brushed Champagne-Gold Rod */}
      <div className="relative flex-1 h-[15px] sm:h-[20px] scroll-rod-cylinder rounded-[2px] flex items-center justify-between overflow-hidden border-y border-[#8d6e35]/70">
        <div className="relative z-10 flex items-center h-full pl-1.5 sm:pl-3 gap-1">
          <span className="h-[115%] w-[4px] sm:w-[5px] scroll-rod-collar rounded-full border-x border-[#6b501f]/50 shadow-xs" />
        </div>

        <div className="relative z-10 flex items-center h-full pr-1.5 sm:pr-3 gap-1">
          <span className="h-[115%] w-[4px] sm:w-[5px] scroll-rod-collar rounded-full border-x border-[#6b501f]/50 shadow-xs" />
        </div>
      </div>

      <RodFinial side="right" />
    </div>
  );
};

const RodFinial: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  return (
    <div
      className={`relative shrink-0 flex items-center ${
        side === 'left' ? '' : '-scale-x-100'
      }`}
    >
      <svg
        width="48"
        height="34"
        viewBox="0 0 64 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[24px] h-[17px] sm:w-[44px] sm:h-[31px] drop-shadow-[0_4px_6px_rgba(38,29,18,0.28)]"
      >
        <defs>
          <linearGradient id={`finialGrad-${side}`} x1="0" y1="0" x2="0" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7a5e28" />
            <stop offset="22%" stopColor="#cfa960" />
            <stop offset="44%" stopColor="#fbf0d2" />
            <stop offset="68%" stopColor="#c59c4d" />
            <stop offset="100%" stopColor="#694e1d" />
          </linearGradient>
          <linearGradient id={`ringGrad-${side}`} x1="0" y1="2" x2="0" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#694e1d" />
            <stop offset="42%" stopColor="#fcf2d7" />
            <stop offset="75%" stopColor="#b58d42" />
            <stop offset="100%" stopColor="#594115" />
          </linearGradient>
        </defs>

        <path
          d="M4 22C10 19 15 15 19 15C21 15 22 17 24 17V27C22 27 21 29 19 29C15 29 10 25 4 22Z"
          fill={`url(#finialGrad-${side})`}
          stroke="#6b501f"
          strokeWidth="0.8"
        />
        <path
          d="M24 12C31 8 39 10 43 14V30C39 34 31 36 24 32V12Z"
          fill={`url(#finialGrad-${side})`}
          stroke="#6b501f"
          strokeWidth="0.8"
        />
        <rect
          x="44"
          y="7"
          width="5.5"
          height="30"
          rx="2.5"
          fill={`url(#ringGrad-${side})`}
          stroke="#6b501f"
          strokeWidth="0.7"
        />
        <rect
          x="51"
          y="5"
          width="6.5"
          height="34"
          rx="3"
          fill={`url(#ringGrad-${side})`}
          stroke="#6b501f"
          strokeWidth="0.8"
        />
        <rect
          x="58"
          y="9"
          width="6"
          height="26"
          rx="1.5"
          fill={`url(#finialGrad-${side})`}
          stroke="#6b501f"
          strokeWidth="0.7"
        />
      </svg>
    </div>
  );
};
