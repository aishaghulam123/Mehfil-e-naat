import React, { useEffect, useRef, useState } from 'react';

interface SehraCardProps {
  groomName: string;
  subtitle: string;
}

/* Each strand: a length (px) and a sway offset so the veil feels alive, not mechanical */
const STRANDS = [
  { len: 112, delay: 0.0 },
  { len: 132, delay: 0.08 },
  { len: 118, delay: 0.16 },
  { len: 142, delay: 0.24 },
  { len: 124, delay: 0.32 },
  { len: 146, delay: 0.4 },
  { len: 124, delay: 0.48 },
  { len: 142, delay: 0.56 },
  { len: 118, delay: 0.64 },
  { len: 132, delay: 0.72 },
  { len: 112, delay: 0.8 },
];

const PETALS = [
  { left: '8%', delay: 0.2, dur: 7.5, size: 9 },
  { left: '22%', delay: 2.6, dur: 8.5, size: 7 },
  { left: '37%', delay: 1.1, dur: 7.0, size: 10 },
  { left: '52%', delay: 4.2, dur: 9.0, size: 8 },
  { left: '66%', delay: 0.7, dur: 8.0, size: 9 },
  { left: '79%', delay: 3.3, dur: 7.2, size: 7 },
  { left: '92%', delay: 5.0, dur: 8.8, size: 9 },
];

const Jasmine: React.FC<{ y: number }> = ({ y }) => (
  <g>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse
        key={a}
        cx="15"
        cy={y - 3.6}
        rx="2.5"
        ry="3.9"
        transform={`rotate(${a} 15 ${y})`}
        fill="#fffaf0"
        stroke="#e5ca88"
        strokeWidth="0.45"
      />
    ))}
    <circle cx="15" cy={y} r="1.5" fill="#c69f52" />
  </g>
);

const Strand: React.FC<{ len: number }> = ({ len }) => {
  const nodes: React.ReactNode[] = [];
  let y = 11;
  let i = 0;
  while (y < len - 20) {
    if (i % 3 === 1) {
      nodes.push(<circle key={`b${i}`} cx="15" cy={y} r="2.5" fill="#d6b267" stroke="#a37c34" strokeWidth="0.4" />);
    } else if (i % 3 === 2) {
      nodes.push(
        <g key={`l${i}`}>
          <ellipse cx="10.5" cy={y} rx="3.8" ry="1.7" transform={`rotate(-28 10.5 ${y})`} fill="#1c7a56" />
          <ellipse cx="19.5" cy={y} rx="3.8" ry="1.7" transform={`rotate(28 19.5 ${y})`} fill="#16694a" />
          <circle cx="15" cy={y} r="1.6" fill="#e5ca88" />
        </g>
      );
    } else {
      nodes.push(<Jasmine key={`j${i}`} y={y} />);
    }
    y += 15;
    i += 1;
  }
  return (
    <svg viewBox={`0 0 30 ${len}`} width="28" height={len} aria-hidden="true">
      <line x1="15" y1="0" x2="15" y2={len - 14} stroke="#d6b267" strokeWidth="0.9" />
      {nodes}
      {/* pearl drop + gold tassel */}
      <circle cx="15" cy={len - 15} r="3.4" fill="#fffaf0" stroke="#e5ca88" strokeWidth="0.6" />
      <path d={`M15 ${len - 11.5}L11.2 ${len - 1.5}H18.8Z`} fill="#c69f52" />
      <circle cx="15" cy={len - 1.5} r="1.3" fill="#e5ca88" />
    </svg>
  );
};

