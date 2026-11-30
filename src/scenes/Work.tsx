import React, { useRef, useState } from 'react';
import { PORTFOLIO_DATA, Project } from '../data';
import { useDirectorSubscriber } from '../engine/hooks';

export const WorkBack: React.FC = () => {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useDirectorSubscriber((state) => {
    if (!gridRef.current) return;
    const workState = state.scenes['work'];
    if (!workState) return;

    const exitFade = Math.max(0, 1 - workState.exit * 2.4);
    const vis = Math.min(workState.enter, exitFade);

    gridRef.current.style.opacity = `${vis * 0.85}`;
    // Perspective lines move with scroll
    const offsetY = workState.p * 360;
    gridRef.current.style.backgroundPosition = `0px ${offsetY}px`;
  });

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      style={{ perspective: '800px' }}
    >
      <div
        ref={gridRef}
        className="absolute bottom-[-20%] left-[-25%] w-[150%] h-[90%] transition-opacity duration-150"
        style={{
          transformOrigin: '50% 100%',
          transform: 'rotateX(68deg)',
          backgroundImage: `
            linear-gradient(to right, rgba(255, 31, 31, 0.35) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 31, 31, 0.35) 1px, transparent 1px)
          `,
          backgroundSize: '90px 90px',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 15%, transparent 80%)',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 15%, transparent 80%)',
          opacity: 0,
        }}
      />
    </div>
  );
};

