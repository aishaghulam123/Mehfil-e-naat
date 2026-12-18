import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { RoyalDateReveal } from './RoyalDateReveal';
import { VenueSection } from './VenueSection';
import { ProgrammeSection } from './ProgrammeSection';
import { WeddingCountdown } from './WeddingCountdown';

interface InvitationContentProps {
  isOpen: boolean;
  firstScreenHeight: number;
  resetToken: number;
  onRequestClose: () => void;
}

export const InvitationContent: React.FC<InvitationContentProps> = ({
  isOpen,
  firstScreenHeight,
  resetToken,
  onRequestClose,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const groomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || !contentRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const topItems = contentRef.current?.querySelectorAll('.reveal-opening') ?? [];

      gsap.set(topItems, { opacity: 0, y: 10 });
      gsap.set(groomRef.current, { opacity: 0, y: 12 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.to(topItems, {
        opacity: 1,
        y: 0,
        duration: 0.48,
        stagger: 0.06,
        delay: 0.18,
      })
        .to(
          groomRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
          },
          0.32
        );
    }, contentRef);

    return () => ctx.revert();
  }, [isOpen, resetToken]);

  return (
    <div
      ref={contentRef}
      className="relative z-10 flex flex-col items-center text-center text-[#113829] w-full max-w-full"
    >
      {/* SECTION 1: Modern Ivory & Emerald Mughal Arch First Screen (100% Visible Without Scrolling) */}
      <section
        style={{ minHeight: `${Math.max(360, firstScreenHeight)}px` }}
        className="relative w-full flex flex-col items-center justify-center pt-[76px] sm:pt-[98px] pb-5 px-5 sm:px-9 overflow-hidden"
      >
        {/* Top Scalloped Deep Emerald & Gold Mughal Arch Band + Baby's Breath Florals */}
        <div aria-hidden="true" className="pointer-events-none absolute top-0 inset-x-0 z-0">
          <svg
            viewBox="0 0 460 175"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-[118px] sm:h-[148px]"
          >
            <defs>
              <linearGradient id="emeraldArchFill" x1="0" y1="0" x2="0" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#083b29" />
                <stop offset="100%" stopColor="#0f5139" />
              </linearGradient>
            </defs>
            {/* Outer cream-ivory corners frame the emerald Mughal arch band */}
            <path
              d="M0 95C32 76 72 64 114 48C156 32 198 14 230 4C262 14 304 32 346 48C388 64 428 76 460 95V154C435 128 408 106 378 92C350 79 322 76 296 64C272 52 248 27 230 16C212 27 188 52 164 64C138 76 110 79 82 92C52 106 25 128 0 154V95Z"
              fill="url(#emeraldArchFill)"
            />
            <path
              d="M0 95C32 76 72 64 114 48C156 32 198 14 230 4C262 14 304 32 346 48C388 64 428 76 460 95"
              stroke="#d6b267"
              strokeWidth="1.4"
              strokeOpacity="0.85"
            />
            <path
              d="M0 154C25 128 52 106 82 92C110 79 138 76 164 64C188 52 212 27 230 16C248 27 272 52 296 64C322 76 350 79 378 92C408 106 435 128 460 154"
              stroke="#d6b267"
              strokeWidth="2.1"
            />
            <path
              d="M0 162C27 135 54 113 84 99C112 86 140 83 166 71C190 59 213 35 230 24C247 35 270 59 294 71C320 83 348 86 376 99C406 113 433 135 460 162"
              stroke="#c69f52"
              strokeWidth="0.9"
              strokeOpacity="0.7"
            />
            {/* Delicate gold floral vine accents inside emerald band */}
            <circle cx="176" cy="40" r="2.2" fill="#e5ca88" fillOpacity="0.85" />
            <circle cx="284" cy="40" r="2.2" fill="#e5ca88" fillOpacity="0.85" />
            <circle cx="122" cy="64" r="2" fill="#e5ca88" fillOpacity="0.75" />
            <circle cx="338" cy="64" r="2" fill="#e5ca88" fillOpacity="0.75" />
          </svg>

          {/* Top Left & Right Watercolor White Roses + Baby's Breath Sprigs on Ivory Corners */}
          <img
            src="/src/assets/images/walima_babysbreath_florals_1796915505676.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="absolute -top-5 -left-5 w-28 sm:w-36 opacity-90 mix-blend-multiply"
          />
          <img
            src="/src/assets/images/walima_babysbreath_florals_1796915505676.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="absolute -top-5 -right-5 w-28 sm:w-36 -scale-x-100 opacity-90 mix-blend-multiply"
          />
        </div>

        {/* Bismillah & Host Header nestled cleanly inside the Mughal Arch opening */}
        <div className="relative z-10 reveal-opening flex flex-col items-center">
          <span
            dir="rtl"
            lang="ar"
            className="font-prose text-[20px] sm:text-[24px] font-semibold tracking-wide text-[#9b7430]"
          >
            {weddingConfig.bismillahArabic}
          </span>
        </div>

        {/* Modern Editorial Host Line */}
        <p className="relative z-10 reveal-opening mt-2.5 sm:mt-3 font-prose text-[14px] sm:text-[16px] leading-snug text-[#465a4f] max-w-[330px]">
          {weddingConfig.familyLine}
        </p>

        {/* Groom Name in Flowing Calligraphy */}
        <div className="relative z-10 my-5 sm:my-6 flex flex-col items-center justify-center">
          <div ref={groomRef} className="flex flex-col items-center">
            <span className="font-script text-[46px] sm:text-[62px] text-[#0b4430] leading-[0.95]">
              {weddingConfig.groomName}
            </span>
          </div>
        </div>

        {/* Gentle Swipe Guidance */}
        <div className="relative z-10 reveal-opening mt-3 sm:mt-5 flex flex-col items-center gap-0.5 text-[#7c5d26]">
          <span className="font-prose italic text-[13px] sm:text-sm tracking-wide">
            Swipe gently for Mehfil details
          </span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#0b4430]" />
        </div>
      </section>

      <div className="w-full px-5 sm:px-9 flex flex-col items-center">
        <ModernDivider className="my-3" />

        {/* SECTION 2: Ayat-e-Durood */}
        <div className="w-full max-w-[320px] mx-auto py-4 flex flex-col items-center">
          <p className="font-display text-[11px] font-semibold tracking-[0.22em] text-[#9b7430] uppercase mb-2.5">
            Ayat-e-Durood
          </p>
          <p className="font-prose italic text-[16px] sm:text-[18px] leading-relaxed text-[#384c41] max-w-[310px]">
            “{weddingConfig.openingMessage}”
          </p>
          <p className="mt-1.5 font-display text-[10px] tracking-[0.18em] text-[#9b7430] uppercase">
            Surah Al-Ahzab · 33:56
          </p>
        </div>

        <ModernDivider className="my-4" />

        {/* SECTION 3: Interactive Mughal Doors Date & Time Reveal */}
        <div className="w-full py-4">
          <RoyalDateReveal
            title={weddingConfig.dateRevealTitle}
            instruction={weddingConfig.dateRevealInstruction}
            weddingDate={weddingConfig.weddingDateDisplay}
            weddingDay={weddingConfig.weddingDay}
          />
        </div>

        <ModernDivider className="my-5" />

        {/* SECTION 3B: Programme of the Evening */}
        <div className="w-full py-3">
          <ProgrammeSection
            title={weddingConfig.programmeTitle}
            items={weddingConfig.programme}
            groomName={weddingConfig.groomName}
          />
        </div>

        <ModernDivider className="my-5" />

        {/* SECTION 4: Modern Venue Pavilion with Location Map & Google Maps Link */}
        <div className="w-full py-3">
          <VenueSection
            venueName={weddingConfig.venueName}
            venueLandmark={weddingConfig.venueLandmark}
            venueAddress={weddingConfig.venueAddress}
            googleMapsUrl={weddingConfig.googleMapsUrl}
            venueLabel={weddingConfig.venueLabel}
          />
        </div>

        <ModernDivider className="my-5" />

        {/* SECTION 5: Modern Arch Countdown */}
        <div className="w-full py-3">
          <WeddingCountdown targetIsoDate={weddingConfig.targetIsoDate} />
        </div>

        <ModernDivider className="my-5" />

        {/* SECTION 6: Botanical Baby's Breath Bouquet Closing & Manual Seal/Close Button */}
        <div className="w-full max-w-[330px] pt-1 pb-12 flex flex-col items-center">
          <img
            src="/src/assets/images/walima_babysbreath_florals_1796915505676.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-28 h-28 sm:w-32 sm:h-32 object-contain mix-blend-multiply opacity-90 -my-2"
          />

          <h2 className="mt-2 font-display text-base sm:text-lg font-semibold tracking-[0.16em] text-[#0b4430] uppercase leading-relaxed text-balance">
            {weddingConfig.closingHeadline}
          </h2>

          <p className="mt-2.5 font-prose italic text-[15px] sm:text-[17px] leading-relaxed text-[#465a4f]">
            {weddingConfig.closingMessage}
          </p>

          <div className="mt-4 flex items-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#c69f52]" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#c69f52]" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#c69f52]" />
          </div>

          {/* Manual Close & Seal Scroll Button */}
          <button
            type="button"
            onClick={onRequestClose}
            className="mt-6 group relative inline-flex items-center gap-2.5 px-6 py-2.5 bg-[#0b4430] hover:bg-[#115940] border border-[#c69f52]/80 text-[#faf4e6] transition-all duration-200 cursor-pointer shadow-[0_8px_20px_rgba(11,68,48,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4430]"
          >
            <span className="w-1.5 h-1.5 rotate-45 bg-[#e5ca88] group-hover:scale-110 transition-transform" />
            <span className="font-display text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap">
              Seal &amp; Close Scroll
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#e5ca88] group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ModernDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`flex items-center justify-center gap-3 w-36 sm:w-48 ${className}`}
  >
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c69f52]/55 to-[#c69f52]" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#0b4430]" />
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c69f52]/55 to-[#c69f52]" />
  </div>
);
