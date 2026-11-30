import React, { useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data';
import { director } from '../engine/director';
import { useDirectorSubscriber } from '../engine/hooks';

export const ContactBack: React.FC = () => {
  const bgRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useDirectorSubscriber((state) => {
    const isContactActive = state.activeSceneId === 'contact';
    const isEnteringContact = state.toSceneId === 'contact' && state.inTransition;

    if (!isContactActive && !isEnteringContact) {
      if (isVisible) setIsVisible(false);
      return;
    }

    if (!isVisible) setIsVisible(true);

    if (bgRef.current) {
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      if (state.inTransition && isEnteringContact) {
        // Blade polygon matching Stage
        const t = state.transitionT;
        const skew = 0.2 * vh;
        const e = -skew + (vw + 2 * skew) * t;
        const topX = e + skew;
        const botX = e - skew;

        bgRef.current.style.clipPath = `polygon(0 0, ${topX}px 0, ${botX}px ${vh}px, 0 ${vh}px)`;
      } else {
        bgRef.current.style.clipPath = 'none';
      }
    }

    if (textRef.current) {
      const contactState = state.scenes['contact'];
      if (contactState) {
        const enter = contactState.enter;
        textRef.current.style.opacity = `${enter}`;
        textRef.current.style.transform = `translateY(${(1 - enter) * 40}px)`;
      }
    }
  });

  if (!isVisible) return null;

  return (
    <div
      ref={bgRef}
      className="absolute inset-0 bg-[var(--red)] pointer-events-none select-none z-0 overflow-hidden"
    >
      {/* Giant white LET'S TALK */}
      <div
        ref={textRef}
        className="absolute w-full flex flex-col items-center justify-center text-center text-white font-display"
        style={{
          top: '10vh',
          fontSize: 'min(36vh, 26vw)',
          lineHeight: 0.84,
          letterSpacing: '-0.02em',
        }}
      >
        <span>{PORTFOLIO_DATA.contact.headingLine1}</span>
        <span>{PORTFOLIO_DATA.contact.headingLine2}</span>
      </div>
    </div>
  );
};

export const Contact: React.FC = () => {
  const contentRef = useRef<HTMLDivElement | null>(null);

  useDirectorSubscriber((state) => {
    const contactState = state.scenes['contact'];
    if (!contactState || !contentRef.current) return;

    // Fade and translate in on enter
    const enter = contactState.enter;
    contentRef.current.style.opacity = `${enter}`;
    contentRef.current.style.transform = `translate3d(0, ${(1 - enter) * 30}px, 0)`;
  });

  const links = [
    { label: 'GitHub', url: PORTFOLIO_DATA.personal.githubUrl, cursor: 'CODE' },
    { label: 'LinkedIn', url: PORTFOLIO_DATA.personal.linkedinUrl, cursor: 'WORK' },
    { label: 'Résumé', url: PORTFOLIO_DATA.personal.resumeUrl, cursor: 'PDF' },
  ];

  return (
    <section id="scene-contact" className="scene-section" style={{ height: '240vh' }}>
      <div className="scene-sticky flex flex-col justify-end">
        <div
          ref={contentRef}
          className="relative z-10 w-full px-8 md:px-[5vw] pb-10 flex flex-col justify-between"
          style={{ minHeight: '40vh' }}
        >
          {/* Main Interactive Row */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-12">
            {/* Bottom Left: Email split over two lines */}
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.fullEmail}`}
              data-cursor="WRITE"
              className="group inline-flex flex-col select-none no-underline"
            >
              <div
                className="font-display tracking-tight leading-[0.88] transition-transform duration-200"
                style={{ fontSize: 'clamp(34px, 3.7vw, 74px)' }}
              >
                <div className="text-white group-hover:text-white/90">
                  {PORTFOLIO_DATA.personal.emailUser}
                </div>
                <div className="text-[var(--ink)] md:text-[var(--ink)] group-hover:text-white transition-colors duration-300">
                  {PORTFOLIO_DATA.personal.emailDomain}
                </div>
              </div>

              {/* White underline that wipes on hover */}
              <div className="relative w-full h-1 bg-white/20 mt-3 overflow-hidden rounded-full">
                <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out rounded-full" />
              </div>
            </a>

            {/* Bottom Right: Stacked list of links with hairline separators */}
            <div className="flex flex-col w-full md:w-64 select-none">
              {links.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor={link.cursor}
                  className={`group py-3.5 flex items-center justify-between text-white font-mono text-xs uppercase tracking-wider transition-colors duration-200 border-t ${
                    idx === 0 ? 'border-white/30' : 'border-white/15'
                  } hover:text-white/80`}
                >
                  <span className="font-semibold">{link.label}</span>
                  <span className="transform text-sm transition-transform duration-300 group-hover:rotate-45">
                    ↗
                  </span>
                </a>
              ))}
              <div className="border-t border-white/15" />
            </div>
          </div>

          {/* Footer Bar */}
          <div className="pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/80 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span>© {PORTFOLIO_DATA.personal.copyrightYear}</span>
              <span className="font-bold text-white">{PORTFOLIO_DATA.personal.fullName}</span>
              <span>• {PORTFOLIO_DATA.personal.education}</span>
            </div>

            <button
              onClick={() => director.scrollToTop()}
              data-cursor="TOP"
              className="hover:text-white transition-colors uppercase font-mono tracking-wider flex items-center gap-1 cursor-pointer"
            >
              <span>Back to top</span>
              <span className="text-sm">↑</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
