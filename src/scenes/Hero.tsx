import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PORTFOLIO_DATA } from '../data';
import { director } from '../engine/director';
import { useDirectorSubscriber } from '../engine/hooks';

export const HeroBack: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const handleIntro = () => {
      const validLetters = lettersRef.current.filter(Boolean);
      if (validLetters.length) {
        gsap.fromTo(
          validLetters,
          {
            yPercent: 115,
            rotateX: -80,
            opacity: 0,
          },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 1.6,
            ease: 'expo.out',
          }
        );
      }
    };

    window.addEventListener('portfolio:intro', handleIntro);
    return () => window.removeEventListener('portfolio:intro', handleIntro);
  }, []);

  useDirectorSubscriber((state) => {
    if (!containerRef.current) return;
    const heroState = state.scenes['hero'];
    if (!heroState) return;

    // Fades out fast on exit: opacity * max(0, 1 - exit * 2.4)
    const exitFade = Math.max(0, 1 - heroState.exit * 2.4);
    const p = heroState.p;
    // Tiny alternating vertical parallax for letters
    lettersRef.current.forEach((span, idx) => {
      if (span) {
        const dir = idx % 2 === 0 ? 1 : -1;
        span.style.transform = `translateY(${p * 40 * dir}px)`;
      }
    });

    containerRef.current.style.opacity = `${exitFade}`;
  });

  const firstName = PORTFOLIO_DATA.personal.firstName;

  return (
    <div
      ref={containerRef}
      className="absolute pointer-events-none select-none z-0"
      style={{
        top: '10.5vh',
        right: '3vw',
        fontSize: 'min(18.5vw, 36vh)',
        lineHeight: 0.85,
        color: 'var(--red)',
        fontFamily: 'var(--font-display)',
        perspective: '1000px',
      }}
    >
      <div className="flex justify-end overflow-hidden">
        {firstName.split('').map((char, i) => (
          <span
            key={i}
            ref={(el) => (lettersRef.current[i] = el)}
            className="inline-block transform-gpu"
            style={{ willChange: 'transform, opacity' }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Hero: React.FC = () => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const underlineRef = useRef<HTMLDivElement | null>(null);
  const title1Ref = useRef<HTMLDivElement | null>(null);
  const title2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleIntro = () => {
      if (title1Ref.current && title2Ref.current) {
        gsap.fromTo(
          [title1Ref.current, title2Ref.current],
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.15, ease: 'expo.out' }
        );
      }
    };

    window.addEventListener('portfolio:intro', handleIntro);
    return () => window.removeEventListener('portfolio:intro', handleIntro);
  }, []);

  useDirectorSubscriber((state) => {
    const heroState = state.scenes['hero'];
    if (!heroState) return;

    if (contentRef.current) {
      // Every text block fades and translates in on enter and fades out fast on exit
      const exitFade = Math.max(0, 1 - heroState.exit * 2.4);
      contentRef.current.style.opacity = `${exitFade}`;
      contentRef.current.style.transform = `translate3d(0, ${-heroState.exit * 50}px, 0)`;
    }

    if (underlineRef.current) {
      // Red highlighter underline whose width grows with scroll progress
      const widthPct = Math.min(100, Math.max(0, heroState.p * 130));
      underlineRef.current.style.width = `${widthPct}%`;
    }
  });

  return (
    <section id="scene-hero" className="scene-section" style={{ height: '230vh' }}>
      <div className="scene-sticky flex items-start">
        <div
          ref={contentRef}
          className="absolute z-10 flex flex-col justify-center"
          style={{
            left: '5vw',
            top: '26vh',
            width: 'min(47vw, 780px)',
            maxWidth: '90vw',
          }}
        >
          {/* Subtitle */}
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs uppercase text-[var(--mute)]">
              {PORTFOLIO_DATA.personal.subtitlePrefix}
            </span>
            <span className="font-mono text-xs uppercase font-bold text-[var(--ink)]">
              {PORTFOLIO_DATA.personal.fullName} —
            </span>
            <span className="font-mono text-[10px] text-[var(--red)] uppercase tracking-wider hidden sm:inline-block">
              {PORTFOLIO_DATA.personal.semester}
            </span>
          </div>

          {/* Masked Title Lines */}
          <div className="overflow-hidden">
            <div
              ref={title1Ref}
              className="font-display tracking-tight text-[var(--ink)]"
              style={{
                fontSize: 'clamp(56px, 7.6vw, 156px)',
                lineHeight: 0.88,
              }}
            >
              {PORTFOLIO_DATA.personal.roleLine1}
            </div>
          </div>
          <div className="overflow-hidden mb-6">
            <div
              ref={title2Ref}
              className="font-display tracking-tight text-[var(--red)]"
              style={{
                fontSize: 'clamp(56px, 7.6vw, 156px)',
                lineHeight: 0.88,
              }}
            >
              {PORTFOLIO_DATA.personal.roleLine2}
            </div>
          </div>

          {/* 3-line description with dynamic red highlighter underline */}
          <div className="relative mb-8 max-w-[31em]">
            <p
              className="font-body text-[var(--mute)] font-medium leading-relaxed"
              style={{ fontSize: 'clamp(16px, 1.35vw, 23px)' }}
            >
              {PORTFOLIO_DATA.personal.tagline}
            </p>
            <div className="relative w-full h-1 mt-2 bg-black/5 overflow-hidden rounded-full">
              <div
                ref={underlineRef}
                className="absolute top-0 left-0 h-full bg-[var(--red)] transition-all duration-75 ease-out rounded-full"
                style={{ width: '0%' }}
              />
            </div>
          </div>

          {/* Magnetic Buttons */}
          <div className="flex items-center gap-4 flex-wrap">
            <button
              onClick={() => director.scrollToScene('work')}
              data-cursor="WORK"
              className="btn-magnetic btn-red"
            >
              <div className="btn-fill" />
              <div className="btn-text-wrap">
                <span className="btn-text-roll">See my work ↘</span>
                <span className="btn-text-roll">See my work ↘</span>
              </div>
            </button>

            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PDF"
              className="btn-magnetic btn-outline"
            >
              <div className="btn-fill" />
              <div className="btn-text-wrap">
                <span className="btn-text-roll">Download résumé</span>
                <span className="btn-text-roll">Download résumé</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
