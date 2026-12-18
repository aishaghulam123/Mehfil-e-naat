import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface BlossomSpec {
  id: number;
  startX: number;
  delay: number;
  duration: number;
  scale: number;
  drift: number;
}

// Delicate floating white baby's breath florets along the outer edges
const BLOSSOMS: BlossomSpec[] = [
  { id: 1, startX: 7, delay: 0, duration: 16, scale: 0.78, drift: 32 },
  { id: 2, startX: 19, delay: 4.2, duration: 19, scale: 0.62, drift: -28 },
  { id: 3, startX: 81, delay: 1.8, duration: 17, scale: 0.72, drift: -34 },
  { id: 4, startX: 92, delay: 6.0, duration: 20, scale: 0.65, drift: 26 },
  { id: 5, startX: 12, delay: 9.2, duration: 18, scale: 0.56, drift: 24 },
  { id: 6, startX: 87, delay: 11.4, duration: 17.5, scale: 0.64, drift: -26 },
];

export const RosePetals: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      BLOSSOMS.forEach((item, idx) => {
        const el = containerRef.current?.querySelector(`[data-petal="${item.id}"]`);
        if (!el) return;

        gsap.set(el, {
          xPercent: 0,
          y: -30,
          rotation: idx * 40,
          opacity: 0,
        });

        const tl = gsap.timeline({ repeat: -1, delay: item.delay });
        tl.to(el, {
          opacity: 0.75,
          duration: 2.2,
          ease: 'sine.out',
        })
          .to(
            el,
            {
              y: window.innerHeight + 70,
              x: `+=${item.drift}`,
              rotation: `+=${120 + idx * 20}`,
              duration: item.duration,
              ease: 'none',
            },
            0
          )
          .to(
            el,
            {
              opacity: 0,
              duration: 2.6,
              ease: 'sine.in',
            },
            item.duration - 2.6
          );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-[2]"
    >
      {BLOSSOMS.map((item) => (
        <div
          key={item.id}
          data-petal={item.id}
          className="absolute top-0 will-change-transform"
          style={{
            left: `${item.startX}%`,
            transform: `scale(${item.scale})`,
          }}
        >
          {/* Delicate 5-petal white baby's breath floret */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_2px_4px_rgba(40,35,25,0.18)]"
          >
            <circle cx="12" cy="6.5" r="3.4" fill="#fffdf9" />
            <circle cx="17.2" cy="10.3" r="3.4" fill="#faf6ee" />
            <circle cx="15.2" cy="16.4" r="3.4" fill="#fffdf9" />
            <circle cx="8.8" cy="16.4" r="3.4" fill="#faf6ee" />
            <circle cx="6.8" cy="10.3" r="3.4" fill="#fffdf9" />
            <circle cx="12" cy="12" r="2.2" fill="#e6cf8b" />
          </svg>
        </div>
      ))}
    </div>
  );
};
