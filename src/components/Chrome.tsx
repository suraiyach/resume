import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { director, SCENES } from '../engine/director';
import { frameLoader } from '../engine/frames';
import { PORTFOLIO_DATA } from '../data';

export const Chrome: React.FC = () => {
  // Preloader state
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const topHalfRef = useRef<HTMLDivElement | null>(null);
  const botHalfRef = useRef<HTMLDivElement | null>(null);
  const linesRef = useRef<HTMLDivElement | null>(null);

  // HUD state
  const [activeSceneId, setActiveSceneId] = useState<string>('hero');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isWhiteHud, setIsWhiteHud] = useState<boolean>(false);

  // Custom Cursor
  const cursorDotRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const cursorTextRef = useRef<HTMLSpanElement | null>(null);
  const mousePos = useRef({ x: -100, y: -100, ringX: -100, ringY: -100 });
  const cursorTarget = useRef<{ label: string | null; isHovered: boolean }>({
    label: null,
    isHovered: false,
  });

  // Preloader loading logic
  useEffect(() => {
    let animCount = { val: 0 };

    const unsubscribe = frameLoader.subscribeProgress((prog) => {
      gsap.to(animCount, {
        val: prog,
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: () => {
          setLoadProgress(Math.floor(animCount.val));
        },
        onComplete: () => {
          if (prog >= 100 && !preloaderDone) {
            triggerPreloaderExit();
          }
        },
      });
    });

    const triggerPreloaderExit = () => {
      const tl = gsap.timeline({
        onComplete: () => {
          setPreloaderDone(true);
          director.startAfterPreloader();
          window.dispatchEvent(new CustomEvent('portfolio:intro'));
        },
      });

      tl.to(linesRef.current, {
        y: -40,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.in',
      });

      tl.to(
        topHalfRef.current,
        {
          yPercent: -100,
          duration: 1.2,
          ease: 'expo.inOut',
        },
        '-=0.2'
      );

      tl.to(
        botHalfRef.current,
        {
          yPercent: 100,
          duration: 1.2,
          ease: 'expo.inOut',
        },
        '<'
      );
    };

    // Fallback if loading is instantaneous or cached
    const timer = setTimeout(() => {
      if (animCount.val < 100) {
        gsap.to(animCount, {
          val: 100,
          duration: 1.2,
          ease: 'power2.out',
          onUpdate: () => setLoadProgress(Math.floor(animCount.val)),
          onComplete: triggerPreloaderExit,
        });
      }
    }, 1200);

    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  // Subscribe to Director for HUD updates
  useEffect(() => {
    return director.subscribe((state) => {
      setActiveSceneId(state.activeSceneId);
      setScrollProgress(Math.round(state.progress * 100));

      // On Contact, only after blade passes t > 0.6, the HUD turns white
      if (state.activeSceneId === 'contact') {
        if (!state.inTransition || (state.inTransition && state.transitionT > 0.6)) {
          setIsWhiteHud(true);
        } else {
          setIsWhiteHud(false);
        }
      } else {
        setIsWhiteHud(false);
      }
    });
  }, []);

  // Custom Cursor & Magnetic Elements
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 820) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
      }

      // Check for [data-cursor]
      const target = (e.target as HTMLElement).closest('[data-cursor]');
      if (target) {
        const label = target.getAttribute('data-cursor') || 'GO';
        cursorTarget.current = { label, isHovered: true };
      } else {
        cursorTarget.current = { label: null, isHovered: false };
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId: number;
    const renderCursorRing = () => {
      const mp = mousePos.current;
      mp.ringX += (mp.x - mp.ringX) * 0.16;
      mp.ringY += (mp.y - mp.ringY) * 0.16;

      if (cursorRingRef.current) {
        const isHovered = cursorTarget.current.isHovered;
        const size = isHovered ? 92 : 42;
        cursorRingRef.current.style.width = `${size}px`;
        cursorRingRef.current.style.height = `${size}px`;
        cursorRingRef.current.style.transform = `translate3d(${mp.ringX - size / 2}px, ${mp.ringY - size / 2}px, 0)`;

        if (isHovered) {
          cursorRingRef.current.style.backgroundColor = 'var(--red)';
          cursorRingRef.current.style.borderColor = 'transparent';
          if (cursorTextRef.current) {
            cursorTextRef.current.innerText = cursorTarget.current.label || '';
            cursorTextRef.current.style.opacity = '1';
          }
        } else {
          cursorRingRef.current.style.backgroundColor = 'transparent';
          cursorRingRef.current.style.borderColor = 'rgba(255, 31, 31, 0.45)';
          if (cursorTextRef.current) {
            cursorTextRef.current.style.opacity = '0';
          }
        }
      }

      rafId = requestAnimationFrame(renderCursorRing);
    };

    rafId = requestAnimationFrame(renderCursorRing);

    // Magnetic buttons setup
    const buttons = document.querySelectorAll('.btn-magnetic');
    const cleanupFns: (() => void)[] = [];

    buttons.forEach((btn) => {
      const el = btn as HTMLElement;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.35)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.35)' });

      const onEnter = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.35;
        const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.35;
        xTo(relX);
        yTo(relY);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener('mousemove', onEnter);
      el.addEventListener('mouseleave', onLeave);

      cleanupFns.push(() => {
        el.removeEventListener('mousemove', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
      cleanupFns.forEach((fn) => fn());
    };
  }, [preloaderDone]);

  const paddedProgress = String(loadProgress).padStart(3, '0');

  return (
    <>
      {/* 1. PRELOADER */}
      {!preloaderDone && (
        <div className="preloader-layer fixed inset-0 pointer-events-auto flex flex-col items-center justify-center overflow-hidden">
          {/* Top Half */}
          <div
            ref={topHalfRef}
            className="absolute top-0 left-0 w-full h-1/2 bg-[var(--red)] origin-top z-10"
          />

          {/* Bottom Half */}
          <div
            ref={botHalfRef}
            className="absolute bottom-0 left-0 w-full h-1/2 bg-[var(--red)] origin-bottom z-10"
          />

          {/* Center Content */}
          <div
            ref={linesRef}
            className="relative z-20 flex flex-col items-center justify-center text-white select-none pointer-events-none"
          >
            <div className="font-mono text-xs tracking-widest uppercase mb-2 opacity-90">
              [ INITIALIZING 3D TEMPORAL ENGINE ]
            </div>
            <div
              className="font-display leading-none tracking-tighter"
              style={{ fontSize: 'min(26vw, 40vh)' }}
            >
              {paddedProgress}
            </div>
            <div className="font-mono text-xs tracking-widest uppercase mt-2 opacity-90">
              {PORTFOLIO_DATA.personal.fullName} • ARCHIVE 2026
            </div>
          </div>
        </div>
      )}

      {/* 2. HUD */}
      <header
        className={`hud-layer flex justify-between items-center px-8 md:px-12 py-6 transition-colors duration-500 select-none ${
          isWhiteHud ? 'text-white' : 'text-[var(--ink)]'
        }`}
      >
        {/* Logo */}
        <div
          onClick={() => director.scrollToTop()}
          className="hud-interactive flex items-center cursor-pointer group"
          data-cursor="TOP"
        >
          <span className="font-display text-2xl md:text-[28px] tracking-tight">
            {PORTFOLIO_DATA.personal.firstName}
          </span>
          <span className="text-[var(--red)] font-display text-lg ml-0.5 transform -translate-y-2">
            ®
          </span>
        </div>

        {/* Right Pill Nav */}
        <nav
          className={`hud-interactive hidden md:flex items-center gap-1.5 p-1.5 rounded-full transition-all duration-300 ${
            isWhiteHud
              ? 'bg-white/10 backdrop-blur-md border border-white/20'
              : 'bg-white/65 backdrop-blur-md border border-[var(--line)] shadow-sm'
          }`}
        >
          {SCENES.map((scene) => {
            const isActive = activeSceneId === scene.id;
            return (
              <button
                key={scene.id}
                onClick={() => director.scrollToScene(scene.id)}
                data-cursor="GO"
                className={`relative px-4 py-2 rounded-full font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? isWhiteHud
                      ? 'bg-white text-[var(--red)] shadow-md'
                      : 'bg-[var(--red)] text-white shadow-md'
                    : isWhiteHud
                    ? 'text-white/80 hover:text-white hover:bg-white/10'
                    : 'text-[var(--mute)] hover:text-[var(--ink)] hover:bg-black/5'
                }`}
              >
                {scene.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Bottom Right Progress Rail */}
      <div className="fixed bottom-8 right-8 md:right-12 z-50 flex items-center gap-3 select-none pointer-events-none">
        <span
          className={`font-mono text-xs font-bold transition-colors duration-300 ${
            isWhiteHud ? 'text-white' : 'text-[var(--ink)]'
          }`}
        >
          {String(scrollProgress).padStart(3, '0')}%
        </span>
        <div className="relative w-0.5 h-14 bg-black/10 overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full bg-[var(--red)] transition-all duration-100 ease-out"
            style={{ height: `${scrollProgress}%` }}
          />
        </div>
      </div>

      {/* 3. DESKTOP CURSOR */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[var(--red)] border border-white pointer-events-none z-[99] hidden md:block"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 rounded-full border border-[var(--red)]/40 pointer-events-none z-[98] hidden md:flex items-center justify-center transition-[width,height,background-color,border-color] duration-200"
        style={{ willChange: 'transform' }}
      >
        <span
          ref={cursorTextRef}
          className="font-mono text-[10px] font-bold tracking-widest text-white uppercase opacity-0 transition-opacity duration-200"
        />
      </div>
    </>
  );
};
