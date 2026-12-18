import React, { useEffect, useState } from 'react';

interface WeddingCountdownProps {
  targetIsoDate: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, arrived: false };
}

export const WeddingCountdown: React.FC<WeddingCountdownProps> = ({ targetIsoDate }) => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeRemaining(targetIsoDate)
  );

  useEffect(() => {
    setRemaining(computeRemaining(targetIsoDate));
    const timer = window.setInterval(() => {
      setRemaining(computeRemaining(targetIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetIsoDate]);

  const pad = (val: number) => String(val).padStart(2, '0');

  return (
    <div className="w-full max-w-[390px] mx-auto">
      <p className="font-prose italic text-[15px] sm:text-base text-[#465a4f] mb-3">
        Counting the moments until the blessed Mehfil-e-Naat
      </p>

      {remaining.arrived ? (
        <div className="relative bg-[#fcf8f2] border border-[#c69f52]/75 py-5 px-4 shadow-sm">
          <p className="font-display text-lg sm:text-xl font-semibold tracking-[0.18em] text-[#0b4430] uppercase">
            The Blessed Day Has Arrived
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
          <RoyalArchPlaque value={String(remaining.days)} label="Days" />
          <RoyalArchPlaque value={pad(remaining.hours)} label="Hours" />
          <RoyalArchPlaque value={pad(remaining.minutes)} label="Minutes" />
          <RoyalArchPlaque value={pad(remaining.seconds)} label="Seconds" />
        </div>
      )}
    </div>
  );
};

interface RoyalArchPlaqueProps {
  value: string;
  label: string;
}

const RoyalArchPlaque: React.FC<RoyalArchPlaqueProps> = ({ value, label }) => (
  <div className="relative flex flex-col items-center justify-end pt-5 pb-2.5 px-1 sm:pt-6 sm:pb-3.5 bg-[#fcf8f2] border border-[#c69f52]/65 shadow-[0_6px_16px_rgba(32,26,18,0.06)] overflow-hidden">
    <svg
      aria-hidden="true"
      viewBox="0 0 80 96"
      fill="none"
      className="pointer-events-none absolute inset-1 w-[calc(100%-8px)] h-[calc(100%-8px)] opacity-75"
      preserveAspectRatio="none"
    >
      <path
        d="M4 92V28C4 14 24 6 40 2C56 6 76 14 76 28V92H4Z"
        stroke="#c69f52"
        strokeWidth="1"
      />
      <path d="M40 5L42.5 9L40 13L37.5 9L40 5Z" fill="#0b4430" />
    </svg>

    <span className="relative z-10 font-display tabular-nums text-[21px] sm:text-[26px] font-semibold leading-none tracking-[0.02em] text-[#0b4430]">
      {value}
    </span>

    <span className="relative z-10 mt-2 w-6 sm:w-7 h-px bg-gradient-to-r from-transparent via-[#c69f52] to-transparent" />

    <span className="relative z-10 mt-1.5 font-prose italic text-[10px] sm:text-xs font-medium tracking-[0.04em] sm:tracking-[0.08em] uppercase text-[#7a5d29]">
      {label}
    </span>
  </div>
);
