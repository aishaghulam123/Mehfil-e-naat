import React from 'react';
import { SehraCard } from './SehraCard';

interface ProgrammeItem {
  time: string;
  title: string;
  note: string;
  kind?: 'sehra';
}

interface ProgrammeSectionProps {
  title: string;
  items: ProgrammeItem[];
  groomName: string;
}

export const ProgrammeSection: React.FC<ProgrammeSectionProps> = ({ title, items, groomName }) => {
  return (
    <section className="w-full max-w-[330px] mx-auto flex flex-col items-center text-center">
      <p className="font-display text-[11px] font-semibold tracking-[0.22em] text-[#9b7430] uppercase">
        {title}
      </p>

      <ol className="relative mt-5 w-full text-left">
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#c69f52]/20 via-[#c69f52] to-[#c69f52]/20"
        />
        {items.map((item) => (
          <li key={item.title} className="relative pl-8 pb-6 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1.5 w-[15px] h-[15px] rotate-45 bg-[#0b4430] border border-[#c69f52]"
            />
            {item.kind !== 'sehra' && (
              <p className="font-display text-[11px] font-semibold tracking-[0.2em] text-[#9b7430] uppercase">
                {item.time}
              </p>
            )}
            {item.kind === 'sehra' ? (
              <SehraCard groomName={groomName} subtitle={item.time} />
            ) : (
              <>
                <h3 className="mt-0.5 font-display text-[17px] sm:text-[19px] font-semibold tracking-[0.04em] text-[#0b4430] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-prose italic text-[14px] sm:text-[15px] text-[#465a4f] leading-snug">
                  {item.note}
                </p>
              </>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
};
