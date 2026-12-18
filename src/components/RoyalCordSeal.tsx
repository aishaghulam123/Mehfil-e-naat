import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';

interface RoyalCordSealProps {
  phase: 'closed' | 'opening' | 'open' | 'closing';
  dragProgress: number;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onTapFallback: () => void;
}

export const RoyalCordSeal: React.FC<RoyalCordSealProps> = ({
  phase,
  dragProgress,
  onPointerDown,
  onTapFallback,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const cordWrapRef = useRef<HTMLDivElement>(null);
  const sealGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      if (phase === 'opening') {
        gsap.to(cordWrapRef.current, {
          scaleX: 0.4,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
        });
        gsap.to(sealGroupRef.current, {
          y: 64,
          opacity: 0,
          scale: 0.9,
          duration: 0.45,
          ease: 'power2.in',
        });
      } else if (phase === 'closing') {
        gsap.set(cordWrapRef.current, { scaleX: 1.15, opacity: 0 });
        gsap.set(sealGroupRef.current, { y: 30, opacity: 0, scale: 0.8 });

        const tl = gsap.timeline({ delay: 1.45 });
        tl.to(
          cordWrapRef.current,
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.out',
          },
          0
        ).to(
          sealGroupRef.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: 'back.out(1.3)',
          },
          0.1
        );
      } else if (phase === 'closed') {
        gsap.set([cordWrapRef.current, sealGroupRef.current], {
          opacity: 1,
          scale: 1,
          scaleX: 1,
          y: 0,
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [phase]);

  if (phase === 'open') return null;

  const pullY = phase === 'closed' ? dragProgress * 42 : 0;
  const cordLoosen = phase === 'closed' ? 1 + dragProgress * 0.08 : 1;

  return (
    <div
      ref={rootRef}
      className={`absolute inset-0 z-40 flex items-center justify-center select-none ${
        phase === 'closed' ? '' : 'pointer-events-none'
      }`}
    >
      <div className="relative w-[calc(100%-34px)] sm:w-[calc(100%-74px)] h-[148px] flex items-center justify-center">
        {/* Braided Champagne-Gold Silk Thread */}
        <div
          ref={cordWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 -bottom-3 flex items-center justify-center gap-[5px]"
          style={{
            transform: phase === 'closed' ? `scaleY(${cordLoosen})` : undefined,
          }}
        >
          <BraidedThreadStrand />
          <BraidedThreadStrand reversed />
        </div>

        {/* Interactive Grab Handle: Emerald Wax Seal + Hanging Champagne Silk Tassels */}
        <div
          ref={sealGroupRef}
          role="button"
          tabIndex={0}
          aria-label="Pull braided thread and emerald wax seal to reveal Mehfil-e-Naat invitation"
          onPointerDown={onPointerDown}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onTapFallback();
            }
          }}
          className="group relative z-50 flex flex-col items-center cursor-grab active:cursor-grabbing touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4430] rounded-xl px-3 py-2 translate-y-12 sm:translate-y-14 max-w-full"
        >
          <div
            style={{
              transform: phase === 'closed' ? `translateY(${pullY}px)` : undefined,
            }}
            className="flex flex-col items-center"
          >
            <svg
              width="110"
              height="148"
              viewBox="0 0 110 148"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[82px] h-[110px] sm:w-[98px] sm:h-[132px] drop-shadow-[0_10px_16px_rgba(25,22,15,0.28)] transition-transform duration-200 group-hover:scale-[1.03]"
            >
              <defs>
                <radialGradient id="emeraldWaxBody" cx="38%" cy="34%" r="65%">
                  <stop offset="0%" stopColor="#1b6b50" />
                  <stop offset="45%" stopColor="#0f4c38" />
                  <stop offset="82%" stopColor="#083023" />
                  <stop offset="100%" stopColor="#041e16" />
                </radialGradient>
                <radialGradient id="emeraldWaxInner" cx="42%" cy="38%" r="58%">
                  <stop offset="0%" stopColor="#165a43" />
                  <stop offset="70%" stopColor="#0b3c2b" />
                  <stop offset="100%" stopColor="#05241a" />
                </radialGradient>
                <linearGradient id="goldThread" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8d6b2e" />
                  <stop offset="40%" stopColor="#f5e3b0" />
                  <stop offset="75%" stopColor="#cfa658" />
                  <stop offset="100%" stopColor="#72531c" />
                </linearGradient>
                <linearGradient id="tasselCap" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7a5a22" />
                  <stop offset="45%" stopColor="#fbf0ce" />
                  <stop offset="100%" stopColor="#694b19" />
                </linearGradient>
              </defs>

              <path
                d="M49 74C47 88 45 96 42 106"
                stroke="url(#goldThread)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M61 74C63 88 65 96 68 106"
                stroke="url(#goldThread)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              <rect x="38.5" y="105" width="7" height="6" rx="2" fill="url(#tasselCap)" />
              <path
                d="M39 111L35.5 138M40.8 111L39 140M42.5 111L42.5 141M44.2 111L46 139M45.5 111L48.5 136"
                stroke="#cfb06d"
                strokeWidth="1.25"
                strokeLinecap="round"
              />

              <rect x="64.5" y="105" width="7" height="6" rx="2" fill="url(#tasselCap)" />
              <path
                d="M65 111L62 136M66.8 111L65 139M68.5 111L68.5 141M70.2 111L72 140M71.5 111L75 138"
                stroke="#cfb06d"
                strokeWidth="1.25"
                strokeLinecap="round"
              />

              <path
                d="M55 10C66 10 73 14 79 19C85 24 89 33 88 43C88 53 84 62 77 68C70 74 62 77 54 76C45 76 37 73 31 67C24 61 21 52 21 42C21 32 26 23 33 17C39 12 46 10 55 10Z"
                fill="url(#emeraldWaxBody)"
                stroke="#041e16"
                strokeWidth="1.2"
              />
              <path
                d="M32 23C38 17 47 14 56 14C65 14 73 18 78 24"
                stroke="#43a07d"
                strokeOpacity="0.4"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="55"
                cy="43"
                r="23"
                fill="url(#emeraldWaxInner)"
                stroke="#cfa758"
                strokeOpacity="0.65"
                strokeWidth="1.2"
              />
              <text
                x="55"
                y="47"
                textAnchor="middle"
                fill="#f5e1ae"
                fontSize="12.5"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontWeight="700"
                letterSpacing="1.5"
              >
                H&amp;A
              </text>
            </svg>

            {/* Clean Modern Ivory Stationery Seal Tag */}
            <div className="mt-1 flex flex-col items-center text-center bg-[#faf5ed]/95 border border-[#c69f52]/70 px-4 py-2 sm:px-5 sm:py-2 shadow-[0_10px_24px_rgba(32,26,18,0.16)] backdrop-blur-xs">
              <span className="font-display text-[10px] sm:text-xs font-semibold tracking-[0.24em] text-[#0b4430] uppercase whitespace-nowrap">
                Mehfil-e-Naat
              </span>
              <div className="mt-0.5 flex items-center gap-1.5 text-[#7c5d26]">
                <span className="font-prose italic text-sm sm:text-base tracking-wide">
                  Pull the thread to unseal
                </span>
                <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#0b4430]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BraidedThreadStrand: React.FC<{ reversed?: boolean }> = ({ reversed = false }) => (
  <div
    className="w-[4.5px] sm:w-[5.5px] h-full rounded-full shadow-[0_3px_8px_rgba(30,24,14,0.28)]"
    style={{
      backgroundImage: reversed
        ? 'repeating-linear-gradient(-42deg, #7e5f29 0px, #cfa960 2.5px, #fbf0d0 4.5px, #9e7b3a 7px)'
        : 'repeating-linear-gradient(42deg, #7e5f29 0px, #cfa960 2.5px, #fbf0d0 4.5px, #9e7b3a 7px)',
    }}
  />
);
