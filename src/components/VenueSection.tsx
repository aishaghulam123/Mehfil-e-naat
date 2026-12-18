import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';

interface VenueSectionProps {
  venueName: string;
  venueLandmark: string;
  venueAddress: string;
  googleMapsUrl: string;
  venueLabel: string;
}

export const VenueSection: React.FC<VenueSectionProps> = ({
  venueName,
  venueLandmark,
  venueAddress,
  googleMapsUrl,
  venueLabel,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${venueName}, ${venueAddress}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full max-w-[360px] mx-auto space-y-5">
      {/* Modern Ivory & Emerald Venue Card */}
      <div className="relative bg-[#fcf8f2] border border-[#c69f52]/70 shadow-[0_10px_28px_rgba(32,26,18,0.09)] overflow-hidden">
        {/* Minimalist Sage & Gold Illustrated Location Map */}
        <div className="relative h-[108px] sm:h-[118px] w-full bg-[#efe7da] border-b border-[#c69f52]/40 overflow-hidden flex items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 360 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full opacity-75"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M0 34H360M0 78H360M65 0V120M180 0V120M285 0V120"
              stroke="#b79652"
              strokeOpacity="0.25"
              strokeWidth="0.9"
            />
            <path
              d="M-10 98C70 84 125 56 180 56C235 56 290 36 370 22"
              stroke="#0b4430"
              strokeOpacity="0.24"
              strokeWidth="2.4"
            />
            <path
              d="M40 120C95 92 145 72 180 56C222 36 250 18 295 0"
              stroke="#c69f52"
              strokeOpacity="0.5"
              strokeWidth="1.3"
              strokeDasharray="4 4"
            />
            <circle cx="315" cy="88" r="14" stroke="#b79652" strokeOpacity="0.35" strokeWidth="0.8" />
            <path
              d="M315 70V106M297 88H333"
              stroke="#b79652"
              strokeOpacity="0.35"
              strokeWidth="0.8"
            />
          </svg>

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-[#0b4430] border border-[#e5ca88] flex items-center justify-center shadow-[0_6px_16px_rgba(11,68,48,0.28)]">
              <MapPin className="w-4.5 h-4.5 text-[#faf4e6]" />
            </div>
            <span className="mt-1.5 font-display text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] text-[#0b4430] uppercase bg-[#fcf8f2]/92 px-2.5 py-0.5 border border-[#c69f52]/55">
              {venueLandmark}
            </span>
          </div>
        </div>

        {/* Venue Details & Google Maps Actions */}
        <div className="relative z-10 px-4 py-4 sm:px-5 sm:py-5 text-center">
          <p className="font-display text-[10px] font-semibold tracking-[0.24em] text-[#9b7430] uppercase">
            {venueLabel}
          </p>
          <h3 className="mt-1.5 font-display text-[17px] sm:text-[19px] font-semibold tracking-[0.04em] text-[#0b4430] leading-snug">
            {venueName}
          </h3>
          <p className="mt-1.5 font-prose text-[15px] sm:text-base text-[#465a4f] leading-snug max-w-[280px] mx-auto">
            {venueAddress}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0b4430] hover:bg-[#115940] text-[#faf4e6] font-display text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#e5ca88]" />
              <span>Google Maps</span>
              <ExternalLink className="w-3 h-3 text-[#e5ca88]/90" />
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#f4ece0] hover:bg-[#ebe0cf] border border-[#c69f52]/65 text-[#0b4430] font-display text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0b4430]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#9b7430]" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
