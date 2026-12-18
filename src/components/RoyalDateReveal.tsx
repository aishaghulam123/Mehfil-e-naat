import React, { useState } from 'react';

interface RoyalDateRevealProps {
  title: string;
  instruction: string;
  weddingDate: string;
  weddingDay: string;
}

export const RoyalDateReveal: React.FC<RoyalDateRevealProps> = ({
  title,
  instruction,
  weddingDate,
  weddingDay,
}) => {
  const [isUnveiled, setIsUnveiled] = useState(false);

  return (
    <div className="w-full max-w-[340px] mx-auto">
      <p className="font-display text-xs sm:text-[13px] font-semibold tracking-[0.22em] text-[#0b4430] uppercase">
        {title}
      </p>
      <p className="mt-1 font-prose italic text-[15px] sm:text-base text-[#465a4f]">
        {isUnveiled ? 'With gratitude, we await your gracious presence' : instruction}
      </p>

      {/* Interactive Modern Emerald & Ivory Mughal Doors */}
      <button
        type="button"
        onClick={() => setIsUnveiled((prev) => !prev)}
        aria-expanded={isUnveiled}
        aria-label={isUnveiled ? 'Close doors' : 'Open doors to reveal Mehfil-e-Naat date and time'}
        className="group relative mt-3.5 w-full h-[142px] sm:h-[154px] mx-auto block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4430]"
        style={{ perspective: '1000px' }}
      >
        <div className="relative w-full h-full bg-[#fcf8f2] border border-[#c69f52]/80 shadow-[inset_0_2px_12px_rgba(11,68,48,0.06),0_10px_24px_rgba(32,26,18,0.1)] overflow-hidden">
          {/* Luminous Ivory Sanctuary Revealing Date & Time */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
            <span className="font-display text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9b7430]">
              Save the Date
            </span>
            <span className="mt-1.5 font-display text-xl sm:text-[24px] font-semibold tracking-[0.06em] text-[#0b4430]">
              {weddingDate}
            </span>
            <div className="mt-1.5 flex items-center gap-2 text-[#465a4f]">
              <span className="w-5 h-px bg-[#c69f52]" />
              <span className="font-prose italic text-[15px] sm:text-base tracking-wide font-medium">
                {weddingDay}
              </span>
              <span className="w-5 h-px bg-[#c69f52]" />
            </div>
          </div>

          {/* Left Engraved Emerald & Gold Door */}
          <div
            className="absolute top-0 left-0 w-1/2 h-full origin-left transition-transform duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] border-r border-[#c69f52]/60"
            style={{
              transform: isUnveiled ? 'rotateY(-112deg)' : 'rotateY(0deg)',
              backfaceVisibility: 'hidden',
              background:
                'linear-gradient(135deg, #0e4a35 0%, #0a3828 65%, #07291d 100%)',
            }}
          >
            <DoorLatticePanel side="left" />
          </div>

          {/* Right Engraved Emerald & Gold Door */}
          <div
            className="absolute top-0 right-0 w-1/2 h-full origin-right transition-transform duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] border-l border-[#c69f52]/60"
            style={{
              transform: isUnveiled ? 'rotateY(112deg)' : 'rotateY(0deg)',
              backfaceVisibility: 'hidden',
              background:
                'linear-gradient(225deg, #0e4a35 0%, #0a3828 65%, #07291d 100%)',
            }}
          >
            <DoorLatticePanel side="right" />
          </div>

          {/* Center Modern Gold Diamond Clasp */}
          <div
            className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-400 ${
              isUnveiled ? 'opacity-0 scale-75' : 'opacity-100 scale-100 group-hover:scale-105'
            }`}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rotate-45 bg-gradient-to-br from-[#f6e4b4] via-[#c89d4c] to-[#8d6b2e] p-[2px] shadow-[0_4px_14px_rgba(7,41,29,0.45)]">
              <div className="w-full h-full bg-[#fcf8f2] flex items-center justify-center">
                <span className="-rotate-45 font-display text-[9px] sm:text-[10px] font-bold tracking-widest text-[#0b4430]">
                  OPEN
                </span>
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
};

const DoorLatticePanel: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg
    viewBox="0 0 160 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-full p-1.5 sm:p-2 opacity-90 ${side === 'right' ? '-scale-x-100' : ''}`}
    preserveAspectRatio="none"
  >
    <rect x="3" y="3" width="154" height="144" stroke="#d8b66c" strokeWidth="1.2" strokeOpacity="0.7" />
    <rect x="9" y="9" width="142" height="132" stroke="#f0d99e" strokeWidth="0.7" strokeOpacity="0.45" />
    <path
      d="M20 132V52C20 30 50 18 80 18C110 18 140 30 140 52V132H20Z"
      stroke="#d8b66c"
      strokeWidth="1.1"
      strokeOpacity="0.7"
    />
    <path
      d="M36 60L124 116M124 60L36 116M80 28V126"
      stroke="#d8b66c"
      strokeWidth="0.7"
      strokeOpacity="0.35"
    />
    <circle cx="80" cy="88" r="14" stroke="#f0d99e" strokeWidth="0.9" strokeOpacity="0.55" />
  </svg>
);