export const SehraCard: React.FC<SehraCardProps> = ({ groomName, subtitle }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // replay the animation every time the card scrolls into view
        setInView(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`sehra-card relative mt-2 w-full overflow-hidden border border-[#c69f52] shadow-[0_14px_34px_rgba(11,68,48,0.28)] ${inView ? 'is-in' : ''}`}
      style={{ background: 'radial-gradient(120% 90% at 50% 0%, #14684a 0%, #0b4430 55%, #072d20 100%)' }}
    >
      <style>{`
        .sehra-card .rod-shine{background:linear-gradient(100deg,transparent 30%,rgba(255,246,214,.95) 50%,transparent 70%);background-size:220% 100%;background-position:150% 0;}
        .sehra-card.is-in .rod-shine{animation:sehra-shine 3.6s ease-in-out .9s infinite;}
        .sehra-card .drop{opacity:0;transform-origin:50% 0;transform:scaleY(.05);}
        .sehra-card.is-in .drop{animation:sehra-drop 1.1s cubic-bezier(.22,1,.36,1) forwards;}
        .sehra-card .sway{transform-origin:50% 0;}
        .sehra-card.is-in .sway{animation:sehra-sway 3.8s ease-in-out 1.4s infinite alternate;}
        .sehra-card .reveal{opacity:0;transform:translateY(12px);}
        .sehra-card.is-in .reveal{animation:sehra-rise 1s ease-out forwards;}
        .sehra-card .petal{position:absolute;top:-14px;opacity:0;border-radius:60% 0 60% 0;background:#fffaf0;border:1px solid rgba(229,202,136,.9);}
        .sehra-card.is-in .petal{animation:sehra-fall linear infinite;}
        .sehra-card .twinkle{animation:sehra-twinkle 2.6s ease-in-out infinite;}
        @keyframes sehra-drop{0%{opacity:0;transform:scaleY(.05)}60%{opacity:1;transform:scaleY(1.05)}100%{opacity:1;transform:scaleY(1)}}
        @keyframes sehra-sway{from{transform:rotate(-2.4deg)}to{transform:rotate(2.4deg)}}
        @keyframes sehra-rise{to{opacity:1;transform:translateY(0)}}
        @keyframes sehra-shine{0%{background-position:150% 0}60%,100%{background-position:-60% 0}}
        @keyframes sehra-fall{0%{opacity:0;transform:translate(0,0) rotate(0deg)}10%{opacity:.95}80%{opacity:.85}100%{opacity:0;transform:translate(22px,300px) rotate(260deg)}}
        @keyframes sehra-twinkle{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}
        @media (prefers-reduced-motion: reduce){
          .sehra-card .drop,.sehra-card .reveal{opacity:1!important;transform:none!important;animation:none!important}
          .sehra-card .sway,.sehra-card .petal,.sehra-card .rod-shine,.sehra-card .twinkle{animation:none!important}
          .sehra-card .petal{display:none}
        }
      `}</style>

      {/* inner gold keyline */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-[6px] border border-[#e5ca88]/45 z-20" />

      {/* gold rod */}
      <div className="relative z-10 mx-3 mt-4 h-[9px] rounded-full bg-gradient-to-b from-[#f0d995] via-[#c69f52] to-[#8f6a25] shadow-[0_3px_8px_rgba(0,0,0,0.35)] overflow-hidden">
        <div className="rod-shine absolute inset-0" />
      </div>
      <span aria-hidden="true" className="absolute z-10 left-[7px] top-[13px] w-[14px] h-[14px] rotate-45 bg-[#e5ca88] border border-[#8f6a25]" />
      <span aria-hidden="true" className="absolute z-10 right-[7px] top-[13px] w-[14px] h-[14px] rotate-45 bg-[#e5ca88] border border-[#8f6a25]" />

      {/* falling petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {PETALS.map((p, i) => (
          <span
            key={i}
            className="petal"
            style={{ left: p.left, width: p.size, height: p.size, animationDelay: `${p.delay + 1.2}s`, animationDuration: `${p.dur}s` }}
          />
        ))}
      </div>

      {/* hanging flower strands (the sehra) */}
      <div className="relative z-10 mx-3 flex items-start justify-between" style={{ height: 150 }}>
        {STRANDS.map((s, i) => (
          <div key={i} className="drop" style={{ animationDelay: `${s.delay}s` }}>
            <div className="sway" style={{ animationDelay: `${1.4 + (i % 4) * 0.35}s`, animationDuration: `${3.4 + (i % 3) * 0.5}s` }}>
              <Strand len={s.len} />
            </div>
          </div>
        ))}
      </div>

      {/* text beneath the veil */}
      <div className="relative z-10 px-4 pb-6 pt-1 flex flex-col items-center text-center">
        <div className="reveal" style={{ animationDelay: '1.3s' }}>
          <span className="font-script text-[50px] leading-none text-[#f0d995] drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
            Sehra
          </span>
        </div>
        <div className="reveal mt-1 flex items-center gap-2" style={{ animationDelay: '1.55s' }}>
          <span className="w-7 h-px bg-gradient-to-r from-transparent to-[#e5ca88]" />
          <span className="twinkle w-1.5 h-1.5 rotate-45 bg-[#e5ca88]" />
          <span className="font-display text-[10px] font-semibold tracking-[0.26em] text-[#e5ca88] uppercase">of the Groom</span>
          <span className="twinkle w-1.5 h-1.5 rotate-45 bg-[#e5ca88]" style={{ animationDelay: '1.3s' }} />
          <span className="w-7 h-px bg-gradient-to-l from-transparent to-[#e5ca88]" />
        </div>
        <p className="reveal mt-2.5 font-prose italic text-[19px] text-[#faf4e6]" style={{ animationDelay: '1.8s' }}>
          {groomName}
        </p>
        <p className="reveal mt-0.5 font-display text-[9px] font-semibold tracking-[0.26em] text-[#e5ca88]/85 uppercase" style={{ animationDelay: '2s' }}>
          {subtitle}
        </p>
      </div>
    </div>
  );
};
