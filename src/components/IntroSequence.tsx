import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface IntroSequenceProps {
  onComplete: () => void;
}

const PHRASE_ONE = 'A night of Naat and Durood...';
const PHRASE_TWO = '...to bless a new beginning.';

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const phraseOneRef = useRef<HTMLDivElement>(null);
  const phraseTwoRef = useRef<HTMLDivElement>(null);
  const ornamentRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const timer = window.setTimeout(finish, 900);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const wordsOne = phraseOneRef.current?.querySelectorAll('.intro-word') ?? [];
      const wordsTwo = phraseTwoRef.current?.querySelectorAll('.intro-word') ?? [];

      gsap.set(wordsOne, { opacity: 0, y: 14 });
      gsap.set(wordsTwo, { opacity: 0, y: 14 });
      gsap.set(ornamentRef.current, { opacity: 0, scaleX: 0.25 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // 1. "A night of Naat and Durood..." enters smoothly and remains on screen
      tl.to(
        wordsOne,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
        },
        0.1
      )
        // 2. Subtle emerald-gold divider draws between phrases
        .to(
          ornamentRef.current,
          {
            opacity: 0.85,
            scaleX: 1,
            duration: 0.42,
          },
          0.42
        )
        // 3. "...to bless a new beginning." enters right underneath on the SAME screen
        .to(
          wordsTwo,
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.08,
          },
          0.62
        )
        // 4. Hold both phrases together ~1.5s, then transition cleanly to the closed scroll
        .call(finish, undefined, 2.55)
        .to(
          rootRef.current,
          {
            opacity: 0,
            y: -10,
            duration: 0.5,
            ease: 'power2.inOut',
          },
          2.55
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-30 flex items-center justify-center px-6 pointer-events-none"
    >
      <div className="relative flex flex-col items-center text-center max-w-2xl py-8 px-6 bg-[#faf5ed]/70 backdrop-blur-[2px] border border-[#c69f52]/30 shadow-[0_20px_50px_rgba(32,26,18,0.08)]">
        {/* Phrase 1: Deep Emerald Ink */}
        <div
          ref={phraseOneRef}
          className="font-prose italic text-[28px] sm:text-5xl md:text-[3.1rem] tracking-[0.02em] text-[#0d3e2b] leading-tight"
        >
          {PHRASE_ONE.split(' ').map((word, idx) => (
            <span key={idx} className="intro-word inline-block mr-[0.26em] last:mr-0">
              {word}
            </span>
          ))}
        </div>

        {/* Fine gold separator */}
        <div ref={ornamentRef} className="my-3.5 sm:my-4 flex items-center gap-3 w-36 sm:w-48">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#b88f42]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#0e4631]" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#b88f42]" />
        </div>

        {/* Phrase 2: Warm Burnished Gold-Olive on SAME screen */}
        <div
          ref={phraseTwoRef}
          className="font-script text-[36px] sm:text-[56px] md:text-[62px] text-[#9b7430] leading-tight"
        >
          {PHRASE_TWO.split(' ').map((word, idx) => (
            <span key={idx} className="intro-word inline-block mr-[0.22em] last:mr-0">
              {word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
