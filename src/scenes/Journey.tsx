import React, { useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data';
import { useDirectorSubscriber } from '../engine/hooks';
import { Odometer } from '../components/Odometer';

export const JourneyBack: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [yearVal, setYearVal] = useState(PORTFOLIO_DATA.journey.startYear);

  useDirectorSubscriber((state) => {
    if (!containerRef.current) return;
    const journeyState = state.scenes['journey'];
    if (!journeyState) return;

    const exitFade = Math.max(0, 1 - journeyState.exit * 2.4);
    const vis = Math.min(journeyState.enter, exitFade);

    containerRef.current.style.opacity = `${vis}`;

    const start = PORTFOLIO_DATA.journey.startYear;
    const end = PORTFOLIO_DATA.journey.gradYear;
    const currentYear = start + (end - start) * journeyState.p;
    setYearVal(currentYear);
  });

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 flex items-center justify-start pointer-events-none select-none transition-opacity duration-150 pl-[10vw]"
      style={{ opacity: 0 }}
    >
      <Odometer
        value={yearVal}
        decimals={0}
        fontSize="44vh"
        outline={true}
      />
    </div>
  );
};

export const Journey: React.FC = () => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [activeItemIndex, setActiveItemIndex] = useState(0);

  const items = PORTFOLIO_DATA.journey.items;

  useDirectorSubscriber((state) => {
    const journeyState = state.scenes['journey'];
    if (!journeyState) return;

    if (contentRef.current) {
      const exitFade = Math.max(0, 1 - journeyState.exit * 2.4);
      contentRef.current.style.opacity = `${journeyState.vis * exitFade}`;
      contentRef.current.style.transform = `translate3d(0, ${(1 - journeyState.enter) * 30 - journeyState.exit * 40}px, 0)`;
    }

    const p = journeyState.p;

    // Red SVG line that draws from bottom up using pathLength=1 and dashoffset
    if (pathRef.current) {
      // Stroke dashoffset: 1 is fully hidden, 0 is fully drawn
      const dash = Math.max(0, Math.min(1, 1 - p * 1.1));
      pathRef.current.style.strokeDashoffset = `${dash}`;
    }

    // Three items reveal from bottom with rotateY -55deg -> 0
    // and active node fills red
    const currentActive = Math.min(items.length - 1, Math.floor(p * items.length));
    setActiveItemIndex(currentActive);

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      // Item progress from bottom up
      const itemThreshold = (items.length - 1 - idx) / items.length;
      const revealP = Math.min(1, Math.max(0, (p - itemThreshold * 0.6) / 0.35));

      const rotY = (1 - revealP) * -55;
      const opacity = revealP;
      el.style.transform = `perspective(1000px) rotateY(${rotY}deg)`;
      el.style.opacity = `${opacity}`;
    });
  });

  return (
    <section id="scene-journey" className="scene-section" style={{ height: '240vh' }}>
      <div className="scene-sticky flex items-center">
        <div
          ref={contentRef}
          className="absolute z-10 flex flex-col justify-center"
          style={{
            left: '52vw',
            right: '5vw',
            top: '16vh',
            bottom: '10vh',
            maxWidth: '45vw',
          }}
        >
          {/* Header */}
          <div className="section-label mb-3">
            <span className="num">{PORTFOLIO_DATA.journey.sectionNum}</span>
            <span>— {PORTFOLIO_DATA.journey.sectionName}</span>
          </div>

          <h2
            className="font-display tracking-tight text-[var(--ink)] leading-[0.9] mb-8"
            style={{ fontSize: 'clamp(44px, 5.2vw, 84px)' }}
          >
            {PORTFOLIO_DATA.journey.headingLine1}
            <br />
            <span className="text-[var(--red)]">{PORTFOLIO_DATA.journey.headingLine2}</span>
          </h2>

          {/* Timeline */}
          <div className="relative pl-8 flex flex-col gap-8">
            {/* SVG Track & Animated Line */}
            <div className="absolute left-2.5 top-2 bottom-2 w-1">
              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 2 100"
                preserveAspectRatio="none"
              >
                {/* Grey 1px track */}
                <line x1="1" y1="0" x2="1" y2="100" stroke="rgba(13,13,13,0.12)" strokeWidth="1" />
                {/* Red animated line drawing bottom-up */}
                <path
                  ref={pathRef}
                  d="M 1 100 L 1 0"
                  fill="none"
                  stroke="var(--red)"
                  strokeWidth="2"
                  pathLength="1"
                  style={{
                    strokeDasharray: '1',
                    strokeDashoffset: '1',
                    transition: 'stroke-dashoffset 0.1s linear',
                  }}
                />
              </svg>
            </div>

            {/* Timeline Items (Newest at top) */}
            {items.map((item, idx) => {
              const isActive = activeItemIndex === idx;
              return (
                <div
                  key={idx}
                  ref={(el) => (itemRefs.current[idx] = el)}
                  className="relative transition-transform duration-200 origin-left"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Timeline Node Dot */}
                  <div
                    className={`absolute -left-[27px] top-1.5 w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? 'bg-[var(--red)] border-[var(--red)] shadow-[0_0_12px_rgba(255,31,31,0.8)]'
                        : 'bg-white border-black/30'
                    }`}
                  />

                  {/* Year */}
                  <div className="font-mono text-xs font-bold text-[var(--red)] tracking-wider mb-1">
                    {item.year}
                  </div>

                  {/* Title */}
                  <h4 className="font-display text-xl md:text-2xl text-[var(--ink)] tracking-tight leading-tight mb-1">
                    {item.title}
                  </h4>

                  {/* Organisation */}
                  <div className="font-mono text-xs text-[var(--mute)] uppercase tracking-wider mb-2">
                    {item.organization}
                  </div>

                  <p className="font-body text-xs md:text-sm text-[var(--mute)] leading-relaxed max-w-[34em]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
