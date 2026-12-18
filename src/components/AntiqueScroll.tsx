import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollRod } from './ScrollRod';
import { ScrollOrnaments } from './ScrollOrnaments';
import { RoyalCordSeal } from './RoyalCordSeal';
import { InvitationContent } from './InvitationContent';

interface AntiqueScrollProps {
  visible: boolean;
}

type ScrollPhase = 'closed' | 'opening' | 'open' | 'closing';

export const AntiqueScroll: React.FC<AntiqueScrollProps> = ({ visible }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const topRodRef = useRef<HTMLDivElement>(null);
  const bottomRodRef = useRef<HTMLDivElement>(null);
  const paperClipRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);

  // Zero-scrollbar virtual scroll viewport + inner transformed content
  const viewportRef = useRef<HTMLDivElement>(null);
  const innerScrollRef = useRef<HTMLDivElement>(null);
  const currentScrollYRef = useRef(0);
  const targetScrollYRef = useRef(0);
  const scrollRafRef = useRef<number | null>(null);

  const [phase, setPhase] = useState<ScrollPhase>('closed');
  const [dragProgress, setDragProgress] = useState(0);
  const [resetToken, setResetToken] = useState(0);
  const [scrollHeight, setScrollHeight] = useState(620);

  const dragStartYRef = useRef<number | null>(null);
  const dragPointerIdRef = useRef<number | null>(null);
  const maxDragRef = useRef(0);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const CLOSED_HALF_GAP = 62;

  const computeDimensions = useCallback(() => {
    const vh = window.innerHeight;
    const isMobile = window.innerWidth < 640;
    const targetH = isMobile ? Math.min(vh * 0.84, 630) : Math.min(vh * 0.82, 720);
    setScrollHeight(Math.max(430, Math.round(targetH)));
  }, []);

  useEffect(() => {
    computeDimensions();
    window.addEventListener('resize', computeDimensions);
    return () => window.removeEventListener('resize', computeDimensions);
  }, [computeDimensions]);

  const halfHeight = scrollHeight / 2;
  const closedOffset = Math.max(0, halfHeight - CLOSED_HALF_GAP);

  const getMaxScroll = useCallback(() => {
    const vp = viewportRef.current;
    const inner = innerScrollRef.current;
    if (!vp || !inner) return 0;
    return Math.max(0, inner.scrollHeight - vp.clientHeight);
  }, []);

  const applyTransform = useCallback((y: number) => {
    if (innerScrollRef.current) {
      innerScrollRef.current.style.transform = `translate3d(0, ${-y}px, 0)`;
    }
  }, []);

  const startScrollAnimation = useCallback(() => {
    if (scrollRafRef.current !== null) return;

    const tick = () => {
      const maxScroll = getMaxScroll();
      targetScrollYRef.current = Math.max(0, Math.min(maxScroll, targetScrollYRef.current));

      const diff = targetScrollYRef.current - currentScrollYRef.current;
      if (Math.abs(diff) < 0.35) {
        currentScrollYRef.current = targetScrollYRef.current;
        applyTransform(currentScrollYRef.current);
        scrollRafRef.current = null;
        return;
      }

      currentScrollYRef.current += diff * 0.24;
      applyTransform(currentScrollYRef.current);
      scrollRafRef.current = window.requestAnimationFrame(tick);
    };

    scrollRafRef.current = window.requestAnimationFrame(tick);
  }, [applyTransform, getMaxScroll]);

  const resetScrollPositionImmediate = useCallback(() => {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
    currentScrollYRef.current = 0;
    targetScrollYRef.current = 0;
    applyTransform(0);
  }, [applyTransform]);

  // Attach smooth wheel & touch/pointer vertical scrolling inside overflow-hidden viewport
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp || phase !== 'open') return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const maxScroll = getMaxScroll();
      targetScrollYRef.current = Math.max(
        0,
        Math.min(maxScroll, targetScrollYRef.current + e.deltaY)
      );
      startScrollAnimation();
    };

    let touchStartY = 0;
    let lastY = 0;
    let velocity = 0;
    let isTouchActive = false;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      isTouchActive = true;
      touchStartY = e.touches[0].clientY;
      lastY = touchStartY;
      velocity = 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouchActive || e.touches.length !== 1) return;
      const clientY = e.touches[0].clientY;
      const delta = lastY - clientY;
      lastY = clientY;

      if (Math.abs(clientY - touchStartY) > 4) {
        e.preventDefault();
      }

      velocity = delta;
      const maxScroll = getMaxScroll();
      targetScrollYRef.current = Math.max(0, Math.min(maxScroll, targetScrollYRef.current + delta));
      currentScrollYRef.current = targetScrollYRef.current;
      applyTransform(currentScrollYRef.current);
    };

    const handleTouchEnd = () => {
      if (!isTouchActive) return;
      isTouchActive = false;
      if (Math.abs(velocity) > 1.5) {
        const maxScroll = getMaxScroll();
        targetScrollYRef.current = Math.max(
          0,
          Math.min(maxScroll, targetScrollYRef.current + velocity * 7)
        );
        startScrollAnimation();
      }
    };

    // Also support mouse drag scrolling inside the paper for desktop/emulator convenience
    let mouseDown = false;
    let mouseLastY = 0;
    let mouseMoved = false;

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      mouseDown = true;
      mouseLastY = e.clientY;
      mouseMoved = false;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!mouseDown || e.pointerType !== 'mouse') return;
      const delta = mouseLastY - e.clientY;
      if (Math.abs(delta) > 3) mouseMoved = true;
      if (!mouseMoved) return;
      mouseLastY = e.clientY;
      const maxScroll = getMaxScroll();
      targetScrollYRef.current = Math.max(0, Math.min(maxScroll, targetScrollYRef.current + delta));
      currentScrollYRef.current = targetScrollYRef.current;
      applyTransform(currentScrollYRef.current);
    };

    const handlePointerUp = () => {
      mouseDown = false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        const step = e.key === 'PageDown' ? 280 : 80;
        const maxScroll = getMaxScroll();
        targetScrollYRef.current = Math.min(maxScroll, targetScrollYRef.current + step);
        startScrollAnimation();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        const step = e.key === 'PageUp' ? 280 : 80;
        targetScrollYRef.current = Math.max(0, targetScrollYRef.current - step);
        startScrollAnimation();
      }
    };

    vp.addEventListener('wheel', handleWheel, { passive: false });
    vp.addEventListener('touchstart', handleTouchStart, { passive: true });
    vp.addEventListener('touchmove', handleTouchMove, { passive: false });
    vp.addEventListener('touchend', handleTouchEnd, { passive: true });
    vp.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      vp.removeEventListener('wheel', handleWheel);
      vp.removeEventListener('touchstart', handleTouchStart);
      vp.removeEventListener('touchmove', handleTouchMove);
      vp.removeEventListener('touchend', handleTouchEnd);
      vp.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [phase, getMaxScroll, startScrollAnimation, applyTransform]);

  // Clamp scroll offset if viewport/inner content height changes (e.g., resizing)
  useEffect(() => {
    const inner = innerScrollRef.current;
    if (!inner) return;
    const observer = new ResizeObserver(() => {
      const maxScroll = getMaxScroll();
      if (targetScrollYRef.current > maxScroll) {
        targetScrollYRef.current = maxScroll;
        startScrollAnimation();
      }
    });
    observer.observe(inner);
    return () => observer.disconnect();
  }, [getMaxScroll, startScrollAnimation]);

  useEffect(() => {
    if (!visible || !wrapperRef.current) return;
    gsap.fromTo(
      wrapperRef.current,
      { opacity: 0, y: 18, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out' }
    );
  }, [visible]);

  useLayoutEffect(() => {
    if (phase !== 'closed') return;
    if (!topRodRef.current || !bottomRodRef.current || !paperClipRef.current) return;

    resetScrollPositionImmediate();
    gsap.set(topRodRef.current, { y: closedOffset });
    gsap.set(bottomRodRef.current, { y: -closedOffset });
    gsap.set(paperClipRef.current, {
      clipPath: `inset(${closedOffset}px 0px ${closedOffset}px 0px)`,
    });
    if (contentLayerRef.current) {
      gsap.set(contentLayerRef.current, { opacity: 0 });
    }
  }, [phase, closedOffset, resetScrollPositionImmediate]);

  useEffect(() => {
    if (phase !== 'closed') return;
    if (!topRodRef.current || !bottomRodRef.current || !paperClipRef.current) return;

    const peek = dragProgress * 22;
    const currentOffset = Math.max(0, closedOffset - peek);

    gsap.set(topRodRef.current, { y: currentOffset });
    gsap.set(bottomRodRef.current, { y: -currentOffset });
    gsap.set(paperClipRef.current, {
      clipPath: `inset(${currentOffset}px 0px ${currentOffset}px 0px)`,
    });
  }, [dragProgress, phase, closedOffset]);

  const triggerOpenScroll = useCallback(() => {
    if (phase !== 'closed') return;
    if (!topRodRef.current || !bottomRodRef.current || !paperClipRef.current) return;

    resetScrollPositionImmediate();
    setPhase('opening');
    setDragProgress(1);

    if (activeTimelineRef.current) {
      activeTimelineRef.current.kill();
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('open');
        setDragProgress(0);
      },
    });
    activeTimelineRef.current = tl;

    tl.to(
      topRodRef.current,
      {
        y: 0,
        duration: 1.05,
        ease: 'power3.inOut',
      },
      0.12
    )
      .to(
        bottomRodRef.current,
        {
          y: 0,
          duration: 1.05,
          ease: 'power3.inOut',
        },
        0.12
      )
      .to(
        paperClipRef.current,
        {
          clipPath: 'inset(0px 0px 0px 0px)',
          duration: 1.05,
          ease: 'power3.inOut',
        },
        0.12
      );

    if (contentLayerRef.current) {
      tl.to(
        contentLayerRef.current,
        {
          opacity: 1,
          duration: 0.55,
          ease: 'power2.out',
        },
        0.58
      );
    }
  }, [phase, resetScrollPositionImmediate]);

  const triggerManualClose = useCallback(() => {
    if (phase !== 'open') return;
    if (!topRodRef.current || !bottomRodRef.current || !paperClipRef.current) return;

    setPhase('closing');

    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }

    if (activeTimelineRef.current) {
      activeTimelineRef.current.kill();
    }

    const tl = gsap.timeline({
      onComplete: () => {
        resetScrollPositionImmediate();
        setPhase('closed');
        setDragProgress(0);
        setResetToken((prev) => prev + 1);
      },
    });
    activeTimelineRef.current = tl;

    // 1. Smoothly return virtual scroll position to top
    if (innerScrollRef.current && currentScrollYRef.current > 0) {
      const proxy = { y: currentScrollYRef.current };
      tl.to(
        proxy,
        {
          y: 0,
          duration: 0.65,
          ease: 'power2.inOut',
          onUpdate: () => {
            currentScrollYRef.current = proxy.y;
            targetScrollYRef.current = proxy.y;
            applyTransform(proxy.y);
          },
        },
        0
      );
    }

    // 2. Content fades softly as paper begins rolling back
    if (contentLayerRef.current) {
      tl.to(
        contentLayerRef.current,
        {
          opacity: 0,
          duration: 0.42,
          ease: 'power2.in',
        },
        0.32
      );
    }

    // 3. Top and bottom scroll rods move toward each other & paper rolls back
    tl.to(
      topRodRef.current,
      {
        y: closedOffset,
        duration: 1.0,
        ease: 'power3.inOut',
      },
      0.5
    )
      .to(
        bottomRodRef.current,
        {
          y: -closedOffset,
          duration: 1.0,
          ease: 'power3.inOut',
        },
        0.5
      )
      .to(
        paperClipRef.current,
        {
          clipPath: `inset(${closedOffset}px 0px ${closedOffset}px 0px)`,
          duration: 1.0,
          ease: 'power3.inOut',
        },
        0.5
      )
      .to({}, { duration: 0.52 }, 1.5);
  }, [phase, closedOffset, applyTransform, resetScrollPositionImmediate]);

  useEffect(() => {
    return () => {
      if (activeTimelineRef.current) {
        activeTimelineRef.current.kill();
      }
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const handleCordPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== 'closed') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartYRef.current = e.clientY;
    dragPointerIdRef.current = e.pointerId;
    maxDragRef.current = 0;

    const handleWindowMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== dragPointerIdRef.current || dragStartYRef.current === null) {
        return;
      }
      const deltaY = Math.max(0, moveEvent.clientY - dragStartYRef.current);
      maxDragRef.current = Math.max(maxDragRef.current, deltaY);
      const progress = Math.min(1, deltaY / 78);
      setDragProgress(progress);

      if (deltaY >= 54) {
        cleanupWindowListeners();
        triggerOpenScroll();
      }
    };

    const handleWindowUp = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== dragPointerIdRef.current) return;
      cleanupWindowListeners();

      if (maxDragRef.current >= 22) {
        triggerOpenScroll();
      } else {
        setDragProgress(0);
      }
    };

    const cleanupWindowListeners = () => {
      dragStartYRef.current = null;
      dragPointerIdRef.current = null;
      window.removeEventListener('pointermove', handleWindowMove);
      window.removeEventListener('pointerup', handleWindowUp);
      window.removeEventListener('pointercancel', handleWindowUp);
    };

    window.addEventListener('pointermove', handleWindowMove);
    window.addEventListener('pointerup', handleWindowUp);
    window.addEventListener('pointercancel', handleWindowUp);
  };

  const isScrollOpenOrOpening = phase === 'open' || phase === 'opening';
  const innerViewportHeight = Math.max(360, scrollHeight - 40);

  return (
    <main className="relative z-10 flex h-full w-full items-center justify-center px-2 sm:px-6 overflow-hidden">
      <div
        ref={wrapperRef}
        className={`relative flex items-center justify-center w-[min(96vw,560px)] transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{ height: `${scrollHeight}px` }}
      >
        {/* Unrolling Warm Ivory Cotton Paper Sheet */}
        <div
          ref={paperClipRef}
          className="relative w-[calc(100%-34px)] sm:w-[calc(100%-74px)] h-full mx-auto scroll-paper-surface shadow-[0_22px_54px_rgba(32,26,18,0.22)] overflow-hidden"
        >
          {/* Soft paper edge depth shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              boxShadow:
                'inset 8px 0 14px -10px rgba(45, 36, 22, 0.22), inset -8px 0 14px -10px rgba(45, 36, 22, 0.22)',
            }}
          />

          {/* Subtle top & bottom paper curl shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 z-20 bg-gradient-to-b from-[#33291c]/18 via-[#33291c]/5 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 z-20 bg-gradient-to-t from-[#33291c]/18 via-[#33291c]/5 to-transparent"
          />

          {/* Emerald Scalloped Arch, Baby's Breath Florals & Gold Border */}
          <ScrollOrnaments isOpen={isScrollOpenOrOpening} />

          {/* Strictly Overflow-Hidden Inner Viewport (Zero Native Scrollbar) */}
          <div
            ref={contentLayerRef}
            className="relative z-10 h-full w-full p-[10px] sm:p-[14px] opacity-0 overflow-hidden"
          >
            <div
              ref={viewportRef}
              className="relative h-full w-full overflow-hidden touch-none select-none"
            >
              <div
                ref={innerScrollRef}
                className="w-full will-change-transform"
              >
                <InvitationContent
                  isOpen={phase === 'open'}
                  firstScreenHeight={innerViewportHeight}
                  resetToken={resetToken}
                  onRequestClose={triggerManualClose}
                />
              </div>
            </div>
          </div>

          {/* Closed Scroll Subtle Rolled-Ivory Shading */}
          {phase === 'closed' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30"
              style={{
                background:
                  'linear-gradient(180deg, rgba(48,38,24,0.22) 0%, rgba(255,252,246,0.06) 48%, rgba(255,252,246,0.06) 52%, rgba(48,38,24,0.22) 100%)',
              }}
            />
          )}
        </div>

        {/* Top Horizontal Antique-Gold Scroll Rod + Finials */}
        <div
          ref={topRodRef}
          className="absolute top-0 left-0 right-0 z-30 will-change-transform"
        >
          <div className="-translate-y-1/2">
            <ScrollRod position="top" />
          </div>
        </div>

        {/* Bottom Horizontal Antique-Gold Scroll Rod + Finials */}
        <div
          ref={bottomRodRef}
          className="absolute bottom-0 left-0 right-0 z-30 will-change-transform"
        >
          <div className="translate-y-1/2">
            <ScrollRod position="bottom" />
          </div>
        </div>

        {/* Realistic Braided Gold Silk Thread & Wax Seal */}
        <RoyalCordSeal
          phase={phase}
          dragProgress={dragProgress}
          onPointerDown={handleCordPointerDown}
          onTapFallback={triggerOpenScroll}
        />
      </div>
    </main>
  );
};
