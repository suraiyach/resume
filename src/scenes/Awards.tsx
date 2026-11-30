import React, { useRef } from 'react';
import { PORTFOLIO_DATA } from '../data';
import { useDirectorSubscriber } from '../engine/hooks';

export const Awards: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const flipCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cylinderRef = useRef<HTMLDivElement | null>(null);

  const counters = PORTFOLIO_DATA.awards.counters;
  const certs = PORTFOLIO_DATA.awards.certifications;
  const N = certs.length;

  useDirectorSubscriber((state) => {
    const awardsState = state.scenes['awards'];
    if (!awardsState) return;

    if (containerRef.current) {
      const exitFade = Math.max(0, 1 - awardsState.exit * 2.4);
      containerRef.current.style.opacity = `${awardsState.vis * exitFade}`;
      containerRef.current.style.transform = `translate3d(0, ${(1 - awardsState.enter) * 30 - awardsState.exit * 40}px, 0)`;
    }

    const p = awardsState.p;
    const enter = awardsState.enter;

    // Four flip-in counter cards: rotateX -100 -> 0 staggered
    flipCardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const staggerDelay = idx * 0.12;
      const flipProgress = Math.min(1, Math.max(0, (enter - staggerDelay) / 0.4));
      const rotX = (1 - flipProgress) * -100;
      el.style.transform = `perspective(800px) rotateX(${rotX}deg)`;
      el.style.opacity = `${flipProgress}`;
    });

    // Certifications cylinder rotation:
    // translateZ(-360px) rotateX(-14deg) rotateY(-p * (360 - 360 / N))
    if (cylinderRef.current) {
      const rotY = -p * (360 - 360 / N);
      cylinderRef.current.style.transform = `translateZ(-360px) rotateX(-14deg) rotateY(${rotY}deg)`;
    }
  });

  return (
    <section id="scene-awards" className="scene-section" style={{ height: '320vh' }}>
      <div className="scene-sticky flex items-start">
        <div
          ref={containerRef}
          className="absolute z-10 flex flex-col justify-between"
          style={{
            left: '5vw',
            right: '5vw',
            top: '12vh',
            bottom: '8vh',
          }}
        >
          {/* Top Section: Header & Flip-in Counter Cards */}
          <div>
            <div className="section-label mb-3">
              <span className="num">{PORTFOLIO_DATA.awards.sectionNum}</span>
              <span>— {PORTFOLIO_DATA.awards.sectionName}</span>
            </div>

            {/* 4 Flip-in counter cards in a row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[min(56vw,900px)] mb-6">
              {counters.map((c, idx) => {
                const isRed = idx % 2 === 0;
                return (
                  <div
                    key={c.platform}
                    ref={(el) => (flipCardRefs.current[idx] = el)}
                    className="p-5 rounded-2xl flex flex-col justify-between shadow-lg transition-transform duration-75 origin-top select-none"
                    style={{
                      backgroundColor: isRed ? 'var(--red)' : '#0d0d0d',
                      color: '#ffffff',
                      transformStyle: 'preserve-3d',
                      minHeight: '110px',
                    }}
                  >
                    <span className="font-mono text-[10px] tracking-wider uppercase opacity-80">
                      {c.platform}
                    </span>
                    <div className="flex items-baseline mt-2">
                      <span className="font-display text-3xl md:text-4xl leading-none">
                        {c.value}
                      </span>
                      <span className="font-display text-xl ml-1 text-white/90">{c.suffix}</span>
                    </div>
                    <span className="font-body text-[11px] opacity-75 mt-1">{c.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Section: 3D Certifications Cylinder */}
          <div
            className="relative w-full flex items-center justify-center my-auto"
            style={{
              height: '320px',
              perspective: '1600px',
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              ref={cylinderRef}
              className="relative w-0 h-0 flex items-center justify-center transition-transform duration-75 ease-out"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'translateZ(-360px) rotateX(-14deg) rotateY(0deg)',
              }}
            >
              {certs.map((cert, idx) => {
                const angle = (360 / N) * idx;
                const isRedCard = idx % 3 === 0;

                return (
                  <div
                    key={cert.credentialId}
                    className="absolute"
                    style={{
                      width: '290px',
                      height: '178px',
                      left: '-145px',
                      top: '-89px',
                      transform: `rotateY(${angle}deg) translateZ(360px)`,
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Front Face */}
                    <div
                      className={`absolute inset-0 rounded-2xl p-5 flex flex-col justify-between border shadow-xl ${
                        isRedCard
                          ? 'bg-[var(--red)] text-white border-white/20'
                          : 'bg-white text-[var(--ink)] border-[var(--line)]'
                      }`}
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                      }}
                    >
                      <div className="flex items-start justify-between">
                        <span
                          className={`font-mono text-[10px] tracking-wider uppercase font-bold ${
                            isRedCard ? 'text-white/80' : 'text-[var(--red)]'
                          }`}
                        >
                          {cert.issuer}
                        </span>
                        {/* ✓ Seal */}
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            isRedCard ? 'bg-white text-[var(--red)]' : 'bg-[var(--red)] text-white'
                          }`}
                        >
                          ✓
                        </div>
                      </div>

                      <div>
                        <h5 className="font-display text-lg tracking-tight leading-tight line-clamp-2">
                          {cert.title}
                        </h5>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-current/10">
                          <span className="font-mono text-[9px] opacity-75">{cert.date}</span>
                          <span className="font-mono text-[9px] opacity-75">
                            ID: {cert.credentialId}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Back Face (Light Red Gradient, rotateY 180) */}
                    <div
                      className="absolute inset-0 rounded-2xl border border-[var(--red)]/20 shadow-md flex items-center justify-center p-4"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                        background:
                          'linear-gradient(135deg, rgba(255, 31, 31, 0.12), rgba(255, 31, 31, 0.28))',
                      }}
                    >
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--red)] font-bold text-center">
                        Verified Credential • BMSIT
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
