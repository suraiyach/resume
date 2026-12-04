import React, { useRef } from 'react';
import { PORTFOLIO_DATA } from '../data';
import { useDirectorSubscriber } from '../engine/hooks';
import { TiltCard } from '../components/TiltCard';
import { Odometer } from '../components/Odometer';

export const AboutBack: React.FC = () => {
  const shadeRef = useRef<HTMLDivElement | null>(null);

  useDirectorSubscriber((state) => {
    if (!shadeRef.current) return;
    const aboutState = state.scenes['about'];
    if (!aboutState) return;

    // Fades and slides in on enter, fades out on exit
    const enter = aboutState.enter;
    const exitFade = Math.max(0, 1 - aboutState.exit * 2.4);
    const vis = Math.min(enter, exitFade);

    shadeRef.current.style.opacity = `${vis}`;
    shadeRef.current.style.transform = `translate3d(${(1 - enter) * -80}px, 0, 0)`;
  });

  return (
    <div
      ref={shadeRef}
      className="absolute inset-0 pointer-events-none transition-opacity duration-150"
      style={{
        background: `
          radial-gradient(60vw 90vh at 22vw 70vh, rgba(255, 31, 31, 0.30), rgba(255, 31, 31, 0.10) 55%, transparent 80%),
          linear-gradient(to right, rgba(255, 31, 31, 0.06), transparent 60%)
        `,
        opacity: 0,
      }}
    />
  );
};

export const About: React.FC = () => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [statValues, setStatValues] = React.useState({
    cgpa: 0,
    problems: 0,
    rank: 0,
  });

  const words = PORTFOLIO_DATA.about.manifestoWords;

  useDirectorSubscriber((state) => {
    const aboutState = state.scenes['about'];
    if (!aboutState) return;

    // Fade and translate out on exit
    if (contentRef.current) {
      const exitFade = Math.max(0, 1 - aboutState.exit * 2.4);
      contentRef.current.style.opacity = `${aboutState.vis * exitFade}`;
      contentRef.current.style.transform = `translate3d(0, ${(1 - aboutState.enter) * 30 - aboutState.exit * 40}px, 0)`;
    }

    // Word by word reveal
    // opacity .1->1, translateY .25em->0, blur 4px->0
    const p = aboutState.p;
    const total = words.length;

    wordsRef.current.forEach((span, idx) => {
      if (!span) return;
      const wordStart = 0.05 + (idx / total) * 0.5;
      const wordProgress = Math.min(1, Math.max(0, (p - wordStart) / 0.08));

      const opacity = 0.1 + 0.9 * wordProgress;
      const translateY = (1 - wordProgress) * 0.25;
      const blur = (1 - wordProgress) * 4;

      span.style.opacity = `${opacity}`;
      span.style.transform = `translateY(${translateY}em)`;
      span.style.filter = `blur(${blur}px)`;
    });

    // Update Odometers based on scroll progress p
    const statP = Math.min(1, Math.max(0, (p - 0.2) / 0.6));
    setStatValues({
      cgpa: Math.round(3 * statP),
      problems: Math.round(650 * statP),
      rank: Math.round(1 * statP),
    });
  });

  return (
    <section id="scene-about" className="scene-section" style={{ height: '280vh' }}>
      <div className="scene-sticky flex items-center">
        <div
          ref={contentRef}
          className="absolute z-10 flex flex-col justify-between"
          style={{
            left: '50vw',
            right: '5vw',
            top: '15vh',
            bottom: '7vh',
            maxWidth: '45vw',
          }}
        >
          {/* Header Label */}
          <div className="section-label mb-4">
            <span className="num">{PORTFOLIO_DATA.about.sectionNum}</span>
            <span>— {PORTFOLIO_DATA.about.sectionName}</span>
          </div>

          {/* Manifesto paragraph (word by word reveal) */}
          <div className="my-auto">
            <p
              className="font-body font-semibold tracking-[-0.03em] leading-[1.2] select-none"
              style={{ fontSize: 'clamp(26px, 2.6vw, 50px)' }}
            >
              {words.map((w, idx) => (
                <span
                  key={idx}
                  ref={(el) => (wordsRef.current[idx] = el)}
                  className={`inline-block mr-[0.25em] transition-all duration-75 ${
                    w.highlight ? 'text-[var(--red)] font-bold' : 'text-[var(--ink)]'
                  }`}
                  style={{
                    opacity: 0.1,
                    transform: 'translateY(0.25em)',
                    filter: 'blur(4px)',
                    willChange: 'opacity, transform, filter',
                  }}
                >
                  {w.text}
                </span>
              ))}
            </p>
          </div>

          {/* 3 Glass Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            {/* Stat 1: Cisco Credentials */}
            <TiltCard data-cursor="CISCO">
              <div className="flex flex-col">
                <div className="flex items-baseline">
                  <Odometer
                    value={statValues.cgpa}
                    decimals={0}
                    fontSize="clamp(2rem, 3.2vw, 3.8rem)"
                    color="var(--red)"
                  />
                  <span className="font-mono text-xs text-[var(--mute)] ml-1">+</span>
                </div>
                <span className="font-mono text-xs font-bold tracking-wider uppercase text-[var(--ink)] mt-2">
                  {PORTFOLIO_DATA.about.stats[0].label}
                </span>
                <span className="font-body text-[11px] text-[var(--mute)] mt-0.5">
                  {PORTFOLIO_DATA.about.stats[0].sub}
                </span>
              </div>
            </TiltCard>

            {/* Stat 2: Problems Solved */}
            <TiltCard data-cursor="DSA">
              <div className="flex flex-col">
                <div className="flex items-baseline">
                  <Odometer
                    value={statValues.problems}
                    decimals={0}
                    suffix="+"
                    fontSize="clamp(2rem, 3.2vw, 3.8rem)"
                    color="var(--ink)"
                  />
                </div>
                <span className="font-mono text-xs font-bold tracking-wider uppercase text-[var(--ink)] mt-2">
                  {PORTFOLIO_DATA.about.stats[1].label}
                </span>
                <span className="font-body text-[11px] text-[var(--mute)] mt-0.5">
                  {PORTFOLIO_DATA.about.stats[1].sub}
                </span>
              </div>
            </TiltCard>

            {/* Stat 3: Rank */}
            <TiltCard data-cursor="RANK">
              <div className="flex flex-col">
                <div className="flex items-baseline">
                  <Odometer
                    value={statValues.rank}
                    decimals={0}
                    prefix="#"
                    suffix="ST"
                    fontSize="clamp(2rem, 3.2vw, 3.8rem)"
                    color="var(--red)"
                  />
                </div>
                <span className="font-mono text-xs font-bold tracking-wider uppercase text-[var(--ink)] mt-2">
                  {PORTFOLIO_DATA.about.stats[2].label}
                </span>
                <span className="font-body text-[11px] text-[var(--mute)] mt-0.5">
                  {PORTFOLIO_DATA.about.stats[2].sub}
                </span>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};