export const Work: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [deckProgress, setDeckProgress] = useState(0);

  const projects = PORTFOLIO_DATA.work.projects;

  useDirectorSubscriber((state) => {
    const workState = state.scenes['work'];
    if (!workState) return;

    if (containerRef.current) {
      const exitFade = Math.max(0, 1 - workState.exit * 2.4);
      containerRef.current.style.opacity = `${workState.vis * exitFade}`;
    }

    const p = workState.p;
    setDeckProgress(p);

    // Deck entry from below with rotateY -25deg
    if (deckRef.current) {
      const enter = workState.enter;
      const rotY = (1 - enter) * -25;
      const transY = (1 - enter) * 120;
      deckRef.current.style.transform = `perspective(1500px) rotateY(${rotY}deg) translateY(${transY}px)`;
    }

    // Dwell mapping across cards
    // 3 cards => index 0, 1, 2
    const totalSlots = projects.length - 1; // 2
    const q = p * totalSlots; // continuous position from 0 to 2
    const currentIndex = Math.min(projects.length - 1, Math.max(0, Math.round(q)));
    setActiveCardIndex(currentIndex);

    cardRefs.current.forEach((cardEl, i) => {
      if (!cardEl) return;
      const d = q - i; // distance from current slot

      let z = 0;
      let y = 0;
      let rotX = 0;
      let opacity = 1;

      if (d > 0) {
        // Leaving cards: z = d*900, y = -12d vh, rotateX = 28d, opacity = 1 - 1.8d
        z = -d * 900;
        y = -d * 12; // in vh
        rotX = d * 28;
        opacity = Math.max(0, 1 - d * 1.8);
      } else {
        // Upcoming cards: z = d*300, y = d*3.2 vh, fading
        z = d * 300;
        y = d * 3.2; // in vh
        rotX = 0;
        opacity = Math.max(0, 1 - Math.abs(d) * 1.3);
      }

      cardEl.style.transform = `translate3d(0, ${y}vh, ${z}px) rotateX(${rotX}deg)`;
      cardEl.style.opacity = `${opacity}`;
      cardEl.style.pointerEvents = Math.abs(d) < 0.4 ? 'auto' : 'none';
      cardEl.style.zIndex = `${Math.round(50 - Math.abs(d) * 10)}`;
    });
  });

  return (
    <section id="scene-work" className="scene-section" style={{ height: '460vh' }}>
      <div className="scene-sticky flex items-start">
        <div
          ref={containerRef}
          className="absolute z-10 w-full px-8 md:px-[5vw]"
          style={{ top: '15vh' }}
        >
          {/* Work Header */}
          <div className="flex items-center justify-between max-w-[min(56vw,940px)] mb-8">
            <div className="section-label">
              <span className="num">{PORTFOLIO_DATA.work.sectionNum}</span>
              <span>— {PORTFOLIO_DATA.work.sectionName}</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-display text-xl text-[var(--ink)]">
                {`0${activeCardIndex + 1}`} / {`0${projects.length}`}
              </span>
              {/* 140px progress bar */}
              <div className="relative w-[140px] h-1.5 bg-black/10 rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-[var(--red)] transition-all duration-100 ease-out rounded-full"
                  style={{ width: `${Math.min(100, deckProgress * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* 3D Deck */}
          <div
            ref={deckRef}
            className="relative"
            style={{
              width: 'min(56vw, 940px)',
              height: '55vh',
              minHeight: '440px',
              perspective: '1500px',
              transformStyle: 'preserve-3d',
            }}
          >
            {projects.map((proj, idx) => (
              <div
                key={proj.number}
                ref={(el) => (cardRefs.current[idx] = el)}
                className="absolute inset-0 bg-white rounded-[30px] border border-[var(--line)] shadow-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden transition-all duration-75"
                style={{
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
              >
                {/* Left Side: Information */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs text-[var(--red)] font-bold">
                        {proj.number}
                      </span>
                      <span className="font-mono text-xs text-[var(--mute)] uppercase tracking-wider">
                        • {proj.category}
                      </span>
                    </div>

                    <h3
                      className="font-display text-[var(--ink)] tracking-tight leading-[0.95] mb-3"
                      style={{ fontSize: 'clamp(32px, 3.7vw, 64px)' }}
                    >
                      {proj.title}
                    </h3>

                    <p className="font-body text-sm text-[var(--mute)] leading-relaxed mb-6">
                      {proj.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Chips */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-black/5 rounded-full font-mono text-[11px] text-[var(--ink)] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* View on GitHub */}
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--red)] uppercase tracking-wider hover:underline"
                    >
                      <span>View on GitHub</span>
                      <span className="text-sm">↗</span>
                    </a>
                  </div>
                </div>

                {/* Right Side: Red Visual Panel CSS Mock */}
                <div className="relative rounded-2xl bg-[var(--red)] p-6 flex flex-col justify-center items-center text-white overflow-hidden shadow-inner">
                  {proj.mockType === 'gauge' && (
                    <div className="flex flex-col items-center">
                      <div className="relative w-40 h-40 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="42"
                            stroke="rgba(255,255,255,0.2)"
                            strokeWidth="8"
                            fill="none"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="42"
                            stroke="#ffffff"
                            strokeWidth="8"
                            strokeDasharray="264"
                            strokeDashoffset="65"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="font-display text-4xl">38ms</span>
                          <span className="font-mono text-[10px] tracking-widest uppercase opacity-80">
                            Latency
                          </span>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-4 text-xs font-mono">
                        <span className="bg-white/20 px-3 py-1 rounded-full">14.2k req/s</span>
                        <span className="bg-white/20 px-3 py-1 rounded-full">99.98% Uptime</span>
                      </div>
                    </div>
                  )}

                  {proj.mockType === 'heatmap' && (
                    <div className="w-full flex flex-col items-center">
                      <div className="font-mono text-[11px] uppercase tracking-wider mb-3 opacity-90">
                        In-Memory Raft Cluster State
                      </div>
                      <div className="grid grid-cols-8 gap-2 p-3 bg-black/15 rounded-xl border border-white/20">
                        {Array.from({ length: 32 }).map((_, cIdx) => (
                          <div
                            key={cIdx}
                            className="w-5 h-5 rounded-md transition-all duration-300 animate-pulse"
                            style={{
                              backgroundColor:
                                cIdx % 5 === 0
                                  ? '#ffffff'
                                  : cIdx % 3 === 0
                                  ? 'rgba(255,255,255,0.7)'
                                  : 'rgba(255,255,255,0.3)',
                              animationDelay: `${(cIdx % 7) * 0.15}s`,
                            }}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[10px] mt-3 opacity-80">
                        Zero-Copy Lockless Ring Buffer
                      </span>
                    </div>
                  )}

                  {proj.mockType === 'chat' && (
                    <div className="w-full max-w-[260px] flex flex-col gap-2.5 font-body">
                      <div className="bg-white text-[var(--ink)] p-3 rounded-2xl rounded-tl-none text-xs shadow-md">
                        <span className="font-bold text-[var(--red)] block text-[10px] uppercase font-mono">
                          Suraiya Ch
                        </span>
                        Synthesizing real-time WebGPU canvas shaders...
                      </div>
                      <div className="bg-black/20 self-end text-white p-3 rounded-2xl rounded-tr-none text-xs border border-white/20">
                        CRDT peer state converged in 4.2ms.
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                        <span className="font-mono text-[10px] tracking-wider uppercase opacity-85">
                          Multiplayer Live
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
