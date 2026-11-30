import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data';
import { useDirectorSubscriber } from '../engine/hooks';

interface OrbitChipPosition {
  name: string;
  x: number;
  y: number;
  z: number;
  scale: number;
}

const SKILLS_LIST = PORTFOLIO_DATA.skills.orbitSkills;
const N = SKILLS_LIST.length;
const PHI = (1 + Math.sqrt(5)) / 2;

function computeOrbitPositions(
  spinAngle: number,
  mouseOffset: { x: number; y: number },
  vw: number,
  vh: number
): OrbitChipPosition[] {
  const R = Math.min(0.27 * vw, 0.46 * vh);
  const cx = 0.5 * vw + mouseOffset.x * 20;
  const cy = 0.52 * vh + mouseOffset.y * 20;

  const tilt = -0.28;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  return SKILLS_LIST.map((name, i) => {
    const yNorm = 1 - (i / Math.max(1, N - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
    const theta = (2 * Math.PI * i) / PHI;

    const xBase = Math.cos(theta) * radiusAtY;
    const zBase = Math.sin(theta) * radiusAtY;

    // Apply Y squash (0.78) and tilt (-0.28 rad)
    const yTilted = (yNorm * cosT - zBase * sinT) * 0.78;
    const zTilted = yNorm * sinT + zBase * cosT;

    // Spin around Y axis
    const cosS = Math.cos(spinAngle);
    const sinS = Math.sin(spinAngle);

    const xRot = xBase * cosS - zTilted * sinS;
    const zRot = xBase * sinS + zTilted * cosS;

    const screenX = cx + xRot * R;
    const screenY = cy + yTilted * R;
    const scale = 0.85 + (zRot + 1) * 0.15;

    return {
      name,
      x: screenX,
      y: screenY,
      z: zRot,
      scale,
    };
  });
}

// Global shared state for Orbit
let globalOrbitChips: OrbitChipPosition[] = [];
let globalOrbitVisibility = 0;
const orbitListeners = new Set<() => void>();

export const SkillsBack: React.FC = () => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const cb = () => setTick((t) => t + 1);
    orbitListeners.add(cb);
    return () => {
      orbitListeners.delete(cb);
    };
  }, []);

  const backChips = globalOrbitChips.filter((c) => c.z < 0);

  return (
    <div
      className="absolute inset-0 pointer-events-none transition-opacity duration-150 select-none"
      style={{ opacity: globalOrbitVisibility }}
    >
      {backChips.map((chip) => (
        <div
          key={chip.name}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full font-mono text-xs uppercase font-semibold transition-all duration-75 border"
          style={{
            left: `${chip.x}px`,
            top: `${chip.y}px`,
            transform: `translate3d(-50%, -50%, 0) scale(${chip.scale * 0.9})`,
            backgroundColor: 'rgba(255, 255, 255, 0.75)',
            borderColor: 'rgba(255, 31, 31, 0.35)',
            color: 'var(--red)',
            opacity: Math.max(0.3, 0.5 + chip.z * 0.4),
          }}
        >
          {chip.name}
        </div>
      ))}
    </div>
  );
};

export const SkillsFront: React.FC = () => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const cb = () => setTick((t) => t + 1);
    orbitListeners.add(cb);
    return () => {
      orbitListeners.delete(cb);
    };
  }, []);

  const frontChips = globalOrbitChips.filter((c) => c.z >= 0);

  return (
    <div
      className="absolute inset-0 pointer-events-none transition-opacity duration-150 select-none"
      style={{ opacity: globalOrbitVisibility }}
    >
      {frontChips.map((chip) => (
        <div
          key={chip.name}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full font-mono text-xs uppercase font-bold text-white transition-all duration-75 shadow-lg"
          style={{
            left: `${chip.x}px`,
            top: `${chip.y}px`,
            transform: `translate3d(-50%, -50%, 0) scale(${chip.scale})`,
            backgroundColor: 'var(--red)',
            boxShadow: '0 0 20px rgba(255, 31, 31, 0.55), 0 4px 12px rgba(0, 0, 0, 0.1)',
            opacity: Math.min(1, 0.7 + chip.z * 0.3),
          }}
        >
          {chip.name}
        </div>
      ))}
    </div>
  );
};

export const Skills: React.FC = () => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const autoSpinRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useDirectorSubscriber((state) => {
    const skillsState = state.scenes['skills'];
    if (!skillsState) return;

    const exitFade = Math.max(0, 1 - skillsState.exit * 2.4);
    const vis = skillsState.vis * exitFade;
    globalOrbitVisibility = vis;

    if (contentRef.current) {
      contentRef.current.style.opacity = `${vis}`;
      contentRef.current.style.transform = `translate3d(0, ${(1 - skillsState.enter) * 30 - skillsState.exit * 40}px, 0)`;
    }

    // Marquee moves with scroll
    if (marqueeTrackRef.current) {
      const offset = skillsState.p * -600;
      marqueeTrackRef.current.style.transform = `translateX(${offset}px)`;
    }

    // Calculate orbit spin: auto spin + scroll * 5 + mouse
    const spinAngle = autoSpinRef.current + skillsState.p * 5 + mouseRef.current.x * 0.4;
    globalOrbitChips = computeOrbitPositions(
      spinAngle,
      mouseRef.current,
      window.innerWidth,
      window.innerHeight
    );

    // Notify layers to re-render
    orbitListeners.forEach((fn) => fn());
  });

  // RAF for smooth auto-spinning
  useEffect(() => {
    let animId: number;
    const loop = () => {
      autoSpinRef.current += 0.006;
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const marqueeSkills = [...SKILLS_LIST, ...SKILLS_LIST, ...SKILLS_LIST];

  return (
    <section id="scene-skills" className="scene-section" style={{ height: '280vh' }}>
      <div className="scene-sticky flex items-start justify-between">
        <div
          ref={contentRef}
          className="absolute z-10 flex flex-col pointer-events-auto"
          style={{
            left: '5vw',
            top: '16vh',
            maxWidth: '40vw',
          }}
        >
          {/* Header */}
          <div className="section-label mb-3">
            <span className="num">{PORTFOLIO_DATA.skills.sectionNum}</span>
            <span>— {PORTFOLIO_DATA.skills.sectionName}</span>
          </div>

          <h2
            className="font-display tracking-tight text-[var(--ink)] leading-[0.9]"
            style={{ fontSize: 'clamp(44px, 5.2vw, 84px)' }}
          >
            {PORTFOLIO_DATA.skills.headingLine1}
            <br />
            <span className="text-[var(--red)]">{PORTFOLIO_DATA.skills.headingLine2}</span>
          </h2>

          <p className="font-body text-sm text-[var(--mute)] mt-4 max-w-[28em] leading-relaxed hidden md:block">
            Architected across modern paradigms: from systems-level performance to reactive frontend state orchestration and intelligent distributed pipelines.
          </p>
        </div>

        {/* Red Marquee Tape at Bottom (10vh high, rotated -2°) */}
        <div
          className="absolute bottom-6 left-[-5vw] w-[110vw] h-[10vh] min-h-[64px] bg-[var(--red)] flex items-center overflow-hidden z-20 shadow-2xl select-none"
          style={{ transform: 'rotate(-2deg)' }}
        >
          <div
            ref={marqueeTrackRef}
            className="flex items-center gap-6 whitespace-nowrap text-white font-display text-3xl md:text-5xl uppercase tracking-wider will-change-transform"
          >
            {marqueeSkills.map((skill, sIdx) => (
              <React.Fragment key={sIdx}>
                <span>{skill}</span>
                <span className="text-white/60 text-xl md:text-2xl">✦</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
